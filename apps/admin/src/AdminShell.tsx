import { useEffect } from "react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";

import { applyPrefs, setPrefs, usePrefs } from "./lib/prefs";
import { Badge, Seg, Toaster } from "@openbiz/ui";
import { ADMIN_GROUPS } from "./lib/nav";

/** お客様向けアプリの URL(デモへのリンク用)。環境ごとに VITE_WEB_URL で変える。 */
const WEB_URL = (import.meta.env.VITE_WEB_URL as string | undefined) ?? "http://localhost:5173";

/** 運営者(プラットフォーム管理者)用の外枠。お客様向けの画面とは別物だと一目で分かるようにする。 */
export function AdminShell() {
  const prefs = usePrefs();
  useEffect(() => applyPrefs(prefs, true), [prefs]);
  const sid = useLocation({ select: (l) => l.pathname.split("/").filter(Boolean)[0] });

  return (
    <div className="workbench grid min-h-full md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="sticky top-0 flex h-screen flex-col overflow-y-auto border-r border-border bg-sidebar max-md:static max-md:h-auto">
        <div className="flex items-center gap-2.5 px-4 pb-3 pt-4">
          <img src="/logo-mark.svg" alt="" className="size-9" />
          <div className="leading-tight"><div className="text-base font-bold">Open<span className="text-primary">Biz</span></div><div className="text-[11px] font-semibold text-text-muted">運営管理</div></div>
        </div>
        <nav aria-label="運営管理メニュー" className="flex flex-col gap-px px-2.5 pb-4">
          {ADMIN_GROUPS.map((g) => (
            <div key={g.label}>
              <div className="px-2 pb-1 pt-3 text-[11px] font-semibold tracking-wider text-text-faint">{g.label}</div>
              {g.items.map((it) => (
                <Link key={it.id} to="/$sub" params={{ sub: it.id }} aria-current={sid === it.id ? "page" : undefined}
                  className={`flex min-h-9 items-center gap-2.5 rounded-lg px-3 py-1.5 text-[13.5px] hover:bg-surface-muted ${sid === it.id ? "bg-surface-muted font-bold text-text" : "text-text-muted"}`}>
                  <it.icon size={16} aria-hidden />{it.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        <div role="note" className="bg-warning-soft px-4 py-1.5 text-center text-xs font-semibold text-warning-text">
          運営管理の試作です。認証はまだ無く、表示はすべて架空のデータです。実際には運営者のアカウントだけが入れる画面にします。
        </div>
        <header className="sticky top-0 z-10 flex flex-wrap items-center gap-2.5 border-b border-border bg-background/90 px-6 py-2.5 backdrop-blur">
          <Badge tone="amber">運営者用</Badge>
          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <Seg label="テーマ" value={prefs.theme} onChange={(v) => setPrefs({ theme: v })} options={[["system", "自動"], ["light", "ライト"], ["dark", "ダーク"]]} />
            <a href={`${WEB_URL}/demo/home/dashboard?view=full`} className="text-[13px] font-semibold text-text-muted underline">お客様の画面(デモ)</a>
            <span title="運営者 佐藤" className="grid size-9 place-items-center rounded-full bg-module-settings text-[13px] font-bold text-on-module">佐</span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1280px] px-8 pb-16 pt-6"><Outlet /></main>
      </div>
      <Toaster />
    </div>
  );
}
