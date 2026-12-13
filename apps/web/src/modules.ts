import { applyOrder } from "./lib/reorder";
import { BookOpen, Home, FileText, ShoppingCart, Receipt, Folder, Wallet, CalendarDays, Users, Clock, Package, FileCheck, Settings, type LucideIcon } from "lucide-react";

export interface SubItem { id: string; label: string; desc: string; count?: string }
export interface Group { label: string; items: SubItem[] }
export interface Module {
  id: string; label: string; short: string; icon: LucideIcon;
  /** DESIGN.md の module-* トークン名 */
  color: string;
  /** 作業台レイヤー(既定コンパクト・平らな面・マスコットなし) */
  workbench: boolean;
  count?: string;
  /** 既定で開く画面(未指定なら先頭) */
  def?: string;
  groups: Group[];
}
const s = (id: string, label: string, desc: string, count?: string): SubItem => ({ id, label, desc, count });

export const MODULES: Module[] = [
  { id: "home", label: "ホーム", short: "ホーム", icon: Home, color: "module-home", workbench: false, groups: [
    { label: "概要", items: [s("dashboard", "ダッシュボード", ""), s("tasks", "タスク", "期限のある業務タスクをモジュール横断で一覧し、担当者へ割り当てます。"), s("notices", "お知らせ", "法改正・規則パック更新・システムからのお知らせを表示します。"), s("features", "すべての機能", "OpenBiz のすべての機能を一覧し、サイドバーに表示するものを選びます。")] }] },
  { id: "accounting", label: "会計", short: "会計", icon: BookOpen, color: "module-accounting", workbench: true, groups: [
    { label: "仕訳・帳簿", items: [s("entry", "仕訳入力", ""), s("journal", "仕訳帳", "登録済み仕訳を日付順に一覧します。訂正は赤伝(反対仕訳)で行い、履歴が残ります。"), s("ledger", "総勘定元帳", "勘定科目ごとの明細と残高推移を確認します。証憑へ双方向に辿れます。"), s("trial", "試算表", "月次・年次の合計残高試算表を表示し、月次締めのチェックに使います。")] },
    { label: "決算・マスタ", items: [s("statements", "損益計算書・貸借対照表", "決算書を生成し、比較年度・部門別内訳とあわせて出力します。"), s("accounts", "勘定科目", "勘定科目と補助科目、税区分の既定値を管理します。"), s("assets", "固定資産", "固定資産台帳と減価償却の自動仕訳、償却資産申告への連携を扱います。"), s("partners", "取引先", "取引先マスタとインボイス登録番号の管理を行います。")] }] },
  { id: "invoicing", label: "請求・販売", short: "請求", icon: FileText, color: "module-invoicing", workbench: true, count: "1", groups: [
    { label: "帳票", items: [s("invoices", "請求書", "", "1"), s("estimates", "見積書", "見積書の作成・送付と、受注後の請求書への変換を行います。"), s("delivery", "納品書", "納品書・検収書の発行と、請求との紐付けを管理します。")] },
    { label: "管理", items: [s("payments-in", "入金管理", "入金予定と実績の消込、期日超過の督促リストを管理します。"), s("partners", "取引先", "販売先の与信・締日・支払条件を管理します。"), s("items", "商品・サービス", "品目マスタと税率区分(10%/軽減8%)を管理します。")] }] },
  { id: "purchasing", label: "購買・支払", short: "購買", icon: ShoppingCart, color: "module-purchasing", workbench: true, def: "schedule", groups: [
    { label: "購買", items: [s("orders", "発注書", "発注書の作成・送付と、納品・検収の進捗を管理します。"), s("received", "受取請求書", "受取請求書を取り込み、適格性(登録番号)を自動判定します。")] },
    { label: "支払", items: [s("schedule", "支払予定", ""), s("bank", "支払・振込", "全銀フォーマットの一括振込データ生成と支払実績の消込を行います。"), s("partners", "取引先", "仕入先の支払条件・振込先口座を管理します。")] }] },
  { id: "expenses", label: "経費", short: "経費", icon: Receipt, color: "module-expenses", workbench: true, count: "2", groups: [
    { label: "申請・承認", items: [s("list", "経費申請", "", "2"), s("new", "新規申請", "領収書の撮影・アップロードから経費を申請します(スキャナ保存対応)。"), s("approve", "承認", "承認待ちの申請をまとめて確認・承認・差戻しします。")] },
    { label: "精算・マスタ", items: [s("settle", "精算", "承認済み経費の精算(給与合算/振込)と仕訳生成を行います。"), s("rules", "経費規程・マスタ", "経費区分・上限額・承認ルートを設定します。")] }] },
  { id: "documents", label: "証憑管理", short: "証憑", icon: Folder, color: "module-documents", workbench: true, count: "3", groups: [
    { label: "証憑", items: [s("list", "証憑一覧", "", "3"), s("upload", "アップロード", "証憑をアップロードし、取引日・金額・取引先を自動で読み取ります。"), s("unprocessed", "未処理", "仕訳と未紐付けの証憑を処理します。", "3")] },
    { label: "保存・出力", items: [s("export", "検索・エクスポート", "電帳法の検索要件(取引日・金額・取引先)で絞り込み、一括出力します。"), s("retention", "保存・訂正履歴", "証憑のバージョン履歴と訂正・削除履歴を確認します(上書き不可)。")] }] },
  { id: "payroll", label: "給与", short: "給与", icon: Wallet, color: "module-payroll", workbench: true, groups: [
    { label: "計算", items: [s("calc", "給与計算", ""), s("bonus", "賞与計算", "賞与の支給・控除計算と、社会保険料の届出データを生成します。"), s("slips", "給与明細", "確定済み明細の閲覧と、従業員への電子交付を行います。")] },
    { label: "控除・振込", items: [s("rates", "社会保険料率", "健康保険・厚生年金・雇用保険の料率と標準報酬月額を管理します。"), s("resident", "住民税", "特別徴収税額の取込と、月次納付額を管理します。"), s("transfer", "振込データ", "全銀フォーマットの給与振込データを出力します。")] }] },
  { id: "yearend", label: "年末調整", short: "年調", icon: CalendarDays, color: "module-yearend", workbench: true, count: "2", groups: [
    { label: "進捗", items: [s("progress", "進捗・申告書回収", "", "2"), s("forms", "申告書", "扶養控除等申告書・保険料控除申告書の内容を確認します。")] },
    { label: "計算・出力", items: [s("calc", "年調計算", "年税額の計算と、12月給与での過不足精算を行います。"), s("withholding", "源泉徴収票", "源泉徴収票の発行・電子交付を行います。"), s("report", "給与支払報告書", "市区町村へ提出する給与支払報告書を eLTAX 形式で出力します。")] }] },
  { id: "hr", label: "人事労務", short: "人事", icon: Users, color: "module-hr", workbench: true, groups: [
    { label: "従業員", items: [s("employees", "従業員", ""), s("org", "組織", "部門・役職の組織図と、承認ルートへの連携を管理します。")] },
    { label: "手続き", items: [s("onboarding", "入退社手続き", "入社・退社に伴う社会保険・雇用保険の届書を生成します。"), s("contracts", "雇用契約", "雇用契約書・労働条件通知書の作成と電子署名を扱います。"), s("insurance", "社会保険手続き", "資格取得届・算定基礎届・月額変更届などの届書CSVを生成します。"), s("mynumber", "マイナンバー管理", "暗号化して分離保管するマイナンバーの利用記録を確認します。")] }] },
  { id: "attendance", label: "勤怠", short: "勤怠", icon: Clock, color: "module-attendance", workbench: true, groups: [
    { label: "勤怠", items: [s("daily", "打刻・集計", ""), s("shift", "シフト", "シフト表の作成と、打刻との差異チェックを行います。"), s("leave", "休暇申請", "有給休暇の申請・承認と、残日数・取得義務の管理を行います。")] },
    { label: "管理", items: [s("overtime", "残業・36協定", "残業時間の集計と、36協定上限への接近アラートを表示します。"), s("settings", "勤怠設定", "就業規則に基づく勤務体系・締日・丸めルールを設定します。")] }] },
  { id: "inventory", label: "在庫", short: "在庫", icon: Package, color: "module-inventory", workbench: true, groups: [
    { label: "在庫", items: [s("list", "在庫一覧", ""), s("movements", "入出庫", "入庫・出庫・移動の登録と、請求・購買との自動連動を確認します。"), s("stocktake", "棚卸", "実地棚卸の入力と、帳簿在庫との差異・評価損益を処理します。")] },
    { label: "マスタ", items: [s("items", "商品マスタ", "商品・部材のマスタと税区分・評価方法を管理します。"), s("alerts", "発注点アラート", "在庫が発注点を下回った商品を一覧し、発注へつなげます。")] }] },
  { id: "filing", label: "申告支援", short: "申告", icon: FileCheck, color: "module-filing", workbench: true, groups: [
    { label: "申告", items: [s("consumption", "消費税申告", ""), s("corporate", "法人税", "法人税申告書の集計と、別表データの出力を扱います。"), s("statutory", "法定調書", "法定調書合計表と、支払調書の作成を行います。"), s("payroll-report", "給与支払報告書", "給与支払報告書の集計と eLTAX 形式出力を扱います。")] },
    { label: "連携", items: [s("calendar", "申告カレンダー", "申告・納付期限を一覧し、リマインドを設定します。"), s("etax", "e-Tax・eLTAX連携", "申告データの取込形式出力と、税理士との共有を扱います。")] }] },
  { id: "settings", label: "設定", short: "設定", icon: Settings, color: "module-settings", workbench: false, groups: [
    { label: "基本", items: [s("basic", "基本設定", ""), s("users", "ユーザーと権限", "7種の固定ロールと、敏感データの個別権限を管理します。")] },
    { label: "運用", items: [s("rules", "規則パック", "税制・料率の規則パック(jp-tax-rules)の版と変更履歴を確認します。"), s("data", "データ移行・エクスポート", "全量エクスポートと、他社ソフトからの移行を扱います。"), s("audit", "監査ログ", "操作履歴(append-only)を検索・出力します。"), s("api", "API・外部連携", "APIキーと外部サービス連携を管理します。")] }] },
];

