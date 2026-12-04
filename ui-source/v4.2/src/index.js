// ProjectHLN UI System v4.2 - Atelier Runtime (index.js)
// Tactile Architectural Atelier edition. Dependency-free ES module.
// Safe to import in Node: every DOM access is guarded.

export const HLN_V42_VERSION = "4.2.0"

export const HLN_V42_THEMES = Object.freeze([
  "atelier-limestone",
  "atelier-celadon",
  "atelier-parchment",
  "atelier-mist",
  "atelier-obsidian",
  "atelier-cypress",
  "atelier-inkstone",
  "atelier-midnight",
])

export const HLN_V42_THEME_REGISTRY = Object.freeze([
  {
    id: "atelier-limestone",
    label: "石灰岩 Limestone",
    colorScheme: "light",
    swatch: "#fcfbf8",
    accent: "#214e78",
    accentCool: "#924227",
    category: "atelier-light",
  },
  {
    id: "atelier-celadon",
    label: "青瓷 Celadon",
    colorScheme: "light",
    swatch: "#f8fbf9",
    accent: "#1d6350",
    accentCool: "#943e23",
    category: "atelier-light",
  },
  {
    id: "atelier-parchment",
    label: "羊皮卷 Parchment",
    colorScheme: "light",
    swatch: "#fffcf5",
    accent: "#8e3b2e",
    accentCool: "#26626a",
    category: "atelier-light",
  },
  {
    id: "atelier-mist",
    label: "岚灰 Mist",
    colorScheme: "light",
    swatch: "#fafbfd",
    accent: "#36499b",
    accentCool: "#8a5214",
    category: "atelier-light",
  },
  {
    id: "atelier-obsidian",
    label: "曜石 Obsidian",
    colorScheme: "dark",
    swatch: "#1c1f24",
    accent: "#e0a94f",
    accentCool: "#6aa6d8",
    category: "atelier-dark",
  },
  {
    id: "atelier-cypress",
    label: "墨柏 Cypress",
    colorScheme: "dark",
    swatch: "#17201d",
    accent: "#d1b67a",
    accentCool: "#59b394",
    category: "atelier-dark",
  },
  {
    id: "atelier-inkstone",
    label: "端砚 Inkstone",
    colorScheme: "dark",
    swatch: "#1f1b24",
    accent: "#df9060",
    accentCool: "#9a8ed6",
    category: "atelier-dark",
  },
  {
    id: "atelier-midnight",
    label: "子夜 Midnight",
    colorScheme: "dark",
    swatch: "#171d26",
    accent: "#7da4e8",
    accentCool: "#55b09f",
    category: "atelier-dark",
  },
])

export const HLN_V42_FONTS = Object.freeze([
  "grotesque",
  "editorial",
  "display",
  "technical",
  "label",
  "fangsong",
])

export const HLN_V42_CJK_FONTS = Object.freeze([
  "auto",
  "hei",
  "display",
  "song",
  "kai",
  "mono",
  "fangsong",
])

export const HLN_V42_BG_PRESETS = Object.freeze([
  { id: "limestone-grain", label: "Limestone Grain", note: "mineral paper matte" },
  { id: "atelier-margin", label: "Atelier Margin", note: "double architectural rule" },
  { id: "pigment-wash", label: "Pigment Wash", note: "dual-tone ambient tint" },
  { id: "draft-rules", label: "Draft Rules", note: "28px editorial lines" },
  { id: "swiss-grid", label: "Swiss Grid", note: "48px modular baseline" },
  { id: "linen-weave", label: "Linen Weave", note: "fine cross-grain texture" },
  { id: "quiet", label: "Quiet Studio", note: "pure unornamented plane" },
])

export const HLN_V42_MOTION_VARIANTS = Object.freeze([
  "atelier-settle",
  "rise",
  "unfold",
  "spring",
  "slide-left",
  "slide-right",
  "type-in",
  "page-shift",
])

