// content/y7-science/U06_5/art.js
// The small drawings of 6.5, as SVG strings: NO text (labels are written out where a picture is
// used, so `npm run audit:svg` can measure them). The Sun, Earth and Moon of the space pictures are
// in space.jsx; the flat ones here are for the drawing the class copies (slide 8), where a shadow is
// grey, as in the book.
//
//   earthSide(cx, cy, r)    the Earth from the side, Asia on the day side, the right half in the night
//   sunBall(cx, cy, r)      the Sun
//   moonBall(cx, cy, r)     the Moon, its left half in the light
//   stars(x, y, w, h, n)    a few still stars in a box
//   phone(x, y, s)          a phone, its light shining to the right
import { INK, KEY, MUTED, RED, BLUE, f1, leader, plate, FONT, RULE, at, seeded, hand } from '../U05_5/art.js'
import { landOnBall } from '../U06_3/geo.js'
import { plane } from '../U05_3/art.js'

export { INK, KEY, MUTED, RED, BLUE, f1, leader, plate, FONT, RULE, hand, plane }

export const SUN = '#ffd23f'
export const SUN_LINE = '#f2a51e'
export const GREY_PALE = '#dde1e6'
export const GREY_DARK = '#8d959e'

export const earthSide = (cx, cy, r) => `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(r) / 100})">
  <circle r="100" fill="#5fb0dc"/><path d="${landOnBall(0, 0, 100, 138, 12)}" fill="#8fbf6b" stroke="#8fbf6b" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M 0 -100 A 100 100 0 0 1 0 100 Z" fill="#0b1430" opacity="0.62"/></g>
  <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="${INK}" stroke-width="3"/>`

export const sunBall = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SUN}" stroke="${SUN_LINE}" stroke-width="4"/>`

export const moonBall = (cx, cy, r) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="#e3e6ea"/>
  ${[[-0.35, -0.3, 0.2], [0.3, 0.28, 0.26], [0.36, -0.42, 0.13], [-0.3, 0.45, 0.14]].map(([x, y, s]) => `<circle cx="${f1(cx + x * r)}" cy="${f1(cy + y * r)}" r="${f1(s * r)}" fill="#c3c9d1"/>`).join('')}
  <path d="M ${f1(cx)} ${f1(cy - r)} A ${r} ${r} 0 0 1 ${f1(cx)} ${f1(cy + r)} Z" fill="#1b2338" opacity="0.7"/>
  <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.5"/>`

/** A few still stars in a box. */
export const stars = (x, y, w, h, n, seed = 11) => { const r = seeded(seed); return Array.from({ length: n }, () => `<circle cx="${f1(x + r() * w)}" cy="${f1(y + r() * h)}" r="${f1(1.2 + r() * 1.6)}" fill="#ffffff" opacity="${f1(0.35 + r() * 0.5)}"/>`).join('') }

/** A phone standing on its side edge, its light at (x, y), pointing right. */
export const phone = (x, y, s = 1) => at(x, y, s, `<rect x="-26" y="-58" width="24" height="116" rx="8" fill="#39424f" stroke="${INK}" stroke-width="3.5"/><rect x="-4" y="-9" width="9" height="18" rx="3" fill="#fff3b0" stroke="${INK}" stroke-width="2.5"/><rect x="-31" y="-50" width="7" height="100" rx="3" fill="#9fd3ec" stroke="${INK}" stroke-width="2.5"/>`)

/** Any drawing as a flat shadow of itself. */
export const flatShadow = (svg, fill = '#6b7280') => svg.replace(/(fill|stroke)="#[0-9a-f]{3,6}"/gi, `$1="${fill}"`)
