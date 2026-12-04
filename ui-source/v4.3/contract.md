# ProjectHLN UI System v4.3 Contract

**Vector Construct — Curated Color-Card Palettes × Multi-Preset Buttons & Panels × Parametric Vector.**

## 1. Architectural Independence & Dependency Boundary

- `v1`–`v4.2` stay untouched in their own directories.
- `v4.3` owns `dist/hln-ui-system-v4.3.css`, `dist/v43-plugins.bundle.js`, `dist/index.js`, and `dist/index.d.ts`, synced byte-identically to `artist-Paralos-main/styles/hln-ui-system-v4.3.css` and `artist-Paralos-main/styles/v43-plugins.bundle.js`.
- Third-party dependencies (`d3@7.9.0`, `marked@16.4.2`, `katex@0.16.47`, `zod@4.4.3`) are resolved exclusively from `E:\dependency-cache` using `esbuild@0.28.2` in `build.mjs`. No `node_modules` directory may be created inside `E:\Projects\KalciriteUI`.

## 2. Theme Catalogue (`HLN_V43_THEMES`, 14 Three-Pigment Color Cards)

Every theme defines 3 coordinated pigments (`--hln-ui-accent`, `--hln-ui-accent-cool`, `--hln-ui-accent-warm`):

- **Dark (7)**: `construct-endfield`, `construct-rhodes`, `construct-neon-noir`, `construct-cyber-lime`, `construct-obsidian-copper`, `construct-deep-aegir`, `construct-babel-violet`.
- **Light / Art & Editorial (7)**: `construct-bauhaus`, `construct-matcha-clay`, `construct-klein-ivory`, `construct-risograph`, `construct-rhine-lab`, `construct-kyoto-indigo`, `construct-sandstone`.

Every theme clears **WCAG AA (4.5:1)** across all text tiers (`text`, `text-muted`, `text-faint`), all 3 pigments (`accent`, `accent-cool`, `accent-warm`), `success`, `warning`, `danger`, and `on-accent` (against `accent`, `accent-cool`, and `accent-warm`).

## 3. Diverse Button & Panel Presets

- **Button Geometries (`[data-btn-shape]`)**: `chamfer`, `bracket`, `pill`, `soft`, `sharp`, `tag-cut`, `bevel`.
- **Button Visual Variants (`[data-variant]`)**: `accent`, `cool`, `tertiary`, `gradient`, `outline`, `wire`, `wash`, `ghost`, `danger`.
- **Panel Surface Presets (`[data-panel-preset]`)**: `tactical-bracket`, `swiss-editorial`, `vector-frame`, `chamfer-hull`, `tactile-paper`, `neon-stripe`, `blueprint-wire`.

## 4. Plugin Manifest Contract (`kalcirite.workbench/1`)

All built-in v4.3 plugins in `plugins.manifest.json` conform to `E:\KalciriteTools\contracts\workbench-plugin.schema.json` and are validated at build/test time and at runtime via `zod`.

## 5. Accessibility & Motion

- Version-scoped `:focus-visible` ring ownership.
- `prefers-reduced-motion: reduce` disables animations, transitions, and continuous ticks.
- Zero horizontal overflow down to 320px.
