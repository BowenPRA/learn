// The drawings of the 6.1 unit, as SVG strings: the classroom deck's own speaker, ear, bell,
// jar and students (classroom/content/y7-science/U06_1/art.js, people.js), copied so the unit
// does not load four decks' art for them. No words in them.
import { INK } from '../../../components/scenes/kit.js'

const f1 = (v) => Number(v).toFixed(1)
const at = (x, y, s, inner) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${inner}</g>`
const GOLD = '#f0b429'
const RED = '#d83a2e'
export const WOOD = '#c98a4b'
export const WOOD_DARK = '#8a5a2b'
export const SKIN = '#e8b48c'

/** A loudspeaker facing right, its cone pushed out by `push`. */
export const speaker = (x, y, s = 1, push = 0) => at(x, y, s, `
  <path d="M -112 14 q -22 4 -30 24 M -112 22 q -18 6 -24 26" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
  <rect x="-114" y="-40" width="48" height="80" rx="5" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
  <path d="M -66 -34 L 30 -106 V 106 L -66 34 Z" fill="#8d98a3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -40 -34 L 4 -66 M -40 34 L 4 66" stroke="#6f7a84" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="30" cy="0" rx="32" ry="108" fill="#4a525b" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="${f1(31 + push)}" cy="0" rx="25" ry="88" fill="#dbe2e8" stroke="${INK}" stroke-width="3.5"/>
  <path d="M ${f1(24 + push)} -84 Q ${f1(8 + push * 0.6)} 0 ${f1(24 + push)} 84" fill="none" stroke="#b6c0ca" stroke-width="3"/>
  <ellipse cx="${f1(27 + push * 1.15)}" cy="0" rx="11" ry="32" fill="#59626c" stroke="${INK}" stroke-width="3"/>`)

export const ear = (x, y, s = 1) => at(x, y, s, `
  <path d="M 34 -104 C -34 -128 -70 -62 -56 -8 C -50 18 -44 34 -40 62 C -36 94 -8 112 16 98 C 32 88 34 72 34 58 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 26 -78 C -18 -92 -44 -48 -36 -8" fill="none" stroke="#a9704a" stroke-width="7" stroke-linecap="round"/>
  <path d="M 18 -48 C -12 -54 -20 -22 -8 -2 C 4 16 -12 26 -16 42 C -18 60 0 70 14 60" fill="none" stroke="#a9704a" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="2" cy="14" rx="10" ry="15" fill="#6d4027"/>`)

/** A glass bell jar standing on y = 0. */
export const jar = (x, y, s = 1) => at(x, y, s, `
  <path d="M -130 0 V -190 Q -130 -312 -26 -322 V -352 H 26 V -322 Q 130 -312 130 -190 V 0 Z" fill="#e8f4fb" fill-opacity="0.32" stroke="#7fb3d3" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -104 -40 V -186 Q -104 -256 -62 -280" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
  <rect x="-30" y="-372" width="60" height="28" rx="6" fill="#c98bb4" stroke="${INK}" stroke-width="4"/>`)

/** A bell and its hammer, turned by `move` degrees. */
export const electricBell = (x, y, s = 1, move = 0) => at(x, y, s, `
  <rect x="-44" y="-92" width="88" height="62" rx="8" fill="#9aa5b1" stroke="${INK}" stroke-width="4"/>
  <circle cx="-26" cy="-74" r="4" fill="${INK}"/><circle cx="26" cy="-74" r="4" fill="${INK}"/>
  <g transform="rotate(${f1(move)} 34 -32)"><path d="M 34 -32 L 62 26" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="28" r="10" fill="#59626c" stroke="${INK}" stroke-width="3.5"/></g>
  <circle cx="${f1(move * 0.12)}" cy="28" r="46" fill="${GOLD}" stroke="${INK}" stroke-width="4.5"/>
  <path d="M -24 12 Q -14 -4 6 -6" fill="none" stroke="#fff3c4" stroke-width="7" stroke-linecap="round"/>
  <circle cx="${f1(move * 0.12)}" cy="28" r="7" fill="${INK}"/>`)

/** A student from the side, facing right, standing on `floor`. */
export const student = (x, floor, shirt) => `
    <path d="M ${x - 8} ${floor - 104} L ${x - 16} ${floor} M ${x + 8} ${floor - 104} L ${x + 14} ${floor}" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
    <rect x="${x - 26}" y="${floor - 206}" width="52" height="108" rx="20" fill="${shirt}" stroke="${INK}" stroke-width="4"/>
    <circle cx="${x + 4}" cy="${floor - 238}" r="28" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M ${x - 24} ${floor - 240} Q ${x - 22} ${floor - 272} ${x + 8} ${floor - 268} Q ${x + 30} ${floor - 264} ${x + 30} ${floor - 248} Q ${x + 6} ${floor - 256} ${x - 4} ${floor - 236} Z" fill="#2d2a26"/>
    <circle cx="${x + 20}" cy="${floor - 240}" r="3.5" fill="${INK}"/>`

/** A wave as an SVG path: `turns` waves across w, `amp` high, from the middle line at y. */
export function wavePath(x, y, w, amp, turns) {
  const n = Math.max(60, Math.round(turns * 24))
  let d = ''
  for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${f1(x + (w * i) / n)} ${f1(y - amp * Math.sin((2 * Math.PI * turns * i) / n))}`
  return d
}
