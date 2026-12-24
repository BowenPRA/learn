// content/y7-science/U06_3/art.js
// The pictures of 6.3 Structure of the Earth, as SVG strings: flat pale fills, dark
// ink outlines, NO text (labels are written out where a picture is used, so
// `npm run audit:svg` can measure them).
//
// COLOURS, the same on every slide: crust brown, mantle red-orange, outer core
// orange, inner core pale yellow; the pieces of land keep one colour each on every map.
//
//   cutEarth(cx, cy, r, { lit })  the Earth with a quarter cut out: real land on the
//                                 ball, the four layers in the cut (`lit`: only these
//                                 layers keep their colour). NOT to scale: the crust is
//                                 drawn far too thick, or nobody could see it
//   meso(x, y, s, flip)           Mesosaurus, a swimming reptile about 1 metre long
//   magnifier(x, y, s)            a magnifying glass, its lens about (0, 0)
//   foam(x, y, w, h)              a block of polystyrene
//   plate(x, y, w, h), sea …      see each
import { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded } from '../U05_5/art.js'
import { landOnBall } from './geo.js'

export { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded }

export const CRUST = '#7a4a24'
export const MANTLE = '#d9502e'
export const OUTER = '#f39a2b'
export const INNER = '#ffe27a'
export const GHOST = '#dfe3e7'
export const SEA = '#9fd3ec'
export const LANDC = '#8fbf6b'

// One colour a piece of land, on every map of the lesson.
export const BLOCK = {
  NAM: '#c79a6b', CAR: '#c79a6b', GRN: '#c79a6b', SAM: '#7fb069', AFR: '#efc94c', MAD: '#efc94c', ARA: '#efc94c', IND: '#e4572e',
  EUR: '#7fa6d6', SIB: '#7fa6d6', NCH: '#7fa6d6', SCH: '#7fa6d6', IRN: '#7fa6d6', INC: '#7fa6d6', ICE: '#7fa6d6', AUS: '#a779c4', ANT: '#e8eef2',
}

let ball = {}
/** The quarter from 12 o'clock to 3 o'clock is cut away; the layers show as quarter rings. */
export const cutEarth = (cx, cy, r, { lit = ['crust', 'mantle', 'outer', 'inner'], lon = 60, lat = 12 } = {}) => {
  const key = `${r}|${lon}|${lat}`
  if (!ball[key]) ball[key] = landOnBall(0, 0, r, lon, lat)
  const q = (k) => `M 0 0 V ${-k} A ${k} ${k} 0 0 1 ${k} 0 Z`
  const c = (name, fill) => (lit.includes(name) ? fill : GHOST)
  return `<g transform="translate(${cx} ${cy})">
    <circle r="${r}" fill="${SEA}" stroke="${INK}" stroke-width="4"/>
    <path d="${ball[key]}" fill="${LANDC}" stroke="${LANDC}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${q(r)}" fill="${c('crust', CRUST)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="${q(r * 0.945)}" fill="${c('mantle', MANTLE)}" stroke="${INK}" stroke-width="2.5"/>
    <path d="${q(r * 0.546)}" fill="${c('outer', OUTER)}" stroke="${INK}" stroke-width="2.5"/>
    <path d="${q(r * 0.25)}" fill="${c('inner', INNER)}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M 0 ${-r} V 0 H ${r}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle r="${r}" fill="none" stroke="${INK}" stroke-width="4"/></g>`
}

export const meso = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  <path d="M -96 -4 Q -82 -12 -58 -9 Q -44 -22 -14 -18 Q 26 -16 60 -2 Q 96 10 128 -8 Q 104 20 62 14 Q 24 18 -10 14 Q -40 14 -56 2 Q -80 4 -96 -4 Z" fill="#9a7b52" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M -32 10 Q -40 24 -54 30 M -26 12 Q -30 28 -42 36 M 30 12 Q 34 28 26 38 M 38 12 Q 46 26 42 38" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M -30 -14 V 8 M -18 -16 V 12 M -6 -16 V 13 M 6 -15 V 14 M 18 -13 V 14 M 30 -10 V 14" stroke="#6f5636" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="-66" cy="-6" r="2.8" fill="${INK}"/><path d="M -95 -3 H -74" stroke="${INK}" stroke-width="1.8"/></g>`

export const magnifier = (x, y, s = 1) => at(x, y, s, `<path d="M 34 34 L 74 74" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M 40 40 L 73 73" stroke="${GOLD}" stroke-width="11" stroke-linecap="round"/><circle r="46" fill="none" stroke="${INK}" stroke-width="13"/><circle r="46" fill="none" stroke="#b6c0ca" stroke-width="7"/>`)

export const foamBlock = (x, y, w, h) => { const r = seeded(Math.round(w)); return `<rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${w}" height="${h}" rx="6" fill="#ffffff" stroke="${INK}" stroke-width="4"/>${Array.from({ length: Math.round((w * h) / 260) }, () => `<circle cx="${f1(x - w / 2 + 10 + r() * (w - 20))}" cy="${f1(y - h + 8 + r() * (h - 16))}" r="3" fill="none" stroke="#c4ced6" stroke-width="2"/>`).join('')}` }

/** A candle-like flame under a dish, about (x, y) its foot. */
export const flame = (x, y, s = 1) => at(x, y, s, `<path d="M 0 0 C -22 -10 -20 -34 0 -62 C 20 -34 22 -10 0 0 Z" fill="${OUTER}" stroke="${INK}" stroke-width="3.5"/><path d="M 0 -4 C -10 -10 -8 -22 0 -36 C 8 -22 10 -10 0 -4 Z" fill="${INNER}"/>`)
