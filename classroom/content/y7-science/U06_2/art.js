// content/y7-science/U06_2/art.js
// The pictures of 6.2 Reflections of sound, as SVG strings: flat pale fills,
// dark ink outlines, NO text (labels are written out where a picture is used, so
// `npm run audit:svg` can measure them). Objects are drawn about (0, 0) and
// placed with (x, y, s) unless their comment says otherwise.
//
//   cliff, farHills, bank     the limestone cliff over the river (slide 3)
//   brick, tiles, curtain, foam, glass, metal, concrete, carpet, blanket
//                             surfaces: a patch (x, y, w, h)
//   bat, moth                 seen from above, as in the book (page 204); the bat
//                             flies to the left
//   boat                      a Hội An fishing boat, its eye painted on the bow
//   wreck, fish, shoal        what the sonar finds
//   ball, mic, speakerBox, note, cushion, bed, drum
//   ear                       an ear, listening to its left
import { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded } from '../U05_5/art.js'

export { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded }

export const OUT = '#1a6fc4'    // the sound going out
export const BACK = '#ee8a2e'   // the sound coming back
export const NIGHT = '#14243c'
export const SKY = '#e4f2fa'
export const GRASS = '#a9d08a'
export const RIVER = '#a8d5e8'
export const ROCK = '#c9cdc9'
export const ROCK_DARK = '#9aa29c'
export const SEA_TOP = '#5fb0d0'
export const SEA_DEEP = '#123f63'

/* ── the river and the cliff (slide 3): drawn in the stage's own units ─── */

// A limestone hill, its foot from x to x + w at y.
const hill = (x, y, w, h, fill) => `<path d="M ${x} ${y} Q ${f1(x + w * 0.04)} ${f1(y - h * 0.7)} ${f1(x + w * 0.26)} ${f1(y - h * 0.86)} Q ${f1(x + w * 0.5)} ${f1(y - h * 1.08)} ${f1(x + w * 0.72)} ${f1(y - h * 0.82)} Q ${f1(x + w * 0.98)} ${f1(y - h * 0.6)} ${x + w} ${y} Z" fill="${fill}"/>`
export const farHills = (y) => [[440, 190, 150], [600, 150, 104], [760, 210, 170], [980, 170, 120], [1110, 150, 164]].map(([x, w, h], i) => hill(x, y, w, h, i % 2 ? '#cfe0dc' : '#c1d7d1')).join('')

