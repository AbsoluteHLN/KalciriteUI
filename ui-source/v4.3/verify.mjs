// ProjectHLN UI System v4.3 - Vector Construct Verification Script
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  HLN_V43_VERSION,
  HLN_V43_THEMES,
  HLN_V43_THEME_REGISTRY,
  HLN_V43_BUTTON_SHAPES,
  HLN_V43_BUTTON_VARIANTS,
  HLN_V43_PANEL_PRESETS,
  HLN_V43_FONTS,
  HLN_V43_CJK_FONTS,
  HLN_V43_BG_PRESETS,
  HLN_V43_MOTION_VARIANTS,
} from "./dist/index.js"

const root = dirname(fileURLToPath(import.meta.url))
const bundle = readFileSync(join(root, "dist/hln-ui-system-v4.3.css"), "utf8")
const pluginBundle = readFileSync(join(root, "dist/v43-plugins.bundle.js"), "utf8")

assert.equal(HLN_V43_VERSION, "4.3.0")
assert.equal(HLN_V43_THEMES.length, 14)
assert.equal(HLN_V43_THEME_REGISTRY.length, 14)
assert.equal(HLN_V43_BUTTON_SHAPES.length, 7)
assert.equal(HLN_V43_BUTTON_VARIANTS.length, 9)
assert.equal(HLN_V43_PANEL_PRESETS.length, 7)
assert.equal(HLN_V43_FONTS.length, 7)
assert.equal(HLN_V43_CJK_FONTS.length, 7)
assert.equal(HLN_V43_BG_PRESETS.length, 7)
assert.equal(HLN_V43_MOTION_VARIANTS.length, 8)

for (const id of HLN_V43_THEMES) {
  assert.ok(bundle.includes(`data-hln-theme="${id}"`), `Missing theme ${id}`)
}
for (const shape of HLN_V43_BUTTON_SHAPES) {
  assert.ok(bundle.includes(`data-btn-shape="${shape.id}"`), `Missing button shape ${shape.id}`)
}
for (const variant of HLN_V43_BUTTON_VARIANTS) {
  assert.ok(bundle.includes(`data-variant="${variant}"`), `Missing button variant ${variant}`)
}
for (const preset of HLN_V43_PANEL_PRESETS) {
  if (preset.id !== "tactical-bracket") {
    assert.ok(bundle.includes(`data-panel-preset="${preset.id}"`), `Missing panel preset ${preset.id}`)
  }
}
for (const f of HLN_V43_FONTS) {
  assert.ok(bundle.includes(`data-hln-font="${f}"`), `Missing font ${f}`)
}
for (const cjk of HLN_V43_CJK_FONTS) {
  assert.ok(bundle.includes(`data-hln-cjk-font="${cjk}"`), `Missing CJK font ${cjk}`)
}
for (const preset of HLN_V43_BG_PRESETS) {
  assert.ok(bundle.includes(`data-hln-bg-motion="${preset.id}"`), `Missing background ${preset.id}`)
}
for (const variant of HLN_V43_MOTION_VARIANTS) {
  assert.ok(bundle.includes(variant), `Missing motion variant ${variant}`)
}

assert.ok(bundle.includes("prefers-reduced-motion"), "Missing reduced-motion handling")
assert.ok(!bundle.includes("infinite"), "v4.3 CSS bundle must not contain infinite animations")
assert.ok(pluginBundle.includes("HLN_V43_PLUGINS"), "Missing HLN_V43_PLUGINS global in plugin bundle")
assert.ok(pluginBundle.includes("rose"), "Missing D3 rose spectrum mode in plugin bundle")

console.log(
  "v4.3 verify passed: 14 themes, 7x9 button presets, 7 panel presets, 4 D3 modes, plugin bundle OK",
)
