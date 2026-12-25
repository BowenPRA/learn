// The drawings of the 6.3 unit, as SVG strings and paths. No words in them.
import { INK } from '../../../components/scenes/kit.js'
import { EARTH } from '../../../utils/earthMarks.js'

export const CRUST = '#b07a48'
export const MANTLE = '#d6452a'
export const OUTER = '#f39a2b'
export const INNER = '#ffe27a'

const f1 = (v) => Number(v).toFixed(1)
const at = (x, y, s, inner, flip = false) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})">${inner}</g>`

/** The same dots every time. */
export function seeded(seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
}

/**
 * A slice of the Earth from the ground to its centre, `km` its radius, `px` picture units a km,
 * its top at (x, top). Close up it is far wider than the picture, so it is cut off at `most` each side.
 */
export function slice(km, { px, top, x, half = 22, most = 1600, low = 1400 }) {
  const r = km * px
  const cy = top + EARTH * px
  const edge = r * Math.sin((half * Math.PI) / 180)
  const w = Math.min(edge, most)
  let d = ''
  for (let i = 0; i <= 60; i++) { const dx = -w + (i / 30) * w; d += `${i ? 'L' : 'M'}${f1(x + dx)} ${f1(cy - Math.sqrt(Math.max(0, r * r - dx * dx)))}` }
  return edge > most ? `${d}V${low}H${f1(x - w)}Z` : `${d}L${f1(x)} ${f1(cy)}Z`
}

/** Mesosaurus, a swimming reptile about 1 metre long (the classroom deck's drawing), 230 wide. */
export const meso = (x, y, s = 1, flip = false) => at(x, y, s, `
  <path d="M -96 -4 Q -82 -12 -58 -9 Q -44 -22 -14 -18 Q 26 -16 60 -2 Q 96 10 128 -8 Q 104 20 62 14 Q 24 18 -10 14 Q -40 14 -56 2 Q -80 4 -96 -4 Z" fill="#d9b77e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M -32 10 Q -40 24 -54 30 M -26 12 Q -30 28 -42 36 M 30 12 Q 34 28 26 38 M 38 12 Q 46 26 42 38" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M -30 -14 V 8 M -18 -16 V 12 M -6 -16 V 13 M 6 -15 V 14 M 18 -13 V 14 M 30 -10 V 14" stroke="#8a683a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="-66" cy="-6" r="4" fill="${INK}"/>`, flip)

/** A fossil leaf of Glossopteris: long, with a strong middle line. About 40 by 90. */
export const leaf = (x, y, s = 1) => at(x, y, s, '<path d="M 0 46 Q -23 14 -17 -18 Q -10 -44 0 -48 Q 10 -44 17 -18 Q 23 14 0 46 Z" fill="#c6f07a" stroke="#07111c" stroke-width="6" stroke-linejoin="round"/><path d="M 0 40 V -38 M 0 24 L -12 6 M 0 24 L 12 6 M 0 6 L -13 -14 M 0 6 L 13 -14 M 0 -12 L -9 -28 M 0 -12 L 9 -28" stroke="#4d7a1b" stroke-width="4" stroke-linecap="round" fill="none"/>')

/** A block of polystyrene, its top left corner at (x, y). */
export function foam(x, y, w, h) {
  const r = seeded(Math.round(w))
  const dots = Array.from({ length: Math.round((w * h) / 260) }, () => `<circle cx="${f1(x + 10 + r() * (w - 20))}" cy="${f1(y + 8 + r() * (h - 16))}" r="3" fill="none" stroke="#c4ced6" stroke-width="2"/>`).join('')
  return `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${h}" rx="7" fill="#ffffff" stroke="${INK}" stroke-width="4"/>${dots}`
}
/** A flame, about (x, y) its foot, 62 high. */
export const flame = (x, y, s = 1) => at(x, y, s, `<path d="M 0 0 C -22 -10 -20 -34 0 -62 C 20 -34 22 -10 0 0 Z" fill="${OUTER}" stroke="${INK}" stroke-width="3.5"/><path d="M 0 -4 C -10 -10 -8 -22 0 -36 C 8 -22 10 -10 0 -4 Z" fill="${INNER}"/>`)

/** Stars for a dark sky: [x %, y %, size, brightness]. */
export const SKY = (() => { const r = seeded(8); return Array.from({ length: 90 }, () => [r() * 100, r() * 100, 0.8 + r() * 2.2, 0.25 + r() * 0.6]) })()
