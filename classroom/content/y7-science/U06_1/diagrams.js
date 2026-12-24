// content/y7-science/U06_1/diagrams.js
// Inline SVG for 6.1 Sound waves. House style: a white plate first, dark ink,
// pale flat fills, labels in the book's orange. Diagrams stay in English.
//
//   Today          PIC_SOURCE (a guitar, photo), PIC_TRAVEL (speaker, air, ear),
//                  PIC_CHANGE (gongs of the Central Highlands, photo)
//   Vibrate        STRING       one string swinging slowly between two pale
//                                outlines (an SVG animation, no script)
//   Be the Air     ROW          the class in a row passes a push along
//   Sound wave     SOUND_WAVE   draw this: speaker, bunched air, ear (page 194)
//   Which Arrow?   ARROWS       the book's Question 5, with a radio
//   Loudness       LOUD2        a quiet and a loud wave, amplitude measured
//   Pitch          PITCH2       3 waves and 9 waves, the same height
//   Ear on Desk    DESK         tap one end, ear on the other (page 196)
//   Medium         MEDIUM       the dolphin, large; gas, liquid, solid
//   Vacuum         VACUUM       the Moon (photo) fills the panel
//
// Split diagrams are 840×560, goal pictures 400×340. Label <text> is written out
// literally so `node scripts/svg-audit.mjs` can measure it.
import {
  INK, KEY, BLUE, RED, FONT, MUTED, WOOD, WOOD_DARK, plate, arrow, leader,
  speaker, ear, airDots,
} from './art.js'
import { radio } from '../U03_6/art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import guitarPic from './images/guitar.jpg'
import gongPic from './images/gongs.jpg'
import dolphinPic from './images/dolphin.jpg'
import moonPic from './images/moon.jpg'

const ORANGE = '#c25e12'
const AMP = '#d83a2e'
const n1 = (v) => v.toFixed(1)

const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s61-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s61-${id})"/>`
const panel = (x, y, w, h, fill = '#f7fafc', stroke = '#cbd5e1') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
// Particles in rows: a solid, close and regular, or a liquid, close and untidy.
const packed = (x, y, cols, rows, gap, r, fill, loose = 0) => Array.from({ length: cols * rows }, (_, i) => {
  const c = i % cols, w = Math.floor(i / cols)
  const j = (k) => loose * Math.sin(i * 12.9 + k * 78.2)
  return `<circle cx="${n1(x + c * gap + j(1))}" cy="${n1(y + w * gap + j(2))}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`
}).join('')
const both = (x1, x2, y, color) => `${arrow((x1 + x2) / 2, y, x2, y, color, 7, 24)}${arrow((x1 + x2) / 2, y, x1, y, color, 7, 24)}`

