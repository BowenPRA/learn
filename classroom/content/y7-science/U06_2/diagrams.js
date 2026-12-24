// content/y7-science/U06_2/diagrams.js
// Diagrams for Science 6.2 — Reflections of sound. The things are drawn in
// art.js. The sound going out is blue and thin; the sound coming back is orange
// and wide, on every slide (the book's lines, page 204).
//
//   The goals       PIC_HEAR · PIC_USE · PIC_STOP      no words
//   Hear it         CAVE         Sơn Đoòng (photo)
//                   ANS_NEAR · ANS_FAR   the vote
//                   THERE_BACK   Mr Bowen, a wall 343 m away, out and back
//   Use it          BAT_DRAW     draw this: the bat and the moth (page 204)
//                   PICTURES     two pictures made with echoes (photos)
//   Stop it         SURFACES     four good reflectors and four poor ones (page 203)
//                   QUIET        studio foam and the Hanoi Opera House (photos)
//                   CAVE_WALL    the starter's cave, with the numbers
//
// Split diagrams are 840×560, vote cards 720×320, goal pictures 480×300. Label
// <text> is written out literally so `npm run audit:svg` can measure it.
import {
  INK, KEY, OUT, BACK, FONT, NIGHT, SKY, RULE, plate, arrow,
  brick, tiles, curtain, foam, glass, metal, concrete, carpet, blanket, bat, moth, mic,
} from './art.js'
import { PLACES } from './places.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import cavePic from './images/cave.jpg'
import foamPic from './images/foam.jpg'
import operaPic from './images/opera.jpg'
import shipPic from './images/ship-sonar.jpg'
import babyPic from './images/baby-scan.jpg'

// The voting hands from 3.1 and 4.1–6.1.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(150 96) scale(-5.4 5.4)" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(570 96) scale(5.4)" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`

