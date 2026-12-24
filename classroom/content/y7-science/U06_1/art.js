// content/y7-science/U06_1/art.js
// The pictures of 6.1 Sound waves, as SVG strings. It re-exports 5.4's colours
// and helpers and adds this lesson's things. Flat pale fills, dark ink
// outlines, NO text: labels are written out literally where a picture is used,
// so `npm run audit:svg` can measure them.
//
// Each is drawn about (0, 0) and placed with (x, y, s). The parts that vibrate
// take how far they have moved just now, so a still diagram and a moving widget
// share one drawing.
//
//   speaker(x, y, s, push)     a loudspeaker facing right, its cone pushed out
//   ear(x, y, s)               an ear, its opening towards the left
//   bigDrum(x, y, s, move)     a red barrel drum; its skin moves up and down
//   strings(x, y, s, move)     a guitar's sound hole; the middle string moves
//   mosquito(x, y, s, move)    a mosquito; its wings beat
//   cords(x, y, s, move)       the vocal cords in a round window, seen from above
//   micro(x, y, s, rot)        a karaoke microphone
//   glass(x, y, s, broken)     a drinking glass, whole or in pieces
//   jar(x, y, s)               the glass bell jar (page 197), standing on y = 0
//   electricBell(x, y, s, move)  a bell and its hammer
//   wave(x, y, w, amp, turns, color, width)  a wave drawn left to right
import { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded } from '../U05_4/art.js'

export { INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, seeded }

