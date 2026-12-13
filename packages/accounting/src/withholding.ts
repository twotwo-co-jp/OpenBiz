/**
 * 報酬・料金(原稿料・デザイン料・講演料など)にかかる源泉徴収税額(復興特別所得税を含む)。
 * - 1回の支払額が 100万円以下の部分: 10.21%
 * - 100万円を超える部分: 20.42%
 * 合計してから 1円未満を切り捨てる。
 *
 * base は源泉徴収の対象となる支払額(円)。請求書に消費税額が区分して書かれている場合は
 * 消費税額を除いた金額、区分されていない場合は税込の金額を渡す。
 */
export function withholdingTax(base: number): number {
  if (!Number.isInteger(base) || base < 0) throw new RangeError("base は 0 以上の整数(円)で指定してください");
  const LIMIT = 1_000_000;
  const low = Math.min(base, LIMIT);
  const high = Math.max(base - LIMIT, 0);
  return Math.floor((low * 1021 + high * 2042) / 10000);
}
