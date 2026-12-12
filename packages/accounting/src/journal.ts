/** 金額は常に円の整数。小数・負数は許さない(赤伝は貸借を入れ替えて表す)。 */
export type Side = "debit" | "credit";

export interface JournalLine {
  side: Side;
  account: string;
  amount: number;
  taxKind?: string;
}

export interface JournalDraft {
  date: string; // YYYY-MM-DD
  description: string;
  lines: JournalLine[];
}

export type JournalIssue =
  | { code: "too_few_lines" }
  | { code: "no_debit" | "no_credit" }
  | { code: "line_account_missing"; index: number }
  | { code: "line_amount_invalid"; index: number }
  | { code: "unbalanced"; debit: number; credit: number };

export interface JournalCheck {
  ok: boolean;
  debit: number;
  credit: number;
  diff: number; // debit - credit
  issues: JournalIssue[];
}

const isYen = (n: number) => Number.isSafeInteger(n) && n > 0;

export function checkJournal(draft: JournalDraft): JournalCheck {
  const issues: JournalIssue[] = [];
  let debit = 0;
  let credit = 0;
  if (draft.lines.length < 2) issues.push({ code: "too_few_lines" });
  draft.lines.forEach((l, index) => {
    if (!l.account.trim()) issues.push({ code: "line_account_missing", index });
    if (!isYen(l.amount)) {
      issues.push({ code: "line_amount_invalid", index });
      return;
    }
    if (l.side === "debit") debit += l.amount;
    else credit += l.amount;
  });
  if (!draft.lines.some((l) => l.side === "debit")) issues.push({ code: "no_debit" });
  if (!draft.lines.some((l) => l.side === "credit")) issues.push({ code: "no_credit" });
  if (debit !== credit) issues.push({ code: "unbalanced", debit, credit });
  return { ok: issues.length === 0, debit, credit, diff: debit - credit, issues };
}

/** 赤伝(反対仕訳): 貸借を入れ替えた新しい仕訳。元の仕訳は変更しない。 */
export function reverseJournal(original: JournalDraft, date: string): JournalDraft {
  return {
    date,
    description: `【赤伝】${original.description}`,
    lines: original.lines.map((l) => ({
      ...l,
      side: l.side === "debit" ? "credit" : "debit",
    })),
  };
}
