// content/y7-science/U05_5/diagrams.js
// Inline SVG for 5.5 Acids and alkalis. House style: a white plate first,
// dark ink, pale flat fills, labels in the book's orange. Diagrams stay in
// English.
//
//   The goals
//     PIC_SPOT, PIC_SAFE, PIC_SIGNS   three pictures, no words
//   Spot
//     ACID          limes (photo), and the taste: sour, sharp, tangy
//     ALKALI        four cleaning products, and sodium hydroxide's three atoms
//   Stay safe
//     CORROSIVE     a strong acid and a strong alkali (photos), corrosive signs
//     ANS_MORE / ANS_LESS   vote: lots of water in a strong acid
//     HARMFUL       dilute acid and dilute alkali with the health hazard sign;
//                   irritated skin
//     MISTAKES      Mr Bowen at the bench, breaking the book's four rules
//     SAFE_BENCH    the same bench, done right, numbered 1–4
//   Read the signs
//     DRAW_SIGNS    draw this: flammable, oxidising, corrosive, toxic
//   Put it together
//     STOMACH       antacid tablets (photo) and a stomach with acid in it
//
// Split diagrams are drawn at 840×560, vote cards at 720×320 and goal pictures
// at 480×300. Label <text> is written out literally so `npm run audit:svg` can
// measure it; the helpers in art.js draw shapes only.

import {
  INK, KEY, MUTED, BLUE, TEAL, FONT, plate, leader,
  limeHalf, soap, toothpaste, powder, bleach, labBottle, cap, hand, stomach, sign, goggles, beaker,
  ACID, ACID_PALE, BENCH, BENCH_DARK,
} from './art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import limePic from './images/lime.jpg'
import hclPic from './images/hcl-bottle.jpg'
import naohPic from './images/naoh-cleaner.jpg'
import antacidPic from './images/antacid.jpg'

// The voting hands from 3.1 and 4.1–5.4.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`

// A photograph cropped to its cell, with rounded corners.
const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="m55-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#m55-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`

// A pale panel behind a drawing.
const panel = (x, y, w, h, fill = '#f7fafc', stroke = '#cbd5e1') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

