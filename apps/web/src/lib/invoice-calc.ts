import { taxByRate, totalWithTax, withholdingTax } from "@openbiz/accounting";
import type { Invoice } from "../data";

export const lineAmts = (inv: Pick<Invoice, "items">) => inv.items.map((i) => ({ amount: i.qty * i.price, rate: i.tax }));

export interface InvoiceTotals {
  /** 税抜の合計 */
  net: number;
  /** 税込の合計 */
  total: number;
  /** 源泉徴収税額(源泉なしなら 0) */
  withholding: number;
  /** 源泉徴収の計算に使った金額 */
  withholdingBase: number;
  /** 実際に振り込まれる額(税込合計 − 源泉徴収税額) */
  payable: number;
}

/**
 * 請求書の金額。源泉徴収は、消費税額が区分されている(適格請求書)なら税抜の額、
 * 区分されていない請求書なら税込の額が対象になる。
 */
export function totalsOf(inv: Pick<Invoice, "items" | "withholding" | "qualified">): InvoiceTotals {
  const lines = lineAmts(inv);
  const net = taxByRate(lines).reduce((s, b) => s + b.base, 0);
  const total = totalWithTax(lines);
  const withholdingBase = inv.qualified === false ? total : net;
  const withholding = inv.withholding ? withholdingTax(withholdingBase) : 0;
  return { net, total, withholding, withholdingBase, payable: total - withholding };
}
