import { drizzle } from "drizzle-orm/postgres-js";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import postgres from "postgres";
import * as schema from "./schema";

/** Postgres(本番)と PGlite(テスト)のどちらの接続も受け取れる型。 */
export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
export { schema };

export function createDb(url: string) {
  const client = postgres(url, { max: 10 });
  return { db: drizzle(client, { schema }) as Db, close: () => client.end() };
}
