import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export type Tone = "green" | "amber" | "red" | "blue" | "gray" | "violet";
const tones: Record<Tone, string> = {
  green: "bg-success-soft text-success-text", amber: "bg-warning-soft text-warning-text", red: "bg-error-soft text-error-text",
  blue: "bg-info-soft text-info-text", violet: "bg-violet-soft text-violet-text", gray: "bg-surface-muted text-text-muted border border-border",
};
export const Badge = ({ tone = "gray", children }: { tone?: Tone; children: ReactNode }) => (
  <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-bold leading-[19px] ${tones[tone]}`}>{children}</span>
);

const btn = "inline-flex h-[var(--field-h)] items-center justify-center gap-1.5 rounded-full px-5 text-[13.5px] font-bold transition-colors duration-[120ms]";
export const btnPrimary = `${btn} bg-primary text-on-primary hover:bg-primary-hover`;
export const btnSecondary = `${btn} border border-input-border bg-surface text-text hover:bg-surface-muted`;
export const LinkBtn = ({ to, primary, children }: { to: [string, string]; primary?: boolean; children: ReactNode }) => (
  <Link to="/demo/$module/$sub" params={{ module: to[0], sub: to[1] }} className={primary ? btnPrimary : btnSecondary}>{children}</Link>
);

export const Card = ({ title, sub, right, children, className = "" }: { title?: string; sub?: string; right?: ReactNode; children: ReactNode; className?: string }) => (
  <section className={`card ${className}`}>
    {title && (
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
        <div><h3 className="m-0 text-sm font-bold">{title}</h3>{sub && <div className="text-xs text-text-muted">{sub}</div>}</div>
        {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
      </div>
    )}
    {children}
  </section>
);

export type Col = string | [string, { num?: boolean; hide?: boolean }];
const colOf = (c: Col): [string, { num?: boolean; hide?: boolean }] => (typeof c === "string" ? [c, {}] : c);
const cls = (o: { num?: boolean; hide?: boolean }) => `${o.num ? "num" : ""} ${o.hide ? "max-md:hidden" : ""}`;
export const hide = "max-md:hidden";

export function Tbl({ cols, children, foot }: { cols: Col[]; children: ReactNode; foot?: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="tbl">
        <thead><tr>{cols.map((c) => { const [l, o] = colOf(c); return <th key={l} className={cls(o)}>{l}</th>; })}</tr></thead>
        <tbody>{children}</tbody>
        {foot && <tfoot><tr>{foot}</tr></tfoot>}
      </table>
    </div>
  );
}
export const Sub = ({ children }: { children: ReactNode }) => <div className="text-xs text-text-muted">{children}</div>;

export const TextHint = ({ children }: { children: ReactNode }) => (
  <details open className="mb-3.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-[13px] leading-7 text-text-muted">
    <summary className="min-h-6 cursor-pointer font-semibold text-text">ヒント</summary>
    <div>{children}</div>
  </details>
);
export const Notice = ({ tone = "info", children }: { tone?: "info" | "warn"; children: ReactNode }) => (
  <div className={`mb-3.5 flex gap-2.5 rounded-2xl px-4 py-3.5 text-[13px] leading-7 ${tone === "warn" ? "bg-warning-soft" : "bg-info-soft"}`}>{children}</div>
);
export const Kpi = ({ label, value, note, icon: Icon, color }: { label: string; value: string; note: ReactNode; icon: React.ComponentType<{ size?: number }>; color: string }) => (
  <Card className="p-5">
    <div className="mb-2 flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl text-on-module" style={{ background: `var(--color-${color})` }}><Icon size={17} /></span>
      <span className="text-[12.5px] font-semibold text-text-muted">{label}</span>
    </div>
    <div className="text-2xl font-bold tabular-nums">{value}</div>
    <div className="text-xs">{note}</div>
  </Card>
);
export const inputCls = "h-[var(--field-h)] w-full rounded-md border border-input-border bg-surface px-3.5 text-sm text-text disabled:bg-surface-muted disabled:text-text-faint";
export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="mb-3 block text-xs font-semibold text-text-muted"><span className="mb-1 block">{label}</span>{children}</label>
);
export function Seg<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-0.5 rounded-full border border-border bg-surface-muted p-[3px]">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={`min-h-7 whitespace-nowrap rounded-full px-3 text-xs ${v === value ? "bg-surface font-bold text-text shadow-[var(--shadow)]" : "font-medium text-text-muted"}`}>{text}</button>
      ))}
    </div>
  );
}
export const Btn = ({ primary, small, danger, className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean; small?: boolean; danger?: boolean }) => (
  <button type="button" {...p} className={`${primary ? btnPrimary : btnSecondary} ${small ? "!h-8 !px-4 !text-[12.5px]" : ""} ${danger ? "!text-error-text" : ""} disabled:cursor-not-allowed disabled:opacity-45 ${className}`} />
);
export const Empty = ({ title, children, action, icon }: { title: string; children?: ReactNode; action?: ReactNode; icon?: ReactNode }) => (
  <div className="px-5 py-9 text-center leading-7 text-text-muted">{icon && <div className="mb-1 flex justify-center">{icon}</div>}<b className="mb-0.5 block text-text">{title}</b>{children}{action && <div className="mt-3">{action}</div>}</div>
);
