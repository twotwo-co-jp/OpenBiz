import { beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { createApp } from "./app";
import { schema, type Db } from "./db";
import { createTestDb } from "./test-db";

let db: Db;
let app: ReturnType<typeof createApp>;
let tenantA: string; // インボイス登録あり
let tenantB: string; // 登録なし
let tenantC: string; // 別の事業所(分離の確認用)

beforeAll(async () => {
  ({ db } = await createTestDb());
  app = createApp(db);
  const [a, b, c] = await db.insert(schema.tenants).values([
    { name: "A(登録あり)", kind: "individual", address: "東京都渋谷区", registrationNumber: "T1234567890123", bankInfo: "A銀行" },
    { name: "B(登録なし)", kind: "individual" },
    { name: "C", kind: "corporation", registrationNumber: "T9999999999999" },
  ]).returning();
  [tenantA, tenantB, tenantC] = [a!.id, b!.id, c!.id];
});

const call = (tenant: string | null, method: string, path: string, body?: unknown) =>
  app.request(`/api/invoices${path}`, {
    method,
    headers: { "content-type": "application/json", ...(tenant ? { "x-tenant-id": tenant } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const draft = (over: Record<string, unknown> = {}) => ({
  clientName: "株式会社青葉システム", issueDate: "2026-12-10", dueDate: "2027-01-31", withholding: true,
  items: [{ name: "ランディングページ デザイン制作", qty: 1, unit: "式", unitPrice: 180000, taxRate: 10 }, { name: "デザイン修正対応", qty: 4, unit: "時間", unitPrice: 6000, taxRate: 10 }],
  ...over,
});
const create = async (tenant = tenantA, over: Record<string, unknown> = {}) => {
  const res = await call(tenant, "POST", "", draft(over));
  expect(res.status).toBe(201);
  return (await res.json()) as { id: string; number: string | null; status: string; net: number; tax: number; total: number; withholdingAmount: number; payable: number; items: unknown[]; issuer: unknown };
};

describe("事業所の指定", () => {
  it("x-tenant-id が無い・知らない ID なら 401", async () => {
    expect((await call(null, "GET", "")).status).toBe(401);
    expect((await call("00000000-0000-4000-8000-000000000000", "GET", "")).status).toBe(401);
    expect((await call("not-a-uuid", "GET", "")).status).toBe(401);
  });
});

describe("下書きの作成と計算", () => {
  it("金額はサーバーで計算する(税率ごとに合計 → 端数処理 1 回、源泉は税抜に対して)", async () => {
    const inv = await create();
    expect(inv.status).toBe("draft");
    expect(inv.number).toBeNull();
    expect(inv).toMatchObject({ net: 204000, tax: 20400, total: 224400, withholdingAmount: 20828, payable: 203572 });
    expect(inv.items).toHaveLength(2);
  });
  it("適格請求書でないものは、税込の額が源泉徴収の対象", async () => {
    const inv = await create(tenantB, { qualified: false, items: [{ name: "チラシ", qty: 1, unitPrice: 50000, taxRate: 10 }] });
    expect(inv).toMatchObject({ total: 55000, withholdingAmount: 5615, payable: 49385 });
  });
  it("不正な入力は 400(明細なし・期日が発行日より前・小数の単価)", async () => {
    expect((await call(tenantA, "POST", "", draft({ items: [] }))).status).toBe(400);
    expect((await call(tenantA, "POST", "", draft({ dueDate: "2026-12-01" }))).status).toBe(400);
    expect((await call(tenantA, "POST", "", draft({ items: [{ name: "x", qty: 1, unitPrice: 10.5, taxRate: 10 }] }))).status).toBe(400);
    expect((await call(tenantA, "POST", "", draft({ items: [{ name: "x", qty: 1, unitPrice: 100, taxRate: 5 }] }))).status).toBe(400);
  });
  it("下書きは編集・削除できる", async () => {
    const inv = await create();
    const put = await call(tenantA, "PUT", `/${inv.id}`, draft({ clientName: "変更後", items: [{ name: "x", qty: 2, unitPrice: 1000, taxRate: 8 }] }));
    expect(put.status).toBe(200);
    expect(await put.json()).toMatchObject({ clientName: "変更後", net: 2000, tax: 160, total: 2160, items: [{ position: 1, name: "x" }] });
    expect((await call(tenantA, "DELETE", `/${inv.id}`)).status).toBe(204);
    expect((await call(tenantA, "GET", `/${inv.id}`)).status).toBe(404);
  });
});

describe("発行", () => {
  it("請求番号を事業所・年ごとの連番で振り、発行者の情報をその時点のまま残す", async () => {
    const a = await create(tenantA);
    const b = await create(tenantA);
    const issuedA = await (await call(tenantA, "POST", `/${a.id}/issue`)).json();
    const issuedB = await (await call(tenantA, "POST", `/${b.id}/issue`)).json();
    expect(issuedA.status).toBe("issued");
    expect(issuedA.number).toMatch(/^INV-2026-\d{4}$/);
    expect(Number(issuedB.number.slice(-4))).toBe(Number(issuedA.number.slice(-4)) + 1);
    expect(issuedA.issuer).toMatchObject({ name: "A(登録あり)", registrationNumber: "T1234567890123", bankInfo: "A銀行" });

    // 別の事業所の番号は、別に数える
    const c = await create(tenantC);
    expect((await (await call(tenantC, "POST", `/${c.id}/issue`)).json()).number).toBe("INV-2026-0001");
    // 別の年は 1 から
    const y = await create(tenantA, { issueDate: "2027-01-05", dueDate: "2027-02-05" });
    expect((await (await call(tenantA, "POST", `/${y.id}/issue`)).json()).number).toBe("INV-2027-0001");
  });
  it("事業所を変更しても、発行済みの請求書の発行者情報は変わらない", async () => {
    const inv = await create(tenantA);
    await call(tenantA, "POST", `/${inv.id}/issue`);
    await db.execute(sql`update tenants set name = '改名後', registration_number = 'T0000000000000' where id = ${tenantA}`);
    const got = await (await call(tenantA, "GET", `/${inv.id}`)).json();
    expect(got.issuer.name).toBe("A(登録あり)");
    expect(got.issuer.registrationNumber).toBe("T1234567890123");
    await db.execute(sql`update tenants set name = 'A(登録あり)', registration_number = 'T1234567890123' where id = ${tenantA}`);
  });
  it("登録番号が無い事業所は、適格請求書を発行できない(422)。適格でない請求書なら発行できる", async () => {
    const q = await create(tenantB);
    const res = await call(tenantB, "POST", `/${q.id}/issue`);
    expect(res.status).toBe(422);
    expect((await res.json()).error.code).toBe("registration_required");
    const plain = await create(tenantB, { qualified: false });
    const ok = await (await call(tenantB, "POST", `/${plain.id}/issue`)).json();
    expect(ok.status).toBe("issued");
    expect(ok.issuer.registrationNumber).toBeNull();
  });
  it("二重に発行はできない(409)", async () => {
    const inv = await create();
    expect((await call(tenantA, "POST", `/${inv.id}/issue`)).status).toBe(200);
    expect((await call(tenantA, "POST", `/${inv.id}/issue`)).status).toBe(409);
  });
  it("同時に発行しても、番号は重ならない", async () => {
    const list = await Promise.all(Array.from({ length: 5 }, () => create(tenantC)));
    const res = await Promise.all(list.map((x) => call(tenantC, "POST", `/${x.id}/issue`)));
    expect(res.every((r) => r.status === 200)).toBe(true);
    const numbers = (await Promise.all(res.map((r) => r.json()))).map((x) => x.number);
    expect(new Set(numbers).size).toBe(5);
  });
});

describe("発行後は変えられない", () => {
  it("API: 編集・削除・明細の変更は 409", async () => {
    const inv = await create();
    await call(tenantA, "POST", `/${inv.id}/issue`);
    expect((await call(tenantA, "PUT", `/${inv.id}`, draft())).status).toBe(409);
    expect((await call(tenantA, "DELETE", `/${inv.id}`)).status).toBe(409);
  });
  it("データベース: アプリを通さない SQL でも、書き換え・削除・明細の追加はできない", async () => {
    const inv = await create();
    await call(tenantA, "POST", `/${inv.id}/issue`);
    const fails = async (q: ReturnType<typeof sql>, msg: RegExp) => {
      await expect(db.execute(q)).rejects.toThrow(); // 失敗すること
      try { await db.execute(q); } catch (e) { expect(JSON.stringify(e, Object.getOwnPropertyNames(e))).toMatch(msg); }
    };
    await fails(sql`update invoices set client_name = '改ざん' where id = ${inv.id}`, /内容は変更できません/);
    await fails(sql`update invoices set total = 1, net = 1, tax = 0, payable = 1, withholding_amount = 0 where id = ${inv.id}`, /内容は変更できません/);
    await fails(sql`update invoices set status = 'draft' where id = ${inv.id}`, /(下書きに戻す|内容は変更できません)/);
    await fails(sql`delete from invoices where id = ${inv.id}`, /削除できません/);
    await fails(sql`update invoice_items set unit_price = 1 where invoice_id = ${inv.id}`, /明細は変更できません/);
    await fails(sql`delete from invoice_items where invoice_id = ${inv.id}`, /明細は変更できません/);
    await fails(sql`insert into invoice_items (invoice_id, position, name, qty, unit, unit_price, tax_rate) values (${inv.id}, 9, 'x', 1, '式', 1, 10)`, /明細は変更できません/);
  });
});

describe("入金", () => {
  it("発行済みだけ入金済みにでき、そのあとは何も変えられない", async () => {
    const inv = await create();
    expect((await call(tenantA, "POST", `/${inv.id}/mark-paid`)).status).toBe(409); // 下書きは不可
    await call(tenantA, "POST", `/${inv.id}/issue`);
    const paid = await (await call(tenantA, "POST", `/${inv.id}/mark-paid`)).json();
    expect(paid.status).toBe("paid");
    expect(paid.paidAt).toBeTruthy();
    expect((await call(tenantA, "POST", `/${inv.id}/mark-paid`)).status).toBe(409);
    await expect(db.execute(sql`update invoices set paid_at = null, status = 'issued' where id = ${inv.id}`)).rejects.toThrow();
  });
  it("データベースは、下書きを直接入金済みにすることも許さない", async () => {
    const inv = await create();
    await expect(db.execute(sql`update invoices set status = 'paid', paid_at = now() where id = ${inv.id}`)).rejects.toThrow();
  });
});

describe("事業所ごとの分離", () => {
  it("他の事業所の請求書は、見えない・操作できない(404)", async () => {
    const inv = await create(tenantA);
    expect((await call(tenantC, "GET", `/${inv.id}`)).status).toBe(404);
    expect((await call(tenantC, "PUT", `/${inv.id}`, draft())).status).toBe(404);
    expect((await call(tenantC, "DELETE", `/${inv.id}`)).status).toBe(404);
    expect((await call(tenantC, "POST", `/${inv.id}/issue`)).status).toBe(404);
    const list = (await (await call(tenantC, "GET", "")).json()).invoices as { id: string }[];
    expect(list.some((x) => x.id === inv.id)).toBe(false);
  });
  it("一覧は状態で絞り込める", async () => {
    const list = (await (await call(tenantA, "GET", "?status=paid")).json()).invoices as { status: string }[];
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((x) => x.status === "paid")).toBe(true);
  });
});

describe("操作の記録", () => {
  it("作成・発行・入金が記録され、書き換え・削除はできない", async () => {
    const inv = await create();
    await call(tenantA, "POST", `/${inv.id}/issue`);
    await call(tenantA, "POST", `/${inv.id}/mark-paid`);
    const rows = await db.select().from(schema.auditLog).where(sql`entity_id = ${inv.id}`).orderBy(schema.auditLog.at);
    expect(rows.map((r) => r.action)).toEqual(["invoice.create", "invoice.issue", "invoice.mark_paid"]);
    await expect(db.execute(sql`update audit_log set actor = 'x' where entity_id = ${inv.id}`)).rejects.toThrow();
    await expect(db.execute(sql`delete from audit_log where entity_id = ${inv.id}`)).rejects.toThrow();
    await expect(db.execute(sql`truncate audit_log`)).rejects.toThrow();
  });
});
