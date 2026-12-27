// content/y7-science/U06_4/volc.js
// A volcano cut in half, as an SVG string: volcano({ n, t, level, side, swell, sky }).
// No text. The frame is 1090 × 410; the ground is at y = GROUND.
//
//   n       how many eruptions have finished: each left one grey layer of ash and one dark
//           layer of hard lava, so the layers can be counted
//   t       seconds into the next eruption (null = quiet). It runs for ERUPT seconds: ash and
//           lava bombs go up, ash falls and makes a grey layer, lava runs down over it, then
//           the lava gets cold and dark. At the end the picture is the same as n + 1, quiet
//   level   how high the magma stands in the main vent, 0–1
//   side    0–1, how far the second way out (the secondary vent) is open
//   dust    false leaves out the flying ash and lava (a picture with labels)
//   swell   0–1, the shaking of a volcano under pressure (needs time)
//
// NOT TO SCALE. A real cone grows by hundreds of eruptions, and its magma chamber is
// kilometres down.
import { INK, LANDC, f1, seeded } from '../U06_3/art.js'
import { MAGMA, GLOW, LANDROCK } from './cuts.js'
import { ease, ramp } from './run.js'

export const VW = 1090
export const VH = 410
export const GROUND = 322
export const ERUPT = 8
const CX = 545, TOP = 376
const ASH = '#b4babf'
const ROCK = '#59413a'
// [height, half width] of the cone after 0, 1, 2 … eruptions
const SIZE = [[4, 60], [64, 168], [104, 232], [146, 300], [188, 368], [230, 436]]
const XS = Array.from({ length: 111 }, (_, i) => i / 110)
const crater = (n) => 22 + n * 3
/** The height of the cone after n eruptions, x from its middle (n may be between two whole numbers). */
const tall = (n, x) => {
  const i = Math.min(SIZE.length - 1, Math.floor(n)), j = Math.min(SIZE.length - 1, i + 1), u = n - i
  const one = (k) => { const [h, w] = SIZE[k], c = crater(k), at = (v) => h * Math.max(0, 1 - v / w) ** 1.55; return Math.abs(x) < c ? at(c) - 15 * (1 - (x / c) ** 2) * Math.min(1, k) : at(Math.abs(x)) }
  return one(i) * (1 - u) + one(j) * u
}
const width = (n) => { const i = Math.min(SIZE.length - 1, Math.floor(n)), j = Math.min(SIZE.length - 1, i + 1); return SIZE[i][1] + (SIZE[j][1] - SIZE[i][1]) * (n - i) }
export const topOf = (n) => GROUND - tall(n, 0)
const flank = (n) => [...XS].reverse().map((v) => -v).concat(XS).map((v) => { const x = v * width(n); return [CX + x, GROUND - tall(n, x)] })
const pathOf = (pts) => pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ')
const cone = (n, fill, edge = 2.5) => `<path d="M ${pathOf(flank(n))} Z" fill="${fill}" stroke="${INK}" stroke-width="${edge}" stroke-linejoin="round"/>`
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const mix = (a, b, u) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(' ')})` }

const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 V -24" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><path d="M 0 -62 L 21 -20 H -21 Z" fill="#4a8b3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`

const R1 = seeded(77)
const PUFF = Array.from({ length: 46 }, (_, i) => ({ at: (i / 46) * 4.6, a: R1(), b: R1(), c: R1() }))
const BOMB = Array.from({ length: 54 }, (_, i) => ({ at: (i / 54) * 3.9, a: R1() * 2 - 1, b: R1(), c: R1() }))
const FALL = Array.from({ length: 80 }, () => ({ at: 1 + R1() * 2.9, x: R1() * 2 - 1, c: R1() }))

