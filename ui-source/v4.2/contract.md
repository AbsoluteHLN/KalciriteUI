# ProjectHLN UI System v4.2 Contract

**Atelier — Tactile Architectural Atelier Edition.** Shipped as an independent
package in `ui-source/v4.2/`.

## 1. Architectural Independence

- `v1`, `v2`, `v2.3`, `v2.5`, `v3`, `v3.2`, `v3.5`, `v3.8`, `v4` and `v4.1` stay
  untouched in their own directories.
- `v4.2` owns `dist/hln-ui-system-v4.2.css`, `dist/index.js` and
  `dist/index.d.ts`, synced byte-identically to
  `artist-Paralos-main/styles/hln-ui-system-v4.2.css`.

## 2. Theme Catalogue (`HLN_V42_THEMES`)

Eight mineral-paper and studio-dark dual-pigment themes:

1. `atelier-limestone` — 石灰岩 Limestone (light, Prussian cobalt + terracotta)
2. `atelier-celadon` — 青瓷 Celadon (light, malachite pine + persimmon)
3. `atelier-parchment` — 羊皮卷 Parchment (light, oxblood sienna + Aegean teal)
4. `atelier-mist` — 岚灰 Mist (light, ultramarine ink + bronze amber)
5. `atelier-obsidian` — 曜石 Obsidian (dark, burnished brass + glacier blue)
6. `atelier-cypress` — 墨柏 Cypress (dark, champagne sand + seafoam jade)
7. `atelier-inkstone` — 端砚 Inkstone (dark, apricot copper + wisteria steel)
8. `atelier-midnight` — 子夜 Midnight (dark, cornflower sky + mint verdigris)

All 8 themes clear **WCAG AA (4.5:1)** across every text tier (`text`,
`text-muted`, `text-faint`), `accent`, `accent-cool`, `success`, `warning`,
`danger`, and `on-accent` on all composited surfaces (`bg-0`, `bg-1`, `bg-2`,
washes, and status chips).

## 3. DOM & Geometry Contract

- Root: `[data-hln-ui-root][data-hln-ui-version="v4.2"]`
- Shared attributes: `[data-hln-ui-bar]`, `[data-hln-ui-surface]`,
  `[data-hln-ui-scroll]`, `[data-hln-ui-resize-handle]`,
  `[data-hln-ui-control]`, `[data-hln-ui-field]`
- Ordinary controls and panels keep radii ≤ 8px (`3/4/6/8px` soft geometry).
  Only status chips (`.hln-v42-chip`) and switches use `--hln-ui-radius-pill`.
- Engine owns its focus ring via version-scoped `:focus-visible` selectors.
- `prefers-reduced-motion: reduce` disables all animations and transitions.
- Zero infinite animations anywhere in v4.2; all 7 ambient surfaces are static.

## 4. Typography Discipline (incorporating v4.1 field lessons)

- Body text uses `--hln-ui-font-body` (Inter / system sans + CJK hei), never
  `--hln-ui-font-display`, preventing CJK fallback onto Latin characters.
- No blanket `:lang(zh)` override that forces CJK glyphs ahead of Latin faces.
- Numeric readouts and tabular specs enforce `font-variant-numeric: tabular-nums`.
- Spec/table headers and rows share identical `padding-inline`, with auto/value
  columns right-aligned.
