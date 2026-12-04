// ProjectHLN UI System v5 "Chord" — 和谐配色求解器 (palette.mjs)
//
// 原则三「和谐配色」的实现：颜色不是手写常量。
// 每个主题只声明三件事——一个基色相、一种和弦关系、一个明暗极性——
// 其余全部色阶都在 OKLCH 空间里推导，并按对比度目标求解。
//
// 本模块是纯函数、无依赖，同时被两处使用：
//   1. build.mjs —— 生成 src/themes.css（内置主题）
//   2. 浏览器运行时 —— 「和弦色板求解器」实时生成任意主题

const D2R = Math.PI / 180
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
export const wrapHue = (h) => ((h % 360) + 360) % 360

/** 和弦关系：三个颜料色相相对基色相的偏移量（度） */
export const HARMONICS = {
  triad: { id: "triad", label: "三和弦 Triad", offsets: [0, 120, 240] },
  split: { id: "split", label: "分裂互补 Split", offsets: [0, 150, 210] },
  analogous: { id: "analogous", label: "邻近和弦 Analogous", offsets: [0, 32, -32] },
  tetrad: { id: "tetrad", label: "四和弦 Tetrad", offsets: [0, 90, 180] },
}

/** 语义色的固定色相锚点（保证 success/warning/danger/info 一眼可辨） */
export const STATUS_ANCHORS = { success: 150, warning: 78, danger: 27, info: 240 }

/** 对比度目标（WCAG 2.x 相对亮度比） */
export const CONTRAST_TARGETS = {
  text: 7.0,
  "text-muted": 5.5,
  "text-faint": 4.6,
  pigment: 4.6,
  status: 4.6,
  "on-fill": 4.6,
  focus: 4.6,
  "line-strong": 3.0,
  line: 1.6,
}

// ---------------------------------------------------------------- OKLCH → sRGB

