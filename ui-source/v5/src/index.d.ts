// ProjectHLN UI System v5 "Chord" — 类型声明 (index.d.ts)

export type HlnV5Polarity = "light" | "dark"
export type HlnV5HarmonicMode = "triad" | "split" | "analogous" | "tetrad"

export interface HlnV5Seed {
  mode: HlnV5HarmonicMode
  baseHue: number
  polarity: HlnV5Polarity
  chroma?: number
  neutralChroma?: number
}

export interface HlnV5ThemeMeta {
  mode: HlnV5HarmonicMode
  modeLabel: string
  polarity: HlnV5Polarity
  baseHue: number
  hues: { accent: number; cool: number; warm: number }
  statusHues: Record<string, number>
  surfaces: string[]
  swatch: string
  accent: string
  cool: string
  warm: string
  fill: string
}

export interface HlnV5SolvedTheme {
  tokens: Record<string, string>
  meta: HlnV5ThemeMeta
}

export interface HlnV5ThemeEntry {
  id: string
  label: string
  mode: HlnV5HarmonicMode
  polarity: HlnV5Polarity
  baseHue: number
  swatch: string
  accent: string
  cool: string
  warm: string
  fill: string
  hues: { accent: number; cool: number; warm: number }
  tokens: Record<string, string>
}

export interface HlnV5Skin {
  id: string
  seed: HlnV5Seed
  tokens: Record<string, string>
  meta: HlnV5ThemeMeta
}

export interface HlnV5SpringSpec {
  id: string
  label: string
  stiffness: number
  damping: number
  mass: number
}

export interface HlnV5SpringLinear {
  css: string
  durationMs: number
  points: { t: number; v: number }[]
}

export interface HlnV5MotifPath {
  kind: "guide" | "primary" | "secondary" | "tertiary"
  d: string
}

export interface HlnV5Motif {
  viewBox: [number, number]
  paths: HlnV5MotifPath[]
}

export interface HlnV5StageStats {
  paths: number
  segments: number
  length: number
  motif: string
}

export interface HlnV5StageController {
  readonly stats: HlnV5StageStats
  update(next?: { motif?: string; params?: Record<string, number>; draw?: boolean }): HlnV5StageStats
  replay(): void
  destroy(): void
}

export declare const HLN_V5_VERSION: string
export declare const HLN_V5_THEMES: string[]
export declare const HLN_V5_THEME_REGISTRY: HlnV5ThemeEntry[]
export declare const HLN_V5_FONTS: { id: string; label: string }[]
export declare const HLN_V5_CJK_FONTS: string[]
export declare const HLN_V5_BG_PRESETS: { id: string; label: string; note: string }[]
export declare const HLN_V5_MOTION_VARIANTS: string[]
export declare const HLN_V5_SKIN_TOKENS: string[]
export declare const HLN_V5_DEFAULT: { theme: string; bg: string; font: string; motion: string }
export declare const HLN_V5_ICONS: Record<string, string>
export declare const HLN_V5_MOTIFS: string[]
export declare const HLN_V5_MOTIF_LABELS: Record<string, string>
export declare const HLN_V5: Record<string, unknown>

export declare const HARMONICS: Record<HlnV5HarmonicMode, { id: string; label: string; offsets: number[] }>
export declare const CONTRAST_TARGETS: Record<string, number>
export declare const SPRINGS: Record<string, HlnV5SpringSpec>

export declare function contrast(a: string, b: string): number
export declare function solveTheme(seed: HlnV5Seed): HlnV5SolvedTheme
export declare function validateSeed(seed: HlnV5Seed): true
export declare function springLinear(spec: HlnV5SpringSpec, samples?: number): HlnV5SpringLinear
export declare function springResponse(spec: HlnV5SpringSpec, t: number): number
export declare function buildMotif(kind: string, params?: Record<string, number>): HlnV5Motif
export declare function motifStats(kind: string, params?: Record<string, number>): { paths: number; segments: number }
export declare function mountChordStage(host: Element, options?: { motif?: string; params?: Record<string, number>; draw?: boolean }): HlnV5StageController
export declare function iconSvg(name: string, options?: { draw?: boolean; index?: number }): string

export declare function isHlnV5Theme(id: string): boolean
export declare function applyHlnV5Theme(id: string, root?: HTMLElement): string
export declare function solveChordPalette(seed: HlnV5Seed): HlnV5SolvedTheme
export declare function createHlnV5Skin(input: { id: string; seed: HlnV5Seed }): HlnV5Skin
export declare function applyHlnV5Skin(skin: HlnV5Skin, root?: HTMLElement): () => void
export declare function playHlnV5Motion(root: Element, variant?: string, preset?: string): number
export declare function hlnV5Flip(elements: Iterable<Element>, mutate: () => void, spring?: string): void
export declare function setV5RangeFill(input: HTMLInputElement): void
export declare function bindV5Ranges(root?: ParentNode): number
export declare function bindV5Tabs(root?: ParentNode): number
export declare function renderV5Progress(host: Element, value: number, total?: number): void
