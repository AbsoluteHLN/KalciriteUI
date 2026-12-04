# ProjectHLN UI System v5 "Chord" — Design Contract

**向量为形 · 平面为体 · 和弦为色**

v5 不继承前几代的视觉语言，只继承共享 DOM 契约与语义令牌名。
下面三条原则是 v5 的全部设计依据，每一条都有对应的机器断言（`verify.mjs` / `node-contract.test.mjs`）。

## 1. 向量设计 —— 一切图形都是可计算的几何

- 图标、纹样、插画、图表**全部是代码生成的 SVG 路径或 CSS 几何**，仓库里不存在位图资源。
- 图标统一 24 栅格、单一描边宽度、`pathLength="1"` 归一化，因此任何图标都可以被「画出来」。
- 纹样是参数化的：`(motif, params) → paths`，同一个内核同时供展台插画与面板装饰使用。
- 环境纹样用 SVG 遮罩决定形状、颜色取自 `background-color` 令牌，因此不引入任何手写色值。
- **断言**：所有图标与纹样路径只含路径命令；纹样对同一参数确定性可复现；CSS 里没有 `<canvas>` 与位图 URL。

## 2. 平面设计 —— 层级只由色块、线宽、间距、字号表达

- 零模糊、零阴影、零滤镜、零玻璃、零渐变：`filter` / `backdrop-filter` / `box-shadow` / `text-shadow` /
  任何 `gradient()` 在 v5 产物里都不允许出现。
- 深度靠**平面阶梯**（`bg-0` 画布 → `bg-1` 平面 → `bg-2` 抬升 → `bg-3` 内嵌）+ 线宽
  （1px 发丝 / 2px 强调 / 3px 主导）+ 间距与字号建立。
- 全直角：`--hln-ui-radius-*` 一律为 `0px`，只有状态胶囊可用 `pill`。
- 交互反馈用「弦」——控件底边一条 2px 线，用弹簧从左向右拉满，而不是靠阴影或位移。
- **断言**：产物与源码里不存在上述任何属性；不允许动画化会触发布局的属性。

## 3. 和谐配色 —— 颜色是推导出来的，不是写出来的

- 每个主题只声明三件事：**一个基色相 + 一种和弦关系 + 一个明暗极性**。
- 和弦关系决定三个颜料色相：`triad`（0/120/240）、`split`（0/150/210）、
  `analogous`（0/+32/−32）、`tetrad`（0/90/180）。`accent` 恒为基色相，
  `accent-cool` / `accent-warm` 按色温自动分配（这两个名字是历史遗留，不代表色相一定冷/暖）。
- 中性平面带极轻微的基色相染色（`neutralChroma`），这是和谐的第一层。
- 语义色锚定固定色相（success 150° / warning 78° / danger 27° / info 240°），
  并向基色相最多拉 10°，让它属于这个家族但绝不失真。
- 全部色值在 OKLCH 空间推导，色域外时保持亮度、降低彩度。
- **对比度按目标求解，而不是事后修补**：text ≥ 7.0、text-muted ≥ 5.5、text-faint ≥ 4.6、
  颜料与语义色 ≥ 4.6、上色文字 ≥ 4.6、focus ≥ 4.6、line-strong ≥ 3.0、hairline ≥ 1.6。
- **断言**：手写 CSS 层里不存在任何色值字面量；重新生成的结果与仓库文件字节一致；
  每套主题在生成的 CSS 上实测全部达标。

## 4. 动效契约（v5 自定）

v5 不受共享契约「只允许 opacity + transform、禁止循环动效」的限制，自定如下：

- 缓动一律来自**阻尼弹簧的解析解**（`springs.mjs` → CSS `linear()`），不用手调贝塞尔。
  四个预设：`snappy` / `gentle` / `bouncy` / `stiff`，各带自己的时长令牌。
- 允许路径描绘（`stroke-dashoffset`）与裁切揭示（`clip-path`）。
- 循环动效**只允许出现在环境纹样层**，且必须同时被 `prefers-reduced-motion` 与
  `[data-hln-motion="off"]` 关掉。
- 禁止动画化 `width` / `height` / `top` / `left` / `margin` 等会触发布局的属性。
- 宿主通过 `[data-hln-motion="panel"|"item"|"control"]` + `data-hln-motion-state="enter"` +
  `data-hln-motion-variant="chord-*"` 触发入场动效，与前几代属性契约一致。

## 5. 架构独立与依赖边界

- `v1`–`v4.3` 保持原样，v5 独占 `dist/hln-ui-system-v5.css` 与 `dist/v5-plugins.bundle.js`，
  并字节一致同步到 `artist-Paralos-main/styles/`。
- 依赖只从 `E:\dependency-cache` 解析：唯一第三方依赖是 `zod@4.4.3`（走 `zod/mini` 子入口，
  按名导入以便摇树），由 `esbuild@0.28.2` 在 `build.mjs` 里打包。
- 仓库内不得出现 `node_modules`。
- 宿主的随机点场 canvas（`.hln-stochastic-canvas`）是旧世代的发光环境层，
  v5 在版本作用域里强制关闭它。

## 6. 无障碍

- 焦点环由 v5 独占：版本作用域选择器特异性 (0,4,0)，压过宿主 chrome 的 `:focus-visible` 规则。
- `prefers-reduced-motion: reduce` 关闭全部动画、过渡与循环漂移。
- 320px 宽度下不得出现横向溢出。
- 控件必须暴露可访问名称，选中态用 `data-active="true"` / `aria-checked`。
