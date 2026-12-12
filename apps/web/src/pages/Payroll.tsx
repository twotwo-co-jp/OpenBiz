import { useState } from "react";
import { Check, Download, Receipt, Wallet } from "lucide-react";
import { EMPLOYEES, yen } from "../data";
import { toast } from "../lib/toast";
import { Btn, Card, hide, Badge, Kpi, Sub, Tbl, TextHint } from "../components/ui";
import { Page } from "../components/Page";

export const payTotals = (e: (typeof EMPLOYEES)[number]) => {
  const gross = e.base + e.overtime + e.commute;
  const deduct = e.health + e.pension + e.employ + e.incomeTax + e.resident;
  return { gross, deduct, net: gross - deduct };
};
const sum = (f: (e: (typeof EMPLOYEES)[number]) => number) => EMPLOYEES.reduce((s, e) => s + f(e), 0);

export function Payroll() {
  const [sel, setSel] = useState(1);
  const e = EMPLOYEES[sel]!, t = payTotals(e);
  const tot = { gross: sum((x) => payTotals(x).gross), deduct: sum((x) => payTotals(x).deduct), net: sum((x) => payTotals(x).net) };
  const Row = ({ k, v, bold }: { k: string; v: number; bold?: boolean }) => <><dt className="text-text-muted">{k}</dt><dd className={`m-0 text-right tabular-nums ${bold ? "font-bold" : ""}`}>{yen(v)}</dd></>;
  return (
    <Page title="給与計算" desc="2026年12月分 ・ 支給日 12月25日 ・ 対象 8名"
      actions={<><Btn onClick={() => toast("全銀フォーマットの振込データを出力しました(プロトタイプ)")}><Download size={16} />全銀振込データ</Btn><Btn primary onClick={() => toast("給与を確定しました。明細配信も予約済みです(プロトタイプ)")}><Check size={16} />給与を確定する</Btn></>}>
      <TextHint>従業員の行を選ぶと明細プレビューが切り替わります。<b className="text-text">給与を確定する</b>と、人件費の仕訳と明細の配信までまとめて予約されます。</TextHint>
      <div className="mb-3.5 grid grid-cols-3 gap-4 max-md:grid-cols-1">
        <Kpi label="支給総額" value={yen(tot.gross)} note={<span className="text-text-muted">基本給・残業・通勤手当</span>} icon={Wallet} color="module-payroll" />
        <Kpi label="控除総額" value={yen(tot.deduct)} note={<span className="text-text-muted">社会保険・税金</span>} icon={Receipt} color="module-payroll" />
        <Kpi label="差引支給総額" value={yen(tot.net)} note={<span className="text-text-muted">振込総額と一致します</span>} icon={Check} color="module-payroll" />
      </div>
      <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] items-start gap-4 max-xl:grid-cols-1">
        <Card title="給与計算一覧" sub="行を選ぶと明細プレビューが切り替わります">
          <Tbl cols={["従業員", ["基本給", { num: true, hide: true }], ["残業手当", { num: true, hide: true }], ["支給合計", { num: true }], ["控除合計", { num: true }], ["差引支給額", { num: true }]]}
            foot={<><td>合計(8名)</td><td className={`num ${hide}`}>{yen(sum((x) => x.base))}</td><td className={`num ${hide}`}>{yen(sum((x) => x.overtime))}</td><td className="num">{yen(tot.gross)}</td><td className="num">{yen(tot.deduct)}</td><td className="num">{yen(tot.net)}</td></>}>
            {EMPLOYEES.map((x, i) => {
              const p = payTotals(x);
              return (
                <tr key={x.id} className={`click ${i === sel ? "sel" : ""}`} onClick={() => setSel(i)}>
                  <td><b>{x.name}</b><Sub>{x.dept}</Sub></td>
                  <td className={`num ${hide}`}>{yen(x.base)}</td><td className={`num ${hide}`}>{yen(x.overtime)}</td>
                  <td className="num">{yen(p.gross)}</td><td className="num">{yen(p.deduct)}</td><td className="num font-bold">{yen(p.net)}</td>
                </tr>
              );
            })}
          </Tbl>
        </Card>
        <Card title="給与明細プレビュー" sub={`${e.name}(${e.id})・ ${e.role} ・ 2026年12月分`} right={<Badge tone="amber">確定前</Badge>}>
          <div className="p-5">
            <div className="mb-1.5 text-xs font-bold text-text-muted">支給</div>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px]">
              <Row k="基本給" v={e.base} /><Row k="残業手当" v={e.overtime} /><Row k="通勤手当" v={e.commute} /><Row k="支給合計" v={t.gross} bold />
            </dl>
            <div className="mb-1.5 mt-3.5 text-xs font-bold text-text-muted">控除</div>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px]">
              <Row k="健康保険料" v={e.health} /><Row k="厚生年金保険料" v={e.pension} /><Row k="雇用保険料" v={e.employ} /><Row k="源泉所得税" v={e.incomeTax} /><Row k="住民税(特別徴収)" v={e.resident} /><Row k="控除合計" v={t.deduct} bold />
            </dl>
            <div className="mt-3.5 flex items-center justify-between border-t border-border pt-3"><span className="font-bold">差引支給額</span><span className="text-[21px] font-bold tabular-nums">{yen(t.net)}</span></div>
            <p className="m-0 mt-2.5 text-xs text-text-muted">サンプル値です。実際の料率は規則パック jp-tax-rules から計算します(実装予定)。</p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
