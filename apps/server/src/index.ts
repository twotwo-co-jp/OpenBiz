import { serve } from "@hono/node-server";
import { createApp } from "./app";
import { createDb } from "./db";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL を設定してください(例: postgres://openbiz:openbiz@localhost:5432/openbiz。.env.example を参照)");
const { db } = createDb(url);
const port = Number(process.env.PORT ?? 8787);
serve({ fetch: createApp(db).fetch, port }, () => console.log(`api: http://localhost:${port}`));
