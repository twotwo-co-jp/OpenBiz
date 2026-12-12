# OpenBiz

日本向けオープンソース ERP(会計・請求・給与・人事など)。UI は [DESIGN.md](DESIGN.md) を参照。

## 構成

- `apps/web` — React SPA (Vite)
- `apps/server` — Hono API
- `packages/accounting` — 仕訳・貸借検証などの純粋ロジック(DB 非依存)

## 開発

```sh
pnpm install
pnpm dev        # web: :5173 / server: :8787
pnpm test
pnpm design:lint
pnpm design:theme   # DESIGN.md から apps/web/src/theme.generated.css を再生成
```
