import { useEffect } from "react";
import { Check } from "lucide-react";
import { createStore } from "./store";

const t = createStore({ msg: "", id: 0 });
export const toast = (msg: string) => t.set((s) => ({ msg, id: s.id + 1 }));

export function Toaster() {
  const { msg, id } = t.use();
  useEffect(() => {
    if (!id) return;
    const h = setTimeout(() => t.set({ msg: "" }), 2600);
    return () => clearTimeout(h);
  }, [id]);
  return (
    <div role="status" className={`pointer-events-none fixed bottom-[22px] left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full bg-text px-5 py-3 text-[13.5px] font-semibold text-background shadow-[0_10px_28px_rgba(60,45,20,.28)] transition-all duration-[180ms] ${msg ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
      {msg && <><Check size={16} strokeWidth={3} className="text-success" />{msg}</>}
    </div>
  );
}
