import { useState } from "react";
import { toast } from "../lib/toast";
import { Badge, Btn, Card, Field, Sub, inputCls } from "../components/ui";
import { Page } from "../components/Page";
import { admin, logAudit } from "./state";
import type { Notice } from "./data";

export function Notices() {
  const { notices } = admin.use();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, setTarget] = useState<Notice["target"]>("全員");
  const [level, setLevel] = useState<Notice["level"]>("info");
  const ok = title.trim() && body.trim();

  const send = () => {
    if (!ok) return;
    const n: Notice = { id: Math.max(...notices.map((x) => x.id)) + 1, at: "2026/12/14", title: title.trim(), body: body.trim(), target, level };
    admin.set({ notices: [n, ...notices] });
    logAudit("お知らせを配信", n.title);
    toast("お知らせを配信しました(試作では、お客様の画面には表示されません)");
    setTitle(""); setBody("");
  };

  return (
    <Page title="お知らせ配信" desc="お客様の画面の「お知らせ」に表示されます">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-4 max-xl:grid-cols-1">
        <Card title="新しいお知らせ">
          <div className="p-5">
            <Field label="タイトル"><input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={60} /></Field>
            <Field label="本文"><textarea className={`${inputCls} !h-28 py-2.5 leading-6`} value={body} onChange={(e) => setBody(e.target.value)} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="配信先"><select className={inputCls} value={target} onChange={(e) => setTarget(e.target.value as Notice["target"])}><option>全員</option><option>個人事業主</option><option>法人</option></select></Field>
              <Field label="重要度"><select className={inputCls} value={level} onChange={(e) => setLevel(e.target.value as Notice["level"])}><option value="info">通常</option><option value="important">重要</option></select></Field>
            </div>
            <Btn primary disabled={!ok} onClick={send}>配信する</Btn>
            {!ok && <span className="ml-3 text-xs text-text-muted">タイトルと本文を入力してください</span>}
          </div>
        </Card>
        <Card title="配信した履歴">
          <ul className="m-0 list-none p-0">
            {notices.map((n) => (
              <li key={n.id} className="border-b border-border px-5 py-3.5 last:border-0">
                <div className="flex items-center gap-2"><b className="text-[13.5px]">{n.title}</b>{n.level === "important" && <Badge tone="red">重要</Badge>}<span className="ml-auto"><Badge>{n.target}</Badge></span></div>
                <p className="m-0 mt-1 text-[13px] leading-6 text-text-muted">{n.body}</p>
                <Sub>{n.at}</Sub>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
