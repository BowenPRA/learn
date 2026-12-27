// content/y7-science/U06_4/cuts.js
// The moving pictures of 6.4 as SVG strings, each a function of how far the change has
// gone, so a widget can run them and a still picture or the game can show one moment.
// No text in any of them. The frame is 1452 × 410; under it the ground goes on for DEEPER more, and
// with sky = false the air is left out, so that Cut (parts.jsx) can fill a page with them.
//
//   together(p, time, sky)   an ocean plate goes under a land plate, sinks and melts; a volcano grows
//   apart(p, time, sky)      two plates pull apart; hot rock rises, hardens and makes new crust
//   folds(p, opt)       flat layers of rock pushed into fold mountains; also foldTop(p, v)
//
// TRUE TO THE SCIENCE, NOT TO SCALE. The slab sinks at 40°; the magma starts above it.
// Folded layers keep their length and their area.
import { INK, SEA, LANDC, MANTLE, f1, arrow, seeded } from '../U06_3/art.js'

export const W = 1452
export const H = 410
export const HOT = '#f0a287'
export const OCEANIC = '#8a6a4e'
export const NEWCRUST = '#c9873f'
export const LANDROCK = '#b98a5a'
export const MAGMA = '#ee4b22'
export const GLOW = '#ffb02e'
const SKY = '#e4f2fa'
export const DEEPER = 240 // how far each picture goes on under the frame, for a full page (parts.jsx, Cut)
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const part = (p, a, b) => clamp((p - a) / (b - a))
const pt = ([x, y]) => `${f1(x)} ${f1(y)}`
export const line = (pts) => `M ${pts.map(pt).join(' L ')}`

const rock = (() => { const r = seeded(5); return Array.from({ length: 34 }, () => [r() * W, 270 + r() * 135, 6 + r() * 5]).concat(Array.from({ length: 44 }, () => [r() * W, 420 + r() * 210, 6 + r() * 6])) })()
const mantle = (top) => `<rect x="0" y="${top}" width="${W}" height="${H - top + DEEPER}" fill="${HOT}"/>${rock.filter(([, y]) => y > top + 14).map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${MANTLE}" opacity="0.55"/>`).join('')}`
const tree = (x, y, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="M 0 0 V -24" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><path d="M 0 -62 L 21 -20 H -21 Z" fill="#4a8b3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`
const boat = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M -44 -14 H 44 L 28 8 H -28 Z" fill="#c9643a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M 0 -16 V -66 L 32 -26 H 0" fill="#ffffff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>`

/** Ash puffs above a crater at (x, y), for ever, at time t (seconds). */
export const plume = (x, y, t, s = 1, n = 12) => {
  const r = seeded(9)
  return Array.from({ length: n }, (_, i) => {
    const a = r(), b = r(), u = (t * 0.28 + i / n) % 1
    return `<circle cx="${f1(x + s * (u * u * 70 + (a - 0.5) * 60 * u))}" cy="${f1(y - s * (8 + u * 74))}" r="${f1(s * (7 + 17 * u + b * 6))}" fill="#8d949b" opacity="${f1(Math.min(1, u * 8) * (1 - u) * 1.1)}"/>`
  }).join('')
}
/** Lava drops thrown out of a crater at (x, y). */
export const bombs = (x, y, t, s = 1, n = 9) => {
  const r = seeded(21)
  return Array.from({ length: n }, (_, i) => {
    const a = (r() - 0.5) * 2, v = 0.75 + r() * 0.5, u = (t * 0.62 + i / n) % 1
    return `<circle cx="${f1(x + s * a * 120 * u)}" cy="${f1(y - s * v * (230 * u - 270 * u * u))}" r="${f1(s * (4 + (i % 3) * 1.6))}" fill="${i % 2 ? GLOW : MAGMA}"/>`
  }).join('')
}

