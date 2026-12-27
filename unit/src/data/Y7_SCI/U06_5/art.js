// The little people and animals of the 6.5 unit, as SVG strings with no words in them. Each stands
// with its feet at (0, 0) and is about 60 to 100 high, so the toy Earth can turn it to its place
// (eclipse/Toy.jsx). Mr Bowen and the dogs are the classroom's own drawings.
import { mrBowenSvg } from '../../../../../classroom/src/lib/mrBowen.js'
import { BRUNO, FRIENDS, dog } from '../../../../../classroom/src/lib/dogs.js'

const INK = '#2b2b2b'
const n = (v) => Math.round(v * 10) / 10
export const at = (x, y, s, inner, flip = false, turn = 0) => `<g transform="translate(${n(x)} ${n(y)})${turn ? ` rotate(${turn})` : ''} scale(${flip ? -s : s} ${s})">${inner}</g>`

/** The same dots every time. */
export function seeded(seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
}
/** Stars for a dark sky: [x %, y %, size, brightness]. */
export const SKY = (() => { const r = seeded(23); return Array.from({ length: 120 }, () => [r() * 100, r() * 100, 0.8 + r() * 2.2, 0.25 + r() * 0.6]) })()

// ── hens and a rooster ─────────────────────────────────────────────────────
const HENS = [['#b5572a', '#7d3515', '#e08a4a'], ['#fbf5ea', '#c9b99c', '#ffffff'], ['#5d4a46', '#33272a', '#8a736c']]
/** One hen, facing right, 66 high. `pose`: 'walk', 'call' (the beak open) or 'sit' (asleep on the grass). */
function hen([coat, dark, wing], pose) {
  const sit = pose === 'sit'
  const beak = pose === 'call' ? '<path d="M 28 -60 L 41 -64 L 30 -56 Z M 29 -55 L 39 -50 L 28 -52 Z" fill="#f2a81d" stroke="#2b2b2b" stroke-width="2" stroke-linejoin="round"/>' : '<path d="M 28 -60 L 40 -55 L 28 -51 Z" fill="#f2a81d" stroke="#2b2b2b" stroke-width="2.2" stroke-linejoin="round"/>'
  return `<g transform="translate(0 ${sit ? 11 : 0})">
    ${sit ? '' : '<path d="M -4 -12 V -2 M -4 -1 l -7 1 M -4 -1 l 7 1 M 9 -12 V -2 M 9 -1 l -7 1 M 9 -1 l 7 1" stroke="#d98a12" stroke-width="3.6" stroke-linecap="round" fill="none"/>'}
    <path d="M 10 -66 Q 7 -76 14 -74 Q 15 -82 21 -76 Q 27 -81 27 -72 Q 32 -70 27 -64 Z" fill="#d8332b" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M -28 -24 Q -44 -42 -42 -60 Q -34 -60 -31 -52 Q -26 -62 -20 -58 Q -16 -50 -14 -44 Q -2 -40 5 -48 Q 7 -68 19 -69 Q 31 -68 30 -54 Q 30 -45 27 -36 Q 26 -11 0 -10 Q -20 -11 -28 -24 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -14 -34 Q 0 -40 12 -31 Q 8 -17 -6 -18 Q -14 -20 -20 -30 Z" fill="${wing}" stroke="${dark}" stroke-width="2.4" stroke-linejoin="round"/><path d="M -8 -28 Q 0 -31 5 -28 M -5 -23 Q 1 -26 5 -24" fill="none" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>
    ${beak}<path d="M 27 -51 Q 33 -47 29 -42 Q 24 -42 25 -50 Z" fill="#d8332b" stroke="${INK}" stroke-width="1.8"/>
    ${sit ? `<path d="M 17 -59 q 4 3.5 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` : '<circle cx="21" cy="-59" r="3.4" fill="#1d1715"/><circle cx="22.2" cy="-60.2" r="1.2" fill="#fff"/>'}
  </g>`
}
/** Three hens. In the dark they go quiet and sit close together. */
export const hens = (quiet) => (quiet
  ? `${at(22, 0, 0.82, hen(HENS[2], 'sit'), true)}${at(-24, 0, 0.82, hen(HENS[1], 'sit'))}${at(-1, 3, 0.9, hen(HENS[0], 'sit'))}`
  : `${at(33, -2, 0.78, hen(HENS[2], 'walk'))}${at(-36, -2, 0.78, hen(HENS[1], 'call'), true)}${at(-1, 2, 0.92, hen(HENS[0], 'call'))}`)

/** A rooster, facing right: 'walk', 'crow' (his head up, the beak open) or 'sit'. */
export function rooster(pose) {
  const crow = pose === 'crow'
  const sit = pose === 'sit'
  const head = `<path d="M -14 -8 Q -19 -20 -11 -18 Q -10 -28 -3 -21 Q 4 -29 6 -19 Q 13 -20 9 -10 Z" fill="#d8332b" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle r="12.5" fill="#e9973a" stroke="${INK}" stroke-width="3"/>
    ${crow ? `<path d="M 10 -6 L 25 -13 L 12 2 Z M 11 4 L 23 6 L 7 10 Z" fill="#f2c230" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` : `<path d="M 11 -5 L 25 1 L 11 6 Z" fill="#f2c230" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`}
    <path d="M 6 9 Q 13 14 9 21 Q 2 20 3 10 Z" fill="#d8332b" stroke="${INK}" stroke-width="2"/>
    ${sit ? `<path d="M -1 -2 q 4.5 4 9 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` : '<circle cx="4" cy="-3" r="3.4" fill="#1d1715"/><circle cx="5.2" cy="-4.2" r="1.2" fill="#fff"/>'}`
  return `<g transform="translate(0 ${sit ? 14 : 0})">
    ${sit ? '' : '<path d="M -5 -16 V -2 M -5 -1 l -8 1 M -5 -1 l 8 1 M 9 -16 V -2 M 9 -1 l -8 1 M 9 -1 l 8 1" stroke="#d98a12" stroke-width="4" stroke-linecap="round" fill="none"/>'}
    <path d="M -22 -34 Q -58 -38 -56 -78 Q -48 -88 -40 -72 Q -38 -92 -26 -84 Q -20 -74 -18 -50 Z" fill="#1f6b5c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M -47 -74 Q -46 -52 -26 -42 M -31 -78 Q -32 -60 -21 -50" fill="none" stroke="#59b39d" stroke-width="3" stroke-linecap="round"/>
    <path d="M -28 -38 Q -20 -52 0 -48 L ${crow ? '10 -80 L 28 -76' : '8 -74 L 29 -70'} Q 34 -44 24 -26 Q 12 -12 -6 -14 Q -26 -18 -28 -38 Z" fill="#b5442a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 2 -50 L ${crow ? '10 -80 L 28 -76' : '8 -74 L 29 -70'} L 27 -44 L 20 -50 L 15 -42 L 9 -50 Z" fill="#e9973a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M -20 -36 Q -4 -42 8 -32 Q 2 -20 -10 -21 Z" fill="#2f4d8a" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    ${crow ? at(20, -84, 1, head, false, -38) : at(20, -80, 1, head)}
  </g>`
}

// ── a cat, a flower ────────────────────────────────────────────────────────
export function cat(asleep) {
  const coat = '#8d95a3'
  const stripe = '#5f6675'
  if (asleep) return `<path d="M -34 -14 Q -34 -38 -2 -40 Q 36 -40 36 -14 Q 36 0 0 0 Q -34 0 -34 -14 Z" fill="${coat}" stroke="${INK}" stroke-width="3"/>
    <path d="M 2 -39 Q 5 -30 2 -24 M 14 -37 Q 19 -29 16 -22 M 25 -32 Q 29 -25 27 -19" fill="none" stroke="${stripe}" stroke-width="4" stroke-linecap="round"/><path d="M 34 -10 Q 26 4 4 -5" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M 34 -10 Q 26 4 4 -5" fill="none" stroke="${coat}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -34 -32 L -31 -45 L -21 -37 L -14 -45 L -9 -31 Q -6 -14 -21 -13 Q -37 -15 -34 -32 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M -29 -25 q 3 3 6 0 M -19 -25 q 3 3 6 0 M -21 -21 v 2" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>`
  return `<path d="M 22 -8 Q 46 -10 42 -34 Q 40 -46 32 -44" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M 22 -8 Q 46 -10 42 -34 Q 40 -46 32 -44" fill="none" stroke="${coat}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -22 0 Q -30 -30 -13 -50 H 13 Q 30 -30 22 0 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M -10 -6 Q -13 -32 0 -42 Q 13 -32 10 -6 Z" fill="#f4f1ec"/><path d="M -24 -24 l 8 2 M -25 -16 l 8 1 M 24 -24 l -8 2 M 25 -16 l -8 1" stroke="${stripe}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M -17 0 Q -18 -8 -9 -8 Q -1 -8 -1 0 Z M 17 0 Q 18 -8 9 -8 Q 1 -8 1 0 Z" fill="#f4f1ec" stroke="${INK}" stroke-width="2.4"/>
    <path d="M -23 -70 L -22 -95 L -8 -84 H 8 L 22 -95 L 23 -70 Q 23 -48 0 -47 Q -23 -48 -23 -70 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -4 -83 v 7 M 4 -83 v 7 M 0 -84 v 9" stroke="${stripe}" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="-56" rx="9" ry="6" fill="#f4f1ec"/>
    <ellipse cx="-9.5" cy="-67" rx="4.4" ry="5" fill="#bfe08a" stroke="${INK}" stroke-width="1.8"/><ellipse cx="9.5" cy="-67" rx="4.4" ry="5" fill="#bfe08a" stroke="${INK}" stroke-width="1.8"/><ellipse cx="-9.5" cy="-67" rx="1.6" ry="4" fill="${INK}"/><ellipse cx="9.5" cy="-67" rx="1.6" ry="4" fill="${INK}"/>
    <path d="M -2.6 -60 H 2.6 L 0 -57 Z" fill="#d9778c"/><path d="M 0 -57 v 2 Q -3 -52 -6 -54 M 0 -55 Q 3 -52 6 -54 M -12 -58 l -12 -2 M -12 -55 l -11 2 M 12 -58 l 12 -2 M 12 -55 l 11 2" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`
}

