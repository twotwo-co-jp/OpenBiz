import { useSyncExternalStore } from "react";

export type ThemeMode = "system" | "light" | "dark";
interface Prefs { theme: ThemeMode }

const KEY = "openbiz.admin.prefs";
let prefs: Prefs = (() => {
  try { return { theme: "system", ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { theme: "system" }; }
})();
const subs = new Set<() => void>();

export function setPrefs(p: Partial<Prefs>) {
  prefs = { ...prefs, ...p };
  localStorage.setItem(KEY, JSON.stringify(prefs));
  subs.forEach((f) => f());
}
export const usePrefs = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => prefs);

/** 運営管理は作業台レイヤーなので、表の密度は常にコンパクト(DESIGN.md: Layout / Density) */
export function applyPrefs(p: Prefs, _workbench: boolean) {
  const root = document.documentElement;
  if (p.theme === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", p.theme);
  root.setAttribute("data-density", "compact");
}
