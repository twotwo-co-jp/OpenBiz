---
name: OpenBiz
colors:
  primary: "#00705f"
  primary-hover: "#005f51"
  on-primary: "#ffffff"
  brand: "#00a08c"
  brand-soft: "#d9f4ee"
  background: "#fff9f0"
  surface: "#ffffff"
  surface-muted: "#fdf1de"
  sidebar: "#fffdf7"
  text: "#2b2620"
  text-muted: "#6f6050"
  text-faint: "#796952"
  border: "#f0dfc8"
  border-strong: "#e2c9a4"
  input-border: "#a38a62"
  focus-ring: "#00705f"
  success: "#1d9e57"
  success-text: "#167a43"
  success-soft: "#dcf5e5"
  warning: "#b25f06"
  warning-text: "#9c5305"
  warning-soft: "#fdeeda"
  error: "#d6453d"
  error-text: "#c0352e"
  error-strong: "#c0352e"
  on-error: "#ffffff"
  error-soft: "#fde7e3"
  info: "#2f7fd0"
  info-text: "#2468b0"
  info-soft: "#e3effb"
  violet: "#7c5cd6"
  violet-text: "#6a49c4"
  violet-soft: "#ece5fc"
  on-module: "#ffffff"
  module-home: "#228175"
  module-accounting: "#4377af"
  module-invoicing: "#aa6231"
  module-purchasing: "#617e35"
  module-expenses: "#b75574"
  module-documents: "#916e30"
  module-payroll: "#8164bb"
  module-yearend: "#bc5266"
  module-hr: "#3b7f7f"
  module-attendance: "#4a76af"
  module-inventory: "#996c39"
  module-filing: "#5e7a4a"
  module-settings: "#7d7368"
  mascot-body: "#a8743f"
  mascot-dark: "#7a4f26"
  mascot-orange: "#d9822b"
  dark:
    primary: "#1fc2a9"
    primary-hover: "#35d3ba"
    on-primary: "#0b1f1b"
    brand: "#1fc2a9"
    brand-soft: "#123b34"
    background: "#181410"
    surface: "#241f1a"
    surface-muted: "#2e2720"
    sidebar: "#1e1914"
    text: "#f6efe4"
    text-muted: "#c2b19c"
    text-faint: "#a39078"
    border: "#3e352a"
    border-strong: "#57493a"
    input-border: "#8a7a66"
    focus-ring: "#6fe3cf"
    success: "#5fd68f"
    success-text: "#5fd68f"
    success-soft: "#173a24"
    warning: "#f5b25e"
    warning-text: "#f5b25e"
    warning-soft: "#3d2a10"
    error: "#ff9a8f"
    error-text: "#ff9a8f"
    error-strong: "#c0352e"
    on-error: "#ffffff"
    error-soft: "#3d1f1a"
    info: "#7db7f0"
    info-text: "#7db7f0"
    info-soft: "#14304f"
    violet: "#c3a9f5"
    violet-text: "#c3a9f5"
    violet-soft: "#2e2450"
    on-module: "#14110d"
    module-home: "#2a9d8f"
    module-accounting: "#5b8cc0"
    module-invoicing: "#d08a5a"
    module-purchasing: "#7a9e43"
    module-expenses: "#c2708a"
    module-documents: "#b58a3c"
    module-payroll: "#967dc6"
    module-yearend: "#c76d7e"
    module-hr: "#4a9e9e"
    module-attendance: "#6a8fc0"
    module-inventory: "#b37e42"
    module-filing: "#709258"
    module-settings: "#91877a"
typography:
  display:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.35
  heading:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.4
  subheading:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  rail-label:
    fontFamily: "Inter, 'Noto Sans JP', -apple-system, 'Hiragino Kaku Gothic ProN', sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.2
  amount:
    fontFamily: "Inter, 'Noto Sans JP', sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  icon-rail: "64px"
  subnav: "220px"
  content-max: "1280px"
  grid: "4px"
  density:
    standard:
      table-row-height: "44px"
      input-height: "40px"
      button-height: "40px"
      cell-padding: "12px 16px"
    compact:
      table-row-height: "36px"
      input-height: "32px"
      button-height: "32px"
      cell-padding: "6px 12px"
      min-click-target: "32px"
