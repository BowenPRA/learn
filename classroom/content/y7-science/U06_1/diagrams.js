// content/y7-science/U06_1/diagrams.js
// Inline SVG for 6.1 Sound waves. House style: a white plate first, dark ink,
// pale flat fills, labels in the book's orange. Diagrams stay in English.
//
//   Today          PIC_SOURCE (a guitar, photo), PIC_TRAVEL (speaker, air, ear),
//                  PIC_CHANGE (gongs of the Central Highlands, photo)
//   Vibrate        STRING       one string swinging slowly between two pale
//                                outlines (an SVG animation, no script)
//   (Be the Air, Which Arrow? and Ear on the Desk are widgets: asks.jsx)
//   Sound wave     SOUND_WAVE   draw this: speaker, bunched air, ear (page 194)
//   Loudness       LOUD2        a quiet and a loud wave, amplitude measured
//   Pitch          PITCH2       3 waves and 9 waves, the same height
//   Medium         MEDIUM       the dolphin, large; gas, liquid, solid
//   Vacuum         VACUUM       the Moon (photo) fills the panel
//
// Split diagrams are 840×560, goal pictures 400×340. Label <text> is written out
// literally so `node scripts/svg-audit.mjs` can measure it.
import {
  INK, KEY, BLUE, RED, FONT, MUTED, plate, arrow, leader,
  speaker, ear, airDots,
} from './art.js'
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
/** The amplitude, in the white gap after the first top: a dotted line across the tops, an arrow up to it. `x` where the wave starts, `one` the length of one wave. */
const ampArrow = (x, mid, amp, one) => {
  const a = x + one * 0.75
  return `<line x1="${n1(x + one * 0.25 - 12)}" x2="${n1(x + one * 1.25 + 12)}" y1="${mid - amp}" y2="${mid - amp}" stroke="${AMP}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>
    <line x1="${n1(a)}" x2="${n1(a)}" y1="${mid}" y2="${mid - amp + 16}" stroke="${AMP}" stroke-width="8"/>
    <path d="M ${n1(a - 14)} ${mid - amp + 23} L ${n1(a)} ${mid - amp + 2} L ${n1(a + 14)} ${mid - amp + 23} Z" fill="${AMP}"/>`
}
/** The arrows of a graph's two names: "push" up the side, "time" along the bottom. */
const AXIS = '#475569'
const upArrow = (x, y) => `<path d="M ${x} ${y + 28} V ${y - 12} m -10 12 l 10 -14 l 10 14" fill="none" stroke="${AXIS}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
const rightArrow = (x, y) => `<path d="M ${x} ${y} h 40 m -12 -10 l 14 10 l -14 10" fill="none" stroke="${AXIS}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`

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

  // ── Sound wave ────────────────────────────────────────────────────────────
  // The orange strips of slide 5 behind the three places where the dots are close together.
  SOUND_WAVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 580" class="w-full h-full">
    ${plate(840, 580)}
    ${[289, 456, 623].map((x) => `<rect x="${x - 34}" y="152" width="68" height="248" rx="14" fill="#f2a33a" fill-opacity="0.24"/><rect x="${x - 19}" y="152" width="38" height="248" rx="10" fill="#f2a33a" fill-opacity="0.36"/>`).join('')}
    ${airDots(206, 706, 158, 394, { cols: 46, rows: 11, turns: 3, size: 25, k: -1, r: 4.6 })}
    ${speaker(126, 276, 1.0)}
    ${ear(764, 276, 0.96)}
    <text x="456" y="46" font-family="${FONT}" font-size="30" font-weight="bold" fill="${BLUE}" text-anchor="middle">direction of the sound wave</text>
    ${arrow(270, 70, 650, 70, BLUE, 8, 28)}
    <text x="289" y="124" font-family="${FONT}" font-size="28" font-weight="bold" fill="${ORANGE}" text-anchor="middle">close together</text>
    <text x="540" y="124" font-family="${FONT}" font-size="28" font-weight="bold" fill="${ORANGE}" text-anchor="middle">far apart</text>
    <path d="M 289 132 V 148 M 540 132 V 166" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="540" cy="372" r="21" fill="#fff"/>
    <circle cx="540" cy="372" r="12" fill="${RED}" stroke="${INK}" stroke-width="3"/>
    ${both(488, 592, 432, RED)}
    <text x="540" y="482" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}" text-anchor="middle">each particle moves</text>
    <text x="540" y="520" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}" text-anchor="middle">backwards and forwards</text>
    ${leader(104, 474, 150, 340)}
    <text x="112" y="508" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">vibrating</text>
    <text x="112" y="544" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">speaker</text>
  </svg>`,

  // ── Loudness and pitch ────────────────────────────────────────────────────
  LOUD2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 580" class="w-full h-full">
    ${plate(840, 580)}
    <text x="231" y="50" font-family="${FONT}" font-size="40" font-weight="bold" fill="${BLUE}" text-anchor="middle">quiet</text>
    <text x="645" y="50" font-family="${FONT}" font-size="40" font-weight="bold" fill="${ORANGE}" text-anchor="middle">loud</text>
    ${graph(42, 68, 378, 410, BLUE)}${graph(456, 68, 378, 410, ORANGE)}
    ${wave(60, 273, 342, 44, 3, BLUE)}${wave(474, 273, 342, 150, 3, ORANGE)}
    ${ampArrow(60, 273, 44, 342 / 3)}${ampArrow(474, 273, 150, 342 / 3)}
    ${upArrow(24, 226)}${upArrow(438, 226)}${rightArrow(362, 459)}${rightArrow(776, 459)}
    <text transform="translate(31 292) rotate(-90)" x="0" y="0" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="middle">push</text>
    <text transform="translate(445 292) rotate(-90)" x="0" y="0" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="middle">push</text>
    <text x="354" y="467" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="end">time</text>
    <text x="768" y="467" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="end">time</text>
    <text x="231" y="528" font-family="${FONT}" font-size="34" font-weight="bold" fill="${AMP}" text-anchor="middle">small amplitude</text>
    <text x="645" y="528" font-family="${FONT}" font-size="34" font-weight="bold" fill="${AMP}" text-anchor="middle">big amplitude</text>
  </svg>`,

  PITCH2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 580" class="w-full h-full">
    ${plate(840, 580)}
    <text x="231" y="50" font-family="${FONT}" font-size="40" font-weight="bold" fill="${BLUE}" text-anchor="middle">low pitch</text>
    <text x="645" y="50" font-family="${FONT}" font-size="40" font-weight="bold" fill="${ORANGE}" text-anchor="middle">high pitch</text>
    ${graph(42, 68, 378, 410, BLUE)}${graph(456, 68, 378, 410, ORANGE)}
    ${wave(60, 273, 342, 120, 3, BLUE)}${wave(474, 273, 342, 120, 9, ORANGE, 6)}
    ${upArrow(24, 226)}${upArrow(438, 226)}${rightArrow(362, 459)}${rightArrow(776, 459)}
    <text transform="translate(31 292) rotate(-90)" x="0" y="0" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="middle">push</text>
    <text transform="translate(445 292) rotate(-90)" x="0" y="0" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="middle">push</text>
    <text x="354" y="467" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="end">time</text>
    <text x="768" y="467" font-family="${FONT}" font-size="26" font-weight="bold" fill="${AXIS}" text-anchor="end">time</text>
    <text x="231" y="528" font-family="${FONT}" font-size="34" font-weight="bold" fill="${BLUE}" text-anchor="middle">3 waves</text>
    <text x="645" y="528" font-family="${FONT}" font-size="34" font-weight="bold" fill="${ORANGE}" text-anchor="middle">9 waves</text>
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
    <text x="420" y="536" font-family="${FONT}" font-size="38" font-weight="bold" fill="#ffffff" text-anchor="middle">the Moon: no air</text>
  </svg>`,
}
