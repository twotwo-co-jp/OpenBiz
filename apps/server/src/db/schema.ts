import { sql } from "drizzle-orm";
import { bigint, boolean, check, date, index, integer, jsonb, pgTable, primaryKey, smallint, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

/**
 * 金額はすべて円の整数(integer)。小数は持たない。
 * 事業所(tenant)のデータは、すべて tenant_id で区切る。
 */

/** 金額(円)。bigint だが、JS の数として扱う(安全に扱える範囲は約 9 千兆円)。 */
const yen = (name: string) => bigint(name, { mode: "number" });

export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  kind: text("kind").notNull(),
  /** 請求書の発行者欄に載せる情報。発行した時点の内容は請求書側にコピーして残す。 */
  address: text("address").notNull().default(""),
  /** インボイス登録番号(T + 13 桁)。登録していなければ null。 */
  registrationNumber: text("registration_number"),
  bankInfo: text("bank_info").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("tenants_kind_check", sql`${t.kind} in ('individual', 'corporation')`),
  check("tenants_reg_no_check", sql`${t.registrationNumber} is null or ${t.registrationNumber} ~ '^T[0-9]{13}$'`),
]);

export const invoices = pgTable("invoices", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id),
  /** 請求番号。発行(draft → issued)のときに採番する。下書きは null。 */
  number: text("number"),
  /** draft: 下書き(編集できる) / issued: 発行済み・入金待ち(内容は変えられない) / paid: 入金済み */
  status: text("status").notNull().default("draft"),
  clientName: text("client_name").notNull(),
  issueDate: date("issue_date").notNull(),
  dueDate: date("due_date").notNull(),
  /** 適格請求書か(false は、登録番号のない請求書) */
  qualified: boolean("qualified").notNull().default(true),
  withholding: boolean("withholding").notNull().default(false),
  net: yen("net").notNull(),
  tax: yen("tax").notNull(),
  total: yen("total").notNull(),
  withholdingAmount: yen("withholding_amount").notNull().default(0),
  payable: yen("payable").notNull(),
  /** 発行した時点の発行者情報(名前・住所・登録番号・振込先)。あとで事業所の情報を変えても、発行済みの請求書は変わらない。 */
  issuer: jsonb("issuer").$type<IssuerSnapshot>(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  issuedAt: timestamp("issued_at", { withTimezone: true }),
  paidAt: timestamp("paid_at", { withTimezone: true }),
}, (t) => [
  unique("invoices_tenant_number_unique").on(t.tenantId, t.number),
  index("invoices_tenant_status_idx").on(t.tenantId, t.status),
  check("invoices_status_check", sql`${t.status} in ('draft', 'issued', 'paid')`),
  check("invoices_amounts_check", sql`${t.net} >= 0 and ${t.tax} >= 0 and ${t.total} = ${t.net} + ${t.tax} and ${t.withholdingAmount} >= 0 and ${t.payable} = ${t.total} - ${t.withholdingAmount}`),
  // 下書き以外は、番号・発行日時・発行者情報が必ずある
  check("invoices_issued_check", sql`${t.status} = 'draft' or (${t.number} is not null and ${t.issuedAt} is not null and ${t.issuer} is not null)`),
  check("invoices_paid_check", sql`(${t.status} = 'paid') = (${t.paidAt} is not null)`),
]);

export const invoiceItems = pgTable("invoice_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  invoiceId: uuid("invoice_id").notNull().references(() => invoices.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),
  name: text("name").notNull(),
  qty: integer("qty").notNull(),
  unit: text("unit").notNull().default("式"),
  unitPrice: yen("unit_price").notNull(),
  taxRate: smallint("tax_rate").notNull(),
}, (t) => [
  unique("invoice_items_position_unique").on(t.invoiceId, t.position),
  check("invoice_items_check", sql`${t.qty} >= 1 and ${t.unitPrice} >= 0 and ${t.taxRate} in (8, 10)`),
]);

/** 事業所・年ごとの請求番号の連番 */
export const invoiceCounters = pgTable("invoice_counters", {
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id),
  year: integer("year").notNull(),
  last: integer("last").notNull().default(0),
}, (t) => [primaryKey({ columns: [t.tenantId, t.year] })]);

/** 操作の記録。追記だけで、書き換え・削除はデータベース側で禁止する(マイグレーションのトリガー)。 */
export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
  actor: text("actor").notNull(),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: uuid("entity_id").notNull(),
  detail: jsonb("detail"),
}, (t) => [index("audit_log_tenant_at_idx").on(t.tenantId, t.at)]);

export interface IssuerSnapshot { name: string; address: string; registrationNumber: string | null; bankInfo: string }