motion:
  fast:
    duration: "120ms"
    timingFunction: "ease-out"
  standard:
    duration: "180ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  enter:
    duration: "220ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  button-secondary-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
  button-danger:
    backgroundColor: "{colors.error-strong}"
    textColor: "{colors.on-error}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "{spacing.density.standard.input-height}"
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error-text}"
  input-disabled:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-faint}"
  table-header:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-muted}"
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    height: "{spacing.density.standard.table-row-height}"
  table-row-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
  table-row-selected:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.text}"
  sidebar:
    backgroundColor: "{colors.sidebar}"
    textColor: "{colors.text}"
  rail-item:
    backgroundColor: "{colors.sidebar}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-home:
    backgroundColor: "{colors.module-home}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-accounting:
    backgroundColor: "{colors.module-accounting}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-invoicing:
    backgroundColor: "{colors.module-invoicing}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-purchasing:
    backgroundColor: "{colors.module-purchasing}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-expenses:
    backgroundColor: "{colors.module-expenses}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-documents:
    backgroundColor: "{colors.module-documents}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-payroll:
    backgroundColor: "{colors.module-payroll}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-yearend:
    backgroundColor: "{colors.module-yearend}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-hr:
    backgroundColor: "{colors.module-hr}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-attendance:
    backgroundColor: "{colors.module-attendance}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-inventory:
    backgroundColor: "{colors.module-inventory}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-filing:
    backgroundColor: "{colors.module-filing}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-settings:
    backgroundColor: "{colors.module-settings}"
    textColor: "{colors.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  text-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-small}"
  text-helper:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-faint}"
    typography: "{typography.caption}"
  badge-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-error:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.error-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-violet:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-neutral:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  icon-success:
    backgroundColor: "{colors.success}"
  icon-warning:
    backgroundColor: "{colors.warning}"
  icon-error:
    backgroundColor: "{colors.error}"
  icon-info:
    backgroundColor: "{colors.info}"
  icon-violet:
    backgroundColor: "{colors.violet}"
  progress-fill:
    backgroundColor: "{colors.brand}"
    rounded: "{rounded.full}"
  mascot-body:
    backgroundColor: "{colors.mascot-body}"
  mascot-dark:
    backgroundColor: "{colors.mascot-dark}"
  mascot-orange:
    backgroundColor: "{colors.mascot-orange}"
  line-divider:
    backgroundColor: "{colors.border}"
  line-divider-strong:
    backgroundColor: "{colors.border-strong}"
  line-control:
    backgroundColor: "{colors.input-border}"
  focus-indicator:
    backgroundColor: "{colors.focus-ring}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  button-primary-hover-dark:
    backgroundColor: "{colors.dark.primary-hover}"
    textColor: "{colors.dark.on-primary}"
  button-secondary-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  button-secondary-hover-dark:
    backgroundColor: "{colors.dark.surface-muted}"
    textColor: "{colors.dark.text}"
  button-danger-dark:
    backgroundColor: "{colors.dark.error-strong}"
    textColor: "{colors.dark.on-error}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "{spacing.density.standard.button-height}"
  card-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "{spacing.density.standard.input-height}"
  input-error-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.error-text}"
  input-disabled-dark:
    backgroundColor: "{colors.dark.surface-muted}"
    textColor: "{colors.dark.text-faint}"
  table-header-dark:
    backgroundColor: "{colors.dark.surface-muted}"
    textColor: "{colors.dark.text-muted}"
  table-row-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    height: "{spacing.density.standard.table-row-height}"
  table-row-hover-dark:
    backgroundColor: "{colors.dark.surface-muted}"
    textColor: "{colors.dark.text}"
  table-row-selected-dark:
    backgroundColor: "{colors.dark.brand-soft}"
    textColor: "{colors.dark.text}"
  sidebar-dark:
    backgroundColor: "{colors.dark.sidebar}"
    textColor: "{colors.dark.text}"
  rail-item-dark:
    backgroundColor: "{colors.dark.sidebar}"
    textColor: "{colors.dark.text-muted}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-home-dark:
    backgroundColor: "{colors.dark.module-home}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-accounting-dark:
    backgroundColor: "{colors.dark.module-accounting}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-invoicing-dark:
    backgroundColor: "{colors.dark.module-invoicing}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-purchasing-dark:
    backgroundColor: "{colors.dark.module-purchasing}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-expenses-dark:
    backgroundColor: "{colors.dark.module-expenses}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-documents-dark:
    backgroundColor: "{colors.dark.module-documents}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-payroll-dark:
    backgroundColor: "{colors.dark.module-payroll}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-yearend-dark:
    backgroundColor: "{colors.dark.module-yearend}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-hr-dark:
    backgroundColor: "{colors.dark.module-hr}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-attendance-dark:
    backgroundColor: "{colors.dark.module-attendance}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-inventory-dark:
    backgroundColor: "{colors.dark.module-inventory}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-filing-dark:
    backgroundColor: "{colors.dark.module-filing}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  rail-item-selected-settings-dark:
    backgroundColor: "{colors.dark.module-settings}"
    textColor: "{colors.dark.on-module}"
    rounded: "{rounded.full}"
    typography: "{typography.rail-label}"
  text-secondary-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text-muted}"
    typography: "{typography.body-small}"
  text-helper-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text-faint}"
    typography: "{typography.caption}"
  badge-success-dark:
    backgroundColor: "{colors.dark.success-soft}"
    textColor: "{colors.dark.success-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-warning-dark:
    backgroundColor: "{colors.dark.warning-soft}"
    textColor: "{colors.dark.warning-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-error-dark:
    backgroundColor: "{colors.dark.error-soft}"
    textColor: "{colors.dark.error-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-info-dark:
    backgroundColor: "{colors.dark.info-soft}"
    textColor: "{colors.dark.info-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-violet-dark:
    backgroundColor: "{colors.dark.violet-soft}"
    textColor: "{colors.dark.violet-text}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-neutral-dark:
    backgroundColor: "{colors.dark.surface-muted}"
    textColor: "{colors.dark.text-muted}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  icon-success-dark:
    backgroundColor: "{colors.dark.success}"
  icon-warning-dark:
    backgroundColor: "{colors.dark.warning}"
  icon-error-dark:
    backgroundColor: "{colors.dark.error}"
  icon-info-dark:
    backgroundColor: "{colors.dark.info}"
  icon-violet-dark:
    backgroundColor: "{colors.dark.violet}"
  progress-fill-dark:
    backgroundColor: "{colors.dark.brand}"
    rounded: "{rounded.full}"
  line-divider-dark:
    backgroundColor: "{colors.dark.border}"
  line-divider-strong-dark:
    backgroundColor: "{colors.dark.border-strong}"
  line-control-dark:
    backgroundColor: "{colors.dark.input-border}"
  focus-indicator-dark:
    backgroundColor: "{colors.dark.focus-ring}"
