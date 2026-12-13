import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "../admin/AdminShell";

/**
 * 運営管理(/admin/…)。お客様向けの画面とは別の外枠・別のデータで動く。
 * いまは試作(認証なし・架空データ)。本番では運営者アカウントだけが入れ、すべての操作を監査ログに残す。
 */
export const Route = createFileRoute("/admin")({ component: AdminShell });
