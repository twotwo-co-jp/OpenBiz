import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { checkJournal } from "@openbiz/accounting";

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

export const app = new Hono()
  .get("/api/health", (c) => c.json({ ok: true }))
  // 検証のみ。永続化は DB 層(Drizzle)導入後に post 時の検証として同じ関数を使う。
  .post("/api/journal/check", zValidator("json", journal), (c) =>
    c.json(checkJournal(c.req.valid("json"))),
  );

export type AppType = typeof app;
