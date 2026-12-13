import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LayoutList, LogOut } from "lucide-react";
import { presetHidden } from "../modules";
import { PROFILES } from "../lib/demo-profile";
import { setPrefs, usePrefs } from "../lib/prefs";

/** 右上のアバター。押すとアカウントのメニューが開き、デモを終了できる。 */
export function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const view = usePrefs().view;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="アカウントメニュー" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}
        className="grid size-9 place-items-center rounded-full bg-module-home text-[13px] font-bold text-on-module">田</button>
      {open && (
        <div role="menu" className="absolute right-0 top-11 z-50 w-[220px] rounded-2xl border border-border bg-surface p-1.5 shadow-lg">
          <div className="px-3 py-2">
            <div className="text-[13px] font-bold">{PROFILES[view].role}</div>
            <div className="text-xs text-text-muted">{PROFILES[view].name}</div>
          </div>
          <div className="my-1 border-t border-border" />
          <button type="button" role="menuitem"
            onClick={() => { const v = view === "full" ? "individual" : "full"; setPrefs({ view: v, navHidden: presetHidden(v) }); setOpen(false); }}
            className="flex h-10 w-full items-center gap-2 rounded-xl px-3 text-left text-[13.5px] font-semibold text-text hover:bg-surface-muted">
            <LayoutList size={16} aria-hidden />{view === "full" ? "個人事業主向けの表示にする" : "すべての機能を表示する"}
          </button>
          <button type="button" role="menuitem" autoFocus
            onClick={() => void navigate({ to: "/" })}
            className="flex h-10 w-full items-center gap-2 rounded-xl px-3 text-[13.5px] font-semibold text-text hover:bg-surface-muted">
            <LogOut size={16} aria-hidden />デモを終了
          </button>
        </div>
      )}
    </div>
  );
}
