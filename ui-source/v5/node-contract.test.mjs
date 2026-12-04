// ProjectHLN UI System v5 "Chord" — 契约测试 (node-contract.test.mjs)
//
// 三原则的机器可验证版本：
//   向量设计 —— 图形全部由路径命令构成，可描绘、可复现；
//   平面设计 —— 源码与产物里没有模糊 / 阴影 / 滤镜 / 渐变；
//   和谐配色 —— 色相严格服从和弦关系，对比度在生成的 CSS 上实测达标。

import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  HLN_V5_VERSION,
  HLN_V5_THEMES,
  HLN_V5_THEME_REGISTRY,
  HLN_V5_SKIN_TOKENS,
  HLN_V5_ICONS,
  HLN_V5_MOTIFS,
  HARMONICS,
  CONTRAST_TARGETS,
  SPRINGS,
  contrast,
  springLinear,
  springResponse,
  buildMotif,
  motifStats,
  iconSvg,
  isHlnV5Theme,
  createHlnV5Skin,
} from "./dist/index.js"
import { themesCss } from "./src/generate.mjs"
import { springsCss } from "./src/springs.mjs"
import { HLN_V5_THEME_SEEDS } from "./src/themes.manifest.mjs"

const require = createRequire(import.meta.url)
const Ajv2020 = require("E:/dependency-cache/shared/pnpm-virtual/ajv@8.20.0/node_modules/ajv/dist/2020.js")

const Q = String.fromCharCode(34)
const v5 = dirname(fileURLToPath(import.meta.url))
const read = (rel) => readFileSync(join(v5, rel), "utf8")

const hex2rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))

// ------------------------------------------------------------------ 目录

test("v5 runtime registry exposes 8 harmonic themes and the preset catalogues", () => {
  assert.equal(HLN_V5_VERSION, "5.0.0")
  assert.equal(HLN_V5_THEMES.length, 8)
  assert.equal(HLN_V5_THEME_REGISTRY.length, 8)
  assert.ok(isHlnV5Theme("chord-triad-cobalt"))
  assert.ok(!isHlnV5Theme("construct-endfield"))

  const modes = new Set(HLN_V5_THEME_REGISTRY.map((t) => t.mode))
  const polarities = new Set(HLN_V5_THEME_REGISTRY.map((t) => t.polarity))
  assert.deepEqual([...modes].sort(), ["analogous", "split", "tetrad", "triad"])
  assert.deepEqual([...polarities].sort(), ["dark", "light"])
  assert.equal(HLN_V5_THEME_REGISTRY.filter((t) => t.polarity === "light").length, 4)
  assert.equal(HLN_V5_THEME_REGISTRY.filter((t) => t.polarity === "dark").length, 4)
})

// ------------------------------------------------------------------ 原则三：和谐配色

test("v5 pigment hues obey the declared harmonic relation exactly", () => {
  for (const entry of HLN_V5_THEME_REGISTRY) {
    const offsets = HARMONICS[entry.mode].offsets
    const expected = offsets.map((o) => (((entry.baseHue + o) % 360) + 360) % 360)
    const actual = [entry.hues.accent, entry.hues.cool, entry.hues.warm]
    // accent 恒为基色相；cool / warm 是另外两个色相，按色温分配
    assert.equal(actual[0], expected[0], `${entry.id} accent must be the base hue`)
    const rest = expected.slice(1).sort((a, b) => a - b)
    const gotRest = actual.slice(1).sort((a, b) => a - b)
    assert.deepEqual(gotRest, rest, `${entry.id} secondary hues must come from the harmonic`)
    assert.equal(new Set(actual).size, 3, `${entry.id} must expose three distinct hues`)
  }
})

