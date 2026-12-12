import { createStore } from "./store";
import { EXPENSES, INVOICES, JOURNALS, type Expense, type Invoice, type JournalRow } from "../data";

/** プロトタイプ用のメモリ状態。永続化は DB/API 導入後に置き換える。 */
export const app = createStore({
  invoices: INVOICES as Invoice[],
  invSelected: 0,
  invFilter: "all" as string,
  expenses: EXPENSES as Expense[],
  journals: JOURNALS as JournalRow[],
  journalDone: false,
  guideDismissed: false,
  docQuery: "",
  clockedIn: false,
});
