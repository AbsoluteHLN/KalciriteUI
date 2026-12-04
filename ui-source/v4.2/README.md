# ProjectHLN UI System — v4.2 Atelier

**Tactile Architectural Atelier Edition.** An independent, light-first UI engine
for ProjectHLN clients, shipped in `ui-source/v4.2/`.

## Design Direction

v4.2 **Atelier** evolves the warm paper-and-ink lineage of v4.0 Folio and the
ergonomic lessons of v4.1 Composite into a tactile studio workspace:

| Axis | v4.0 Folio | v4.1 Composite | **v4.2 Atelier** |
|---|---|---|---|
| Canvas | Warm paper | Host-bound overlay | **Mineral paper & studio darks (`atelier-*`)** |
| Surface | Flat hairline panel | Soft-radius mixin | **Layered sheet elevation + 1px inner sheen** |
| Selected State | 10% Wash + left bar | 10% Wash + 2px bar | **The Wash 2.0 (tactile hairline + pigment bar + 600 ink)** |
| Framing | Running Head | Host header untouched | **Editorial Index Badge (`01 / ...`) + Running Head + Double-Rule Colophon** |
| Typography | 14px / 1.6 | 15px / 1.65 + tabular | **14.5px / 1.65 balanced prose + 13px/1.4 controls + `tabular-nums`** |
| Colour | 8 Folio pairs | Reuses host pair | **8 Atelier mineral/ink pigment pairs (0 WCAG AA failures)** |
| Ambient | 7 static presets | Static clamp | **7 architectural paper presets (100% static, zero infinite loops)** |
| Motion | 7 one-shot variants | Spring + stagger | **8 one-shot variants led by `atelier-settle`** |

## Package Layout

```text
ui-source/v4.2/
  INTERFACE.md             parent-owned interface contract
  contract.md              host-facing contract
  README.md                this file
  build.mjs                bundle assembler -> dist/hln-ui-system-v4.2.css
  verify.mjs               standalone bundle/runtime verification
  node-contract.test.mjs   node --test contract + WCAG AA contrast suite
  src/
    tokens.css             structural, surface sheen, typography & default theme
    themes.css             8 dual-pigment Atelier themes
    base.css               [data-hln-ui-*] grammar, motion & static ambient surfaces
    atelier.css            v4.2 Atelier Studio Desk layout (.hln-v42-*)
    index.js               runtime registry & skin helpers
    index.d.ts             TypeScript definitions
  dist/                    built outputs
```

## Build & Verify

```bash
node ui-source/v4.2/build.mjs
node ui-source/v4.2/verify.mjs
node --test ui-source/v4.2/node-contract.test.mjs
```
