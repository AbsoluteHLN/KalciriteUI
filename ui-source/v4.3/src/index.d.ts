export declare const HLN_V43_VERSION: "4.3.0"
export type HlnV43ThemeId =
  | "construct-endfield"
  | "construct-rhodes"
  | "construct-neon-noir"
  | "construct-cyber-lime"
  | "construct-obsidian-copper"
  | "construct-deep-aegir"
  | "construct-babel-violet"
  | "construct-bauhaus"
  | "construct-matcha-clay"
  | "construct-klein-ivory"
  | "construct-risograph"
  | "construct-rhine-lab"
  | "construct-kyoto-indigo"
  | "construct-sandstone"

export type HlnV43ButtonShape =
  | "chamfer"
  | "bracket"
  | "pill"
  | "soft"
  | "sharp"
  | "tag-cut"
  | "bevel"

export type HlnV43ButtonVariant =
  | "accent"
  | "cool"
  | "tertiary"
  | "gradient"
  | "outline"
  | "wire"
  | "wash"
  | "ghost"
  | "danger"

export type HlnV43PanelPresetId =
  | "tactical-bracket"
  | "swiss-editorial"
  | "vector-frame"
  | "chamfer-hull"
  | "tactile-paper"
  | "neon-stripe"
  | "blueprint-wire"

export type HlnV43FontId =
  | "geometric"
  | "grotesque"
  | "editorial"
  | "display"
  | "technical"
  | "label"
  | "fangsong"

export type HlnV43CjkFontId = "auto" | "hei" | "display" | "song" | "kai" | "mono" | "fangsong"

export type HlnV43MotionVariant =
  | "vector-lock"
  | "chamfer-snap"
  | "poster-drop"
  | "horizon-wipe"
  | "spring"
  | "slide-left"
  | "slide-right"
  | "type-in"

export interface HlnV43ThemeMeta {
  id: HlnV43ThemeId
  label: string
  colorScheme: "dark" | "light"
  swatch: string
  accent: string
  accentCool: string
  accentWarm: string
  category: "construct-tactical" | "construct-neon" | "construct-mineral" | "construct-graphic"
}

export interface HlnV43LabeledPreset<T extends string = string> {
  id: T
  label: string
}

export interface HlnV43BackgroundPreset {
  id: string
  label: string
  note: string
}

export interface HlnV43Skin {
  readonly id: string
  readonly tokens: Readonly<Record<string, string>>
}

export declare const HLN_V43_THEMES: readonly HlnV43ThemeId[]
export declare const HLN_V43_THEME_REGISTRY: readonly HlnV43ThemeMeta[]
export declare const HLN_V43_BUTTON_SHAPES: readonly HlnV43LabeledPreset<HlnV43ButtonShape>[]
export declare const HLN_V43_BUTTON_VARIANTS: readonly HlnV43ButtonVariant[]
export declare const HLN_V43_PANEL_PRESETS: readonly HlnV43LabeledPreset<HlnV43PanelPresetId>[]
export declare const HLN_V43_FONTS: readonly HlnV43FontId[]
export declare const HLN_V43_CJK_FONTS: readonly HlnV43CjkFontId[]
export declare const HLN_V43_BG_PRESETS: readonly HlnV43BackgroundPreset[]
export declare const HLN_V43_MOTION_VARIANTS: readonly HlnV43MotionVariant[]
export declare const HLN_V43_SKIN_TOKENS: readonly string[]

export declare function isHlnV43Theme(value: unknown): value is HlnV43ThemeId
export declare function applyHlnV43Theme(root: HTMLElement | { dataset?: DOMStringMap }, themeId?: string): HlnV43ThemeId
export declare function applyHlnV43CjkFont(root: HTMLElement | { dataset?: DOMStringMap }, cjkMode?: string): HlnV43CjkFontId
export declare function applyHlnV43Font(root: HTMLElement | { dataset?: DOMStringMap }, fontId?: string): HlnV43FontId
export declare function applyHlnV43Background(root: HTMLElement | { dataset?: DOMStringMap }, bgId?: string): string
export declare function playHlnMotion(scope: Element | null | undefined, preset?: string, variant?: string): number
export declare function hlnFlip(element: HTMLElement | null | undefined): void
export declare function createHlnSkin(skin: { id: string; tokens: Record<string, string> }): HlnV43Skin
export declare function applyHlnSkin(root: HTMLElement, skin: HlnV43Skin | { id: string; tokens: Record<string, string> }): () => void