/** The ash cloud t seconds after the first burst: it goes up, then spreads and thins. */
export const cloud = (x, y, t, s = 1) => PUFF.map(({ at, a, b, c }) => {
  const age = t - at
  if (age <= 0 || age > 3.6) return ''
  const up = 210 * (1 - Math.exp(-1.7 * age)) * (0.6 + 0.5 * b), px = x + s * ((a - 0.5) * 40 + (a - 0.42) * 190 * age ** 0.8 * 0.5 + 16 * age), py = Math.max(24 + 34 * c, y - 8 - s * up)
  const r = s * (12 + 24 * Math.min(1, age * 0.75) + 9 * c)
  return `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r)}" fill="${c > 0.55 ? '#8d949b' : c > 0.25 ? '#a3a9af' : '#777e86'}" opacity="${f1(Math.min(1, age * 5) * Math.min(1, (3.6 - age) * 1.1) * 0.92)}"/>`
}).join('')
const bombs = (x, y, t, n) => BOMB.map(({ at, a, b, c }) => {
  const age = t - at
  if (age <= 0 || age > 1.5) return ''
  const dx = a * 150 * age, by = y - (250 + 150 * b) * age + 260 * age * age
  if (age > 0.3 && by > GROUND - tall(n, dx) - 3) return '' // it has landed
  return `<circle cx="${f1(x + dx)}" cy="${f1(by)}" r="${f1(3.5 + 4 * c)}" fill="${c > 0.5 ? GLOW : MAGMA}"/>`
}).join('')

/** Where the second way out reaches the surface. */
export const sideAt = (n) => { const x = 0.3 * width(n) + 14; return [CX + x, GROUND - tall(n, x)] }
const sideVent = (n, side, hot) => {
  if (side <= 0) return ''
  const [ex, ey] = sideAt(n), sx = CX, sy = 286, x = sx + (ex - sx) * side, y = sy + (ey - sy) * side
  return `<path d="M ${sx} ${sy} L ${f1(x)} ${f1(y)}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M ${sx} ${sy} L ${f1(x)} ${f1(y)}" stroke="${hot ? MAGMA : '#8a3a24'}" stroke-width="11" stroke-linecap="round"/>`
}

