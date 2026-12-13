// すべて架空のサンプルデータ。
export type InvStatus = "draft" | "sent" | "paid" | "overdue";
/** withholding: 報酬から源泉徴収される請求。qualified が false のものは、適格請求書(インボイス)ではない請求書(免税事業者・登録前)。 */
export interface Invoice { no: string; client: string; issue: string; due: string; status: InvStatus; withholding?: boolean; qualified?: boolean; items: { name: string; qty: number; unit: string; price: number; tax: 8 | 10 }[] }
export const INVOICES: Invoice[] = [
  { no: "INV-2026-0142", client: "株式会社青葉システム", issue: "2026/12/01", due: "2026/12/31", status: "sent", items: [{ name: "システム開発支援(11月分)", qty: 1, unit: "式", price: 880000, tax: 10 }, { name: "保守サポート(11月分)", qty: 1, unit: "式", price: 110000, tax: 10 }] },
  { no: "INV-2026-0141", client: "港北フーズ株式会社", issue: "2026/12/01", due: "2026/12/31", status: "sent", items: [{ name: "受発注システム利用料(11月分)", qty: 1, unit: "式", price: 165000, tax: 10 }, { name: "食品サンプル一式", qty: 20, unit: "セット", price: 2400, tax: 8 }] },
  { no: "INV-2026-0138", client: "株式会社ミナト製作所", issue: "2026/11/01", due: "2026/11/30", status: "paid", items: [{ name: "在庫管理モジュール導入支援", qty: 1, unit: "式", price: 1320000, tax: 10 }] },
  { no: "INV-2026-0139", client: "合同会社つばめ企画", issue: "2026/11/15", due: "2026/12/15", status: "overdue", items: [{ name: "Webサイト改修", qty: 1, unit: "式", price: 440000, tax: 10 }, { name: "撮影・素材費", qty: 1, unit: "式", price: 55000, tax: 10 }] },
  { no: "INV-2026-0143", client: "株式会社青葉システム", issue: "2026/12/10", due: "2027/01/31", status: "draft", items: [{ name: "システム開発支援(12月分)", qty: 1, unit: "式", price: 880000, tax: 10 }] },
  { no: "INV-2026-0135", client: "さくら税理士法人", issue: "2026/10/31", due: "2026/11/30", status: "paid", items: [{ name: "顧問先向け研修講師料", qty: 2, unit: "回", price: 60000, tax: 10 }] },
];
export const INVOICES_INDIVIDUAL: Invoice[] = [
  { no: "INV-2026-0143", client: "株式会社青葉システム", issue: "2026/12/10", due: "2027/01/31", status: "draft", withholding: true, items: [{ name: "ランディングページ デザイン制作", qty: 1, unit: "式", price: 180000, tax: 10 }, { name: "デザイン修正対応", qty: 4, unit: "時間", price: 6000, tax: 10 }] },
  { no: "INV-2026-0142", client: "株式会社青葉システム", issue: "2026/12/01", due: "2026/12/31", status: "sent", withholding: true, items: [{ name: "バナー制作(11月分)", qty: 5, unit: "点", price: 28000, tax: 10 }] },
  { no: "INV-2026-0141", client: "港北フーズ株式会社", issue: "2026/12/01", due: "2026/12/31", status: "sent", withholding: true, items: [{ name: "パッケージデザイン", qty: 1, unit: "式", price: 220000, tax: 10 }, { name: "印刷用データ作成", qty: 1, unit: "式", price: 15000, tax: 10 }] },
  { no: "INV-2026-0139", client: "合同会社みなと", issue: "2026/11/10", due: "2026/12/10", status: "overdue", items: [{ name: "ロゴデザイン制作", qty: 1, unit: "式", price: 150000, tax: 10 }] },
  { no: "INV-2026-0138", client: "さくら税理士法人", issue: "2026/10/31", due: "2026/11/30", status: "paid", withholding: true, items: [{ name: "名刺・封筒デザイン", qty: 1, unit: "式", price: 66000, tax: 10 }] },
  { no: "INV-2026-0128", client: "田中商店", issue: "2026/08/31", due: "2026/09/30", status: "paid", qualified: false, items: [{ name: "チラシデザイン(登録前の取引)", qty: 1, unit: "式", price: 50000, tax: 10 }] },
];
export const INV_STATUS: Record<InvStatus, [string, "gray" | "blue" | "green" | "red"]> = {
  draft: ["下書き", "gray"], sent: ["送付済み・入金待ち", "blue"], paid: ["入金済み", "green"], overdue: ["期日超過", "red"],
};

