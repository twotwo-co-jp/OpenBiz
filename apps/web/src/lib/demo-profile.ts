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
  /** 請求書の発行者欄 */
  issuer: { name: string; address: string; regNo: string; bank: [string, string] };
}

export const PROFILES: Record<DemoView, DemoProfile> = {
  full: { name: "株式会社サンプル商事", period: "第8期 ・ 2026年12月期", lead: "株式会社サンプル商事 ・ ", role: "田中 管理者",
    issuer: { name: "株式会社サンプル商事", address: "東京都千代田区丸の内1-1-1", regNo: "T1234567890123", bank: ["みずほ銀行 丸の内支店 普通 1234567", "口座名義 カ)サンプルシヨウジ"] } },
  individual: { name: "田中デザイン(個人事業主)", period: "2026年分 ・ 青色申告", lead: "田中デザイン(個人事業主)・ ", role: "田中 太郎",
    issuer: { name: "田中デザイン 田中 太郎", address: "東京都渋谷区神宮前1-2-3", regNo: "T9876543210987", bank: ["三井住友銀行 渋谷支店 普通 7654321", "口座名義 タナカ タロウ"] } },
};
