# ProjectHLN UI System v5 "Chord" — Parent-Owned Interface Contract

- **Version id**: `v5` (`5.0.0`)
- **Codename**: Chord（弦 · 和弦）
- **CSS Bundle**: `dist/hln-ui-system-v5.css` → `artist-Paralos-main/styles/hln-ui-system-v5.css`
- **Plugin Bundle**: `dist/v5-plugins.bundle.js` → `artist-Paralos-main/styles/v5-plugins.bundle.js`
- **Showcase layout id**: `#demo-layout-v5` (`data-showcase-view="v5"`)
- **Class namespace**: `.hln-v5-*`
- **Version scope**: 全部规则挂在 `[data-hln-ui-root][data-hln-ui-version="v5"]` 下，不影响 v1–v4.3。

## DOM 契约

沿用共享契约 `ui-source/contract.md` 的属性语法，v5 只改变它们的实现方式：

```text
[data-hln-ui-root][data-hln-ui-version="v5"]
  [data-hln-ui-bar]*
  [data-hln-ui-surface="glass"|"panel"|"glass-strong"|"quiet"]*
  [data-hln-ui-scroll]*
  [data-hln-ui-resize-handle="vertical"|"horizontal"]*
  [data-hln-ui-control]*
  [data-hln-ui-field]*
```

宿主把 `data-hln-theme` / `data-hln-bg-motion` / `data-hln-font` / `data-hln-cjk-font`
挂在 UI 根上；v5 的主题是 `[data-hln-theme="chord-*"]`。

## 令牌

- **颜色令牌**（`--hln-ui-*` 与 `--hln-v5-*`）**全部由 `build.mjs` 生成**在 `src/themes.css`，
  手写 CSS 层里不允许出现任何色值字面量。
- **非颜色令牌**（间距、线宽、圆角、时长、字体栈）在 `src/tokens.css`。
- 语义令牌名与 v1–v4.3 保持一致（`--hln-ui-accent` / `-cool` / `-warm` / `-bg-0..3` /
  `-text*` / `-line*` / `-success` / `-warning` / `-danger` / `-focus` …），
  因此宿主 chrome 无需改动即可换肤。

## 运行时导出（`dist/index.js`）

`HLN_V5_VERSION`、`HLN_V5_THEMES`、`HLN_V5_THEME_REGISTRY`、`HLN_V5_FONTS`、`HLN_V5_CJK_FONTS`、
`HLN_V5_BG_PRESETS`、`HLN_V5_MOTION_VARIANTS`、`HLN_V5_SKIN_TOKENS`、`HLN_V5_DEFAULT`、
`HLN_V5_ICONS`、`HLN_V5_MOTIFS`、`HLN_V5_MOTIF_LABELS`、`HLN_V5`（汇总对象）、
`HARMONICS`、`CONTRAST_TARGETS`、`SPRINGS`、`contrast`、`solveTheme`、`validateSeed`、
`springLinear`、`buildMotif`、`motifStats`、`mountChordStage`、`iconSvg`、
`isHlnV5Theme`、`applyHlnV5Theme`、`solveChordPalette`、`createHlnV5Skin`、`applyHlnV5Skin`、
`playHlnV5Motion`、`hlnV5Flip`、`setV5RangeFill`、`bindV5Ranges`、`bindV5Tabs`、`renderV5Progress`。

## 浏览器全局（`v5-plugins.bundle.js`）

- `window.HLN_V5` —— 上面的全部运行时 API。
- `window.HLN_V5_PLUGINS` —— `mountChordStage`、`solveChordPalette`、`validatePluginManifest`、`validateSkinPayload`。

## 插件清单

`plugins.manifest.json` 的三条记录遵循 `kalcirite.workbench/1`
（`E:\KalciriteTools\contracts\workbench-plugin.schema.json`），
入口统一为 `styles/v5-plugins.bundle.js#<exportName>`。
