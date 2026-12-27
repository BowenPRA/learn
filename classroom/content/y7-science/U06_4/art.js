// content/y7-science/U06_4/art.js
// The pictures of 6.4 that do not move, as SVG strings with NO text (labels are written out
// where a picture is used, so `npm run audit:svg` can measure them). The moving ones are in
// cuts.js (the plates and the folds), slipland.js (the land from above) and volc.js (the
// volcano); the colours are 6.3's.
//
//   hands(kind, x, y, s)   two flat hands on a desk, seen from above, each one a plate:
//                          'together', 'apart' or 'past', with an arrow on each side.
//                          About 330 wide and 250 high at s = 1, its middle at (x, y)
//   shot(svg, …)           a piece of a cuts.js or volc.js picture in a box
import { INK, f1, arrow } from '../U06_3/art.js'
import { SKIN, SKIN_LINE } from '../U05_5/art.js'

export {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded, SEA, LANDC, BLOCK,
} from '../U06_3/art.js'

/** The back of a right hand, flat, its thumb to the left; flip for the left hand. */
const flat = (x, y, flip = false) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${flip ? -1 : 1} 1)">
  <path d="M -26 96 V 46 H 28 V 96 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -38 10 Q -58 -8 -68 -26 Q -74 -40 -62 -44 Q -52 -46 -46 -32 L -34 -16" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  ${[[-27, -78], [-9, -92], [10, -87], [28, -68]].map(([fx, fy]) => `<rect x="${fx - 9}" y="${fy}" width="18" height="${-fy}" rx="9" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><rect x="${fx - 4.5}" y="${fy + 5}" width="9" height="11" rx="4" fill="#ffe9dc" stroke="${SKIN_LINE}" stroke-width="1.5"/>`).join('')}
  <path d="M -38 0 Q -40 -18 -28 -20 H 30 Q 40 -18 40 0 V 34 Q 40 58 12 60 H -6 Q -38 58 -38 26 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  ${[-27, -9, 10, 28].map((fx) => `<rect x="${fx - 6.5}" y="-26" width="13" height="13" fill="${SKIN}"/><path d="M ${fx - 5} -6 q 5 4 10 0" fill="none" stroke="${SKIN_LINE}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
</g>`

export const hands = (kind, x, y, s = 1) => {
  const far = kind === 'together' ? 47 : kind === 'apart' ? 82 : 60, up = kind === 'past' ? 26 : 0
  const go = {
    together: arrow(-158, 10, -102, 10, INK, 11, 34) + arrow(158, 10, 102, 10, INK, 11, 34),
    apart: arrow(-134, 10, -190, 10, INK, 11, 34) + arrow(134, 10, 190, 10, INK, 11, 34),
    past: arrow(-134, 40, -134, -40, INK, 11, 34) + arrow(134, -40, 134, 40, INK, 11, 34),
  }[kind]
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${flat(-far, -up, true)}${flat(far, up)}${go}</g>`
}

/** Part (vx, vy, vw, vh) of a moving picture in a rounded box at (x, y), w × h. */
export const shot = (svg, id, [x, y, w, h], [vx, vy, vw, vh]) => `<clipPath id="s64-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath>
    <g clip-path="url(#s64-${id})"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">${svg}</svg></g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="none" stroke="${INK}" stroke-width="3"/>`