export function volcano({ n = 1, t = null, level = 0.25, side = 0, swell = 0, time = 0, dust = true, sky = '#dcecf7' } = {}) {
  const on = t != null
  const ash = on ? ramp(t, 1.2, 3.9) : 0
  const lava = on ? ramp(t, 2.6, 6) : 0
  const cold = on ? ease(t, 6.1, 7.8) : 1
  const now = on ? n + 0.42 * ash + 0.58 * ease(t, 2.6, 3.6) : n
  const done = Math.floor(n)
  let layers = ''
  // the new layer first (it is outside), then the old ones on top of it, down to the first
  if (on && ash > 0) {
    if (lava > 0) {
      // lava runs from the crater down both sides: thick as far as it has run, nothing beyond
      const w = width(n + 1), out = (0.08 + 1.1 * lava) * w, up = ease(t, 2.6, 3.6)
      const pts = [...XS].reverse().map((v) => -v).concat(XS).map((v) => { const x = v * w, low = tall(n + 0.42 * ash, x); return [CX + x, GROUND - low - (tall(n + up, x) - low) * ease(out - Math.abs(x), 0, 46)] })
      layers += `<path d="M ${pathOf(pts)} Z" fill="${mix(MAGMA, ROCK, cold)}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
    }
    layers += cone(n + 0.42 * ash, ASH)
  }
  for (let k = done; k >= 1; k--) layers += cone(k, ROCK) + cone(k - 1 + 0.42, ASH)
  const shift = swell ? swell * 2.6 * Math.sin(time * 52) : on && t < 3 ? 2.2 * (1 - t / 3) * Math.sin(t * 55) : 0
  const mouth = topOf(now), burn = on ? 1 - ease(t, 5, 7.6) * (1 - level) : level
  const my = TOP - (TOP - mouth - 3) * burn
  const flow = on && t < 4.4
  const [sx, sy] = sideAt(on ? n + (lava > 0.3 ? 1 : 0.42 * ash) : n)
  return `<rect width="${VW}" height="${VH}" fill="${sky}"/><g transform="translate(${f1(shift)} 0)">
    ${on ? cloud(CX, mouth, t) : ''}
    <path d="M -20 ${GROUND} H ${VW + 20} V ${VH + 130} H -20 Z" fill="${LANDROCK}"/><path d="M -20 ${GROUND + 34} H ${VW + 20} V ${VH + 130} H -20 Z" fill="#9b7350"/>
    <path d="M -20 ${GROUND} H ${VW + 20} V ${GROUND + 13} H -20 Z" fill="${LANDC}" stroke="${INK}" stroke-width="3"/>
    ${tree(58, GROUND + 2, 0.86)}${tree(94, GROUND + 2, 0.66)}${tree(1034, GROUND + 2, 0.86)}
    ${on && dust ? FALL.map(({ at, x, c }) => { const age = t - at; if (age <= 0) return ''; const X = CX + x * width(n + 1), y0 = 70 + 40 * c, y = y0 + 190 * age; return y > GROUND - tall(now, X - CX) - 2 ? '' : `<circle cx="${f1(X)}" cy="${f1(y)}" r="${f1(3 + 2 * c)}" fill="#7f868d"/>` }).join('') : ''}
    ${layers}
    <ellipse cx="${CX}" cy="${TOP + 14}" rx="${f1(214 + 14 * swell)}" ry="${f1(29 + 5 * swell)}" fill="${MAGMA}" stroke="${INK}" stroke-width="3"/><ellipse cx="${CX - 20}" cy="${TOP + 16}" rx="120" ry="12" fill="${GLOW}" opacity="0.75"/>
    <path d="M ${CX - 12} ${TOP - 8} L ${CX - 10} ${f1(mouth + 2)} H ${CX + 10} L ${CX + 12} ${TOP - 8} Z" fill="#3b2a25" stroke="${INK}" stroke-width="3"/>
    ${sideVent(on ? n + (lava > 0.3 ? 1 : 0.42 * ash) : n, side, burn > 0.6)}
    <path d="M ${CX - 34} ${TOP - 6} Q ${CX - 11} ${TOP - 14} ${CX - 9} ${TOP - 34} L ${CX - 8} ${f1(Math.min(my, TOP - 34))} H ${CX + 8} L ${CX + 9} ${TOP - 34} Q ${CX + 11} ${TOP - 14} ${CX + 34} ${TOP - 6} Z" fill="${MAGMA}"/>
    ${flow ? `<path d="M ${CX - 13} ${f1(mouth + 3)} Q ${CX} ${f1(mouth - 78 * Math.min(1, t * 3) * Math.min(1, 4.4 - t))} ${CX + 13} ${f1(mouth + 3)} Z" fill="${GLOW}" stroke="${MAGMA}" stroke-width="5" stroke-linejoin="round"/>${dust ? bombs(CX, mouth, t, now) : ''}` : ''}
    ${side >= 1 && flow ? `<path d="M ${f1(sx - 8)} ${f1(sy + 3)} Q ${f1(sx + 26)} ${f1(sy - 52)} ${f1(sx + 12)} ${f1(sy + 8)} Z" fill="${GLOW}" stroke="${MAGMA}" stroke-width="4"/>${dust ? `<circle cx="${f1(sx + 28 + 14 * Math.sin(t * 9))}" cy="${f1(sy - 26 + 12 * Math.cos(t * 9))}" r="5" fill="${MAGMA}"/>` : ''}` : ''}
  </g>`
}
/** A point on the hard lava of layer k, left of the vent (a share `far` of the way down), for its number. */
export const layerSpot = (k, far = 0.2) => { const x = width(k) * far + 14; return [CX - x, GROUND - (tall(k, x) + tall(k - 0.58, x)) / 2] }