/* ── together ──────────────────────────────────────────────────────────── */
const TY = 226, X0 = -60, S1 = 700, ANG = (40 * Math.PI) / 180, R = 240 / ANG
/** The middle line of the ocean plate: flat, then a bend, then down at 40°. */
const slab = (s, off = 0) => {
  let x, y, a
  if (s < S1) {
    x = X0 + s; y = TY; a = 0
  } else if (s < S1 + 240) {
    a = (s - S1) / R; x = X0 + S1 + R * Math.sin(a); y = TY + R * (1 - Math.cos(a))
  } else {
    const d = s - S1 - 240
    a = ANG; x = X0 + S1 + R * Math.sin(a) + d * Math.cos(a); y = TY + R * (1 - Math.cos(a)) + d * Math.sin(a)
  }
  return [x + off * Math.sin(a), y - off * Math.cos(a)]
}
const band = (a, b, half) => { const n = Math.max(2, Math.ceil((b - a) / 14)); const at = (o) => Array.from({ length: n + 1 }, (_, i) => slab(a + ((b - a) * i) / n, o)); return `${line([...at(half), ...at(-half).reverse()])} Z` }
const VOLC_X = 1016
export function together(p, time = 0, sky = true) {
  const push = p * 470, tip = S1 + 60 + push
  const melt = part(p, 0.55, 0.72), rise = part(p, 0.68, 0.84), cone = part(p, 0.8, 1)
  const edge = []
  for (let s = S1 + 60; s < S1 + 330; s += 12) { const q = slab(s, 31); if (q[1] > 280) break; edge.push(q) }
  const marks = []
  for (let s = (push % 90) - 90; s < tip - 8; s += 90) if (s > 0) marks.push(`${line([slab(s, 30), slab(s, -30)])}`)
  const vx = VOLC_X, top = 130 - 86 * cone
  const hills = `L 1452 130 L ${vx + 330} 130 Q ${vx + 250} ${f1(130 - 26 * p)} ${vx + 170} 130 L ${vx - 150} 130 Q ${vx - 175} ${f1(130 - 18 * p)} 758 132 L ${f1(edge[0][0] - 8)} ${f1(edge[0][1])}`
  return `${sky ? `<rect width="${W}" height="${H}" fill="${SKY}"/>` : ''}${mantle(250)}
    <rect x="0" y="146" width="800" height="110" fill="${SEA}"/><path d="M 60 162 h 60 M 420 160 h 70 M 560 172 h 50" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>${boat(250 + push * 0.12, 146)}
    <path d="${line(edge)} L 1100 300 L 690 300 Z" fill="${HOT}"/>
    <path d="${band(0, tip, 30)}" fill="${OCEANIC}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${tip > S1 + 250 ? `<path d="${band(S1 + 250, tip, 28)}" fill="${MAGMA}" opacity="${f1(0.75 * part(p, 0.45, 0.8))}"/>` : ''}
    <path d="${marks.join(' ')}" stroke="#5d4431" stroke-width="5"/>
    ${melt ? `<ellipse cx="${vx}" cy="312" rx="${f1(20 + 42 * melt)}" ry="${f1(8 + 14 * melt)}" fill="${MAGMA}" opacity="${f1(0.5 + melt / 2)}"/>` : ''}
    <path d="${line(edge)} L 1452 282 ${hills} Z" fill="${LANDROCK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 1452 132 L ${vx + 330} 132 Q ${vx + 250} ${f1(132 - 26 * p)} ${vx + 170} 132 L ${vx - 150} 132 Q ${vx - 175} ${f1(132 - 18 * p)} 758 134 L 742 150 H 1452 Z" fill="${LANDC}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${rise ? `<path d="M ${vx - 26} 312 Q ${vx - 10} ${f1(312 - 60 * rise)} ${vx - 8} ${f1(312 - (312 - top) * rise)} H ${vx + 8} Q ${vx + 10} ${f1(312 - 60 * rise)} ${vx + 26} 312 Z" fill="${MAGMA}"/>` : ''}
    ${cone > 0 ? `<path d="M ${f1(vx - 118 * (0.35 + 0.65 * cone))} 132 Q ${vx - 40} ${f1(132 - 40 * cone)} ${vx - 17} ${f1(top)} H ${vx + 17} Q ${vx + 40} ${f1(132 - 40 * cone)} ${f1(vx + 118 * (0.35 + 0.65 * cone))} 132 Z" fill="#7a5a4c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M ${vx - 8} 134 V ${f1(top)} H ${vx + 8} V 134 Z" fill="${MAGMA}"/><path d="M ${vx + 8} ${f1(top)} Q ${vx + 36} ${f1(132 - 50 * cone)} ${f1(vx + 60 * cone)} ${f1(132 - 14 * cone)}" stroke="${MAGMA}" stroke-width="11" fill="none" stroke-linecap="round"/>` : ''}
    ${cone > 0.75 ? plume(vx, top, time, 0.62) + bombs(vx, top, time, 0.4) : ''}
    ${tree(1330, 134, 1)}${tree(1384, 134, 0.8)}
    ${arrow(92, TY, 214, TY, '#ffffff', 11, 34)}${arrow(1400, 214, 1278, 214, '#ffffff', 11, 34)}`
}

