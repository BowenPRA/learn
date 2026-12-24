// content/y7-science/U06_4/diagrams.js
// Diagrams for Science 6.4 — Changes in the Earth. The still pictures are moments of the
// moving ones (cuts.js, volc.js); the maps are real (pacific.js, 6.3's world.js).
//
//   The goals     PIC_PUSH · PIC_BURST · PIC_SHAKE       no words
//   Push          EDGE_MAP       the plate edges near us (page 217)
//                 HANDS_TOGETHER · HANDS_APART · HANDS_PAST    act it out, no words
//                 SUBDUCTION     the ocean plate goes under (page 217)
//                 EVEREST        photo
//                 FOLD_PHOTO     folded rock (photo)
//                 FOLD_DRAW      draw this: a fold mountain (page 218)
//                 INDIA          India and Asia, 70 million years ago and today
//   Burst         PARTS          draw this: the parts of a volcano (page 219)
//                 LAVA           a lava lake (photo) and what is under it
//                 KINDS          active, dormant, extinct: three photos
//                 SAME           the starter again: Everest and Krakatau (photos)
//   Shake         ROAD           a road broken by an earthquake (photo)
//                 VIETNAM        Kon Plông, Hội An and the nearest plate edge
//
// Split diagrams are 840×560, goal and hand pictures 480×300. Label <text> is written out
// literally so `npm run audit:svg` can measure it.
import {
  INK, KEY, BLUE, RED, FONT, SEA, MUTED, BLOCK, PURPLE, plate, arrow, leader, hands, shot,
} from './art.js'
import { together, past, folds, foldTop } from './cuts.js'
import { volcano, layerSpot, sideAt } from './volc.js'
import { mapOf } from './pacific.js'
import { RINGS, ortho, placed, relative, STILL } from '../U06_3/geo.js'
import everestPic from './images/everest.jpg'
import foldsPic from './images/folds.jpg'
import krakatauPic from './images/krakatau.jpg'
import kiliPic from './images/kilimanjaro.jpg'
import bienHoPic from './images/bien-ho.jpg'
import lavaPic from './images/lava.jpg'
import roadPic from './images/road.jpg'

