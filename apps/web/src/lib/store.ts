import { useSyncExternalStore } from "react";

/** 依存なしの最小ストア。API 接続後は TanStack Query に置き換える想定(プロトタイプ状態用)。 */
export function createStore<T extends object>(init: T) {
  let s = init;
  const subs = new Set<() => void>();
  return {
    get: () => s,
    set(p: Partial<T> | ((s: T) => Partial<T>)) {
      s = { ...s, ...(typeof p === "function" ? p(s) : p) };
      subs.forEach((f) => f());
    },
    use: () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => s),
  };
}
