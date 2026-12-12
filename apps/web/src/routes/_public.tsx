import { useEffect } from "react";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { applyPrefs, usePrefs } from "../lib/prefs";
import { btnPrimary, btnSecondary } from "../components/ui";

/** ログイン前の画面(紹介ページ・ログイン)。サイドバーの無い、シンプルな外枠。 */
export const Route = createFileRoute("/_public")({ component: PublicLayout });

function PublicLayout() {
  const prefs = usePrefs();
  useEffect(() => applyPrefs(prefs, false), [prefs]);
  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center gap-6 px-5">
          <Link to="/" className="flex items-center gap-2.5 text-base font-bold">
            <img src="/logo-mark.svg" alt="" className="size-9" />
            <span>Open<span className="text-primary">Biz</span></span>
          </Link>
          <nav aria-label="ページ内リンク" className="ml-4 flex gap-5 text-[13.5px] font-semibold text-text-muted max-md:hidden">
            <a href="/#features" className="hover:text-text">特長</a>
            <a href="/#modules" className="hover:text-text">機能</a>
            <a href="/#status" className="hover:text-text">開発状況</a>
          </nav>
          <div className="ml-auto flex gap-2">
            <Link to="/login" className={`${btnSecondary} max-sm:hidden`}>ログイン</Link>
            <Link to="/demo/home/dashboard" className={btnPrimary}>デモを見る</Link>
          </div>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-border bg-surface-muted">
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-6 text-xs text-text-muted">
          <span className="font-bold text-text">OpenBiz</span>
          <span>日本の小さな会社のための、オープンソースの業務システム</span>
          <a href="https://github.com/twotwo-co-jp/OpenBiz" target="_blank" rel="noreferrer" className="font-semibold hover:text-text">GitHub</a>
          <span>ライセンス: AGPL-3.0</span>
          <span className="ml-auto">開発中のプロトタイプです。表示しているデータはすべて架空のサンプルです。</span>
        </div>
      </footer>
    </div>
  );
}
