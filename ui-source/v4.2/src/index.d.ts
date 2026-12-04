export declare const HLN_V42_VERSION: "4.2.0"

export type HlnV42ThemeId =
  | "atelier-limestone"
  | "atelier-celadon"
  | "atelier-parchment"
  | "atelier-mist"
  | "atelier-obsidian"
  | "atelier-cypress"
  | "atelier-inkstone"
  | "atelier-midnight"

export type HlnV42FontId =
  | "grotesque"
  | "editorial"
  | "display"
  | "technical"
  | "label"
  | "fangsong"

export type HlnV42CjkFontId =
  | "auto"
  | "hei"
  | "display"
  | "song"
  | "kai"
  | "mono"
  | "fangsong"

export type HlnV42MotionVariant =
  | "atelier-settle"
  | "rise"
  | "unfold"
  | "spring"
  | "slide-left"
  | "slide-right"
  | "type-in"
  | "page-shift"

export type HlnV42ThemeCategory = "atelier-light" | "atelier-dark"

export interface HlnV42ThemeMeta {
  id: HlnV42ThemeId
  label: string
  colorScheme: "dark" | "light"
  swatch: string
  accent: string
  accentCool: string
  category: HlnV42ThemeCategory
}

export interface HlnV42BackgroundPreset {
  id: string
  label: string
  note: string
}

export interface HlnV42Skin {
  readonly id: string
  readonly tokens: Readonly<Record<string, string>>
}

export declare const HLN_V42_THEMES: readonly HlnV42ThemeId[]
export declare const HLN_V42_THEME_REGISTRY: readonly HlnV42ThemeMeta[]
export declare const HLN_V42_FONTS: readonly HlnV42FontId[]
export declare const HLN_V42_CJK_FONTS: readonly HlnV42CjkFontId[]
export declare const HLN_V42_BG_PRESETS: readonly HlnV42BackgroundPreset[]
export declare const HLN_V42_MOTION_VARIANTS: readonly HlnV42MotionVariant[]
export declare const HLN_V42_SKIN_TOKENS: readonly string[]

export declare function isHlnV42Theme(value: unknown): value is HlnV42ThemeId
export declare function applyHlnV42Theme(
  root: HTMLElement | { dataset?: DOMStringMap },
  themeId?: HlnV42ThemeId | string,
): HlnV42ThemeId
export declare function applyHlnV42CjkFont(
  root: HTMLElement | { dataset?: DOMStringMap },
  cjkMode?: HlnV42CjkFontId | string,
): HlnV42CjkFontId
export declare function applyHlnV42Font(
  root: HTMLElement | { dataset?: DOMStringMap },
  fontId?: HlnV42FontId | string,
): HlnV42FontId
export declare function applyHlnV42Background(
  root: HTMLElement | { dataset?: DOMStringMap },
  bgId?: string,
): string
export declare function playHlnMotion(
  scope: Element | Element[] | null | undefined,
  preset?: "panel" | "item" | "control",
  variant?: HlnV42MotionVariant | string,
): number
export declare function hlnFlip(element: HTMLElement | null | undefined): void
export declare function createHlnSkin(
  skin: HlnV42Skin | { id: string; tokens: Record<string, string> },
): HlnV42Skin
export declare function applyHlnSkin(
  root: HTMLElement,
  skin: HlnV42Skin | { id: string; tokens: Record<string, string> },
): () => void
