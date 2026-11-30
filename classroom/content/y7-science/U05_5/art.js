// content/y7-science/U05_5/art.js
// The pictures of 5.5 Acids and alkalis, as SVG strings. It re-exports 5.4's
// art (and through it 5.3's, 5.2's, 5.1's and 3.5's: the colours, plate,
// leader, arrow, flame, the beaker and the safety glasses) and adds the
// kitchen, bathroom and laboratory things this lesson needs, and the eight
// hazard signs. Flat pale fills, dark ink outlines, NO text: labels are written
// out literally where a picture is used, so `npm run audit:svg` can measure
// them.
//
// Each object is drawn about its own centre (0, 0) and placed with (x, y, s),
// unless its comment says otherwise. Most fit in about 150 × 150 at s = 1.
//
//   limeHalf, limeWhole     a cut lime, and a whole one
//   vinegar                 a bottle of vinegar
//   tamarind                a tamarind pod, cracked open at one end
//   cola                    a can of cola
//   soap                    a bar of soap with bubbles
//   toothpaste              a tube of toothpaste
//   powder                  a box of washing powder
//   bleach                  a bottle of bleach with a handle
//   labBottle               the book's laboratory bottle (page 174), its label
//                           left blank for a sign; { fill, level, cap }
//   cap                     a bottle top on the bench; { up } upside down
//   petrol                  a petrol can
//   ratPoison               a box of rat poison
//   spray                   a can of insect spray, and a mosquito
//   juice                   a glass of lime juice
//   drain                   a bottle of drain cleaner
//   hand                    an open hand, palm out; { sore, drop }
//   tap                     a kitchen tap running; its spout at (0, 0)
//   jug                     a jug of water; { pour }
//   stool                   a laboratory stool, its feet on y = 0
//   stomach                 a stomach, with acid in it
//   sign                    one of the eight hazard signs, as a picture

import {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, flame, sparkle,
  beaker, goggles, seeded, WATER, WATER_EDGE, GLASS,
} from '../U05_4/art.js'
import { firework } from '../U03_6/art.js'
import explosive from './images/ghs-explosive.svg'
import flammable from './images/ghs-flammable.svg'
import oxidising from './images/ghs-oxidising.svg'
import corrosive from './images/ghs-corrosive.svg'
import toxic from './images/ghs-toxic.svg'
import environment from './images/ghs-environment.svg'
import health from './images/ghs-health.svg'
import serious from './images/ghs-serious.svg'

export {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, flame, sparkle,
  beaker, goggles, seeded, WATER, WATER_EDGE, GLASS, firework,
}

// Colours of the lesson's things.
export const LIME = '#7cb342'
export const LIME_DARK = '#4f7f22'
export const LIME_PULP = '#dcef9c'
export const ACID = '#e0475a'        // an acid particle
export const ACID_PALE = '#fbe3e6'   // a strong acid in a bottle or beaker
export const WATER_P = '#7fbde6'     // a water particle (as in 5.4)
export const SKIN = '#f2c9a5'
export const SKIN_LINE = '#b9805c'
export const SORE = '#e86a6a'
export const BENCH = '#d9c3a3'
export const BENCH_DARK = '#a98b62'

/* ── the eight hazard signs (UN GHS pictograms, public domain) ─────────── */

// Every file draws its red diamond across 97% of its square.
export const SIGNS = { explosive, flammable, oxidising, corrosive, toxic, environment, health, serious }
export const SIGN_KEYS = ['explosive', 'flammable', 'oxidising', 'corrosive', 'toxic', 'environment', 'health', 'serious']

/** One hazard sign in a square `size` wide, centred at (x, y). */
export const sign = (kind, x, y, size) =>
  `<image href="${SIGNS[kind]}" x="${f1(x - size / 2)}" y="${f1(y - size / 2)}" width="${f1(size)}" height="${f1(size)}"/>`

/* ── the kitchen ───────────────────────────────────────────────────────── */

/** A lime cut in half, seen face on: about 124 across. */
export const limeHalf = (x, y, s = 1) => at(x, y, s, `
  <circle cx="0" cy="0" r="62" fill="${LIME}" stroke="${INK}" stroke-width="4"/>
  <circle cx="0" cy="0" r="52" fill="${LIME_PULP}" stroke="#a9c95a" stroke-width="3"/>
  ${Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4
    return `<line x1="0" y1="0" x2="${f1(48 * Math.cos(a))}" y2="${f1(48 * Math.sin(a))}" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`
  }).join('')}
  <circle cx="0" cy="0" r="6" fill="#ffffff"/>`)

