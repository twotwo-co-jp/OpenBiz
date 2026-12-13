import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { btnPrimary, btnSecondary } from "@openbiz/ui";

// 共通の部品は packages/ui にある(運営管理アプリと共有)。ここには、このアプリのルートに依存するものだけを置く。
export * from "@openbiz/ui";

export const LinkBtn = ({ to, primary, children }: { to: [string, string]; primary?: boolean; children: ReactNode }) => (
  <Link to="/demo/$module/$sub" params={{ module: to[0], sub: to[1] }} className={primary ? btnPrimary : btnSecondary}>{children}</Link>
);