test("v5 every theme clears its contrast targets on the shipped CSS", () => {
  const css = read("src/themes.css")
  for (const meta of HLN_V5_THEME_REGISTRY) {
    const start = css.indexOf("data-hln-theme=" + Q + meta.id + Q)
    assert.notEqual(start, -1, "missing theme " + meta.id)
    const block = css.slice(start, css.indexOf("}", start))
    const pick = (name) => {
      const v = block.match(new RegExp(name + ":\\s*(#[0-9a-fA-F]{6})"))?.[1]
      assert.ok(v, meta.id + " missing " + name)
      return v
    }

    const surfaces = [
      pick("--hln-ui-bg-0"),
      pick("--hln-ui-bg-1"),
      pick("--hln-ui-bg-2"),
      pick("--hln-ui-bg-3"),
      pick("--hln-v5-accent-tint"),
      pick("--hln-v5-cool-tint"),
      pick("--hln-v5-warm-tint"),
    ]

    for (const [label, token, min] of [
      ["text", "--hln-ui-text", CONTRAST_TARGETS.text],
      ["text-muted", "--hln-ui-text-muted", CONTRAST_TARGETS["text-muted"]],
      ["text-faint", "--hln-ui-text-faint", CONTRAST_TARGETS["text-faint"]],
      ["accent", "--hln-ui-accent", CONTRAST_TARGETS.pigment],
      ["cool", "--hln-ui-accent-cool", CONTRAST_TARGETS.pigment],
      ["warm", "--hln-ui-accent-warm", CONTRAST_TARGETS.pigment],
      ["success", "--hln-ui-success", CONTRAST_TARGETS.status],
      ["warning", "--hln-ui-warning", CONTRAST_TARGETS.status],
      ["danger", "--hln-ui-danger", CONTRAST_TARGETS.status],
      ["info", "--hln-ui-info", CONTRAST_TARGETS.status],
      ["focus", "--hln-ui-focus", CONTRAST_TARGETS.focus],
    ]) {
      const fg = pick(token)
      for (const bg of surfaces) {
        const r = contrast(fg, bg)
        assert.ok(r >= min, `${meta.id} ${label} on ${bg} = ${r.toFixed(2)}:1 < ${min}:1`)
      }
    }

    for (const [label, fg, bg] of [
      ["on-accent", pick("--hln-ui-on-accent"), pick("--hln-v5-accent-fill")],
      ["on-cool", pick("--hln-v5-on-cool"), pick("--hln-v5-cool-fill")],
      ["on-warm", pick("--hln-v5-on-warm"), pick("--hln-v5-warm-fill")],
      ["on-success", pick("--hln-v5-on-success"), pick("--hln-v5-success-fill")],
      ["on-warning", pick("--hln-v5-on-warning"), pick("--hln-v5-warning-fill")],
      ["on-danger", pick("--hln-v5-on-danger"), pick("--hln-v5-danger-fill")],
      ["on-info", pick("--hln-v5-on-info"), pick("--hln-v5-info-fill")],
    ]) {
      const r = contrast(fg, bg)
      assert.ok(
        r >= CONTRAST_TARGETS["on-fill"],
        `${meta.id} ${label} = ${r.toFixed(2)}:1 < ${CONTRAST_TARGETS["on-fill"]}:1`,
      )
    }

    assert.ok(
      contrast(pick("--hln-ui-line-strong"), pick("--hln-ui-bg-0")) >= CONTRAST_TARGETS["line-strong"],
      meta.id + " line-strong must reach 3:1",
    )
    assert.ok(
      contrast(pick("--hln-ui-line"), pick("--hln-ui-bg-0")) >= CONTRAST_TARGETS.line,
      meta.id + " hairline must stay visible",
    )
  }
})

test("v5 themes are derived, not authored — regenerating reproduces the shipped files byte for byte", () => {
  assert.equal(read("src/themes.css"), themesCss())
  assert.equal(read("src/springs.css"), springsCss())
  assert.equal(HLN_V5_THEME_SEEDS.length, 8)
})

// ------------------------------------------------------------------ 原则二：平面设计

