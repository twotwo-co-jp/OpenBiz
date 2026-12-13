import { createFileRoute, Link } from "@tanstack/react-router";
import { Mascot } from "../../components/Mascot";
import { Notice, btnPrimary } from "../../components/ui";

export const Route = createFileRoute("/_public/login")({ component: Login });

const input = "h-[var(--field-h)] w-full rounded-full border border-input-border bg-surface px-4 text-sm disabled:cursor-not-allowed disabled:bg-surface-muted";

function Login() {
  return (
    <div className="mx-auto grid w-full max-w-[440px] gap-5 px-5 py-14">
      <div className="text-center">
        <div className="flex justify-center"><Mascot size={104} mood="think" /></div>
        <h1 className="m-0 mt-2 text-xl font-bold">OpenBiz にログイン</h1>
      </div>
      <Notice tone="info">ログイン機能は準備中です。いまは、架空のサンプルデータでお試しいただけるデモをご用意しています。</Notice>
      <form className="card grid gap-4 p-6" onSubmit={(e) => e.preventDefault()}>
        <label className="grid gap-1.5 text-[13px] font-semibold">メールアドレス
          <input className={input} type="email" disabled placeholder="you@example.com" />
        </label>
        <label className="grid gap-1.5 text-[13px] font-semibold">パスワード
          <input className={input} type="password" disabled />
        </label>
        <button type="submit" disabled className="inline-flex h-[var(--field-h)] cursor-not-allowed items-center justify-center rounded-full bg-surface-muted px-5 text-[13.5px] font-bold text-text-faint">ログイン(準備中)</button>
      </form>
      <Link to="/demo/home/dashboard" search={{ view: "full" }} className={btnPrimary}>デモを見る</Link>
    </div>
  );
}
