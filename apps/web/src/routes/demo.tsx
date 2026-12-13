import { createFileRoute, redirect } from "@tanstack/react-router";
import { Shell } from "../Shell";
import { setPrefs } from "../lib/prefs";

/**
 * デモ版(/demo/…)。架空のサンプルデータだけで動き、ログインは要らない。
 * 本番の機能ができたあとも、紹介ページから試せるデモとして残す。
 * 本番の画面は別のルート(例: /app/…)に置き、このデモとは混ぜない。
 *
 * 入口のリンクに ?view=individual を付けると個人事業主向けの絞った表示、
 * ?view=full で全モジュール表示になる。選んだ表示は保存し、URL からは取り除く。
 */
export const Route = createFileRoute("/demo")({
  validateSearch: (s: Record<string, unknown>): { view?: "full" | "individual" } =>
    s.view === "individual" || s.view === "full" ? { view: s.view } : {},
  beforeLoad: ({ search, location }) => {
    if (search.view) {
      setPrefs({ view: search.view });
      throw redirect({ href: location.pathname });
    }
  },
  component: Shell,
});