---

## Overview

OpenBiz は、日本の小規模法人・個人事業主向けのオープンソース ERP である。会計・請求・給与・人事など 11 の業務モジュール（ホームと設定を加えて画面上のナビゲーションは 13 項目）を、freee のような親しみやすさと、弥生のような業務の正確さの両立で届ける。

デザインの合言葉は「会計がはじめてでも怖くない、慣れたら速い」。暖かい色、丸い形、話しかけるような文案で心理的なハードルを下げつつ、表・金額・仕訳のような業務の核は密度と正確さを落とさない。幼稚にはしない。対象は仕事をする大人である。

マスコット「ビズくん」（丸メガネとネクタイで帳簿を抱えた、茶色のフクロウ）が案内役を務める。フクロウは「不苦労（ふくろう）」に通じる縁起物で、経理の苦労を減らす相棒という意味を込めている。ビズくんは先生ではなく、隣で手伝ってくれる同僚である。ただし登場は「迷いやすい場所」と「節目」に限り、毎日手を動かす入力・照合の画面では静かにしている。

ロゴは、ビズくんの顔を小さくしても分かる記号にする。角丸タイルの上に、丸い頭の白い剪影を置き、頭と一体になった短い二本の耳羽、丸メガネ（太い枠の中に白目と瞳）、小さなくちばしを描く。二つのレンズは「OO」にも見え、ミスを見逃さない目を表す。耳羽は必ず頭の輪郭から生やし、耳だけを宙に浮かせたり、眉や縁取りの線で表したりしない（猫・コウモリ・怒り顔に見えるため）。ライト版は primary（#00705f）のタイルに白い頭と藍緑のメガネ枠、くちばしは #ffb86b。ダーク版は明るい藍緑（#1fc2a9）のタイルに濃色（#0b1f1b）の頭、明るい藍緑のメガネ枠とクリーム色の白目、くちばしは #d9822b。ロゴはマスコットと違い、入力・照合画面を含むどの画面でも使ってよい。配布用の SVG は `brand/` に置く（`logo-mark.svg`、`favicon.svg`、横組みのライト用・ダーク用、単色版）。単色版は頭の剪影からメガネ枠を溝として抜き、瞳とくちばしも抜く。24px 以下の用途では `favicon.svg`（枠を太く、瞳を小さくした版）を使う。旧ロゴ（O の輪＋帳簿線＋葉）は廃止した。

### 二つのレイヤー

このシステムは同じトークンの上に二つのレイヤーを持つ。

