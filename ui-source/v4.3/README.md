# ProjectHLN UI System — v4.3 Vector Construct

**Diverse Color-Card Palettes × Multi-Preset Buttons & Panels × Parametric Vector Edition.**
An independent UI engine and offline-cached plugin host in `ui-source/v4.3/`.

## What's Inside v4.3

1. **14 Three-Pigment Color Cards (7 Dark + 7 Light/Editorial)**: Spanning tactical sci-fi (`construct-endfield`, `construct-rhodes`, `construct-deep-aegir`, `construct-babel-violet`), neon & acid (`construct-neon-noir`, `construct-cyber-lime`), mineral (`construct-obsidian-copper`), and art/editorial color cards (`construct-bauhaus`, `construct-matcha-clay`, `construct-klein-ivory`, `construct-risograph`, `construct-rhine-lab`, `construct-kyoto-indigo`, `construct-sandstone`). Every theme ships three WCAG AA-verified pigments (`--hln-ui-accent`, `--hln-ui-accent-cool`, `--hln-ui-accent-warm`).
2. **7×9 Button Preset Matrix**: 7 orthogonal shapes (`chamfer`, `bracket`, `pill`, `soft`, `sharp`, `tag-cut`, `bevel`) combinable with 9 visual variants (`accent`, `cool`, `tertiary`, `gradient`, `outline`, `wire`, `wash`, `ghost`, `danger`).
3. **7 Switchable Panel Surface Presets**: `tactical-bracket`, `swiss-editorial`, `vector-frame`, `chamfer-hull`, `tactile-paper`, `neon-stripe`, `blueprint-wire`.
4. **Parametric Vector Atlas (`d3@7.9.0`)**: 4 interactive D3 modes (`topology`, `polar`, `harmonic`, `rose` radial rose spectrum) driven dynamically by all 3 theme pigments.
5. **Offline-Cached Plugin Host**: `marked@16.4.2` + `katex@0.16.47` MathML brief renderer and `zod@4.4.3` manifest validator conforming to `kalcirite.workbench/1`, resolved strictly from `E:\dependency-cache` with zero local `node_modules`.

## Build & Verify

```bash
node ui-source/v4.3/build.mjs
node ui-source/v4.3/verify.mjs
node --test ui-source/v4.3/node-contract.test.mjs
```
