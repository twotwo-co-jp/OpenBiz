import { beforeAll, describe, expect, it } from "vitest";
import { createApp } from "./app";
import { createTestDb } from "./test-db";

let app: ReturnType<typeof createApp>;
beforeAll(async () => { app = createApp((await createTestDb()).db); });

const post = (body: unknown) =>
  app.request("/api/journal/check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

describe("api", () => {
  it("health", async () => {
    expect(await (await app.request("/api/health")).json()).toEqual({ ok: true });
  });
  it("貸借一致の仕訳は ok", async () => {
    const res = await post({
      date: "2026-12-13", description: "x",
      lines: [{ side: "debit", account: "旅費交通費", amount: 100 }, { side: "credit", account: "現金", amount: 100 }],
    });
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });
  it("不正な日付は 400", async () => {
    const res = await post({ date: "2026/12/13", description: "", lines: [] });
    expect(res.status).toBe(400);
  });
});
