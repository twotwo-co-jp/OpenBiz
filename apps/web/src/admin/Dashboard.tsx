import { Link } from "@tanstack/react-router";
import { Building2, ShieldAlert, UserCheck, UserPlus } from "lucide-react";
import { Badge, Card, Kpi, Sub } from "../components/ui";
import { Page } from "../components/Page";
import { admin } from "./state";
import { HEALTH, NEW_TENANTS_PER_MONTH, RULE_PACKS, RULE_STATUS } from "./data";

export function Dashboard() {
  const { tenants, audit } = admin.use();
  const live = tenants.filter((t) => t.status === "active" || t.status === "trial");
  const users = live.reduce((s, t) => s + t.users, 0);
  const suspended = tenants.filter((t) => t.status === "suspended").length;
  const thisMonth = tenants.filter((t) => t.createdAt.startsWith("2026/12")).length;
  const max = Math.max(...NEW_TENANTS_PER_MONTH.map((x) => x.v), 1);

  return (
    <Page title="ダッシュボード" desc="OpenBiz 全体の状況(架空のデータ)">
      <div className="grid grid-cols-4 gap-4 max-xl:grid-cols-2">
        <Kpi label="利用中の事業所" value={`${live.length}`} note={<span className="text-text-muted">解約済みを除く {tenants.length - 1} 件中</span>} icon={Building2} color="module-home" />
        <Kpi label="利用中のユーザー" value={`${users}`} note={<span className="text-text-muted">利用中・お試し中の事業所の合計</span>} icon={UserCheck} color="module-accounting" />
        <Kpi label="今月の新規事業所" value={`${thisMonth}`} note={<span className="text-text-muted">12月</span>} icon={UserPlus} color="module-invoicing" />
        <Kpi label="停止中の事業所" value={`${suspended}`} note={<Link to="/admin/tenants" className="font-semibold text-primary underline">事業所の一覧へ</Link>} icon={ShieldAlert} color="module-yearend" />
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-4 max-xl:grid-cols-1">
        <Card title="新しい事業所の数" sub="月ごと(件)">
          <div className="flex h-[190px] items-end gap-4 px-6 pb-4 pt-6" role="img" aria-label="月ごとの新規事業所数">
            {NEW_TENANTS_PER_MONTH.map((x) => (
              <div key={x.m} className="flex flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-xs font-bold tabular-nums">{x.v}</span>
                <div className="w-full max-w-[44px] rounded-t-lg bg-brand" style={{ height: `${Math.max((x.v / max) * 120, 3)}px` }} />
                <span className="text-xs text-text-muted">{x.m}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="システムの状態" right={<Link to="/admin/$sub" params={{ sub: "system" }} className="text-xs font-semibold text-text-muted underline">詳しく</Link>}>
          <ul className="m-0 list-none p-0">
            {HEALTH.map((h) => (
              <li key={h.name} className="flex items-center gap-3 border-b border-border px-5 py-3 text-[13.5px] last:border-0">
                <span className={`size-2.5 rounded-full ${h.ok ? "bg-success" : "bg-error"}`} aria-hidden /><span>{h.name}</span>
                <span className="ml-auto font-semibold tabular-nums">{h.value}</span><span className="sr-only">{h.ok ? "正常" : "異常"}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 max-xl:grid-cols-1">
        <Card title="規則パックの配信" right={<Link to="/admin/rule-packs" className="text-xs font-semibold text-text-muted underline">一覧へ</Link>}>
          <ul className="m-0 list-none p-0">
            {RULE_PACKS.filter((r) => r.status !== "retired").map((r) => {
              const [label, tone] = RULE_STATUS[r.status];
              return (
                <li key={r.id} className="flex items-center gap-3 border-b border-border px-5 py-3 text-[13.5px] last:border-0">
                  <div className="min-w-0"><b>{r.name}</b><Sub>v{r.version} ・ 施行 {r.effective}</Sub></div>
                  <span className="ml-auto flex shrink-0 items-center gap-2"><span className="text-xs tabular-nums text-text-muted">{r.rollout}%</span><Badge tone={tone}>{label}</Badge></span>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card title="最近の運営操作" right={<Link to="/admin/audit" className="text-xs font-semibold text-text-muted underline">監査ログへ</Link>}>
          <ul className="m-0 list-none p-0">
            {audit.slice(0, 5).map((a, i) => (
              <li key={i} className="border-b border-border px-5 py-3 text-[13.5px] last:border-0">
                <div><b>{a.action}</b> <span className="text-text-muted">・ {a.actor}</span></div>
                <Sub>{a.at} ・ {a.target}</Sub>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
