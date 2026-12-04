// ProjectHLN UI System v4.3 - Vector Construct Runtime (index.js)
export const HLN_V43_VERSION = "4.3.0"

export const HLN_V43_THEMES = Object.freeze([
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
])

export const HLN_V43_THEME_REGISTRY = Object.freeze([
  {
    id: "construct-endfield",
    label: "终末地工业 Endfield",
    colorScheme: "dark",
    swatch: "#12171f",
    accent: "#f2cb05",
    accentCool: "#38d9f5",
    accentWarm: "#ff8c42",
    category: "construct-tactical",
  },
  {
    id: "construct-rhodes",
    label: "罗德岛终端 Rhodes",
    colorScheme: "dark",
    swatch: "#131c24",
    accent: "#2de2e6",
    accentCool: "#6ca8ff",
    accentWarm: "#ff7b7b",
    category: "construct-tactical",
  },
  {
    id: "construct-neon-noir",
    label: "霓虹黑色电影 Neon Noir",
    colorScheme: "dark",
    swatch: "#151224",
    accent: "#ff3d9a",
    accentCool: "#42f2f5",
    accentWarm: "#ffd166",
    category: "construct-neon",
  },
  {
    id: "construct-cyber-lime",
    label: "酸性机能 Cyber Lime",
    colorScheme: "dark",
    swatch: "#141a12",
    accent: "#c2ff33",
    accentCool: "#38e8d9",
    accentWarm: "#ff8f40",
    category: "construct-neon",
  },
  {
    id: "construct-obsidian-copper",
    label: "黑曜石赤铜 Obsidian Copper",
    colorScheme: "dark",
    swatch: "#1a1412",
    accent: "#f59e6c",
    accentCool: "#5ce1e6",
    accentWarm: "#f5cb5c",
    category: "construct-mineral",
  },
  {
    id: "construct-deep-aegir",
    label: "深海阿戈尔 Aegir",
    colorScheme: "dark",
    swatch: "#0e1f26",
    accent: "#2ee6b8",
    accentCool: "#6eb5ff",
    accentWarm: "#f5b841",
    category: "construct-tactical",
  },
  {
    id: "construct-babel-violet",
    label: "巴别塔虚空 Babel",
    colorScheme: "dark",
    swatch: "#171322",
    accent: "#c490ff",
    accentCool: "#56e0d8",
    accentWarm: "#ff9b71",
    category: "construct-tactical",
  },
  {
    id: "construct-bauhaus",
    label: "包豪斯三原色 Bauhaus",
    colorScheme: "light",
    swatch: "#fffdf7",
    accent: "#9e1c16",
    accentCool: "#134c9c",
    accentWarm: "#734e00",
    category: "construct-graphic",
  },
  {
    id: "construct-matcha-clay",
    label: "抹茶陶土 Matcha Clay",
    colorScheme: "light",
    swatch: "#fafbf6",
    accent: "#28663d",
    accentCool: "#245c73",
    accentWarm: "#9c4727",
    category: "construct-mineral",
  },
  {
    id: "construct-klein-ivory",
    label: "克莱因象牙 Klein Ivory",
    colorScheme: "light",
    swatch: "#ffffff",
    accent: "#0037b8",
    accentCool: "#096678",
    accentWarm: "#ad3e12",
    category: "construct-graphic",
  },
  {
    id: "construct-risograph",
    label: "孔版印刷 Risograph",
    colorScheme: "light",
    swatch: "#ffffff",
    accent: "#a81450",
    accentCool: "#0e5ba8",
    accentWarm: "#0c6e58",
    category: "construct-graphic",
  },
  {
    id: "construct-rhine-lab",
    label: "莱茵生命 Rhine Lab",
    colorScheme: "light",
    swatch: "#fcfefd",
    accent: "#0a624a",
    accentCool: "#1d58b8",
    accentWarm: "#9e490e",
    category: "construct-graphic",
  },
  {
    id: "construct-kyoto-indigo",
    label: "京蓝和纸 Kyoto Indigo",
    colorScheme: "light",
    swatch: "#fcfcfa",
    accent: "#23447d",
    accentCool: "#12696b",
    accentWarm: "#a63d2b",
    category: "construct-mineral",
  },
  {
    id: "construct-sandstone",
    label: "拉特兰砂岩 Sandstone",
    colorScheme: "light",
    swatch: "#fffdf9",
    accent: "#854d07",
    accentCool: "#24578a",
    accentWarm: "#963526",
    category: "construct-mineral",
  },
])

