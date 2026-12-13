import { useRef, useState, type DragEvent, type KeyboardEvent } from "react";

/** order に載っている順に並べ替える。載っていないものは元の順で末尾へ。 */
export function applyOrder<T extends { id: string }>(items: readonly T[], order: readonly string[] | undefined): T[] {
  if (!order?.length) return [...items];
  const rank = (id: string) => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  return items.map((it, i) => ({ it, i })).sort((a, b) => rank(a.it.id) - rank(b.it.id) || a.i - b.i).map((x) => x.it);
}

/** from を取り出して、to のあった位置へ入れる。 */
export function moveTo(ids: readonly string[], from: string, to: string): string[] {
  const a = ids.filter((x) => x !== from);
  const at = ids.indexOf(to);
  if (at < 0 || from === to) return [...ids];
  a.splice(at, 0, from);
  return a;
}

/** 一部だけを並べ替えたとき、全体の並びの中で「その一部が占めていた位置」に新しい順で入れ直す。 */
export function reslot(full: readonly string[], subsetNew: readonly string[]): string[] {
  const inSubset = new Set(subsetNew);
  let k = 0;
  return full.map((id) => (inSubset.has(id) ? subsetNew[k++]! : id));
}

/**
 * ドラッグで並べ替える部品用のフック。
 * ids は今の並び、onChange は並べ替え後の並び。scope が違う一覧のあいだではドロップできない。
 * キーボードでは、項目にフォーカスして Alt + ↑/↓(横並びなら Alt + ←/→)でも動かせる。
 */
let dragging: { scope: string; id: string } | null = null;
export function useReorder(scope: string, ids: readonly string[], onChange: (next: string[]) => void) {
  const [over, setOver] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const last = useRef<string[]>([]);
  last.current = [...ids];
  return (id: string) => ({
    draggable: true,
    "data-dragging": drag === id ? "true" : undefined,
    "data-over": over === id && drag !== id ? "true" : undefined,
    onDragStart: (e: DragEvent) => { dragging = { scope, id }; setDrag(id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", id); },
    onDragOver: (e: DragEvent) => { if (dragging?.scope === scope) { e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (over !== id) setOver(id); } },
    onDragLeave: () => setOver((o) => (o === id ? null : o)),
    onDrop: (e: DragEvent) => {
      if (dragging?.scope !== scope) return;
      e.preventDefault();
      if (dragging.id !== id) onChange(moveTo(last.current, dragging.id, id));
      dragging = null; setOver(null); setDrag(null);
    },
    onDragEnd: () => { dragging = null; setOver(null); setDrag(null); },
    onKeyDown: (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const d = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
      if (!d) return;
      const i = last.current.indexOf(id), j = i + d;
      if (i < 0 || j < 0 || j >= last.current.length) return;
      e.preventDefault();
      const next = [...last.current]; next.splice(i, 1); next.splice(j, 0, id);
      onChange(next);
    },
  });
}
