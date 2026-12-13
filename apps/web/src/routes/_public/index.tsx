import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, User } from "lucide-react";
import { Mascot } from "../../components/Mascot";
import { Badge, btnPrimary } from "../../components/ui";
import { DemoCta, Section } from "../../components/landing";

export const Route = createFileRoute("/_public/")({ component: Landing });

const AUDIENCES = [
  { to: "/individual" as const, icon: User, label: "個人事業主・フリーランスの方", title: "請求書と領収書を、ひとつの場所で", body: "インボイス対応の請求書、入金の確認、領収書の保存。いま、最初に作っているのがここです。", badge: "開発中", tone: "amber" as const },
  { to: "/business" as const, icon: Building2, label: "会社・法人の方", title: "会計から給与まで、会社の事務をひとつに", body: "OpenBiz が目指す全体の姿です。画面の試作を公開していて、実際に使えるようになるのは、その先です。", badge: "構想", tone: "gray" as const },
];

const STATUS = [
  { tone: "green" as const, label: "いま", title: "画面と計算の土台", items: ["全13モジュールの画面の試作", "仕訳の貸借チェック・赤伝・消費税の端数処理(テスト済み)", "API の骨組み"] },
  { tone: "amber" as const, label: "つぎ", title: "請求書と領収書を保存できるように", items: ["PostgreSQL への保存", "請求書の作成・入金の確認", "領収書の保存と検索"] },
  { tone: "gray" as const, label: "そのつぎ", title: "確定申告の準備・会社向けの機能へ", items: ["ログイン・事業所ごとのデータ分離", "請求書・領収書のデータから、確定申告の準備に使う数字を出す", "会計・給与・年末調整など"] },
];

function Landing() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-surface-muted via-bg to-bg">
        <div className="mx-auto grid w-full max-w-[1120px] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,1fr)_280px] md:py-20">
          <div>
            <Badge tone="amber">開発中・オープンソース</Badge>
            <h1 className="m-0 mt-4 text-[32px] font-bold leading-[1.4] md:text-[42px]">日本の小さなお仕事のための、<br />やさしい業務ツール。</h1>
            <p className="mb-0 mt-5 text-base leading-8 text-text-muted">OpenBiz は、インボイス制度や電子帳簿保存法など、日本の決まりごとに合わせて作っている、オープンソースの業務システムです。あなたに近いほうを選んでください。</p>
          </div>
          <div className="mx-auto max-md:order-first"><Mascot size={220} /></div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1120px] px-5 py-12">
        <div className="grid gap-4 md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <Link key={a.to} to={a.to} className="card group block p-7 transition-colors hover:border-primary">
              <div className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-primary"><a.icon size={20} aria-hidden /></span>
                <span className="text-[13px] font-bold text-text-muted">{a.label}</span>
                <span className="ml-auto"><Badge tone={a.tone}>{a.badge}</Badge></span>
              </div>
              <h2 className="mb-0 mt-4 text-xl font-bold leading-snug">{a.title}</h2>
              <p className="mb-0 mt-2 text-sm leading-7 text-text-muted">{a.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">くわしく見る<ArrowRight size={16} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      <Section id="status" title="開発状況" lead="まだ実際の経理には使えません。作りながら公開していて、順番はこのとおりです。" tinted>
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {STATUS.map((s) => (
            <li key={s.label} className="card p-6">
              <Badge tone={s.tone}>{s.label}</Badge>
              <h3 className="mb-0 mt-3 text-base font-bold">{s.title}</h3>
              <ul className="mb-0 mt-3 list-disc pl-5 text-[13.5px] leading-7 text-text-muted">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
        <p className="mb-0 mt-6 text-xs text-text-muted">使っている技術: React / Hono / Drizzle / PostgreSQL(すべてオープンソース)</p>
      </Section>

      <DemoCta title="まずは画面を触ってみてください" lead="使いにくいところや、ほしい機能を教えていただければ、これからの作り方に反映します。" />
    </>
  );
}
