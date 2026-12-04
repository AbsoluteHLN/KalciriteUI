// ProjectHLN UI System v4.3 - Vector Construct Contract Tests
import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  HLN_V43_VERSION,
  HLN_V43_THEMES,
  HLN_V43_THEME_REGISTRY,
  HLN_V43_BUTTON_SHAPES,
  HLN_V43_BUTTON_VARIANTS,
  HLN_V43_PANEL_PRESETS,
  HLN_V43_SKIN_TOKENS,
  isHlnV43Theme,
  createHlnSkin,
} from "./dist/index.js"

const require = createRequire(import.meta.url)
const Ajv2020 = require("E:/dependency-cache/shared/pnpm-virtual/ajv@8.20.0/node_modules/ajv/dist/2020.js")

const Q = String.fromCharCode(34)
const v43 = dirname(fileURLToPath(import.meta.url))
const read = (rel) => readFileSync(join(v43, rel), "utf8")

const THEMES = [
  "construct-endfield",
  "construct-rhodes",
  "construct-neon-noir",
  "construct-cyber-lime",
  "construct-obsidian-copper",
  "construct-deep-aegir",
  "construct-babel-violet",
  "construct-bauhaus",
  "construct-matcha-clay",
  "construct-klein-ivory",
  "construct-risograph",
  "construct-rhine-lab",
  "construct-kyoto-indigo",
  "construct-sandstone",
]

test("v4.3 runtime registry exposes 14 three-pigment themes and preset catalogs", () => {
  assert.equal(HLN_V43_VERSION, "4.3.0")
  assert.deepEqual([...HLN_V43_THEMES], THEMES)
  assert.equal(HLN_V43_THEME_REGISTRY.length, 14)
  assert.equal(HLN_V43_BUTTON_SHAPES.length, 7)
  assert.equal(HLN_V43_BUTTON_VARIANTS.length, 9)
  assert.equal(HLN_V43_PANEL_PRESETS.length, 7)
  assert.ok(isHlnV43Theme("construct-bauhaus"))
  assert.ok(!isHlnV43Theme("atelier-limestone"))
})

