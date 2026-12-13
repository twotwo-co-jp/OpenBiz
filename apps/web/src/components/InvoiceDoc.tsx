import { taxByRate } from "@openbiz/accounting";
import { yen, type Invoice } from "../data";
import { PROFILES } from "../lib/demo-profile";
import { usePrefs } from "../lib/prefs";
import { lineAmts, totalsOf } from "../lib/invoice-calc";
import { Tbl } from "./ui";

/** 請求書のプレビュー(一覧の右側と、作成画面で使う)。 */
export function InvoiceDoc({ inv }: { inv: Invoice }) {
  const { view } = usePrefs();
  const issuer = PROFILES[view].issuer;
  const qualified = inv.qualified !== false;
  const by = taxByRate(lineAmts(inv));
  const t = totalsOf(inv);
  return (
    <div className="card px-7 py-6">
      <div className="flex flex-wrap justify-between gap-3.5">
        <h3 className="m-0 text-[19px] font-bold tracking-[.35em]">請求書</h3>
        <div className="text-right text-[12.5px] leading-6 text-text-muted">請求番号 {inv.no}<br />発行日 {inv.issue}<br />お支払期日 {inv.due}</div>
      </div>
      <div className="mb-1 mt-4 text-base font-bold">{inv.client || "(取引先を入力してください)"} 御中</div>
      <p className="m-0 mb-3.5 text-xs text-text-muted">下記のとおりご請求申し上げます。</p>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3.5">
        <div>
          <div className="text-xs text-text-muted">ご請求金額(税込)</div>
          <div className="text-[26px] font-bold tabular-nums">{yen(t.total)}</div>
        </div>
        <div className="text-right text-xs leading-6">
          {issuer.name}<br />{issuer.address}
          {qualified && <><br />登録番号 <span className="font-mono">{issuer.regNo}</span></>}
        </div>
      </div>
      <Tbl cols={["品目", ["数量", { num: true }], ["単価", { num: true }], ...(qualified ? [["税率", { num: true }] as [string, { num: boolean }]] : []), [qualified ? "金額(税抜)" : "金額", { num: true }]]}>
        {inv.items.map((it, i) => (
          <tr key={`${it.name}-${i}`}>
            <td>{it.name || "—"}</td><td className="num">{it.qty} {it.unit}</td><td className="num">{yen(it.price)}</td>
            {qualified && <td className="num">{it.tax}%</td>}
            <td className="num">{yen(it.qty * it.price)}</td>
          </tr>
        ))}
      </Tbl>
      <div className="mt-3.5 grid grid-cols-[1fr_auto] items-start gap-4 max-md:grid-cols-1">
        <div className="text-xs leading-6 text-text-muted">お振込先:{issuer.bank[0]}<br />{issuer.bank[1]}<br />振込手数料は貴社にてご負担ください。</div>
        <table className="text-[13px]"><tbody>
          {qualified && by.map((b) => <tr key={b.rate}><td className="pr-4">{b.rate}%対象</td><td className="num pr-4">{yen(b.base)}</td><td className="num">消費税 {yen(b.tax)}</td></tr>)}
          <tr className="font-bold"><td className="pr-4 pt-1">合計(税込)</td><td /><td className="num pt-1">{yen(t.total)}</td></tr>
          {inv.withholding && <>
            <tr><td className="pr-4 pt-1">源泉徴収税額</td><td /><td className="num pt-1">−{yen(t.withholding)}</td></tr>
            <tr className="font-bold"><td className="pr-4 pt-1">ご請求額(差引)</td><td /><td className="num pt-1">{yen(t.payable)}</td></tr>
          </>}
        </tbody></table>
      </div>
      <div className="mt-3.5 grid gap-1 text-xs leading-6 text-text-muted">
        {qualified
          ? <p className="m-0">適格請求書(インボイス)として、税率ごとに区分した対価の額と消費税額を表示しています。端数処理は税率ごとに1回です。</p>
          : <p className="m-0">この請求書は、適格請求書(インボイス)ではありません(登録番号がないため)。</p>}
        {inv.withholding && (
          <p className="m-0">
            源泉徴収税額は、{qualified ? `消費税額を区分して記載しているため、税抜の報酬額 ${yen(t.withholdingBase)}` : `消費税額を区分していないため、税込の報酬額 ${yen(t.withholdingBase)}`}に対して、10.21%(100万円を超える部分は 20.42%)で計算し、1円未満を切り捨てています。計算例であり、税務上の判断は専門家にご相談ください。
          </p>
        )}
      </div>
    </div>
  );
}
