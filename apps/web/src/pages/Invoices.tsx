import { Link } from "@tanstack/react-router";
import { Download, Plus } from "lucide-react";
import { app } from "../lib/app-state";
import { toast } from "../lib/toast";
import { INV_STATUS, yen } from "../data";
import { Badge, Btn, Card, Empty, btnPrimary, hide, Sub, Tbl, TextHint } from "../components/ui";
import { InvoiceDoc } from "../components/InvoiceDoc";
import { totalsOf } from "../lib/invoice-calc";
import { usePrefs } from "../lib/prefs";
import { Page } from "../components/Page";

const FILTERS: [string, string][] = [["all", "すべて"], ["sent", "入金待ち"], ["overdue", "期日超過"], ["paid", "入金済み"], ["draft", "下書き"]];

export function Invoices() {
  const { view } = usePrefs();
  const { invoices: byView, invSelected, invFilter } = app.use();
  const invoices = byView[view];
  const list = invoices.map((inv, i) => ({ inv, i })).filter((x) => invFilter === "all" || x.inv.status === invFilter);
  const unpaid = invoices.filter((i) => i.status === "sent" || i.status === "overdue").reduce((s, i) => s + totalsOf(i).payable, 0);
  const sel = invoices[invSelected] ?? invoices[0]!;
  const markPaid = () => {
    if (sel.status === "paid") return toast("こちらはすでに入金済みです");
    app.set({ invoices: { ...byView, [view]: invoices.map((x, i) => (i === invSelected ? { ...x, status: "paid" as const } : x)) } });
    toast("入金を登録しました。消込仕訳も作成します");
  };
  return (
    <Page title="請求書" desc={`適格請求書(インボイス)対応 ・ ${view === "individual" ? "入金予定額" : "売掛残高"} ${yen(unpaid)}`}
      actions={<><Btn onClick={() => toast("CSVを出力しました(プロトタイプ)")}><Download size={16} />CSV出力</Btn><Link to="/demo/invoicing/invoices/new" className={btnPrimary}><Plus size={16} />請求書を作成する</Link></>}>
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
                    <td><b>{inv.client}</b><Sub>{inv.no}{inv.withholding && " ・ 源泉徴収あり"}</Sub></td>
                    <td className={hide}>{inv.due}</td><td><Badge tone={tone}>{label}</Badge></td><td className="num font-bold">{yen(totalsOf(inv).total)}</td>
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
