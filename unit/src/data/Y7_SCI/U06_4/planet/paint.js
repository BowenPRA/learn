// THE BLOCK OF LAND, painted on a canvas from what planet.js says. The top of the land is a field of
// heights with light on it, painted column by column from the front to the back (nothing hidden is
// painted); the cut front, the water, the trees and the riders are drawn over it. No words here.
//
//   const land = painter()                  its own arrays, made once
//   land.draw(ctx, W, H, p, look)           p from mix(). look: { sky, upright, arrows, glow, marks }
//   land.under(px, py)                      what lies under a point: { side, m, z, wet, x } or null
//   land.spot(side, m, z)                   where a place on the land is, in pixels, and its height
import { MAGMA, GLOW, NEWCRUST, OCEANIC, HOT } from '../../../../../../classroom/content/y7-science/U06_4/cuts.js'
import { CONE_WIDE, DEEP, LAND, ROW, coastAway, coneAt, coneHeight, coneX, ease, floor, front, hills, isSea, riderX, rock, squeezed } from './planet.js'
import { sprite } from './sprites.js'

export const SKIES = [['#12324f', '#4b97c6', '#d9effa'], ['#2b1540', '#8d4a7c', '#ffd3a1'], ['#0a2a2e', '#2f8f88', '#e6f6cf'], ['#070d1c', '#1d3157', '#6f8fc0']]
const INK = '#1f2937'
const BODIES = { moon: [0.66, 0.2], ring: [0.87, 0.18] } // where the moon and the planet stand in the sky: never behind words
const STRATA = ['#d7b98a', '#b5794c', '#e3cfa4', '#9b6a55', '#c79a63'] // the layers of the deck's folds
const ROOT = '#7d5a45'
const PX = 1000 / 1200 // drawing units a km
const DX = 176, DY = 112 // the far edge of the block is this much to the right and up
const GAP = 0.3 // of the depth: how far the plates slide past each other in one press
const NZ = 46, NI = 401

// ── noise, once ────────────────────────────────────────────────────────────
const RW = 512
const grain = (() => {
  const seed = (x, y, k) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v) }
  const out = { soft: new Float32Array(RW * NZ), sharp: new Float32Array(RW * NZ), fine: new Float32Array(RW * NZ) }
  const at = (x, y, k, wide) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); const g = (a, b) => seed(((a % wide) + wide) % wide, b, k); return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < RW; i++) {
    const z = (j / NZ) * 6
    let a = 0, b = 0
    for (const [f, w, k] of [[16, 0.55, 1], [32, 0.3, 2], [64, 0.15, 3]]) { const v = at((i / RW) * f, z * (f / 16), k, f); a += w * (v * 2 - 1); b += w * (1 - Math.abs(v * 2 - 1)) }
    out.soft[j * RW + i] = a; out.sharp[j * RW + i] = b; out.fine[j * RW + i] = seed(i, j, 9) * 2 - 1
  }
  return out
})()
const pick = (tex, m, j) => { const u = ((m / 3) % RW + RW) % RW, i = u | 0, f = u - i; return tex[j * RW + i] * (1 - f) + tex[j * RW + ((i + 1) % RW)] * f }

// trees: [side, km from the edge, z, size, kind], away from the river
const TREES = (() => { let s = 11; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }; const l = []; for (const side of ['L', 'R']) for (let k = 0; k < 44; k++) { const m = 30 + r() * 760, z = 0.05 + r() * 0.92; if (Math.abs(z - riverAt(side === 'L' ? -m : m)) > 0.13) l.push([side, m, z, 0.8 + r() * 0.5, r() < 0.45 ? 1 : 0]) } return l.sort((a, b) => b[2] - a[2]) })()
/** The river runs across the join, at this depth of the block. */
export function riverAt(m) { return 0.5 + 0.09 * Math.sin(m / 95) + 0.035 * Math.sin(m / 33 + 1) }

const mixc = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]
const GRASS = [116, 168, 74], MEADOW = [156, 190, 92], WOOD = [74, 128, 62], ROCKY = [142, 116, 92], STONE = [122, 112, 108], SNOW = [248, 251, 255], SAND = [231, 211, 156], RIVER = [74, 178, 240]
const SHALLOW = [86, 184, 206], OCEAN = [28, 96, 150], ASH = [104, 86, 80]

