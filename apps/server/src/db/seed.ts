import { eq } from "drizzle-orm";
import { createDb, schema } from "./index";

/** 開発用の事業所を作る(すでにあれば作り直さない)。出力された ID を、API の x-tenant-id ヘッダーに使う。 */
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL を設定してください");
const { db, close } = createDb(url);
const name = "田中デザイン(開発用・架空)";
let [t] = await db.select().from(schema.tenants).where(eq(schema.tenants.name, name));
if (!t) {
  [t] = await db.insert(schema.tenants).values({
    name, kind: "individual", address: "東京都渋谷区神宮前1-2-3", registrationNumber: "T9876543210987",
    bankInfo: "三井住友銀行 渋谷支店 普通 7654321 タナカ タロウ",
  }).returning();
}
console.log(`tenant id: ${t!.id}`);
await close();
