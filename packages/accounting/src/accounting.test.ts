import { describe, expect, it } from "vitest";
import { checkJournal, reverseJournal, calcInvoice, taxByRate, totalWithTax, withholdingTax, type JournalDraft } from "./index";

const base: JournalDraft = {
  date: "2026-12-13",
  description: "交通費",
  lines: [
    { side: "debit", account: "旅費交通費", amount: 1840 },
    { side: "credit", account: "現金", amount: 1840 },
  ],
};

describe("checkJournal", () => {
  it("貸借一致なら ok", () => {
    const r = checkJournal(base);
    expect(r).toMatchObject({ ok: true, debit: 1840, credit: 1840, diff: 0 });
  });
  it("貸借不一致を検出する", () => {
    const r = checkJournal({ ...base, lines: [base.lines[0]!, { side: "credit", account: "現金", amount: 1000 }] });
    expect(r.ok).toBe(false);
    expect(r.diff).toBe(840);
    expect(r.issues).toContainEqual({ code: "unbalanced", debit: 1840, credit: 1000 });
  });
  it("1行だけの仕訳は不可", () => {
    expect(checkJournal({ ...base, lines: [base.lines[0]!] }).issues).toContainEqual({ code: "too_few_lines" });
  });
  it("0・負数・小数の金額は不可", () => {
    for (const amount of [0, -5, 10.5, Number.NaN]) {
      const r = checkJournal({ ...base, lines: [{ side: "debit", account: "a", amount }, base.lines[1]!] });
      expect(r.issues).toContainEqual({ code: "line_amount_invalid", index: 0 });
    }
  });
  it("科目が空なら不可", () => {
    const r = checkJournal({ ...base, lines: [{ ...base.lines[0]!, account: " " }, base.lines[1]!] });
    expect(r.issues).toContainEqual({ code: "line_account_missing", index: 0 });
  });
  it("借方のみ・貸方のみは不可", () => {
    const r = checkJournal({ ...base, lines: [base.lines[0]!, base.lines[0]!] });
    expect(r.issues.map((i) => i.code)).toContain("no_credit");
  });
  it("複合仕訳(1対多)も貸借が合えば ok", () => {
    const r = checkJournal({
      ...base,
      lines: [
        { side: "debit", account: "給料手当", amount: 300000 },
        { side: "credit", account: "預り金", amount: 40000 },
        { side: "credit", account: "普通預金", amount: 260000 },
      ],
    });
    expect(r.ok).toBe(true);
  });
});

describe("reverseJournal", () => {
  it("貸借を入れ替え、元の仕訳は変更しない", () => {
    const snapshot = structuredClone(base);
    const rev = reverseJournal(base, "2026-12-20");
    expect(rev.lines.map((l) => l.side)).toEqual(["credit", "debit"]);
    expect(rev.date).toBe("2026-12-20");
    expect(base).toEqual(snapshot);
    expect(checkJournal(rev).ok).toBe(true);
  });
});

describe("taxByRate", () => {
  it("税率ごとに合計して1回だけ切り捨てる", () => {
    // 1品ずつ切り捨てると 33+33+33=99、合計後切り捨ては 100
    const lines = [{ amount: 333, rate: 10 as const }, { amount: 333, rate: 10 as const }, { amount: 334, rate: 10 as const }];
    expect(taxByRate(lines)).toEqual([{ rate: 10, base: 1000, tax: 100 }]);
  });
  it("10%と8%を分けて計算し、10%を先に並べる", () => {
    const lines = [{ amount: 165000, rate: 10 as const }, { amount: 48000, rate: 8 as const }];
    expect(taxByRate(lines)).toEqual([
      { rate: 10, base: 165000, tax: 16500 },
      { rate: 8, base: 48000, tax: 3840 },
    ]);
    expect(totalWithTax(lines)).toBe(165000 + 16500 + 48000 + 3840);
  });
});

describe("withholdingTax", () => {
  it("100万円以下は 10.21%、1円未満は切り捨て", () => {
    expect(withholdingTax(100000)).toBe(10210);
    expect(withholdingTax(880000)).toBe(89848); // 880,000 × 10.21% = 89,848
    expect(withholdingTax(333333)).toBe(34033); // 34,033.26… → 切り捨て
  });
  it("ちょうど 100万円は 102,100 円", () => expect(withholdingTax(1_000_000)).toBe(102100));
  it("100万円を超える部分は 20.42%", () => {
    expect(withholdingTax(1_100_000)).toBe(102100 + 20420); // 超過 10万円 × 20.42%
    expect(withholdingTax(1_000_001)).toBe(102100); // 超過 1円 × 20.42% = 0.2042 → 切り捨て
  });
  it("0 円は 0 円", () => expect(withholdingTax(0)).toBe(0));
  it("整数でない・負の金額は受け付けない", () => {
    expect(() => withholdingTax(-1)).toThrow(RangeError);
    expect(() => withholdingTax(100.5)).toThrow(RangeError);
  });
});

describe("calcInvoice", () => {
  it("税率ごとに合計して端数処理は 1 回", () => {
    // 105 円 × 3 行。行ごとに切り捨てると 10 + 10 + 10 = 30 だが、税率ごとの合計 315 円から 1 回で計算すると 31 になる
    const a = calcInvoice([{ qty: 1, unitPrice: 105, rate: 10 }, { qty: 1, unitPrice: 105, rate: 10 }, { qty: 1, unitPrice: 105, rate: 10 }]);
    expect(a.net).toBe(315);
    expect(a.tax).toBe(31); // 315 × 10% = 31.5 → 31
    expect(a.total).toBe(346);
  });
  it("源泉徴収あり: 税抜の額に対して計算し、差引額を出す", () => {
    const a = calcInvoice([{ qty: 1, unitPrice: 180000, rate: 10 }, { qty: 4, unitPrice: 6000, rate: 10 }], { withholding: true });
    expect(a.net).toBe(204000);
    expect(a.total).toBe(224400);
    expect(a.withholdingBase).toBe(204000);
    expect(a.withholding).toBe(20828); // 204,000 × 10.21% = 20,828.4
    expect(a.payable).toBe(203572);
  });
  it("適格請求書でないものは、税込の額が源泉徴収の対象", () => {
    const a = calcInvoice([{ qty: 1, unitPrice: 50000, rate: 10 }], { withholding: true, qualified: false });
    expect(a.withholdingBase).toBe(55000);
    expect(a.withholding).toBe(5615); // 55,000 × 10.21% = 5,615.5
  });
  it("源泉なしなら差引額は税込合計と同じ", () => {
    const a = calcInvoice([{ qty: 2, unitPrice: 1000, rate: 8 }]);
    expect(a.withholding).toBe(0);
    expect(a.payable).toBe(a.total);
  });
  it("数量・単価が不正なら受け付けない", () => {
    expect(() => calcInvoice([{ qty: 0, unitPrice: 100, rate: 10 }])).toThrow(RangeError);
    expect(() => calcInvoice([{ qty: 1, unitPrice: -1, rate: 10 }])).toThrow(RangeError);
    expect(() => calcInvoice([{ qty: 1, unitPrice: 10.5, rate: 10 }])).toThrow(RangeError);
  });
});