- **親しみレイヤー**：ホーム、はじめてガイド、空状態、設定、初回セットアップ。暖かく、余白が広く、ビズくんが出る。
- **作業台レイヤー**：仕訳入力・総勘定元帳・仕訳帳・一覧表・給与計算・年末調整など、毎日長時間使う画面。落ち着いて、平らで、密度が高く、予測しやすい。装飾は最小限にし、ビズくんは出ない。

**両者が食い違う場合は、作業台レイヤーの規則が勝つ。** 作業台の規則は「Workbench」節にまとめる。色・文字・形・モジュール色といったトークンは両レイヤーで共通で、変わるのは密度・装飾・マスコットの有無だけである。

## Colors

基調は暖白（#fff9f0）の背景に藍緑のブランドカラー。ただし役割を次のように分ける。

- **primary（#00705f）**：主ボタンの塗り、リンク、選択、フォーカスリング。白文字を載せても 6:1 あるので、文字を伴う塗りはすべてこの色。
- **brand（#00a08c）**：グラフ・進捗バー・ロゴなど**文字を載せない装飾**専用。白文字を載せない（約 3.3:1 で AA 未達）。
- **mascot-body（#a8743f）・mascot-dark（#7a4f26）・mascot-orange（#d9822b）**：ビズくんの羽・翼・くちばしと足の**専用色**。それ以外の UI（ボタン・バッジ・グラフ・状態色）には流用しない。ビズくんのメガネ・ネクタイ・帳簿は primary、胸と白目は surface-muted、瞳は text を使い、新しい色は増やさない。イラストは固定色の画像なのでダークモードでも反転せず、同じ値を使う（暗い背景でも羽の茶色は沈まない）。
- 真っ白・真っ黒の強いコントラストは避け、文字は温かみのある濃茶（#2b2620）にする。

**色の意味を重ねない。** 次の三種を同じ色に兼任させない。

| 役割 | 使う色 | 使ってはいけない用途 |
|---|---|---|
| ブランド・主操作・選択 | primary / brand | 状態の表現 |
| 状態（成功・注意・危険・情報） | success / warning / error / info / violet | 装飾、グラフの系列色、KPI のアクセント |
| モジュールの現在地 | module-* | 本文、大きな背景面、状態 |

例：橙（warning）を「経費」の KPI やグラフの系列色にしない。KPI カードの背景は中性（surface）に保ち、色はアイコンチップだけに使う。

**文字として使う色は必ず `-text` 系を使う。** `success`・`warning`・`error`・`info` はアイコン・塗り・枠線用で、文字にすると 4.5:1 を割る（例：success #1d9e57 は白地で約 3.5:1）。文字は `success-text`・`warning-text`・`error-text`・`info-text`・`violet-text`、補助文字は `text-muted`（5.8:1）。`text-faint`（#796952、5.1:1）は注釈やパンくずまで。装飾専用の淡い文字色は作らない。

### モジュール色

13 のナビゲーション項目には専用色がある。アイコンレールの選択状態（白抜きアイコン＋白ラベルの実心カプセル）、サブメニューの選択状態（15% の淡い背景）、アイコンチップに使い、「今どのモジュールにいるか」を色でも伝える。選択カプセルは白文字を載せるため、**白に対して 4.5:1 以上**になるよう調整した値にしている。非選択のアイコンは `text-muted` の中性色にし、色の数を画面上で増やさない。

| モジュール | ライト（白文字 4.5:1 以上） | ダーク（背景 surface に 4.5:1 以上） |
|---|---|---|
| ホーム | #228175 | #2a9d8f |
| 会計 | #4377af | #5b8cc0 |
| 請求・販売 | #aa6231 | #d08a5a |
| 購買・支払 | #617e35 | #7a9e43 |
| 経費 | #b75574 | #c2708a |
| 証憑管理 | #916e30 | #b58a3c |
| 給与 | #8164bb | #967dc6 |
| 年末調整 | #bc5266 | #c76d7e |
| 人事労務 | #3b7f7f | #4a9e9e |
| 勤怠 | #4a76af | #6a8fc0 |
| 在庫 | #996c39 | #b37e42 |
| 申告支援 | #5e7a4a | #709258 |
| 設定 | #7d7368 | #91877a |

ダークモードの選択カプセルは明るいモジュール色に**濃い文字（#14110d）**を載せる。

### 状態色

状態は柔らかい背景＋濃い文字のカプセルバッジで表す。入金済・承認済み・完了は success、未入金・期限間近・要確認は warning、期限超過・エラー・差戻しは error、お知らせ・情報は info、下書き・権限など中立的な区分は violet または gray。**状態は色だけで伝えず、必ず文字ラベルを併記する。** 増減の表示（前月比 ＋4.2%）も ▲▼ または符号を併記する。

