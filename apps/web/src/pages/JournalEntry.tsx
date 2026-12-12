import { useMemo, useState } from "react";
import { checkJournal, type JournalLine } from "@openbiz/accounting";
import { Page } from "../components/Page";
import { app } from "../lib/app-state";
import { toast } from "../lib/toast";
import { Btn, Card, hide, Sub, Tbl, TextHint } from "../components/ui";

const ACCOUNTS = ["現金", "普通預金", "売掛金", "買掛金", "未払金", "預り金", "資本金", "売上高", "仕入高", "給料手当", "法定福利費", "地代家賃", "水道光熱費", "通信費", "旅費交通費", "消耗品費", "会議費", "支払手数料", "広告宣伝費", "外注費", "租税公課", "雑費", "仮払消費税", "仮受消費税"];
const yen = (n: number) => "¥" + n.toLocaleString("ja-JP");
const today = () => new Date().toLocaleDateString("sv-SE");

// 画面上の1行 = 借方と貸方を横に並べた入力行。保存時に JournalLine[] へ展開する。
interface Row { dAcc: string; dAmt: string; cAcc: string; cAmt: string }
const blank = (): Row => ({ dAcc: "", dAmt: "", cAcc: "", cAmt: "" });
const toYen = (s: string) => (s === "" ? 0 : Number(s));

function toLines(rows: Row[]): JournalLine[] {
  const out: JournalLine[] = [];
  for (const r of rows) {
    if (r.dAcc || r.dAmt) out.push({ side: "debit", account: r.dAcc, amount: toYen(r.dAmt) });
    if (r.cAcc || r.cAmt) out.push({ side: "credit", account: r.cAcc, amount: toYen(r.cAmt) });
  }
  return out;
}

