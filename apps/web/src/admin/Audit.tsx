import { useState } from "react";
import { Card, Sub, Tbl, inputCls } from "../components/ui";
import { Page } from "../components/Page";
import { admin } from "./state";

export function Audit() {
  const { audit } = admin.use();
  const [q, setQ] = useState("");
  const list = audit.filter((a) => !q.trim() || `${a.actor}${a.action}${a.target}`.includes(q.trim()));
  return (
    <Page title="監査ログ" desc="運営者が行った操作の記録です。消したり、書き換えたりはできません">
      <div className="mb-3"><input type="search" aria-label="監査ログを検索" className={`${inputCls} !w-[320px]`} placeholder="操作・対象・担当者で検索" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <Card>
        <Tbl cols={["日時", "担当者", "操作", ["IP アドレス", { hide: true }]]}>
          {list.map((a, i) => (
            <tr key={`${a.at}-${i}`}><td className="whitespace-nowrap tabular-nums">{a.at}</td><td>{a.actor}</td><td><b>{a.action}</b><Sub>{a.target}</Sub></td><td className="font-mono text-xs max-md:hidden">{a.ip}</td></tr>
          ))}
        </Tbl>
        {list.length === 0 && <div className="px-5 py-8 text-center text-sm text-text-muted">条件に合う記録がありません。</div>}
      </Card>
    </Page>
  );
}
