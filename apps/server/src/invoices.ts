import { and, desc, eq, sql } from "drizzle-orm";
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { calcInvoice } from "@openbiz/accounting";
import type { Db } from "./db";
import { auditLog, invoiceCounters, invoiceItems, invoices, tenants } from "./db/schema";
import { ApiError } from "./errors";

type Tenant = typeof tenants.$inferSelect;
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];
export type Env = { Variables: { tenant: Tenant } };

const MAX_YEN = 1_000_000_000_000; // 1 兆円。入力ミスを止める上限
const itemSchema = z.object({
  name: z.string().trim().min(1).max(200),
  qty: z.number().int().min(1).max(1_000_000),
  unit: z.string().trim().max(10).default("式"),
  unitPrice: z.number().int().min(0).max(MAX_YEN),
  taxRate: z.union([z.literal(8), z.literal(10)]),
});
const invoiceSchema = z.object({
  clientName: z.string().trim().min(1).max(200),
  issueDate: z.iso.date(),
  dueDate: z.iso.date(),
  qualified: z.boolean().default(true),
  withholding: z.boolean().default(false),
  items: z.array(itemSchema).min(1).max(100),
}).refine((v) => v.dueDate >= v.issueDate, { message: "お支払期日は、発行日以降にしてください", path: ["dueDate"] })
  .refine((v) => v.items.every((i) => i.qty * i.unitPrice <= MAX_YEN), { message: "明細の金額が大きすぎます", path: ["items"] });
type InvoiceInput = z.infer<typeof invoiceSchema>;

const idParam = z.object({ id: z.uuid() });

const amountsOf = (v: InvoiceInput) => calcInvoice(v.items.map((i) => ({ qty: i.qty, unitPrice: i.unitPrice, rate: i.taxRate })), { withholding: v.withholding, qualified: v.qualified });

async function audit(tx: Tx, tenantId: string, action: string, entityId: string, detail?: unknown) {
  // 認証を入れるまでは、操作者は固定の値にしておく
  await tx.insert(auditLog).values({ tenantId, actor: "dev", action, entity: "invoice", entityId, detail: detail ?? null });
}

async function load(tx: Tx | Db, tenantId: string, id: string) {
  const [inv] = await tx.select().from(invoices).where(and(eq(invoices.id, id), eq(invoices.tenantId, tenantId)));
  if (!inv) return null;
  const items = await tx.select().from(invoiceItems).where(eq(invoiceItems.invoiceId, id)).orderBy(invoiceItems.position);
  return { ...inv, items: items.map(({ invoiceId: _i, ...rest }) => rest) };
}
const mustLoad = async (tx: Tx | Db, tenantId: string, id: string) => {
  const r = await load(tx, tenantId, id);
  if (!r) throw new ApiError(404, "not_found", "請求書が見つかりません");
  return r;
};
/** 行をロックして取り出す(同じ請求書への同時操作を順番に処理する)。 */
async function lockDraftOr409(tx: Tx, tenantId: string, id: string, want: "draft" | "issued") {
  const [row] = await tx.select({ status: invoices.status }).from(invoices).where(and(eq(invoices.id, id), eq(invoices.tenantId, tenantId))).for("update");
  if (!row) throw new ApiError(404, "not_found", "請求書が見つかりません");
  if (row.status !== want) {
    throw new ApiError(409, "invalid_status", want === "draft" ? "発行済みの請求書は変更できません" : "発行済み(入金待ち)の請求書だけが、入金済みにできます");
  }
}