export const AIR = '#6f8fa6' // an air particle
export const SKY = '#eef6fb'
export const WOOD = '#c98a4b'
export const WOOD_DARK = '#8a5a2b'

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
  <path d="M 34 -104 C -34 -128 -70 -62 -56 -8 C -50 18 -44 34 -40 62 C -36 94 -8 112 16 98 C 32 88 34 72 34 58 Z" fill="#e8b48c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 26 -78 C -18 -92 -44 -48 -36 -8" fill="none" stroke="#a9704a" stroke-width="7" stroke-linecap="round"/>
  <path d="M 18 -48 C -12 -54 -20 -22 -8 -2 C 4 16 -12 26 -16 42 C -18 60 0 70 14 60" fill="none" stroke="#a9704a" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="2" cy="14" rx="10" ry="15" fill="#6d4027"/>`)

export const bigDrum = (x, y, s = 1, move = 0) => at(x, y, s, `
  <path d="M -96 -64 C -128 -10 -128 40 -96 92 Q 0 126 96 92 C 128 40 128 -10 96 -64 Z" fill="${RED}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -112 0 Q 0 36 112 0 M -112 40 Q 0 76 112 40" fill="none" stroke="${GOLD}" stroke-width="7"/>
  <ellipse cx="0" cy="-64" rx="96" ry="30" fill="#e6d3ae" stroke="${INK}" stroke-width="5"/>
  <path d="M -84 -64 Q 0 ${f1(-30 + move)} 84 -64 Q 0 ${f1(-98 + move)} -84 -64 Z" fill="#fff6e0" stroke="#b79b67" stroke-width="3"/>
  ${[-88, -62, -32, 0, 32, 62, 88].map((dx) => `<circle cx="${dx}" cy="${f1(-52 + 26 * Math.sqrt(Math.max(0, 1 - (dx / 98) ** 2)))}" r="4.5" fill="${INK}"/>`).join('')}
  <path d="M 128 -148 L 34 -76" stroke="${WOOD_DARK}" stroke-width="11" stroke-linecap="round"/>
  <circle cx="32" cy="-76" r="11" fill="${WOOD}" stroke="${INK}" stroke-width="3.5"/>`)

export const strings = (x, y, s = 1, move = 0) => at(x, y, s, `
  <path d="M -168 0 C -168 -92 -112 -128 -60 -118 C -28 -112 -18 -92 4 -90 C 26 -90 38 -102 62 -100 C 96 -96 108 -52 108 0 C 108 52 96 96 62 100 C 38 102 26 90 4 90 C -18 92 -28 112 -60 118 C -112 128 -168 92 -168 0 Z" fill="#e0a45c" stroke="${INK}" stroke-width="5"/>
  <rect x="84" y="-34" width="100" height="68" fill="#5b3a1c" stroke="${INK}" stroke-width="4"/>
  <path d="M 112 -34 V 34 M 140 -34 V 34 M 164 -34 V 34" stroke="#c9b28f" stroke-width="4"/>
  <circle cx="26" cy="0" r="54" fill="#3b2817" stroke="${WOOD_DARK}" stroke-width="9"/>
  <rect x="-112" y="-42" width="22" height="84" rx="5" fill="#5b3a1c" stroke="${INK}" stroke-width="3"/>
  ${[-24, -12, 12, 24].map((dy) => `<line x1="-102" y1="${dy}" x2="184" y2="${dy}" stroke="#f4efe9" stroke-width="3"/>`).join('')}
  <path d="M -102 0 Q 40 ${f1(move * 2.6)} 184 0 Q 40 ${f1(-move * 2.6)} -102 0 Z" fill="#ffffff" opacity="0.28"/>
  <path d="M -102 0 Q 40 ${f1(move * 2.4)} 184 0" fill="none" stroke="#fff3c4" stroke-width="6"/>`)

export const mosquito = (x, y, s = 1, move = 0) => {
  const wing = (sign) => `<g transform="rotate(${f1(sign * (24 + move * 2.4))} 0 -14)"><path d="M 0 -14 Q ${sign * 26} -96 ${sign * 92} -100 Q ${sign * 128} -84 ${sign * 92} -46 Q ${sign * 44} -14 0 -14 Z" fill="#dcecf6" stroke="#6b8596" stroke-width="3.5" stroke-linejoin="round" opacity="0.92"/><path d="M 0 -14 Q ${sign * 50} -58 ${sign * 100} -80" fill="none" stroke="#9db8c8" stroke-width="2.5"/></g>`
  return at(x, y, s, `
  <path d="M -10 18 L -66 34 L -104 92 M -8 28 L -52 62 L -70 118 M 10 18 L 66 34 L 104 92 M 8 28 L 52 62 L 70 118" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${wing(-1)}${wing(1)}
  <path d="M -13 22 Q -20 84 0 122 Q 20 84 13 22 Z" fill="#7d6a58" stroke="${INK}" stroke-width="4"/>
  <path d="M -15 52 H 15 M -14 74 H 14 M -10 96 H 10" stroke="#f3ede4" stroke-width="6"/>
  <ellipse cx="0" cy="4" rx="22" ry="27" fill="#5c4c3d" stroke="${INK}" stroke-width="4"/>
  <circle cx="0" cy="-34" r="17" fill="#4a3d31" stroke="${INK}" stroke-width="4"/>
  <circle cx="-9" cy="-38" r="6" fill="${RED}"/><circle cx="9" cy="-38" r="6" fill="${RED}"/>
  <path d="M 0 -50 V -100 M -7 -49 Q -22 -72 -36 -76 M 7 -49 Q 22 -72 36 -76" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`)
}

export const cords = (x, y, s = 1, move = 0) => {
  const gap = f1(9 + move)
  return at(x, y, s, `
  <circle cx="0" cy="0" r="92" fill="#e2747a" stroke="${INK}" stroke-width="5"/>
  <circle cx="0" cy="0" r="72" fill="#7c2e36"/>
  <path d="M 0 -66 Q ${-gap} 0 ${-gap - 12} 58 Q -52 48 -66 20 Q -66 -34 0 -66 Z" fill="#fbe9e2" stroke="#b05a5e" stroke-width="3.5"/>
  <path d="M 0 -66 Q ${gap} 0 ${gap + 12} 58 Q 52 48 66 20 Q 66 -34 0 -66 Z" fill="#fbe9e2" stroke="#b05a5e" stroke-width="3.5"/>`)
}

export const micro = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})">
  <path d="M -10 14 L -6 84 Q 0 90 6 84 L 10 14 Z" fill="#39424f" stroke="${INK}" stroke-width="3"/>
  <circle cx="0" cy="0" r="19" fill="#b6c0ca" stroke="${INK}" stroke-width="3.5"/>
  <path d="M -17 -6 H 17 M -17 6 H 17 M -7 -17 V 17 M 7 -17 V 17" stroke="#7b8792" stroke-width="2.5"/></g>`)

