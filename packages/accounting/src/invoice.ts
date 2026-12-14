import { taxByRate, totalWithTax, type TaxBreakdown, type TaxRate } from "./tax";
import { withholdingTax } from "./withholding";

export interface InvoiceLine {
  /** 数量(1 以上の整数) */
  qty: number;
  /** 税抜単価(円) */
  unitPrice: number;
  rate: TaxRate;
}

export interface InvoiceOptions {
  /** 報酬から源泉徴収される請求か */
  withholding?: boolean;
  /** 適格請求書(消費税額を区分して記載する)か。false は登録番号のない請求書(免税事業者・登録前)。 */
  qualified?: boolean;
}

export interface InvoiceAmounts {
  /** 税率ごとの対価の額と消費税額 */
  byRate: TaxBreakdown[];
  /** 税抜の合計 */
  net: number;
  /** 消費税の合計 */
  tax: number;
  /** 税込の合計 */
  total: number;
  /** 源泉徴収の計算に使った金額 */
  withholdingBase: number;
  /** 源泉徴収税額(源泉なしなら 0) */
  withholding: number;
  /** 実際に振り込まれる額(税込合計 − 源泉徴収税額) */
  payable: number;
}

/**
 * 請求書の金額を計算する。消費税は税率ごとに合計して端数処理を 1 回(切り捨て)。
 * 源泉徴収は、消費税額が区分されている(適格請求書)なら税抜の額、
 * 区分されていない請求書なら税込の額が対象になる。
 */
export function calcInvoice(lines: readonly InvoiceLine[], opts: InvoiceOptions = {}): InvoiceAmounts {
  for (const l of lines) {
    if (!Number.isInteger(l.qty) || l.qty < 1) throw new RangeError("数量は 1 以上の整数で指定してください");
    if (!Number.isInteger(l.unitPrice) || l.unitPrice < 0) throw new RangeError("単価は 0 以上の整数(円)で指定してください");
  }
  const taxable = lines.map((l) => ({ amount: l.qty * l.unitPrice, rate: l.rate }));
  const byRate = taxByRate(taxable);
  const net = byRate.reduce((s, b) => s + b.base, 0);
  const total = totalWithTax(taxable);
  const withholdingBase = opts.qualified === false ? total : net;
  const withholding = opts.withholding ? withholdingTax(withholdingBase) : 0;
  return { byRate, net, tax: total - net, total, withholdingBase, withholding, payable: total - withholding };
}