/** The cliff: its flat face is the line x = fx, from the water at y0 up to y1. */
export const cliff = (fx, y0, y1) => `
  <path d="M ${fx} ${y0} L ${fx} ${y1 + 40} Q ${fx + 6} ${y1 + 8} ${fx + 40} ${y1 + 10} Q ${fx + 84} ${y1 - 16} ${fx + 132} ${y1 + 2} Q ${fx + 190} ${y1 - 14} 1500 ${y1 + 14} V ${y0} Z" fill="${ROCK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M ${fx} ${y1 + 52} Q ${fx + 2} ${y1 + 4} ${fx + 40} ${y1 + 8} Q ${fx + 84} ${y1 - 18} ${fx + 132} ${y1} Q ${fx + 190} ${y1 - 16} 1500 ${y1 + 12} V ${y1 + 50} Q ${fx + 200} ${y1 + 66} ${fx + 170} ${y1 + 46} Q ${fx + 140} ${y1 + 76} ${fx + 108} ${y1 + 44} Q ${fx + 80} ${y1 + 66} ${fx + 56} ${y1 + 40} Q ${fx + 30} ${y1 + 66} ${fx} ${y1 + 52} Z" fill="#7fb069" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  ${[[24, 90, 60], [62, 130, 80], [104, 92, 60], [150, 150, 70], [44, 222, 50], [92, 238, 44], [190, 110, 80]].map(([dx, dy, l]) => `<path d="M ${fx + dx} ${y1 + dy} q ${dx % 3 ? 7 : -7} ${l / 2} 0 ${l}" fill="none" stroke="${ROCK_DARK}" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <path d="M ${fx + 128} ${y1 + 204} q 22 -16 44 0 q 12 26 -8 32 q -34 6 -40 -8 Z" fill="#8bbb74" stroke="${INK}" stroke-width="2.5"/>`

/** Mr Bowen's bank: grass to x = w, its top at y. */
export const bank = (w, y, h) => `<path d="M 0 ${y} H ${w - 40} Q ${w - 6} ${y + 2} ${w} ${y + h} H 0 Z" fill="${GRASS}" stroke="${INK}" stroke-width="3"/>
  ${[60, 150, 330, 370].map((x) => `<path d="M ${x} ${y + 16} l -5 -12 M ${x + 6} ${y + 16} v -14 M ${x + 12} ${y + 16} l 5 -11" stroke="#6b9a4a" stroke-width="3" stroke-linecap="round"/>`).join('')}`

/* ── surfaces: a patch at (x, y), w wide and h tall ──────────────────────── */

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
export const tiles = (x, y, w, h, n = 40) => {
  let d = ''
  for (let i = n; i < w; i += n) d += `M ${x + i} ${y} v ${h} `
  for (let i = n; i < h; i += n) d += `M ${x} ${y + i} h ${w} `
  return `${patch(x, y, w, h, '#e3f3f7')}<path d="${d}" stroke="#8fc0cf" stroke-width="3"/><path d="M ${x + 8} ${y + 22} l 12 -12 M ${x + 8} ${y + n * 2 + 24} l 12 -12" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>${frame(x, y, w, h)}`
}
export const curtain = (x, y, w, h, fold = 26, fill = '#b8527a', dark = '#8c3459') => {
  const n = Math.max(1, Math.round(w / fold)), f = w / n
  let d = `M ${x} ${y} H ${x + w} V ${y + h} `
  for (let i = n; i > 0; i--) d += `q ${f1(-f / 2)} 12 ${f1(-f)} 0 `
  return `<path d="${d} Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="${Array.from({ length: n - 1 }, (_, i) => `M ${f1(x + (i + 1) * f)} ${y + 6} V ${y + h - 4}`).join(' ')}" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
  <path d="${Array.from({ length: n }, (_, i) => `M ${f1(x + (i + 0.4) * f)} ${y + 12} V ${y + h - 14}`).join(' ')}" stroke="#d98aa9" stroke-width="3.5" stroke-linecap="round"/>`
}
export const foam = (x, y, w, h, n = 34) => {
  let d = ''
  for (let i = 0; i < w - 1; i += n) for (let j = 0; j < h - 1; j += n) d += `<path d="M ${x + i} ${y + j} L ${x + i + n / 2} ${y + j + n / 2} L ${x + i} ${y + j + n} Z" fill="#8a919b"/><path d="M ${x + i} ${y + j + n} L ${x + i + n / 2} ${y + j + n / 2} L ${x + i + n} ${y + j + n} Z" fill="#474e59"/>`
  return `${patch(x, y, w, h, '#69717d')}${d}${frame(x, y, w, h)}`
}
export const glass = (x, y, w, h) => `${patch(x, y, w, h, '#cfeaf5')}<path d="M ${x + w * 0.16} ${y + h * 0.5} L ${x + w * 0.42} ${y + h * 0.14} M ${x + w * 0.2} ${y + h * 0.72} L ${x + w * 0.6} ${y + h * 0.16}" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/><path d="M ${x + w / 2} ${y} v ${h}" stroke="#7a522c" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#7a522c" stroke-width="12"/>${frame(x - 6, y - 6, w + 12, h + 12)}`
export const metal = (x, y, w, h) => `${patch(x, y, w, h, '#c6ced6')}<path d="M ${x + 14} ${y + h - 14} L ${x + w * 0.55} ${y + 14} M ${x + w * 0.38} ${y + h - 14} L ${x + w - 14} ${y + h * 0.2}" stroke="#eef2f5" stroke-width="13" stroke-linecap="round"/>${[[12, 12], [w - 12, 12], [12, h - 12], [w - 12, h - 12]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="5" fill="#7d8894"/>`).join('')}${frame(x, y, w, h)}`
export const concrete = (x, y, w, h) => {
  const rnd = seeded(5)
  return `${patch(x, y, w, h, '#d3d1ca')}${Array.from({ length: 16 }, () => `<circle cx="${f1(x + 10 + rnd() * (w - 20))}" cy="${f1(y + 10 + rnd() * (h - 20))}" r="${f1(1.5 + rnd() * 2.5)}" fill="#a8a59b"/>`).join('')}<path d="M ${x} ${y + h / 2} h ${w} M ${x + w / 2} ${y} v ${h}" stroke="#b0ada3" stroke-width="3"/>${frame(x, y, w, h)}`
}
export const carpet = (x, y, w, h) => {
  let d = ''
  for (let j = 14; j < h - 4; j += 14) for (let i = 10 + (j % 28 ? 7 : 0); i < w - 6; i += 14) d += `M ${x + i} ${y + j} l 3 -8 `
  return `${patch(x, y, w, h, '#b5483f')}<path d="${d}" stroke="#7d2b25" stroke-width="3.5" stroke-linecap="round"/><path d="${Array.from({ length: Math.floor(w / 12) }, (_, i) => `M ${x + 6 + i * 12} ${y + h} v 10`).join(' ')}" stroke="#e0b04a" stroke-width="4" stroke-linecap="round"/>${frame(x, y, w, h)}`
}
export const blanket = (x, y, w, h) => `<path d="M ${x} ${y + 10} Q ${x + w * 0.25} ${y - 8} ${x + w * 0.5} ${y + 8} T ${x + w} ${y + 4} V ${y + h - 6} Q ${x + w * 0.75} ${y + h + 10} ${x + w * 0.5} ${y + h - 4} T ${x} ${y + h} Z" fill="#f1e3c6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M ${x + 6} ${y + h * 0.28} Q ${x + w * 0.5} ${y + h * 0.2} ${x + w - 6} ${y + h * 0.27} M ${x + 6} ${y + h * 0.76} Q ${x + w * 0.5} ${y + h * 0.84} ${x + w - 6} ${y + h * 0.74}" fill="none" stroke="${BLUE}" stroke-width="10"/>
  <path d="M ${x + 6} ${y + h * 0.4} Q ${x + w * 0.5} ${y + h * 0.32} ${x + w - 6} ${y + h * 0.39}" fill="none" stroke="${RED}" stroke-width="6"/>`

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

/* ── the sea ───────────────────────────────────────────────────────────── */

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

/** One fish facing left, about 60 long. */
export const fish = (x, y, s = 1, fill = '#dfe7ec') => at(x, y, s, `<path d="M -30 0 Q -8 -18 16 -2 L 32 -13 Q 27 0 32 13 L 16 2 Q -8 18 -30 0 Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="-17" cy="-3" r="2.8" fill="${INK}"/><path d="M -6 -8 q 5 8 0 16" fill="none" stroke="${MUTED}" stroke-width="2.5"/>`)
export const shoal = (x, y, s = 1) => at(x, y, s, [[-70, 0], [-30, -20], [-34, 18], [10, -4], [14, 32], [20, -36], [56, -20], [56, 14]].map(([a, b]) => fish(a, b, 0.72)).join(''))

