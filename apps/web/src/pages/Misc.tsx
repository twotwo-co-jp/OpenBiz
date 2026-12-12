import { Fragment } from "react";

import { AlertTriangle, Check, Clock, Download, Info, Plus } from "lucide-react";
import { DOCS, EMPLOYEES, EXPENSES, EXP_STATUS, yen } from "../data";
import { app } from "../lib/app-state";
import { toast } from "../lib/toast";
import { Badge, Btn, Card, Empty, hide, inputCls, Notice, Sub, Tbl } from "../components/ui";
import { Page } from "../components/Page";

const soon = (what: string) => () => toast(`${what} は準備中です`);

/* ---- 購買・支払 ---- */
export function Purchasing() {
  const rows: [string, string, string, number, string, "blue" | "amber"][] = [
    ["アスクル株式会社", "2026/12/31", "事務用品 12月分", 23410, "適格", "blue"],
    ["東京電力エナジーパートナー", "2026/12/27", "電気料金 11月分", 18765, "適格", "blue"],
    ["株式会社クラウドワークス", "2026/12/25", "外注費(デザイン)", 220000, "適格", "blue"],
    ["個人事業主 佐々木氏", "2026/12/25", "外注費(翻訳)", 66000, "番号なし・経過措置", "amber"],
    ["NTTドコモ", "2026/12/31", "携帯料金 11月分", 14230, "適格", "blue"],
  ];
  const total = rows.reduce((s, r) => s + r[3], 0);
  return (
    <Page title="支払予定" desc={`買掛残高 ${yen(total)} ・ 次回支払日 12月25日`} actions={<Btn primary onClick={soon("受取請求書の取込")}><Plus size={16} />受取請求書を取り込む</Btn>}>
      <Notice tone="warn"><AlertTriangle size={17} className="mt-1 shrink-0" /><div><b>インボイス経過措置の対象が1件あります。</b> 登録番号のない仕入は、取引日時点の経過措置率で仕入税額控除を計算し、帳簿に自動で注記します(率は規則パックから取得)。</div></Notice>
      <Card title="支払予定" sub="適格性は取引先の登録番号から自動判定します" right={<Btn small onClick={soon("全銀データ生成")}>全銀データ生成</Btn>}>
        <Tbl cols={["支払先", ["支払期日", { hide: true }], ["内容", { hide: true }], "インボイス", ["金額", { num: true }]]} foot={<><td colSpan={4}>合計</td><td className="num">{yen(total)}</td></>}>
          {rows.map((r) => (
            <tr key={r[0]}><td><b>{r[0]}</b></td><td className={hide}>{r[1]}</td><td className={`${hide} text-text-muted`}>{r[2]}</td><td><Badge tone={r[5]}>{r[4]}</Badge></td><td className="num font-bold">{yen(r[3])}</td></tr>
          ))}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 経費 ---- */
export function Expenses() {
  const { expenses } = app.use();
  const set = (i: number, status: "approved" | "rejected", msg: string) => { app.set({ expenses: expenses.map((x, j) => (j === i ? { ...x, status } : x)) }); toast(msg); };
  const pending = expenses.filter((x) => x.status === "pending").length;
  return (
    <Page title="経費申請" desc={`承認待ち ${pending}件 ・ 精算は給与合算または振込`} actions={<Btn primary onClick={soon("経費申請")}><Plus size={16} />経費を申請する</Btn>}>
      <Card title="経費申請一覧" sub="領収書は撮影・アップロードで証憑管理へ自動保存(スキャナ保存対応)">
        <Tbl cols={[["日付", { hide: true }], "申請者・内容", "状態", ["金額", { num: true }], ""]}>
          {expenses.map((x, i) => {
            const [l, tone] = EXP_STATUS[x.status];
            return (
              <tr key={i}>
                <td className={`${hide} text-text-muted`}>{x.date}</td><td><b>{x.who}</b><Sub>{x.cat} ・ {x.desc}</Sub></td>
                <td><Badge tone={tone}>{l}</Badge></td><td className="num font-bold">{yen(x.amt)}</td>
                <td className="whitespace-nowrap text-right">
                  {x.status === "pending" ? <><Btn small onClick={() => set(i, "approved", "承認しました。経費仕訳を生成します")}>承認する</Btn> <Btn small danger className="ml-2" onClick={() => set(i, "rejected", "差し戻しました。申請者へ通知します")}>差し戻す</Btn></> : <span className="text-xs text-text-muted">{x.receipt ? "領収書あり" : "領収書なし"}</span>}
                </td>
              </tr>
            );
          })}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 証憑管理 ---- */
export function Documents() {
  const { docQuery } = app.use();
  const list = DOCS.filter((d) => !docQuery || (d.partner + d.kind + d.link).includes(docQuery));
  return (
    <Page title="証憑一覧" desc="電子帳簿保存法対応 ・ 取引日/金額/取引先で検索できます" actions={<Btn primary onClick={soon("証憑アップロード")}><Plus size={16} />証憑をアップロードする</Btn>}>
      <div className="mb-3 grid grid-cols-[1fr_auto] gap-2.5">
        <input className={inputCls} type="search" aria-label="証憑検索" placeholder="取引先・種別で検索(例:青葉)" value={docQuery} onChange={(e) => app.set({ docQuery: e.target.value })} />
        <Btn onClick={soon("一括エクスポート")}><Download size={16} />一括エクスポート</Btn>
      </div>
      <Notice><Info size={17} className="mt-1 shrink-0" /><div>証憑は<b>上書き・削除できません</b>。訂正は新バージョンとして履歴に残り、仕訳と双方向に辿れます(真実性・可視性要件)。</div></Notice>
      <Card title="証憑一覧" sub={`${list.length}件表示`}>
        {list.length === 0 ? <Empty title="検索条件に合う証憑がありません" action={<Btn small onClick={() => app.set({ docQuery: "" })}>検索をクリアする</Btn>}>取引先名を短くするか、検索をクリアしてください。</Empty> : (
          <Tbl cols={["取引日", "取引先・種別", ["金額", { num: true }], "状態"]}>
            {list.map((d) => <tr key={d.date + d.partner}><td className="text-text-muted">{d.date}</td><td><b>{d.partner}</b><Sub>{d.kind} ・ 紐付け: {d.link}</Sub></td><td className="num font-bold">{yen(d.amt)}</td><td><Badge tone={d.done ? "green" : "amber"}>{d.done ? "仕訳済み" : "未処理"}</Badge></td></tr>)}
          </Tbl>
        )}
      </Card>
    </Page>
  );
}

/* ---- 年末調整 ---- */
export function YearEnd() {
  const steps: [string, string, string, string][] = [
    ["done", "申告書の配布", "11/20 完了", "扶養控除等申告書ほか"], ["now", "申告書の回収", "6 / 8名 提出済み", "未提出: 山本 陸・中村 葵"],
    ["", "年調計算", "12/20 予定", "12月給与で過不足を精算"], ["", "源泉徴収票・報告書", "1月 予定", "給与支払報告書は eLTAX 形式で出力"],
  ];
  return (
    <Page title="進捗・申告書回収" desc="2026年分 ・ 対象 8名" actions={<Btn primary onClick={soon("年調計算の実行")}><Check size={16} />年調計算を実行する</Btn>}>
      <Card className="mb-3.5">
        <div className="grid grid-cols-4 max-xl:grid-cols-2 max-md:grid-cols-1">
          {steps.map(([st, h, a, b], i) => (
            <div key={h} className="border-b border-r border-border p-4">
              <div className={`mb-2 grid size-7 place-items-center rounded-full border-[1.5px] text-xs font-bold ${st === "done" ? "border-success bg-success text-on-primary" : st === "now" ? "border-primary bg-brand-soft text-primary" : "border-input-border bg-surface text-text-muted"}`}>{st === "done" ? "✓" : i + 1}</div>
              <h4 className="m-0 mb-0.5 text-[13.5px]">{h}</h4><p className="m-0 text-xs text-text-muted">{a}<br />{b}</p>
            </div>
          ))}
        </div>
        <div className="px-5 py-3"><div className="mb-1.5 text-xs text-text-muted">申告書回収率 75%(6 / 8名)</div>
          <div className="h-[9px] overflow-hidden rounded-full border border-border bg-surface-muted"><i className="block h-full w-3/4 rounded-full bg-brand" /></div></div>
      </Card>
      <Card title="従業員ごとの提出状況" sub="従業員はセルフサービスで申告・証明書アップロードができます">
        <Tbl cols={["従業員", ["部門", { hide: true }], "状態", ["申告内容", { hide: true }], ""]}>
          {EMPLOYEES.map((e, i) => { const d = i < 6; return (
            <tr key={e.id}><td><b>{e.name}</b></td><td className={`${hide} text-text-muted`}>{e.dept}</td><td><Badge tone={d ? "green" : "amber"}>{d ? "提出済み" : "未提出"}</Badge></td>
              <td className={hide}>{d ? "扶養 1名 ・ 保険料控除あり" : "—"}</td><td className="text-right"><Btn small onClick={soon(d ? "申告書の確認" : "リマインド送信")}>{d ? "確認" : "リマインド"}</Btn></td></tr>
          ); })}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 人事労務 ---- */
export function Hr() {
  return (
    <Page title="従業員" desc="従業員 8名 ・ 社会保険手続きと連動" actions={<Btn primary onClick={soon("入社手続き")}><Plus size={16} />従業員を追加する</Btn>}>
      <Notice><Info size={17} className="mt-1 shrink-0" /><div>マイナンバーは<b>暗号化して分離保管</b>し、利用記録を残します。給与・年調以外からは参照できません。</div></Notice>
      <Card title="従業員台帳" sub="資格取得届・算定基礎届などの届書CSVを生成できます" right={<Btn small onClick={soon("届書CSV生成")}>届書CSV生成</Btn>}>
        <Tbl cols={["氏名", ["部門", { hide: true }], ["役職", { hide: true }], "状態", ["社会保険", { hide: true }]]}>
          {EMPLOYEES.map((e) => <tr key={e.id}><td><b>{e.name}</b><Sub>{e.id}</Sub></td><td className={hide}>{e.dept}</td><td className={`${hide} text-text-muted`}>{e.role}</td><td><Badge tone="green">在籍</Badge></td><td className={`${hide} text-text-muted`}>標準報酬 {(Math.round(e.base / 1000) * 1000).toLocaleString("ja-JP")}円</td></tr>)}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 勤怠 ---- */
export function Attendance() {
  const data = [["田中 健一", "—", "—", "—", "役員"], ["佐藤 美咲", "9:02", "18:47", "21.5h", ""], ["鈴木 大輔", "8:55", "19:12", "14.0h", ""], ["高橋 彩", "9:10", "18:03", "5.5h", ""], ["伊藤 翔太", "9:00", "19:30", "10.0h", ""], ["渡辺 由紀", "8:48", "17:45", "4.0h", ""], ["山本 陸", "9:05", "18:20", "3.0h", "有給残 2日"], ["中村 葵", "10:01", "19:02", "0h", "フレックス"]];
  return (
    <Page title="打刻・集計" desc="本日 12月13日(日)の打刻 ・ 12月分集計は給与へ連携" actions={<Btn primary onClick={() => toast("出勤を打刻しました(プロトタイプ)")}><Clock size={16} />出勤を打刻する</Btn>}>
      <Card title="打刻・今月の残業時間" sub="36協定の上限に近づくとアラートを表示します">
        <Tbl cols={["従業員", ["出勤", { num: true }], ["退勤", { num: true }], ["今月の残業", { num: true }], "備考"]}>
          {data.map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td className="num">{r[1]}</td><td className="num">{r[2]}</td><td className="num">{r[3]}</td><td>{r[4] && <Badge tone={r[4].includes("有給") ? "amber" : "gray"}>{r[4]}</Badge>}</td></tr>)}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 在庫 ---- */
export function Inventory() {
  const items: [string, string, string, number, string, number][] = [["SKU-001", "受発注システム ライセンス", "—", 42, "個", 165000], ["SKU-002", "食品サンプル セット", "軽減8%", 128, "セット", 2400], ["SKU-003", "保守用SSD 1TB", "10%", 9, "個", 14800], ["SKU-004", "ノベルティ トートバッグ", "10%", 3, "個", 880], ["SKU-005", "研修テキスト(印刷版)", "10%", 56, "冊", 3300]];
  const total = items.reduce((s, i) => s + i[3] * i[5], 0);
  return (
    <Page title="在庫一覧" desc={`在庫評価額 ${yen(total)} ・ 棚卸は決算と連動`} actions={<Btn primary onClick={soon("入出庫登録")}><Plus size={16} />入出庫を登録する</Btn>}>
      <Card title="商品・在庫一覧" sub="請求・購買と連動して自動で増減します">
        <Tbl cols={["商品", ["税区分", { hide: true }], ["在庫数", { num: true }], ["単価", { num: true, hide: true }], ["評価額", { num: true }]]} foot={<><td colSpan={4}>合計</td><td className="num">{yen(total)}</td></>}>
          {items.map((i) => <tr key={i[0]}><td><b>{i[1]}</b><Sub><span className="font-mono">{i[0]}</span></Sub></td><td className={`${hide} text-text-muted`}>{i[2]}</td><td className="num font-bold">{i[3]} {i[4]} {i[3] < 10 && <Badge tone="amber">要発注</Badge>}</td><td className={`num ${hide}`}>{yen(i[5])}</td><td className="num">{yen(i[3] * i[5])}</td></tr>)}
        </Tbl>
      </Card>
    </Page>
  );
}

/* ---- 申告支援 ---- */
export function Filing() {
  const m: [string, string, number, boolean][] = [["一般課税", "売上税額 − 仕入税額を実額計算", 412300, false], ["簡易課税", "みなし仕入率で計算(第5種 50%)", 468900, false], ["2割特例", "インボイス開始に伴う経過措置", 298400, true]];
  return (
    <Page title="消費税申告" desc="消費税申告(第8期)・ 方式ごとの試算比較" actions={<Btn primary onClick={soon("e-Tax形式エクスポート")}><Download size={16} />e-Tax形式で出力</Btn>}>
      <Notice><Info size={17} className="mt-1 shrink-0" /><div>申告データは会計の集計から自動生成します。初期版は<b>e-Tax / eLTAX へ取り込める形式の出力</b>までで、直接送信は後期対応です。表示の金額と適用可否は<b>サンプルであり、実際の申告には使えません</b>。</div></Notice>
      <Card title="消費税の納税額 試算" sub="課税売上高 3,248万円(サンプル)">
        <Tbl cols={["申告方式", ["納税見込額", { num: true }]]}>
          {m.map(([n, d, v, best]) => <tr key={n} className={best ? "sel" : ""}><td><b>{n}</b> {best && <Badge tone="green">最少・おすすめ</Badge>}<Sub>{d}</Sub></td><td className="num font-bold">{yen(v)}</td></tr>)}
        </Tbl>
      </Card>
      <Card title="申告カレンダー" className="mt-3.5"><dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 p-5 text-[13px]">
        {([["消費税・法人税 申告期限", "2027年2月28日"], ["給与支払報告書(eLTAX)", "2027年1月31日"], ["法定調書合計表", "2027年1月31日"], ["償却資産申告", "2027年1月31日"]] as const).map(([k, v]) => <Fragment key={k}><dt className="text-text-muted">{k}</dt><dd className="m-0 text-right">{v}</dd></Fragment>)}
      </dl></Card>
    </Page>
  );
}


