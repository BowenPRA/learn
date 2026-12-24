// content/y7-science/U06_3/diagrams.js
// Diagrams for Science 6.3 — Structure of the Earth. The things are drawn in art.js;
// the maps are real (world.js).
//
//   The goals         PIC_IN · PIC_CLUES · PIC_MOVE      no words
//   Go inside         CRUST_MANTLE   the two rock layers, with a piece of each (photos)
//                     CORE           the two metal layers, with an iron meteorite (photo)
//                     EARTH_CUT      draw this: the four layers (page 212)
//                     PIE            what the crust is made of (page 212)
//   Find the clues    WEGENER        his photo and the idea
//                     EVIDENCE       the three clues, the fossil a photo
//                     ANS_YES · ANS_NO    the vote
//   Watch it move     PLATES_CUT     two plates side by side, from the side
//                     PLATE_MAP      the plate edges in red (page 214)
//                     THINGVELLIR    a crack between two plates (photo)
//
// Split diagrams are 840×560, vote cards 720×320, goal pictures 480×300. Label
// <text> is written out literally so `npm run audit:svg` can measure it.
import {
  INK, KEY, BLUE, RED, FONT, SEA, LANDC, CRUST, MANTLE, MUTED, BLOCK, plate, arrow, leader, cutEarth, magnifier,
} from './art.js'
import { RINGS, flat, lonLat, ortho, placed, relative, STILL } from './geo.js'
import { PLATES } from './world.js'
import rockPic from './images/ganh-da-dia.jpg'
import mantlePic from './images/mantle-rock.jpg'
import ironPic from './images/iron-meteorite.jpg'
import wegenerPic from './images/wegener.jpg'
import fossilPic from './images/mesosaurus.jpg'
import crackPic from './images/thingvellir.jpg'

// The voting hands from 3.1 and 4.1–6.2.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s63-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s63-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`

// South America and Africa, apart (time 0) or pushed together (140 million years ago).
const pair = (cx, cy, r, time) => {
  const m = ortho(cx, cy, r, -14, -9), q = relative('SAM', 'AFR', time)
  return `<path d="${RINGS.AFR.map((v) => m.ring(placed(v, STILL))).join('')}" fill="${BLOCK.AFR}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="${RINGS.SAM.map((v) => m.ring(placed(v, q))).join('')}" fill="${BLOCK.SAM}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
}

// The book's plate map: Greenwich in the middle, plate edges in red.
const MAP = flat(16, 60, 808, 420)
const mapLand = () => Object.values(RINGS).flat().map((ring) => {
  const pts = ring.map(lonLat)
  // Russia's far east crosses the date line: leave its few points beyond it on the edge.
  const wide = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])) > 300 && Math.min(...pts.map((p) => p[1])) > -60
  return `<path d="M ${pts.map(([lo, la]) => MAP.put(wide && lo < -100 ? 179.9 : Math.min(179.9, lo), Math.max(-84, Math.min(84, la))).map((v) => v.toFixed(1)).join(' ')).join(' L ')} Z" fill="${LANDC}" stroke="${LANDC}" stroke-width="2" stroke-linejoin="round"/>`
}).join('')
const mapEdges = () => PLATES.map((l) => {
  let d = ''
  for (let i = 0; i < l.length; i += 2) { const [x, y] = MAP.put(Math.max(-179.9, Math.min(179.9, l[i] / 10)), l[i + 1] / 10); d += `${i ? ' L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}` }
  return `<path d="${d}" fill="none" stroke="${RED}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`
}).join('')

