// content/y7-science/U06_4/slipland.js
// THE LAND OF SLIDE 20, seen from above: rice fields, a road, a row of trees and two houses,
// with the join between two plates across the middle (the far plate a little darker). A string of SVG, no text in it.
//
//   land({ u, s, shake, time, dust })
//     u      how far each plate has been pushed, in drawing units (the far one right, the near one left)
//     s      how much of that the join has let go: stuck = 0, all let go = u
//     shake  0–1, how hard the ground shakes · dust 0–1, dust over the join
//   movedAt(y, u, s)   how far the ground at height y has moved sideways
//   joinX(X, y, u, s)  where a line that began at X is now, at height y
//
// TRUE TO THE SCIENCE. Stuck rock bends: far from the join the land has moved, at the join it
// has not. When the join lets go, the land springs straight and every line that crosses it is
// broken by the same distance (elastic rebound). The far side goes to the right, as in the photo
// of the road and the film on the next slides.
// SCALE. The near house is 8 metres wide and 130 units; 200 years × 4 cm = 8 metres = 2 × 65.
import { INK, f1, seeded } from '../U06_3/art.js'
import { house } from './cuts.js'

export const LW = 1600
export const LH = 780
export const JOIN = 430
export const FULL = 65 // u after 200 years
const SK = 0.35
const ROWS = [-20, 95, 212, 330, JOIN, 540, 660, 800]
const COLS = Array.from({ length: 13 }, (_, i) => -560 + i * 205)
export const ROAD = COLS[6] + 30 // it takes the place of a field edge
const TREES = COLS[7] + 46
const FIELD = ['#8dbb4b', '#a6cc58', '#79ad47', '#c8c75c', '#93c06b', '#d9c865', '#86b455']
const DARK = ['#7dab3f', '#96bd4a', '#6b9e3b', '#b9b74c', '#83b05c', '#cab955', '#77a547']

export const movedAt = (y, u, s) => { const d = Math.abs(y - JOIN) / 165; return (y < JOIN ? 1 : -1) * (s + (u - s) * (1 - Math.exp(-d * 1.7))) }
export const joinX = (X, y, u, s) => X + (LH - y) * SK + movedAt(y, u, s)
const joinWave = (x) => 6 * Math.sin(x / 43) + 4 * Math.sin(x / 17)
const pt = ([x, y]) => `${f1(x)} ${f1(y)}`
const steps = (a, b) => { const n = Math.max(2, Math.ceil((b - a) / 34)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n) }
/** The heights just above and just below the join belong to different plates. */
const inside = (y, a) => (y === JOIN ? (a < JOIN ? JOIN - 0.01 : JOIN + 0.01) : y)
const side = (X, a, b, u, s) => steps(a, b).map((y) => [joinX(X, inside(y, a), u, s), y])
const strip = (X0, X1, a, b, u, s) => `M ${side(X0, a, b, u, s).map(pt).join(' L ')} L ${side(X1, a, b, u, s).reverse().map(pt).join(' L ')} Z`
const thread = (X, a, b, u, s) => `M ${side(X, a, b, u, s).map(pt).join(' L ')}`

const rnd = seeded(12)
// the field over the join is one field: its two halves have one colour
const KIND = ROWS.slice(0, -1).map((_, r) => COLS.slice(0, -1).map(() => [Math.floor(rnd() * FIELD.length), rnd() < 0.62, r]))
KIND[4] = KIND[3]
const TREE_YS = [30, 88, 146, 204, 262, 320, 378, 482, 540, 598, 656, 714, 772]

const tree = (x, y, sway) => `<ellipse cx="${f1(x + 20)}" cy="${f1(y + 5)}" rx="34" ry="13" fill="#24401a" opacity="0.32"/><path d="M ${f1(x)} ${f1(y + 4)} L ${f1(x + sway)} ${f1(y - 28)}" stroke="#6b4423" stroke-width="8" stroke-linecap="round"/><circle cx="${f1(x + sway)}" cy="${f1(y - 44)}" r="29" fill="#2f7a36" stroke="${INK}" stroke-width="3.5"/><circle cx="${f1(x + sway - 9)}" cy="${f1(y - 53)}" r="11" fill="#58a54f"/>`

