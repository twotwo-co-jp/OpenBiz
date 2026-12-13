import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { app } from "../lib/app-state";
import { usePrefs } from "../lib/prefs";
import { toast } from "../lib/toast";
import { yen, type Invoice } from "../data";
import { totalsOf } from "../lib/invoice-calc";
import { Btn, Card, TextHint } from "../components/ui";
import { InvoiceDoc } from "../components/InvoiceDoc";
import { Page } from "../components/Page";

type Line = { name: string; qty: string; unit: string; price: string; tax: "10" | "8" };
const blank = (): Line => ({ name: "", qty: "1", unit: "式", price: "", tax: "10" });
const input = "h-[var(--field-h)] w-full rounded-lg border border-input-border bg-surface px-3 text-[13.5px]";
const label = "grid gap-1 text-[12.5px] font-semibold text-text-muted";
/** 数字入力の文字列を整数にする。空・不正は 0。 */
const num = (s: string) => { const n = Number(s.replace(/,/g, "")); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; };
const today = "2026/12/14";

export function InvoiceNew() {
  const { view } = usePrefs();
  const individual = view === "individual";
  const { invoices: byView } = app.use();
  const navigate = useNavigate();
  const existing = byView[view];
  const clients = [...new Set(existing.map((i) => i.client))];
  const nextNo = `INV-2026-${String(Math.max(...Object.values(byView).flat().map((i) => Number(i.no.split("-")[2]) || 0)) + 1).padStart(4, "0")}`;

  const [client, setClient] = useState("");
  const [issue, setIssue] = useState(today);
  const [due, setDue] = useState("2027/01/31");
  const [lines, setLines] = useState<Line[]>([blank()]);
  const [withholding, setWithholding] = useState(individual);
  const [qualified, setQualified] = useState(true);

  const setLine = (i: number, patch: Partial<Line>) => setLines(lines.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  const items: Invoice["items"] = lines.filter((l) => l.name.trim() && num(l.price) > 0).map((l) => ({ name: l.name.trim(), qty: Math.max(num(l.qty), 1), unit: l.unit.trim() || "式", price: num(l.price), tax: l.tax === "8" ? 8 : 10 }));
  const inv: Invoice = { no: nextNo, client: client.trim(), issue, due, status: "draft", items, ...(withholding ? { withholding: true } : {}), ...(qualified ? {} : { qualified: false }) };
  const problems = [!client.trim() && "取引先を入力してください", items.length === 0 && "品目と単価を入力した明細を、1行以上入れてください"].filter(Boolean) as string[];
  const t = totalsOf(inv);

  const create = () => {
    if (problems.length) return;
    const next = [inv, ...existing];
    app.set({ invoices: { ...byView, [view]: next }, invSelected: 0, invFilter: "all" });
    toast(`${inv.no} を下書きとして保存しました(プロトタイプ)`);
    void navigate({ to: "/demo/invoicing/invoices" });
  };

  return (
    <Page title="請求書を作成する" desc={`請求番号 ${nextNo} ・ 入力すると、右側のプレビューがその場で変わります`}
      actions={<Link to="/demo/invoicing/invoices" className="text-[13px] font-semibold text-text-muted underline">一覧に戻る</Link>}>
      <TextHint>金額は<b className="text-text">税抜</b>で入力してください。税率ごとの消費税額は、プレビューで自動計算されます(端数処理は税率ごとに1回)。</TextHint>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-4 max-xl:grid-cols-1">
        <div className="grid gap-4">
          <Card title="宛先と日付">
            <div className="grid gap-3.5 p-5 md:grid-cols-3">
              <label className={`${label} md:col-span-3`}>取引先(御中)
                <input className={input} list="clients" value={client} onChange={(e) => setClient(e.target.value)} placeholder="例)株式会社青葉システム" />
                <datalist id="clients">{clients.map((c) => <option key={c} value={c} />)}</datalist>
              </label>
              <label className={label}>発行日<input className={input} value={issue} onChange={(e) => setIssue(e.target.value)} /></label>
              <label className={label}>お支払期日<input className={input} value={due} onChange={(e) => setDue(e.target.value)} /></label>
            </div>
          </Card>

          <Card title="明細" right={<Btn small onClick={() => setLines([...lines, blank()])}><Plus size={14} />行を追加</Btn>}>
            <div className="grid gap-3 p-5">
              {lines.map((l, i) => (
                <div key={i} className="grid gap-2 rounded-xl border border-border p-3">
                  <label className={label}>品目 {i + 1}<input className={input} value={l.name} onChange={(e) => setLine(i, { name: e.target.value })} placeholder="例)デザイン制作費" /></label>
                  <div className="grid grid-cols-[72px_72px_minmax(0,1fr)_92px_32px] items-end gap-2 max-sm:grid-cols-2">
                    <label className={label}>数量<input className={`${input} text-right`} inputMode="numeric" value={l.qty} onChange={(e) => setLine(i, { qty: e.target.value })} /></label>
                    <label className={label}>単位<input className={input} value={l.unit} onChange={(e) => setLine(i, { unit: e.target.value })} /></label>
                    <label className={label}>単価(税抜)<input className={`${input} text-right`} inputMode="numeric" value={l.price} onChange={(e) => setLine(i, { price: e.target.value })} placeholder="0" /></label>
                    <label className={label}>税率
                      <select className={input} value={l.tax} onChange={(e) => setLine(i, { tax: e.target.value as Line["tax"] })} disabled={!qualified}>
                        <option value="10">10%</option><option value="8">8%(軽減)</option>
                      </select>
                    </label>
                    <button type="button" aria-label={`${i + 1}行目を削除`} disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, k) => k !== i))}
                      className="grid size-8 place-items-center self-end rounded-full text-text-muted hover:bg-surface-muted disabled:opacity-30"><X size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="税務の設定">
            <div className="grid gap-4 p-5">
              {individual && (
                <fieldset className="m-0 grid gap-2 border-0 p-0">
                  <legend className="mb-1 p-0 text-[12.5px] font-semibold text-text-muted">あなたのインボイス登録</legend>
                  {([[true, "登録している(適格請求書として発行する)", "登録番号を載せ、税率ごとの消費税額を表示します。"], [false, "登録していない(免税事業者)", "登録番号は載せません。適格請求書ではない請求書になります。"]] as const).map(([v, t1, t2]) => (
                    <label key={String(v)} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border px-3.5 py-2.5 has-[:checked]:border-primary has-[:checked]:bg-brand-soft/40">
                      <input type="radio" name="qualified" className="mt-1 accent-[var(--color-primary)]" checked={qualified === v} onChange={() => { setQualified(v); if (!v) setLines(lines.map((l) => ({ ...l, tax: "10" }))); }} />
                      <span className="text-[13.5px] font-semibold">{t1}<small className="block text-xs font-normal text-text-muted">{t2}</small></span>
                    </label>
                  ))}
                </fieldset>
              )}
              <label className="flex cursor-pointer items-start gap-2.5">
                <input type="checkbox" className="mt-1 size-4 accent-[var(--color-primary)]" checked={withholding} onChange={(e) => setWithholding(e.target.checked)} />
                <span className="text-[13.5px] font-semibold">報酬から源泉徴収される<small className="block text-xs font-normal text-text-muted">デザイン料・原稿料・講演料など。取引先が源泉徴収して納付する場合に選びます。</small></span>
              </label>
              {withholding && (
                <div className="rounded-xl bg-info-soft px-4 py-3 text-xs leading-6">
                  源泉徴収の対象額 <b>{yen(t.withholdingBase)}</b>({qualified ? "消費税額を区分しているため税抜" : "消費税額を区分していないため税込"})<br />
                  源泉徴収税額 <b>{yen(t.withholding)}</b> → 振込額 <b>{yen(t.payable)}</b>
                </div>
              )}
            </div>
          </Card>

          {problems.length > 0 && <ul className="m-0 list-disc pl-5 text-xs leading-6 text-text-muted" aria-live="polite">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
          <div className="flex gap-2">
            <Btn primary disabled={problems.length > 0} onClick={create}>下書きとして保存する</Btn>
            <Link to="/demo/invoicing/invoices" className="inline-flex h-[var(--field-h)] items-center px-3 text-[13.5px] font-semibold text-text-muted">キャンセル</Link>
          </div>
        </div>
        <div className="sticky top-20"><InvoiceDoc inv={inv} /></div>
      </div>
    </Page>
  );
}