/* ── apart ─────────────────────────────────────────────────────────────── */
const CX = W / 2
export function apart(p, time = 0, sky = true) {
  const crack = part(p, 0.04, 0.2), g = part(p, 0.18, 1) * 300, top = 196, low = 262
  const lift = (x) => 34 * part(p, 0.1, 0.45) * Math.exp(-((x - CX) ** 2) / (2 * 80 ** 2))
  const run = (a, b, y) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / 16)); return Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, y - lift(x)] }) }
  const plateBox = (a, b, fill) => `<path d="${line([...run(a, b, top), [b, low], [a, low]])} Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
  const ticks = [-1, 1].map((d) => Array.from({ length: 8 }, (_, i) => CX + d * (g + 70 + i * 90)).filter((x) => x > 0 && x < W).map((x) => `M ${f1(x)} ${f1(top - lift(x))} V ${low}`).join(' ')).join(' ')
  const bands = [-1, 1].map((d) => Array.from({ length: 5 }, (_, i) => CX + d * (g - 60 * i)).filter((x) => (x - CX) * d > 16).map((x) => `M ${f1(x)} ${f1(top - lift(x))} V ${low}`).join(' ')).join(' ')
  const blob = Array.from({ length: 9 }, (_, i) => { const u = (time * 0.22 + i / 9) % 1; return `<circle cx="${f1(CX + Math.sin(i * 2.4) * 74 * (1 - u))}" cy="${f1(404 - u * 170)}" r="${f1(9 - 4 * u)}" fill="${GLOW}" opacity="0.9"/>` }).join('')
  const half = 10 + 12 * crack
  return `<rect y="78" width="${W}" height="${H - 78}" fill="${SEA}"/>${sky ? `<rect width="${W}" height="78" fill="${SKY}"/>` : ''}<path d="M 120 100 h 70 M 420 108 h 60 M 980 102 h 74 M 1240 112 h 60" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>${boat(330, 78)}
    ${mantle(low - 6)}
    <path d="M ${CX - 160 - 130 * crack} ${H + DEEPER} C ${CX - 100 - 90 * crack} 480 ${CX - 40 - 24 * crack} 350 ${CX - half} ${low - 4} H ${CX + half} C ${CX + 40 + 24 * crack} 350 ${CX + 100 + 90 * crack} 480 ${CX + 160 + 130 * crack} ${H + DEEPER} Z" fill="${MAGMA}" opacity="${f1(0.35 + 0.65 * crack)}"/>${crack > 0.3 ? blob : ''}
    ${g > 3 ? plateBox(CX - g, CX + g, NEWCRUST) : ''}
    ${plateBox(-20, CX - g, OCEANIC)}${plateBox(CX + g, W + 20, OCEANIC)}
    <path d="${ticks}" stroke="#5d4431" stroke-width="5"/><path d="${bands}" stroke="#94591f" stroke-width="4"/>
    ${crack > 0 ? `<path d="M ${CX - half} ${low + 4} L ${f1(CX - 6 * crack)} ${f1(low - (low - top + lift(CX)) * crack)} H ${f1(CX + 6 * crack)} L ${CX + half} ${low + 4} Z" fill="${MAGMA}"/>` : ''}
    ${p > 0.25 ? `<path d="M ${CX - 34} ${f1(top - lift(CX) + 6)} Q ${CX} ${f1(top - lift(CX) - 24)} ${CX + 34} ${f1(top - lift(CX) + 6)} Z" fill="${MAGMA}" stroke="${INK}" stroke-width="3"/>${Array.from({ length: 7 }, (_, i) => { const u = (time * 0.35 + i / 7) % 1; return `<circle cx="${f1(CX + Math.sin(i * 1.9 + u * 5) * 20)}" cy="${f1(top - lift(CX) - 20 - u * 92)}" r="${f1(4 + 3 * u)}" fill="none" stroke="#ffffff" stroke-width="3" opacity="${f1(1 - u)}"/>` }).join('')}` : ''}
    ${arrow(CX - 420, 229, CX - 560, 229, '#ffffff', 11, 34)}${arrow(CX + 420, 229, CX + 560, 229, '#ffffff', 11, 34)}`
}

/* ── a house, for the land of slipland.js ──────────────────────────────── */
export const house = (x, y, s, tilt, wall) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(tilt)}) scale(${s})"><path d="M 48 0 L 84 -24 V -84 L 48 -62 Z" fill="#d9b98c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-48" y="-62" width="96" height="62" fill="${wall}" stroke="${INK}" stroke-width="4"/><path d="M -60 -58 L -30 -104 H 18 L 60 -58 Z" fill="#c9643a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M 60 -58 L 18 -104 L 62 -122 L 96 -82 Z" fill="#a84d29" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-12" y="-40" width="26" height="40" fill="#8a5a2b" stroke="${INK}" stroke-width="3"/><rect x="-40" y="-44" width="20" height="20" fill="#dff1fa" stroke="${INK}" stroke-width="3"/></g>`

