// ProjectHLN UI System v5 "Chord" — 插件宿主 (plugins.js)
//
// 浏览器入口：打包成 dist/v5-plugins.bundle.js（IIFE），
// 同时挂出两个全局：
//   window.HLN_V5         —— 引擎运行时（主题注册表、求解器、向量内核、动效）
//   window.HLN_V5_PLUGINS —— 三个内置插件
//
// 依赖只有 zod@4.4.3（走 zod/mini 子入口），从 E:\dependency-cache 解析（见 build.mjs）。
// 这里按名导入而不是 `import { z }`，否则整份 zod 命名空间会被打进产物。

import {
  strictObject,
  literal,
  string,
  number,
  array,
  record,
  unknown,
  optional,
  regex,
  minLength,
  maxLength,
  gte,
  lte,
  enum as zEnum,
} from "zod/mini"
import { HLN_V5, mountChordStage, solveChordPalette, HLN_V5_VERSION } from "./chord.js"

/** kalcirite.workbench/1 清单校验（与 E:\KalciriteTools\contracts\workbench-plugin.schema.json 对齐） */
export const WorkbenchPluginManifestSchema = strictObject({
  api: literal("kalcirite.workbench/1"),
  id: string().check(regex(/^[a-z][a-z0-9._-]{1,63}$/)),
  displayName: string().check(minLength(1), maxLength(120)),
  version: string().check(regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
  description: optional(string().check(maxLength(1000))),
  entry: string().check(minLength(1)),
  capabilities: array(string().check(minLength(1))).check(minLength(1)),
  surfaces: array(string().check(minLength(1))).check(minLength(1)),
  hostCapabilities: array(string().check(minLength(1))),
  settingsSchema: optional(record(string(), unknown())),
  metadata: optional(record(string(), unknown())),
})

/** v5 的皮肤是「种子」而不是色值表 —— 这是 v5 与前几代最大的皮肤差异 */
export const ChordSkinSchema = strictObject({
  id: string().check(regex(/^[a-z0-9][a-z0-9-]{1,40}$/)),
  seed: strictObject({
    mode: zEnum(["triad", "split", "analogous", "tetrad"]),
    baseHue: number().check(gte(0), lte(360)),
    polarity: zEnum(["light", "dark"]),
    chroma: optional(number().check(gte(0.04), lte(0.26))),
    neutralChroma: optional(number().check(gte(0), lte(0.05))),
  }),
})

export function validatePluginManifest(manifest) {
  return WorkbenchPluginManifestSchema.safeParse(manifest)
}

export function validateSkinPayload(payload) {
  return ChordSkinSchema.safeParse(payload)
}

export const HLN_V5_PLUGINS = {
  version: HLN_V5_VERSION,
  mountChordStage,
  solveChordPalette,
  validatePluginManifest,
  validateSkinPayload,
}

if (typeof window !== "undefined") {
  window.HLN_V5 = HLN_V5
  window.HLN_V5_PLUGINS = HLN_V5_PLUGINS
}