test("v4.3 all 14 themes & 3 pigments clear WCAG AA (>= 4.5:1) across surfaces", () => {
  const css = read("src/themes.css")
  const hex2rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
  const lin = (v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  const ratio = (a, b) => {
    const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
    return (l1 + 0.05) / (l2 + 0.05)
  }
  const mix = (fg, bg, pct) => fg.map((v, i) => v * pct + bg[i] * (1 - pct))

  for (const meta of HLN_V43_THEME_REGISTRY) {
    const start = css.indexOf("data-hln-theme=" + Q + meta.id + Q)
    assert.notEqual(start, -1, "missing theme " + meta.id)
    const block = css.slice(start, css.indexOf("}", start))
    const pick = (name) => {
      const v = block.match(new RegExp(name + ":\\s*(#[0-9a-fA-F]{6})"))?.[1]
      assert.ok(v, meta.id + " missing " + name)
      return hex2rgb(v.slice(1))
    }

    const bg0 = pick("--hln-ui-bg-0")
    const bg1 = pick("--hln-ui-bg-1")
    const bg2 = pick("--hln-ui-bg-2")
    const accent = pick("--hln-ui-accent")
    const cool = pick("--hln-ui-accent-cool")
    const warm = pick("--hln-ui-accent-warm")
    const onAccent = pick("--hln-ui-on-accent")
    const wash = (pct) => mix(accent, bg2, pct)
    const chip = (tone) => mix(tone, bg2, 0.08)

    for (const [label, fg, surfaces] of [
      ["text-faint", pick("--hln-ui-text-faint"), [bg0, bg1, bg2, wash(0.08)]],
      ["text-muted", pick("--hln-ui-text-muted"), [bg0, bg1, bg2]],
      ["text", pick("--hln-ui-text"), [bg0, bg1, bg2, wash(0.12)]],
      ["accent", accent, [bg0, bg1, bg2, wash(0.1), chip(accent)]],
      ["accent-cool", cool, [bg0, bg1, bg2, chip(cool)]],
      ["accent-warm", warm, [bg0, bg1, bg2, chip(warm)]],
      ["success", pick("--hln-ui-success"), [bg0, bg1, bg2]],
      ["warning", pick("--hln-ui-warning"), [bg0, bg1, bg2]],
      ["danger", pick("--hln-ui-danger"), [bg0, bg1, bg2]],
      ["on-accent", onAccent, [accent, cool, warm]],
    ]) {
      for (const bg of surfaces) {
        const r = ratio(fg, bg)
        assert.ok(r >= 4.5, `${meta.id} ${label} contrast ${r.toFixed(2)}:1 < 4.5:1`)
      }
    }
  }
})

test("v4.3 plugins.manifest.json conforms strictly to kalcirite.workbench/1 schema", () => {
  const schema = JSON.parse(readFileSync("E:/KalciriteTools/contracts/workbench-plugin.schema.json", "utf8"))
  const manifests = JSON.parse(read("plugins.manifest.json"))
  assert.equal(manifests.length, 3)

  const ajv = new Ajv2020({ allErrors: true })
  const validate = ajv.compile(schema)
  for (const manifest of manifests) {
    const ok = validate(manifest)
    assert.ok(ok, `Manifest ${manifest.id} failed schema: ${JSON.stringify(validate.errors)}`)
  }
})

test("v4.3 keeps zero node_modules payload inside KalciriteUI", () => {
  assert.ok(!existsSync(join(v43, "node_modules")), "v4.3 must not hold local node_modules")
  assert.ok(!existsSync(join(v43, "../../node_modules")), "repo root must not hold local node_modules")
  assert.ok(!existsSync(join(v43, "../../artist-Paralos-main/node_modules")), "workbench must not hold node_modules")
})

test("v4.3 dist mirrors source and syncs byte-identically to Paralos", () => {
  const expected =
    "/* ProjectHLN UI System v4.3 - Vector Construct: Endfield x Swiss Graphic x Parametric Vector. Generated by v4.3/build.mjs. */\n" +
    ["tokens.css", "themes.css", "base.css", "construct.css"].map((f) => read("src/" + f)).join("\n")

  assert.equal(read("dist/hln-ui-system-v4.3.css"), expected)
  assert.equal(read("../../artist-Paralos-main/styles/hln-ui-system-v4.3.css"), expected)
  assert.equal(
    read("../../artist-Paralos-main/styles/v43-plugins.bundle.js"),
    read("dist/v43-plugins.bundle.js"),
  )
})

test("v4.3 honours DOM contract, preset matrix, reduced motion, and Paralos wiring", () => {
  const base = read("src/base.css")
  const construct = read("src/construct.css")
  const html = read("../../artist-Paralos-main/index.html")
  const appJs = read("../../artist-Paralos-main/app.js")

  for (const attr of [
    "data-hln-ui-root",
    "data-hln-ui-bar",
    "data-hln-ui-surface",
    "data-hln-ui-scroll",
    "data-hln-ui-resize-handle",
    "data-hln-ui-control",
    "data-hln-ui-field",
  ]) {
    assert.ok(base.includes(attr), "missing " + attr)
  }
  for (const shape of HLN_V43_BUTTON_SHAPES) {
    assert.ok(base.includes(`data-btn-shape="${shape.id}"`), "missing button shape " + shape.id)
    assert.ok(html.includes(`data-v43-shape-pick="${shape.id}"`), "missing UI picker " + shape.id)
  }
  for (const variant of HLN_V43_BUTTON_VARIANTS) {
    assert.ok(base.includes(`data-variant="${variant}"`), "missing variant " + variant)
  }
  for (const preset of HLN_V43_PANEL_PRESETS) {
    if (preset.id !== "tactical-bracket") {
      assert.ok(construct.includes(`data-panel-preset="${preset.id}"`), "missing panel preset " + preset.id)
    }
    assert.ok(html.includes(`data-v43-panel-preset="${preset.id}"`), "missing panel UI trigger " + preset.id)
  }

  assert.ok(base.includes("prefers-reduced-motion"))
  assert.ok(html.includes('id="demo-layout-v43"'))
  assert.ok(html.includes('id="v43-palette-strip"'))
  assert.ok(html.includes('data-v43-vec-mode="rose"'))
  assert.ok(appJs.includes("themesV43") && appJs.includes("bindV43Controls"))

  assert.ok(HLN_V43_SKIN_TOKENS.includes("--hln-ui-accent-warm"))
  const skin = createHlnSkin({
    id: "bauhaus-test",
    tokens: { "--hln-ui-accent": "#b8251e", "--hln-ui-accent-warm": "#825b00" },
  })
  assert.equal(skin.id, "bauhaus-test")
  assert.throws(() => createHlnSkin({ id: "bad!", tokens: {} }), TypeError)
})
