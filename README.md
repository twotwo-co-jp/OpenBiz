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
pnpm dev        # web: :5173 / admin: :5174 / server: :8787
pnpm test
pnpm design:lint
pnpm design:theme   # DESIGN.md から packages/ui/src/theme.generated.css を再生成
```

## 貢献

貢献してくださる方は [CONTRIBUTING.md](CONTRIBUTING.md) を読んでください。コミットには [DCO](DCO.md) の署名(`git commit -s`)が必要です。

## ライセンス

ソースコードは [GNU Affero General Public License v3.0](LICENSE)(AGPL-3.0)で公開します。
ネットワーク越しにサービスとして提供する場合も、改変したソースコードを利用者へ公開する必要があります。

次のものはコードとは別扱いで、AGPL の対象に含みません。
- 名称「OpenBiz」、ロゴ、マスコット「ビズくん」(`brand/` 配下の素材)。無断で再配布・改変して別のサービスの名称やキャラクターとして使うことはできません。
