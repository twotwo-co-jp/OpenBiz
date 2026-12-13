import { useState } from "react";
import { toast } from "../lib/toast";
import { Badge, Btn, Card, Seg, Sub, Tbl, inputCls } from "../components/ui";
import { Page } from "../components/Page";
import { admin, logAudit } from "./state";
import { TENANT_STATUS, type Tenant, type TenantStatus } from "./data";

const FILTERS: [TenantStatus | "all", string][] = [["all", "すべて"], ["active", "利用中"], ["trial", "お試し中"], ["suspended", "停止中"], ["closed", "解約済み"]];

export function Tenants() {
  const { tenants } = admin.use();
  const [q, setQ] = useState("");
  const [f, setF] = useState<TenantStatus | "all">("all");
  const [sel, setSel] = useState<string>(tenants[0]!.id);
  const [confirm, setConfirm] = useState(false);
  const list = tenants.filter((t) => (f === "all" || t.status === f) && (!q.trim() || `${t.name}${t.id}${t.owner}`.includes(q.trim())));
  const cur = tenants.find((t) => t.id === sel) ?? tenants[0]!;

  const setStatus = (t: Tenant, status: TenantStatus, verb: string) => {
    admin.set({ tenants: tenants.map((x) => (x.id === t.id ? { ...x, status } : x)) });
    logAudit(`事業所を${verb}`, `${t.id} ${t.name}`);
    toast(`${t.name} を${verb}しました。監査ログに記録しました`);
    setConfirm(false);
  };

  return (
    <Page title="事業所" desc={`全 ${tenants.length} 件 ・ ${list.length} 件を表示`}>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <input type="search" aria-label="事業所を検索" className={`${inputCls} !w-[280px]`} placeholder="名前・ID・代表者で検索" value={q} onChange={(e) => setQ(e.target.value)} />
        <Seg label="状態で絞り込む" value={f} onChange={setF} options={FILTERS} />
      </div>
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-4 max-xl:grid-cols-1">
        <Card>
          <Tbl cols={["事業所", "区分", "状態", ["ユーザー", { num: true }], ["最終利用", { hide: true }]]}>
            {list.map((t) => {
              const [label, tone] = TENANT_STATUS[t.status];
              return (
                <tr key={t.id} className={`click ${t.id === cur.id ? "sel" : ""}`} onClick={() => { setSel(t.id); setConfirm(false); }}>
                  <td><b>{t.name}</b><Sub>{t.id}</Sub></td><td>{t.kind}</td><td><Badge tone={tone}>{label}</Badge></td>
                  <td className="num">{t.users}</td><td className="max-md:hidden">{t.lastSeen}</td>
                </tr>
              );
            })}
          </Tbl>
          {list.length === 0 && <div className="px-5 py-8 text-center text-sm text-text-muted">条件に合う事業所がありません。</div>}
        </Card>

        <Card title={cur.name} sub={`${cur.id} ・ ${cur.kind}`} right={<Badge tone={TENANT_STATUS[cur.status][1]}>{TENANT_STATUS[cur.status][0]}</Badge>}>
          <dl className="m-0 grid grid-cols-[110px_1fr] gap-y-2.5 px-5 py-4 text-[13.5px]">
            <dt className="text-text-muted">代表者</dt><dd className="m-0">{cur.owner}</dd>
            <dt className="text-text-muted">登録日</dt><dd className="m-0">{cur.createdAt}</dd>
            <dt className="text-text-muted">最終利用</dt><dd className="m-0">{cur.lastSeen}</dd>
            <dt className="text-text-muted">ユーザー数</dt><dd className="m-0">{cur.users}</dd>
            <dt className="text-text-muted">今月の請求書</dt><dd className="m-0">{cur.invoicesThisMonth} 件</dd>
          </dl>
          <div className="border-t border-border px-5 py-4">
            {cur.status === "closed" ? <p className="m-0 text-xs text-text-muted">解約済みの事業所は、ここから操作できません。</p>
              : confirm ? (
                <div className="grid gap-2.5">
                  <p className="m-0 text-[13px] leading-6">{cur.status === "suspended" ? `${cur.name} を再開します。ログインできるようになります。` : `${cur.name} を停止します。ログインできなくなります(データは消えません)。`}操作は監査ログに残ります。</p>
                  <div className="flex gap-2">
                    <Btn primary onClick={() => (cur.status === "suspended" ? setStatus(cur, "active", "再開") : setStatus(cur, "suspended", "停止"))}>{cur.status === "suspended" ? "再開する" : "停止する"}</Btn>
                    <Btn onClick={() => setConfirm(false)}>やめる</Btn>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Btn danger={cur.status !== "suspended"} onClick={() => setConfirm(true)}>{cur.status === "suspended" ? "再開する" : "停止する"}</Btn>
                  <Btn onClick={() => { logAudit("代理ログインを開始", `${cur.id} ${cur.name}(本人の同意あり)`); toast("代理ログインを記録しました(試作では画面は切り替わりません)"); }}>代理ログイン</Btn>
                </div>
              )}
            <p className="m-0 mt-3 text-xs leading-6 text-text-muted">代理ログインは、お客様の同意がある場合だけ使い、開始と終了を監査ログに記録します。</p>
          </div>
        </Card>
      </div>
    </Page>
  );
}