/** A whole lime, about 136 wide. */
export const limeWhole = (x, y, s = 1) => at(x, y, s, `
  <ellipse cx="0" cy="0" rx="62" ry="52" fill="${LIME}" stroke="${INK}" stroke-width="4"/>
  <path d="M 62 -4 q 10 4 0 10" fill="${LIME_DARK}" stroke="${INK}" stroke-width="3"/>
  <path d="M -38 -26 Q -20 -40 4 -40" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  ${[[-20, 6], [8, -12], [22, 18], [-34, -8], [36, -4]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.2" fill="${LIME_DARK}" opacity="0.6"/>`).join('')}`)

/** A bottle of vinegar, about 76 wide and 230 tall. */
export const vinegar = (x, y, s = 1) => at(x, y, s, `
  <path d="M -12 -112 H 12 V -70 Q 12 -54 30 -38 Q 38 -30 38 -14 V 104 Q 38 114 28 114 H -28 Q -38 114 -38 104 V -14 Q -38 -30 -30 -38 Q -12 -54 -12 -70 Z" fill="#f2dfa6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="-15" y="-122" width="30" height="14" rx="3" fill="${RED}" stroke="${INK}" stroke-width="3"/>
  <rect x="-38" y="6" width="76" height="62" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  ${[[-8, 28], [4, 28], [-2, 40], [10, 40], [-14, 40], [4, 52], [-8, 52]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="6" fill="#8e5bb5" stroke="${INK}" stroke-width="1.5"/>`).join('')}
  <path d="M 2 22 q 6 -10 14 -8" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>
  <path d="M -24 -10 V 0 M -24 76 V 96" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`)

/** A tamarind pod: bumpy and brown, cracked open at its right end. About 200 wide. */
export const tamarind = (x, y, s = 1) => {
  const beads = [[-78, 22, 22], [-46, 6, 25], [-10, -4, 26], [26, -2, 25], [60, 10, 23]]
  return at(x, y, s, `
    ${beads.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#a0703f" stroke="${INK}" stroke-width="3.5"/>`).join('')}
    ${beads.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="#a0703f"/>`).join('')}
    <path d="M -96 30 Q -10 -10 80 18" fill="none" stroke="#7a522c" stroke-width="3" stroke-dasharray="5 9"/>
    <path d="M 78 2 Q 100 -4 104 14 Q 102 32 82 28 Z" fill="#6b3f1f" stroke="${INK}" stroke-width="3"/>
    <path d="M 84 6 Q 96 4 98 14" fill="none" stroke="#9a6438" stroke-width="2.5"/>
    <path d="M -64 -2 Q -50 -14 -34 -12" fill="none" stroke="#d1a676" stroke-width="4" stroke-linecap="round"/>`)
}

/** A can of cola, about 76 wide and 136 tall. */
export const cola = (x, y, s = 1) => at(x, y, s, `
  <path d="M -38 -56 Q -40 -66 -30 -68 H 30 Q 40 -66 38 -56 V 56 Q 40 66 30 68 H -30 Q -40 66 -38 56 Z" fill="#c62828" stroke="${INK}" stroke-width="4"/>
  <path d="M -38 -6 Q -14 -26 6 -8 Q 22 6 38 -12 V 2 Q 22 20 6 6 Q -14 -12 -38 8 Z" fill="#ffffff"/>
  <path d="M -38 -54 H 38 M -38 54 H 38" stroke="${MUTED}" stroke-width="3"/>
  <path d="M -24 -44 V -24 M -24 22 V 44" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
  <ellipse cx="0" cy="-64" rx="28" ry="4" fill="none" stroke="${MUTED}" stroke-width="2.5"/>`)

