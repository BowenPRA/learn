// content/y7-science/U06_2/art.js
// The few drawings of 6.2 Reflections of sound, as SVG strings; everything else is a
// real photo or a real film. No text inside them: labels are written out where a
// picture is used, so `npm run audit:svg` can measure them. Placed with (x, y, s).
//
//   brick      a wall: a patch (x, y, w, h)
//   bat, moth  seen from above, as in the book (page 204); the bat flies to the left
//   boat       a Hội An fishing boat, its eye painted on the bow
//   ball       a rubber ball
import { INK, KEY, TEAL, BLUE, RED, f1, arrow, plate, FONT, at } from '../U05_5/art.js'

export { INK, KEY, TEAL, BLUE, RED, f1, arrow, plate, FONT, at }

export const OUT = '#1a6fc4'    // the sound going out
export const BACK = '#ee8a2e'   // the sound coming back

const patch = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="4"/>`

export const brick = (x, y, w, h, bh = 24) => {
  let d = ''
  for (let r = 0; r * bh < h; r++) {
    if (r) d += `M ${x} ${y + r * bh} h ${w} `
    const step = bh * 2.1
    for (let c = (r % 2 ? step / 2 : step); c < w; c += step) d += `M ${f1(x + c)} ${y + r * bh} v ${f1(Math.min(bh, h - r * bh))} `
  }
  return `${patch(x, y, w, h, '#d99a78')}<path d="${d}" stroke="#a9684a" stroke-width="3"/>${frame(x, y, w, h)}`
}
/* ── the bat and the moth, seen from above ──────────────────────────────── */

// One wing, up; the other is its mirror image. The finger bones run out from
// the wrist to the points of the wing's back edge.
const batWing = `<path d="M -26 -10 L -44 -74 L -10 -152 Q 4 -128 24 -122 Q 20 -98 48 -84 Q 34 -58 58 -40 Q 38 -26 36 -8 Z" fill="#6b5b56" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -26 -10 L -44 -74 L -10 -152 M -44 -74 L 24 -122 M -44 -74 L 48 -84 M -44 -74 L 58 -40" fill="none" stroke="#a07a5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M -44 -74 l -10 -7" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
/** A bat from above, flying to the left: about 310 across its wings at s = 1. { flap } moves its wings. */
export const bat = (x, y, s = 1, { flap = false } = {}) => {
  const beat = flap ? '<animateTransform attributeName="transform" type="scale" values="1 1;0.9 0.7;1 1" dur="0.7s" repeatCount="indefinite"/>' : ''
  return at(x, y, s, `<g>${beat}${batWing}<g transform="scale(1 -1)">${batWing}</g></g>
    <path d="M 34 -14 L 84 -20 Q 76 0 84 20 L 34 14 Z" fill="#6b5b56" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 34 0 H 88" stroke="#a07a5c" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="2" cy="0" rx="50" ry="22" fill="#a4683c" stroke="${INK}" stroke-width="4"/>
    <path d="M -20 -10 h 14 M -4 2 h 16 M -16 10 h 12 M 10 -10 h 14 M 14 10 h 12" stroke="#7d4a28" stroke-width="3" stroke-linecap="round"/>
    <path d="M -50 -12 L -36 -36 L -30 -12 Z M -50 12 L -36 36 L -30 12 Z" fill="#c98a5e" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-54" cy="0" r="19" fill="#a4683c" stroke="${INK}" stroke-width="4"/>
    <circle cx="-62" cy="-8" r="3.2" fill="${INK}"/><circle cx="-62" cy="8" r="3.2" fill="${INK}"/><path d="M -73 -4 v 8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`)
}
/** A moth from above, its head to the left: about 110 across. */
export const moth = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})">
    ${[1, -1].map((k) => `<g transform="scale(1 ${k})"><path d="M -10 -5 L -24 -52 Q 4 -58 22 -36 Q 22 -16 14 -5 Z" fill="#c9b79a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M 4 -5 L 24 -36 Q 42 -28 38 -10 L 22 -3 Z" fill="#dccdb4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-34" r="6" fill="#8a7454"/><path d="M -24 -8 q -14 -8 -18 -20" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
    <ellipse cx="4" cy="0" rx="30" ry="8.5" fill="#8a7454" stroke="${INK}" stroke-width="3"/><circle cx="-26" cy="0" r="8" fill="#6d5a3e" stroke="${INK}" stroke-width="2.5"/></g>`)

/** A Hội An fishing boat facing right, the water line at y = 0; about 260 wide. */
export const boat = (x, y, s = 1) => at(x, y, s, `
  <path d="M -30 -80 V -142" stroke="${INK}" stroke-width="5"/><path d="M -28 -142 H 22 V -112 H -28 Z" fill="#da251d" stroke="${INK}" stroke-width="2.5"/>
  <path d="M -3 -138 L 0 -130 L 8 -130 L 2 -125 L 4 -117 L -3 -122 L -10 -117 L -8 -125 L -14 -130 L -6 -130 Z" fill="#ffde00"/>
  <rect x="-86" y="-84" width="84" height="56" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="4"/><path d="M -96 -84 H 10 L 4 -96 H -92 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="-74" y="-72" width="26" height="22" fill="#bfe0ee" stroke="${INK}" stroke-width="3"/><rect x="-40" y="-72" width="26" height="22" fill="#bfe0ee" stroke="${INK}" stroke-width="3"/>
  <path d="M -132 -40 Q -60 -24 20 -26 Q 92 -30 144 -72 Q 134 -20 112 18 Q 104 30 84 30 H -92 Q -110 30 -116 14 Z" fill="${BLUE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -132 -40 Q -60 -24 20 -26 Q 92 -30 144 -72 L 140 -56 Q 92 -16 20 -12 Q -60 -10 -128 -26 Z" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M -116 14 L -108 30 H 100 L 114 14 Z" fill="#b5483f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="100" cy="-14" rx="18" ry="10" transform="rotate(-22 100 -14)" fill="#ffffff" stroke="${INK}" stroke-width="3"/><circle cx="103" cy="-15" r="6" fill="${INK}"/>`)

export const ball = (x, y, r = 24, turn = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(turn)}) scale(${f1(r / 24)})"><circle r="24" fill="#f0883a" stroke="${INK}" stroke-width="3.5"/><path d="M -24 0 H 24 M 0 -24 V 24 M -17 -17 Q -4 0 -17 17 M 17 -17 Q 4 0 17 17" fill="none" stroke="${INK}" stroke-width="2.6"/></g>`
