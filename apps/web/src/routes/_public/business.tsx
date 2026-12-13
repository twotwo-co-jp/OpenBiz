import { createFileRoute, Link } from "@tanstack/react-router";
import { BookCheck, FileLock2, ShieldCheck } from "lucide-react";
import { MODULES } from "../../modules";
import { btnPrimary, btnSecondary } from "../../components/ui";
import { DemoCta, Hero, Section } from "../../components/landing";

export const Route = createFileRoute("/_public/business")({ component: Business });

const POINTS = [
  { icon: BookCheck, title: "仕訳は上書きしない", body: "登録した仕訳は書き換えません。訂正は赤伝(反対仕訳)で行い、いつ誰が何をしたかの履歴が残ります。監査や税理士さんとのやり取りでも説明がつきます。" },
  { icon: ShieldCheck, title: "制度の改正に追従しやすい", body: "インボイス、電子帳簿保存法、源泉所得税、年末調整。制度ごとの計算は「規則パック」として本体から切り離し、改正のたびに本体を作り直さなくて済むようにします。" },
  { icon: FileLock2, title: "自社のサーバーでも動かせる", body: "ソースコードは AGPL-3.0 で公開します。クラウドで使うことも、自社のサーバーに置くこともできる設計で、データは自社のものとして管理できます。" },
] as const;

function Business() {
  return (
    <>
      <Hero
        badge="会社・法人の方へ(構想)"
        title={<>会計から給与まで、<br />会社の事務をひとつに。</>}
        lead="OpenBiz が目指している全体の姿です。会計・請求・購買・経費・給与・年末調整・人事・勤怠・在庫・申告までを、ひとつのデータでつなぎます。いまは、まず個人事業主向けの機能から作っているため、こちらはその先の計画です。"
        actions={<><Link to="/demo/home/dashboard" search={{ view: "full" }} className={btnPrimary}>画面の試作を見る</Link><Link to="/individual" className={btnSecondary}>いま作っているもの</Link></>}
        note="画面はすべて試作で、架空のサンプルです。実際の経理にはまだ使えません。"
        mood="think"
      />

      <Section title="大切にしていること">
        <div className="grid gap-4 md:grid-cols-3">
          {POINTS.map((f) => (
            <section key={f.title} className="card p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-primary"><f.icon size={22} aria-hidden /></span>
              <h3 className="mb-0 mt-4 text-base font-bold">{f.title}</h3>
              <p className="mb-0 mt-2 text-[13.5px] leading-7 text-text-muted">{f.body}</p>
            </section>
          ))}
        </div>
      </Section>

      <Section id="modules" title="ひとつにまとまる 13 の機能" lead="画面の試作はすべて試せます。保存や計算がまだ接続されていないものは、画面上に「開発中」「サンプル」と表示しています。" tinted>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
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
      </Section>

      <DemoCta title="構想の画面を触ってみてください" lead="ご意見をいただければ、優先して作る機能の判断に使います。" />
    </>
  );
}
