import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Mascot, type Mood } from "./Mascot";
import { Badge, btnPrimary } from "./ui";

/** 紹介ページ共通の部品。 */
export function Hero({ badge, title, lead, actions, note, mood }: { badge: string; title: ReactNode; lead: string; actions: ReactNode; note?: string; mood?: Mood }) {
  return (
    <section className="border-b border-border bg-gradient-to-br from-surface-muted via-bg to-bg">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,1fr)_300px] md:py-20">
        <div>
          <Badge tone="amber">{badge}</Badge>
          <h1 className="m-0 mt-4 text-[32px] font-bold leading-[1.4] md:text-[42px]">{title}</h1>
          <p className="mb-0 mt-5 text-base leading-8 text-text-muted">{lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
          {note && <p className="mb-0 mt-3 text-xs text-text-muted">{note}</p>}
        </div>
        <div className="mx-auto max-md:order-first"><Mascot size={240} mood={mood} /></div>
      </div>
    </section>
  );
}

export function Section({ id, title, lead, tinted, children }: { id?: string; title: string; lead?: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 ${tinted ? "border-y border-border bg-surface-muted" : ""}`}>
      <div className="mx-auto w-full max-w-[1120px] px-5 py-14">
        <h2 className="m-0 text-2xl font-bold">{title}</h2>
        {lead && <p className="mb-0 mt-2 text-sm leading-7 text-text-muted">{lead}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}

export function DemoCta({ title, lead, view = "full" }: { title: string; lead: string; view?: "full" | "individual" }) {
  return (
    <section className="border-t border-border bg-surface-muted">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-6 px-5 py-12">
        <Mascot size={72} mood="happy" />
        <div><h2 className="m-0 text-xl font-bold">{title}</h2><p className="mb-0 mt-1 text-sm text-text-muted">{lead}</p></div>
        <Link to="/demo/home/dashboard" search={{ view }} className={`${btnPrimary} ml-auto`}>デモを見る</Link>
      </div>
    </section>
  );
}