test("v5 source holds no blur, shadow, filter, gradient, or layout-animating transition", () => {
  const files = [
    "src/tokens.css",
    "src/springs.css",
    "src/base.css",
    "src/components.css",
    "src/vector.css",
    "src/motion.css",
    "src/desk.css",
  ]
  for (const file of files) {
    const css = read(file)
    assert.ok(!/\bfilter\s*:/.test(css), `${file}: filter is forbidden`)
    assert.ok(
      !/box-shadow\s*:\s*(?!\s*none\s*(?:[;}]|$))/.test(css),
      `${file}: shadow is forbidden`,
    )
    assert.ok(!/text-shadow/.test(css), `${file}: text-shadow is forbidden`)
    assert.ok(!/gradient\(/.test(css), `${file}: gradient is forbidden`)
    assert.ok(!/blur\(/.test(css), `${file}: blur is forbidden`)
    assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(css), `${file}: colour literals belong to themes.css only`)
    assert.ok(
      !/transition:[^;]*\b(width|height|top|left|right|bottom|margin)\b/.test(css),
      `${file}: layout properties must not be animated`,
    )
  }

  const motion = read("src/motion.css")
  assert.ok(motion.includes("prefers-reduced-motion"))
  assert.ok(read("src/vector.css").includes('data-hln-ui-version="v5"] .hln-stochastic-canvas'))
})

// ------------------------------------------------------------------ 原则一：向量设计

test("v5 icons are pure path geometry on the 24 grid and can be drawn on", () => {
  const names = Object.keys(HLN_V5_ICONS)
  assert.ok(names.length >= 20)
  for (const [name, d] of Object.entries(HLN_V5_ICONS)) {
    assert.ok(typeof d === "string" && d.length > 0, `${name} must have path data`)
    assert.ok(/^[MLHVACZmlhvacz0-9eE+\-.,\s]+$/.test(d), `${name} must only use path commands`)
    assert.ok(/M/.test(d), `${name} must start a subpath`)
    const svg = iconSvg(name, { draw: true })
    assert.ok(svg.includes('pathLength="1"'), `${name} must normalise path length for draw-on`)
    assert.ok(svg.includes('class="hln-v5-icon"'))
  }
  assert.throws(() => iconSvg("nope"), TypeError)
})

test("v5 motifs are parametric, deterministic and stroke-only", () => {
  assert.deepEqual([...HLN_V5_MOTIFS], ["rosette", "lattice", "contour", "polar"])
  for (const motif of HLN_V5_MOTIFS) {
    const a = buildMotif(motif, { nodes: 12, step: 5 })
    const b = buildMotif(motif, { nodes: 12, step: 5 })
    assert.deepEqual(a, b, `${motif} must be deterministic`)
    assert.ok(a.paths.length >= 8, `${motif} must produce a real figure`)
    for (const p of a.paths) {
      assert.ok(["guide", "primary", "secondary", "tertiary"].includes(p.kind))
      assert.ok(/^[MLHVACZmlhvacz0-9eE+\-.,\s]+$/.test(p.d), `${motif} path must be pure geometry`)
    }
    assert.ok(motifStats(motif, {}).paths === buildMotif(motif, {}).paths.length)
  }

  // 参数确实改变结果
  const small = buildMotif("rosette", { nodes: 6, step: 2 }).paths.length
  const large = buildMotif("rosette", { nodes: 18, step: 5 }).paths.length
  assert.ok(large > small, "motif must react to parameters")
})

test("v5 springs are analytic, converge, and the bouncy preset overshoots", () => {
  const ids = Object.keys(SPRINGS)
  assert.deepEqual(ids.sort(), ["bouncy", "gentle", "snappy", "stiff"])
  for (const spec of Object.values(SPRINGS)) {
    const { css, durationMs, points } = springLinear(spec)
    assert.ok(css.startsWith("linear(") && css.endsWith(")"))
    assert.ok(durationMs >= 120 && durationMs <= 1200, `${spec.id} duration out of range`)
    assert.equal(points.length, 29)
    assert.ok(Math.abs(springResponse(spec, 0)) < 1e-9, `${spec.id} must start at 0`)
    assert.ok(Math.abs(springResponse(spec, durationMs / 1000) - 1) < 0.01, `${spec.id} must settle`)
  }
  const bouncy = SPRINGS.bouncy
  const peak = Math.max(...Array.from({ length: 200 }, (_, i) => springResponse(bouncy, i / 1000)))
  assert.ok(peak > 1.02, "bouncy spring must overshoot")
})

// ------------------------------------------------------------------ 皮肤与插件

