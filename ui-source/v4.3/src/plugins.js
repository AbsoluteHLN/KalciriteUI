// ProjectHLN UI System v4.3 - Plugin Runtime (plugins.js)
// Bundled from E:\dependency-cache via esbuild (d3@7.9.0, marked@16.4.2, katex@0.16.47, zod@4.4.3).
import * as d3 from "d3"
import { marked } from "marked"
import katex from "katex"
import { z } from "zod"

// 1. Zod Contract Schema matching kalcirite.workbench/1
export const WorkbenchPluginManifestSchema = z
  .object({
    api: z.literal("kalcirite.workbench/1"),
    id: z.string().regex(/^[a-z][a-z0-9._-]{1,63}$/),
    displayName: z.string().min(1).max(120),
    version: z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/),
    description: z.string().max(1000).optional(),
    entry: z.string().min(1),
    capabilities: z.array(z.string().min(1)).min(1),
    surfaces: z.array(z.string().min(1)).min(1),
    hostCapabilities: z.array(z.string().min(1)),
    settingsSchema: z.record(z.string(), z.unknown()).optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
  })
  .strict()

export const SkinPayloadSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{1,40}$/),
  tokens: z.record(
    z.enum([
      "--hln-ui-accent",
      "--hln-ui-accent-cool",
      "--hln-ui-accent-warm",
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
    ]),
    z.string().regex(/^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|var\(--[a-z0-9-]+\))$/),
  ),
})

export function validatePluginManifest(manifest) {
  return WorkbenchPluginManifestSchema.safeParse(manifest)
}

export function validateSkinPayload(payload) {
  return SkinPayloadSchema.safeParse(payload)
}

// 2. Editorial Brief Renderer (Marked + KaTeX MathML)
function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

export function renderEditorialBrief(markdownText) {
  const src = String(markdownText || "")
  const mathSlots = []

  // Replace display math $$...$$ and inline math $...$ before Marked runs
  const withPlaceholders = src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = mathSlots.length
      try {
        mathSlots.push(katex.renderToString(tex.trim(), { displayMode: true, output: "mathml", throwOnError: false }))
      } catch {
        mathSlots.push(`<code>${escapeHtml(tex)}</code>`)
      }
      return `@@HLN_MATH_${idx}@@`
    })
    .replace(/\$([^\n$]+?)\$/g, (_, tex) => {
      const idx = mathSlots.length
      try {
        mathSlots.push(katex.renderToString(tex.trim(), { displayMode: false, output: "mathml", throwOnError: false }))
      } catch {
        mathSlots.push(`<code>${escapeHtml(tex)}</code>`)
      }
      return `@@HLN_MATH_${idx}@@`
    })

  let html = marked.parse(withPlaceholders, { breaks: true, gfm: true })
  mathSlots.forEach((rendered, idx) => {
    html = html.replace(`@@HLN_MATH_${idx}@@`, rendered)
  })
  return html
}