export const glass = (x, y, s = 1, broken = false) => at(x, y, s, broken
  ? `<path d="M -30 0 H 30 L 27 -26 L 14 -14 L 4 -34 L -10 -12 L -26 -30 Z" fill="#dff0f8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  ${[[-52, -58, 20], [-22, -86, -30], [14, -72, 60], [48, -92, 10], [58, -44, -50], [-64, -14, 80], [36, -122, 35], [-8, -128, 0]].map(([dx, dy, r]) => `<path transform="translate(${dx} ${dy}) rotate(${r})" d="M -9 7 L 0 -11 L 10 5 Z" fill="#dff0f8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}`
  : `<path d="M -34 -92 L -26 0 H 26 L 34 -92 Z" fill="#dff0f8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-92" rx="34" ry="8" fill="#f5fbfe" stroke="${INK}" stroke-width="3.5"/>
  <path d="M -20 -74 L -15 -18" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>`)

export const jar = (x, y, s = 1) => at(x, y, s, `
  <path d="M -130 0 V -190 Q -130 -312 -26 -322 V -352 H 26 V -322 Q 130 -312 130 -190 V 0 Z" fill="#e8f4fb" fill-opacity="0.75" stroke="#7fb3d3" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -104 -40 V -186 Q -104 -256 -62 -280" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
  <rect x="-30" y="-372" width="60" height="28" rx="6" fill="#c98bb4" stroke="${INK}" stroke-width="4"/>`)

export const electricBell = (x, y, s = 1, move = 0) => at(x, y, s, `
  <rect x="-44" y="-92" width="88" height="62" rx="8" fill="#9aa5b1" stroke="${INK}" stroke-width="4"/>
  <circle cx="-26" cy="-74" r="4" fill="${INK}"/><circle cx="26" cy="-74" r="4" fill="${INK}"/>
  <g transform="rotate(${f1(move)} 34 -32)"><path d="M 34 -32 L 62 26" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="28" r="10" fill="#59626c" stroke="${INK}" stroke-width="3.5"/></g>
  <circle cx="${f1(move * 0.12)}" cy="28" r="46" fill="${GOLD}" stroke="${INK}" stroke-width="4.5"/>
  <path d="M -24 12 Q -14 -4 6 -6" fill="none" stroke="#fff3c4" stroke-width="7" stroke-linecap="round"/>
  <circle cx="${f1(move * 0.12)}" cy="28" r="7" fill="${INK}"/>`)

export const wave = (x, y, w, amp, turns, color = BLUE, width = 8) => {
  const pts = []
  for (let i = 0; i <= w; i += 4) pts.push(`${f1(x + i)} ${f1(y - amp * Math.sin((2 * Math.PI * turns * i) / w))}`)
  return `<path d="M ${pts.join(' L ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`
}

/** Little lines that say "it is shaking", either side of a point. */
export const shakes = (x, y, r, color = KEY) => `<path d="M ${x - r} ${y - 20} q -14 20 0 40 M ${x - r - 18} ${y - 30} q -20 30 0 60 M ${x + r} ${y - 20} q 14 20 0 40 M ${x + r + 18} ${y - 30} q 20 30 0 60" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`

/** Air between (x0, x1) and (y0, y1), bunched by a wave: `turns` bunches of strength k. */
export const airDots = (x0, x1, y0, y1, { cols = 60, rows = 9, turns = 3, size = 22, k = 1, seed = 5, r = 5, color = AIR } = {}) => {
  const rnd = seeded(seed)
  const d = []
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u = (i + 0.5 + (rnd() - 0.5) * 0.9) / cols
    const v = (j + 0.5 + (rnd() - 0.5) * 0.9) / rows
    const px = x0 + u * (x1 - x0) - k * size * Math.sin(2 * Math.PI * turns * u)
    d.push(`M ${f1(Math.min(x1, Math.max(x0, px)))} ${f1(y0 + v * (y1 - y0))} h 0.01`)
  }
  return `<path d="${d.join(' ')}" stroke="${color}" stroke-width="${r * 2}" stroke-linecap="round" fill="none"/>`
}
