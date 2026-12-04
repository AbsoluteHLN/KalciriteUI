// ProjectHLN UI System v5 "Chord" — 向量内核 (vector.js)
//
// 原则一「向量设计」的运行时：所有图形都是参数化几何，
// 由 (motif, params) 生成 SVG 路径，不存在位图，也不存在手绘资源。

export const HLN_V5_ICONS = {
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6L6 18",
  check: "M4 12.5l5 5L20 6.5",
  "chevron-down": "M5 9l7 7 7-7",
  "chevron-right": "M9 5l7 7-7 7",
  "arrow-up-right": "M7 17L17 7M9 7h8v8",
  search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM16.2 16.2L21 21",
  sun: "M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1",
  moon: "M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  layers: "M12 3l9 4.5-9 4.5-9-4.5zM3 12.5l9 4.5 9-4.5",
  sliders: "M4 7h10M18 7h2M4 17h4M12 17h8M16 4v6M8 14v6",
  code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  chord: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3.5 8.9L20.5 15.1",
  play: "M7 4.5v15l12-7.5z",
  pause: "M8 4.5v15M16 4.5v15",
  refresh: "M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5",
  download: "M12 4v11M7 11l5 5 5-5M5 20h14",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z",
  bell: "M6 17V11a6 6 0 1 0 12 0v6l2 2H4l2-2zM10 21h4",
  user: "M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM4 20a8 8 0 0 1 16 0",
  star: "M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z",
  compass: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  ruler: "M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4",
}

export const HLN_V5_MOTIFS = ["rosette", "lattice", "contour", "polar"]

export const HLN_V5_MOTIF_LABELS = {
  rosette: "弦环 Rosette",
  lattice: "晶格 Lattice",
  contour: "等高带 Contour",
  polar: "极坐标刻度 Polar",
}

const VIEW = [480, 320]
const CX = VIEW[0] / 2
const CY = VIEW[1] / 2
const R = 132
const num = (v) => Number(v.toFixed(2))
const rad = (deg) => (deg * Math.PI) / 180
const pt = (r, deg) => [num(CX + r * Math.cos(rad(deg))), num(CY + r * Math.sin(rad(deg)))]

const circlePath = (r, cx = CX, cy = CY) =>
  `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(r * 2)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-r * 2)} 0z`

const arcPath = (r, fromDeg, toDeg) => {
  const [x0, y0] = pt(r, fromDeg)
  const [x1, y1] = pt(r, toDeg)
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0
  return `M${x0} ${y0}A${num(r)} ${num(r)} 0 ${large} 1 ${x1} ${y1}`
}

function rosette(p) {
  const nodes = Math.max(3, Math.round(p.nodes ?? 12))
  const step = Math.max(1, Math.round(p.step ?? 5))
  const rings = Math.max(1, Math.min(4, Math.round(p.rings ?? 3)))
  const rot = p.rotation ?? 0
  const paths = []

  for (let i = 1; i <= rings; i++) {
    paths.push({ kind: "guide", d: circlePath((R * i) / rings) })
  }

  const outer = Array.from({ length: nodes }, (_, i) => pt(R, rot + (i * 360) / nodes))
  for (let i = 0; i < nodes; i++) {
    const a = outer[i]
    const b = outer[(i + step) % nodes]
    paths.push({ kind: "primary", d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}` })
  }

  const midR = (R * Math.max(1, rings - 1)) / rings
  const mid = Array.from({ length: nodes }, (_, i) => pt(midR, rot + (i * 360) / nodes))
  for (let i = 0; i < nodes; i++) {
    const a = mid[i]
    const b = mid[(i + step) % nodes]
    paths.push({ kind: "secondary", d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}` })
  }

  for (let i = 0; i < nodes; i += Math.max(1, Math.round(nodes / 6))) {
    const a = outer[i]
    paths.push({ kind: "tertiary", d: circlePath(4, a[0], a[1]) })
  }

  return paths
}

function lattice(p) {
  const cols = Math.max(2, Math.min(16, Math.round(p.cols ?? 8)))
  const rows = Math.max(2, Math.min(10, Math.round(p.rows ?? 5)))
  const ratio = p.ratio ?? 0.618
  const rot = p.rotation ?? 0
  const w = VIEW[0] / cols
  const h = VIEW[1] / rows
  const len = Math.min(w, h) * 0.4
  const paths = []

  for (let i = 0; i <= cols; i++) {
    const x = num(i * w)
    paths.push({ kind: "guide", d: `M${x} 0V${VIEW[1]}` })
  }
  for (let j = 0; j <= rows; j++) {
    const y = num(j * h)
    paths.push({ kind: "guide", d: `M0 ${y}H${VIEW[0]}` })
  }

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const cx = (i + 0.5) * w
      const cy = (j + 0.5) * h
      const theta = rad(rot + ((((i + j * 3) * ratio * 360) % 180) + 180) % 180)
      const dx = Math.cos(theta) * len
      const dy = Math.sin(theta) * len
      const kind = (i + j) % 3 === 0 ? "primary" : (i + j) % 3 === 1 ? "secondary" : "tertiary"
      paths.push({
        kind,
        d: `M${num(cx - dx)} ${num(cy - dy)}L${num(cx + dx)} ${num(cy + dy)}`,
      })
    }
  }

  return paths
}

