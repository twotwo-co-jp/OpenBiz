import type { ReactNode } from "react";

export function Page({ title, desc, actions, children }: { title: string; desc?: string; actions?: ReactNode; children?: ReactNode }) {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3.5">
        <div><h1 className="m-0 text-xl font-bold leading-snug">{title}</h1>{desc && <p className="m-0 mt-0.5 text-[13px] text-text-muted">{desc}</p>}</div>
        {actions && <div className="ml-auto flex flex-wrap gap-2">{actions}</div>}
      </div>
      {children}
    </>
  );
}