// A slice of the pie from a% to b%, clockwise from the top.
const slice = (cx, cy, r, a, b, fill) => { const p = (v) => { const g = (v / 100) * 2 * Math.PI; return `${(cx + r * Math.sin(g)).toFixed(1)} ${(cy - r * Math.cos(g)).toFixed(1)}` }; return `<path d="M ${cx} ${cy} L ${p(a)} A ${r} ${r} 0 ${b - a > 50 ? 1 : 0} 1 ${p(b)} Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` }

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  PIC_IN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${cutEarth(240, 150, 132)}
  </svg>`,
  PIC_CLUES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${photo('goal', fossilPic, 16, 34, 448, 232, 'xMinYMid')}
    ${magnifier(218, 140, 1.5)}
  </svg>`,
  PIC_MOVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    <clipPath id="s63-move"><rect x="14" y="14" width="452" height="272" rx="14"/></clipPath>
    <g clip-path="url(#s63-move)"><rect x="14" y="14" width="452" height="272" fill="${SEA}"/>${pair(238, 134, 218, 70)}</g>
    ${arrow(160, 250, 44, 250, INK, 10, 34)}${arrow(330, 250, 440, 250, INK, 10, 34)}
  </svg>`,

  // ── Go inside ─────────────────────────────────────────────────────────────
  CRUST_MANTLE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${cutEarth(222, 280, 200, { lit: ['crust', 'mantle'] })}
    ${leader(424, 92, 318, 108)}
    ${leader(424, 400, 340, 236)}
    ${photo('rock', rockPic, 436, 16, 388, 204)}
    ${photo('mantle', mantlePic, 436, 290, 388, 204)}
    <text x="630" y="258" font-family="${FONT}" font-size="30" font-weight="bold" fill="${CRUST}" text-anchor="middle">crust: Gành Đá Đĩa</text>
    <text x="630" y="532" font-family="${FONT}" font-size="30" font-weight="bold" fill="#b8401f" text-anchor="middle">mantle: the green rock</text>
  </svg>`,
  CORE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${cutEarth(222, 280, 200, { lit: ['outer', 'inner'] })}
    ${leader(434, 104, 280, 208)}
    ${leader(434, 196, 246, 258)}
    <text x="444" y="112" font-family="${FONT}" font-size="34" font-weight="bold" fill="#b8650a" text-anchor="start">outer core: molten</text>
    <text x="444" y="206" font-family="${FONT}" font-size="34" font-weight="bold" fill="#8a6700" text-anchor="start">inner core: solid</text>
    ${photo('iron', ironPic, 450, 268, 374, 226)}
    <text x="630" y="530" font-family="${FONT}" font-size="26" font-weight="bold" fill="${KEY}" text-anchor="middle">iron and nickel from space</text>
  </svg>`,
  EARTH_CUT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${cutEarth(270, 286, 240)}
    ${leader(540, 82, 390, 80)}
    ${leader(540, 196, 424, 186)}
    ${leader(540, 312, 352, 236)}
    ${leader(540, 428, 292, 268)}
    <text x="552" y="86" font-family="${FONT}" font-size="36" font-weight="bold" fill="${CRUST}" text-anchor="start">crust</text>
    <text x="552" y="120" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">solid rock</text>
    <text x="552" y="200" font-family="${FONT}" font-size="36" font-weight="bold" fill="#b8401f" text-anchor="start">mantle</text>
    <text x="552" y="234" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">hot rock that flows</text>
    <text x="552" y="316" font-family="${FONT}" font-size="36" font-weight="bold" fill="#b8650a" text-anchor="start">outer core</text>
    <text x="552" y="350" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">molten metal</text>
    <text x="552" y="432" font-family="${FONT}" font-size="36" font-weight="bold" fill="#8a6700" text-anchor="start">inner core</text>
    <text x="552" y="466" font-family="${FONT}" font-size="26" font-weight="bold" fill="${INK}" text-anchor="start">solid metal</text>
    <text x="700" y="538" font-family="${FONT}" font-size="26" font-weight="bold" fill="${MUTED}" text-anchor="middle">not to scale</text>
  </svg>`,
  PIE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${slice(420, 286, 214, 0, 46, '#e4572e')}
    ${slice(420, 286, 214, 46, 74, '#3f73b8')}
    ${slice(420, 286, 214, 74, 82, '#7fb069')}
    ${slice(420, 286, 214, 82, 88, '#b5651d')}
    ${slice(420, 286, 214, 88, 92, '#5fc3e4')}
    ${slice(420, 286, 214, 92, 100, '#f2d64b')}
    <text x="530" y="300" font-family="${FONT}" font-size="38" font-weight="bold" fill="#ffffff" text-anchor="middle">oxygen</text>
    <text x="346" y="412" font-family="${FONT}" font-size="36" font-weight="bold" fill="#ffffff" text-anchor="middle">silicon</text>
    <text x="196" y="270" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="end">aluminium</text>
    <text x="214" y="172" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="end">iron</text>
    <text x="262" y="108" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="end">calcium</text>
    <text x="350" y="50" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="end">others</text>
  </svg>`,

  // ── Find the clues ────────────────────────────────────────────────────────
  WEGENER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('wegener', wegenerPic, 16, 16, 372, 470, 'xMidYMin')}
    <text x="202" y="532" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">Alfred Wegener, 1912</text>
    <clipPath id="s63-w1"><rect x="410" y="16" width="414" height="226" rx="12"/></clipPath>
    <g clip-path="url(#s63-w1)"><rect x="410" y="16" width="414" height="226" fill="${SEA}"/>${pair(622, 118, 186, 140)}</g>
    <clipPath id="s63-w2"><rect x="410" y="306" width="414" height="226" rx="12"/></clipPath>
    <g clip-path="url(#s63-w2)"><rect x="410" y="306" width="414" height="226" fill="${SEA}"/>${pair(622, 408, 186, 0)}</g>
    ${arrow(617, 250, 617, 300, INK, 9, 28)}
  </svg>`,
  EVIDENCE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="s63-e1"><rect x="16" y="16" width="396" height="236" rx="12"/></clipPath>
    <g clip-path="url(#s63-e1)"><rect x="16" y="16" width="396" height="236" fill="${SEA}"/>${pair(222, 124, 196, 140)}</g>
    <text x="214" y="292" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">1  the shapes fit</text>
    <clipPath id="s63-e2"><rect x="428" y="16" width="396" height="236" rx="12"/></clipPath>
    <g clip-path="url(#s63-e2)"><rect x="428" y="16" width="396" height="236" fill="${SEA}"/>
      <path d="M 428 16 H 606 Q 586 60 612 96 Q 640 140 600 188 Q 584 220 600 252 H 428 Z" fill="${BLOCK.SAM}" stroke="${INK}" stroke-width="3"/>
      <path d="M 824 16 H 646 Q 626 60 652 96 Q 680 140 640 188 Q 624 220 640 252 H 824 Z" fill="${BLOCK.AFR}" stroke="${INK}" stroke-width="3"/>
      <path d="M 428 60 L 596 40 Q 592 66 604 84 L 428 112 Z" fill="#8d5fb3"/><path d="M 824 34 L 638 58 Q 642 78 652 98 L 824 84 Z" fill="#8d5fb3"/>
      <path d="M 428 176 L 618 142 Q 612 172 599 190 L 428 222 Z" fill="#2f7f8f"/><path d="M 824 130 L 660 150 Q 652 176 638 192 L 824 176 Z" fill="#2f7f8f"/></g>
    <text x="626" y="292" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">2  the rocks match</text>
    ${photo('fossil', fossilPic, 140, 314, 560, 186)}
    <text x="420" y="540" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">3  the fossils match: Mesosaurus</text>
  </svg>`,
  ANS_YES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(BLUE)}
    <text x="440" y="190" font-family="${FONT}" font-size="96" font-weight="bold" fill="${BLUE}" text-anchor="middle">yes</text>
  </svg>`,
  ANS_NO: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <text x="280" y="190" font-family="${FONT}" font-size="96" font-weight="bold" fill="${KEY}" text-anchor="middle">no</text>
  </svg>`,

  // ── Watch the land move ───────────────────────────────────────────────────
  PLATES_CUT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="s63-cut"><rect x="16" y="16" width="808" height="528" rx="14"/></clipPath>
    <g clip-path="url(#s63-cut)">
      <rect x="16" y="16" width="808" height="150" fill="#e4f2fa"/>
      <rect x="16" y="164" width="430" height="60" fill="${SEA}"/>
      <rect x="16" y="222" width="808" height="330" fill="#f0a287"/>
      ${[[90, 360], [190, 420], [300, 372], [420, 440], [540, 386], [650, 436], [760, 372], [120, 480], [360, 494], [600, 500], [740, 488]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${MANTLE}"/>`).join('')}
      <path d="M 16 222 H 392 L 412 262 L 386 308 H 16 Z" fill="#8a6a4e" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 824 118 Q 770 60 716 104 Q 672 40 616 112 Q 570 92 540 136 Q 490 150 452 164 L 424 222 L 432 262 L 416 330 H 824 Z" fill="#b98a5a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 824 118 Q 770 60 716 104 Q 672 40 616 112 Q 570 92 540 136 Q 490 150 452 164 L 462 178 Q 540 156 600 140 Q 700 116 824 140 Z" fill="${LANDC}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <text x="206" y="204" font-family="${FONT}" font-size="30" font-weight="bold" fill="${BLUE}" text-anchor="middle">ocean</text>
    <text x="206" y="276" font-family="${FONT}" font-size="32" font-weight="bold" fill="#ffffff" text-anchor="middle">oceanic plate</text>
    <text x="630" y="250" font-family="${FONT}" font-size="32" font-weight="bold" fill="#ffffff" text-anchor="middle">continental plate</text>
    <text x="420" y="412" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" stroke="#f0a287" stroke-width="10" paint-order="stroke" text-anchor="middle">hot rock of the mantle</text>
    ${arrow(300, 468, 150, 468, INK, 10, 32)}${arrow(540, 468, 690, 468, INK, 10, 32)}
  </svg>`,
  PLATE_MAP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="s63-map"><rect x="16" y="60" width="808" height="420" rx="10"/></clipPath>
    <g clip-path="url(#s63-map)"><rect x="16" y="60" width="808" height="420" fill="${SEA}"/>${mapLand()}${mapEdges()}</g>
    <rect x="16" y="60" width="808" height="420" rx="10" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M 196 520 H 262" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
    <text x="280" y="531" font-family="${FONT}" font-size="32" font-weight="bold" fill="${RED}" text-anchor="start">the edge of a tectonic plate</text>
  </svg>`,
  THINGVELLIR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('crack', crackPic, 16, 16, 808, 442, 'xMidYMax')}
    ${arrow(256, 218, 92, 172, '#ffffff', 13, 40)}${arrow(560, 372, 724, 418, '#ffffff', 13, 40)}
    <text x="420" y="500" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">Thingvellir, Iceland: a crack</text>
    <text x="420" y="538" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">where two plates move apart</text>
  </svg>`,
}