// One atom of sodium hydroxide.
const atomC = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="3"/>
  <path d="M ${x - r * 0.5} ${y - r * 0.35} q ${r * 0.2} ${-r * 0.3} ${r * 0.5} ${-r * 0.35}" fill="none" stroke="#ffffff" stroke-width="${Math.max(3, r * 0.14)}" stroke-linecap="round" opacity="0.8"/>`

// A number badge on the safe bench.
const badge = (x, y) => `<circle cx="${x}" cy="${y}" r="22" fill="${TEAL}" stroke="#ffffff" stroke-width="3"/>`

// ── Mr Bowen at the laboratory bench ───────────────────────────────────────
// The bench top is y 384–406 and its legs stand on the floor, y 545. Mr Bowen
// is behind it at x 280, scale 1.6. Standing, his soles are on the floor.
// Sitting, he is on a tall stool under the bench, his feet on its foot ring,
// off the floor.
const BOWEN_S = 1.6
const BX = 280
const FLOOR = 545
const BENCH_TOP = 384
const benchSlab = () => `
  <rect x="44" y="${BENCH_TOP + 18}" width="20" height="${FLOOR - BENCH_TOP - 18}" fill="${BENCH_DARK}" stroke="${INK}" stroke-width="3"/>
  <rect x="776" y="${BENCH_TOP + 18}" width="20" height="${FLOOR - BENCH_TOP - 18}" fill="${BENCH_DARK}" stroke="${INK}" stroke-width="3"/>
  <rect x="24" y="${BENCH_TOP}" width="792" height="22" rx="4" fill="${BENCH}" stroke="${INK}" stroke-width="4"/>`
const floor = () => `<line x1="16" y1="${FLOOR}" x2="824" y2="${FLOOR}" stroke="#c9d3dc" stroke-width="3"/>`
// His hands rest on the bench top, either side of the beaker.
const handsAt = (y0) => ({
  handLeft: [(196 - BX) / BOWEN_S, (BENCH_TOP - 4 - y0) / BOWEN_S],
  handRight: [(370 - BX) / BOWEN_S, (BENCH_TOP - 4 - y0) / BOWEN_S],
})
const STAND_Y = FLOOR - 268 * BOWEN_S
const SIT_HIP = 434
const SIT_Y = SIT_HIP - 176 * BOWEN_S
const TROUSERS = '#39424f'
// Sitting: the stool's seat under his thighs, his shins down to the foot
// ring, his shoes resting on it.
const sittingLegs = () => `
  <path d="M ${BX - 50} ${SIT_HIP + 12} L ${BX - 74} ${FLOOR} M ${BX + 50} ${SIT_HIP + 12} L ${BX + 74} ${FLOOR} M ${BX} ${SIT_HIP + 14} V ${FLOOR}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="${BX}" cy="${FLOOR - 42}" rx="62" ry="11" fill="none" stroke="#7b8792" stroke-width="7"/>
  <path d="M ${BX - 70} ${SIT_HIP} V ${SIT_HIP + 10} Q ${BX} ${SIT_HIP + 32} ${BX + 70} ${SIT_HIP + 10} V ${SIT_HIP} Z" fill="${BENCH_DARK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="${BX}" cy="${SIT_HIP}" rx="70" ry="13" fill="${BENCH}" stroke="${INK}" stroke-width="4"/>
  <path d="M ${BX - 46} ${SIT_HIP - 14} H ${BX + 46} V ${SIT_HIP + 6} Q ${BX + 46} ${SIT_HIP + 26} ${BX + 26} ${SIT_HIP + 26} H ${BX - 26} Q ${BX - 46} ${SIT_HIP + 26} ${BX - 46} ${SIT_HIP + 6} Z" fill="${TROUSERS}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M ${BX - 42} ${SIT_HIP + 20} V ${FLOOR - 56} H ${BX - 8} V ${SIT_HIP + 20} M ${BX + 8} ${SIT_HIP + 20} V ${FLOOR - 56} H ${BX + 42} V ${SIT_HIP + 20}" fill="${TROUSERS}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M ${BX - 62} ${FLOOR - 40} Q ${BX - 62} ${FLOOR - 58} ${BX - 44} ${FLOOR - 58} H ${BX - 8} V ${FLOOR - 40} Z M ${BX + 62} ${FLOOR - 40} Q ${BX + 62} ${FLOOR - 58} ${BX + 44} ${FLOOR - 58} H ${BX + 8} V ${FLOOR - 40} Z" fill="#2a2320" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  // Spot: a sour lime, and a bottle of bleach.
  PIC_SPOT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${limeHalf(150, 150, 1.25)}
    ${bleach(345, 160, 1.0)}
  </svg>`,

  // Stay safe: safety glasses, and the book's laboratory bottle.
  PIC_SAFE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${goggles(150, 150, 1.05)}
    ${labBottle(360, 160, 0.86)}
    ${sign('corrosive', 360, 190, 62)}
  </svg>`,

  // Read the signs: three hazard signs.
  PIC_SIGNS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${sign('flammable', 96, 150, 136)}
    ${sign('toxic', 240, 150, 136)}
    ${sign('corrosive', 384, 150, 136)}
  </svg>`,

  // ── Spot ──────────────────────────────────────────────────────────────────
  // Acid: limes, and the book's three words for their taste (page 174).
  ACID: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('lime', limePic, 16, 16, 808, 400)}
    <text x="150" y="500" font-family="${FONT}" font-size="46" font-weight="bold" fill="${KEY}" text-anchor="middle">sour</text>
    <text x="420" y="500" font-family="${FONT}" font-size="46" font-weight="bold" fill="${KEY}" text-anchor="middle">sharp</text>
    <text x="690" y="500" font-family="${FONT}" font-size="46" font-weight="bold" fill="${KEY}" text-anchor="middle">tangy</text>
  </svg>`,

  // Alkali: four cleaning products; sodium hydroxide, a compound of three elements.
  ALKALI: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 440, 528, '#f2f8fb', '#cfe3ee')}
    ${soap(126, 150, 0.82)}
    ${bleach(346, 140, 0.8)}
    ${toothpaste(126, 340, 0.8)}
    ${powder(346, 340, 0.82)}
    <text x="236" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">cleaning products</text>
    ${panel(476, 16, 348, 528)}
    ${atomC(590, 250, 58, '#a98fd8')}
    ${atomC(690, 250, 42, '#e04a3a')}
    ${atomC(752, 220, 24, '#ffffff')}
    <text x="590" y="352" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}" text-anchor="middle">sodium</text>
    <text x="700" y="140" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}" text-anchor="middle">hydrogen</text>
    ${leader(724, 150, 750, 196, MUTED)}
    <text x="712" y="352" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}" text-anchor="middle">oxygen</text>
    ${leader(712, 324, 694, 290, MUTED)}
    <text x="650" y="450" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">sodium</text>
    <text x="650" y="490" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">hydroxide</text>
    <text x="650" y="72" font-family="${FONT}" font-size="40" font-weight="bold" fill="${MUTED}" text-anchor="middle">NaOH</text>
  </svg>`,

  // ── Stay safe ─────────────────────────────────────────────────────────────
  // Corrosive: a strong acid (hydrochloric acid, 35–38 %) and a strong alkali
  // (sodium hydroxide drain cleaner, its label in Czech). Both carry the sign.
  CORROSIVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('hcl', hclPic, 16, 16, 396, 452)}
    ${photo('naoh', naohPic, 428, 16, 396, 452, 'xMidYMin')}
    <text x="214" y="510" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">strong acid</text>
    <text x="214" y="544" font-family="${FONT}" font-size="25" font-weight="bold" fill="${MUTED}" text-anchor="middle">hydrochloric acid</text>
    <text x="626" y="510" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">strong alkali</text>
    <text x="626" y="544" font-family="${FONT}" font-size="25" font-weight="bold" fill="${MUTED}" text-anchor="middle">sodium hydroxide</text>
  </svg>`,

  // Vote: Mr Bowen adds lots of water to a strong acid. More or less dangerous?
  ANS_MORE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(BLUE)}
    <text x="470" y="140" font-family="${FONT}" font-size="92" font-weight="bold" fill="${BLUE}" text-anchor="middle">more</text>
    <text x="470" y="238" font-family="${FONT}" font-size="66" font-weight="bold" fill="${BLUE}" text-anchor="middle">dangerous</text>
  </svg>`,

  ANS_LESS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <text x="250" y="140" font-family="${FONT}" font-size="92" font-weight="bold" fill="${KEY}" text-anchor="middle">less</text>
    <text x="250" y="238" font-family="${FONT}" font-size="66" font-weight="bold" fill="${KEY}" text-anchor="middle">dangerous</text>
  </svg>`,

  // Harmful: the book's dilute bottles (page 174) carry the health hazard
  // sign; irritated skin beside them.
  HARMFUL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${labBottle(130, 236, 1.06, { fill: ACID_PALE, level: 0.6 })}
    ${sign('health', 130, 272, 74)}
    ${labBottle(340, 236, 1.06, { fill: '#e2ecf8', level: 0.6 })}
    ${sign('health', 340, 272, 74)}
    <text x="130" y="436" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">dilute acid</text>
    <text x="340" y="436" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">dilute alkali</text>
    ${panel(480, 16, 344, 528)}
    ${hand(652, 290, 1.5, { sore: true })}
    <text x="652" y="76" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">irritated skin:</text>
    <text x="652" y="112" font-family="${FONT}" font-size="30" font-weight="bold" fill="${MUTED}" text-anchor="middle">red and sore</text>
  </svg>`,

  // Four mistakes, one for each of the book's rules (page 175): he is sitting
  // down; his own glasses are not safety glasses (they lie on the bench); the
  // bottle top lies inside-down in a puddle of acid; he has finished with the
  // last bottle but left its top off.
  MISTAKES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${floor()}
    <clipPath id="m55-sit"><rect x="0" y="0" width="840" height="${SIT_HIP - 4}"/></clipPath>
    <g clip-path="url(#m55-sit)">${mrBowenSvg({ x: BX, y: SIT_Y, scale: BOWEN_S, mood: 'happy', ...handsAt(SIT_Y) })}</g>
    ${sittingLegs()}
    ${beaker(BX + 3, BENCH_TOP - 45, 0.5, { level: 0.45, fill: ACID_PALE })}
    ${benchSlab()}
    ${goggles(96, BENCH_TOP - 18, 0.56)}
    ${labBottle(480, BENCH_TOP - 90, 0.7, { cap: false, fill: ACID_PALE })}
    ${sign('corrosive', 480, BENCH_TOP - 66, 44)}
    ${cap(582, BENCH_TOP, 0.75, { up: false })}
    ${labBottle(690, BENCH_TOP - 90, 0.7, { cap: false })}
    ${sign('health', 690, BENCH_TOP - 66, 44)}
    ${cap(774, BENCH_TOP, 0.6, { up: true })}
  </svg>`,

  // The same bench, done right: he stands, wears safety glasses, the top is
  // upside down on the bench, and the bottle he has finished with is closed.
  SAFE_BENCH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${floor()}
    ${mrBowenSvg({ x: BX, y: STAND_Y, scale: BOWEN_S, mood: 'happy', ...handsAt(STAND_Y) })}
    ${goggles(BX, STAND_Y + 33 * BOWEN_S, 0.6)}
    ${beaker(BX + 3, BENCH_TOP - 45, 0.5, { level: 0.45, fill: ACID_PALE })}
    ${benchSlab()}
    ${labBottle(480, BENCH_TOP - 90, 0.7, { cap: false, fill: ACID_PALE })}
    ${sign('corrosive', 480, BENCH_TOP - 66, 44)}
    ${cap(582, BENCH_TOP, 0.75, { up: true })}
    ${labBottle(690, BENCH_TOP - 90, 0.7)}
    ${sign('health', 690, BENCH_TOP - 66, 44)}
    ${badge(176, 480)}
    <text x="176" y="491" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" text-anchor="middle">1</text>
    ${badge(150, 150)}
    <text x="150" y="161" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" text-anchor="middle">2</text>
    ${badge(582, 300)}
    <text x="582" y="311" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" text-anchor="middle">3</text>
    ${badge(690, 160)}
    <text x="690" y="171" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" text-anchor="middle">4</text>
  </svg>`,

  // ── Read the signs ────────────────────────────────────────────────────────
  // Draw this: the four signs that are key words, with their names.
  DRAW_SIGNS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 400, 256)}${panel(424, 16, 400, 256)}${panel(16, 288, 400, 256)}${panel(424, 288, 400, 256)}
    ${sign('flammable', 100, 144, 140)}
    ${sign('oxidising', 508, 144, 140)}
    ${sign('corrosive', 100, 416, 140)}
    ${sign('toxic', 508, 416, 140)}
    <text x="186" y="118" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}">flammable</text>
    <text x="186" y="160" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">catches fire</text>
    <text x="186" y="192" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">easily</text>
    <text x="594" y="118" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}">oxidising</text>
    <text x="594" y="160" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">gives off lots</text>
    <text x="594" y="192" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">of heat</text>
    <text x="186" y="390" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}">corrosive</text>
    <text x="186" y="432" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">destroys skin:</text>
    <text x="186" y="464" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">burns</text>
    <text x="594" y="390" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}">toxic</text>
    <text x="594" y="432" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">can poison</text>
    <text x="594" y="464" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}">you</text>
  </svg>`,

  // ── Put it together ───────────────────────────────────────────────────────
  // Mr Bowen's stomach: stomach acid (hydrochloric acid) and antacid tablets.
  STOMACH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('antacid', antacidPic, 16, 16, 440, 330)}
    <text x="236" y="400" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">antacid tablets</text>
    <text x="236" y="440" font-family="${FONT}" font-size="30" font-weight="bold" fill="${MUTED}" text-anchor="middle">an alkali</text>
    ${panel(476, 16, 348, 528, '#fdf3f4', '#f0c9ce')}
    ${stomach(642, 250, 1.12)}
    <text x="650" y="458" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">stomach acid</text>
    <text x="650" y="496" font-family="${FONT}" font-size="26" font-weight="bold" fill="${MUTED}" text-anchor="middle">hydrochloric acid</text>
    <circle cx="520" cy="62" r="9" fill="${ACID}" stroke="${INK}" stroke-width="2"/>
    <text x="538" y="72" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}">acid</text>
  </svg>`,
}