/** A glass of lime juice with a slice of lime on the rim. About 110 wide. */
export const juice = (x, y, s = 1) => at(x, y, s, `
  <path d="M -46 -64 L -36 70 Q -35 76 -28 76 H 28 Q 35 76 36 70 L 46 -64" fill="${GLASS}" stroke="none"/>
  <path d="M -42 -20 L -36 70 Q -35 76 -28 76 H 28 Q 35 76 36 70 L 42 -20 Z" fill="#e7f2a8"/>
  <line x1="-42" y1="-20" x2="42" y2="-20" stroke="#b9cf62" stroke-width="3"/>
  <path d="M -46 -64 L -36 70 Q -35 76 -28 76 H 28 Q 35 76 36 70 L 46 -64" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 22 -64 A 30 30 0 0 1 82 -64 Z" fill="${LIME_PULP}" stroke="${INK}" stroke-width="3"/>
  <path d="M 22 -64 A 30 30 0 0 1 82 -64" fill="none" stroke="${LIME}" stroke-width="6"/>
  <path d="M 52 -64 L 52 -90 M 52 -64 L 32 -82 M 52 -64 L 72 -82" stroke="#ffffff" stroke-width="3"/>
  <path d="M -30 -50 L -24 50" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`)

/* ── the bathroom and the cleaning cupboard ────────────────────────────── */