/* ── folds ─────────────────────────────────────────────────────────────── */
// The rock starts L0 wide. At push p its middle has folds of height A; the width it has
// left is what keeps every layer as long as it was, and the layers thicken by the same
// amount, so no rock is lost.
const L0 = 1132, N = 3.5, LAYERS = ['#d7b98a', '#b5794c', '#e3cfa4', '#9b6a55', '#c79a63']
const T0 = 27, BASE = 258, DEEP = '#7d5a45'
// the snow stops at a rough line, not a straight one
const SNOWLINE = `M 0 0 H ${W} ${Array.from({ length: 67 }, (_, i) => `L ${W - i * 22} ${i % 2 ? 150 : 130}`).join(' ')} Z`
const shapeCache = {}
const shape = (p) => {
  const key = Math.round(p * 400)
  if (shapeCache[key]) return shapeCache[key]
  const A = 140 * (key / 400) ** 1.12
  const y = (v) => A * (0.36 + 0.64 * Math.sin(Math.PI * v) ** 1.2) * Math.sin(Math.PI * v) ** 0.7 * (0.5 - 0.5 * Math.cos(2 * Math.PI * N * v))
  let w = L0
  for (let k = 0; k < 14; k++) { let len = 0; for (let i = 0; i < 240; i++) len += Math.hypot(w / 240, y((i + 1) / 240) - y(i / 240)); w *= L0 / len }
  return (shapeCache[key] = { w, y, thick: (T0 * L0) / w })
}
/** The point of the rock surface that began a share v (0–1) of the way along. */
export const foldTop = (p, v) => { const f = shape(p); return [CX + (v - 0.5) * f.w, BASE - (f.thick - T0) * 5 - f.y(v)] }
export function folds(p, { sea = 1 - part(p, 0.62, 0.9), snow = part(p, 0.86, 1), left = '#c9a27a', right = '#a9b98f', sky = true } = {}) {
  const f = shape(p), n = 120, level = 207
  const at = (k) => Array.from({ length: n + 1 }, (_, i) => { const [x, y] = foldTop(p, i / n); return [x, y + k * f.thick] })
  const lx = CX - f.w / 2, rx = CX + f.w / 2
  const block = (x, w, fill, d) => `<rect x="${f1(x)}" y="196" width="${w}" height="${f1(H - 190 + DEEPER)}" fill="${fill}" stroke="${INK}" stroke-width="5"/><rect x="${f1(x)}" y="196" width="${w}" height="24" fill="${LANDC}" stroke="${INK}" stroke-width="4"/>${tree(x + (d > 0 ? w - 70 : 70), 198, 0.8)}`
  const top = at(0)
  const cap = snow ? top.filter(([, y]) => y < 146) : []
  return `${sky ? `<rect width="${W}" height="${H}" fill="${SKY}"/>` : ''}
    ${sea ? `<g opacity="${f1(sea)}"><rect x="0" y="${level}" width="${W}" height="92" fill="${SEA}"/><path d="M ${f1(CX - 200)} ${level + 9} h 60 M ${f1(CX + 60)} ${level + 11} h 74" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></g>` : ''}
    <path d="${line([...at(4.5), [rx, H + DEEPER], [lx, H + DEEPER]])} Z" fill="${DEEP}"/>
    ${LAYERS.map((c, k) => `<path d="${line([...at(k), ...at(k + 1).reverse()])} Z" fill="${c}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`).join('')}
    ${cap.length ? `<clipPath id="m64-snow"><path d="${SNOWLINE}"/></clipPath><path d="${line([...at(0), ...at(0.62).reverse()])} Z" fill="#ffffff" stroke="${INK}" stroke-width="3" clip-path="url(#m64-snow)" opacity="${f1(snow)}"/>` : ''}
    ${block(lx - 700, 700, left, 1)}${block(rx, 700, right, -1)}
    ${arrow(lx - 150, 262, lx - 28, 262, '#ffffff', 15, 44)}${arrow(rx + 150, 262, rx + 28, 262, '#ffffff', 15, 44)}`
}
