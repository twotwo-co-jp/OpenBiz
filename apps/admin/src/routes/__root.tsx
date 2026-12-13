import { createRootRoute } from "@tanstack/react-router";
import { AdminShell } from "../AdminShell";

/**
 * 運営管理アプリ。お客様向けアプリ(apps/web)とは別のアプリ・別のデプロイ。
 * いまは試作(認証なし・架空データ)。本番では運営者アカウントだけが入れ、すべての操作を監査ログに残す。
 */
export const Route = createRootRoute({ component: AdminShell });