const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s64-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s64-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`
const star = (x, y, s = 1) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" d="M 0 -24 L 6 -8 L 23 -7 L 10 4 L 14 20 L 0 11 L -14 20 L -10 4 L -23 -7 L -6 -8 Z" fill="#ffd400" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
const mapBox = (m, id, x, y, w, h) => `<clipPath id="s64-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath>
    <g clip-path="url(#s64-${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cfe8f5"/><path d="${m.softLand()}" fill="#cfdcb4" stroke="#cfdcb4" stroke-width="2.5" stroke-linejoin="round"/><path d="${m.edges()}" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="none" stroke="${INK}" stroke-width="3"/>`

const NEAR = mapOf({ x: 16, y: 16, w: 808, h: 470, west: 78, east: 160, north: 38, south: -9.7 })
const HOME = mapOf({ x: 16, y: 16, w: 808, h: 470, west: 96, east: 131, north: 25, south: 4.64 })
const [hoiX, hoiY] = NEAR.put(108.33, 15.88)
const [hx, hy] = HOME.put(108.33, 15.88)
const [kx, ky] = HOME.put(108.23, 14.78)
const [ex, ey] = HOME.put(119.3, 16.6)

// India (red) moving into Asia, as seen from above it. Asia stands still.
const india = (time) => {
  const m = ortho(420, 241, 300, 84, 8)
  return Object.keys(RINGS).filter((b) => ['SIB', 'NCH', 'SCH', 'INC', 'IRN', 'EUR', 'ARA', 'AFR', 'IND'].includes(b)).map((b) => {
    const q = b === 'IND' ? relative('IND', 'SIB', time) : STILL
    return `<path d="${RINGS[b].map((v) => m.ring(placed(v, q))).join('')}" fill="${b === 'IND' ? BLOCK.IND : '#cfdcb4'}" stroke="${b === 'IND' ? INK : '#cfdcb4'}" stroke-width="${b === 'IND' ? 3 : 2}" stroke-linejoin="round"/>`
  }).join('')
}
const FOLD = 1
const [fx, fy] = foldTop(FOLD, 1.5 / 3.5)

// Where a point of a moving picture lands in its box: the views shot() is given, and the sum it does.
const LAVA_VIEW = [[16, 330, 808, 214], [205, 230, 680, 180]]
const PARTS_VIEW = [[16, 16, 808, 528], [236, 0, 618, 404]]
const on = ([[x, y, w, h], [vx, vy, vw, vh]], [px, py], flip = false) => {
  const s = Math.max(w / vw, h / vh), X = flip ? 1090 - px : px
  return [Math.round(x + w / 2 + (X - vx - vw / 2) * s), Math.round(y + h / 2 + (py - vy - vh / 2) * s)]
}
const side = sideAt(3)

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  PIC_PUSH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${shot(folds(1, { sea: 0, snow: 0 }), 'g1', [14, 14, 452, 272], [406, 24, 641, 386])}
  </svg>`,
  PIC_BURST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${shot(volcano({ n: 3, t: 3 }), 'g2', [14, 14, 452, 272], [230, 20, 640, 390])}
  </svg>`,
  PIC_SHAKE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${shot(past({ u: 46, s: 46, arrows: false, w: 1010, home: 200 }), 'g3', [14, 14, 452, 272], [330, 16, 520, 312])}
  </svg>`,

  // ── Push ──────────────────────────────────────────────────────────────────
  EDGE_MAP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${mapBox(NEAR, 'near', 16, 16, 808, 470)}
    ${star(hoiX, hoiY)}
    <text x="${(hoiX - 28).toFixed(0)}" y="${(hoiY + 12).toFixed(0)}" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">Hội An</text>
    <path d="M 190 524 H 262" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
    <text x="282" y="535" font-family="${FONT}" font-size="34" font-weight="bold" fill="${RED}" text-anchor="start">a plate boundary</text>
  </svg>`,
  HANDS_TOGETHER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${hands('together', 240, 148, 1.14)}
  </svg>`,
  HANDS_APART: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${hands('apart', 240, 148, 1.14)}
  </svg>`,
  HANDS_PAST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${hands('past', 240, 142, 1.08)}
  </svg>`,
  SUBDUCTION: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${shot(together(1, 3), 'sub', [16, 16, 808, 528], [560, 0, 628, 410])}
    <text x="36" y="340" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" stroke="#4b3524" stroke-width="7" paint-order="stroke" text-anchor="start">ocean plate</text>
    <text x="800" y="262" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" stroke="#4b3524" stroke-width="7" paint-order="stroke" text-anchor="end">land plate</text>
    <text x="36" y="500" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" stroke="#f0a287" stroke-width="9" paint-order="stroke" text-anchor="start">down into the mantle</text>
  </svg>`,
  EVEREST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('everest', everestPic, 16, 16, 808, 478)}
    <text x="420" y="538" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">Everest, 8849 metres high</text>
  </svg>`,
  FOLD_PHOTO: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('folds', foldsPic, 16, 16, 808, 474)}
    <text x="420" y="536" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">real folded rock in England</text>
  </svg>`,
  FOLD_DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="420" y="56" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}" text-anchor="middle">rock layers pushed into folds</text>
    ${shot(folds(FOLD, { sea: 0, snow: 0 }), 'draw', [16, 82, 808, 376], [286, 0, 880, 410])}
    ${leader(420, 68, 16 + ((fx - 286) * 808) / 880, 82 + ((fy + 32) * 376) / 410)}
    <text x="136" y="508" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">push</text>
    <text x="704" y="508" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}" text-anchor="middle">push</text>
    ${arrow(200, 496, 330, 496, INK, 11, 34)}${arrow(640, 496, 510, 496, INK, 11, 34)}
  </svg>`,
  INDIA: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="s64-i1"><rect x="16" y="16" width="396" height="450" rx="12"/></clipPath><clipPath id="s64-i2"><rect x="428" y="16" width="396" height="450" rx="12"/></clipPath>
    <g clip-path="url(#s64-i1)"><rect x="16" y="16" width="396" height="450" fill="${SEA}"/><g transform="translate(-206 0)">${india(70)}</g></g>
    <g clip-path="url(#s64-i2)"><rect x="428" y="16" width="396" height="450" fill="${SEA}"/><g transform="translate(206 0)">${india(0)}</g></g>
    ${arrow(78, 290, 78, 186, INK, 11, 34)}
    <text x="214" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">70 million years ago</text>
    <text x="626" y="510" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">today</text>
  </svg>`,

  // ── Burst ─────────────────────────────────────────────────────────────────
  PARTS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${shot(volcano({ n: 2, t: 4.35, side: 1, dust: false }), 'parts', ...PARTS_VIEW)}
    ${leader(206, 74, 356, 88)}${leader(606, 176, ...on(PARTS_VIEW, [549, 197]))}${leader(196, 214, ...on(PARTS_VIEW, layerSpot(3, 0.12)))}${leader(214, 318, ...on(PARTS_VIEW, layerSpot(2, 0.2)))}${leader(646, 272, ...on(PARTS_VIEW, [(545 + side[0]) / 2, (286 + side[1]) / 2]))}${leader(646, 462, ...on(PARTS_VIEW, [548, 348]))}${leader(206, 508, ...on(PARTS_VIEW, [470, 392]))}
    <text x="196" y="85" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">ash cloud</text>
    <text x="616" y="186" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">crater</text>
    <text x="186" y="224" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">lava flow</text>
    <text x="204" y="300" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">layers of</text>
    <text x="204" y="332" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">ash and lava</text>
    <text x="654" y="266" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">secondary</text>
    <text x="654" y="298" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">vent</text>
    <text x="656" y="472" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">main vent</text>
    <text x="196" y="518" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="end">magma</text>
  </svg>`,
  LAVA: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('lava', lavaPic, 16, 16, 808, 300)}
    ${shot(volcano({ n: 1, t: 4.4, dust: false }), 'under', ...LAVA_VIEW)}
    <text x="36" y="300" font-family="${FONT}" font-size="30" font-weight="bold" fill="#ffffff" stroke="${INK}" stroke-width="7" paint-order="stroke" text-anchor="start">Iceland, 2023</text>
    ${leader(640, 372, ...on(LAVA_VIEW, layerSpot(2, 0.24), true))}
    <text x="650" y="383" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">lava</text>
    <text x="196" y="521" font-family="${FONT}" font-size="34" font-weight="bold" fill="#ffffff" stroke="${INK}" stroke-width="8" paint-order="stroke" text-anchor="end">magma</text>
    ${leader(204, 510, 300, 516, '#ffffff')}
  </svg>`,
  KINDS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('k1', krakatauPic, 16, 16, 500, 168, 'xMidYMin')}
    ${photo('k2', kiliPic, 16, 196, 500, 168, 'xMaxYMid')}
    ${photo('k3', bienHoPic, 16, 376, 500, 168)}
    <text x="536" y="92" font-family="${FONT}" font-size="42" font-weight="bold" fill="${RED}" text-anchor="start">active</text>
    <text x="536" y="130" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}" text-anchor="start">Krakatau, Indonesia</text>
    <text x="536" y="272" font-family="${FONT}" font-size="42" font-weight="bold" fill="${KEY}" text-anchor="start">dormant</text>
    <text x="536" y="310" font-family="${FONT}" font-size="25" font-weight="bold" fill="${INK}" text-anchor="start">Kilimanjaro, Africa</text>
    <text x="536" y="444" font-family="${FONT}" font-size="42" font-weight="bold" fill="${BLUE}" text-anchor="start">extinct</text>
    <text x="536" y="486" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">Biển Hồ, Pleiku:</text>
    <text x="536" y="522" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">a lake in its crater</text>
  </svg>`,
  SAME: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('s1', everestPic, 16, 16, 396, 470)}
    ${photo('s2', krakatauPic, 428, 16, 396, 470)}
    <text x="214" y="534" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">fold mountain</text>
    <text x="626" y="534" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">volcano</text>
  </svg>`,

  // ── Shake ─────────────────────────────────────────────────────────────────
  ROAD: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('road', roadPic, 16, 16, 808, 470)}
    ${arrow(424, 226, 560, 226, '#ffffff', 14, 42)}${arrow(500, 446, 364, 446, '#ffffff', 14, 42)}
    <text x="420" y="534" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">California, 2019: magnitude 7.1</text>
  </svg>`,
  VIETNAM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${mapBox(HOME, 'home', 16, 16, 808, 470)}
    ${[18, 36, 56].map((r) => `<circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="${r}" fill="none" stroke="${PURPLE}" stroke-width="5" opacity="${(1.1 - r / 72).toFixed(2)}"/>`).join('')}<circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="9" fill="${PURPLE}"/>
    ${star(hx, hy, 0.62)}
    <text x="${(hx - 20).toFixed(0)}" y="${(hy - 30).toFixed(0)}" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">Hội An</text>
    <text x="${(kx + 54).toFixed(0)}" y="${(ky + 68).toFixed(0)}" font-family="${FONT}" font-size="30" font-weight="bold" fill="${PURPLE}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="start">Kon Plông</text>
    <path d="M ${(hx + 30).toFixed(0)} ${hy.toFixed(0)} L ${(ex - 12).toFixed(0)} ${ey.toFixed(0)}" stroke="${MUTED}" stroke-width="4" stroke-dasharray="12 9"/>
    <text x="${((hx + ex) / 2 + 34).toFixed(0)}" y="${((hy + ey) / 2 + 38).toFixed(0)}" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" stroke="#ffffff" stroke-width="7" paint-order="stroke" text-anchor="middle">about 1200 km</text>
    <path d="M 230 524 H 296" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
    <text x="314" y="535" font-family="${FONT}" font-size="32" font-weight="bold" fill="${RED}" text-anchor="start">plate boundary</text>
  </svg>`,
}
