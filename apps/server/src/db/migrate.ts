import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

/** `pnpm --filter @openbiz/server db:migrate`。DATABASE_URL のデータベースにマイグレーションを適用する。 */
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL を設定してください(例: postgres://openbiz:openbiz@localhost:5432/openbiz)");
const client = postgres(url, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: new URL("../../drizzle", import.meta.url).pathname });
await client.end();
console.log("migrated");