function oklchToLinear(L, C, H) {
  const h = H * D2R
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ ** 3
  const m = m_ ** 3
  const s = s_ ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

const inGamut = (lin) => lin.every((v) => v >= -1e-4 && v <= 1 + 1e-4)
const encode = (v) => {
  const c = clamp(v, 0, 1)
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
}

function linearToHex(lin) {
  return (
    "#" +
    lin
      .map((v) =>
        Math.round(encode(v) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}

/**
 * OKLCH → #rrggbb。色域外时保持 L 与 H 不变、逐步降低 C，
 * 这样对比度只由亮度决定，求解器可以稳定地二分。
 */
export function toHex(L, C, H) {
  let c = C
  for (let i = 0; i < 48; i++) {
    const lin = oklchToLinear(L, c, H)
    if (inGamut(lin)) return linearToHex(lin)
    c *= 0.94
    if (c < 1e-4) break
  }
  return linearToHex(oklchToLinear(L, 0, H))
}

export function hexToLinear(hex) {
  const h = hex.replace("#", "")
  return [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
}

export function luminance(hex) {
  const [r, g, b] = hexToLinear(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/** OKLCH 空间内混合（色相走最短弧） */
export function mix(a, b, t) {
  const dh = ((b.H - a.H + 540) % 360) - 180
  return {
    L: a.L + (b.L - a.L) * t,
    C: a.C + (b.C - a.C) * t,
    H: wrapHue(a.H + dh * t),
  }
}

// ---------------------------------------------------------------- 求解器

/** 从设计意图 L 出发，沿 dir 方向走到「对所有底色都达标」为止 */
function ensureContrast(spec, surfaces, min, dir) {
  const s = { ...spec }
  for (let i = 0; i < 260; i++) {
    const hex = toHex(s.L, s.C, s.H)
    if (surfaces.every((bg) => contrast(hex, bg) >= min)) return { ...s, hex }
    s.L = clamp(s.L + dir * 0.004, 0.02, 0.995)
  }
  return { ...s, hex: toHex(s.L, s.C, s.H) }
}

/** 为一块填充色挑「上色文字」：在明/暗两种中性极值里取离设计意图最近的达标组合 */
function solveFillWithOn(spec, min, neutral) {
  const onLight = toHex(0.985, neutral.C * 0.5, neutral.H)
  const onDark = toHex(0.16, neutral.C * 0.5, neutral.H)
  let best = null
  for (const [on, pref] of [
    [onLight, -1],
    [onDark, 1],
  ]) {
    for (const dir of [pref, -pref]) {
      for (let i = 0; i < 160; i++) {
        const L = clamp(spec.L + dir * i * 0.004, 0.05, 0.97)
        const hex = toHex(L, spec.C, spec.H)
        if (contrast(hex, on) >= min) {
          const d = Math.abs(L - spec.L)
          if (!best || d < best.d) best = { d, L, hex, on }
          break
        }
      }
    }
  }
  return best ?? { d: 0, L: spec.L, hex: toHex(spec.L, spec.C, spec.H), on: onLight }
}

/** 色温打分：越接近 240°（蓝）越「冷」，用于把两个次要颜料分给 cool / warm 槽位 */
const coolness = (h) => Math.cos((wrapHue(h) - 240) * D2R)

const SURFACE_L = {
  light: { bg0: 0.955, bg1: 0.975, bg2: 0.995, bg3: 0.925 },
  dark: { bg0: 0.165, bg1: 0.205, bg2: 0.245, bg3: 0.125 },
}

const TEXT_INTENT = {
  light: { text: 0.2, "text-muted": 0.42, "text-faint": 0.52, dir: -1 },
  dark: { text: 0.96, "text-muted": 0.78, "text-faint": 0.66, dir: 1 },
}

const LINE_INTENT = {
  light: { line: 0.86, "line-strong": 0.62, dir: -1 },
  dark: { line: 0.34, "line-strong": 0.56, dir: 1 },
}

const FILL_L = { light: 0.48, dark: 0.78 }
const INK_L = { light: 0.44, dark: 0.8 }
const TINT_T = { light: 0.14, dark: 0.18 }

/**
 * 求解一套完整主题。
 * @param {{mode:string, baseHue:number, polarity:'light'|'dark', chroma:number, neutralChroma:number}} seed
 * @returns {{tokens:Record<string,string>, meta:object}}
 */
export function solveTheme(seed) {
  const harmonic = HARMONICS[seed.mode] ?? HARMONICS.triad
  const polarity = seed.polarity === "dark" ? "dark" : "light"
  const chroma = clamp(seed.chroma ?? 0.15, 0.04, 0.26)
  const nC = clamp(seed.neutralChroma ?? 0.012, 0, 0.05)
  const nH = wrapHue(seed.baseHue)

  const neutral = { L: 0.5, C: nC, H: nH }
  const S = SURFACE_L[polarity]

  // 1) 中性平面阶梯（全部带极轻微的基色相染色 —— 和谐的第一层）
  const bg = {
    0: toHex(S.bg0, nC, nH),
    1: toHex(S.bg1, nC, nH),
    2: toHex(S.bg2, nC * 0.7, nH),
    3: toHex(S.bg3, nC * 1.15, nH),
  }

  // 2) 三个颜料：accent 恒为基色相；cool / warm 按色温自动分配
  const hues = harmonic.offsets.map((o) => wrapHue(seed.baseHue + o))
  const rest = hues.slice(1).sort((a, b) => coolness(b) - coolness(a))
  const roles = { accent: hues[0], cool: rest[0], warm: rest[1] }

  // 3) 填充色 + 上色文字
  const fills = {}
  const inks = {}
  const tints = {}
  for (const [role, hue] of Object.entries(roles)) {
    const solved = solveFillWithOn(
      { L: FILL_L[polarity], C: chroma, H: hue },
      CONTRAST_TARGETS["on-fill"],
      neutral,
    )
    fills[role] = { hex: solved.hex, on: solved.on, spec: { L: solved.L, C: chroma, H: hue } }
  }

  // 4) 语义色：固定锚点 + 向基色相最多拉 10°（让它属于这个家族，但绝不失真）
  const status = {}
  for (const [name, anchor] of Object.entries(STATUS_ANCHORS)) {
    const pull = clamp(((nH - anchor + 540) % 360) - 180, -10, 10)
    const hue = wrapHue(anchor + pull)
    const solved = solveFillWithOn(
      { L: FILL_L[polarity], C: clamp(chroma * 0.92, 0.04, 0.24), H: hue },
      CONTRAST_TARGETS["on-fill"],
      neutral,
    )
    status[name] = { hex: solved.hex, on: solved.on, hue }
  }

  // 5) 平面晕染色（纯色，非透明度 —— 对比度可精确计算）
  const bg1Spec = { L: S.bg1, C: nC, H: nH }
  for (const [role, fill] of Object.entries(fills)) {
    tints[role] = toHex(...Object.values(mix(bg1Spec, fill.spec, TINT_T[polarity])))
  }

  const surfaces = [bg[0], bg[1], bg[2], bg[3], tints.accent, tints.cool, tints.warm]

  // 6) 文本三档
  const T = TEXT_INTENT[polarity]
  const textSpec = (L) => ({ L, C: nC * 0.6, H: nH })
  const text = {
    text: ensureContrast(textSpec(T.text), surfaces, CONTRAST_TARGETS.text, T.dir),
    "text-muted": ensureContrast(
      textSpec(T["text-muted"]),
      surfaces,
      CONTRAST_TARGETS["text-muted"],
      T.dir,
    ),
    "text-faint": ensureContrast(
      textSpec(T["text-faint"]),
      surfaces,
      CONTRAST_TARGETS["text-faint"],
      T.dir,
    ),
  }

  // 7) 颜料「墨色」—— 落在任何平面上都可读
  for (const [role, hue] of Object.entries(roles)) {
    inks[role] = ensureContrast(
      { L: INK_L[polarity], C: chroma * 0.9, H: hue },
      surfaces,
      CONTRAST_TARGETS.pigment,
      polarity === "light" ? -1 : 1,
    )
  }
  const statusInk = {}
  for (const [name, s] of Object.entries(status)) {
    statusInk[name] = ensureContrast(
      { L: INK_L[polarity], C: chroma * 0.85, H: s.hue },
      surfaces,
      CONTRAST_TARGETS.status,
      polarity === "light" ? -1 : 1,
    )
  }

  // 8) 线条（平面设计的结构线）
  const L = LINE_INTENT[polarity]
  const lineSurfaces = [bg[0], bg[1]]
  const line = ensureContrast({ L: L.line, C: nC, H: nH }, lineSurfaces, CONTRAST_TARGETS.line, L.dir)
  const lineStrong = ensureContrast(
    { L: L["line-strong"], C: nC * 1.4, H: nH },
    lineSurfaces,
    CONTRAST_TARGETS["line-strong"],
    L.dir,
  )

  const tokens = {
    "--hln-ui-bg-0": bg[0],
    "--hln-ui-bg-1": bg[1],
    "--hln-ui-bg-2": bg[2],
    "--hln-ui-bg-3": bg[3],
    "--hln-ui-line": line.hex,
    "--hln-ui-line-strong": lineStrong.hex,
    "--hln-ui-text": text.text.hex,
    "--hln-ui-text-muted": text["text-muted"].hex,
    "--hln-ui-text-faint": text["text-faint"].hex,
    "--hln-ui-accent": inks.accent.hex,
    "--hln-ui-accent-cool": inks.cool.hex,
    "--hln-ui-accent-warm": inks.warm.hex,
    "--hln-ui-accent-strong": inks.accent.hex,
    "--hln-v5-accent-fill": fills.accent.hex,
    "--hln-v5-cool-fill": fills.cool.hex,
    "--hln-v5-warm-fill": fills.warm.hex,
    "--hln-ui-on-accent": fills.accent.on,
    "--hln-v5-on-cool": fills.cool.on,
    "--hln-v5-on-warm": fills.warm.on,
    "--hln-v5-accent-tint": tints.accent,
    "--hln-v5-cool-tint": tints.cool,
    "--hln-v5-warm-tint": tints.warm,
    "--hln-ui-success": statusInk.success.hex,
    "--hln-ui-warning": statusInk.warning.hex,
    "--hln-ui-danger": statusInk.danger.hex,
    "--hln-ui-info": statusInk.info.hex,
    "--hln-ui-amber": statusInk.warning.hex,
    "--hln-v5-success-fill": status.success.hex,
    "--hln-v5-warning-fill": status.warning.hex,
    "--hln-v5-danger-fill": status.danger.hex,
    "--hln-v5-info-fill": status.info.hex,
    "--hln-v5-on-success": status.success.on,
    "--hln-v5-on-warning": status.warning.on,
    "--hln-v5-on-danger": status.danger.on,
    "--hln-v5-on-info": status.info.on,
    "--hln-ui-focus": inks.accent.hex,
    "--hln-ui-selection": tints.accent,

    // 宿主 chrome 引用的派生别名 —— 同样由求解器给出具体色值，
    // 不在 tokens.css 里用 var() 间接引用（宿主把 data-hln-theme 挂在 body 上，
    // :root 上的 var() 引用会锁死到默认主题）。
    "--hln-ui-panel-bg": bg[1],
    "--hln-ui-panel-highlight": line.hex,
    "--hln-ui-border": line.hex,
    "--hln-ui-button-border": lineStrong.hex,
    "--hln-ui-glass": bg[1],
    "--hln-ui-glass-soft": bg[1],
    "--hln-ui-glass-strong": bg[2],
    "--hln-ui-scrollbar-thumb": lineStrong.hex,
    "--hln-ui-scrollbar-thumb-hover": inks.accent.hex,
    "--hln-ui-focus-ring": inks.accent.hex,
  }

  return {
    tokens,
    meta: {
      mode: harmonic.id,
      modeLabel: harmonic.label,
      polarity,
      baseHue: wrapHue(seed.baseHue),
      hues: roles,
      statusHues: Object.fromEntries(Object.entries(status).map(([k, v]) => [k, v.hue])),
      surfaces,
      swatch: bg[0],
      accent: inks.accent.hex,
      cool: inks.cool.hex,
      warm: inks.warm.hex,
      fill: fills.accent.hex,
    },
  }
}

/** 校验一个种子是否合法（皮肤入口用） */
export function validateSeed(seed) {
  if (!seed || typeof seed !== "object") throw new TypeError("seed must be an object")
  if (!HARMONICS[seed.mode]) throw new TypeError(`unknown harmonic mode: ${seed.mode}`)
  if (!Number.isFinite(seed.baseHue)) throw new TypeError("baseHue must be a finite number")
  if (seed.polarity !== "light" && seed.polarity !== "dark") {
    throw new TypeError("polarity must be 'light' or 'dark'")
  }
  return true
}
