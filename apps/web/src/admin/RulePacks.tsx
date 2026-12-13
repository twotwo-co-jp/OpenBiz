import { Badge, Card, Sub, Tbl } from "../components/ui";
import { Page } from "../components/Page";
import { RULE_PACKS, RULE_STATUS } from "./data";

export function RulePacks() {
  return (
    <Page title="規則パック" desc="税率・源泉徴収・インボイスの要件など、制度ごとの計算ルールを、バージョンを付けて配信します">
      <Card>
        <Tbl cols={["規則パック", "バージョン", ["施行日", { hide: true }], "状態", ["配信率", { num: true }]]}>
          {RULE_PACKS.map((r) => {
            const [label, tone] = RULE_STATUS[r.status];
            return (
              <tr key={r.id}>
                <td><b>{r.name}</b><Sub>{r.id} ・ {r.note}</Sub></td>
                <td className="font-mono">v{r.version}</td><td className="max-md:hidden">{r.effective}</td>
                <td><Badge tone={tone}>{label}</Badge></td>
                <td className="num">
                  <span className="inline-flex items-center gap-2"><span className="h-2 w-16 overflow-hidden rounded-full bg-surface-muted" aria-hidden><i className="block h-full rounded-full bg-brand" style={{ width: `${r.rollout}%` }} /></span><span className="w-9 tabular-nums">{r.rollout}%</span></span>
                </td>
              </tr>
            );
          })}
        </Tbl>
      </Card>
      <p className="mx-0.5 mt-3 text-xs leading-6 text-text-muted">配信率は、新しいバージョンを使う事業所の割合です。少数の事業所に先行して配信し、問題がなければ広げます。バージョンの内容は、この画面のサンプルであり、実際の制度の最終的な内容ではありません。</p>
    </Page>
  );
}
