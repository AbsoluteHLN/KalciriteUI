// ProjectHLN UI System v5 "Chord" — 构建脚本 (build.mjs)
//
// 1. 由 src/springs.mjs 生成 src/springs.css（弹簧 → CSS linear()）
// 2. 由 src/themes.manifest.mjs + src/palette.mjs 生成 src/themes.css（OKLCH 和弦推导）
// 3. 汇总 8 个 CSS 层 → dist/hln-ui-system-v5.css，并字节一致同步到工作台
// 4. 用 esbuild 从 E:\dependency-cache 解析 zod@4.4.3，打包浏览器插件运行时
//
// 依赖只从 DEP_CACHE 解析；仓库内不创建 node_modules。

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { springsCss } from "./src/springs.mjs"
import { CSS_ORDER, BANNER, themesCss } from "./src/generate.mjs"

const require = createRequire(import.meta.url)
const esbuild = require("E:/dependency-cache/shared/pnpm-virtual/esbuild@0.28.2/node_modules/esbuild/lib/main.js")

const root = dirname(fileURLToPath(import.meta.url))
const srcDir = join(root, "src")
const distDir = join(root, "dist")
const workbenchDir = join(root, "../../artist-Paralos-main/styles")

mkdirSync(distDir, { recursive: true })

// 1) 生成层
writeFileSync(join(srcDir, "springs.css"), springsCss(), "utf8")
writeFileSync(join(srcDir, "themes.css"), themesCss(), "utf8")

// 2) dist 镜像 src
for (const file of readdirSync(srcDir)) {
  writeFileSync(join(distDir, file), readFileSync(join(srcDir, file), "utf8"), "utf8")
}

// 3) CSS 汇总 + 同步
const bundleCss = BANNER + CSS_ORDER.map((f) => readFileSync(join(srcDir, f), "utf8")).join("\n")
writeFileSync(join(distDir, "hln-ui-system-v5.css"), bundleCss, "utf8")
writeFileSync(join(workbenchDir, "hln-ui-system-v5.css"), bundleCss, "utf8")

// 4) 插件运行时打包（zod 只从 DEP_CACHE 解析）
await esbuild.build({
  entryPoints: [join(srcDir, "plugins.js")],
  bundle: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: ["chrome120", "firefox120", "safari17"],
  outfile: join(distDir, "v5-plugins.bundle.js"),
  alias: {
    "zod/mini": "E:/dependency-cache/shared/pnpm-virtual/zod@4.4.3/node_modules/zod/mini/index.js",
  },
  nodePaths: ["E:/dependency-cache/shared/pnpm-virtual"],
})

const pluginBundle = readFileSync(join(distDir, "v5-plugins.bundle.js"), "utf8")
writeFileSync(join(workbenchDir, "v5-plugins.bundle.js"), pluginBundle, "utf8")

console.log(
  "v5 dist assembled & synced; CSS bytes:",
  Buffer.byteLength(bundleCss, "utf8"),
  "plugin bundle bytes:",
  Buffer.byteLength(pluginBundle, "utf8"),
)