/** A bar of soap with three bubbles. About 170 wide. */
export const soap = (x, y, s = 1) => at(x, y, s, `
  <rect x="-80" y="-10" width="160" height="56" rx="24" fill="#a8d8b4" stroke="${INK}" stroke-width="4"/>
  <rect x="-70" y="-14" width="140" height="40" rx="18" fill="#cdeed5" stroke="${INK}" stroke-width="3"/>
  <path d="M -50 -2 Q -30 -8 -10 -6" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  ${[[-30, -50, 16], [8, -66, 11], [36, -44, 13], [60, -74, 8]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${BLUE}" stroke-width="2.5"/><path d="M ${cx - r * 0.5} ${cy - r * 0.2} q ${r * 0.2} ${-r * 0.4} ${r * 0.55} ${-r * 0.45}" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>`).join('')}`)

/** A tube of toothpaste, lying down, cap to the right. About 210 wide. */
export const toothpaste = (x, y, s = 1) => at(x, y, s, `
  <path d="M -86 -28 H 40 Q 62 -28 68 -14 V 14 Q 62 28 40 28 H -86 Z" fill="#ffffff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -86 -12 H 52 M -86 4 H 56" stroke="${BLUE}" stroke-width="7"/>
  <path d="M -86 16 H 50" stroke="${RED}" stroke-width="5"/>
  <path d="M -100 -32 H -86 V 32 H -100 Z" fill="#e2e8f0" stroke="${INK}" stroke-width="3.5"/>
  <path d="M -100 -22 h 14 M -100 -10 h 14 M -100 2 h 14 M -100 14 h 14 M -100 26 h 14" stroke="${MUTED}" stroke-width="2"/>
  <rect x="68" y="-16" width="34" height="32" rx="5" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
  <path d="M 76 -16 V 16 M 85 -16 V 16 M 94 -16 V 16" stroke="${MUTED}" stroke-width="2"/>`)

/** A box of washing powder, about 130 wide and 160 tall. */
export const powder = (x, y, s = 1) => at(x, y, s, `
  <path d="M -62 -70 L -48 -84 H 74 L 60 -70 Z" fill="#a9d3f0" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M 60 -70 L 74 -84 V 66 L 60 80 Z" fill="#7fb6dd" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="-62" y="-70" width="122" height="150" fill="#cfe6f7" stroke="${INK}" stroke-width="4"/>
  <circle cx="0" cy="4" r="36" fill="#f29a2e" stroke="${INK}" stroke-width="3"/>
  <path d="M -22 4 Q 0 -22 22 4 Q 0 30 -22 4" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  ${[[-38, -48, 9], [34, -50, 7], [-36, 58, 7], [36, 56, 10]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${BLUE}" stroke-width="2.5"/>`).join('')}`)

/** A bottle of bleach with a handle, about 130 wide and 210 tall. */
export const bleach = (x, y, s = 1) => at(x, y, s, `
  <path d="M -54 100 Q -64 100 -64 88 V -20 Q -64 -46 -40 -58 L -20 -70 V -96 H 14 V -70 L 30 -62 Q 64 -46 64 -10 V 88 Q 64 100 54 100 Z" fill="#e6f0fa" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 26 -52 Q 50 -40 50 -10 V 10 Q 36 10 28 -6 Q 22 -22 26 -52 Z" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
  <rect x="-24" y="-112" width="42" height="20" rx="4" fill="${BLUE}" stroke="${INK}" stroke-width="3.5"/>
  <rect x="-50" y="22" width="100" height="56" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>
  <path d="M -34 50 Q -14 32 6 50 T 40 50" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  <path d="M -48 -14 V 6" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>`)

/** A bottle of drain cleaner: tall, dark blue, red child-safe top. About 100 wide, 230 tall. */
export const drain = (x, y, s = 1) => at(x, y, s, `
  <path d="M -44 104 Q -50 104 -50 96 V -30 Q -50 -52 -30 -62 L -16 -70 V -96 H 16 V -70 L 30 -62 Q 50 -52 50 -30 V 96 Q 50 104 44 104 Z" fill="#2f6db5" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="-22" y="-120" width="44" height="28" rx="5" fill="${RED}" stroke="${INK}" stroke-width="3.5"/>
  <path d="M -22 -112 H 22 M -22 -104 H 22" stroke="#9e1c1c" stroke-width="2"/>
  <rect x="-40" y="-8" width="80" height="80" rx="6" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <path d="M -36 -40 V -20" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`)

/** A petrol can, about 150 wide and 180 tall. */
export const petrol = (x, y, s = 1) => at(x, y, s, `
  <rect x="-66" y="-62" width="132" height="150" rx="14" fill="${RED}" stroke="${INK}" stroke-width="4"/>
  <path d="M -40 -40 L 40 66 M 40 -40 L -40 66" stroke="#a51f1f" stroke-width="7" stroke-linecap="round"/>
  <path d="M -10 -62 V -84 H 40 V -62" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M -10 -62 V -84 H 40 V -62" fill="none" stroke="#a51f1f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -54 -62 L -78 -96" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path d="M -54 -62 L -78 -96" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>`)

/** A box of rat poison, about 150 wide and 120 tall. */
export const ratPoison = (x, y, s = 1) => at(x, y, s, `
  <path d="M -70 -50 L -56 -62 H 80 L 66 -50 Z" fill="#f7e08a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M 66 -50 L 80 -62 V 48 L 66 60 Z" fill="#d9bb4a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="-70" y="-50" width="136" height="110" fill="#f2d24a" stroke="${INK}" stroke-width="4"/>
  <path d="M -42 28 Q -44 -2 -14 -8 Q 10 -12 22 2 L 40 -2 Q 46 6 34 12 Q 30 30 6 30 Z" fill="#6f7a84" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="-10" cy="-10" r="7" fill="#6f7a84" stroke="${INK}" stroke-width="2"/>
  <circle cx="30" cy="2" r="2.5" fill="${INK}"/>
  <path d="M -42 26 Q -60 20 -58 2" fill="none" stroke="#6f7a84" stroke-width="4" stroke-linecap="round"/>
  <path d="M -62 48 H 58" stroke="${RED}" stroke-width="6"/>`)

/** A can of insect spray, with a mosquito beside it. About 150 wide, 210 tall. */
export const spray = (x, y, s = 1) => at(x, y, s, `
  <rect x="-60" y="-70" width="76" height="170" rx="10" fill="#7cc36a" stroke="${INK}" stroke-width="4"/>
  <path d="M -60 -60 Q -22 -96 16 -60" fill="#c3c9d1" stroke="${INK}" stroke-width="4"/>
  <rect x="-30" y="-100" width="16" height="22" rx="3" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <rect x="-60" y="-10" width="76" height="56" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <path d="M -48 -40 V -20" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  <g transform="translate(54 -54)">
    <ellipse cx="0" cy="0" rx="16" ry="5" fill="${INK}"/>
    <path d="M -2 -2 Q -14 -26 -2 -30 Q 6 -22 -2 -2 Z M 4 -2 Q 18 -24 26 -18 Q 22 -8 4 -2 Z" fill="#e6eef5" stroke="${INK}" stroke-width="1.8"/>
    <path d="M 16 0 L 30 2 M -8 3 l -8 16 M 0 4 l -2 18 M 8 4 l 6 16" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  </g>`)

/* ── the laboratory ────────────────────────────────────────────────────── */

/**
 * The book's laboratory bottle (page 174): a round glass bottle with a red
 * top and a white label. About 150 wide and 270 tall, its middle at (0, 0).
 * The label is the rectangle x −56…56, y −6…74: put a sign or a word on it.
 * `cap: false` leaves the bottle open.
 */
export const labBottle = (x, y, s = 1, { fill = '#dcefff', level = 0.62, cap = true } = {}) => {
  const top = -52, bottom = 128
  const ly = f1(bottom - (bottom - top) * level)
  return at(x, y, s, `
    <path d="M -26 -104 V -78 Q -26 -66 -48 -60 Q -72 -52 -72 -26 V 110 Q -72 128 -54 128 H 54 Q 72 128 72 110 V -26 Q 72 -52 48 -60 Q 26 -66 26 -78 V -104 Z" fill="#f4f9fc"/>
    <path d="M -72 ${ly} H 72 V 110 Q 72 128 54 128 H -54 Q -72 128 -72 110 Z" fill="${fill}"/>
    <line x1="-72" y1="${ly}" x2="72" y2="${ly}" stroke="${WATER_EDGE}" stroke-width="3"/>
    <path d="M -26 -104 V -78 Q -26 -66 -48 -60 Q -72 -52 -72 -26 V 110 Q -72 128 -54 128 H 54 Q 72 128 72 110 V -26 Q 72 -52 48 -60 Q 26 -66 26 -78 V -104" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${cap ? `<path d="M -32 -104 L -38 -116 V -132 L -26 -140 H 26 L 38 -132 V -116 L 32 -104 Z" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -38 -122 H 38" stroke="#9e1c1c" stroke-width="2.5"/>` : `<ellipse cx="0" cy="-104" rx="26" ry="5" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>`}
    <rect x="-56" y="-6" width="112" height="80" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
    <path d="M -58 -40 V -14 M -58 86 V 104" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`)
}

/**
 * A bottle top on the bench, 76 wide, its bottom edge on y = 0. `up` sets it
 * upside down (the right way: its inside faces up, so nothing touches the
 * bench). Otherwise it lies inside-down in a puddle of acid.
 */
export const cap = (x, y, s = 1, { up = true } = {}) => at(x, y, s, up
  ? `<path d="M -38 -40 L -32 -4 Q -31 0 -26 0 H 26 Q 31 0 32 -4 L 38 -40 Z" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
     <ellipse cx="0" cy="-40" rx="38" ry="9" fill="#7d1515" stroke="${INK}" stroke-width="4"/>
     <path d="M -30 -22 H 30" stroke="#9e1c1c" stroke-width="2.5"/>`
  : `<ellipse cx="4" cy="-2" rx="66" ry="12" fill="${ACID_PALE}" stroke="${ACID}" stroke-width="2.5"/>
     <path d="M -38 0 L -32 -36 Q -31 -40 -26 -40 H 26 Q 31 -40 32 -36 L 38 0 Z" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
     <path d="M -34 -18 H 34" stroke="#9e1c1c" stroke-width="2.5"/>`)

/**
 * An open hand, palm out, fingers up: about 130 wide and 190 tall, the middle
 * of the palm at (0, 0). `sore` reddens a patch of skin; `drop` hangs a drop
 * of acid over it.
 */
export const hand = (x, y, s = 1, { sore = false, drop = false } = {}) => at(x, y, s, `
  <path d="M -44 -6 Q -66 -30 -74 -48 Q -80 -62 -68 -66 Q -58 -68 -50 -54 L -38 -34" fill="${SKIN}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  ${[[-30, -96], [-9, -110], [12, -104], [32, -84]].map(([fx, fy]) => `<rect x="${fx - 10}" y="${fy}" width="20" height="${-fy}" rx="10" fill="${SKIN}" stroke="${INK}" stroke-width="3.5"/>`).join('')}
  <path d="M -44 -14 Q -46 -32 -30 -34 H 34 Q 46 -32 46 -14 V 40 Q 46 74 10 76 H -6 Q -44 74 -44 40 Z" fill="${SKIN}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  ${[-30, -9, 12, 32].map((fx) => `<rect x="${fx - 7}" y="-40" width="14" height="14" fill="${SKIN}"/>`).join('')}
  <path d="M -20 20 Q 0 30 24 18" fill="none" stroke="${SKIN_LINE}" stroke-width="2.5" stroke-linecap="round"/>
  ${sore ? `<ellipse cx="4" cy="-6" rx="24" ry="17" fill="${SORE}" opacity="0.7"/>
    <path d="M -10 -10 l 6 4 M 6 -16 l 4 6 M 14 -2 l 6 2" stroke="#b83a3a" stroke-width="2.5" stroke-linecap="round"/>` : ''}
  ${drop ? `<path d="M 4 -150 Q 16 -130 4 -122 Q -8 -130 4 -150 Z" fill="${ACID}" stroke="${INK}" stroke-width="2.5"/>` : ''}`)

/** A kitchen tap, water running down from its spout at (0, 0) to y = `fall`. */
export const tap = (x, y, s = 1, { on = true, fall = 150 } = {}) => at(x, y, s, `
  ${on ? `<rect x="-12" y="0" width="24" height="${fall}" fill="${WATER}" opacity="0.9"/>
    <path d="M -6 10 V ${fall - 10} M 6 20 V ${fall - 20}" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>` : ''}
  <path d="M 120 -70 H 40 Q 0 -70 0 -30 V 0" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>
  <path d="M 120 -70 H 40 Q 0 -70 0 -30 V 0" fill="none" stroke="#c3c9d1" stroke-width="18" stroke-linecap="round"/>
  <rect x="52" y="-104" width="40" height="20" rx="6" fill="#9aa5ae" stroke="${INK}" stroke-width="3.5"/>
  <rect x="-16" y="-8" width="32" height="12" rx="3" fill="#9aa5ae" stroke="${INK}" stroke-width="3"/>`)

/** A jug of water, about 150 wide. `pour` tips it to the left, pouring. */
export const jug = (x, y, s = 1, { pour = false } = {}) => at(x, y, s, `<g transform="rotate(${pour ? -50 : 0})">
  <path d="M -50 -60 L -70 -76 L -44 -76 L 44 -76 L 44 66 Q 44 76 34 76 H -40 Q -50 76 -50 66 Z" fill="${GLASS}" stroke="none"/>
  <path d="M -50 -20 H 44 V 66 Q 44 76 34 76 H -40 Q -50 76 -50 66 Z" fill="${WATER}"/>
  <line x1="-50" y1="-20" x2="44" y2="-20" stroke="${WATER_EDGE}" stroke-width="3"/>
  <path d="M -50 -60 L -70 -76 H 44 V 66 Q 44 76 34 76 H -40 Q -50 76 -50 66 Z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 44 -54 Q 82 -54 82 -10 Q 82 34 44 34" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M -36 -50 V 50" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.8"/></g>`)

/** A laboratory stool, its feet on y = 0: about 120 wide and 170 tall. */
export const stool = (x, y, s = 1) => at(x, y, s, `
  <path d="M -40 -150 L -56 0 M 40 -150 L 56 0 M 0 -150 V 0" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M -48 -70 H 48" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="0" cy="-160" rx="60" ry="14" fill="${BENCH}" stroke="${INK}" stroke-width="4"/>
  <path d="M -60 -160 V -150 Q 0 -128 60 -150 V -160" fill="${BENCH_DARK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`)

/** A stomach, with stomach acid in it. About 220 wide and 240 tall. */
export const stomach = (x, y, s = 1) => {
  const rnd = seeded(23)
  const dots = Array.from({ length: 16 }, () => `<circle cx="${f1(-46 + rnd() * 112)}" cy="${f1(14 + rnd() * 70)}" r="7" fill="${ACID}" stroke="${INK}" stroke-width="1.8"/>`).join('')
  return at(x, y, s, `
    <path d="M -30 -120 Q -36 -80 -64 -54 Q -100 -16 -86 46 Q -70 112 0 114 Q 70 112 96 60 Q 116 12 82 -28 Q 60 -54 30 -40 Q 4 -28 -2 -72 L 2 -120 Z" fill="#f6c3c8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -76 0 Q -64 -8 -48 4 Q 0 30 50 6 Q 74 -4 92 14 Q 104 60 70 92 Q 34 112 0 110 Q -60 104 -76 60 Z" fill="#f9dadd"/>
    ${dots}
    <path d="M 86 50 Q 120 70 134 96" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
    <path d="M 86 50 Q 120 70 134 96" fill="none" stroke="#f6c3c8" stroke-width="11" stroke-linecap="round"/>`)
}
