import { createFileRoute, Link } from "@tanstack/react-router";
import { BookCheck, FileLock2, Landmark } from "lucide-react";
import { MODULES } from "../../modules";
import { Mascot } from "../../components/Mascot";
import { Badge, btnPrimary, btnSecondary } from "../../components/ui";

export const Route = createFileRoute("/_public/")({ component: Landing });

const FEATURES = [
  { icon: Landmark, title: "日本の制度に合わせて作る", body: "インボイス制度(適格請求書)、電子帳簿保存法、源泉所得税、年末調整。制度ごとの計算は「規則パック」として本体から切り離し、改正にも追従しやすくします。" },
  { icon: BookCheck, title: "仕訳は上書きしない", body: "登録した仕訳は書き換えません。訂正は赤伝(反対仕訳)で行い、いつ誰が何をしたかの履歴がそのまま残ります。税理士さんとのやり取りでも安心です。" },
  { icon: FileLock2, title: "オープンソース・自分で運用もできる", body: "ソースコードは公開。クラウドで使うことも、自社のサーバーに置いて使うこともできる設計です。データはあなたのものです。" },
] as const;

const STATUS = [
  { tone: "green" as const, label: "いま", title: "画面と計算の土台", items: ["全13モジュールの画面プロトタイプ", "仕訳の貸借チェック・赤伝・消費税の端数処理(テスト済み)", "API の骨組み"] },
  { tone: "amber" as const, label: "つぎ", title: "データを保存できるように", items: ["PostgreSQL への保存", "仕訳の登録・一覧・赤伝", "上書きできないことをデータベース側でも保証"] },
  { tone: "gray" as const, label: "そのつぎ", title: "実際の業務で使える形へ", items: ["ログイン・事業所ごとのデータ分離", "請求書・給与・年末調整の計算", "申告データの出力"] },
];

function Landing() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-surface-muted via-bg to-bg">
        <div className="mx-auto grid w-full max-w-[1120px] items-center gap-10 px-5 py-16 md:grid-cols-[minmax(0,1fr)_320px] md:py-24">
          <div>
            <Badge tone="amber">開発中・プロトタイプ公開</Badge>
            <h1 className="m-0 mt-4 text-[34px] font-bold leading-[1.4] md:text-[44px]">
              経理も、請求も、給与も。<br />ひとつの場所で、やさしく。
            </h1>
            <p className="mb-0 mt-5 text-base leading-8 text-text-muted">
              OpenBiz は、日本の小さな会社や個人事業主のための、オープンソースの業務システムです。
              会計・請求・給与・年末調整・人事までを、ひとつの画面でつないで使えることを目指しています。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/demo/home/dashboard" className={btnPrimary}>デモを見る</Link>
              <a href="#status" className={btnSecondary}>開発状況を見る</a>
            </div>
            <p className="mb-0 mt-3 text-xs text-text-muted">登録は不要です。入力内容は保存されず、データはすべて架空のサンプルです。</p>
          </div>
          <div className="relative mx-auto max-md:order-first">
            <Mascot size={260} />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold text-primary">ビズくんがご案内します</div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto w-full max-w-[1120px] scroll-mt-20 px-5 py-16">
        <h2 className="m-0 text-2xl font-bold">OpenBiz の考え方</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <section key={f.title} className="card p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-primary"><f.icon size={22} aria-hidden /></span>
              <h3 className="mb-0 mt-4 text-base font-bold">{f.title}</h3>
              <p className="mb-0 mt-2 text-[13.5px] leading-7 text-text-muted">{f.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="modules" className="scroll-mt-20 border-y border-border bg-surface-muted">
        <div className="mx-auto w-full max-w-[1120px] px-5 py-16">
          <h2 className="m-0 text-2xl font-bold">ひとつにまとまる 13 の機能</h2>
          <p className="mb-0 mt-2 text-sm text-text-muted">画面はすべて試せます。保存や計算がまだ接続されていないものは、画面上に「開発中」「サンプル」と表示しています。</p>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {MODULES.map((m) => (
              <div key={m.id} className="card flex items-start gap-3 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl text-on-module" style={{ background: `var(--color-${m.color})` }}><m.icon size={18} aria-hidden /></span>
                <div className="min-w-0">
                  <div className="text-sm font-bold">{m.label}</div>
                  <div className="mt-0.5 text-xs leading-5 text-text-muted">{m.groups.flatMap((g) => g.items).slice(0, 3).map((i) => i.label).join("・")}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="status" className="mx-auto w-full max-w-[1120px] scroll-mt-20 px-5 py-16">
        <h2 className="m-0 text-2xl font-bold">開発状況</h2>
        <p className="mb-0 mt-2 text-sm text-text-muted">まだ実際の経理には使えません。作りながら公開していて、順番はこのとおりです。</p>
        <ol className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-3">
          {STATUS.map((s) => (
            <li key={s.label} className="card p-6">
              <Badge tone={s.tone}>{s.label}</Badge>
              <h3 className="mb-0 mt-3 text-base font-bold">{s.title}</h3>
              <ul className="mb-0 mt-3 list-disc pl-5 text-[13.5px] leading-7 text-text-muted">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
        <p className="mb-0 mt-6 text-xs text-text-muted">使っている技術: React / Hono / Drizzle / PostgreSQL(すべてオープンソース)</p>
      </section>

      <section className="border-t border-border bg-surface-muted">
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-6 px-5 py-12">
          <Mascot size={72} mood="happy" />
          <div>
            <h2 className="m-0 text-xl font-bold">まずは画面を触ってみてください</h2>
            <p className="mb-0 mt-1 text-sm text-text-muted">ご意見は、これからの作り方にそのまま反映します。</p>
          </div>
          <Link to="/demo/home/dashboard" className={`${btnPrimary} ml-auto`}>デモを見る</Link>
        </div>
      </section>
    </>
  );
}