### ダークモード

`colors.dark` グループに全トークンを定義する（ライトはトップレベルの `colors.*`、ダークは `colors.dark.*`）。ライトを機械的に反転せず、暖かさを保つ（青黒ではなく茶黒：背景 #181410、surface #241f1a）。主ボタンは明るい藍緑（#1fc2a9）の塗りに濃い文字（#0b1f1b）。状態色はダーク用に明度を上げた値を文字にも塗りにも使う。グラフ・モジュール色・マスコットも**必ずトークン経由**で参照し、16 進値の直書きを禁止する。システム設定に追従し、設定画面で明示的に切り替えられるようにする。

### コントラストの基準

- 本文・操作の文字は AA（通常 4.5:1、大きな文字 3:1）以上。
- 入力欄・チェックボックスなど操作部品の境界は 3:1 以上（`input-border`）。装飾的な区切り線（`border`、`border-strong`）は例外。
- 検証済みの代表値：text 14.3、text-muted 5.8、text-faint 5.1、primary 5.8（いずれも background #fff9f0 上）、success-text／warning-text／error-text／info-text は対応する soft 背景上で 4.6 以上。

## Typography

フォントは Inter（英数字）＋ Noto Sans JP（日本語）、フォールバックに Hiragino Kaku Gothic ProN。見出しは太く短く（最大 700。日本語の 800 は重いので使わない）、本文は 14px・行間 1.65 でゆったり読ませる。アイコンレールのラベルは 11px 以上（小さな日本語は判読性が落ちる）。

金額は右揃え・等幅数字（font-variant-numeric: tabular-nums）で桁を揃える。金額のフォント自体は本文と同じでよいが、桁揃えだけは絶対に崩さない。日付は YYYY/MM/DD、和暦表示が必要な帳票では令和表記を併記する。

専門用語は初出でやさしく言い換える（例：「仕訳（お金の出入りを記録すること）」）。ただし画面名・帳票名は正式名称（仕訳入力、総勘定元帳）を使う。

## Layout

左端に 64px のアイコンレール（13 項目、アイコン＋ 11px ラベル、選択中はモジュール色の実心カプセル、未処理件数のバッジ付き）、その右に 220px のモジュール内サブメニューパネル（グループ見出し付き）、残りがコンテンツ領域。サブメニューは折りたたみ可能（項目が少ないモジュールや狭い画面で本文を広げられる）。

上部バーには**パンくず**・会社切替・検索・ユーザーを置く。ページタイトルは本文の見出しに一度だけ出し、上部バー・サブメニュー見出しと三重に繰り返さない。

モジュール切替時は各モジュールで最後に開いていた画面を記憶する。モバイルではドロワー内にアイコンレール＋サブメニューを二段展開する。折りたたんだサイドバーでもアイコンとアクセシブルな名称（ツールチップ）を失わない。重要な行き先を深い入れ子メニューの奥に隠さない。

**ページの骨格をモジュール間で揃える。** ページの見出し、パンくず、主な操作（右上）、絞り込み、一覧表の順に、どのモジュールでも同じ位置に置く。ページごとに配置を変えない。

**画面幅への対応。** デスクトップ優先で設計し、タブレットと狭い画面でも使えるようにする。狭い画面ではナビゲーションをドロワーに畳み、主な操作への導線は残す。表は横スクロールするか、意図した縮約レイアウトに切り替える。**重要な項目を黙って隠さない**（隠すなら「詳細」で必ず見られるようにする）。

ホームは「おはようございます、○○さん」の挨拶バナー（ビズくん付き）から始まり、KPI カード、今月のタスク、入金予定、未処理の証憑、「はじめてガイド」進捗カード（会社情報→取引先→請求書→仕訳）を置く。ガイドは全完了後、または利用者が閉じたら畳み、以後は表示しない。ファーストビューにグラフとタスクが入るよう、挨拶バナーは高くしすぎない。

余白は 4px グリッド、通常の刻みは 8px。カード内 padding 20px、セクション間 24–32px。親しみレイヤーは詰め込まない。作業台レイヤーは行高と余白を密度設定に従わせる。ただしクリック対象は 32px 以上（コンパクト時）を保ち、日本語が読みやすい縦の余白を削りすぎない。関連する絞り込みは一箇所にまとめ、適用中の条件は常に見えるようにする。

### 密度（標準／コンパクト）

利用者が切り替えられる二段階の密度を持つ（`spacing.density` トークン）。

