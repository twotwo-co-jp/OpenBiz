import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { checkJournal } from "@openbiz/accounting";
import type { Db } from "./db";
import { tenants } from "./db/schema";
import { ApiError, onError } from "./errors";
import { invoiceRoutes, type Env } from "./invoices";

const line = z.object({
  side: z.enum(["debit", "credit"]),
  account: z.string(),
  amount: z.number(),
  taxKind: z.string().optional(),
});
const journal = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string(),
  lines: z.array(line).max(200),
});

/**
 * API 本体。db を渡して作る(本番は Postgres、テストは PGlite)。
 *
 * 認証はまだ無い。事業所は x-tenant-id ヘッダーで決める暫定の仕組みで、
 * 本番では、ログインしたユーザーから事業所を決める方式に置き換える(その前に公開しないこと)。
 */
export function createApp(db: Db) {
  const tenantScoped = new Hono<Env>()
    .use(async (c, next) => {
      const id = c.req.header("x-tenant-id");
      if (!id || !z.uuid().safeParse(id).success) throw new ApiError(401, "tenant_required", "x-tenant-id ヘッダーに事業所の ID を指定してください");
      const [t] = await db.select().from(tenants).where(eq(tenants.id, id));
      if (!t) throw new ApiError(401, "tenant_required", "事業所が見つかりません");
      c.set("tenant", t);
      await next();
    })
    .route("/invoices", invoiceRoutes(db));

  return new Hono()
    .onError(onError)
    .get("/api/health", (c) => c.json({ ok: true }))
    // 検証のみ(保存しない)。
    .post("/api/journal/check", zValidator("json", journal), (c) => c.json(checkJournal(c.req.valid("json"))))
    .route("/api", tenantScoped);
}

export type AppType = ReturnType<typeof createApp>;