export const HLN_V43_BUTTON_SHAPES = Object.freeze([
  { id: "chamfer", label: "45° 工业切角 Chamfer" },
  { id: "bracket", label: "战术双括弧 Bracket" },
  { id: "pill", label: "极简胶囊 Pill" },
  { id: "soft", label: "微圆角键帽 Soft" },
  { id: "sharp", label: "瑞士直角 Sharp" },
  { id: "tag-cut", label: "定向燕尾切 Tag Cut" },
  { id: "bevel", label: "八角倒角 Bevel" },
])

export const HLN_V43_BUTTON_VARIANTS = Object.freeze([
  "accent",
  "cool",
  "tertiary",
  "gradient",
  "outline",
  "wire",
  "wash",
  "ghost",
  "danger",
])

export const HLN_V43_PANEL_PRESETS = Object.freeze([
  { id: "tactical-bracket", label: "战术直角括弧 Tactical" },
  { id: "swiss-editorial", label: "瑞士平面版式 Swiss" },
  { id: "vector-frame", label: "矢量双框 Vector Frame" },
  { id: "chamfer-hull", label: "装甲切角舱 Chamfer Hull" },
  { id: "tactile-paper", label: "厚卡版画硬影 Paper Block" },
  { id: "neon-stripe", label: "霓虹侧条 Neon Stripe" },
  { id: "blueprint-wire", label: "蓝图虚线框 Blueprint" },
])

export const HLN_V43_FONTS = Object.freeze([
  "geometric",
  "grotesque",
  "editorial",
  "display",
  "technical",
  "label",
  "fangsong",
])

export const HLN_V43_CJK_FONTS = Object.freeze([
  "auto",
  "hei",
  "display",
  "song",
  "kai",
  "mono",
  "fangsong",
])

export const HLN_V43_BG_PRESETS = Object.freeze([
  { id: "endfield-grid", label: "Endfield Grid", note: "48px tactical matrix" },
  { id: "rhodes-contour", label: "Rhodes Contour", note: "radial telemetry arcs" },
  { id: "swiss-poster-rule", label: "Swiss Poster Rule", note: "asymmetrical poster axes" },
  { id: "isometric-prism", label: "Isometric Prism", note: "30° vector triangulation" },
  { id: "hazard-datum", label: "Hazard Datum", note: "diagonal stencil field" },
  { id: "polar-cross", label: "Polar Cross", note: "concentric polar locus" },
  { id: "quiet", label: "Quiet Matte", note: "unornamented surface" },
])

export const HLN_V43_MOTION_VARIANTS = Object.freeze([
  "vector-lock",
  "chamfer-snap",
  "poster-drop",
  "horizon-wipe",
  "spring",
  "slide-left",
  "slide-right",
  "type-in",
])

export const HLN_V43_SKIN_TOKENS = Object.freeze([
  "--hln-ui-accent",
  "--hln-ui-accent-cool",
  "--hln-ui-accent-warm",
  "--hln-ui-on-accent",
  "--hln-ui-bg-0",
  "--hln-ui-bg-1",
  "--hln-ui-bg-2",
  "--hln-ui-panel-bg",
  "--hln-ui-text",
  "--hln-ui-text-muted",
  "--hln-ui-text-faint",
  "--hln-ui-line",
  "--hln-ui-line-strong",
  "--hln-ui-focus",
  "--hln-ui-success",
  "--hln-ui-warning",
  "--hln-ui-danger",
])

const SKIN_ID_PATTERN = /^[a-z0-9][a-z0-9-]{1,40}$/
const COLOR_PATTERN = /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|var\(--[a-z0-9-]+\))$/

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function isHlnV43Theme(value) {
  return typeof value === "string" && HLN_V43_THEMES.includes(value)
}

