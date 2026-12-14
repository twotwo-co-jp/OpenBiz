# OpenBiz

日本向けオープンソース ERP(会計・請求・給与・人事など)。UI は [DESIGN.md](DESIGN.md) を参照。

## 構成

- `apps/web` — お客様向けの React SPA (Vite)。紹介ページ・デモ
- `apps/admin` — 運営者(プラットフォーム管理者)用の React SPA。web とは別アプリ・別デプロイ(試作)
- `apps/server` — Hono API
- `packages/ui` — web と admin で共有する UI 部品・テーマ CSS
- `packages/accounting` — 仕訳・貸借検証などの純粋ロジック(DB 非依存)

## 開発

```sh
pnpm install
cp .env.example .env          # 開発用の接続先(DATABASE_URL)
docker compose up -d --wait   # 開発用の PostgreSQL
pnpm --filter @openbiz/server db:migrate   # テーブルとトリガーを作る
pnpm --filter @openbiz/server db:seed      # 開発用の事業所を作り、その ID を表示する
pnpm dev        # web: :5173 / admin: :5174 / server: :8787
pnpm test       # サーバーのテストは、メモリ上の Postgres(PGlite)を使うので、Docker は要らない
pnpm design:lint
pnpm design:theme   # DESIGN.md から packages/ui/src/theme.generated.css を再生成
```

API はまだ認証が無く、事業所を `x-tenant-id` ヘッダーで指定する暫定の仕組みです(公開しないでください)。

```sh
curl -H "x-tenant-id: <seed で表示された ID>" http://localhost:8787/api/invoices
```

テーブルを変えるときは、`apps/server/src/db/schema.ts` を直して `pnpm --filter @openbiz/server db:generate` を実行します。

## 貢献

貢献してくださる方は [CONTRIBUTING.md](CONTRIBUTING.md) を読んでください。コミットには [DCO](DCO.md) の署名(`git commit -s`)が必要です。

## ライセンス

ソースコードは [GNU Affero General Public License v3.0](LICENSE)(AGPL-3.0)で公開します。
ネットワーク越しにサービスとして提供する場合も、改変したソースコードを利用者へ公開する必要があります。

次のものはコードとは別扱いで、AGPL の対象に含みません。
- 名称「OpenBiz」、ロゴ、マスコット「ビズくん」(`brand/` 配下の素材)。無断で再配布・改変して別のサービスの名称やキャラクターとして使うことはできません。
