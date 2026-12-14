import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

export class ApiError extends Error {
  constructor(public status: ContentfulStatusCode, public code: string, message: string) { super(message); }
}

/** DrizzleQueryError などで包まれた元のエラー(SQLSTATE を持つもの)を探す。 */
function pgError(e: unknown): { code?: string; message: string } | undefined {
  for (let x: unknown = e, i = 0; x && typeof x === "object" && i < 5; i++, x = (x as { cause?: unknown }).cause) {
    if ("code" in x && typeof (x as { code: unknown }).code === "string") return x as { code: string; message: string };
  }
  return undefined;
}

export function onError(e: Error, c: Context) {
  if (e instanceof ApiError) return c.json({ error: { code: e.code, message: e.message } }, e.status);
  // データベースのトリガーが、発行済みの請求書などの変更を止めたとき(integrity_constraint_violation)
  const pg = pgError(e);
  if (pg?.code === "23000") return c.json({ error: { code: "immutable", message: pg.message } }, 409);
  console.error(e);
  return c.json({ error: { code: "internal", message: "サーバーでエラーが起きました" } }, 500);
}