/** A wave: `turns` waves across w, height amp, from the middle line at y. */
const wave = (x, y, w, amp, turns, color, width = 8) => {
  const pts = []
  for (let i = 0; i <= w; i += 2) pts.push(`${n1(x + i)} ${n1(y - amp * Math.sin((2 * Math.PI * turns * i) / w))}`)
  return `<path d="M ${pts.join(' L ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`
}
/** One graph panel: a frame, faint lines on one scale, the dashed middle line. */
const graph = (x, y, w, h, color) => {
  const mid = y + h / 2
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${color}" stroke-width="4"/>
    ${[-150, -100, -50, 50, 100, 150].map((d) => `<line x1="${x + 12}" x2="${x + w - 12}" y1="${mid + d}" y2="${mid + d}" stroke="#e7edf3" stroke-width="2"/>`).join('')}
    <line x1="${x + 12}" x2="${x + w - 12}" y1="${mid}" y2="${mid}" stroke="${MUTED}" stroke-width="3" stroke-dasharray="10 8"/>`
}
/** The amplitude: from the middle line up to the first top. */
const ampArrow = (x, mid, amp) => `<line x1="${x}" x2="${x}" y1="${mid}" y2="${mid - amp + 12}" stroke="${AMP}" stroke-width="6"/>
    <path d="M ${x - 12} ${mid - amp + 20} L ${x} ${mid - amp} L ${x + 12} ${mid - amp + 20} Z" fill="${AMP}"/>`

/** A student seen from the side, facing right, arms forward onto the next one's shoulders. */
const student = (x, floor, shirt, lean = 0, arms = true) => `<g transform="rotate(${lean} ${x} ${floor})">
    <path d="M ${x - 8} ${floor - 104} L ${x - 16} ${floor} M ${x + 8} ${floor - 104} L ${x + 14} ${floor}" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
    <rect x="${x - 26}" y="${floor - 206}" width="52" height="108" rx="20" fill="${shirt}" stroke="${INK}" stroke-width="4"/>
    ${arms ? `<path d="M ${x + 8} ${floor - 186} L ${x + 74} ${floor - 180}" stroke="#e8b48c" stroke-width="13" stroke-linecap="round"/>` : ''}
    <circle cx="${x + 4}" cy="${floor - 238}" r="28" fill="#e8b48c" stroke="${INK}" stroke-width="4"/>
    <path d="M ${x - 24} ${floor - 240} Q ${x - 22} ${floor - 272} ${x + 8} ${floor - 268} Q ${x + 30} ${floor - 264} ${x + 30} ${floor - 248} Q ${x + 6} ${floor - 256} ${x - 4} ${floor - 236} Z" fill="#2d2a26"/>
    <circle cx="${x + 20}" cy="${floor - 240}" r="3.5" fill="${INK}"/>
  </g>`
const SHIRTS = ['#0087a8', '#c25e12', '#5c2483', '#1a5fa8', '#4a8b23', '#b8860b', '#0087a8']

export const DIAGRAMS = {
  // ── Today ─────────────────────────────────────────────────────────────────
  PIC_SOURCE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" class="w-full h-full">
    ${photo('src', guitarPic, 0, 0, 400, 340, 'xMidYMid', 14)}
  </svg>`,

  PIC_TRAVEL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" class="w-full h-full">
    <rect x="0" y="0" width="400" height="340" rx="14" fill="#eef6fb"/>
    ${airDots(96, 318, 50, 290, { cols: 22, rows: 12, turns: 2, size: 11, r: 4.6 })}
    ${speaker(74, 170, 0.58)}
    ${ear(354, 170, 0.6)}
  </svg>`,

  PIC_CHANGE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" class="w-full h-full">
    ${photo('chg', gongPic, 0, 0, 400, 340, 'xMidYMid', 14)}
  </svg>`,

  // ── Vibrate ───────────────────────────────────────────────────────────────
  STRING: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <path d="M 420 58 Q 660 280 420 502" fill="none" stroke="#d5dee6" stroke-width="12" stroke-linecap="round"/>
    <path d="M 420 58 Q 180 280 420 502" fill="none" stroke="#d5dee6" stroke-width="12" stroke-linecap="round"/>
    ${both(268, 572, 280, AMP)}
    <path d="M 420 58 Q 660 280 420 502" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round">
      <animate attributeName="d" dur="1.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
        values="M 420 58 Q 660 280 420 502;M 420 58 Q 180 280 420 502;M 420 58 Q 660 280 420 502"/>
    </path>
    <rect x="320" y="30" width="200" height="30" rx="8" fill="#59626c" stroke="${INK}" stroke-width="4"/>
    <rect x="320" y="500" width="200" height="30" rx="8" fill="#59626c" stroke="${INK}" stroke-width="4"/>
    <text x="604" y="268" font-family="${FONT}" font-size="34" font-weight="bold" fill="${AMP}">backwards</text>
    <text x="604" y="308" font-family="${FONT}" font-size="34" font-weight="bold" fill="${AMP}">and forwards</text>
    <text x="40" y="150" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}">a string</text>
    ${leader(190, 140, 352, 140)}
  </svg>`,

  // ── Be the air ────────────────────────────────────────────────────────────
  ROW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <line x1="30" y1="452" x2="810" y2="452" stroke="#c9d3dc" stroke-width="5"/>
    ${SHIRTS.map((c, i) => `<path d="M ${84 + i * 108} 466 l 28 0" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round"/>`).join('')}
    ${SHIRTS.map((c, i) => student(98 + i * 108, 452, c, i === 2 ? 13 : 0, i < 6)).join('')}
    ${arrow(110, 116, 690, 116, BLUE, 9, 30)}
    <text x="400" y="88" font-family="${FONT}" font-size="34" font-weight="bold" fill="${BLUE}" text-anchor="middle">the push travels</text>
    <text x="98" y="506" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">speaker</text>
    <text x="746" y="506" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">ear</text>
    <text x="422" y="540" font-family="${FONT}" font-size="30" font-weight="bold" fill="${ORANGE}" text-anchor="middle">nobody walks: feet stay here</text>
  </svg>`,

  // ── Move it ───────────────────────────────────────────────────────────────
  SOUND_WAVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${airDots(206, 706, 146, 386, { cols: 46, rows: 11, turns: 3, size: 25, r: 4.6 })}
    ${speaker(126, 266, 1.0)}
    ${ear(764, 266, 0.96)}
    ${arrow(270, 104, 650, 104, BLUE, 8, 28)}
    <text x="460" y="80" font-family="${FONT}" font-size="30" font-weight="bold" fill="${BLUE}" text-anchor="middle">direction of the sound wave</text>
    ${both(414, 506, 424, RED)}
    <circle cx="460" cy="400" r="11" fill="${RED}" stroke="${INK}" stroke-width="3"/>
    <text x="460" y="470" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}" text-anchor="middle">each particle moves</text>
    <text x="460" y="508" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}" text-anchor="middle">backwards and forwards</text>
    ${leader(96, 452, 150, 330)}
    <text x="104" y="486" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">vibrating</text>
    <text x="104" y="522" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">speaker</text>
  </svg>`,

  ARROWS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <rect x="44" y="262" width="190" height="18" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
    <path d="M 66 280 V 330 M 212 280 V 330" stroke="${WOOD_DARK}" stroke-width="12"/>
    <line x1="20" y1="332" x2="820" y2="332" stroke="#c9d3dc" stroke-width="4"/>
    ${radio(140, 192, 0.8)}
    ${mrBowenSvg({ x: 716, y: 332 - 268 * 1.04, scale: 1.04 })}
    ${arrow(270, 168, 600, 168, BLUE, 8, 28)}
    <text x="432" y="142" font-family="${FONT}" font-size="30" font-weight="bold" fill="${BLUE}" text-anchor="middle">direction of the sound</text>
    ${panel(24, 356, 186, 184)}${panel(226, 356, 186, 184)}${panel(428, 356, 186, 184)}${panel(630, 356, 186, 184)}
    <text x="50" y="398" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}">A</text>
    <text x="252" y="398" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}">B</text>
    <text x="454" y="398" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}">C</text>
    <text x="656" y="398" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}">D</text>
    ${arrow(122, 454, 122, 388, KEY, 8, 26)}${arrow(122, 454, 122, 520, KEY, 8, 26)}
    ${wave(262, 460, 96, 34, 1.5, KEY, 8)}${arrow(352, 474, 384, 428, KEY, 8, 26)}
    <path d="M 552 418 A 44 44 0 1 0 565 462" fill="none" stroke="${KEY}" stroke-width="8" stroke-linecap="round"/>${arrow(563, 474, 569, 444, KEY, 8, 26)}
    ${both(660, 786, 456, KEY)}
  </svg>`,

  // ── Loudness and pitch ────────────────────────────────────────────────────
  LOUD2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="215" y="56" font-family="${FONT}" font-size="40" font-weight="bold" fill="${BLUE}" text-anchor="middle">quiet</text>
    <text x="625" y="56" font-family="${FONT}" font-size="40" font-weight="bold" fill="${ORANGE}" text-anchor="middle">loud</text>
    ${graph(20, 76, 390, 380, BLUE)}${graph(430, 76, 390, 380, ORANGE)}
    ${wave(40, 266, 350, 44, 3, BLUE)}${wave(450, 266, 350, 150, 3, ORANGE)}
    ${ampArrow(40 + 350 / 12, 266, 44)}${ampArrow(450 + 350 / 12, 266, 150)}
    <text x="215" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${AMP}" text-anchor="middle">small amplitude</text>
    <text x="625" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${AMP}" text-anchor="middle">big amplitude</text>
  </svg>`,

  PITCH2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="215" y="56" font-family="${FONT}" font-size="40" font-weight="bold" fill="${BLUE}" text-anchor="middle">low pitch</text>
    <text x="625" y="56" font-family="${FONT}" font-size="40" font-weight="bold" fill="${ORANGE}" text-anchor="middle">high pitch</text>
    ${graph(20, 76, 390, 380, BLUE)}${graph(430, 76, 390, 380, ORANGE)}
    ${wave(40, 266, 350, 120, 3, BLUE)}${wave(450, 266, 350, 120, 9, ORANGE, 6)}
    <text x="215" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${BLUE}" text-anchor="middle">3 waves</text>
    <text x="625" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${ORANGE}" text-anchor="middle">9 waves</text>
  </svg>`,

  // ── Through a solid ───────────────────────────────────────────────────────
  DESK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <line x1="20" y1="480" x2="820" y2="480" stroke="#c9d3dc" stroke-width="5"/>
    <rect x="120" y="318" width="590" height="30" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
    <path d="M 152 348 V 480 M 678 348 V 480" stroke="${WOOD_DARK}" stroke-width="16"/>
    ${student(70, 480, '#0087a8', 0, false)}
    <path d="M 80 294 Q 120 286 150 314" fill="none" stroke="#e8b48c" stroke-width="13" stroke-linecap="round"/>
    <path d="M 238 306 q 16 27 0 54 M 328 306 q 16 27 0 54 M 418 306 q 16 27 0 54 M 508 306 q 16 27 0 54 M 598 306 q 16 27 0 54" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-linecap="round"/>
    <path d="M 764 392 L 756 480 M 778 392 L 792 480" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
    <path d="M 772 392 L 708 316" stroke="${INK}" stroke-width="60" stroke-linecap="round"/>
    <path d="M 772 392 L 708 316" stroke="#c25e12" stroke-width="52" stroke-linecap="round"/>
    <path d="M 712 326 L 690 316" stroke="#e8b48c" stroke-width="13" stroke-linecap="round"/>
    <circle cx="664" cy="288" r="29" fill="#e8b48c" stroke="${INK}" stroke-width="4"/>
    <path d="M 650 260 Q 690 252 694 288 Q 684 300 674 296 Q 680 272 650 268 Z" fill="#2d2a26"/>
    <text x="70" y="206" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">tap</text>
    <text x="640" y="200" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">ear on the desk</text>
    ${leader(652, 214, 662, 252)}
    <text x="415" y="418" font-family="${FONT}" font-size="28" font-weight="bold" fill="${ORANGE}" text-anchor="middle">the sound goes through the wood</text>
  </svg>`,

  MEDIUM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${photo('dolphin', dolphinPic, 0, 0, 840, 384)}
    ${panel(0, 398, 272, 162, '#f2f8fb', '#cfe3ee')}${panel(284, 398, 272, 162, '#f2f8fb', '#cfe3ee')}${panel(568, 398, 272, 162, '#f2f8fb', '#cfe3ee')}
    ${[[40, 424], [104, 474], [150, 422], [226, 448], [196, 490], [52, 488]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#bcd3e2" stroke="${INK}" stroke-width="2"/>`).join('')}
    ${packed(318, 424, 8, 3, 29, 11, '#7fbde6', 3)}
    ${packed(602, 424, 8, 3, 29, 11, '#d9a066')}
    <text x="136" y="544" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">gas</text>
    <text x="420" y="544" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">liquid</text>
    <text x="704" y="544" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">solid</text>
  </svg>`,

  VACUUM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${photo('moon', moonPic, 0, 0, 840, 560, 'xMidYMid', 14)}
    <rect x="0" y="484" width="840" height="76" fill="#000" fill-opacity="0.55"/>
    <text x="420" y="536" font-family="${FONT}" font-size="38" font-weight="bold" fill="#ffffff" text-anchor="middle">the Moon: no air, no sound</text>
  </svg>`,
}
