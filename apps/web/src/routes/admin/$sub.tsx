import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../../components/Page";
import { Badge, btnSecondary } from "../../components/ui";
import { Link } from "@tanstack/react-router";
import { ADMIN_ITEMS } from "../../admin/nav";

/** 画面がまだ無い運営管理のページ(開発中の占位)。 */
export const Route = createFileRoute("/admin/$sub")({ component: AdminPlaceholder });

function AdminPlaceholder() {
  const { sub } = Route.useParams();
  const item = ADMIN_ITEMS.find((i) => i.id === sub);
  if (!item) return <Page title="ページが見つかりません" desc="メニューから画面を選んでください。" />;
  return (
    <Page title={item.label} desc="運営管理">
      <section className="card px-6 py-11 text-center">
        <div className="mb-2 flex items-center justify-center gap-2.5"><b className="text-base">{item.label}は、これから作ります</b><Badge tone="amber">開発中</Badge></div>
        <p className="mx-auto mb-5 max-w-[560px] leading-7 text-text-muted">{item.desc}</p>
        <Link to="/admin/dashboard" className={btnSecondary}>ダッシュボードに戻る</Link>
      </section>
    </Page>
  );
}