/** A sunken cargo ship on the sea floor, its keel on y = 0: 420 wide, its deck
 *  at y = -48 and the top of its bridge at y = -96 (the sonar's two depths). */
export const wreck = (x, y) => at(x, y, 1, `
  <path d="M -210 -56 L -196 -48 H 190 L 222 -66 L 196 0 H -190 Z" fill="#7a5a4a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -200 -26 H 206" stroke="#9c7460" stroke-width="5"/>
  <rect x="-34" y="-96" width="76" height="48" fill="#8d9b8f" stroke="${INK}" stroke-width="4"/>
  <path d="M -22 -82 h 14 v 12 h -14 Z M -2 -82 h 14 v 12 h -14 Z M 18 -82 h 14 v 12 h -14 Z" fill="#1c3347" stroke="${INK}" stroke-width="2"/>
  <path d="M -120 -22 q 12 -14 26 0 q 4 12 -10 16 q -18 0 -16 -16 Z" fill="#1c3347" stroke="${INK}" stroke-width="3"/>
  ${[-160, -60, 90, 150].map((d) => `<path d="M ${d} -48 q -6 -14 2 -22 M ${d + 7} -48 q 6 -10 2 -18" stroke="#5e8f5a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
  ${[-170, -40, 40, 120].map((d) => `<circle cx="${d}" cy="-14" r="5" fill="#4d382e"/>`).join('')}`)

/* ── small things ──────────────────────────────────────────────────────── */

export const ball = (x, y, r = 24, turn = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(turn)}) scale(${f1(r / 24)})"><circle r="24" fill="#f0883a" stroke="${INK}" stroke-width="3.5"/><path d="M -24 0 H 24 M 0 -24 V 24 M -17 -17 Q -4 0 -17 17 M 17 -17 Q 4 0 17 17" fill="none" stroke="${INK}" stroke-width="2.6"/></g>`
/** A microphone, its head at (0, 0), its handle down to the right. */
export const mic = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})"><path d="M -7 8 L -4 58 H 4 L 7 8 Z" fill="${INK}"/><circle r="14" fill="#9aa5b1" stroke="${INK}" stroke-width="3.5"/><path d="M -12 -4 H 12 M -12 4 H 12 M -5 -12 V 12 M 5 -12 V 12" stroke="${INK}" stroke-width="1.6"/></g>`)
export const note = (x, y, s = 1, fill = PURPLE) => at(x, y, s, `<path d="M -4 14 V -30 L 24 -38 V 6" fill="none" stroke="${fill}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-12" cy="15" rx="11" ry="8" fill="${fill}" transform="rotate(-18 -12 15)"/><ellipse cx="16" cy="7" rx="11" ry="8" fill="${fill}" transform="rotate(-18 16 7)"/>`)
export const drum = (x, y, s = 1) => at(x, y, s, `<path d="M -60 -26 V 30 Q 0 58 60 30 V -26" fill="#c8102e" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-26" rx="60" ry="20" fill="#fbf1e4" stroke="${INK}" stroke-width="4"/><path d="M -60 28 Q 0 56 60 28" fill="none" stroke="${GOLD}" stroke-width="7"/><path d="M -14 -34 L -66 -78 M 16 -34 L 62 -80" stroke="#a9834f" stroke-width="7" stroke-linecap="round"/>`)
/** An ear, about 60 wide and 90 tall. */
export const ear = (x, y, s = 1) => at(x, y, s, `<path d="M -20 28 Q -34 -4 -22 -30 Q -4 -54 20 -40 Q 38 -26 28 0 Q 22 14 12 22 Q 8 42 -6 42 Q -18 42 -20 28 Z" fill="#f2c9a5" stroke="${INK}" stroke-width="4"/><path d="M -10 -4 Q -12 -30 8 -30 Q 22 -24 16 -6 Q 10 8 0 10 Q -4 18 2 24" fill="none" stroke="#b9805c" stroke-width="5" stroke-linecap="round"/>`)

/** Where Mr Bowen's hands meet when he claps (Clapper in parts.jsx), his soles at (x, floor). */
export const hands = (x, floor, s = 0.86) => [x, floor - 268 * s + 112 * s]