- **標準**（行高 44px、入力 40px）：ホーム、設定、ガイド、空状態、一回きりの申請画面。
- **コンパクト**（行高 36px、入力 32px）：仕訳入力、総勘定元帳、仕訳帳、給与一覧、年末調整の提出状況など、**連続入力と照合が中心の画面は既定でコンパクト**。

友好度は余白と文案と形で作り、入力・照合画面の密度は犠牲にしない。

## Elevation & Depth

影は柔らかく暖色寄り（0 4px 18px rgba(150,105,40,.09)）。硬い境界線より影と背景色の差で階層を作る。**クリックできるカード**だけがホバーでわずかに浮く（translateY -2px）。クリックできないカードは動かさない。業務操作の邪魔になるアニメーションは入れず、`prefers-reduced-motion` が有効なときはすべての動きと遷移を無効にする。所要時間は 120〜180ms。

モーダル・ドロワーは一段強い影、トーストは画面下部にカプセル型で出す。モーダルは半透明のオーバーレイとはっきりしたフォーカス処理を伴う。

**作業台レイヤーでは影を控える。** 作業面の大半は平らな面に置く。カードの中にカードを重ねない。表・フォームは一つのコンテナに収め、区切りは罫線と整列で作る。影を使うのはナビゲーション、ダイアログ、ポップオーバーなど、作業面から分離したいものだけ。装飾目的のグラデーションは親しみレイヤーのホームバナーとマスコットに限る。

## Shapes

丸さが友好度の核である。カード radius 20px、ボタンとバッジは完全なカプセル（999px）、入力欄 12px、アバターは円形でカラフルに。直角の要素は表のセル境界など最小限にする。

アイコンは線画ベースで角を丸めたもの（Lucide 系）。モジュールアイコンは選択時にモジュール色の実心背景に白抜き（ダークは濃色抜き）、非選択時は中性色。

## Motion & Micro-interaction

動きは結果を分かりやすくするためにあり、作業を遅らせるためにはない。ホバー、フォーカス、選択、メニューの開閉、状態変更の確認に短い遷移（`motion.fast` 120ms／`standard` 180ms／`enter` 220ms）を使う。ダッシュボードの飾りとしてループするアニメーションは禁止。`prefers-reduced-motion` では遷移と動きをすべて無効にする。

**すべての操作に見える結果を返す。** 処理中（ボタンの待機表示）、成功（トースト）、検証エラー（該当フィールドの横）、失敗（原因と次の一手）のいずれかを必ず出す。取り消せない操作は確認ダイアログを挟む。

## Voice & Content Strategy

画面の文章もデザインシステムの一部である。表記や言い回しがぶれると、余白や色のぶれと同じように信頼を損なう。

- **語り口**：です・ます調で口語寄り。親しみやすく、でも幼くしない。励ましは短く（「おつかれさまです」）、命令口調・専門用語の羅列は避ける。成功トーストは「仕訳を登録できました！おつかれさまです」のように労う。**入力・照合画面では感嘆符と励ましを控えめにする**（作業の流れを邪魔しない）。
- **用語**：画面名・帳票名は正式名称（仕訳入力、総勘定元帳、請求書）を使い、初出では平易な言い換えを添える。一つの概念に一つの語を使い続け、ナビゲーション・表・フォーム・エクスポートで名称を揃える。
- **ボタンとアクションのラベル**：「動詞＋対象」で結果が分かる形にする（請求書を作成する、仕訳を登録する）。「OK」「送信」のような曖昧な語は使わない。
- **ラベルは具体的に**：曖昧になりうる場所では「日付」ではなく「請求日」「取引日」「支払期日」と書く。
- **空・読み込み・エラーの状態**：空の状態は何がここに入るかを説明し、最初の一手を一つだけ示す。エラーは責めずに、何が起きたかと次の一手を示す（「貸借が合っていません。差額は ¥1,840 です」）。「エラーが発生しました」「失敗しました」だけの表示は禁止。
- **数値・日付・単位**：金額は円記号と桁区切り（¥1,234,000）、日付は YYYY/MM/DD（和暦が必要な帳票では令和表記を併記）、事業者のロケールとタイムゾーン（JST）で統一する。金額は曖昧になりうる場合（外貨、税込／税抜が混在する画面）に通貨と税区分を明示する。

## Components

コンポーネントのトークンは、前置の YAML で状態ごとの別コンポーネントとして定義する（例：`button-primary`、`button-primary-hover`、`table-row-selected`、`input-error`、`input-disabled`）。ダークモード版は同名に `-dark` を付けて `colors.dark.*` を参照する。モジュール選択状態は `rail-item-selected-<モジュール名>`。罫線・フォーカスリング・進捗バーなど「色そのもの」は `line-divider`、`line-divider-strong`、`line-control`（入力欄などの操作部品の境界）、`focus-indicator`、`progress-fill` で表す。

