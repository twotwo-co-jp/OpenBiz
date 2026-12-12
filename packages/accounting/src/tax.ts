export type TaxRate = 8 | 10;

export interface TaxableLine {
  /** 税抜金額(円) */
  amount: number;
  rate: TaxRate;
}

export interface TaxBreakdown {
  rate: TaxRate;
  base: number;
  tax: number;
}

/**
 * 適格請求書の税額計算: 税率ごとに合計してから端数処理を1回(切り捨て)。
 * 端数処理の方式は規則パック化する予定(phase-0 3.x)。ここでは現行の既定のみ。
 */
export function taxByRate(lines: TaxableLine[]): TaxBreakdown[] {
  const bases = new Map<TaxRate, number>();
  for (const l of lines) bases.set(l.rate, (bases.get(l.rate) ?? 0) + l.amount);
  return [...bases.entries()]
    .sort(([a], [b]) => b - a)
    .map(([rate, base]) => ({ rate, base, tax: Math.floor((base * rate) / 100) }));
}

export function totalWithTax(lines: TaxableLine[]): number {
  return taxByRate(lines).reduce((s, b) => s + b.base + b.tax, 0);
}
