// ProjectHLN UI System v5 "Chord" — 校验脚本 (verify.mjs)
//
// 三条原则在这里变成可执行的断言：
//   向量设计 —— 图形全部是路径，且可描绘；
//   平面设计 —— 产物里不存在模糊、阴影、滤镜、渐变；
//   和谐配色 —— 手写色值只允许出现在生成出来的 themes.css 里。

import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  HLN_V5_VERSION,
  HLN_V5_THEMES,
  HLN_V5_THEME_REGISTRY,
  HLN_V5_FONTS,
  HLN_V5_CJK_FONTS,
  HLN_V5_BG_PRESETS,
  HLN_V5_MOTION_VARIANTS,
  HLN_V5_ICONS,
  HLN_V5_MOTIFS,
} from "./dist/index.js"

const root = dirname(fileURLToPath(import.meta.url))
const bundle = readFileSync(join(root, "dist/hln-ui-system-v5.css"), "utf8")
const pluginBundle = readFileSync(join(root, "dist/v5-plugins.bundle.js"), "utf8")

// ---------------------------------------------------------------- 目录规模

assert.equal(HLN_V5_VERSION, "5.0.0")
assert.equal(HLN_V5_THEMES.length, 8)
assert.equal(HLN_V5_THEME_REGISTRY.length, 8)
assert.equal(HLN_V5_FONTS.length, 7)
assert.equal(HLN_V5_CJK_FONTS.length, 7)
assert.equal(HLN_V5_BG_PRESETS.length, 5)
assert.equal(HLN_V5_MOTION_VARIANTS.length, 8)
assert.equal(HLN_V5_MOTIFS.length, 4)
assert.ok(Object.keys(HLN_V5_ICONS).length >= 20, "icon set must hold at least 20 icons")

for (const id of HLN_V5_THEMES) {
  assert.ok(bundle.includes(`data-hln-theme="${id}"`), `Missing theme ${id}`)
}
for (const f of HLN_V5_FONTS) {
  assert.ok(bundle.includes(`data-hln-font="${f.id}"`), `Missing font ${f.id}`)
}
for (const cjk of HLN_V5_CJK_FONTS) {
  assert.ok(bundle.includes(`data-hln-cjk-font="${cjk}"`), `Missing CJK font ${cjk}`)
}
for (const preset of HLN_V5_BG_PRESETS) {
  assert.ok(bundle.includes(`data-hln-bg-motion="${preset.id}"`), `Missing background ${preset.id}`)
}
for (const variant of HLN_V5_MOTION_VARIANTS) {
  assert.ok(bundle.includes(variant), `Missing motion variant ${variant}`)
}

// ---------------------------------------------------------------- 原则一：向量设计

assert.ok(bundle.includes("stroke-dasharray"), "vector contract: paths must be dash-normalised")
assert.ok(bundle.includes("hln-v5-draw"), "vector contract: draw-on animation missing")
assert.ok(bundle.includes("mask-image"), "vector contract: ambient patterns must be vector masks")
assert.ok(!bundle.includes("<canvas"), "vector contract: no raster canvas markup in CSS")

// ---------------------------------------------------------------- 原则二：平面设计

assert.ok(!/\bfilter\s*:/.test(bundle), "flat contract: filter/backdrop-filter is forbidden")
assert.ok(
  !/box-shadow\s*:\s*(?!\s*none\s*(?:[;}]|$))/.test(bundle),
  "flat contract: shadows are forbidden",
)
assert.ok(!/text-shadow/.test(bundle), "flat contract: text-shadow is forbidden")
assert.ok(!/gradient\(/.test(bundle), "flat contract: gradients are forbidden")
assert.ok(!/blur\(/.test(bundle), "flat contract: blur is forbidden")
assert.ok(
  !/transition:[^;]*\b(width|height|top|left|right|bottom|margin)\b/.test(bundle),
  "motion contract: layout properties must not be animated",
)
assert.ok(bundle.includes("prefers-reduced-motion"), "Missing reduced-motion handling")
assert.ok(
  bundle.includes('data-hln-ui-version="v5"] .hln-stochastic-canvas'),
  "v5 must disable the host stochastic canvas",
)

// ---------------------------------------------------------------- 原则三：和谐配色

const HAND_WRITTEN = [
  "tokens.css",
  "springs.css",
  "base.css",
  "components.css",
  "vector.css",
  "motion.css",
  "desk.css",
]
for (const file of HAND_WRITTEN) {
  const css = readFileSync(join(root, "src", file), "utf8")
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(css), `${file} must not hold hand-written colour literals`)
  assert.ok(!/\b(rgba?|hsla?)\(/.test(css), `${file} must not hold rgb()/hsl() literals`)
}

// ---------------------------------------------------------------- 插件运行时

assert.ok(pluginBundle.includes("HLN_V5_PLUGINS"), "Missing HLN_V5_PLUGINS global")
assert.ok(pluginBundle.includes("HLN_V5"), "Missing HLN_V5 engine global")
assert.ok(pluginBundle.includes("mountChordStage"), "Missing mountChordStage in plugin bundle")
assert.ok(pluginBundle.includes("solveChordPalette"), "Missing solveChordPalette in plugin bundle")
assert.ok(
  Buffer.byteLength(pluginBundle, "utf8") < 120 * 1024,
  "plugin bundle regressed above 120 KB — check that zod is imported by name from zod/mini",
)

console.log(
  "v5 verify passed: 8 harmonic themes, 7 fonts, 5 ambient patterns, 8 motion variants,",
  "4 vector motifs, flat/vector/harmony contracts OK, plugin bundle",
  Buffer.byteLength(pluginBundle, "utf8"),
  "bytes",
)
