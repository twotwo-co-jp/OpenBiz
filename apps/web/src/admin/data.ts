// すべて架空のサンプルデータ。運営者(プラットフォーム管理者)向けの画面で使う。

export type TenantKind = "個人事業主" | "法人";
export type TenantStatus = "active" | "trial" | "suspended" | "closed";
export interface Tenant {
  id: string; name: string; kind: TenantKind; status: TenantStatus;
  users: number; createdAt: string; lastSeen: string;
  /** 今月に作成した請求書の数(利用量の目安) */
  invoicesThisMonth: number; owner: string;
}
export const TENANT_STATUS: Record<TenantStatus, [string, "green" | "blue" | "red" | "gray"]> = {
  active: ["利用中", "green"], trial: ["お試し中", "blue"], suspended: ["停止中", "red"], closed: ["解約済み", "gray"],
};
export const TENANTS: Tenant[] = [
  { id: "T-0001", name: "田中デザイン", kind: "個人事業主", status: "active", users: 1, createdAt: "2026/10/02", lastSeen: "2026/12/14 09:12", invoicesThisMonth: 6, owner: "田中 太郎" },
  { id: "T-0002", name: "株式会社サンプル商事", kind: "法人", status: "active", users: 8, createdAt: "2026/10/05", lastSeen: "2026/12/14 08:47", invoicesThisMonth: 31, owner: "田中 健一" },
  { id: "T-0003", name: "青山翻訳事務所", kind: "個人事業主", status: "active", users: 1, createdAt: "2026/10/11", lastSeen: "2026/12/13 21:30", invoicesThisMonth: 4, owner: "青山 恵" },
  { id: "T-0004", name: "合同会社つばめ企画", kind: "法人", status: "active", users: 4, createdAt: "2026/10/19", lastSeen: "2026/12/12 17:05", invoicesThisMonth: 12, owner: "燕 一郎" },
  { id: "T-0005", name: "小林写真館", kind: "個人事業主", status: "trial", users: 1, createdAt: "2026/12/03", lastSeen: "2026/12/13 10:22", invoicesThisMonth: 1, owner: "小林 実" },
  { id: "T-0006", name: "株式会社みなと製作所", kind: "法人", status: "active", users: 15, createdAt: "2026/11/02", lastSeen: "2026/12/14 07:58", invoicesThisMonth: 58, owner: "湊 清" },
  { id: "T-0007", name: "さくら税理士法人", kind: "法人", status: "active", users: 6, createdAt: "2026/11/08", lastSeen: "2026/12/13 18:40", invoicesThisMonth: 9, owner: "桜井 理沙" },
  { id: "T-0008", name: "山本ライティング", kind: "個人事業主", status: "suspended", users: 1, createdAt: "2026/11/14", lastSeen: "2026/11/30 12:10", invoicesThisMonth: 0, owner: "山本 光" },
  { id: "T-0009", name: "港北フーズ株式会社", kind: "法人", status: "active", users: 11, createdAt: "2026/11/20", lastSeen: "2026/12/14 06:35", invoicesThisMonth: 40, owner: "港北 道子" },
  { id: "T-0010", name: "伊藤イラスト工房", kind: "個人事業主", status: "trial", users: 1, createdAt: "2026/12/08", lastSeen: "2026/12/12 23:01", invoicesThisMonth: 0, owner: "伊藤 優" },
  { id: "T-0011", name: "中村企画(旧)", kind: "個人事業主", status: "closed", users: 1, createdAt: "2026/10/07", lastSeen: "2026/11/09 15:44", invoicesThisMonth: 0, owner: "中村 蓮" },
  { id: "T-0012", name: "株式会社青葉システム", kind: "法人", status: "active", users: 22, createdAt: "2026/10/15", lastSeen: "2026/12/14 09:20", invoicesThisMonth: 73, owner: "青葉 智" },
];

