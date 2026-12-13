import { useSyncExternalStore } from "react";

export type ThemeMode = "system" | "light" | "dark";
export type Density = "standard" | "compact";
import type { DemoView } from "../modules";
interface Prefs { theme: ThemeMode; density: Density | null; hideBiz: boolean; view: DemoView; navHidden: string[]; moduleOrder: string[]; itemOrder: Record<string, string[]> }

const KEY = "openbiz.prefs";
let prefs: Prefs = (() => {
  try { return { theme: "system", density: null, hideBiz: false, view: "full", navHidden: [], moduleOrder: [], itemOrder: {}, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; }
  catch { return { theme: "system", density: null, hideBiz: false, view: "full", navHidden: [], moduleOrder: [], itemOrder: {} }; }
})();
const subs = new Set<() => void>();

export function setPrefs(p: Partial<Prefs>) {
  prefs = { ...prefs, ...p };
  localStorage.setItem(KEY, JSON.stringify(prefs));
  subs.forEach((f) => f());
}
export const usePrefs = () =>
  useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => prefs);

/** 作業台レイヤーの画面は既定でコンパクト(DESIGN.md: Layout / Density) */
export function applyPrefs(p: Prefs, workbench: boolean) {
  const root = document.documentElement;
  if (p.theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", p.theme);
  root.setAttribute("data-density", p.density ?? (workbench ? "compact" : "standard"));
}
