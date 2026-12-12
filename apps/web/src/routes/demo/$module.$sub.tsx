import { createFileRoute } from "@tanstack/react-router";
import { findModule } from "../../modules";
import { Mascot } from "../../components/Mascot";
import { Page } from "../../components/Page";
import { Badge, LinkBtn } from "../../components/ui";

/** 画面ファイルがまだ無い `/モジュール/サブ` の受け皿（開発中の占位ページ）。実装済みの画面は同名の静的ルートが優先される。 */
export const Route = createFileRoute("/demo/$module/$sub")({ component: Placeholder });

function Placeholder() {
  const { module: mid, sub } = Route.useParams();
  const mod = findModule(mid);
  const item = mod?.groups.flatMap((g) => g.items).find((i) => i.id === sub);
  if (!mod || !item) return <Page title="ページが見つかりません" desc="メニューから画面を選んでください。" />;
  return (
    <Page title={item.label} desc={`${mod.label} モジュール`}>
      <section className="card px-6 py-11 text-center">
        <div className="mb-3 flex justify-center"><Mascot size={96} /></div>
        <div className="mb-2 flex items-center justify-center gap-2.5"><b className="text-base">{item.label}は、もうすぐ使えるようになります</b><Badge tone="amber">開発中</Badge></div>
        <p className="mx-auto mb-5 max-w-[560px] leading-7 text-text-muted">{item.desc}<br />いまは画面の骨格だけをお見せしています。楽しみにお待ちください。</p>
        <LinkBtn to={["home", "dashboard"]}>ホームに戻る</LinkBtn>
      </section>
    </Page>
  );
}
