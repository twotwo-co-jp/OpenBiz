import type { LucideIcon } from "lucide-react";
import { Receipt, Sparkles, TrendingUp, Wallet } from "lucide-react";
import type { DemoView } from "../modules";
import type { Tone } from "../components/ui";

const yen = (n: number) => "¥" + n.toLocaleString("ja-JP");

export interface Kpi { label: string; value: string; note: string; tone: "up" | "down" | "muted"; icon: LucideIcon; color: string }
export interface Task { title: string; sub: string; due: string; tone: Tone }
export interface HomeData {
  kpis: Kpi[]; tasks: Task[];
  months: string[]; sales: number[]; costs: number[];
  /** グラフの縦軸(万円)。目盛りは 0 から max まで 4 分割。 */
  chartMax: number;
  guideFirst: [string, string];
  /** 日付行の後ろ(会社なら「第8期 第9ヶ月」) */
  dateTail: string;
  greetName: string;
}

const MONTHS = ["7月", "8月", "9月", "10月", "11月", "12月"];

export const HOME_DATA: Record<DemoView, HomeData> = {
  full: {
    kpis: [
      { label: "今月の売上", value: yen(2964000), note: "前月比 ▲4.2% 請求確定分", tone: "up", icon: TrendingUp, color: "module-invoicing" },
      { label: "今月の経費", value: yen(2412800), note: "前月比 ▲1.8% 人件費含む", tone: "down", icon: Receipt, color: "module-expenses" },
      { label: "営業利益(見込み)", value: yen(551200), note: "利益率 18.6%", tone: "up", icon: Sparkles, color: "module-accounting" },
      { label: "現預金残高", value: yen(8473210), note: "普通預金 2口座 合計", tone: "muted", icon: Wallet, color: "module-home" },
    ],
    tasks: [
      { title: "請求書 INV-2026-0143 の送付", sub: "株式会社青葉システム", due: "12/15", tone: "blue" },
      { title: "年末調整 申告書の回収", sub: "提出済み 6 / 8名", due: "12/18", tone: "amber" },
      { title: "12月分 給与計算の確定", sub: "支給日 12/25 ・ 対象 8名", due: "12/20", tone: "amber" },
      { title: "源泉所得税の納付(11月分)", sub: "納付特例 ・ 1/20 期限分と合算予定", due: "1/20", tone: "gray" },
    ],
    months: MONTHS, sales: [284, 301, 276, 342, 318, 296], costs: [231, 238, 229, 254, 246, 241], chartMax: 400,
    guideFirst: ["会社情報を登録する", "登録番号・決算月を設定済み"], dateTail: "第8期 第9ヶ月", greetName: "田中",
  },
  individual: {
    kpis: [
      { label: "今月の売上", value: yen(486000), note: "前月比 ▲3.1% 請求確定分", tone: "up", icon: TrendingUp, color: "module-invoicing" },
      { label: "今月の経費", value: yen(118400), note: "前月比 ▲2.4%", tone: "down", icon: Receipt, color: "module-expenses" },
      { label: "今月の所得(見込み)", value: yen(367600), note: "売上から経費を引いた額", tone: "up", icon: Sparkles, color: "module-accounting" },
      { label: "現預金残高", value: yen(1236540), note: "普通預金 1口座", tone: "muted", icon: Wallet, color: "module-home" },
    ],
    tasks: [
      { title: "請求書 INV-2026-0143 の送付", sub: "株式会社青葉システム ・ 源泉徴収あり", due: "12/15", tone: "blue" },
      { title: "11月分の入金確認", sub: "合同会社みなと ・ ¥165,000 ・ 期日 12/10", due: "12/10", tone: "red" },
      { title: "領収書の登録", sub: "未登録 3件 ・ 12月分", due: "12/20", tone: "amber" },
      { title: "取引先の登録番号を確認", sub: "新しい取引先 1社 ・ インボイス登録番号", due: "12/22", tone: "gray" },
    ],
    months: MONTHS, sales: [41, 52, 47, 58, 50, 49], costs: [9, 12, 10, 14, 12, 12], chartMax: 80,
    guideFirst: ["事業者情報を登録する", "屋号・登録番号を設定済み"], dateTail: "2026年分", greetName: "田中",
  },
};
