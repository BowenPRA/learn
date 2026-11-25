// content/y7-science/U05_3/diagrams.js
// Inline SVG for 5.3 Metal mixtures. House style: a white plate first, dark
// ink, pale flat fills, names and labels in the book's orange. Diagrams stay
// in English.
//
//   The goals
//     PIC_MIX, PIC_EXPLAIN, PIC_USE   three pictures, no words
//   Mix
//     ALLOY         copper atoms + tin atoms, melted together: bronze
//     ANS_SOFTER / ANS_HARDER   vote: soft copper + soft tin, softer or harder?
//     BRONZE        a Đông Sơn bronze drum (photo)
//   Explain
//     DISRUPT       a regular row of atoms; the same rows with one big atom
//     DRAW          draw this: a pure metal's layers slide, an alloy's stick
//     BUBBLES       the bubble raft of page 163: a dish, a straw, the rows
//     STEEL         the Dragon Bridge, Đà Nẵng (photo, from 5.1)
//   Use
//     CARAT         24K and 18K gold as 24 squares
//     AT_WORK       a plane, a hip joint, glasses
//     BRASS         a trumpet and a key
//     DURAL         put it together: aluminium atoms with magnesium and copper
//
// Split diagrams are drawn at 840×560, showcase panels at 1120×440, vote cards
// at 720×320 and goal pictures at 480×300. Label <text> is written out
// literally so `npm run audit:svg` can measure it; the helpers in art.js draw
// shapes only.

import {
  INK, KEY, MUTED, TEAL, BLUE, RED, FONT, plate, leader, arrow, flame, hammer, key, glasses, ring, plane,
  dish, rows, drawAtoms, CU, SN, AU, AL, MG, COPPER,
} from './art.js'
import drumPic from './images/drum.jpg'
import planePic from './images/plane.jpg'
import hipPic from './images/hip-xray.jpg'
import trumpetPic from './images/trumpet.jpg'
import dragonBridge from '../U05_1/images/dragon-bridge.jpg'

// The voting hands from 3.1 and 4.1–5.2.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`

// A photograph cropped to its cell, with rounded corners.
const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="m53-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#m53-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`

// A pale panel behind a drawing.
const panel = (x, y, w, h, fill = '#f7fafc', stroke = '#cbd5e1') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

// One soap bubble.
const bubble = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4fbff" stroke="#5b9bd5" stroke-width="2.5"/><path d="M ${x - r * 0.5} ${y - r * 0.1} A ${r * 0.5} ${r * 0.5} 0 0 1 ${x - r * 0.1} ${y - r * 0.5}" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>`

