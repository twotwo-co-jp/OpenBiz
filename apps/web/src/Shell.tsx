import { useEffect } from "react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Menu, Search } from "lucide-react";
import { Toaster, toast } from "./lib/toast";
import { app } from "./lib/app-state";
import { useNavigate } from "@tanstack/react-router";
import { MODULES, findModule, firstSub, groupKey, modulesFor, type Group, type Module } from "./modules";
import { applyOrder, reslot, useReorder } from "./lib/reorder";
import { Seg } from "./components/ui";
import { applyPrefs, setPrefs, usePrefs } from "./lib/prefs";
import { PROFILES } from "./lib/demo-profile";
import { UserMenu } from "./components/UserMenu";

export function Shell() {
  const [, mid = "home", sid] = useLocation({ select: (l) => l.pathname.split("/").filter(Boolean) });
  const prefs = usePrefs();
  const visible = modulesFor(prefs.navHidden, prefs.moduleOrder, prefs.itemOrder);
  const mod = visible.find((m) => m.id === mid) ?? findModule(mid) ?? MODULES[0]!;
  const density = prefs.density ?? (mod.workbench ? "compact" : "standard");
  useEffect(() => applyPrefs(prefs, mod.workbench), [prefs, mod.workbench]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const railFull = applyOrder(MODULES, prefs.moduleOrder).map((m) => m.id);
  const railProps = useReorder("rail", visible.map((m) => m.id), (next) => setPrefs({ moduleOrder: reslot(railFull, next) }));
  const active = mod.groups.flatMap((g) => g.items).find((i) => i.id === sid);

  return (
    <div className="grid min-h-full md:grid-cols-[var(--spacing-icon-rail)_var(--spacing-subnav)_minmax(0,1fr)] max-md:grid-cols-[minmax(0,1fr)]">
      {open && <div className="fixed inset-0 z-40 bg-black/45 md:hidden" onClick={() => setOpen(false)} />}
      <nav aria-label="モジュール" onClick={() => setOpen(false)} className={`${open ? "max-md:fixed max-md:left-0 max-md:z-50" : "max-md:hidden"} sticky top-0 flex h-screen flex-col items-center gap-0.5 overflow-y-auto border-r border-border bg-sidebar p-1.5`}>
        <img src="/logo-mark.svg" alt="OpenBiz" className="mb-2.5 size-10 shrink-0" />
        {visible.map((m) => {
          const on = m.id === mod.id;
          return (
            <Link key={m.id} to="/demo/$module/$sub" params={{ module: m.id, sub: firstSub(m).id }} aria-label={m.label} aria-current={on ? "page" : undefined}
              title="ドラッグ、または Alt + ↑↓ で並べ替え" {...railProps(m.id)}
              className={`${dragCls} relative flex w-[54px] shrink-0 flex-col items-center gap-[3px] rounded-full pb-1.5 pt-2 text-[11px] font-semibold leading-tight transition-colors duration-[120ms] ${on ? "text-on-module" : "text-text-muted hover:bg-surface-muted hover:text-text"}`}
              style={on ? { background: `var(--color-${m.color})` } : undefined}>
              <m.icon size={18} aria-hidden />{m.short}{m.count && <span className="absolute right-1 top-0.5 min-w-[17px] rounded-full border-2 border-sidebar bg-warning-soft px-1 text-[10px] font-bold leading-[13px] text-warning-text">{m.count}</span>}
            </Link>
          );
        })}
      </nav>

      <aside className={`${open ? "max-md:fixed max-md:left-16 max-md:z-50 max-md:w-[220px]" : "max-md:hidden"} sticky top-0 flex h-screen flex-col overflow-y-auto border-r border-border bg-sidebar`}>
        <div className="px-4 pb-2.5 pt-4 text-base font-bold">Open<span className="text-primary">Biz</span></div>
        <div className="mx-3 mb-3.5 rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-[13px]">
          <div className="font-semibold leading-tight">{PROFILES[prefs.view].name}</div>
          <div className="text-xs text-text-muted">{PROFILES[prefs.view].period}</div>
        </div>
        <div className="flex items-center gap-2 px-4 pb-1.5 text-base font-semibold">
          <span className="grid size-8 place-items-center rounded-xl text-on-module" style={{ background: `var(--color-${mod.color})` }}><mod.icon size={17} aria-hidden /></span>
          {mod.label}
        </div>
        <nav aria-label="モジュール内メニュー" className="flex flex-col gap-px px-2.5 pb-2.5">
          {mod.groups.map((g) => <SubGroup key={g.label} mod={mod} g={g} sid={sid} />)}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-col">
        <div role="note" className="flex flex-wrap items-center justify-center gap-x-3 bg-warning-soft px-4 py-1.5 text-xs font-semibold text-warning-text">
          <span>デモ版です。表示はすべて架空のサンプルで、入力内容は保存されません。</span>
          <Link to="/" className="underline">紹介ページへ戻る</Link>
        </div>
        <header className="sticky top-0 z-10 flex items-center gap-2.5 border-b border-border bg-background/90 px-6 py-2.5 backdrop-blur">
          <button type="button" aria-label="メニュー" onClick={() => setOpen(true)} className="grid size-[38px] place-items-center rounded-full border border-border bg-surface md:hidden"><Menu size={18} /></button>
          <div className="whitespace-nowrap text-[13px] text-text-faint">{mod.label} › <b className="font-semibold text-text">{active?.label}</b></div>
          <div className="ml-auto flex items-center gap-2">
            <label className="flex items-center gap-1.5 rounded-full border border-input-border bg-surface px-3 text-text-faint max-lg:hidden"><Search size={15} />
              <input type="search" aria-label="検索" placeholder={prefs.view === "individual" ? "取引先・証憑を検索" : "取引先・証憑・従業員を検索"} onKeyDown={(e) => { const v = e.currentTarget.value.trim(); if (e.key === "Enter" && !e.nativeEvent.isComposing && v) { app.set({ docQuery: v }); void navigate({ to: "/demo/$module/$sub", params: { module: "documents", sub: "list" } }); } }} className="h-[38px] w-[200px] border-0 bg-transparent text-[13px] text-text outline-none" /></label>
            <Seg label="表示密度" value={density} onChange={(v) => setPrefs({ density: v })} options={[["standard", "標準"], ["compact", "コンパクト"]]} />
            <Seg label="テーマ" value={prefs.theme} onChange={(v) => setPrefs({ theme: v })} options={[["system", "自動"], ["light", "ライト"], ["dark", "ダーク"]]} />
            <button type="button" aria-label="通知" onClick={() => toast("年末調整の申告書が、あと2名分です")} className="relative grid size-[38px] place-items-center rounded-full border border-border bg-surface text-text-muted hover:bg-surface-muted"><Bell size={17} /><span className="absolute right-2 top-[7px] size-[7px] rounded-full bg-error" /></button>
            <UserMenu />
          </div>
        </header>
        <main className={`${mod.workbench ? "workbench" : ""} mx-auto w-full max-w-[var(--spacing-content-max)] px-8 pb-16 pt-6`}><Outlet /></main>
        <Toaster />
      </div>
    </div>
  );
}

const dragCls = "data-[dragging=true]:opacity-40 data-[over=true]:ring-2 data-[over=true]:ring-primary";

/** モジュール内メニューの 1 グループ。同じグループの中でだけ、ドラッグで並べ替えられる。 */
function SubGroup({ mod, g, sid }: { mod: Module; g: Group; sid: string | undefined }) {
  const { itemOrder } = usePrefs();
  const key = groupKey(mod, g);
  const fullGroup = MODULES.find((m) => m.id === mod.id)?.groups.find((x) => x.label === g.label);
  const full = applyOrder(fullGroup?.items ?? g.items, itemOrder[key]).map((i) => i.id);
  const props = useReorder(`sub:${key}`, g.items.map((i) => i.id), (next) => setPrefs({ itemOrder: { ...itemOrder, [key]: reslot(full, next) } }));
  return (
    <div>
      <div className="px-2 pb-1 pt-3 text-[11px] font-semibold tracking-wider text-text-faint">{g.label}</div>
      {g.items.map((it) => (
        <Link key={it.id} to="/demo/$module/$sub" params={{ module: mod.id, sub: it.id }} activeOptions={{ exact: true }}
          title="ドラッグ、または Alt + ↑↓ で並べ替え" {...props(it.id)}
          className={`${dragCls} block min-h-[38px] rounded-full px-3.5 py-2 text-[13.5px] text-text-muted transition-colors duration-[120ms] hover:bg-surface-muted hover:text-text data-[status=active]:font-bold data-[status=active]:text-text`}
          style={it.id === sid ? { background: `color-mix(in srgb, var(--color-${mod.color}) 15%, var(--color-surface))` } : undefined}>
          {it.label}{it.count && <span className="float-right rounded-full bg-warning-soft px-1.5 text-[11px] font-bold leading-[18px] text-warning-text">{it.count}</span>}
        </Link>
      ))}
    </div>
  );
}
