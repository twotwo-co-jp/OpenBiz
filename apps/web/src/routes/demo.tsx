import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "../Shell";

/**
 * デモ版(/demo/…)。架空のサンプルデータだけで動き、ログインは要らない。
 * 本番の機能ができたあとも、紹介ページから試せるデモとして残す。
 * 本番の画面は別のルート(例: /app/…)に置き、このデモとは混ぜない。
 */
export const Route = createFileRoute("/demo")({ component: Shell });