const LEAF = `<path d="M 0 -8 Q -20 -10 -24 -28 Q -6 -26 0 -8 Z M 0 -14 Q 18 -16 23 -33 Q 6 -32 0 -14 Z" fill="#4e9a3b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`
const petals = (k, fill) => Array.from({ length: k }, (_, i) => `<ellipse cx="0" cy="-14" rx="7.5" ry="13" transform="rotate(${(i * 360) / k})" fill="${fill}" stroke="${INK}" stroke-width="2.2"/>`).join('')
const flowerOf = (open, fill) => `<path d="M 0 0 Q 4 -30 0 -58" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M 0 0 Q 4 -30 0 -58" fill="none" stroke="#4e9a3b" stroke-width="4" stroke-linecap="round"/>${LEAF}
  ${open ? `<g transform="translate(0 -64)">${petals(8, fill)}<circle r="9" fill="#ffd23f" stroke="${INK}" stroke-width="2.4"/></g>` : `<path d="M 0 -52 Q -13 -62 -6 -78 Q -2 -86 0 -90 Q 2 -86 6 -78 Q 13 -62 0 -52 Z" fill="${fill}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M -10 -58 Q 0 -44 10 -58 Q 6 -66 0 -58 Q -6 -66 -10 -58 Z" fill="#4e9a3b" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`}`
