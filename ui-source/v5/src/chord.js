// ProjectHLN UI System v5 "Chord" — 引擎运行时 (chord.js)
//
// 主题不是写死的色表，而是「种子 → 求解」的结果：
// 这里把 palette.mjs 的求解器暴露给宿主，于是主题可以实时生成。

import { solveTheme, validateSeed, HARMONICS, CONTRAST_TARGETS, contrast } from "./palette.mjs"
import { HLN_V5_THEME_SEEDS, HLN_V5_DEFAULT_THEME } from "./themes.manifest.mjs"
import { SPRINGS, springLinear, springResponse } from "./springs.mjs"
import {
  HLN_V5_ICONS,
  HLN_V5_MOTIFS,
  HLN_V5_MOTIF_LABELS,
  buildMotif,
  motifStats,
  mountChordStage,
  iconSvg,
} from "./vector.js"

export const HLN_V5_VERSION = "5.0.0"

export const HLN_V5_THEMES = HLN_V5_THEME_SEEDS.map((s) => s.id)

export const HLN_V5_THEME_REGISTRY = HLN_V5_THEME_SEEDS.map((seed) => {
  const { tokens, meta } = solveTheme(seed)
  return {
    id: seed.id,
    label: seed.label,
    mode: seed.mode,
    polarity: seed.polarity,
    baseHue: seed.baseHue,
    swatch: meta.swatch,
    accent: meta.accent,
    cool: meta.cool,
    warm: meta.warm,
    fill: meta.fill,
    hues: meta.hues,
    tokens,
  }
})

export const HLN_V5_FONTS = [
  { id: "geometric", label: "几何黑 · Geometric" },
  { id: "grotesque", label: "兰亭黑 · Grotesque" },
  { id: "editorial", label: "人文宋 · Editorial" },
  { id: "display", label: "凝练黑 · Display" },
  { id: "technical", label: "工程黑 · Technical" },
  { id: "label", label: "铭牌体 · Label" },
  { id: "fangsong", label: "清仿宋 · FangSong" },
]

export const HLN_V5_CJK_FONTS = ["hei", "display", "song", "kai", "mono", "fangsong", "auto"]

export const HLN_V5_BG_PRESETS = [
  { id: "chord-lattice", label: "Chord Lattice", note: "48px 十字准星点阵" },
  { id: "chord-rules", label: "Chord Rules", note: "32px 水平细线" },
  { id: "chord-hatch", label: "Chord Hatch", note: "16px 45° 斜线" },
  { id: "chord-dots", label: "Chord Dots", note: "24px 圆点阵" },
  { id: "chord-quiet", label: "Quiet Matte", note: "无纹样" },
]

export const HLN_V5_MOTION_VARIANTS = [
  "chord-rise",
  "chord-settle",
  "chord-pop",
  "chord-wipe",
  "chord-slide-left",
  "chord-slide-right",
  "chord-type",
  "chord-draw",
]

export const HLN_V5_SKIN_TOKENS = Object.keys(HLN_V5_THEME_REGISTRY[0].tokens)

export const HLN_V5_DEFAULT = {
  theme: HLN_V5_DEFAULT_THEME,
  bg: "chord-lattice",
  font: "geometric",
  motion: "chord-settle",
}

export function isHlnV5Theme(id) {
  return HLN_V5_THEMES.includes(id)
}

/** 切换内置主题：只改 data-hln-theme，色值全部来自生成的 themes.css */
export function applyHlnV5Theme(id, root = document.body) {
  if (!isHlnV5Theme(id)) throw new TypeError(`unknown v5 theme: ${id}`)
  root.dataset.hlnTheme = id
  root.dataset.theme = id
  return id
}

/** 实时求解一套配色（展台「和弦色板求解器」用） */
export function solveChordPalette(seed) {
  validateSeed(seed)
  return solveTheme(seed)
}

/** 由种子创建皮肤：v5 的皮肤是「种子」，不是色值表 */
export function createHlnV5Skin(input) {
  if (!input || typeof input !== "object") throw new TypeError("skin must be an object")
  if (typeof input.id !== "string" || !/^[a-z0-9][a-z0-9-]{1,40}$/.test(input.id)) {
    throw new TypeError("skin id must match /^[a-z0-9][a-z0-9-]{1,40}$/")
  }
  const { tokens, meta } = solveChordPalette(input.seed)
  return { id: input.id, seed: { ...input.seed }, tokens, meta }
}

/** 把皮肤令牌写到宿主根上，返回清理函数 */
export function applyHlnV5Skin(skin, root = document.body) {
  if (!skin || typeof skin.tokens !== "object") throw new TypeError("skin.tokens must be an object")
  const applied = []
  for (const [name, value] of Object.entries(skin.tokens)) {
    root.style.setProperty(name, value)
    applied.push(name)
  }
  root.dataset.hlnSkin = skin.id
  return () => {
    applied.forEach((name) => root.style.removeProperty(name))
    delete root.dataset.hlnSkin
  }
}

/** 播放一次入场动效（与宿主 playMotion 的属性契约一致） */
export function playHlnV5Motion(root, variant = HLN_V5_DEFAULT.motion, preset = "panel") {
  if (!root) return 0
  const selector = `[data-hln-motion="${preset}"]`
  const elements = root.matches?.(selector) ? [root] : [...root.querySelectorAll(selector)]
  elements.forEach((element, index) => {
    element.style.setProperty("--hln-ui-motion-index", String(index))
    delete element.dataset.hlnMotionState
    delete element.dataset.hlnMotionVariant
    void element.offsetWidth
    element.dataset.hlnMotionState = "enter"
    element.dataset.hlnMotionVariant = variant
  })
  return elements.length
}