export function painter() {
  const N = NI * NZ
  const hgt = [new Float32Array(N), new Float32Array(N)]
  const col = [new Float32Array(N * 3), new Float32Array(N * 3)]
  let img = null
  let small = null
  let G = null // where everything is

  /** Heights and colours of one plate: i from its edge at the join (x = 0) out to `half` km, j into the depth. */
  function field(p, k, side, half) {
    const H = hgt[k], C = col[k], dir = side === 'L' ? -1 : 1, wetSide = isSea(p, side)
    const cx = coneX(p), cones = p.cone > 0.02 && p.on === side, deep = DX / PX / 0.62 // km of depth, for round volcanoes
    const calm = Math.max(p.fold, side === 'L' ? p.oldL : p.oldR)
    for (let i = 0; i < NI; i++) {
      const ax = (i / (NI - 1)) * half, x = dir * ax, d = ax - p.sea / 2
      const out = coastAway(p, x), wet = wetSide || d < 0, m = wet ? 0 : rock(p, d), mm = dir * (m + 1500)
      const base = wet ? floor(p, out, x) : 0
      for (let j = 0; j < NZ; j++) {
        const z = j / (NZ - 1), n = j * NI + i
        const soft = pick(grain.soft, wet ? x + 700 + dir * p.sea / 2 : mm, j), fine = pick(grain.fine, wet ? x * 2 : mm * 2, j)
        let h
        let river = 0
        if (wet) h = base + soft * 5 * Math.min(1, Math.max(0, out) / 60)
        else {
          const wob = 46 * ease(z, 0, 0.12) * (pick(grain.soft, dir * 700, j) + 0.7 * pick(grain.soft, mm * 0.5, j))
          h = hills(p, side, d, wob * Math.min(1, calm) * ease(d, 0, 60))
          const high = h - 10
          if (high > 6) h += (pick(grain.sharp, mm * 1.6, j) - 0.55) * high * 0.75 * ease(z, 0, 0.1)
          else h += soft * 4 * Math.min(1, d / 40)
          const rz = Math.abs(z - riverAt(dir * m))
          const wide = 0.012 * (1 - ease(d, 0, 130)) // wider at the join, where it breaks
          river = high < 34 ? (1 - ease(rz, 0.034 + wide, 0.058 + wide)) * (1 - ease(high, 14, 34)) : 0
          h -= river * 5
        }
        let cone = 0
        if (cones) for (const [cz, big] of ROW) { const r = Math.hypot(x - cx, (z - cz) * deep); if (r < CONE_WIDE) cone = Math.max(cone, coneAt(p, r, big, wet ? -DEEP : 0)) }
        h += cone
        H[n] = h
        // colour
        let c
        if (wet && h < 0) c = mixc(SHALLOW, OCEAN, Math.min(1, -h / 52))
        else {
          const high = h - 10
          c = mixc(GRASS, soft > 0 ? MEADOW : WOOD, Math.min(1, Math.abs(soft) * 1.9))
          if (high > 16) c = mixc(c, ROCKY, ease(high + fine * 6, 18, 52))
          if (high > 50) c = mixc(c, STONE, ease(high, 55, 95))
          if (!cone) { const line = 78 + soft * 16 + fine * 7; if (high > line) c = mixc(c, SNOW, ease(high, line, line + 9)) }
          if (!wet && d < 30 && p.sea > 8) c = mixc(SAND, c, ease(d + soft * 8, 9, 24))
          if (cone > 4) { c = mixc(c, ASH, ease(cone, 4, 26)) }
          if (river) c = mixc(c, RIVER, river)
        }
        const g = 1 + fine * 0.035
        C[n * 3] = c[0] * g; C[n * 3 + 1] = c[1] * g; C[n * 3 + 2] = c[2] * g
      }
    }
    // light from the left and a little from the front
    const sx = (half / (NI - 1)) * PX * 2, sz = (DX / 0.62 / (NZ - 1)) * 2
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NI; i++) {
      const n = j * NI + i
      if (H[n] < 0) { const gl = 0.95 + 0.1 * (j / NZ); C[n * 3] *= gl; C[n * 3 + 1] *= gl; C[n * 3 + 2] *= gl; continue }
      const hx = dir * (H[j * NI + Math.min(NI - 1, i + 1)] - H[j * NI + Math.max(0, i - 1)]) / sx
      const hz = (H[Math.min(NZ - 1, j + 1) * NI + i] - H[Math.max(0, j - 1) * NI + i]) / sz
      const l = Math.hypot(hx, hz, 1), dot = (hx * 0.62 + 0.72 + hz * 0.3) / l
      const s = 0.42 + 0.82 * Math.max(0, dot)
      C[n * 3] = Math.min(255, C[n * 3] * s); C[n * 3 + 1] = Math.min(255, C[n * 3 + 1] * s); C[n * 3 + 2] = Math.min(255, C[n * 3 + 2] * (s * 0.92 + 0.08))
    }
  }

  function place(W, H, p, { upright, low = 0, side = 0.5, head = 0, slides = 1, right = 0, dpr = 1, foot = 158 }) {
    const half = upright ? 330 : 540
    const wide = 2 * half * PX, out = (slides * GAP * DX) / 2, room = { l: 18 + out, r: 22 + out, t: upright ? 150 : 138, b: foot }
    const tall = room.t + DY + room.b + 22, k = Math.min((W - right) / (wide + DX + room.l + room.r), (H - low - head) / tall)
    const v = Math.max(1, Math.min(1.45, (H - low - head) / k / tall)) // an upright phone has room to spare: everything is higher there
    const over = Math.max(0, (H - low - head) / (k * v) - tall), deep = room.b + Math.min(40, over * 0.3)
    const cx = room.l + half * PX + ((W - right) / k - wide - DX - room.l - room.r) * side
    // the join falls on a whole pixel, so that no hair line shows between the two halves
    return { W, H, k, v, half, deep, cx: Math.round(cx * k * dpr) / (k * dpr), y0: (H - low) / (k * v) - 16 - deep - (over - Math.min(40, over * 0.3)) * 0.4, off: (sd) => (p.slide * GAP) / 2 * (sd === 'L' ? -1 : 1) }
  }
  const X = (x, z) => G.cx + x * PX + z * DX
  const Y = (h, z) => G.y0 - h - z * DY
  const read = (side, x, z) => { // height at a place of a plate, sea level at the least
    const H = hgt[side === 'L' ? 0 : 1], i = Math.min(NI - 2, (Math.abs(x) / G.half) * (NI - 1)), j = Math.max(0, Math.min(NZ - 1.001, z * (NZ - 1))), a = i | 0, b = j | 0, u = i - a, v = j - b
    return (H[b * NI + a] * (1 - u) + H[b * NI + a + 1] * u) * (1 - v) + (H[(b + 1) * NI + a] * (1 - u) + H[(b + 1) * NI + a + 1] * u) * v
  }

  /** The top of the land into the small picture, column by column, from the front to the back. */
  function top(ctx) {
    const q = Math.min(1, 1000 / G.W) * G.k, qy = q * G.v // picture points a drawing unit
    const w = Math.round((G.W / G.k) * q), h = Math.round((G.H / (G.k * G.v)) * qy)
    if (!small || small.width !== w || small.height !== h) { small = document.createElement('canvas'); small.width = w; small.height = h; img = small.getContext('2d').createImageData(w, h) }
    const data = new Uint32Array(img.data.buffer)
    data.fill(0)
    const offL = G.off('L'), offR = G.off('R'), z0 = Math.min(offL, offR), z1 = 1 + Math.max(offL, offR), rows = Math.round((NZ - 1) * (z1 - z0))
    for (let c = 0; c < w; c++) {
      let yb = -1, r0, g0, b0, last, open = false
      for (let s = 0; s <= rows; s++) {
        const z = z0 + ((z1 - z0) * s) / rows, x = (c / q - G.cx - z * DX) / PX, left = x < 0
        const zl = z - (left ? offL : offR), ax = left ? -x : x
        if (zl < -0.001 || zl > 1.001 || ax > G.half) { open = false; continue }
        const k = left ? 0 : 1, fi = (ax / G.half) * (NI - 1), i = Math.min(NI - 2, fi | 0), u = fi - i, j = Math.max(0, Math.min(NZ - 1, Math.round(zl * (NZ - 1)))), n = j * NI + i
        const H = hgt[k], C = col[k]
        const hh = Math.max(0, H[n] * (1 - u) + H[n + 1] * u)
        const r = C[n * 3] * (1 - u) + C[n * 3 + 3] * u, g = C[n * 3 + 1] * (1 - u) + C[n * 3 + 4] * u, b = C[n * 3 + 2] * (1 - u) + C[n * 3 + 5] * u
        const y = (G.y0 - hh - z * DY) * qy
        if (yb < 0 || (!open && y > yb)) { if (yb < 0) yb = Math.ceil(y) }
        else if (y < yb) {
          const from = yb, to = Math.max(0, Math.floor(y)), span = Math.max(1, last - y), smooth = open
          for (let py = from - 1; py >= to; py--) {
            const t = smooth ? Math.min(1, Math.max(0, (last - py) / span)) : 1
            if (py < h) data[py * w + c] = 0xff000000 | ((b0 + (b - b0) * t) << 16) | ((g0 + (g - g0) * t) << 8) | (r0 + (r - r0) * t)
          }
          yb = to
        }
        last = y; r0 = r; g0 = g; b0 = b; open = true
      }
    }
    small.getContext('2d').putImageData(img, 0, 0)
    ctx.drawImage(small, 0, 0, G.W / G.k, G.H / (G.k * G.v))
  }

  /** The cut front of one plate. */
  function face(ctx, p, side, look) {
    const dir = side === 'L' ? -1 : 1, z = G.off(side), wetSide = isSea(p, side), low = G.deep
    ctx.save()
    ctx.translate(z * DX, -z * DY)
    const sx = (x) => G.cx + x * PX, sy = (h) => G.y0 - h
    const a = dir < 0 ? -G.half : 0, b = dir < 0 ? 0 : G.half
    const xs = Array.from({ length: 151 }, (_, i) => a + ((b - a) * i) / 150)
    const topOf = (x) => read(side, x, 0) // with the water below the sea counted
    const path = (list) => { ctx.beginPath(); list.forEach(([x, y], i) => (i ? ctx.lineTo(sx(x), y) : ctx.moveTo(sx(x), y))) }
    const shape = (hi, lo) => { path([...xs.map((x) => [x, hi(x)]), ...[...xs].reverse().map((x) => [x, lo(x)])]); ctx.closePath() }
    // everything stays inside the front
    ctx.beginPath(); ctx.rect(sx(a), G.y0 - 260, (b - a) * PX, 260 + low); ctx.clip()
    const bottom = G.y0 + low
    // the mantle
    shape((x) => sy(topOf(x)), () => bottom); ctx.fillStyle = HOT; ctx.fill()
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(214,69,42,.35)'
    for (let i = 0; i < 46; i++) { const u = (i * 0.618034) % 1, v = (i * 0.7548777) % 1; ctx.beginPath(); ctx.arc(sx(-G.half + u * 2 * G.half), G.y0 + 62 + v * (low - 50), 4 + (i % 4) * 1.6, 0, 7); ctx.fill() }
    ctx.restore()
    const s = p.on === 'L' ? -1 : 1
    const edge = s * (p.sea / 2)
    const under = p.slab > 0.02 && side === p.on
    if (under) { // the sea floor goes down under the land
      const R = 74, ang = 0.74, len = 40 + p.slab * 330
      const at = (q, o = 0) => { const arc = R * ang; let x, y, t; if (q < arc) { t = q / R; x = R * Math.sin(t); y = R * (1 - Math.cos(t)) } else { t = ang; x = R * Math.sin(ang) + (q - arc) * Math.cos(ang); y = R * (1 - Math.cos(ang)) + (q - arc) * Math.sin(ang) } return [G.cx + edge * PX + s * (x - 10 + o * Math.sin(t)), G.y0 - DEEP + 14 + y - o * Math.cos(t)] }
      const list = (o) => Array.from({ length: 41 }, (_, i) => at((len * i) / 40, o))
      const pts = [...list(13), ...list(-13).reverse()]
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath()
      ctx.fillStyle = OCEANIC; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke()
      ctx.strokeStyle = '#5d4431'; ctx.lineWidth = 3; ctx.beginPath()
      for (let q = (p.run + 600 - p.sea) % 60; q < len - 6; q += 60) { const m = at(q, 12), n = at(q, -12); ctx.moveTo(...m); ctx.lineTo(...n) } ctx.stroke()
      if ((p.cone > 0.05 || p.slab > 0.7) && !look.cold) { // where the rock melts
        const u = Math.max(ease(p.slab, 0.6, 1), ease(p.cone, 0, 0.3)), mx = G.cx + coneX(p) * PX
        ctx.globalAlpha = u * (p.live ? 1 : 0.5); ctx.fillStyle = MAGMA; ctx.beginPath(); ctx.ellipse(mx, G.y0 + 112, 34, 13, 0, 0, 7); ctx.fill(); ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(mx, G.y0 + 113, 18, 6, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1
      }
    }
    const wetAt = (x) => wetSide || Math.abs(x) < p.sea / 2
    // the sea floor: new crust in the middle, older and darker further out
    if (wetSide || p.sea > 1) {
      const e = wetSide ? G.half : p.sea / 2, xs2 = Array.from({ length: 61 }, (_, i) => dir * e * (i / 60)), shelf = p.slab > 0.5 || p.left !== p.right, fl = (x) => (shelf && coastAway(p, x) < 16 && (wetSide || side === p.on) ? DEEP : Math.min(read(side, x, 0), floor(p, coastAway(p, x), x) + 5))
      if (shelf) { path([[dir * Math.max(0, e - 24) * (wetSide ? 0 : 1), sy(DEEP) + 26], [dir * (wetSide ? 24 : Math.max(0, e - 24)), sy(DEEP)], ...[...xs2].filter((x) => (wetSide ? Math.abs(x) < 24 : e - Math.abs(x) < 24)).sort((q, w) => (wetSide ? Math.abs(w) - Math.abs(q) : Math.abs(q) - Math.abs(w))).map((x) => [x, sy(read(side, x, 0))]), [dir * (wetSide ? 0 : e), sy(LAND)], [dir * (wetSide ? 0 : e), sy(DEEP) + 26]]); ctx.closePath(); ctx.fillStyle = '#9b6a55'; ctx.fill() }
      path([...xs2.map((x) => [x, sy(fl(x))]), ...[...xs2].reverse().map((x) => [x, sy(fl(x) - 26)])]); ctx.closePath()
      if (wetSide) ctx.fillStyle = OCEANIC
      else { const g = ctx.createLinearGradient(sx(0), 0, sx(dir * 300), 0); g.addColorStop(0, '#e79a48'); g.addColorStop(0.35, NEWCRUST); g.addColorStop(1, '#a06f43'); ctx.fillStyle = g }
      ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke()
      ctx.strokeStyle = wetSide ? '#5d4431' : '#94591f'; ctx.lineWidth = 3; ctx.beginPath()
      if (wetSide) for (let q = p.run % 60 - 60; q < G.half; q += 60) { const x = dir * (G.half - q); if (Math.abs(x) < e - 4 && x * dir > 2) { const y = sy(floor(p, coastAway(p, x), x)); ctx.moveTo(sx(x), y); ctx.lineTo(sx(x), y + 26) } }
      else for (let q = e - 40; q > 8; q -= 40) { const x = dir * q, y = sy(floor(p, coastAway(p, x), x)); ctx.moveTo(sx(x), y); ctx.lineTo(sx(x), y + 26) }
      ctx.stroke()
    }
    // the land: layers that bend with it, over a root that is deeper under mountains
    if (!wetSide) {
      const d0 = p.sea / 2, xs3 = Array.from({ length: 121 }, (_, i) => dir * (d0 + ((G.half - d0) * i) / 120))
      const h0 = (x) => hills(p, side, Math.abs(x) - d0), coast = Math.min(1, p.sea / 60)
      const shut = (x) => 1 - coast * (1 - ease(Math.abs(x) - d0, -6, 70)) // thin at the coast
      const thick = 13 * (1 + 0.1 * p.fold)
      const below = (n) => (x) => sy(h0(x) * (n > 4 ? 0.9 : 1)) + n * thick * (0.35 + 0.65 * shut(x))
      const rootAt = (x) => G.y0 + (30 + 48 * shut(x)) + 0.5 * Math.max(0, h0(x) - 10)
      const band = (hi, lo, fill, line = 2.2) => { path([...xs3.map((x) => [x, hi(x)]), ...[...xs3].reverse().map((x) => [x, lo(x)])]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (line) { ctx.strokeStyle = INK; ctx.lineWidth = line; ctx.stroke() } }
      band((x) => sy(h0(x)), (x) => Math.max(rootAt(x), below(4)(x) + 8), ROOT, 3)
      STRATA.forEach((c, n) => band(below(n), below(n + 1), c, 1.8))
      band((x) => sy(topOf(x)), (x) => sy(h0(x)) + 5, '#5f9440', 0)
    }
    // the first volcano, cut open
    if (p.cone > 0.02 && side === p.on) {
      const c = coneX(p), wet = wetAt(c), w = CONE_WIDE * 0.96, ground = (x) => (wet ? floor(p, coastAway(p, x), x) : hills(p, side, Math.abs(x) - p.sea / 2))
      const cone = (g) => { const pts = []; for (let i = -40; i <= 40; i++) { const x = c + (w * i) / 40, h = ground(x) + coneAt(p, Math.abs(x - c), 1, wet ? -DEEP : 0) * g; pts.push([x, sy(h)]) } return pts }
      ;[[1, '#59413a'], [0.8, '#b4babf'], [0.7, '#59413a'], [0.46, '#b4babf'], [0.36, '#59413a']].forEach(([g, f], i) => { path([...cone(g), ...cone(0).reverse()]); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); if (!i) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke() } })
      const mouth = sy(ground(c) + coneAt(p, 0, 1, wet ? -DEEP : 0)), mx = sx(c), hot = p.live ? MAGMA : '#6d4b40', feet = G.y0 + 106
      ctx.fillStyle = hot; ctx.beginPath(); ctx.moveTo(mx - 15, feet); ctx.quadraticCurveTo(mx - 6, feet - 26, mx - 5, feet - 44); ctx.lineTo(mx - 5, mouth + 1); ctx.lineTo(mx + 5, mouth + 1); ctx.lineTo(mx + 5, feet - 44); ctx.quadraticCurveTo(mx + 6, feet - 26, mx + 15, feet); ctx.fill()
    }
    // hot rock comes up where the plates pull apart
    if (p.ridge > 0.02 && p.sea > 2) {
      const y = sy(floor(p, coastAway(p, 0), 0)), g = p.ridge
      ctx.fillStyle = MAGMA; ctx.globalAlpha = Math.min(1, g * 1.2); ctx.beginPath(); ctx.moveTo(sx(0) - 60, bottom + 2); ctx.quadraticCurveTo(sx(0) - 12, y + 70, sx(0) - 7, y); ctx.lineTo(sx(0) + 7, y); ctx.quadraticCurveTo(sx(0) + 12, y + 70, sx(0) + 60, bottom + 2); ctx.fill()
      ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(sx(0), y, 26, 8, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1
    }
    // the water, seen through its cut side
    if (wetSide || p.sea > 1) {
      const e = wetSide ? G.half : p.sea / 2, xs2 = Array.from({ length: 61 }, (_, i) => dir * e * (i / 60))
      path([...xs2.map((x) => [x, sy(0)]), ...[...xs2].reverse().map((x) => [x, sy(Math.min(0, read(side, x, 0)))])]); ctx.closePath()
      const g = ctx.createLinearGradient(0, sy(0), 0, sy(DEEP)); g.addColorStop(0, 'rgba(86,184,214,.82)'); g.addColorStop(1, 'rgba(24,92,148,.9)'); ctx.fillStyle = g; ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(dir * e), sy(0)); ctx.stroke()
    }
    // an edge all round
    ctx.strokeStyle = INK; ctx.lineWidth = 3; path(xs.map((x) => [x, sy(Math.max(wetAt(x) ? 0 : -99, topOf(x)))])); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(sx(a), bottom - 1.5); ctx.lineTo(sx(b), bottom - 1.5); ctx.stroke()
    if (dir < 0) { ctx.beginPath(); ctx.moveTo(sx(a) + 1.5, sy(topOf(a))); ctx.lineTo(sx(a) + 1.5, bottom); ctx.stroke() }
    if (p.sea < 1 && !p.slide) { ctx.strokeStyle = '#ff4133'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx(0), sy(topOf(0)) + 2); ctx.lineTo(sx(0), sy(topOf(0)) + 78); ctx.stroke() }
    if (look.arrows) arrow(ctx, sx(dir * G.half * 0.74), G.y0 + low - 34, look.arrows, dir)
    ctx.restore()
  }
  /** A cut side that is seen when a plate is further back: the plane x, from z0 to z1. */
  function wall(ctx, side, x, z0, z1, p) {
    if (z1 - z0 < 0.002) return
    const n = 14, off = G.off(side)
    const zs = Array.from({ length: n + 1 }, (_, i) => z0 + ((z1 - z0) * i) / n)
    const strip = (hi, lo, fill) => { ctx.beginPath(); zs.forEach((z, i) => (i ? ctx.lineTo(X(x, z), hi(z)) : ctx.moveTo(X(x, z), hi(z)))); [...zs].reverse().forEach((z) => ctx.lineTo(X(x, z), lo(z))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill() }
    const wet = isSea(p, side) || Math.abs(x) < p.sea / 2 - 1
    const h = (z) => read(side, x, z - off)
    strip((z) => Y(h(z), z), (z) => G.y0 + G.deep - z * DY, '#c9705a')
    if (wet) { strip((z) => Y(h(z), z), (z) => Y(h(z) - 26, z), '#6f5540'); strip((z) => Y(0, z), (z) => Y(Math.min(0, h(z)), z), '#2a7fae') } else { strip((z) => Y(h(z), z), (z) => Y(h(z) - 88, z), '#6a4c3a'); STRATA.forEach((_, i) => strip((z) => Y(h(z) - i * 14, z), (z) => Y(h(z) - i * 14 - 13, z), ['#ab9068', '#8f5d39', '#b8a680', '#7b5343', '#9f7a4c'][i])) }
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5
    ctx.beginPath(); zs.forEach((z, i) => (i ? ctx.lineTo(X(x, z), Y(Math.max(wet ? 0 : -99, h(z)), z)) : ctx.moveTo(X(x, z), Y(Math.max(wet ? 0 : -99, h(z)), z)))); ctx.lineTo(X(x, z1), G.y0 + G.deep - z1 * DY); ctx.lineTo(X(x, z0), G.y0 + G.deep - z0 * DY); ctx.closePath(); ctx.stroke()
  }

  /** Is the ground at this place in sight, or is a mountain in front of it? */
  function seen(side, x, z, h) {
    const px = X(x, z), py = Y(h, z)
    for (let q = z - 0.04; q > -0.3; q -= 0.05) {
      const xx = (px - G.cx - q * DX) / PX, sd = xx < 0 ? 'L' : 'R', zl = q - G.off(sd)
      if (zl < 0 || zl > 1 || Math.abs(xx) > G.half) continue
      if (Y(Math.max(0, read(sd, xx, zl)), q) < py - 5) return false
    }
    return true
  }
  const put = (ctx, name, x, y, size) => { const s = sprite(name); if (s) ctx.drawImage(s.img, x - size * s.ax, y - (size * s.ay) / G.v, size * s.w, (size * s.h) / G.v) }

  function draw(ctx, W, H, p, look = {}) {
    G = place(W, H, p, look)
    field(p, 0, 'L', G.half); field(p, 1, 'R', G.half)
    ctx.save()
    const d = look.dpr || 1, w = W / G.k, h = H / (G.k * G.v)
    ctx.scale(G.k * d, G.k * d)
    if (look.sky !== null) sky(ctx, w, h * G.v, SKIES[look.sky || 0], look.sky || 0, look.bodies || BODIES)
    ctx.scale(1, G.v)
    // a soft shadow under the block, so that it floats
    ctx.save(); ctx.translate(G.cx + DX * 0.2, G.y0 + G.deep + 10); ctx.scale(1, 0.05); const sh = ctx.createRadialGradient(0, 0, 10, 0, 0, G.half * PX * 1.05); sh.addColorStop(0, 'rgba(5,12,24,.55)'); sh.addColorStop(1, 'rgba(5,12,24,0)'); ctx.fillStyle = sh; ctx.fillRect(-w, -900, 2 * w, 1800); ctx.restore()
    if (p.live && p.cone > 0.1) smoke(ctx, p, look.time || 0)
    top(ctx)
    const oL = G.off('L'), oR = G.off('R')
    wall(ctx, 'R', G.half, oR, 1 + oR, p)
    face(ctx, p, 'R', look)
    wall(ctx, 'L', 0, oL, oR, p)
    face(ctx, p, 'L', look)
    if (p.live && p.cone > 0.1) lava(ctx, p)
    if (look.trees !== false) for (const [side, m, z, big, kind] of TREES) {
      const wet = isSea(p, side), x = (side === 'L' ? -1 : 1) * (p.sea / 2 + squeezed(p, m))
      if (wet || Math.abs(x) > G.half - 12) continue
      const hh = read(side, x, z), zz = z + G.off(side)
      if (hh > 58 || hh < 3 || (p.cone > 0.1 && side === p.on && Math.abs(x - coneX(p)) < 76) || !seen(side, x, zz, hh)) continue
      put(ctx, kind ? 'pine' : 'tree', X(x, zz), Y(hh, zz) + 2, 30 * big * (1.1 - 0.3 * z))
    }
    if (look.ends) for (const [side, x] of [['L', -7], ['R', 7]]) { // the two ends of a broken river
      const z = riverAt(0), zz = z + G.off(side), cx = X(x, zz), cy = Y(read(side, x, z), zz)
      for (const [c, lw] of [['#07111c', 9], ['#ffffff', 5]]) { ctx.beginPath(); ctx.ellipse(cx, cy, 25, 17, 0, 0, 7); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.stroke() }
    }
    const list = p.riders.map((r) => ({ ...r, side: r.x < 0 ? 'L' : 'R' })).sort((a, b) => b.z - a.z)
    for (const r of list) {
      if (r.born <= 0 || Math.abs(r.x) > G.half - 6) continue
      const hh = read(r.side, r.x, r.z), zz = r.z + G.off(r.side), size = (r.kind === 'bruno' ? 62 : r.kind === 'flag' ? 58 : r.kind === 'tree' ? 44 : r.kind === 'bone' ? 34 : 40) * (1.08 - 0.25 * r.z) * r.born
      const x = X(r.x, zz), y = Y(hh, zz)
      if (r.kind === 'shell' && look.ring !== false) { ctx.beginPath(); ctx.ellipse(x, y - (size * 0.4) / G.v, size * 0.72, (size * 0.72) / G.v, 0, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke() }
      put(ctx, r.kind, x, y + 1, size)
    }
    ctx.restore()
  }
  function sky(ctx, w, h, [a, b, c], n, bodies) {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(0.5, b); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#fff'
    for (let i = 0; i < 46; i++) { const u = (i * 0.618034 + n * 0.13) % 1, v = (i * 0.7548777) % 1; ctx.globalAlpha = (1 - v) * 0.7; ctx.beginPath(); ctx.arc(u * w, v * h * 0.42, 0.8 + (i % 3) * 0.6, 0, 7); ctx.fill() }
    ctx.globalAlpha = 1
    // a moon and a planet with a ring
    const moon = (x, y, r, tone) => { const m = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); m.addColorStop(0, tone[0]); m.addColorStop(1, tone[1]); ctx.fillStyle = m; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill() }
    if (bodies.moon) moon(w * bodies.moon[0], h * bodies.moon[1], 24, ['rgba(255,255,255,.9)', 'rgba(255,255,255,.35)'])
    if (!bodies.ring) return
    const px = w * bodies.ring[0], py = h * bodies.ring[1]
    ctx.strokeStyle = 'rgba(255,235,205,.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(px, py, 60, 15, -0.3, Math.PI, 2 * Math.PI); ctx.stroke()
    moon(px, py, 32, ['rgba(255,214,170,.95)', 'rgba(222,140,104,.75)'])
    ctx.beginPath(); ctx.ellipse(px, py, 60, 15, -0.3, 0, Math.PI); ctx.stroke()
  }
  const mouthOf = (p, [cz, big]) => { const x = coneX(p), zz = cz + G.off(p.on); return [X(x, zz), Y(read(p.on, x, cz), zz), big] }
  function smoke(ctx, p, time) {
    for (const row of [...ROW].reverse()) {
      const [x, y, big] = mouthOf(p, row), s = big * Math.min(1, p.cone) * 0.95
      for (let i = 0; i < 13; i++) { const u = (i / 13 + time * 0.22) % 1; ctx.globalAlpha = Math.min(1, u * 7) * (1 - u) * 0.8; ctx.fillStyle = i % 3 ? '#dfe3e7' : '#aab1b8'; ctx.beginPath(); ctx.arc(x + s * (u * u * 96 + Math.sin(i * 2.4) * 22 * u), y - s * (4 + u * 104), s * (6 + 24 * u), 0, 7); ctx.fill() }
      ctx.globalAlpha = 1
    }
  }
  function lava(ctx, p) {
    for (const row of [...ROW].reverse()) {
      const [x, y, big] = mouthOf(p, row), s = big * Math.min(1, p.cone), tall = coneHeight(p.cone) * big
      ctx.strokeStyle = MAGMA; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      ctx.beginPath(); ctx.moveTo(x + 6 * s, y); ctx.quadraticCurveTo(x + 15 * s, y + tall * 0.3, x + 22 * s, y + tall * 0.55); ctx.stroke()
      ctx.strokeStyle = GLOW; ctx.lineWidth = 2.6 * s; ctx.stroke()
      ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y + 1, 9 * s, 3.6 * s, 0, 0, 7); ctx.fill()
      ctx.fillStyle = MAGMA; for (let i = 0; i < 6; i++) { const a = -0.4 - i * 0.42; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 21 * s * (1 + (i % 2) * 0.5), y + Math.sin(a) * 25 * s * (1 + (i % 3) * 0.3), 2.8 * s, 0, 7); ctx.fill() }
    }
  }

  return {
    draw,
    /** Where everything will be, without drawing: for words and flags laid over the block. */
    measure(W, H, p, look = {}) { G = place(W, H, p, look); field(p, 0, 'L', G.half); field(p, 1, 'R', G.half) },
    /** The point `deep` units under the ground at x km, on the cut front. */
    below: (x, deep) => [X(x, 0) * G.k, (G.y0 + deep) * G.k * G.v],
    spot(side, m, z, p) { const x = riderX(p, { plate: side, m }), zz = z + G.off(side), h = read(x < 0 ? 'L' : 'R', x, z); return [X(x, zz) * G.k, Y(h, zz) * G.k * G.v, h] },
    mouth: (p) => { const [x, y] = mouthOf(p, ROW[0]); return [x * G.k, y * G.k * G.v] },
    under(px, py, p) {
      const sx = px / G.k, sy = py / (G.k * G.v)
      let best = null
      for (let zz = -0.45; zz <= 1.45; zz += 0.02) {
        const x = (sx - G.cx - zz * DX) / PX, side = x < 0 ? 'L' : 'R', z = zz - G.off(side)
        if (z < 0 || z > 1 || Math.abs(x) > G.half) continue
        const h = read(side, x, z), off = Math.abs(Y(Math.max(0, h), zz) - sy)
        if (!best || off < best.off - 1) best = { off, side, x, z, h }
      }
      if (!best || best.off > 26) { // the cut front counts as the ground just behind it
        for (const side of ['L', 'R']) { const zz = G.off(side), x = (sx - G.cx - zz * DX) / PX; if ((side === 'L') === (x < 0) && Math.abs(x) <= G.half && sy > Y(Math.max(0, read(side, x, 0)), zz) && sy < Y(-G.deep, zz)) best = { side, x, z: 0.06, off: 0 } }
        if (!best || best.off > 26) return null
      }
      const wet = isSea(p, best.side) || Math.abs(best.x) < p.sea / 2
      return { side: best.side, z: best.z, x: best.x, wet, m: wet ? best.x / (p.sea / 2 || 1) : rock(p, Math.abs(best.x) - p.sea / 2) }
    },
    topAt: (p, x) => { const side = x < 0 ? 'L' : 'R', z = G.off(side); return [X(x, z) * G.k, Y(front(p, x), z) * G.k * G.v] },
    get scale() { return G?.k || 1 },
  }
}

/** The way a plate goes, on its cut front: 'in', 'out' (the join is in the middle), 'back' or 'front'. */
function arrow(ctx, x, y, how, dir) {
  const v = how === 'together' ? [-dir, 0] : how === 'apart' ? [dir, 0] : dir > 0 ? [0.84, -0.54] : [-0.84, 0.54]
  const l = 42
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  for (const [c, w] of [[INK, 19], ['#ffffff', 11]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-v[0] * l, -v[1] * l); ctx.lineTo(v[0] * l, v[1] * l)
    ctx.moveTo(v[0] * l - v[0] * 24 - v[1] * 20, v[1] * l - v[1] * 24 + v[0] * 20); ctx.lineTo(v[0] * l, v[1] * l); ctx.lineTo(v[0] * l - v[0] * 24 + v[1] * 20, v[1] * l - v[1] * 24 - v[0] * 20); ctx.stroke()
  }
  ctx.restore()
}