// 3. Vector Atlas Renderer (D3.js Interactive Force / Polar / Harmonic Stage)
export function mountVectorAtlas(container, options = {}) {
  if (!container) return { update() {}, destroy() {} }
  const width = options.width || container.clientWidth || 440
  const height = options.height || container.clientHeight || 268
  let mode = options.mode || "topology"
  let coupling = Number(options.coupling ?? 62)
  let phaseDeg = Number(options.phaseDeg ?? 45)
  let simulation = null

  container.innerHTML = ""
  const svg = d3
    .select(container)
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("aria-label", "D3 Parametric Vector Stage")

  const draw = () => {
    if (simulation) {
      simulation.stop()
      simulation = null
    }
    svg.selectAll("*").remove()

    const cs = window.getComputedStyle(document.body)
    const accent = cs.getPropertyValue("--hln-ui-accent").trim() || "#f2cb05"
    const cool = cs.getPropertyValue("--hln-ui-accent-cool").trim() || "#38d9f5"
    const warm = cs.getPropertyValue("--hln-ui-accent-warm").trim() || "#ff8c42"
    const line = cs.getPropertyValue("--hln-ui-line-strong").trim() || "#3d5266"
    const text = cs.getPropertyValue("--hln-ui-text").trim() || "#f2f5f8"
    const bg0 = cs.getPropertyValue("--hln-ui-bg-0").trim() || "#090c10"

    // Parametric CAD Axis Crosshair + Registration Corner Ticks + Arrowhead Def
    const cx = width / 2
    const cy = height / 2
    const defs = svg.append("defs")
    defs
      .append("marker")
      .attr("id", "v43-vec-arrow")
      .attr("viewBox", "0 0 8 8")
      .attr("refX", 7)
      .attr("refY", 4)
      .attr("markerWidth", 5)
      .attr("markerHeight", 5)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,1 L7,4 L0,7 Z")
      .attr("fill", warm)

    svg.append("line").attr("x1", 14).attr("y1", cy).attr("x2", width - 14).attr("y2", cy).attr("stroke", line).attr("stroke-dasharray", "3 4").attr("opacity", 0.6)
    svg.append("line").attr("x1", cx).attr("y1", 12).attr("x2", cx).attr("y2", height - 12).attr("stroke", line).attr("stroke-dasharray", "3 4").attr("opacity", 0.6)
    for (const [rx, ry, dx, dy] of [[10, 10, 1, 1], [width - 10, 10, -1, 1], [10, height - 10, 1, -1], [width - 10, height - 10, -1, -1]]) {
      svg.append("path").attr("d", `M${rx},${ry + dy * 8} L${rx},${ry} L${rx + dx * 8},${ry}`).attr("fill", "none").attr("stroke", line).attr("stroke-width", 1.2)
    }

    if (mode === "topology") {
      const nodeCount = Math.max(6, Math.min(14, Math.round(6 + (coupling / 100) * 8)))
      const nodes = d3.range(nodeCount).map((i) => ({
        id: `V${String(i + 1).padStart(2, "0")}`,
        group: i % 3 === 0 ? "primary" : i % 3 === 1 ? "cool" : "warm",
        x: cx + Math.cos((i / nodeCount) * Math.PI * 2) * 72,
        y: cy + Math.sin((i / nodeCount) * Math.PI * 2) * 62,
      }))
      const links = []
      for (let i = 0; i < nodeCount; i++) {
        links.push({ source: i, target: (i + 1) % nodeCount })
        if (coupling > 45 && i + 2 < nodeCount) links.push({ source: i, target: i + 2 })
      }

      const linkSel = svg
        .append("g")
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("stroke", line)
        .attr("stroke-width", 1.2)
        .attr("marker-end", (_, i) => (i % 4 === 0 ? "url(#v43-vec-arrow)" : null))
        .attr("opacity", 0.85)

      const nodeSel = svg
        .append("g")
        .selectAll("g")
        .data(nodes)
        .join("g")
        .style("cursor", "grab")

      nodeSel
        .append("polygon")
        .attr("points", (d) =>
          d.group === "primary"
            ? "0,-9 9,0 0,9 -9,0"
            : d.group === "warm"
              ? "0,-8 8,7 -8,7"
              : "-7,-7 7,-7 7,7 -7,7",
        )
        .attr("fill", bg0)
        .attr("stroke", (d) => (d.group === "primary" ? accent : d.group === "warm" ? warm : cool))
        .attr("stroke-width", 1.8)

      nodeSel
        .append("text")
        .attr("x", 11)
        .attr("y", 4)
        .attr("fill", text)
        .attr("font-size", "9.5px")
        .attr("font-family", "monospace")
        .text((d) => d.id)

      const tickPositions = () => {
        linkSel
          .attr("x1", (d) => d.source.x)
          .attr("y1", (d) => d.source.y)
          .attr("x2", (d) => d.target.x)
          .attr("y2", (d) => d.target.y)
        nodeSel.attr("transform", (d) => `translate(${Math.max(18, Math.min(width - 36, d.x))},${Math.max(18, Math.min(height - 18, d.y))})`)
      }

      simulation = d3
        .forceSimulation(nodes)
        .force("link", d3.forceLink(links).distance(38 + (100 - coupling) * 0.45))
        .force("charge", d3.forceManyBody().strength(-135))
        .force("center", d3.forceCenter(cx, cy))
        .on("tick", tickPositions)

      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        simulation.stop()
        for (let i = 0; i < 120; i++) simulation.tick()
        tickPositions()
      }

      nodeSel.call(
        d3
          .drag()
          .on("start", (event, d) => {
            if (!event.active && simulation) simulation.alphaTarget(0.3).restart()
            d.fx = d.x
            d.fy = d.y
          })
          .on("drag", (event, d) => {
            d.fx = event.x
            d.fy = event.y
          })
          .on("end", (event, d) => {
            if (!event.active && simulation) simulation.alphaTarget(0)
            d.fx = null
            d.fy = null
          }),
      )

      options.onTelemetry?.({ nodes: nodeCount, edges: links.length, basis: "D3 FORCE" })
    } else if (mode === "polar") {
      const radii = [28, 56, 84, 108]
      radii.forEach((r, idx) => {
        svg
          .append("circle")
          .attr("cx", cx)
          .attr("cy", cy)
          .attr("r", r)
          .attr("fill", "none")
          .attr("stroke", idx === 2 ? accent : line)
          .attr("stroke-dasharray", idx % 2 === 1 ? "3 3" : null)
          .attr("opacity", 0.75)
      })

      const rad = (phaseDeg * Math.PI) / 180
      const arcGen = d3.arc().innerRadius(46).outerRadius(84).startAngle(0).endAngle(rad)
      svg
        .append("path")
        .attr("d", arcGen())
        .attr("transform", `translate(${cx},${cy})`)
        .attr("fill", accent)
        .attr("opacity", 0.2)
        .attr("stroke", accent)
        .attr("stroke-width", 1.2)

      const pts = d3.range(12).map((i) => {
        const a = rad + (i * Math.PI * 2) / 12
        const r = 34 + ((i * coupling) % 72)
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
      })

      const lineGen = d3.line().curve(d3.curveLinearClosed)
      svg
        .append("path")
        .attr("d", lineGen(pts))
        .attr("fill", cool)
        .attr("fill-opacity", 0.14)
        .attr("stroke", cool)
        .attr("stroke-width", 1.7)

      svg
        .selectAll("circle.pt")
        .data(pts)
        .join("circle")
        .attr("cx", (d) => d[0])
        .attr("cy", (d) => d[1])
        .attr("r", 3.2)
        .attr("fill", accent)

      options.onTelemetry?.({ nodes: pts.length, edges: 12, basis: `θ = ${phaseDeg}°` })
    } else if (mode === "rose") {
      // Radial Rose / Three-Pigment Nightingale Arc Spectrum
      const sectors = 12
      const maxR = Math.min(cx, cy) - 18
      const baseAngle = (phaseDeg * Math.PI) / 180
      const step = (Math.PI * 2) / sectors
      const palette = [accent, cool, warm]

      ;[0.35, 0.65, 0.95].forEach((ratio, idx) => {
        svg
          .append("circle")
          .attr("cx", cx)
          .attr("cy", cy)
          .attr("r", maxR * ratio)
          .attr("fill", "none")
          .attr("stroke", line)
          .attr("stroke-dasharray", idx % 2 === 0 ? "2 4" : null)
          .attr("opacity", 0.55)
      })

      d3.range(sectors).forEach((i) => {
        const wave = 0.42 + 0.54 * Math.abs(Math.sin((i + 1) * (0.45 + coupling / 160) + baseAngle))
        const outerR = Math.max(24, maxR * wave)
        const arcGen = d3
          .arc()
          .innerRadius(18)
          .outerRadius(outerR)
          .startAngle(baseAngle + i * step + 0.03)
          .endAngle(baseAngle + (i + 1) * step - 0.03)
        const tone = palette[i % 3]
        svg
          .append("path")
          .attr("d", arcGen())
          .attr("transform", `translate(${cx},${cy})`)
          .attr("fill", tone)
          .attr("fill-opacity", 0.22)
          .attr("stroke", tone)
          .attr("stroke-width", 1.6)
      })

      svg
        .append("circle")
        .attr("cx", cx)
        .attr("cy", cy)
        .attr("r", 12)
        .attr("fill", bg0)
        .attr("stroke", warm)
        .attr("stroke-width", 2)

      options.onTelemetry?.({ nodes: sectors, edges: sectors * 2, basis: "D3 ROSE" })
    } else {
      // Harmonic Lissajous / Bezier Spline
      const freq = 1 + Math.round((coupling / 100) * 4)
      const phi = (phaseDeg * Math.PI) / 180
      const samples = d3.range(0, 121).map((i) => {
        const t = (i / 120) * Math.PI * 2
        const x = cx + Math.sin(t * 2 + phi) * (width * 0.38)
        const y = cy + Math.sin(t * freq) * (height * 0.36)
        return [x, y]
      })

      const pathGen = d3.line().curve(d3.curveCatmullRom.alpha(0.5))
      svg
        .append("path")
        .attr("d", pathGen(samples))
        .attr("fill", "none")
        .attr("stroke", accent)
        .attr("stroke-width", 2)

      const anchors = samples.filter((_, i) => i % 15 === 0)
      svg
        .selectAll("rect.anchor")
        .data(anchors)
        .join("rect")
        .attr("x", (d) => d[0] - 3)
        .attr("y", (d) => d[1] - 3)
        .attr("width", 6)
        .attr("height", 6)
        .attr("fill", bg0)
        .attr("stroke", cool)
        .attr("stroke-width", 1.5)

      options.onTelemetry?.({ nodes: anchors.length, edges: samples.length - 1, basis: `f=${freq}Hz` })
    }
  }

  draw()
  return {
    update(next = {}) {
      if (next.mode) mode = next.mode
      if (next.coupling !== undefined) coupling = Number(next.coupling)
      if (next.phaseDeg !== undefined) phaseDeg = Number(next.phaseDeg)
      draw()
    },
    destroy() {
      if (simulation) simulation.stop()
      svg.selectAll("*").remove()
    },
  }
}

export const HLN_V43_PLUGINS = {
  mountVectorAtlas,
  renderEditorialBrief,
  validatePluginManifest,
  validateSkinPayload,
}

if (typeof window !== "undefined") {
  window.HLN_V43_PLUGINS = HLN_V43_PLUGINS
}