export function invoiceRoutes(db: Db) {
  return new Hono<Env>()
    .get("/", zValidator("query", z.object({ status: z.enum(["draft", "issued", "paid"]).optional() })), async (c) => {
      const t = c.get("tenant");
      const { status } = c.req.valid("query");
      const rows = await db.select().from(invoices)
        .where(and(eq(invoices.tenantId, t.id), status ? eq(invoices.status, status) : undefined))
        .orderBy(desc(invoices.createdAt));
      return c.json({ invoices: rows });
    })
    .get("/:id", zValidator("param", idParam), async (c) => c.json(await mustLoad(db, c.get("tenant").id, c.req.valid("param").id)))
    .post("/", zValidator("json", invoiceSchema), async (c) => {
      const t = c.get("tenant");
      const v = c.req.valid("json");
      const a = amountsOf(v);
      const created = await db.transaction(async (tx) => {
        const [inv] = await tx.insert(invoices).values({
          tenantId: t.id, clientName: v.clientName, issueDate: v.issueDate, dueDate: v.dueDate, qualified: v.qualified, withholding: v.withholding,
          net: a.net, tax: a.tax, total: a.total, withholdingAmount: a.withholding, payable: a.payable,
        }).returning();
        await tx.insert(invoiceItems).values(v.items.map((i, k) => ({ invoiceId: inv!.id, position: k + 1, name: i.name, qty: i.qty, unit: i.unit, unitPrice: i.unitPrice, taxRate: i.taxRate })));
        await audit(tx, t.id, "invoice.create", inv!.id);
        return inv!.id;
      });
      return c.json(await mustLoad(db, t.id, created), 201);
    })
    .put("/:id", zValidator("param", idParam), zValidator("json", invoiceSchema), async (c) => {
      const t = c.get("tenant");
      const { id } = c.req.valid("param");
      const v = c.req.valid("json");
      const a = amountsOf(v);
      await db.transaction(async (tx) => {
        await lockDraftOr409(tx, t.id, id, "draft");
        await tx.update(invoices).set({
          clientName: v.clientName, issueDate: v.issueDate, dueDate: v.dueDate, qualified: v.qualified, withholding: v.withholding,
          net: a.net, tax: a.tax, total: a.total, withholdingAmount: a.withholding, payable: a.payable, updatedAt: sql`now()`,
        }).where(eq(invoices.id, id));
        await tx.delete(invoiceItems).where(eq(invoiceItems.invoiceId, id));
        await tx.insert(invoiceItems).values(v.items.map((i, k) => ({ invoiceId: id, position: k + 1, name: i.name, qty: i.qty, unit: i.unit, unitPrice: i.unitPrice, taxRate: i.taxRate })));
        await audit(tx, t.id, "invoice.update", id);
      });
      return c.json(await mustLoad(db, t.id, id));
    })
    .delete("/:id", zValidator("param", idParam), async (c) => {
      const t = c.get("tenant");
      const { id } = c.req.valid("param");
      await db.transaction(async (tx) => {
        await lockDraftOr409(tx, t.id, id, "draft");
        await tx.delete(invoices).where(eq(invoices.id, id));
        await audit(tx, t.id, "invoice.delete", id);
      });
      return c.body(null, 204);
    })
    // 発行: 請求番号を振り、発行者の情報をその時点のまま残す。これ以降、内容は変えられない。
    .post("/:id/issue", zValidator("param", idParam), async (c) => {
      const t = c.get("tenant");
      const { id } = c.req.valid("param");
      await db.transaction(async (tx) => {
        await lockDraftOr409(tx, t.id, id, "draft");
        const [inv] = await tx.select().from(invoices).where(eq(invoices.id, id));
        if (inv!.qualified && !t.registrationNumber) {
          throw new ApiError(422, "registration_required", "適格請求書を発行するには、事業所にインボイス登録番号の設定が必要です。登録していない場合は、「適格請求書ではない」請求書として作成してください");
        }
        const year = Number(inv!.issueDate.slice(0, 4));
        const [counter] = await tx.insert(invoiceCounters).values({ tenantId: t.id, year, last: 1 })
          .onConflictDoUpdate({ target: [invoiceCounters.tenantId, invoiceCounters.year], set: { last: sql`${invoiceCounters.last} + 1` } }).returning();
        const number = `INV-${year}-${String(counter!.last).padStart(4, "0")}`;
        await tx.update(invoices).set({
          status: "issued", number, issuedAt: sql`now()`, updatedAt: sql`now()`,
          issuer: { name: t.name, address: t.address, registrationNumber: inv!.qualified ? t.registrationNumber : null, bankInfo: t.bankInfo },
        }).where(eq(invoices.id, id));
        await audit(tx, t.id, "invoice.issue", id, { number });
      });
      return c.json(await mustLoad(db, t.id, id));
    })
    .post("/:id/mark-paid", zValidator("param", idParam), async (c) => {
      const t = c.get("tenant");
      const { id } = c.req.valid("param");
      await db.transaction(async (tx) => {
        await lockDraftOr409(tx, t.id, id, "issued");
        await tx.update(invoices).set({ status: "paid", paidAt: sql`now()`, updatedAt: sql`now()` }).where(eq(invoices.id, id));
        await audit(tx, t.id, "invoice.mark_paid", id);
      });
      return c.json(await mustLoad(db, t.id, id));
    });
}
