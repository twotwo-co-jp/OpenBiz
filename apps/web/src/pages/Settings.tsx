import { Check, Download } from "lucide-react";
import { Mascot } from "../components/Mascot";
import { Badge, Btn, Card, Empty, Field, inputCls, LinkBtn, Seg, Tbl } from "../components/ui";
import { setPrefs, usePrefs, type Density, type ThemeMode } from "../lib/prefs";
import { toast } from "../lib/toast";
import { Page } from "../components/Page";

export function Settings() {
  const prefs = usePrefs();
  const roles: [string, string, string][] = [["田中 健一", "管理者", "全モジュール・マイナンバー参照可"], ["渡辺 由紀", "経理", "会計・請求・購買・経費・証憑"], ["佐藤 美咲", "一般", "経費申請・勤怠・明細閲覧"], ["さくら税理士法人", "税理士(外部)", "会計・申告支援(閲覧と出力)"]];
  const density = prefs.density ?? "standard";
  const Row = ({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) => (
    <div className="flex flex-wrap items-center gap-3.5 border-b border-border py-3.5 last:border-0"><div className="min-w-[200px] flex-1"><div className="text-[13.5px] font-semibold">{title}</div><div className="text-xs text-text-muted">{sub}</div></div>{children}</div>
  );
  return (
    <Page title="基本設定" desc="会社情報・権限・表示" actions={<Btn primary onClick={() => toast("設定を保存しました(プロトタイプ)")}><Check size={16} />変更を保存する</Btn>}>
      <div className="grid grid-cols-2 items-start gap-4 max-xl:grid-cols-1">
        <Card title="会社情報"><div className="p-5">
          <Field label="会社名"><input className={inputCls} defaultValue="株式会社サンプル商事" /></Field>
          <Field label="インボイス登録番号"><input className={`${inputCls} font-mono`} defaultValue="T1234567890123" /></Field>
          <Field label="決算月"><select className={inputCls} defaultValue="12月">{["12月", "3月", "6月", "9月"].map((m) => <option key={m}>{m}</option>)}</select></Field>
          <Field label="消費税の申告方式"><select className={inputCls} defaultValue="2割特例を適用">{["2割特例を適用", "一般課税", "簡易課税"].map((m) => <option key={m}>{m}</option>)}</select></Field>
        </div></Card>
        <div className="grid gap-4">
          <Card title="税制・料率 規則パック" sub="法改正はアプリ更新と分離して配信されます(予定)" right={<Badge>サンプル</Badge>}>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 p-5 text-[13px]">
              <dt className="text-text-muted">パック</dt><dd className="m-0 text-right font-mono">jp-tax-rules(未接続)</dd>
              <dt className="text-text-muted">収録予定</dt><dd className="m-0 text-right">消費税・インボイス経過措置・源泉税額表・社保料率</dd>
            </dl>
          </Card>
          <Card title="データの所有" sub="セルフホスト・全量エクスポートに対応"><div className="flex flex-wrap gap-2 p-5">
            <Btn small onClick={() => toast("全データエクスポートは準備中です")}><Download size={14} />全データをエクスポート</Btn>
            <Btn small onClick={() => toast("他社データからの移行は準備中です")}>他社データから移行</Btn></div></Card>
        </div>
      </div>
      <Card title="ユーザーと権限" sub="ロールは7種固定+敏感データの個別権限。操作はすべて監査ログに残ります" className="mt-3.5">
        <Tbl cols={["ユーザー", "ロール", ["権限範囲", { hide: true }]]}>
          {roles.map(([n, r, d]) => <tr key={n}><td><b>{n}</b></td><td><Badge tone={r === "管理者" ? "violet" : "gray"}>{r}</Badge></td><td className="text-text-muted max-md:hidden">{d}</td></tr>)}
        </Tbl>
      </Card>
      <Card title="表示・操作" sub="この端末での表示の好みを設定します" className="mt-3.5"><div className="px-5 py-1.5">
        <Row title="テーマ" sub="システム設定に追従するか、明示的に切り替えます"><Seg<ThemeMode> label="テーマ" value={prefs.theme} onChange={(v) => setPrefs({ theme: v })} options={[["system", "システム"], ["light", "ライト"], ["dark", "ダーク"]]} /></Row>
        <Row title="表示密度" sub="入力・照合画面は既定でコンパクト、ホームや設定は標準です"><Seg<Density> label="表示密度" value={density} onChange={(v) => setPrefs({ density: v })} options={[["standard", "標準(行高44px)"], ["compact", "コンパクト(行高36px)"]]} /></Row>
        <Row title="ビズくんを表示しない" sub="オンにすると、ホームや空状態のビズくんが非表示になります">
          <label className="relative h-[30px] w-[50px] shrink-0"><input type="checkbox" role="switch" aria-label="ビズくんを表示しない" checked={prefs.hideBiz} onChange={(e) => setPrefs({ hideBiz: e.target.checked })} className="peer absolute inset-0 z-10 m-0 cursor-pointer opacity-0" />
            <i className="absolute inset-0 rounded-full border border-input-border bg-surface-muted transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring" />
            <i className="absolute left-[3px] top-[3px] size-[22px] rounded-full border border-border-strong bg-surface transition-all duration-[180ms] peer-checked:left-[23px] peer-checked:bg-on-primary" /></label>
        </Row>
      </div></Card>
      <Card title="一覧表の表示状態" sub="読み込み中・空・絞り込み結果なし・エラーの4状態(確認用)" className="mt-3.5"><div className="grid grid-cols-2 gap-3.5 p-5 max-md:grid-cols-1">
        <Box title="読み込み中"><div className="grid gap-2.5" aria-hidden>{["88%", "64%", "76%"].map((w) => <i key={w} className="block h-[13px] rounded-md border border-border bg-surface-muted" style={{ width: w }} />)}</div><div className="mt-2 flex items-center gap-2 text-xs text-text-muted"><Mascot size={40} mood="think" />データを読み込んでいます…</div></Box>
        <Box title="空(初回)"><Empty title="まだ請求書がありません" icon={<Mascot size={56} />} action={<LinkBtn to={["invoicing", "invoices"]} primary>請求書を作成する</LinkBtn>}>最初の一枚を作ってみましょう</Empty></Box>
        <Box title="絞り込み結果なし"><Empty title="条件に合う項目がありません" action={<Btn small onClick={() => toast("絞り込みを解除しました")}>絞り込みを解除する</Btn>}>絞り込みを解除するとすべて表示されます</Empty></Box>
        <Box title="エラー"><Empty title="読み込めませんでした" icon={<Mascot size={56} mood="sorry" />} action={<Btn small onClick={() => toast("読み込み直しました(プロトタイプ)")}>もう一度読み込む</Btn>}>通信状態を確認して、もう一度お試しください</Empty></Box>
      </div></Card>
    </Page>
  );
}
const Box = ({ title, children }: { title: string; children: React.ReactNode }) => <div className="rounded-2xl border border-border bg-surface p-4"><h4 className="m-0 mb-2.5 text-[13px]">{title}</h4>{children}</div>;