export interface Employee { id: string; name: string; dept: string; role: string; base: number; overtime: number; commute: number; health: number; pension: number; employ: number; incomeTax: number; resident: number }
export const EMPLOYEES: Employee[] = [
  { id: "E001", name: "田中 健一", dept: "経営", role: "代表取締役", base: 650000, overtime: 0, commute: 15000, health: 32500, pension: 59475, employ: 3250, incomeTax: 28930, resident: 32500 },
  { id: "E002", name: "佐藤 美咲", dept: "開発部", role: "リードエンジニア", base: 520000, overtime: 48200, commute: 12400, health: 28400, pension: 51240, employ: 2906, incomeTax: 18340, resident: 24100 },
  { id: "E003", name: "鈴木 大輔", dept: "開発部", role: "エンジニア", base: 420000, overtime: 31500, commute: 9800, health: 22400, pension: 40260, employ: 2307, incomeTax: 11280, resident: 18900 },
  { id: "E004", name: "高橋 彩", dept: "営業部", role: "セールス", base: 380000, overtime: 12750, commute: 11000, health: 19900, pension: 36600, employ: 2019, incomeTax: 8640, resident: 16200 },
  { id: "E005", name: "伊藤 翔太", dept: "開発部", role: "エンジニア", base: 350000, overtime: 22800, commute: 8600, health: 18400, pension: 32940, employ: 1907, incomeTax: 7210, resident: 13800 },
  { id: "E006", name: "渡辺 由紀", dept: "管理部", role: "経理・総務", base: 330000, overtime: 9400, commute: 7500, health: 17400, pension: 31110, employ: 1735, incomeTax: 6180, resident: 12400 },
  { id: "E007", name: "山本 陸", dept: "営業部", role: "サポート", base: 290000, overtime: 6800, commute: 6900, health: 15400, pension: 27450, employ: 1519, incomeTax: 4390, resident: 10200 },
  { id: "E008", name: "中村 葵", dept: "開発部", role: "デザイナー", base: 310000, overtime: 0, commute: 8200, health: 16400, pension: 29280, employ: 1591, incomeTax: 5120, resident: 11500 },
];

export type ExpStatus = "pending" | "approved" | "paid" | "rejected";
export interface Expense { date: string; who: string; cat: string; desc: string; amt: number; status: ExpStatus; receipt: boolean }
export const EXPENSES: Expense[] = [
  { date: "2026/12/09", who: "佐藤 美咲", cat: "交通費", desc: "客先訪問(青葉システム)往復", amt: 1840, status: "pending", receipt: true },
  { date: "2026/12/08", who: "鈴木 大輔", cat: "書籍・資料", desc: "技術書 2冊", amt: 7480, status: "pending", receipt: true },
  { date: "2026/12/05", who: "高橋 彩", cat: "会議費", desc: "取引先との打ち合わせ(3名)", amt: 12600, status: "approved", receipt: true },
  { date: "2026/12/03", who: "伊藤 翔太", cat: "消耗品費", desc: "キーボード・ケーブル類", amt: 15840, status: "approved", receipt: true },
  { date: "2026/12/02", who: "渡辺 由紀", cat: "通信費", desc: "郵送費(請求書・契約書)", amt: 3210, status: "paid", receipt: false },
  { date: "2026/11/28", who: "中村 葵", cat: "ソフトウェア", desc: "デザインツール月額", amt: 3280, status: "paid", receipt: true },
];
export const EXP_STATUS: Record<ExpStatus, [string, "amber" | "blue" | "green" | "red"]> = {
  pending: ["承認待ち", "amber"], approved: ["承認済み", "blue"], paid: ["精算済み", "green"], rejected: ["差戻し", "red"],
};

export const DOCS = [
  { date: "2026/12/10", partner: "株式会社青葉システム", kind: "請求書(発行控え)", amt: 1089000, link: "INV-2026-0142", done: true },
  { date: "2026/12/09", partner: "JR東日本", kind: "領収書", amt: 1840, link: "経費申請", done: false },
  { date: "2026/12/08", partner: "紀伊國屋書店", kind: "領収書", amt: 7480, link: "経費申請", done: false },
  { date: "2026/12/06", partner: "アスクル株式会社", kind: "請求書(受取)", amt: 23410, link: "買掛金", done: true },
  { date: "2026/12/04", partner: "東京電力エナジーパートナー", kind: "請求書(受取)", amt: 18765, link: "水道光熱費", done: true },
  { date: "2026/12/01", partner: "港北フーズ株式会社", kind: "請求書(発行控え)", amt: 233340, link: "INV-2026-0141", done: true },
  { date: "2026/11/30", partner: "みずほ銀行", kind: "振込明細", amt: 2986400, link: "給与振込", done: true },
  { date: "2026/11/28", partner: "Figma, Inc.", kind: "領収書", amt: 3280, link: "経費申請", done: false },
];

export interface JournalRow { date: string; no: string; desc: string; debit: string; credit: string; amt: number; src: string }
export const JOURNALS: JournalRow[] = [
  { date: "2026/12/10", no: "J-1042", desc: "売上計上(青葉システム 11月分)", debit: "売掛金", credit: "売上高", amt: 1089000, src: "請求書 INV-2026-0142" },
  { date: "2026/12/06", no: "J-1041", desc: "事務用品購入(アスクル)", debit: "消耗品費", credit: "買掛金", amt: 23410, src: "証憑 DOC-2214" },
  { date: "2026/12/04", no: "J-1040", desc: "電気料金 11月分", debit: "水道光熱費", credit: "普通預金", amt: 18765, src: "口座振替" },
  { date: "2026/12/01", no: "J-1039", desc: "事務所家賃 12月分", debit: "地代家賃", credit: "普通預金", amt: 198000, src: "定期仕訳" },
  { date: "2026/11/30", no: "J-1038", desc: "給与支給 11月分(8名)", debit: "給料手当", credit: "普通預金", amt: 2986400, src: "給与計算" },
];

export const yen = (n: number) => "¥" + Math.round(n).toLocaleString("ja-JP");