export function land({ u = 0, s = 0, shake = 0, time = 0, dust = 0 } = {}) {
  const jx = shake * 10 * Math.sin(time * 47), jy = shake * 7 * Math.sin(time * 61 + 1)
  const cells = [], hatch = {}
  for (let r = 0; r < ROWS.length - 1; r++) {
    for (let c = 0; c < COLS.length - 1; c++) {
      const [k, lined] = KIND[r][c]
      const a = ROWS[r] === JOIN ? JOIN : ROWS[r] + 5, b = ROWS[r + 1] === JOIN ? JOIN : ROWS[r + 1] - 5
      cells.push(`<path d="${strip(COLS[c] + 6, COLS[c + 1] - 6, a, b, u, s)}" fill="${FIELD[k]}"/>`)
      if (lined) for (let x = COLS[c] + 30; x < COLS[c + 1] - 12; x += 29) (hatch[k] ??= []).push(thread(x, a, b, u, s))
    }
  }
  const j = Array.from({ length: 72 }, (_, i) => [i * 24 - 50, JOIN + joinWave(i * 24)])
  const broke = s > 0.5
  const crack = broke ? j.map(([x, y], i) => [x, y + (i % 2 ? 8 : -8)]) : j
  const r2 = seeded(3)
  const puffs = dust > 0.02 ? Array.from({ length: 34 }, (_, i) => `<circle cx="${f1(i * 50 - 20 + r2() * 30)}" cy="${f1(JOIN - 6 - (1 - dust) * (30 + r2() * 46))}" r="${f1(16 + (1 - dust) * 34 * (0.5 + r2()))}" fill="#e9dcc3" opacity="${f1(dust * 0.75)}"/>`).join('') : ''
  const tilt = (i) => shake * 6 * Math.sin(time * 38 + i * 2)
  const road = (a, b) => `<path d="${strip(ROAD - 64, ROAD + 64, a, b, u, s)}" fill="#cdbd94"/><path d="${strip(ROAD - 50, ROAD + 50, a, b, u, s)}" fill="#59616b"/>`
  return `<rect x="-40" y="-40" width="${LW + 80}" height="${LH + 80}" fill="#5d7c33"/><g transform="translate(${f1(jx)} ${f1(jy)})">
    ${cells.join('')}
    ${Object.entries(hatch).map(([k, ds]) => `<path d="${ds.join(' ')}" fill="none" stroke="${DARK[k]}" stroke-width="7" stroke-linecap="butt"/>`).join('')}
    <rect x="-60" y="-40" width="${LW + 120}" height="${JOIN + 40}" fill="#0d3f5c" opacity="0.13"/>
    ${road(-20, JOIN)}${road(JOIN, 800)}
    <path d="${thread(ROAD, -20, JOIN, u, s)} ${thread(ROAD, JOIN, 800, u, s)}" fill="none" stroke="#ffffff" stroke-width="7" stroke-dasharray="30 22"/>
    <path d="M ${crack.map(pt).join(' L ')}" fill="none" stroke="#3a2417" stroke-width="${broke ? 17 : 7}" stroke-linejoin="round" stroke-linecap="round"/>
    ${broke ? `<path d="${Array.from({ length: 10 }, (_, i) => `M ${90 + i * 160} ${JOIN + 5} l ${i % 2 ? 20 : -18} ${i % 3 ? 34 : -32} l ${i % 2 ? -9 : 14} ${i % 3 ? 22 : -24}`).join(' ')}" fill="none" stroke="#3a2417" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    ${TREE_YS.filter((y) => y < JOIN).map((y, i) => tree(joinX(TREES, y, u, s), y, shake * 9 * Math.sin(time * 40 + i))).join('')}
    ${house(joinX(-10, 318, u, s), 318, 1.18, tilt(1), '#f6e3b8')}
    ${TREE_YS.filter((y) => y > JOIN).map((y, i) => tree(joinX(TREES, y, u, s), y, shake * 9 * Math.sin(time * 40 + i + 5))).join('')}
    ${house(joinX(1075, 668, u, s), 668, 1.354, tilt(2), '#fbf1e4')}
    ${puffs}</g>`
}
