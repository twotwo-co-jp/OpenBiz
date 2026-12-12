import { Download, Plus } from "lucide-react";
import { taxByRate, totalWithTax } from "@openbiz/accounting";
import { app } from "../lib/app-state";
import { toast } from "../lib/toast";
import { INV_STATUS, yen, type Invoice } from "../data";
import { Badge, Btn, Card, Empty, hide, Sub, Tbl, TextHint } from "../components/ui";
import { Page } from "../components/Page";

const lineAmts = (inv: Invoice) => inv.items.map((i) => ({ amount: i.qty * i.price, rate: i.tax }));
const total = (inv: Invoice) => totalWithTax(lineAmts(inv));
const FILTERS: [string, string][] = [["all", "すべて"], ["sent", "入金待ち"], ["overdue", "期日超過"], ["paid", "入金済み"], ["draft", "下書き"]];

export function Invoices() {
  const { invoices, invSelected, invFilter } = app.use();
  const list = invoices.map((inv, i) => ({ inv, i })).filter((x) => invFilter === "all" || x.inv.status === invFilter);
  const unpaid = invoices.filter((i) => i.status === "sent" || i.status === "overdue").reduce((s, i) => s + total(i), 0);
  const sel = invoices[invSelected] ?? invoices[0]!;
  const markPaid = () => {
    if (sel.status === "paid") return toast("こちらはすでに入金済みです");
    app.set({ invoices: invoices.map((x, i) => (i === invSelected ? { ...x, status: "paid" as const } : x)) });
    toast("入金を登録しました。消込仕訳も作成します");
  };
  return (
    <Page title="請求書" desc={`適格請求書(インボイス)対応 ・ 売掛残高 ${yen(unpaid)}`}
      actions={<><Btn onClick={() => toast("CSVを出力しました(プロトタイプ)")}><Download size={16} />CSV出力</Btn><Btn primary onClick={() => toast("請求書の作成画面は準備中です")}><Plus size={16} />請求書を作成する</Btn></>}>
      <TextHint>一覧の行を選ぶと、右側に<b className="text-text">送付できる請求書プレビュー</b>が表示されます。入金を登録すると、消込の仕訳まで自動で作られます。</TextHint>
      <div role="tablist" className="mb-3 inline-flex flex-wrap gap-0.5 rounded-full border border-border bg-surface-muted p-1">
        {FILTERS.map(([v, l]) => (
          <button key={v} type="button" role="tab" aria-selected={invFilter === v} onClick={() => app.set({ invFilter: v })}
            className={`min-h-8 rounded-full px-4 text-[13px] ${invFilter === v ? "bg-surface font-bold text-text shadow-[var(--shadow)]" : "text-text-muted"}`}>{l}</button>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-4 max-xl:grid-cols-1">
        <Card title="請求書一覧" sub="行を選ぶとプレビューが切り替わります">
          {list.length === 0 ? (
            <Empty title="この条件に合う請求書がありません" action={<Btn small onClick={() => app.set({ invFilter: "all" })}>絞り込みを解除する</Btn>}>絞り込みを解除すると、すべての請求書が表示されます。</Empty>
          ) : (
            <Tbl cols={["取引先", ["お支払期日", { hide: true }], "状態", ["金額(税込)", { num: true }]]}>
              {list.map(({ inv, i }) => {
                const [label, tone] = INV_STATUS[inv.status];
                return (
                  <tr key={inv.no} className={`click ${i === invSelected ? "sel" : ""}`} onClick={() => app.set({ invSelected: i })}>
                    <td><b>{inv.client}</b><Sub>{inv.no}</Sub></td>
                    <td className={hide}>{inv.due}</td><td><Badge tone={tone}>{label}</Badge></td><td className="num font-bold">{yen(total(inv))}</td>
                  </tr>
                );
              })}
            </Tbl>
          )}
        </Card>
        <div>
          <InvoiceDoc inv={sel} />
          <div className="mt-3 flex flex-wrap gap-2">
            <Btn primary onClick={() => toast(`${sel.client} へ送付しました(プロトタイプ)`)}>メールで送付する</Btn>
            <Btn onClick={() => toast("PDFを保存しました(プロトタイプ)")}>PDFを保存する</Btn>
            <Btn onClick={markPaid}>入金を登録する</Btn>
          </div>
          <p className="mx-0.5 mt-2.5 text-xs text-text-muted">送付した請求書の控えは証憑管理に自動保存され、売上仕訳が生成されます。</p>
        </div>
      </div>
    </Page>
  );
}

function InvoiceDoc({ inv }: { inv: Invoice }) {
  const by = taxByRate(lineAmts(inv));
  return (
    <div className="card px-7 py-6">
      <div className="flex flex-wrap justify-between gap-3.5">
        <h3 className="m-0 text-[19px] font-bold tracking-[.35em]">請求書</h3>
        <div className="text-right text-[12.5px] leading-6 text-text-muted">請求番号 {inv.no}<br />発行日 {inv.issue}<br />お支払期日 {inv.due}</div>
      </div>
      <div className="mb-1 mt-4 text-base font-bold">{inv.client} 御中</div>
      <p className="m-0 mb-3.5 text-xs text-text-muted">下記のとおりご請求申し上げます。</p>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3.5">
        <div><div className="text-xs text-text-muted">ご請求金額(税込)</div><div className="text-[26px] font-bold tabular-nums">{yen(total(inv))}</div></div>
        <div className="text-right text-xs leading-6">株式会社サンプル商事<br />東京都千代田区丸の内1-1-1<br />登録番号 <span className="font-mono">T1234567890123</span></div>
      </div>
      <Tbl cols={["品目", ["数量", { num: true }], ["単価", { num: true }], ["税率", { num: true }], ["金額(税抜)", { num: true }]]}>
        {inv.items.map((it) => (
          <tr key={it.name}><td>{it.name}</td><td className="num">{it.qty} {it.unit}</td><td className="num">{yen(it.price)}</td><td className="num">{it.tax}%</td><td className="num">{yen(it.qty * it.price)}</td></tr>
        ))}
      </Tbl>
      <div className="mt-3.5 grid grid-cols-[1fr_auto] items-start gap-4 max-md:grid-cols-1">
        <div className="text-xs leading-6 text-text-muted">お振込先:みずほ銀行 丸の内支店 普通 1234567<br />口座名義 カ)サンプルシヨウジ<br />振込手数料は貴社にてご負担ください。</div>
        <table className="text-[13px]"><tbody>
          {by.map((b) => <tr key={b.rate}><td className="pr-4">{b.rate}%対象</td><td className="num pr-4">{yen(b.base)}</td><td className="num">消費税 {yen(b.tax)}</td></tr>)}
          <tr className="font-bold"><td className="pr-4 pt-1">合計(税込)</td><td /><td className="num pt-1">{yen(total(inv))}</td></tr>
        </tbody></table>
      </div>
      <p className="m-0 mt-3.5 text-xs text-text-muted">適格請求書(インボイス)として、税率ごとに区分した対価の額と消費税額を表示しています。端数処理は税率ごとに1回です。</p>
    </div>
  );
}