test("v5 skins are seeds, validated before use", () => {
  const skin = createHlnV5Skin({
    id: "chord-live",
    seed: { mode: "tetrad", baseHue: 200, polarity: "dark", chroma: 0.15 },
  })
  assert.equal(skin.id, "chord-live")
  assert.deepEqual(Object.keys(skin.tokens).sort(), [...HLN_V5_SKIN_TOKENS].sort())
  assert.equal(skin.meta.polarity, "dark")

  assert.throws(() => createHlnV5Skin({ id: "Bad Id", seed: { mode: "triad", baseHue: 0, polarity: "light" } }), TypeError)
  assert.throws(() => createHlnV5Skin({ id: "ok", seed: { mode: "nope", baseHue: 0, polarity: "light" } }), TypeError)
  assert.throws(() => createHlnV5Skin({ id: "ok", seed: { mode: "triad", baseHue: 0, polarity: "sepia" } }), TypeError)
})

test("v5 plugins.manifest.json conforms strictly to kalcirite.workbench/1", () => {
  const schema = JSON.parse(readFileSync("E:/KalciriteTools/contracts/workbench-plugin.schema.json", "utf8"))
  const manifests = JSON.parse(read("plugins.manifest.json"))
  assert.equal(manifests.length, 3)

  const ajv = new Ajv2020({ allErrors: true })
  const validate = ajv.compile(schema)
  for (const manifest of manifests) {
    assert.ok(validate(manifest), `Manifest ${manifest.id} failed schema: ${JSON.stringify(validate.errors)}`)
    assert.ok(manifest.entry.startsWith("styles/v5-plugins.bundle.js#"))
  }
})

// ------------------------------------------------------------------ 依赖与同步

test("v5 keeps zero node_modules payload inside KalciriteUI", () => {
  assert.ok(!existsSync(join(v5, "node_modules")), "v5 must not hold local node_modules")
  assert.ok(!existsSync(join(v5, "../../node_modules")), "repo root must not hold local node_modules")
  assert.ok(!existsSync(join(v5, "../../artist-Paralos-main/node_modules")), "workbench must not hold node_modules")
})

test("v5 dist mirrors source and syncs byte-identically to Paralos", () => {
  const order = [
    "tokens.css",
    "springs.css",
    "themes.css",
    "base.css",
    "components.css",
    "vector.css",
    "motion.css",
    "desk.css",
  ]
  const expected =
    "/* ProjectHLN UI System v5 Chord - 向量为形 · 平面为体 · 和弦为色. Generated by v5/build.mjs. */\n" +
    order.map((f) => read("src/" + f)).join("\n")

  assert.equal(read("dist/hln-ui-system-v5.css"), expected)
  assert.equal(read("../../artist-Paralos-main/styles/hln-ui-system-v5.css"), expected)
  assert.equal(
    read("../../artist-Paralos-main/styles/v5-plugins.bundle.js"),
    read("dist/v5-plugins.bundle.js"),
  )
  for (const f of ["index.js", "index.d.ts", "chord.js", "vector.js", "palette.mjs", "springs.mjs"]) {
    assert.equal(read("dist/" + f), read("src/" + f), f + " must mirror src")
  }
})

// ------------------------------------------------------------------ 工作台接线

test("v5 is wired into the Paralos workbench", () => {
  const html = read("../../artist-Paralos-main/index.html")
  const appJs = read("../../artist-Paralos-main/app.js")
  const demoCss = read("../../artist-Paralos-main/styles/demo.css")

  assert.ok(html.includes('data-ui-version="v5"'), "missing v5 version switch")
  assert.ok(html.includes('id="demo-layout-v5"'), "missing v5 showcase layout")
  assert.ok(html.includes('id="v5-vector-stage"'), "missing vector stage surface")
  assert.ok(html.includes('id="v5-solver-stage"'), "missing solver surface")
  assert.ok(html.includes('id="v5-plugin-rack"'), "missing plugin rack surface")
  assert.ok(html.includes("styles/v5-plugins.bundle.js"), "plugin bundle must be loaded")

  assert.ok(appJs.includes('"v5"'), "app.js must register v5")
  assert.ok(appJs.includes("bindV5Controls"), "app.js must bind v5 controls")
  assert.ok(demoCss.includes('[data-showcase-view="v5"]'), "demo.css must gate the v5 showcase")
})
