import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import type { Db } from "./db";
import { schema } from "./db";

/** テスト用の、メモリ上の Postgres(PGlite)。本番と同じマイグレーションを、トリガーも含めて適用する。 */
export async function createTestDb() {
  const client = new PGlite();
  const orm = drizzle(client, { schema });
  await migrate(orm, { migrationsFolder: new URL("../drizzle", import.meta.url).pathname });
  return { db: orm as unknown as Db, client };
}
