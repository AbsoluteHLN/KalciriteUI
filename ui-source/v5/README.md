# ProjectHLN UI System v5 — Chord（弦 · 和弦）

**向量为形 · 平面为体 · 和弦为色**

第五代 UI 引擎。三条原则各自对应一套可执行的断言，而不是一段形容词：

| 原则 | 落地方式 | 断言位置 |
|---|---|---|
| 向量设计 | 图标 / 纹样 / 插画全部是参数化 SVG 路径，`pathLength` 归一化，可描绘 | `verify.mjs`、`node-contract.test.mjs` |
| 平面设计 | 零模糊、零阴影、零滤镜、零渐变、全直角；层级靠色块 + 线宽 + 间距 | 同上 |
| 和谐配色 | 主题只声明「基色相 + 和弦关系 + 明暗极性」，色值全部在 OKLCH 推导并按对比度求解 | 同上 |

## 主题目录（8 套 = 4 种和弦关系 × 明/暗）

| id | 和弦关系 | 基色相 | 极性 |
|---|---|---|---|
| `chord-triad-cobalt` | 三和弦 0/120/240 | 255° | light（默认） |
| `chord-split-vermilion` | 分裂互补 0/150/210 | 32° | light |
| `chord-analog-moss` | 邻近和弦 0/+32/−32 | 145° | light |
| `chord-tetrad-iris` | 四和弦 0/90/180 | 288° | light |
| `chord-triad-abyss` | 三和弦 | 220° | dark |
| `chord-split-ember` | 分裂互补 | 48° | dark |
| `chord-analog-pine` | 邻近和弦 | 165° | dark |
| `chord-tetrad-plum` | 四和弦 | 322° | dark |

> `accent-cool` / `accent-warm` 是共享契约里的历史命名。v5 按色温自动分配，
> 所以分裂互补主题的「warm」槽位可能是青色 —— 名字不代表色相。

## 实时求解

主题不是写死的色表。`solveChordPalette(seed)` 接受任意种子并返回整套令牌，
展台里的「和弦色板求解器」就是它；`createHlnV5Skin()` / `applyHlnV5Skin()` 可以把结果
作为皮肤直接挂到宿主根上。

```js
import { solveChordPalette, createHlnV5Skin, applyHlnV5Skin } from "./dist/index.js"

const skin = createHlnV5Skin({
  id: "chord-live",
  seed: { mode: "tetrad", baseHue: 200, polarity: "dark", chroma: 0.15 },
})
const dispose = applyHlnV5Skin(skin) // 撤销时调用 dispose()
```

## 目录

```text
ui-source/v5/
  INTERFACE.md          父级接口契约（版本 id、产物路径、DOM 契约、导出清单）
  contract.md           设计契约（三原则 + 动效 + 依赖边界 + 无障碍）
  build.mjs             生成 themes.css / springs.css → 汇总 CSS → 打包插件运行时
  verify.mjs            产物级断言
  node-contract.test.mjs  10 条契约测试
  plugins.manifest.json kalcirite.workbench/1 清单（3 个插件）
  src/
    palette.mjs         OKLCH 和弦推导 + 对比度求解（构建与运行时共用）
    springs.mjs         阻尼弹簧 → CSS linear() 缓动
    themes.manifest.mjs 8 个种子（不含任何色值）
    generate.mjs        themes.css 生成器（纯函数）
    tokens.css          非颜色令牌（间距 / 线宽 / 圆角 / 时长 / 字体栈）
    springs.css         生成物
    themes.css          生成物
    base.css            共享 [data-hln-ui-*] 语法的 v5 实现
    components.css      平面组件
    vector.css          图标、向量舞台、环境纹样
    motion.css          弹簧动效、入场变体、reduced-motion
    desk.css            #demo-layout-v5 版面
    vector.js           向量内核（4 种纹样 + 24 个图标）
    chord.js            引擎运行时（主题 / 皮肤 / 动效 / 交互绑定）
    plugins.js          浏览器入口（挂 window.HLN_V5 与 window.HLN_V5_PLUGINS）
    index.js / index.d.ts
  dist/                 构建产物（含同步到工作台的副本）
```

## 构建与验证

```powershell
$NODE = "E:\dependency-cache\node-runtime\node.exe"

& $NODE "E:\Projects\KalciriteUI\ui-source\v5\build.mjs"
& $NODE "E:\Projects\KalciriteUI\ui-source\v5\verify.mjs"
& $NODE --test "E:\Projects\KalciriteUI\ui-source\v5\node-contract.test.mjs"
```

依赖只有 `zod@4.4.3`（`zod/mini` 子入口，按名导入以便摇树）与 `esbuild@0.28.2`，
全部从 `E:\dependency-cache` 解析；仓库内不创建 `node_modules`。

## 与前几代的差异

- v1–v3.8：近黑画布 + 单一冷色相 + 玻璃/发光装饰。
- v4 / v4.2：亮色纸面 + 多颜料。
- v4.3：暗色 + 硬偏移阴影 + 三颜料色卡 + D3 图集。
- **v5**：全直角、零阴影零模糊的纯平面；颜色由和弦关系推导；动效来自弹簧解析解；
  主题可以在运行时求解成皮肤。