export const findModule = (id: string) => MODULES.find((m) => m.id === id);
export const firstSub = (m: Module) => m.groups.flatMap((g) => g.items).find((i) => i.id === m.def) ?? m.groups[0]!.items[0]!;

/** デモの表示モード。サンプルデータ(事業者・数字)の出し分けに使う。 */
export type DemoView = "full" | "individual";
/** 個人事業主向けのプリセットで表示するモジュールと、(絞る場合は)その中の画面ID。 */
const INDIVIDUAL: Record<string, true | string[]> = {
  home: true, invoicing: true, documents: true, settings: true,
  accounting: ["entry", "journal", "statements"],
};
/** サイドバーから外せない画面(これを隠すと機能の一覧に戻れなくなる)。 */
export const LOCKED = new Set(["home/features"]);
export const itemKey = (m: Module, i: SubItem) => `${m.id}/${i.id}`;

/** プリセットに対応する「隠す画面」のキー(`モジュールID/画面ID`)の一覧。 */
export function presetHidden(view: DemoView): string[] {
  if (view === "full") return [];
  return MODULES.flatMap((m) => m.groups.flatMap((g) => g.items).filter((i) => {
    const rule = INDIVIDUAL[m.id];
    return !(rule === true || (rule && rule.includes(i.id)));
  }).map((i) => itemKey(m, i)));
}

/** 並び順を保存するときのキー(モジュール内のグループごと)。 */
export const groupKey = (m: Module, g: Group) => `${m.id}:${g.label}`;

/** 隠す画面を除き、並び順を反映したモジュール一覧(サイドバー用)。全部隠れたモジュールは出さない。 */
export function modulesFor(hidden: readonly string[], moduleOrder: readonly string[] = [], itemOrder: Record<string, string[]> = {}): Module[] {
  const off = new Set(hidden);
  const list = MODULES.flatMap((m) => {
    const groups = m.groups
      .map((g) => ({ ...g, items: applyOrder(g.items.filter((i) => LOCKED.has(itemKey(m, i)) || !off.has(itemKey(m, i))), itemOrder[groupKey(m, g)]) }))
      .filter((g) => g.items.length);
    if (!groups.length) return [];
    const stillHasDef = groups.some((g) => g.items.some((i) => i.id === m.def));
    return [{ ...m, groups, def: stillHasDef ? m.def : undefined }];
  });
  return applyOrder(list, moduleOrder);
}