export const flower = (open) => `${at(-21, 0, 0.72, flowerOf(open, '#ff8fb0'))}${at(22, 0, 0.66, flowerOf(open, '#b58cf0'), true)}${at(0, 2, 0.98, flowerOf(open, '#ff6b5e'))}`

// ── the dogs ───────────────────────────────────────────────────────────────
/** A dog from the side with its nose to the sky, howling (or, `yawn`, its mouth wide open). Its coat is `look`'s. */
export function howling(look) {
  const { coat, chest = coat, paws = coat, ear, muzzle } = look
  const dark = Array.isArray(ear) ? ear[0] : ear
  return `<path d="M -26 -6 Q -46 -10 -48 -34" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M -26 -6 Q -46 -10 -48 -34" fill="none" stroke="${coat}" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M -30 0 Q -36 -24 -14 -40 Q 0 -56 2 -66 L 24 -58 Q 26 -30 20 0 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M 20 -48 Q 24 -26 17 -6 Q 6 -22 10 -46 Z" fill="${chest}"/>
    <path d="M -30 0 Q -34 -18 -14 -20 Q 0 -18 -2 0 Z" fill="${coat}" stroke="${INK}" stroke-width="2.6"/><path d="M 4 0 Q 4 -9 14 -9 Q 26 -9 26 0 Z M -20 0 Q -20 -8 -9 -8 Q 2 -8 2 0 Z" fill="${paws}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <g transform="rotate(-52 10 -68)"><path d="M -14 -70 Q -14 -90 8 -90 Q 24 -90 28 -78 L 52 -76 Q 57 -73 53 -69 L 30 -65 L 47 -58 Q 47 -52 40 -52 L 20 -51 Q -12 -48 -14 -70 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 28 -78 L 52 -76 Q 57 -73 53 -69 L 30 -65 Q 24 -70 28 -78 Z" fill="${muzzle}"/><circle cx="53" cy="-74" r="4.4" fill="#1d1715"/><path d="M 30 -65 L 47 -58 L 24 -60 Z" fill="#a8434e"/>
      <path d="M 12 -77 q 5 4 10 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 0 -84 Q -22 -96 -36 -80 Q -40 -66 -26 -62 Q -8 -62 2 -74 Z" fill="${dark}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>
    ${look === BRUNO ? `<path d="M 1 -60 L 25 -51" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M 1 -60 L 25 -51" stroke="#4c5a45" stroke-width="5" stroke-linecap="round"/>` : ''}`
}
/** Eclipse glasses on a face whose eyes are at (0, y), `w` wide: a card frame with two black windows. */
export const glasses = (y, w) => { const k = w / 60; return at(0, y, k, '<path d="M -34 -13 Q 0 -19 34 -13 L 32 11 Q 18 16 7 9 Q 0 1 -7 9 Q -18 16 -32 11 Z" fill="#c8322b" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/><path d="M -28 -8 L -6 -9 L -8 6 Q -18 10 -27 6 Z M 28 -8 L 6 -9 L 8 6 Q 18 10 27 6 Z" fill="#14161c"/><path d="M -24 -5 l 7 0 M 11 -5 l 7 0" stroke="#5a6270" stroke-width="2.4" stroke-linecap="round"/>') }

