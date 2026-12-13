import { createStore } from "../lib/store";
import { AUDIT, NOTICES, TENANTS, type AuditEntry, type Notice, type Tenant } from "./data";

/** 運営画面のメモリ状態(プロトタイプ)。実際には API と監査ログ用のテーブルに置き換える。 */
export const admin = createStore({
  tenants: TENANTS as Tenant[],
  audit: AUDIT as AuditEntry[],
  notices: NOTICES as Notice[],
});

const stamp = () => "2026/12/14 " + new Date().toTimeString().slice(0, 5);
/** 運営者の操作は、画面上のどの変更も監査ログに残す。 */
export const logAudit = (action: string, target: string) =>
  admin.set((s) => ({ audit: [{ at: stamp(), actor: "運営者 佐藤", action, target, ip: "203.0.113.24" }, ...s.audit] }));