トークンでは表せない次の事柄は、以下の本文を正とする：無効状態（不透明度 45%）、フォーカスの輪郭（2px・offset 2px）、枠線の太さ、ホバー時の浮き上がり、状態ごとの動き。

**ボタン**：主ボタンは primary のカプセル、ラベルは「動詞＋対象」（請求書を作成する、仕訳を登録する）。**主操作は一つのセクションに一つ**。副ボタンは白地＋ `input-border` の枠で、主ボタンより目立たせない。破壊的操作だけ `error-strong` を使い、確認ダイアログを挟む。**破壊的操作を主操作の隣に区切りなしで置かない。** 無効状態は不透明度 45% に加え、理由をツールチップか近くの文言で示す（「貸借が一致すると登録できます」）。アイコンだけのボタンには必ずアクセシブルな名称を付け、意味が自明でなければツールチップも付ける。重要な操作をホバーしたときだけ現れる控えめなボタンに隠さない。

**フォーカス**：すべての操作要素にキーボードフォーカスの輪郭（2px、`focus-ring`、offset 2px）を必ず表示する。マウス操作では出さず、キーボード操作時のみ出す（`:focus-visible`）。仕訳入力をキーボードだけで完結させる前提のため、フォーカス位置が見失われないことを最優先にする。

**入力欄**：既定・フォーカス・エラー・無効の四状態を持つ。エラーは枠線を `error-text` にし、直下に原因と次の一手を示す文言を出す（色だけに頼らない）。

**フォーム**：項目は作業単位でまとめ、ラベルは入力欄の**上**に明示する。必須項目は明確に示し、任意項目や自動計算される項目はその旨を説明する。保存とキャンセルは常に並べて同じ位置に置く。長いフォームは見出し付きのセクションに分け、**検証に失敗しても入力済みの値を保持する**。

**一覧表**：表は主要な作業面である。ヘッダー行は surface-muted 背景で固定し、金額・数量は右揃え等幅、識別子と名称は左揃え。並べ替えできる列は状態を表示する。行の操作は常に同じ位置（右端）に置く。行ホバーで薄く色付き、選択行は brand-soft。状態はバッジ、行クリックで詳細へ。縞（ゼブラ）は走査性が明確に上がる場合を除き使わない。検索・絞り込みは表の上に置き、条件は URL に反映する。行高は密度設定に従う。

- **四つの状態を必ず用意する**：読み込み中、空（初回）、絞り込み結果なし、エラー。ページ送りと件数は表の近くに置く。
- 重要な値を省略（…）で切り捨てない。省略する場合は全文を確認する手段（ツールチップ、詳細）を必ず用意する。
- 初回の空状態：親しみレイヤーの画面（ホーム等）ではビズくん＋励ましの文案＋最初のアクションボタン（「まだ請求書がありません。最初の一枚を作ってみましょう」）。作業台レイヤーの表では、ビズくんなしで短い説明＋次の一手を一つだけ出す。

**仕訳編集グリッド**：既定でコンパクト密度。借方・貸方の多行編集。Enter で次セルへ移動（IME 変換中は確定を優先し、絶対に誤送信しない）、末行で自動追加、科目はコード・かな・漢字の多路検索コンボボックス、借方合計・貸方合計・差額を常時表示し、一致したときだけ登録ボタンを有効化して「貸借一致 ✓」と示す。Excel からの TSV 貼り付けに対応する。

**ダイアログとメニュー**：ダイアログは集中して決める短い判断と小さなフォームのためのもので、複雑な画面の代わりにしない。メニューの出る位置は予測可能にし、すべてのオーバーレイをキーボードだけで開き、移動し、閉じられるようにする（Esc で閉じ、閉じたら元の位置にフォーカスを戻す）。

**状態とフィードバック**：状態は短い文字ラベル＋意味を持つ色で示し、重要な状態はアイコンも添える。フィールドのエラーはその場（インライン）、完了した短い操作はトースト、現在の作業を止める問題は消えないメッセージ（バナー）で伝える。

**請求書プレビュー**：適格請求書の要件（登録番号、税率別内訳 10%/8%、税額）を紙面そのままの見た目で表示し、印刷 CSS と PDF 出力で同じ HTML を使う。

**ビズくん（マスコット）**：