/** 布局变化时的弹簧位移动画（FLIP） */
export function hlnV5Flip(elements, mutate, spring = "snappy") {
  const list = [...elements]
  const before = new Map(list.map((el) => [el, el.getBoundingClientRect()]))
  mutate()
  const { css, durationMs } = springLinear(SPRINGS[spring] ?? SPRINGS.snappy)
  list.forEach((el) => {
    const a = before.get(el)
    const b = el.getBoundingClientRect()
    const dx = a.left - b.left
    const dy = a.top - b.top
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return
    el.animate(
      [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
      { duration: durationMs, easing: css },
    )
  })
}

/** 让滑杆的填充条跟随当前值（用 transform: scaleX，不触发布局） */
export function setV5RangeFill(input) {
  if (!input) return
  const min = Number(input.min || 0)
  const max = Number(input.max || 100)
  const value = Number(input.value || 0)
  const scale = max === min ? 0 : (value - min) / (max - min)
  const host = input.closest(".hln-v5-slider") ?? input
  host.style.setProperty("--v5-scale", scale.toFixed(4))
}

export function bindV5Ranges(root = document) {
  const inputs = [...root.querySelectorAll(".hln-v5-slider input[type='range']")]
  inputs.forEach((input) => {
    setV5RangeFill(input)
    input.addEventListener("input", () => setV5RangeFill(input))
  })
  return inputs.length
}

/** 标签页：选中态 + 弹簧游标 */
export function bindV5Tabs(root = document) {
  const groups = [...root.querySelectorAll(".hln-v5-tabs")]
  groups.forEach((tabs) => {
    let indicator = tabs.querySelector(".hln-v5-tabs__indicator")
    if (!indicator) {
      indicator = document.createElement("span")
      indicator.className = "hln-v5-tabs__indicator"
      indicator.setAttribute("aria-hidden", "true")
      tabs.append(indicator)
    }
    const move = (tab) => {
      const parentRect = tabs.getBoundingClientRect()
      const rect = tab.getBoundingClientRect()
      indicator.style.transform = `translateX(${(rect.left - parentRect.left).toFixed(2)}px) scaleX(${rect.width.toFixed(2)})`
    }
    const tabsInGroup = [...tabs.querySelectorAll(".hln-v5-tabs__tab")]
    tabsInGroup.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabsInGroup.forEach((t) => {
          t.dataset.active = String(t === tab)
          t.setAttribute("aria-selected", String(t === tab))
        })
        move(tab)
      })
    })
    const active = tabsInGroup.find((t) => t.dataset.active === "true") ?? tabsInGroup[0]
    if (active) move(active)
  })
  return groups.length
}

/** 分段进度条：把 [0,total) 渲染成 total 个平面小格 */
export function renderV5Progress(host, value, total = 20) {
  if (!host) return
  const count = Math.max(1, Math.round(total))
  const on = Math.max(0, Math.min(count, Math.round(value)))
  host.textContent = ""
  for (let i = 0; i < count; i++) {
    const seg = document.createElement("i")
    seg.className = "hln-v5-progress__seg"
    seg.dataset.on = String(i < on)
    host.append(seg)
  }
  host.setAttribute("role", "progressbar")
  host.setAttribute("aria-valuemin", "0")
  host.setAttribute("aria-valuemax", String(count))
  host.setAttribute("aria-valuenow", String(on))
}

/** 汇总导出：宿主脚本用 window.HLN_V5 访问 */
export const HLN_V5 = {
  version: HLN_V5_VERSION,
  themes: HLN_V5_THEMES,
  registry: HLN_V5_THEME_REGISTRY,
  fonts: HLN_V5_FONTS,
  cjkFonts: HLN_V5_CJK_FONTS,
  bgPresets: HLN_V5_BG_PRESETS,
  motionVariants: HLN_V5_MOTION_VARIANTS,
  skinTokens: HLN_V5_SKIN_TOKENS,
  defaults: HLN_V5_DEFAULT,
  harmonics: HARMONICS,
  contrastTargets: CONTRAST_TARGETS,
  contrast,
  springs: SPRINGS,
  springLinear,
  springResponse,
  icons: HLN_V5_ICONS,
  motifs: HLN_V5_MOTIFS,
  motifLabels: HLN_V5_MOTIF_LABELS,
  buildMotif,
  motifStats,
  mountChordStage,
  iconSvg,
  isTheme: isHlnV5Theme,
  applyTheme: applyHlnV5Theme,
  solvePalette: solveChordPalette,
  createSkin: createHlnV5Skin,
  applySkin: applyHlnV5Skin,
  playMotion: playHlnV5Motion,
  flip: hlnV5Flip,
  setRangeFill: setV5RangeFill,
  bindRanges: bindV5Ranges,
  bindTabs: bindV5Tabs,
  renderProgress: renderV5Progress,
}

export {
  HARMONICS,
  CONTRAST_TARGETS,
  contrast,
  solveTheme,
  validateSeed,
  SPRINGS,
  springLinear,
  springResponse,
  HLN_V5_ICONS,
  HLN_V5_MOTIFS,
  HLN_V5_MOTIF_LABELS,
  buildMotif,
  motifStats,
  mountChordStage,
  iconSvg,
}