export const HLN_V42_SKIN_TOKENS = Object.freeze([
  "--hln-ui-accent",
  "--hln-ui-accent-cool",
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

export function isHlnV42Theme(value) {
  return typeof value === "string" && HLN_V42_THEMES.includes(value)
}

export function applyHlnV42Theme(root, themeId) {
  const resolved = isHlnV42Theme(themeId) ? themeId : HLN_V42_THEMES[0]
  if (root && root.dataset) {
    root.dataset.hlnTheme = resolved
    root.dataset.theme = resolved
  }
  return resolved
}

export function applyHlnV42CjkFont(root, cjkMode = "auto") {
  const resolved = HLN_V42_CJK_FONTS.includes(cjkMode) ? cjkMode : "auto"
  if (root && root.dataset) {
    root.dataset.hlnCjkFont = resolved
  }
  return resolved
}

export function applyHlnV42Font(root, fontId) {
  const resolved = HLN_V42_FONTS.includes(fontId) ? fontId : HLN_V42_FONTS[0]
  if (root && root.dataset) {
    root.dataset.hlnFont = resolved
  }
  return resolved
}

export function applyHlnV42Background(root, bgId) {
  const resolved = HLN_V42_BG_PRESETS.some((preset) => preset.id === bgId)
    ? bgId
    : HLN_V42_BG_PRESETS[0].id
  if (root && root.dataset) {
    root.dataset.hlnBgMotion = resolved
  }
  return resolved
}

function collectMotionTargets(scope, preset) {
  if (!scope) return []
  const selector = `[data-hln-motion="${preset}"]`
  const self = typeof scope.matches === "function" && scope.matches(selector) ? [scope] : []
  const children =
    typeof scope.querySelectorAll === "function" ? [...scope.querySelectorAll(selector)] : []
  return [...self, ...children]
}

export function playHlnMotion(scope, preset = "panel", variant = "atelier-settle") {
  if (prefersReducedMotion()) return 0
  const targets = collectMotionTargets(scope, preset)
  targets.forEach((element, index) => {
    if (!element || !element.dataset) return
    element.style.setProperty("--hln-ui-motion-index", String(index))
    delete element.dataset.hlnMotionState
    delete element.dataset.hlnMotionVariant
    void element.offsetWidth
    element.dataset.hlnMotionState = "enter"
    if (variant && HLN_V42_MOTION_VARIANTS.includes(variant)) {
      element.dataset.hlnMotionVariant = variant
    }
  })
  return targets.length
}

export function hlnFlip(element) {
  if (!element || !element.style || prefersReducedMotion()) return
  const previousTransition = element.style.transition
  const previousTransform = element.style.transform
  element.style.transition = "transform 220ms var(--hln-ui-ease), opacity 220ms var(--hln-ui-ease)"
  element.style.transform = "translate3d(0, 0, 0)"
  void element.offsetWidth
  const restore = () => {
    element.style.transition = previousTransition
    element.style.transform = previousTransform
    element.removeEventListener("transitionend", restore)
  }
  element.addEventListener("transitionend", restore, { once: true })
}

export function createHlnSkin(skin) {
  if (!skin || typeof skin !== "object") {
    throw new TypeError("createHlnSkin expects a skin object with { id, tokens }")
  }
  const { id, tokens } = skin
  if (typeof id !== "string" || !SKIN_ID_PATTERN.test(id)) {
    throw new TypeError("createHlnSkin: skin id must match /^[a-z0-9][a-z0-9-]{1,40}$/")
  }
  if (!tokens || typeof tokens !== "object" || Array.isArray(tokens)) {
    throw new TypeError("createHlnSkin: skin tokens must be a plain object")
  }
  const validated = {}
  for (const [key, value] of Object.entries(tokens)) {
    if (!HLN_V42_SKIN_TOKENS.includes(key)) {
      throw new TypeError(`createHlnSkin: token "${key}" is not allowlisted`)
    }
    if (typeof value !== "string" || !COLOR_PATTERN.test(value.trim())) {
      throw new TypeError(`createHlnSkin: token "${key}" has an invalid colour value`)
    }
    validated[key] = value.trim()
  }
  return Object.freeze({ id, tokens: Object.freeze(validated) })
}

export function applyHlnSkin(root, skin) {
  if (!root || !root.style) {
    throw new TypeError("applyHlnSkin requires a host root element")
  }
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