export interface RulePack {
  id: string; name: string; version: string; effective: string;
  status: "rolling" | "scheduled" | "retired"; rollout: number; note: string;
}
export const RULE_STATUS: Record<RulePack["status"], [string, "green" | "blue" | "gray"]> = {
  rolling: ["配信中", "green"], scheduled: ["配信予定", "blue"], retired: ["廃止", "gray"],
};
export const RULE_PACKS: RulePack[] = [
  { id: "RP-TAX", name: "消費税(標準税率・軽減税率)", version: "1.2.0", effective: "2026/04/01", status: "rolling", rollout: 100, note: "10% / 8%(軽減)。端数処理は税率ごとに1回(切り捨て)。" },
  { id: "RP-INVOICE", name: "適格請求書(インボイス)の記載要件", version: "1.1.0", effective: "2026/04/01", status: "rolling", rollout: 100, note: "登録番号・税率ごとの対価の額と税額・端数処理。" },
  { id: "RP-WHT", name: "源泉徴収税率(報酬・料金)", version: "1.0.1", effective: "2026/01/01", status: "rolling", rollout: 100, note: "100万円以下 10.21%、超過分 20.42%(復興特別所得税を含む)。" },
  { id: "RP-EBOOK", name: "電子帳簿保存法(検索・改ざん防止の要件)", version: "0.9.0", effective: "2027/01/01", status: "scheduled", rollout: 20, note: "検索要件と訂正削除の履歴。一部の事業所へ先行配信中。" },
  { id: "RP-TAX-OLD", name: "消費税(旧版)", version: "1.1.0", effective: "2025/04/01", status: "retired", rollout: 0, note: "1.2.0 に置き換え済み。" },
];

export interface AuditEntry { at: string; actor: string; action: string; target: string; ip: string }
export const AUDIT: AuditEntry[] = [
  { at: "2026/12/14 09:05", actor: "運営者 佐藤", action: "お知らせを配信", target: "年末年始のサポート対応について", ip: "203.0.113.24" },
  { at: "2026/12/14 08:30", actor: "運営者 鈴木", action: "規則パックの配信率を変更", target: "RP-EBOOK 10% → 20%", ip: "203.0.113.31" },
  { at: "2026/12/13 17:12", actor: "運営者 佐藤", action: "事業所を停止", target: "T-0008 山本ライティング", ip: "203.0.113.24" },
  { at: "2026/12/13 11:40", actor: "運営者 鈴木", action: "代理ログインを開始", target: "T-0004 合同会社つばめ企画(本人の同意あり)", ip: "203.0.113.31" },
  { at: "2026/12/12 15:02", actor: "運営者 佐藤", action: "規則パックを配信", target: "RP-WHT 1.0.1", ip: "203.0.113.24" },
  { at: "2026/12/11 10:18", actor: "運営者 高橋", action: "運営者アカウントを追加", target: "高橋(閲覧のみ)", ip: "203.0.113.45" },
  { at: "2026/12/09 19:55", actor: "運営者 鈴木", action: "事業所を再開", target: "T-0003 青山翻訳事務所", ip: "203.0.113.31" },
];

export interface Notice { id: number; at: string; title: string; body: string; target: "全員" | "個人事業主" | "法人"; level: "info" | "important" }
export const NOTICES: Notice[] = [
  { id: 3, at: "2026/12/14", title: "年末年始のサポート対応について", body: "12/29〜1/3 は、お問い合わせへの返信が遅れる場合があります。", target: "全員", level: "info" },
  { id: 2, at: "2026/12/05", title: "源泉徴収の計算を更新しました", body: "請求書の源泉徴収税額の計算ルール(規則パック RP-WHT 1.0.1)を更新しました。", target: "個人事業主", level: "important" },
  { id: 1, at: "2026/11/20", title: "ドラッグでサイドバーを並べ替えられるようになりました", body: "左のメニューをドラッグ、または Alt + ↑↓ で並べ替えできます。", target: "全員", level: "info" },
];

export const NEW_TENANTS_PER_MONTH = [{ m: "7月", v: 0 }, { m: "8月", v: 0 }, { m: "9月", v: 0 }, { m: "10月", v: 6 }, { m: "11月", v: 3 }, { m: "12月", v: 2 }];
export const HEALTH: { name: string; value: string; ok: boolean }[] = [
  { name: "API の応答(中央値)", value: "84 ms", ok: true },
  { name: "エラー率(直近1時間)", value: "0.03%", ok: true },
  { name: "データベース", value: "正常(東京)", ok: true },
  { name: "バックアップ(最終)", value: "今日 03:00", ok: true },
];