const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s62-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s62-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`
const clapper = (x, floor, s) => mrBowenSvg({ x, y: floor - 268 * s, scale: s, handLeft: [-8, 112], handRight: [8, 112] })
// Arcs of a wave about (cx, cy), between two angles in degrees (0 = right).
const arcs = (cx, cy, radii, a0, a1, color, width) => radii.map((r) => {
  const p = (a) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`
  return `<path d="M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
}).join('')

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  PIC_HEAR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${brick(394, 20, 62, 244, 24)}
    <line x1="20" y1="264" x2="460" y2="264" stroke="${INK}" stroke-width="4"/>
    ${clapper(84, 264, 0.72)}
    ${arrow(168, 112, 376, 112, OUT, 8, 28)}
    ${arrow(376, 182, 168, 182, BACK, 15, 40)}
  </svg>`,
  PIC_USE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    <rect x="14" y="14" width="452" height="272" rx="14" fill="${NIGHT}"/>
    ${arcs(318, 150, [66, 104, 142], 150, 210, '#6fb4ee', 5)}
    ${bat(386, 150, 0.8)}
    ${moth(92, 150, 1.05)}
  </svg>`,
  PIC_STOP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${curtain(24, 24, 150, 236, 18)}${curtain(306, 24, 150, 236, 18)}
    <path d="M 14 22 H 466" stroke="#8a5a2b" stroke-width="11" stroke-linecap="round"/>
    <path d="M 240 178 V 268 M 206 270 H 274" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    ${mic(240, 112, 1.5)}
  </svg>`,

  // ── Hear it ───────────────────────────────────────────────────────────────
  CAVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('cave', cavePic, 16, 16, 808, 474)}
    <text x="420" y="534" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">Sơn Đoòng cave, Vietnam</text>
  </svg>`,
  ANS_NEAR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(OUT)}
    <line x1="190" y1="236" x2="690" y2="236" stroke="${INK}" stroke-width="4"/>
    ${clapper(250, 236, 0.72)}
    ${brick(350, 30, 44, 206, 22)}
    <text x="440" y="296" font-family="${FONT}" font-size="46" font-weight="bold" fill="${OUT}" text-anchor="middle">the near wall</text>
  </svg>`,
  ANS_FAR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <line x1="30" y1="236" x2="530" y2="236" stroke="${INK}" stroke-width="4"/>
    ${clapper(90, 236, 0.72)}
    ${brick(476, 30, 44, 206, 22)}
    <text x="280" y="296" font-family="${FONT}" font-size="46" font-weight="bold" fill="${KEY}" text-anchor="middle">the far wall</text>
  </svg>`,
  THERE_BACK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <rect x="16" y="16" width="808" height="410" rx="12" fill="${SKY}"/>
    <rect x="16" y="396" width="808" height="30" fill="#a9d08a"/>
    ${brick(728, 76, 74, 322, 26)}
    <line x1="16" y1="398" x2="824" y2="398" stroke="${INK}" stroke-width="4"/>
    ${clapper(104, 398, 1.05)}
    ${arrow(206, 190, 712, 190, OUT, 9, 32)}
    ${arrow(712, 300, 206, 300, BACK, 18, 50)}
    <text x="452" y="166" font-family="${FONT}" font-size="34" font-weight="bold" fill="${OUT}" text-anchor="middle">there: 343 metres</text>
    <text x="466" y="364" font-family="${FONT}" font-size="34" font-weight="bold" fill="#b85f0d" text-anchor="middle">back: 343 metres</text>
    <text x="420" y="500" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">343 + 343 = 686 metres: 2 seconds</text>
  </svg>`,

  // ── Use it ────────────────────────────────────────────────────────────────
  BAT_DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${arcs(622, 250, [92, 148, 204, 260, 316], 156, 204, OUT, 5)}
    ${arcs(176, 250, [118, 174, 230, 286], -24, 24, BACK, 15)}
    ${bat(704, 250, 1.2)}
    ${moth(126, 250, 1.7)}
    <text x="704" y="462" font-family="${FONT}" font-size="34" font-weight="bold" fill="${INK}" text-anchor="middle">bat</text>
    <text x="126" y="386" font-family="${FONT}" font-size="34" font-weight="bold" fill="${INK}" text-anchor="middle">moth</text>
    ${arrow(540, 72, 300, 72, OUT, 7, 26)}
    <text x="420" y="50" font-family="${FONT}" font-size="32" font-weight="bold" fill="${OUT}" text-anchor="middle">sound waves from the bat</text>
    ${arrow(280, 452, 540, 452, BACK, 15, 42)}
    <text x="410" y="512" font-family="${FONT}" font-size="32" font-weight="bold" fill="#b85f0d" text-anchor="middle">reflected sound waves</text>
  </svg>`,
  PICTURES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('ship', shipPic, 16, 66, 452, 408)}
    ${photo('baby', babyPic, 484, 66, 340, 408, 'xMidYMid')}
    <circle cx="54" cy="104" r="26" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
    <text x="54" y="117" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">A</text>
    <circle cx="522" cy="104" r="26" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
    <text x="522" y="117" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">B</text>
    <text x="242" y="520" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">from a boat</text>
    <text x="654" y="520" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">from a hospital</text>
  </svg>`,

  // ── Stop it ───────────────────────────────────────────────────────────────
  SURFACES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <rect x="16" y="12" width="808" height="262" rx="14" fill="#eef6e6" stroke="#4a8b23" stroke-width="3"/>
    <text x="420" y="54" font-family="${FONT}" font-size="34" font-weight="bold" fill="#3d731c" text-anchor="middle">good echoes</text>
    ${glass(40, 74, 172, 134)}
    ${tiles(236, 74, 172, 134, 34)}
    ${metal(432, 74, 172, 134)}
    ${concrete(628, 74, 172, 134)}
    <text x="126" y="252" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">glass</text>
    <text x="322" y="252" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">tiles</text>
    <text x="518" y="252" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">flat metal</text>
    <text x="714" y="252" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">concrete</text>
    <rect x="16" y="288" width="808" height="260" rx="14" fill="#fdf0f0" stroke="#c0504d" stroke-width="3"/>
    <text x="420" y="330" font-family="${FONT}" font-size="34" font-weight="bold" fill="#a5302c" text-anchor="middle">almost no echo</text>
    ${curtain(40, 350, 172, 130, 17)}
    ${carpet(236, 350, 172, 134)}
    ${blanket(432, 354, 172, 126)}
    <g><clipPath id="s62-foamwall"><rect x="628" y="350" width="172" height="134"/></clipPath><g clip-path="url(#s62-foamwall)">${foam(628, 350, 204, 170, 34)}</g><rect x="628" y="350" width="172" height="134" fill="none" stroke="${INK}" stroke-width="4"/></g>
    <text x="126" y="530" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">curtains</text>
    <text x="322" y="530" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">carpet</text>
    <text x="518" y="530" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">blanket</text>
    <text x="714" y="530" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">foam</text>
  </svg>`,
  QUIET: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('opera', operaPic, 16, 16, 808, 330, 'xMidYMid')}
    <text x="420" y="382" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">the Hanoi Opera House: curves, curtains, seats</text>
    ${photo('foam', foamPic, 16, 400, 330, 146)}
    <text x="368" y="466" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="start">soft foam on the walls of a</text>
    <text x="368" y="506" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="start">recording studio</text>
  </svg>`,
  CAVE_WALL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="s62-cave"><rect x="16" y="16" width="808" height="422" rx="14"/></clipPath>
    <g clip-path="url(#s62-cave)"><g transform="translate(16 16) scale(1.837)">${PLACES.cave}</g></g>
    <rect x="16" y="16" width="808" height="422" rx="14" fill="none" stroke="${RULE}" stroke-width="3"/>
    ${arrow(500, 268, 744, 268, '#7cc0f5', 9, 32)}
    ${arrow(744, 330, 500, 330, BACK, 18, 46)}
    <text x="620" y="244" font-family="${FONT}" font-size="46" font-weight="bold" fill="#ffffff" text-anchor="middle">? m</text>
    <text x="420" y="506" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">there and back: 1 second</text>
  </svg>`,
}