export function applyHlnV43Theme(root, themeId) {
  const resolved = isHlnV43Theme(themeId) ? themeId : HLN_V43_THEMES[0]
  if (root && root.dataset) {
    root.dataset.hlnTheme = resolved
    root.dataset.theme = resolved
  }
  return resolved
}

export function applyHlnV43CjkFont(root, cjkMode = "auto") {
  const resolved = HLN_V43_CJK_FONTS.includes(cjkMode) ? cjkMode : "auto"
  if (root && root.dataset) root.dataset.hlnCjkFont = resolved
  return resolved
}

export function applyHlnV43Font(root, fontId) {
  const resolved = HLN_V43_FONTS.includes(fontId) ? fontId : HLN_V43_FONTS[0]
  if (root && root.dataset) root.dataset.hlnFont = resolved
  return resolved
}

export function applyHlnV43Background(root, bgId) {
  const resolved = HLN_V43_BG_PRESETS.some((preset) => preset.id === bgId)
    ? bgId
    : HLN_V43_BG_PRESETS[0].id
  if (root && root.dataset) root.dataset.hlnBgMotion = resolved
  return resolved
}

export function playHlnMotion(scope, preset = "panel", variant = "vector-lock") {
  if (!scope || prefersReducedMotion()) return 0
  const selector = `[data-hln-motion="${preset}"]`
  const self = typeof scope.matches === "function" && scope.matches(selector) ? [scope] : []
  const children =
    typeof scope.querySelectorAll === "function" ? [...scope.querySelectorAll(selector)] : []
  const targets = [...self, ...children]
  targets.forEach((element, index) => {
    if (!element || !element.dataset) return
    element.style.setProperty("--hln-ui-motion-index", String(index))
    delete element.dataset.hlnMotionState
    delete element.dataset.hlnMotionVariant
    void element.offsetWidth
    element.dataset.hlnMotionState = "enter"
    if (variant && HLN_V43_MOTION_VARIANTS.includes(variant)) {
      element.dataset.hlnMotionVariant = variant
    }
  })
  return targets.length
}

export function hlnFlip(element) {
  if (!element || !element.style || prefersReducedMotion()) return
  const prevTransition = element.style.transition
  const prevTransform = element.style.transform
  element.style.transition = "transform 220ms var(--hln-ui-ease), opacity 220ms var(--hln-ui-ease)"
  element.style.transform = "translate3d(0, 0, 0)"
  void element.offsetWidth
  element.addEventListener(
    "transitionend",
    () => {
      element.style.transition = prevTransition
      element.style.transform = prevTransform
    },
    { once: true },
  )
}

export function createHlnSkin(skin) {
  if (!skin || typeof skin !== "object") {
    throw new TypeError("createHlnSkin expects { id, tokens }")
  }
  const { id, tokens } = skin
  if (typeof id !== "string" || !SKIN_ID_PATTERN.test(id)) {
    throw new TypeError("createHlnSkin: invalid skin id")
  }
  if (!tokens || typeof tokens !== "object" || Array.isArray(tokens)) {
    throw new TypeError("createHlnSkin: tokens must be a plain object")
  }
  const validated = {}
  for (const [key, value] of Object.entries(tokens)) {
    if (!HLN_V43_SKIN_TOKENS.includes(key)) {
      throw new TypeError(`createHlnSkin: token "${key}" is not allowlisted`)
    }
    if (typeof value !== "string" || !COLOR_PATTERN.test(value.trim())) {
      throw new TypeError(`createHlnSkin: token "${key}" has invalid colour`)
    }
    validated[key] = value.trim()
  }
  return Object.freeze({ id, tokens: Object.freeze(validated) })
}

export function applyHlnSkin(root, skin) {
  if (!root || !root.style) throw new TypeError("applyHlnSkin requires a host root element")
  const resolved = skin && skin.id && skin.tokens ? createHlnSkin(skin) : skin
  const previous = new Map()
  for (const [key, value] of Object.entries(resolved.tokens)) {
    previous.set(key, root.style.getPropertyValue(key))
    root.style.setProperty(key, value)
  }
  return () => {
    for (const [key, value] of previous.entries()) {
      if (value) root.style.setProperty(key, value)
      else root.style.removeProperty(key)
    }
  }
}