// A round patch of close-packed bubbles inside a circle of radius R, centred
// at (cx, cy), with one big bubble that pushes its neighbours aside.
const raft = (cx, cy, R, r, bigAt, bigR) => {
  const d = r * 2 + 1
  const pts = []
  for (let i = -12; i <= 12; i++) {
    for (let j = -12; j <= 12; j++) {
      const x = cx + j * d + (Math.abs(i) % 2) * (d / 2)
      const y = cy + i * d * 0.866
      if (Math.hypot(x - cx, y - cy) < R - r) pts.push({ x, y, r })
    }
  }
  const [bx, by] = bigAt
  const out = []
  for (const p of pts) {
    const dist = Math.hypot(p.x - bx, p.y - by)
    if (dist < bigR - r * 0.4) continue // swallowed by the big bubble
    if (dist < bigR + r + 1) {
      const k = (bigR + r + 1 - dist) / dist
      p.x += (p.x - bx) * k
      p.y += (p.y - by) * k
    }
    if (Math.hypot(p.x - cx, p.y - cy) < R - r) out.push(p)
  }
  return out.map((p) => bubble(Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10, p.r)).join('') + bubble(bx, by, bigR)
}

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  // Mix: copper atoms and tin atoms, then the two mixed in rows.
  PIC_MIX: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${drawAtoms(rows(56, 78, 2, 2, 18, CU))}
    ${drawAtoms(rows(48, 182, 2, 2, 24, SN))}
    ${arrow(170, 150, 236, 150, MUTED, 6, 22)}
    ${drawAtoms(rows(268, 92, 4, 4, 18, CU, [[1, 1, 24, SN], [2, 3, 24, SN]]))}
  </svg>`,

  // Explain: a hammer at the side of the rows; the top layers slide.
  PIC_EXPLAIN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${hammer(96, 124, 0.72, 90)}
    ${drawAtoms(rows(214, 106, 2, 5, 20, CU))}
    ${drawAtoms(rows(194, 180, 2, 5, 20, CU))}
    ${arrow(240, 56, 380, 56, MUTED, 6, 22)}
  </svg>`,

  // Use: a gold ring and a plane.
  PIC_USE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${ring(112, 150, 1.1)}
    ${plane(330, 150, 0.82)}
  </svg>`,

  // ── Mix ───────────────────────────────────────────────────────────────────
  // An alloy: copper atoms and tin atoms, melted together, make bronze.
  ALLOY: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(20, 20, 330, 210, '#fdf1e7', '#e2b48e')}
    ${panel(490, 20, 330, 210, '#eef2f6', '#b9c6d2')}
    <text x="185" y="62" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">copper</text>
    <text x="655" y="62" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">tin</text>
    ${drawAtoms(rows(96, 106, 3, 5, 18, CU))}
    ${drawAtoms(rows(566, 112, 2, 4, 24, SN))}
    <text x="420" y="146" font-family="${FONT}" font-size="64" font-weight="bold" fill="${MUTED}" text-anchor="middle">+</text>
    ${arrow(240, 238, 330, 300, MUTED, 6, 22)}
    ${arrow(600, 238, 510, 300, MUTED, 6, 22)}
    ${flame(420, 318, 60)}
    ${panel(150, 328, 540, 220, '#f6efe0', '#c9a77c')}
    <text x="420" y="372" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">an alloy</text>
    ${drawAtoms(rows(206, 430, 3, 11, 18, CU, [[0, 3, 24, SN], [1, 7, 24, SN], [2, 2, 24, SN], [2, 9, 24, SN]]))}
  </svg>`,

  // Vote: soft copper + soft tin. Is the alloy softer or harder?
  ANS_SOFTER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(BLUE)}
    <text x="470" y="200" font-family="${FONT}" font-size="112" font-weight="bold" fill="${BLUE}" text-anchor="middle">softer</text>
  </svg>`,

  ANS_HARDER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <text x="250" y="200" font-family="${FONT}" font-size="112" font-weight="bold" fill="${KEY}" text-anchor="middle">harder</text>
  </svg>`,

  // Bronze: a Đông Sơn drum in the National Museum of Vietnamese History.
  BRONZE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('drum', drumPic, 12, 12, 816, 536, 'xMidYMid')}
  </svg>`,

  // ── Explain ───────────────────────────────────────────────────────────────
  // Disrupt: a regular pattern, then the same rows with one big atom.
  DISRUPT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 808, 252)}
    ${panel(16, 292, 808, 252, '#fdf1e7', '#e2b48e')}
    <text x="40" y="60" font-family="${FONT}" font-size="32" font-weight="bold" fill="${TEAL}">a regular pattern</text>
    <text x="40" y="336" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}">the pattern is disrupted</text>
    ${drawAtoms(rows(120, 120, 3, 12, 25, CU))}
    ${drawAtoms(rows(120, 398, 3, 12, 25, CU, [[1, 5, 40, SN]]))}
  </svg>`,

  // Draw this: a pure metal's layers slide; an alloy's are stuck.
  DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(14, 14, 400, 532)}
    ${panel(426, 14, 400, 532, '#fdf1e7', '#e2b48e')}
    <text x="214" y="62" font-family="${FONT}" font-size="36" font-weight="bold" fill="${TEAL}" text-anchor="middle">pure metal</text>
    <text x="626" y="62" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}" text-anchor="middle">alloy</text>
    ${drawAtoms(rows(93, 210, 3, 5, 26, CU))}
    ${arrow(22, 232, 62, 232, RED, 6, 20)}
    <text x="20" y="276" font-family="${FONT}" font-size="24" font-weight="bold" fill="${RED}">force</text>
    <line x1="96" y1="280" x2="400" y2="280" stroke="${MUTED}" stroke-width="3" stroke-dasharray="10 8"/>
    ${arrow(128, 150, 300, 150, MUTED, 6, 22)}
    <text x="214" y="124" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">layers slide</text>
    ${drawAtoms(rows(505, 210, 3, 5, 26, CU, [[2, 2, 38, SN]]))}
    ${arrow(434, 232, 472, 232, RED, 6, 20)}
    <text x="432" y="276" font-family="${FONT}" font-size="24" font-weight="bold" fill="${RED}">force</text>
    <line x1="508" y1="280" x2="812" y2="280" stroke="${MUTED}" stroke-width="3" stroke-dasharray="10 8"/>
    ${arrow(540, 150, 712, 150, MUTED, 6, 22)}
    <path d="M 612 136 l 28 28 M 640 136 l -28 28" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>
    <text x="626" y="124" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">layers stuck</text>
    ${leader(613, 442, 613, 342)}
    <text x="626" y="480" font-family="${FONT}" font-size="31" font-weight="bold" fill="${KEY}" text-anchor="middle">a different-sized</text>
    <text x="626" y="522" font-family="${FONT}" font-size="31" font-weight="bold" fill="${KEY}" text-anchor="middle">atom</text>
    <text x="214" y="480" font-family="${FONT}" font-size="31" font-weight="bold" fill="${KEY}" text-anchor="middle">all the same</text>
    <text x="214" y="522" font-family="${FONT}" font-size="31" font-weight="bold" fill="${KEY}" text-anchor="middle">size</text>
    ${leader(201, 442, 201, 330)}
  </svg>`,

  // Think like a scientist (page 163): a bubble raft.
  BUBBLES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${dish(220, 330, 0.95)}
    <path d="M 300 120 L 236 318" stroke="#e8823a" stroke-width="12" stroke-linecap="round"/>
    <path d="M 300 120 L 236 318" stroke="#f6b37f" stroke-width="5" stroke-linecap="round"/>
    ${bubble(222, 326, 9)}${bubble(204, 330, 9)}${bubble(213, 315, 9)}${bubble(195, 318, 9)}
    ${leader(110, 160, 280, 170)}
    <text x="110" y="146" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">a straw</text>
    ${leader(130, 466, 150, 342)}
    <text x="130" y="506" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">soapy water</text>
    <circle cx="620" cy="250" r="190" fill="#cfe9f2" stroke="${INK}" stroke-width="4"/>
    ${raft(620, 250, 186, 13, [660, 220], 30)}
    <text x="620" y="506" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">from above</text>
  </svg>`,

  // Steel: the Dragon Bridge over the Hàn River, Đà Nẵng.
  STEEL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('steel', dragonBridge, 12, 12, 816, 536, 'xMidYMid')}
  </svg>`,

  // ── Use ───────────────────────────────────────────────────────────────────
  // 24K and 18K: 24 parts each; how many are gold?
  CARAT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="214" y="86" font-family="${FONT}" font-size="64" font-weight="bold" fill="${INK}" text-anchor="middle">24K</text>
    <text x="626" y="86" font-family="${FONT}" font-size="64" font-weight="bold" fill="${INK}" text-anchor="middle">18K</text>
    ${Array.from({ length: 24 }, (_, n) => `<rect x="${58 + (n % 6) * 52}" y="${130 + Math.floor(n / 6) * 52}" width="48" height="48" rx="6" fill="${AU}" stroke="${INK}" stroke-width="3"/>`).join('')}
    ${Array.from({ length: 24 }, (_, n) => `<rect x="${470 + (n % 6) * 52}" y="${130 + Math.floor(n / 6) * 52}" width="48" height="48" rx="6" fill="${n < 18 ? AU : COPPER}" stroke="${INK}" stroke-width="3"/>`).join('')}
    <rect x="120" y="390" width="40" height="40" rx="6" fill="${AU}" stroke="${INK}" stroke-width="3"/>
    <text x="176" y="422" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}">gold</text>
    <rect x="420" y="390" width="40" height="40" rx="6" fill="${COPPER}" stroke="${INK}" stroke-width="3"/>
    <text x="476" y="422" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}">copper or silver</text>
    ${ring(214, 496, 0.5)}
    ${ring(626, 496, 0.5, { fill: '#e9b949' })}
  </svg>`,

  // Alloys at work: a plane, a hip joint, glasses.
  AT_WORK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 440" class="w-full h-full">
    ${plate(1120, 440)}
    ${photo('plane', planePic, 12, 12, 356, 316, 'xMidYMid')}
    ${photo('hip', hipPic, 382, 12, 356, 316, 'xMidYMid')}
    ${panel(752, 12, 356, 316)}
    ${glasses(930, 100, 0.95, { bent: true })}
    ${arrow(930, 166, 930, 206, MUTED, 5, 16)}
    ${flame(976, 210, 40)}
    ${glasses(930, 262, 0.95)}
    <text x="190" y="374" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="middle">a plane</text>
    <text x="190" y="414" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">duralumin</text>
    <text x="560" y="374" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="middle">a hip joint</text>
    <text x="560" y="414" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">titanium alloy</text>
    <text x="930" y="374" font-family="${FONT}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="middle">glasses</text>
    <text x="930" y="414" font-family="${FONT}" font-size="26" font-weight="bold" fill="${KEY}" text-anchor="middle">Nitinol: shape memory</text>
  </svg>`,

  // Brass: a trumpet and a key.
  BRASS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('trumpet', trumpetPic, 12, 12, 816, 330, 'xMidYMid')}
    ${panel(12, 356, 816, 192)}
    ${key(300, 452, 1.7)}
    <text x="560" y="466" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}">a key</text>
    <text x="40" y="64" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}">a trumpet</text>
  </svg>`,

  // Put it together: duralumin. Aluminium atoms, with a magnesium atom
  // (bigger) and a copper atom (smaller).
  DURAL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 808, 528)}
    <text x="44" y="66" font-family="${FONT}" font-size="36" font-weight="bold" fill="${INK}">duralumin</text>
    ${drawAtoms(rows(130, 214, 4, 11, 26, AL, [[0, 3, 37, MG], [0, 8, 18, CU]]))}
    ${leader(292, 132, 292, 177)}
    <text x="292" y="122" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">magnesium</text>
    ${leader(562, 132, 562, 196)}
    <text x="562" y="122" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">copper</text>
    ${leader(427, 448, 427, 381)}
    <text x="427" y="486" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">aluminium</text>
  </svg>`,
}
