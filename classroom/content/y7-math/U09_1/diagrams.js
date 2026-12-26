// content/y7-math/U09_1/diagrams.js
// The still pictures of 9.1: three with no words for slide 2, and the three beside the written
// panels. Label <text> is written out in full, so svg-audit can measure it.
import { FONT, INK, ORANGE, BLUE, RULE } from './art.js'
import goatPic from './images/goat.jpg'
import rocketPic from './images/rocket.jpg'

const tile = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#ffffff" stroke="#c5d0d9" stroke-width="5"/>`
/** A curved arrow from (a, y) to (b, y), its head pointing down into the tile. */
const hop = (a, b, y, h, c = ORANGE) => `<path d="M ${a} ${y} C ${a + (b - a) * 0.15} ${y - h} ${b - (b - a) * 0.15} ${y - h} ${b} ${y - 5}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M ${b - 20} ${y - 20} L ${b} ${y - 1} L ${b + 8} ${y - 27}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`

export const DIAGRAMS = {
  // ── slide 2: no words ────────────────────────────────────────────────────
  PIC_FIND: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="d91-goat"><rect width="360" height="300" rx="16"/></clipPath></defs>
    <g clip-path="url(#d91-goat)"><image href="${goatPic}" x="0" y="-16" width="400" height="316" preserveAspectRatio="xMidYMid slice"/></g>
    <rect x="12" y="222" width="336" height="66" rx="14" fill="#ffffff"/>
    <text x="66" y="267" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">2015</text>
    <text x="166" y="267" font-family="${FONT}" font-size="34" font-weight="900" fill="${INK}" text-anchor="middle">2027</text>
    <rect x="228" y="230" width="106" height="50" rx="10" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="281" y="267" font-family="${FONT}" font-size="34" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
  </svg>`,
  PIC_MAKE: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="300" rx="16" fill="#e8f1fa"/>
    ${hop(50, 130, 134, 48)}${hop(138, 217, 134, 48)}${hop(225, 304, 134, 48)}
    <rect x="14" y="144" width="72" height="72" rx="13" fill="#ffffff" stroke="#c5d0d9" stroke-width="4"/>
    <text x="50" y="197" font-family="${FONT}" font-size="48" font-weight="900" fill="${INK}" text-anchor="middle">5</text>
    <rect x="101" y="144" width="72" height="72" rx="13" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="137" y="196" font-family="${FONT}" font-size="42" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
    <rect x="188" y="144" width="72" height="72" rx="13" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="224" y="196" font-family="${FONT}" font-size="42" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
    <rect x="275" y="144" width="72" height="72" rx="13" fill="#eaf5e1" stroke="#3d7a1c" stroke-width="4" stroke-dasharray="9 7"/>
    <text x="311" y="196" font-family="${FONT}" font-size="42" font-weight="900" fill="#2c5a13" text-anchor="middle">?</text>
  </svg>`,
  PIC_STOP: `<svg viewBox="0 0 360 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="d91-rocket"><rect width="360" height="300" rx="16"/></clipPath></defs>
    <g clip-path="url(#d91-rocket)"><image href="${rocketPic}" x="-74" y="0" width="534" height="300" preserveAspectRatio="xMidYMid slice"/></g>
    <rect x="12" y="222" width="336" height="66" rx="14" fill="#ffffff"/>
    <text x="180" y="267" font-family="${FONT}" font-size="36" font-weight="900" fill="${INK}" text-anchor="middle">3, 2, 1, 0</text>
  </svg>`,

  // ── slide 4 ──────────────────────────────────────────────────────────────
  SEQUENCE: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="352" y="98" font-family="${FONT}" font-size="58" font-weight="900" fill="${BLUE}" text-anchor="middle">a sequence</text>
    <path d="M 26 186 Q 26 150 58 150 H 326 L 352 126 L 378 150 H 646 Q 678 150 678 186" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    ${tile(20, 212, 152, 152)}${tile(190, 212, 152, 152)}${tile(360, 212, 152, 152)}${tile(530, 212, 152, 152)}
    <text x="96" y="322" font-family="${FONT}" font-size="94" font-weight="900" fill="${INK}" text-anchor="middle">1</text>
    <text x="266" y="322" font-family="${FONT}" font-size="94" font-weight="900" fill="${INK}" text-anchor="middle">2</text>
    <text x="436" y="322" font-family="${FONT}" font-size="94" font-weight="900" fill="${INK}" text-anchor="middle">4</text>
    <text x="606" y="322" font-family="${FONT}" font-size="94" font-weight="900" fill="${INK}" text-anchor="middle">8</text>
    <text x="742" y="322" font-family="${FONT}" font-size="80" font-weight="900" fill="${INK}" text-anchor="middle">…</text>
    <path d="M 96 380 V 420 M 266 380 V 420 M 436 380 V 420 M 606 380 V 420" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round"/>
    <text x="96" y="478" font-family="${FONT}" font-size="56" font-weight="900" fill="${ORANGE}" text-anchor="middle">1st</text>
    <text x="96" y="528" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">first</text>
    <text x="96" y="574" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">term</text>
    <text x="266" y="478" font-family="${FONT}" font-size="56" font-weight="900" fill="${ORANGE}" text-anchor="middle">2nd</text>
    <text x="266" y="528" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">second</text>
    <text x="266" y="574" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">term</text>
    <text x="436" y="478" font-family="${FONT}" font-size="56" font-weight="900" fill="${ORANGE}" text-anchor="middle">3rd</text>
    <text x="436" y="528" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">third</text>
    <text x="436" y="574" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">term</text>
    <text x="606" y="478" font-family="${FONT}" font-size="56" font-weight="900" fill="${ORANGE}" text-anchor="middle">4th</text>
    <text x="606" y="528" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">fourth</text>
    <text x="606" y="574" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">term</text>
  </svg>`,

  // ── slide 6 ──────────────────────────────────────────────────────────────
  TERM_RULE: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="400" y="126" font-family="${FONT}" font-size="62" font-weight="900" fill="${ORANGE}" text-anchor="middle">rule: add 7</text>
    ${hop(106, 294, 332, 92)}${hop(306, 494, 332, 92)}${hop(506, 694, 332, 92)}
    <text x="200" y="244" font-family="${FONT}" font-size="54" font-weight="900" fill="${ORANGE}" text-anchor="middle">+ 7</text>
    <text x="400" y="244" font-family="${FONT}" font-size="54" font-weight="900" fill="${ORANGE}" text-anchor="middle">+ 7</text>
    <text x="600" y="244" font-family="${FONT}" font-size="54" font-weight="900" fill="${ORANGE}" text-anchor="middle">+ 7</text>
    ${tile(18, 346, 164, 152)}${tile(218, 346, 164, 152)}${tile(418, 346, 164, 152)}${tile(618, 346, 164, 152)}
    <text x="100" y="455" font-family="${FONT}" font-size="92" font-weight="900" fill="${INK}" text-anchor="middle">4</text>
    <text x="300" y="455" font-family="${FONT}" font-size="92" font-weight="900" fill="${INK}" text-anchor="middle">11</text>
    <text x="500" y="455" font-family="${FONT}" font-size="92" font-weight="900" fill="${INK}" text-anchor="middle">18</text>
    <text x="700" y="455" font-family="${FONT}" font-size="92" font-weight="900" fill="${INK}" text-anchor="middle">25</text>
  </svg>`,

  // ── slide 17 ─────────────────────────────────────────────────────────────
  FINITE: `<svg viewBox="0 0 800 620" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="620" rx="16" fill="#ffffff"/>
    <text x="30" y="88" font-family="${FONT}" font-size="56" font-weight="900" fill="${ORANGE}">finite: it stops</text>
    <text x="30" y="216" font-family="${FONT}" font-size="80" font-weight="900" fill="${INK}">10, 9, 8, …,</text>
    <text x="530" y="216" font-family="${FONT}" font-size="80" font-weight="900" fill="${INK}" text-anchor="middle">0</text>
    <path d="M 530 236 V 262" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round"/>
    <text x="530" y="306" font-family="${FONT}" font-size="42" font-weight="900" fill="${ORANGE}" text-anchor="middle">last term</text>
    <path d="M 30 348 H 770" stroke="${RULE}" stroke-width="6" stroke-dasharray="4 15" stroke-linecap="round"/>
    <text x="30" y="432" font-family="${FONT}" font-size="50" font-weight="900" fill="${BLUE}">infinite: it never stops</text>
    <text x="30" y="556" font-family="${FONT}" font-size="80" font-weight="900" fill="${INK}">1, 2, 4, 8, …</text>
    <path d="M 574 528 H 760 M 722 490 L 764 528 L 722 566" fill="none" stroke="${BLUE}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
}
