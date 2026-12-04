// ProjectHLN UI System v5 "Chord" — 内置主题清单 (themes.manifest.mjs)
//
// 每个主题只声明：一个基色相 + 一种和弦关系 + 一个明暗极性。
// 具体色值全部由 palette.mjs 推导 —— 这里不出现任何颜色常量。
//
// 主题 id 形如 chord-<和弦关系>-<色相名>，四种和弦关系各出一套明、一套暗。

export const HLN_V5_THEME_SEEDS = [
  {
    id: "chord-triad-cobalt",
    label: "三和弦 · 钴蓝 Cobalt",
    mode: "triad",
    baseHue: 255,
    polarity: "light",
    chroma: 0.15,
    neutralChroma: 0.012,
  },
  {
    id: "chord-split-vermilion",
    label: "分裂互补 · 朱砂 Vermilion",
    mode: "split",
    baseHue: 32,
    polarity: "light",
    chroma: 0.16,
    neutralChroma: 0.014,
  },
  {
    id: "chord-analog-moss",
    label: "邻近和弦 · 苔绿 Moss",
    mode: "analogous",
    baseHue: 145,
    polarity: "light",
    chroma: 0.13,
    neutralChroma: 0.012,
  },
  {
    id: "chord-tetrad-iris",
    label: "四和弦 · 鸢尾 Iris",
    mode: "tetrad",
    baseHue: 288,
    polarity: "light",
    chroma: 0.14,
    neutralChroma: 0.012,
  },
  {
    id: "chord-triad-abyss",
    label: "三和弦 · 深渊 Abyss",
    mode: "triad",
    baseHue: 220,
    polarity: "dark",
    chroma: 0.14,
    neutralChroma: 0.024,
  },
  {
    id: "chord-split-ember",
    label: "分裂互补 · 余烬 Ember",
    mode: "split",
    baseHue: 48,
    polarity: "dark",
    chroma: 0.15,
    neutralChroma: 0.026,
  },
  {
    id: "chord-analog-pine",
    label: "邻近和弦 · 松墨 Pine",
    mode: "analogous",
    baseHue: 165,
    polarity: "dark",
    chroma: 0.13,
    neutralChroma: 0.022,
  },
  {
    id: "chord-tetrad-plum",
    label: "四和弦 · 梅紫 Plum",
    mode: "tetrad",
    baseHue: 322,
    polarity: "dark",
    chroma: 0.15,
    neutralChroma: 0.026,
  },
]

export const HLN_V5_DEFAULT_THEME = "chord-triad-cobalt"