/** 'sit', 'glasses' (it looks up at a partly hidden Sun), 'howl' or 'asleep'. */
export function dogOf(look, pose, i = 0) {
  if (pose === 'howl') return howling(look)
  if (pose === 'glasses') return `${dog(0, 0, 0.92, look, i)}${glasses(-67, 46)}`
  return dog(0, 0, 0.92, look, i)
}
export { BRUNO, FRIENDS }

// ── Mr Bowen ───────────────────────────────────────────────────────────────
/** Mr Bowen standing, 96 high. `mood` as in lib/mrBowen.js; `shades` his eclipse glasses. */
export const bowen = ({ mood = 'happy', shades = false, ...rest } = {}) => at(0, 0, 0.335, `<g transform="translate(0 -268)">${mrBowenSvg({ mood, ...rest })}${shades ? glasses(30, 62) : ''}</g>`)

const palm = (x, lean, flip) => at(x, 0, 1, `<path d="M -5 0 Q ${lean - 4} -46 ${lean} -88 L ${lean + 7} -88 Q ${lean + 6} -44 7 0 Z" fill="#a97c50" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M ${lean * 0.35 - 3} -22 h 9 M ${lean * 0.65 - 3} -44 h 9 M ${lean * 0.86 - 2} -66 h 8" stroke="#6f4d2c" stroke-width="2.4"/>
  ${[[-152, 40], [-112, 34], [-62, 34], [-22, 40], [14, 34], [166, 32]].map(([a, l]) => `<path transform="translate(${lean + 3} -90) rotate(${a})" d="M 0 0 Q ${l * 0.5} -13 ${l} 2 Q ${l * 0.5} -1 0 0 Z" fill="#3f8f3a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`).join('')}<circle cx="${lean - 1}" cy="-86" r="5" fill="#7a5230" stroke="${INK}" stroke-width="2"/><circle cx="${lean + 8}" cy="-85" r="5" fill="#7a5230" stroke="${INK}" stroke-width="2"/>`, flip)
/** Mr Bowen in a hammock between two palm trees, 130 wide. */
export const hammock = (asleep) => `${palm(-62, 8, false)}${palm(62, 8, true)}
  <path d="M -56 -56 Q 0 -6 56 -56" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  ${at(-33, -41, 0.33, mrBowenSvg({ mood: asleep ? 'asleep' : 'sad', handLeft: [-22, 140], handRight: [24, 146] }), false, -78)}
  <path d="M -56 -56 Q -30 -31 -18 -34 Q 14 -40 56 -56 Q 36 -4 0 -7 Q -36 -8 -56 -56 Z" fill="#2f8fb5" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M -42 -35 Q 0 -8 42 -35 M -30 -22 Q 0 -8 28 -21" fill="none" stroke="#f4e3bd" stroke-width="3.4" stroke-linecap="round"/>`

/** A head for a card: the figure's face, middle at (0, 0), about 60 wide. */
export const face = {
  bowen: at(0, -22, 0.62, mrBowenSvg({ mood: 'happy' })),
  bruno: dog(0, 62, 0.86, BRUNO),
  hens: at(-6, 46, 0.95, hen(HENS[0], 'walk')),
}
