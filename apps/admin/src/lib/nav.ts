import { Activity, BellRing, Building2, LayoutDashboard, ScrollText, ShieldCheck, Users, Scale, type LucideIcon } from "lucide-react";

export interface AdminItem { id: string; label: string; icon: LucideIcon; desc: string; live: boolean }
export const ADMIN_GROUPS: { label: string; items: AdminItem[] }[] = [
  { label: "概要", items: [
    { id: "dashboard", label: "ダッシュボード", icon: LayoutDashboard, desc: "", live: true },
  ] },
  { label: "お客様", items: [
    { id: "tenants", label: "事業所", icon: Building2, desc: "", live: true },
    { id: "users", label: "ユーザー", icon: Users, desc: "全事業所のユーザーを検索し、ロックの解除やメールアドレスの変更を行います。", live: false },
  ] },
  { label: "制度・配信", items: [
    { id: "rule-packs", label: "規則パック", icon: Scale, desc: "", live: true },
    { id: "notices", label: "お知らせ配信", icon: BellRing, desc: "", live: true },
  ] },
  { label: "運用", items: [
    { id: "audit", label: "監査ログ", icon: ScrollText, desc: "", live: true },
    { id: "system", label: "システム状態", icon: Activity, desc: "API・データベース・バックアップの状態と、障害の履歴を確認します。", live: false },
    { id: "operators", label: "運営者アカウント", icon: ShieldCheck, desc: "運営者の追加と権限(閲覧のみ・操作可)、二要素認証の設定を管理します。", live: false },
  ] },
];
export const ADMIN_ITEMS = ADMIN_GROUPS.flatMap((g) => g.items);