export function JournalEntry() {
  const [date, setDate] = useState(today());
  const [description, setDescription] = useState("");
  const [rows, setRows] = useState<Row[]>([{ ...blank(), dAcc: "旅費交通費", cAcc: "現金" }, blank()]);
  const { journals } = app.use();

  const check = useMemo(() => checkJournal({ date, description, lines: toLines(rows) }), [date, description, rows]);
  const hasAmount = check.debit > 0 || check.credit > 0;
  // Enter で次のセルへ(IME 変換確定の Enter は除く)。最後のセルでは行を追加する。
  const onKey = (e: React.KeyboardEvent<HTMLTableSectionElement>) => {
    const t = e.target;
    if (e.key !== "Enter" || e.nativeEvent.isComposing || !(t instanceof HTMLInputElement)) return;
    e.preventDefault();
    const cells = [...e.currentTarget.querySelectorAll("input")];
    const next = cells[cells.indexOf(t) + 1];
    if (next) { next.focus(); next.select(); } else setRows((rs) => [...rs, blank()]);
  };
  const update = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  const cell = "h-8 w-full rounded-sm border border-transparent bg-transparent px-2 hover:border-input-border focus:border-focus-ring focus:bg-surface";
  return (
    <Page title="仕訳入力" desc="証憑と双方向に紐づきます(電帳法対応)" actions={<Btn onClick={() => toast("明細CSVの取込は準備中です")}>明細CSVを取り込む</Btn>}>
      <TextHint><b className="text-text">仕訳は借方と貸方の合計が合えば登録できます。</b>科目はキーボードで入力補完されます。Enter で次のセルへ移動します。</TextHint>
      <datalist id="accounts">{ACCOUNTS.map((a) => <option key={a} value={a} />)}</datalist>
      <section className="card">
        <div className="grid grid-cols-[170px_1fr] gap-3 p-5">
          <label className="text-xs font-semibold text-text-muted">取引日
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 h-[var(--field-h)] w-full rounded-md border border-input-border bg-surface px-3 text-sm font-normal text-text" />
          </label>
          <label className="text-xs font-semibold text-text-muted">摘要
            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="例)客先訪問の交通費" className="mt-1 h-[var(--field-h)] w-full rounded-md border border-input-border bg-surface px-3 text-sm font-normal text-text" />
          </label>
        </div>
        <table className="w-full border-collapse text-[13.5px]">
          <thead>
            <tr className="bg-surface-muted text-left text-xs font-semibold text-text-muted">
              <th className="px-3 py-2">借方科目</th><th className="num px-3 py-2">借方金額</th><th className="px-3 py-2">貸方科目</th><th className="num px-3 py-2">貸方金額</th><th className="w-10" />
            </tr>
          </thead>
          <tbody onKeyDown={onKey}>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-border" style={{ height: "var(--row-h)" }}>
                <td className="px-1.5"><input list="accounts" aria-label={`借方科目 ${i + 1}行目`} value={r.dAcc} onChange={(e) => update(i, { dAcc: e.target.value })} className={cell} /></td>
                <td className="px-1.5"><input type="number" min={0} aria-label={`借方金額 ${i + 1}行目`} value={r.dAmt} onChange={(e) => update(i, { dAmt: e.target.value })} className={`${cell} num`} /></td>
                <td className="px-1.5"><input list="accounts" aria-label={`貸方科目 ${i + 1}行目`} value={r.cAcc} onChange={(e) => update(i, { cAcc: e.target.value })} className={cell} /></td>
                <td className="px-1.5"><input type="number" min={0} aria-label={`貸方金額 ${i + 1}行目`} value={r.cAmt} onChange={(e) => update(i, { cAmt: e.target.value })} className={`${cell} num`} /></td>
                <td><button type="button" aria-label={`${i + 1}行目を削除`} onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((_, j) => j !== i) : [blank()]))} className="size-8 rounded-sm text-text-faint hover:bg-error-soft hover:text-error-text">×</button></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-surface-muted font-bold">
              <td className="px-3 py-2">合計</td><td className="num px-3">{yen(check.debit)}</td>
              <td className="px-3" aria-live="polite">
                {!hasAmount ? "貸借差額 ¥0" : check.diff === 0 ? <span className="text-success-text">貸借一致 ✓</span> : <span className="text-error-text">貸借差額 {yen(Math.abs(check.diff))}({check.diff > 0 ? "借方超過" : "貸方超過"})</span>}
              </td>
              <td className="num px-3">{yen(check.credit)}</td><td />
            </tr>
          </tfoot>
        </table>
        <div className="flex flex-wrap items-center gap-2 p-5">
          <button type="button" onClick={() => setRows((rs) => [...rs, blank()])} className="h-8 rounded-full border border-input-border bg-surface px-4 text-[12.5px] font-bold hover:bg-surface-muted">+ 行を追加する</button>
          <span className="text-xs text-text-muted">{(!hasAmount ? "金額を入力してください" : check.ok ? "登録できます" : "貸借を一致させてください")}</span>
          <button type="button" disabled={!check.ok}
            onClick={() => {
              const first = toLines(rows);
              const d = first.find((l) => l.side === "debit"), c = first.find((l) => l.side === "credit");
              app.set((st) => ({ journalDone: true, journals: [{ date: date.replace(/-/g, "/"), no: `J-${1043 + st.journals.length - 5}`, desc: description || "(摘要なし)", debit: d?.account || "—", credit: c?.account || "—", amt: check.debit, src: "手入力" }, ...st.journals] }));
              setRows([blank(), blank()]); setDescription(""); toast("仕訳を登録しました(メモリ上のみ・API 接続前)");
            }}
            className="ml-auto h-[var(--field-h)] rounded-full bg-primary px-5 text-[13.5px] font-bold text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45">仕訳を登録する</button>
        </div>
      </section>
      <Card title="最近の仕訳" sub="登録済み仕訳は上書きできません。訂正は赤伝(反対仕訳)で行います" className="mt-3.5">
        <Tbl cols={[["取引日", { hide: true }], "摘要", "借方", ["貸方", { hide: true }], ["金額", { num: true }]]}>
          {journals.map((e) => (
            <tr key={e.no}><td className={`${hide} text-text-muted`}>{e.date}</td><td><span className="font-mono text-xs text-text-muted">{e.no}</span><div className="font-bold">{e.desc}</div><Sub>{e.src}</Sub></td><td>{e.debit}</td><td className={hide}>{e.credit}</td><td className="num font-bold">{yen(e.amt)}</td></tr>
          ))}
        </Tbl>
      </Card>
    </Page>
  );
}