- 見た目：丸いメガネ（ミスを見逃さない）、ネクタイ（きちんと感）、帳簿を抱えた茶色のフクロウ。耳羽は頭と同じ色の短い三角形で、深い茶の縞を入れる。頭の上に飾りは付けない。口数は少なく、「ちゃんと終わりましたよ」を確実に伝える同僚という性格にする。
- 表情は五つ。**待機**（ホーム・空状態）、**押印成功**（目を細めて笑い、「済」の印が押される。ガイド完了・給与確定など「確認が済んだ」場面だけ）、**お詫び**（眉を下げ、汗を一滴。全画面エラー・読み込み失敗）、**思考中**（瞳を上に向け、考える点を浮かべる。読み込み・生成中）。**休憩中**（目を閉じて Zz を浮かべる。「今日のタスクはぜんぶ完了」など、落ち着いてよい場面）。
- 出る場所：ホーム挨拶バナー、空状態、はじめてガイドと完了のお祝い、設定・初回セットアップなど慣れていない人が迷う画面のヒント吹き出し、全画面エラー時の謝罪。
- 出ない場所：**仕訳入力・総勘定元帳・給与計算・年末調整などの入力・照合画面のヒント帯**、サイドバーの常設領域、一覧表の中、金額の横、帳票の上、フィールド単位のエラー表示、確定前の警告（深刻な場面で茶化さない）。これらでは文字だけのヒント（アイコンなし、折りたたみ可）にする。
- 一画面に一匹まで。吹き出し文案は口語で短く。
- 最小表示サイズは 40px。24px 以下ではメガネが潰れて別物になるため使わず、小さい場所ではロゴを使う。
- 画像は `brand/bizkun-*.svg`（アプリでは `public/mascot/bizkun-*.svg`）。文字「済」は配布前にアウトライン化する。
- 設定で「ビズくんを表示しない」を選べ、その場合はすべて文字だけの表示に置き換わる。

**はじめてガイド**：進捗カード形式で未完了項目をクリックすると該当画面へ飛ぶ。全完了でビズくんのお祝いバナーを出し、その後は畳む。

## Do's and Don'ts

Do:

- 暖白の背景、丸い形、カプセルボタンで「怖くない」第一印象を作る
- モジュール色で現在地を示し、状態は色＋文字ラベルで伝える
- 文字には `-text` 系の色、塗りに白文字を載せるときは primary かモジュール色（白に 4.5:1 以上に調整済み）を使う
- 金額は右揃え等幅、貸借差額は常時表示、IME 変換中の Enter を誤送信しない
- 入力・照合画面は既定でコンパクト、ホームや設定は標準の密度にする
- 空状態・成功・エラーすべてに次の一手と労いの言葉を添える
- 本文と背景のコントラスト比 4.5:1 以上（WCAG AA）、操作部品の境界は 3:1 以上を守る
- キーボードだけで仕訳入力が完結するようにし、フォーカス位置を常に見えるようにする
- ダークモード、モジュール色、グラフ色はすべてトークン経由で参照する
- ページの見出し・パンくず・主操作・絞り込み・表の配置を、全モジュールで揃える
- 表には読み込み中・空・絞り込み結果なし・エラーの四状態を用意する
- すべての操作に処理中・成功・検証・エラーの目に見える結果を返す
- 既存のトークンとコンポーネントを再利用してから、新しいものを足す

Don't:

- 真っ白・真っ黒・原色の強いコントラストで業務システム然とさせない
- 幼稚なイラスト、過剰なアニメーション、絵文字の多用で子供向けにしない
- ビズくんを一画面に複数出したり、入力・照合画面や金額・帳票の上に置いたりしない。茶色（mascot-*）をビズくん以外の UI 色に流用しない
- ブランド色・状態色・モジュール色を一つの色で兼任させない（橙を警告と KPI とグラフに同時に使う、など）
- `brand`（#00a08c）や `success`・`warning` の塗り色に白文字、または文字色として使わない
- 状態を色だけで伝えたり、エラーを「失敗しました」で終わらせたりしない
- 入力・照合画面の行高を広げすぎて走査性を落とさない（友好度は余白と文案で作り、密度は守る）
- モジュール色を本文や大きな背景面に使わない（選択状態と小さなアクセント専用）
- 色の 16 進値をコンポーネントに直書きしない
- 作業台レイヤーのすべてのセクションをカードにしたり、カードを重ねたり、装飾のグラデーションを使ったりしない
- 重要な操作をホバーしたときだけ現れるコントロールに隠さない
- 重要な値を、全文を確認できる手段なしに省略しない
- 一つの画面だけのために新しい色・角丸・余白の値を作らない（足りなければシステム側に追加する）
- 作業台レイヤーに遊びの強いアニメーションやマーケティング風の大きなヒーローを置かない
