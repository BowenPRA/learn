// content/y7-science/U06_5/art.js
// The pictures of 6.5 Solar and Lunar Eclipses, as SVG strings: NO text (labels are written
// out where a picture is used, so `npm run audit:svg` can measure them).
//
// Space is mid-blue here, not black, so that a shadow in it can be seen: the dark middle
// nearly black, the pale edge a darker blue. On the white drawings for the notebook a
// shadow is grey, as in the book.
//
//   earthTop(cx, cy, r)     the Earth from above the North Pole, the Sun on the left: real
//                           land, Vietnam at noon (at the left edge), the right half in the
//                           night; { us: 'night' } half a day later: Vietnam at midnight, on the right
//   earthSide(cx, cy, r)    the Earth from the side, Asia on the day side
//   sunBall(cx, cy, r)      the Sun, with a glow
//   moonBall(cx, cy, r)     the Moon, its left half in the light ({ dark: true }: all grey)
//   pin(x, y, s)            the place where we stand
//   phone(x, y, s)          a phone, its light shining to the right
import { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded, hand } from '../U05_5/art.js'
import { landOnBall } from '../U06_3/geo.js'
import { plane } from '../U05_3/art.js'

export { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded, hand, plane }

export const SPACE = '#2b3f73'
export const PALE = '#1a2850'
export const DARK = '#060a18'
export const RAY = '#ffd65c'
export const SUN = '#ffd23f'
export const SUN_LINE = '#f2a51e'
export const SEA = '#5fb0dc'
export const LAND = '#8fbf6b'
export const MOON = '#e3e6ea'
export const CRATER = '#c3c9d1'
export const GREY_PALE = '#dde1e6'
export const GREY_DARK = '#8d959e'

const land = {}
const ball = (lon, lat) => { const k = `${lon}|${lat}`; land[k] = land[k] || landOnBall(0, 0, 100, lon, lat); return land[k] }
const globe = (cx, cy, r, lon, lat, night) => `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(r) / 100})">
  <circle r="100" fill="${SEA}"/><path d="${ball(lon, lat)}" fill="${LAND}" stroke="${LAND}" stroke-width="1.5" stroke-linejoin="round"/>
  ${night ? '<path d="M 0 -100 A 100 100 0 0 1 0 100 Z" fill="#0b1430" opacity="0.62"/>' : ''}</g>
  <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="${INK}" stroke-width="3"/>`
export const earthTop = (cx, cy, r, { night = true, us = 'day' } = {}) => globe(cx, cy, r, us === 'day' ? -162 : 18, 90, night)
export const earthSide = (cx, cy, r, { night = true } = {}) => globe(cx, cy, r, 138, 12, night)

export const sunBall = (cx, cy, r, { glow = true } = {}) => `${glow ? `<circle cx="${cx}" cy="${cy}" r="${f1(r * 1.16)}" fill="${SUN}" opacity="0.25"/>` : ''}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SUN}" stroke="${SUN_LINE}" stroke-width="4"/>`

export const moonBall = (cx, cy, r, { dark = false } = {}) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="${dark ? '#7b828c' : MOON}"/>
  ${[[-0.35, -0.3, 0.2], [0.3, 0.28, 0.26], [0.36, -0.42, 0.13], [-0.3, 0.45, 0.14]].map(([x, y, s]) => `<circle cx="${f1(cx + x * r)}" cy="${f1(cy + y * r)}" r="${f1(s * r)}" fill="${dark ? '#666d77' : CRATER}"/>`).join('')}
  ${dark ? '' : `<path d="M ${f1(cx)} ${f1(cy - r)} A ${r} ${r} 0 0 1 ${f1(cx)} ${f1(cy + r)} Z" fill="#1b2338" opacity="0.7"/>`}
  <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.5"/>`

/** A map pin, its point at (x, y). */
export const pin = (x, y, s = 1) => at(x, y, s, `<path d="M 0 0 C -5 -14 -15 -19 -15 -31 A 15 15 0 0 1 15 -31 C 15 -19 5 -14 0 0 Z" fill="${RED}" stroke="#ffffff" stroke-width="3"/><circle cy="-31" r="5.5" fill="#ffffff"/>`)

/** A few still stars in a box. */
export const stars = (x, y, w, h, n, seed = 11) => { const r = seeded(seed); return Array.from({ length: n }, () => `<circle cx="${f1(x + r() * w)}" cy="${f1(y + r() * h)}" r="${f1(1.2 + r() * 1.6)}" fill="#ffffff" opacity="${f1(0.35 + r() * 0.5)}"/>`).join('') }

/** A phone standing on its side edge, its light at (x, y), pointing right. */
export const phone = (x, y, s = 1) => at(x, y, s, `<rect x="-26" y="-58" width="24" height="116" rx="8" fill="#39424f" stroke="${INK}" stroke-width="3.5"/><rect x="-4" y="-9" width="9" height="18" rx="3" fill="#fff3b0" stroke="${INK}" stroke-width="2.5"/><rect x="-31" y="-50" width="7" height="100" rx="3" fill="#9fd3ec" stroke="${INK}" stroke-width="2.5"/>`)

/** The three in a line, small: 'solar' (the Moon in the middle), 'lunar' (the Earth in the middle), 'none' (the Moon out of the line). About 190 wide. */
export const lineUp = (kind, x, y, s = 1) => {
  const [e, m, my] = { solar: [66, 6, 0], lunar: [16, 72, 0], none: [66, 14, -34] }[kind]
  return at(x, y, s, `<path d="M -40 0 H 84" stroke="${SUN_LINE}" stroke-width="3" stroke-dasharray="7 6"/>${sunBall(-66, 0, 30, { glow: false })}${earthSide(e, 0, 20, { night: false })}${`<circle cx="${m}" cy="${my}" r="10" fill="${kind === 'lunar' ? '#d2492f' : '#aab0b8'}" stroke="${INK}" stroke-width="2.5"/>`}`)
}
/** Any drawing as a flat shadow of itself. */
export const flatShadow = (svg, fill = '#6b7280') => svg.replace(/(fill|stroke)="#[0-9a-f]{3,6}"/gi, `$1="${fill}"`)
