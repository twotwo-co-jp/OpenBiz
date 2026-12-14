import { calcInvoice, type InvoiceAmounts } from "@openbiz/accounting";
import type { Invoice } from "../data";

/** 請求書の金額。計算の本体は packages/accounting(サーバーと同じ式)。 */
export const totalsOf = (inv: Pick<Invoice, "items" | "withholding" | "qualified">): InvoiceAmounts =>
  calcInvoice(inv.items.map((i) => ({ qty: i.qty, unitPrice: i.price, rate: i.tax })), { withholding: inv.withholding, qualified: inv.qualified });