function contour(p) {
  const bands = Math.max(2, Math.min(16, Math.round(p.bands ?? 7)))
  const amplitude = p.amplitude ?? 38
  const frequency = p.frequency ?? 2.2
  const phase = p.phase ?? 0
  const paths = []
  const spacing = (VIEW[1] - 40) / bands

  for (let k = 0; k < bands; k++) {
    const base = 20 + spacing * (k + 0.5)
    paths.push({ kind: "guide", d: `M0 ${num(base)}H${VIEW[0]}` })
  }

  for (let k = 0; k < bands; k++) {
    const base = 20 + spacing * (k + 0.5)
    const pts = []
    for (let x = 0; x <= VIEW[0]; x += 8) {
      const y = base + amplitude * Math.sin((x / VIEW[0]) * Math.PI * 2 * frequency + phase + k * 0.35)
      pts.push(`${num(x)} ${num(y)}`)
    }
    const kind = k === Math.floor(bands / 2) ? "primary" : k % 2 === 0 ? "secondary" : "tertiary"
    paths.push({ kind, d: `M${pts.join("L")}` })
  }

  return paths
}

function polar(p) {
  const ticks = Math.max(6, Math.min(96, Math.round(p.ticks ?? 48)))
  const sweep = Math.max(30, Math.min(360, p.sweep ?? 300))
  const rot = p.rotation ?? 0
  const inner = R - 36
  const paths = [
    { kind: "guide", d: circlePath(R) },
    { kind: "guide", d: circlePath(inner) },
    { kind: "guide", d: `M${pt(inner, rot).join(" ")}L${pt(R, rot).join(" ")}` },
  ]

  const stride = sweep / ticks
  for (let i = 0; i < ticks; i++) {
    const a = rot + i * stride
    const long = i % 6 === 0
    const from = long ? inner - 14 : inner
    paths.push({
      kind: long ? "tertiary" : "primary",
      d: `M${pt(from, a).join(" ")}L${pt(R, a).join(" ")}`,
    })
  }

  for (let i = 0; i < ticks; i += 2) {
    const a = rot + i * stride
    paths.push({ kind: "secondary", d: arcPath(R + 12, a, a + stride * 2) })
  }

  return paths
}

const BUILDERS = { rosette, lattice, contour, polar }

/** 生成一个纹样的全部路径。返回 { viewBox, paths:[{kind,d}] } */
export function buildMotif(kind, params = {}) {
  const build = BUILDERS[kind] ?? rosette
  return { viewBox: [0, 0, VIEW[0], VIEW[1]], paths: build(params) }
}

/** 统计路径数量与折线段数（用于展台读数） */
export function motifStats(kind, params = {}) {
  const { paths } = buildMotif(kind, params)
  const segments = paths.reduce((sum, p) => sum + Math.max(1, (p.d.match(/[MLVHA]/g) || []).length - 1), 0)
  return { paths: paths.length, segments }
}

/**
 * 把一个纹样挂到宿主元素上。
 * 路径长度在挂载后实测写入 --v5-len，配合 vector.css 的描绘动画。
 */
export function mountChordStage(host, options = {}) {
  if (!host) throw new TypeError("mountChordStage requires a host element")
  const NS = "http://www.w3.org/2000/svg"
  let state = { motif: options.motif ?? "rosette", params: { ...(options.params ?? {}) }, draw: options.draw !== false }
  let svg = null

  function render() {
    const { viewBox, paths } = buildMotif(state.motif, state.params)
    host.textContent = ""
    svg = document.createElementNS(NS, "svg")
    svg.setAttribute("viewBox", viewBox.join(" "))
    svg.setAttribute("role", "img")
    svg.setAttribute("aria-label", `Chord vector motif: ${state.motif}`)
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet")

    paths.forEach((p, i) => {
      const el = document.createElementNS(NS, "path")
      el.setAttribute("d", p.d)
      el.setAttribute("class", "hln-v5-vec__path")
      el.dataset.kind = p.kind
      el.style.setProperty("--v5-i", String(i))
      svg.append(el)
    })

    host.append(svg)

    let length = 0
    const nodes = [...svg.querySelectorAll("path")]
    nodes.forEach((el) => {
      let len = 0
      try {
        len = el.getTotalLength()
      } catch {
        len = 0
      }
      length += len
      el.style.setProperty("--v5-len", len.toFixed(2))
    })

    host.dataset.draw = state.draw ? "true" : "false"
    const stats = motifStats(state.motif, state.params)
    return { ...stats, length: Math.round(length), motif: state.motif }
  }

  let last = render()

  return {
    get stats() {
      return last
    },
    update(next = {}) {
      state = {
        motif: next.motif ?? state.motif,
        params: { ...state.params, ...(next.params ?? {}) },
        draw: next.draw ?? state.draw,
      }
      last = render()
      return last
    },
    replay() {
      host.dataset.draw = "false"
      void host.offsetWidth
      host.dataset.draw = "true"
    },
    destroy() {
      host.textContent = ""
      host.removeAttribute("data-draw")
      svg = null
    },
  }
}

/** 生成一个静态图标的内联 SVG 字符串（pathLength=1，可描绘） */
export function iconSvg(name, options = {}) {
  const d = HLN_V5_ICONS[name]
  if (!d) throw new TypeError(`unknown icon: ${name}`)
  const draw = options.draw ? ` data-draw="true"` : ""
  const index = options.index ? ` style="--v5-i:${options.index}"` : ""
  return `<svg class="hln-v5-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"${draw}><path pathLength="1" d="${d}"${index}/></svg>`
}
