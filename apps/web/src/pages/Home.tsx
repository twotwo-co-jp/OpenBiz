import { useState } from "react";
import { app } from "../lib/app-state";
import { usePrefs } from "../lib/prefs";
import { toast } from "../lib/toast";
import { Mascot } from "../components/Mascot";
import { Badge, Btn, Card, LinkBtn, btnPrimary } from "../components/ui";
import { HOME_DATA, type HomeData } from "./home-data";
import { PROFILES } from "../lib/demo-profile";
import { BookOpen, Check, FileText, Sparkles } from "lucide-react";

export function Home() {
  const [done, setDone] = useState<Set<number>>(new Set());
  const { journalDone, guideDismissed } = app.use();
  const { hideBiz, view } = usePrefs();
  const D = HOME_DATA[view];
  const P = PROFILES[view];
  const { kpis: KPIS, tasks: TASKS } = D;
  const open = TASKS.length - done.size;
  const steps: [boolean, string, string][] = [
    [true, ...D.guideFirst], [true, "取引先を追加する", "請求先・仕入先を登録済み"], [true, "請求書を作成する", "はじめての請求書を送付済み"],
    [journalDone, "仕訳を入力してみる", journalDone ? "はじめての仕訳、登録できました" : "貸借が合うと登録できます"],
  ];
  const nDone = steps.filter((x) => x[0]).length;
  const allDone = nDone === 4;
  const toggle = (i: number) => setDone((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="grid gap-4">
      <section className="card relative overflow-hidden px-7 py-6" style={{ background: "linear-gradient(115deg, var(--color-brand-soft) 0%, color-mix(in srgb, var(--color-brand-soft) 45%, var(--color-surface-muted)) 55%, var(--color-surface-muted) 100%)" }}>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <h1 className="m-0 text-[28px] font-bold leading-snug">おはようございます、{D.greetName}さん</h1>
            <p className="mt-1 text-[13.5px] leading-7 text-text-muted">{P.lead}2026年12月13日(日)・ {D.dateTail}<br />
              {open > 0 ? <>今日のタスクは <b className="text-text">{open}件</b> です。期限が近いものから、一緒に片づけていきましょう。</> : <>今日のタスクは <b className="text-text">ぜんぶ完了</b> です。おつかれさまです。</>}
            </p>
            <div className="mt-4 flex gap-2">
              <LinkBtn to={["accounting", "entry"]}><BookOpen size={16} />仕訳を入力する</LinkBtn>
              <Link to="/demo/invoicing/invoices/new" className={btnPrimary}><FileText size={16} />請求書を作成する</Link>
            </div>
          </div>
          {!hideBiz && !(allDone && !guideDismissed) && <div className="ml-auto flex items-center gap-3.5 max-md:hidden">
            <div className="relative max-w-[230px] rounded-2xl border-[1.5px] border-border-strong bg-surface px-4 py-2.5 text-[13px] leading-7 text-text-muted shadow-[var(--shadow)]">
              こんにちは!<b className="text-text">ビズくん</b>です。<br />経理のこと、なんでも聞いてくださいね。
              <i className="absolute -right-2 top-1/2 size-3.5 -translate-y-1/2 rotate-45 border-r-[1.5px] border-t-[1.5px] border-border-strong bg-surface" />
            </div>
            <div className="flex flex-col items-center gap-0.5"><Mascot size={104} mood={open === 0 ? "rest" : "idle"} /><span className="rounded-full border border-border bg-surface px-2.5 text-[11px] font-bold text-primary">ビズくん</span></div>
          </div>}
        </div>
      </section>

      <div className="grid grid-cols-4 gap-4 max-xl:grid-cols-2">
        {KPIS.map((k) => (
          <Card key={k.label} className="p-5">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl text-on-module" style={{ background: `var(--color-${k.color})` }}><k.icon size={17} aria-hidden /></span>
              <span className="text-[12.5px] font-semibold text-text-muted">{k.label}</span>
            </div>
            <div className="text-2xl font-bold tabular-nums">{k.value}</div>
            <div className={`text-xs ${k.tone === "up" ? "font-semibold text-success-text" : k.tone === "down" ? "font-semibold text-error-text" : "text-text-muted"}`}>{k.note}</div>
          </Card>
        ))}
      </div>

      {!guideDismissed && (
        <Card className="p-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-[34px] place-items-center rounded-xl bg-brand-soft text-primary"><Sparkles size={17} /></span>
            <div><h3 className="m-0 text-base font-semibold">はじめてガイド</h3><div className="text-[12.5px] text-text-muted">{allDone ? "ぜんぶ完了です。経理の基本がひととおり回るようになりました" : "あと1つで、日常の経理がひととおり回るようになります"}</div></div>
            <div className="ml-auto flex items-center gap-2.5 text-[12.5px] font-bold text-primary">
              <span>{nDone} / 4 完了</span>
              <span className="h-[9px] w-[130px] overflow-hidden rounded-full border border-border bg-surface-muted"><i className="block h-full rounded-full bg-brand transition-[width] duration-[220ms]" style={{ width: `${nDone * 25}%` }} /></span>
              <Btn small onClick={() => { app.set({ guideDismissed: true }); toast("ガイドを閉じました。設定から再表示できます"); }}>ガイドを閉じる</Btn>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2.5 max-xl:grid-cols-2 max-md:grid-cols-1">
            {steps.map(([ok, t, sub]) => {
              const inner = <><span className={`grid size-[23px] shrink-0 place-items-center rounded-full border-[1.5px] text-on-primary ${ok ? "border-success bg-success" : "border-input-border bg-surface"}`}>{ok && <Check size={13} strokeWidth={3} />}</span>
                <span className="text-left text-[13.5px] font-semibold">{t}<small className="block text-[11.5px] font-medium text-text-muted">{sub}</small></span></>;
              const base = "flex items-center gap-2.5 rounded-2xl border px-4 py-3.5";
              return ok ? <div key={t} className={`${base} border-border bg-surface-muted text-text-muted`}>{inner}</div>
                : <LinkTile key={t} className={`${base} border-primary bg-brand-soft/40 transition-transform duration-[180ms] hover:-translate-y-0.5`}>{inner}</LinkTile>;
            })}
          </div>
          {allDone && !hideBiz && (
            <div className="mt-3.5 flex items-center gap-4 rounded-2xl border border-border bg-brand-soft/60 px-5 py-4">
              <Mascot size={74} mood="happy" />
              <div><b className="text-[15px]">やりましたね!はじめてガイド、ぜんぶ完了です</b><p className="m-0 mt-0.5 text-[13px] text-text-muted">ビズくんも大喜びです。これからは毎日の入力を、少しずつ一緒に進めていきましょう。</p></div>
            </div>
          )}
        </Card>
      )}

      <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-4 max-xl:grid-cols-1">
        <Card title="売上・経費の推移" sub="直近6ヶ月(万円)" right={<Legend />}>
          <div className="p-5"><Chart d={D} /></div>
        </Card>
        <Card title="今月のタスク" right={<Badge>期限が近い順</Badge>}>
          {TASKS.map((t, i) => (
            <div key={t.title} className="flex items-start gap-3 border-b border-border px-5 py-3.5 last:border-0">
              <button type="button" role="checkbox" aria-checked={done.has(i)} aria-label={`${t.title}を完了にする`} onClick={() => toggle(i)}
                className={`mt-px grid size-[22px] shrink-0 place-items-center rounded-full border-[1.5px] text-on-primary ${done.has(i) ? "border-success bg-success" : "border-input-border bg-surface"}`}>
                {done.has(i) && <Check size={12} strokeWidth={3} />}
              </button>
              <div><div className={`text-[13.5px] font-semibold ${done.has(i) ? "text-text-faint line-through" : ""}`}>{t.title}</div><div className="text-xs text-text-muted">{t.sub}</div></div>
              <span className="ml-auto"><Badge tone={done.has(i) ? "green" : t.tone}>{done.has(i) ? "完了" : t.due}</Badge></span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
const LinkTile = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <Link to="/demo/$module/$sub" params={{ module: "accounting", sub: "entry" }} className={className}>{children}</Link>
);

const Legend = () => (
  <div className="flex gap-4 text-xs text-text-muted">
    <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-brand" />売上</span>
    <span><i className="mr-1.5 inline-block size-2.5 rounded-sm" style={{ background: "var(--color-module-accounting)" }} />経費</span>
  </div>
);

function Chart({ d }: { d: HomeData }) {
  const { months: MONTHS, sales: SALES, costs: COSTS, chartMax: max } = d;
  const W = 560, base = 170, top = 20, h = (v: number) => ((v / max) * (base - top));
  const gap = W / 6, bw = 26;
  return (
    <svg viewBox={`0 0 ${W + 30} 200`} width="100%" role="img" aria-label="月次売上と経費の推移(万円)">
      {[0, 1, 2, 3, 4].map((k) => k * (max / 4)).map((v) => (
        <g key={v}>
          <line x1="30" x2={W + 30} y1={base - h(v)} y2={base - h(v)} stroke="var(--color-border)" strokeDasharray={v ? "3 4" : undefined} />
          <text x="24" y={base - h(v) + 4} textAnchor="end" fontSize="10" fill="var(--color-text-faint)">{v}</text>
        </g>
      ))}
      {MONTHS.map((m, i) => {
        const x = 30 + i * gap + gap / 2;
        return (
          <g key={m}>
            <rect x={x - bw - 2} y={base - h(SALES[i]!)} width={bw} height={h(SALES[i]!)} rx="9" fill="var(--color-brand)" />
            <rect x={x + 2} y={base - h(COSTS[i]!)} width={bw} height={h(COSTS[i]!)} rx="9" fill="var(--color-module-accounting)" />
            <text x={x} y={base + 18} textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">{m}</text>
          </g>
        );
      })}
    </svg>
  );
}
