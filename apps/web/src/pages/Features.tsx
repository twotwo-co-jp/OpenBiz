import { Link } from "@tanstack/react-router";
import { LOCKED, MODULES, itemKey, presetHidden, type Module } from "../modules";
import { setPrefs, usePrefs } from "../lib/prefs";
import { toast } from "../lib/toast";
import { Badge, Btn } from "../components/ui";
import { Page } from "../components/Page";

/** 画面ファイルがある機能(= 実際に試せる画面)。routes/demo/ のファイル名から自動で求める。 */
const LIVE = new Set(
  Object.keys(import.meta.glob("../routes/demo/*.*.tsx"))
    .map((f) => f.split("/").pop()!.replace(/\.tsx$/, ""))
    .filter((n) => !n.startsWith("$"))
    .map((n) => n.replace(".", "/")),
);

export function Features() {
  const { navHidden } = usePrefs();
  const off = new Set(navHidden);
  const shown = (m: Module, id: string) => LOCKED.has(`${m.id}/${id}`) || !off.has(`${m.id}/${id}`);
  const setHidden = (list: string[]) => setPrefs({ navHidden: list });

  const toggleItem = (key: string) => setHidden(off.has(key) ? navHidden.filter((k) => k !== key) : [...navHidden, key]);
  const toggleModule = (m: Module, on: boolean) => {
    const keys = m.groups.flatMap((g) => g.items).map((i) => itemKey(m, i)).filter((k) => !LOCKED.has(k));
    setHidden(on ? navHidden.filter((k) => !keys.includes(k)) : [...new Set([...navHidden, ...keys])]);
  };

  return (
    <Page
      title="すべての機能"
      desc="OpenBiz のすべての機能です。サイドバーに出したいものを選んでください。並び順は、サイドバーの項目をドラッグ(または Alt + ↑↓)で変えられます。どちらも、このブラウザに保存されます"
      actions={<>
        <Btn small onClick={() => { setHidden(presetHidden("individual")); toast("個人事業主向けの表示にしました"); }}>個人事業主向けにする</Btn>
        <Btn small onClick={() => { setHidden([]); toast("すべての機能を表示しました"); }}>すべて表示する</Btn>
        <Btn small onClick={() => { setPrefs({ moduleOrder: [], itemOrder: {} }); toast("並び順を元に戻しました"); }}>並び順を元に戻す</Btn>
      </>}
    >
      <div className="grid gap-4">
        {MODULES.map((m) => {
          const items = m.groups.flatMap((g) => g.items);
          const free = items.filter((i) => !LOCKED.has(itemKey(m, i)));
          const onCount = free.filter((i) => shown(m, i.id)).length;
          const allOn = onCount === free.length;
          return (
            <section key={m.id} className="card">
              <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
                <span className="grid size-9 place-items-center rounded-xl text-on-module" style={{ background: `var(--color-${m.color})` }}><m.icon size={18} aria-hidden /></span>
                <div><h2 className="m-0 text-base font-bold">{m.label}</h2><div className="text-xs text-text-muted">サイドバーに {onCount} / {free.length} 件を表示中</div></div>
                {free.length > 0 && (
                  <label className="ml-auto flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-text-muted">
                    <input type="checkbox" role="switch" className="size-4 accent-[var(--color-primary)]" checked={allOn} aria-label={`${m.label}の機能をまとめて切り替える`} onChange={() => toggleModule(m, !allOn)} />まとめて
                  </label>
                )}
              </div>
              <ul className="m-0 grid list-none gap-x-6 p-2 md:grid-cols-2">
                {m.groups.map((g) => g.items.map((i) => {
                  const key = itemKey(m, i);
                  const locked = LOCKED.has(key);
                  const live = LIVE.has(key);
                  return (
                    <li key={key} className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-surface-muted">
                      <input type="checkbox" className="mt-1 size-4 shrink-0 accent-[var(--color-primary)]" checked={shown(m, i.id)} disabled={locked}
                        aria-label={`${i.label}をサイドバーに表示する`} onChange={() => toggleItem(key)} />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[13.5px] font-semibold">
                          <Link to="/demo/$module/$sub" params={{ module: m.id, sub: i.id }} className="hover:text-primary hover:underline">{i.label}</Link>
                          {live ? <Badge tone="green">試せます</Badge> : <Badge tone="amber">開発中</Badge>}
                          {locked && <Badge>固定</Badge>}
                        </div>
                        <div className="text-xs leading-5 text-text-muted">{i.desc || "画面を開いて試せます。"}</div>
                      </div>
                    </li>
                  );
                }))}
              </ul>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
