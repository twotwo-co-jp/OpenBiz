import type { DemoView } from "../modules";

/** デモの「架空の事業者」。表示モードごとに、会社か個人事業主かを切り替える。すべて架空。 */
export interface DemoProfile {
  /** 事業者名(サイドバー・アカウントメニュー) */
  name: string;
  /** 期間の表示(サイドバー) */
  period: string;
  /** ホームの見出し下の説明(日付の前まで) */
  lead: string;
  /** アカウントメニューに出す肩書き */
  role: string;
}

export const PROFILES: Record<DemoView, DemoProfile> = {
  full: { name: "株式会社サンプル商事", period: "第8期 ・ 2026年12月期", lead: "株式会社サンプル商事 ・ ", role: "田中 管理者" },
  individual: { name: "田中デザイン(個人事業主)", period: "2026年分 ・ 青色申告", lead: "田中デザイン(個人事業主)・ ", role: "田中 太郎" },
};
