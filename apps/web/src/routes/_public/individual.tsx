import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, FolderLock, SearchCheck, Wallet } from "lucide-react";
import { Badge, btnPrimary, btnSecondary } from "../../components/ui";
import { DemoCta, Hero, Section } from "../../components/landing";

export const Route = createFileRoute("/_public/individual")({ component: Individual });

const FEATURES = [
  { icon: FileText, title: "請求書を作る", body: "インボイスの登録番号がある方も、ない方も。税率ごとの合計と端数処理、源泉徴収税額の表示まで、請求書の形でそのまま出せます。" },
  { icon: Wallet, title: "入金を確かめる", body: "どの請求書が入金済みで、どれが未入金か。支払期日を過ぎたものが、ひと目で分かります。" },
  { icon: FolderLock, title: "領収書を保存する", body: "日付・金額・取引先を入れて保存し、あとから検索できます。保存した内容は書き換えられない設計で、電子帳簿保存法の要件に沿うことを目指します。" },
  { icon: SearchCheck, title: "登録番号を調べる", body: "取引先のインボイス登録番号(T から始まる番号)が登録されているかを確かめます。国税庁が公表している情報を使う予定です。" },
] as const;

const WORRIES = [
  ["インボイス制度", "登録した、していない、どちらでも困らない請求書の作り方が知りたい。"],
  ["電子帳簿保存法", "紙の領収書を、どう保存すればいいのか分からない。"],
  ["源泉徴収", "報酬から引かれる税額を、請求書にどう書けばいいのか迷う。"],
] as const;

function Individual() {
  return (
    <>
      <Hero
        badge="個人事業主・フリーランスの方へ"
        title={<>請求書と領収書を、<br />ひとつの場所で。</>}
        lead="インボイス制度、電子帳簿保存法、源泉徴収。毎年のように変わる決まりごとを、むずかしい経理の言葉なしで済ませるための道具を作っています。"
        actions={<><Link to="/demo/home/dashboard" search={{ view: "individual" }} className={btnPrimary}>デモを見る</Link><a href="#features" className={btnSecondary}>できること</a></>}
        note="開発中です。デモの内容はすべて架空のサンプルで、入力しても保存されません。"
      />

      <Section title="こんなことで、困っていませんか" tinted>
        <div className="grid gap-4 md:grid-cols-3">
          {WORRIES.map(([t, b]) => (
            <div key={t} className="card p-5"><div className="text-sm font-bold">{t}</div><p className="mb-0 mt-1.5 text-[13.5px] leading-7 text-text-muted">{b}</p></div>
          ))}
        </div>
      </Section>

      <Section id="features" title="最初に使えるようにするもの" lead="まずは日々の請求と書類の保管に絞って、ひとつずつ使える形にしていきます。">
        <div className="grid gap-4 md:grid-cols-2">
          {FEATURES.map((f) => (
            <section key={f.title} className="card flex gap-4 p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-primary"><f.icon size={22} aria-hidden /></span>
              <div>
                <div className="flex items-center gap-2"><h3 className="m-0 text-base font-bold">{f.title}</h3><Badge tone="amber">開発中</Badge></div>
                <p className="mb-0 mt-2 text-[13.5px] leading-7 text-text-muted">{f.body}</p>
              </div>
            </section>
          ))}
        </div>
      </Section>

      <Section title="そのあとに" lead="請求書と領収書のデータが溜まってきたら、確定申告の準備に使える数字を出せるようにしたいと考えています。" tinted>
        <p className="m-0 text-xs leading-6 text-text-muted">OpenBiz は申告そのものを代行するものではありません。税務の判断が必要なときは、税理士などの専門家にご相談ください。</p>
      </Section>

      <DemoCta view="individual" title="まずは画面を触ってみてください" lead="使いにくいところや、ほしい機能を教えていただければ、これからの作り方に反映します。" />
    </>
  );
}
