// content/y7-science/U05_4/diagrams.js
// Inline SVG for 5.4 Separating mixtures. House style: a white plate first,
// dark ink, pale flat fills, labels in the book's orange. Diagrams stay in
// English.
//
//   The goals
//     PIC_SPOT, PIC_CHOOSE, PIC_SAFE   three pictures, no words
//   Spot
//     SEPARATE      a magnet pulls iron out of sulfur (photo, from 2.7)
//   Filter
//     FILTER        a filter funnel in a conical flask; a used filter paper
//     DRAW_FILTER   draw this: filter funnel, filter paper, conical flask
//     ANS_PURE / ANS_SALTY   vote: the clear liquid, pure water or still salty?
//     DISSOLVE      particles at the filter paper: sand stays, water and salt go through
//   Evaporate
//     HEAT          an evaporating basin on a tripod, a Bunsen burner, glasses, tongs
//     SALT_FIELDS   salt fields at Ninh Hòa and in Phú Yên (photos)
//   Condense
//     CONDENSER_PHOTO   drops of water inside a real condenser (photo)
//     CONDENSER     the book's condenser (page 170), labelled
//   Put it together
//     CARBON        carbon powder + salt, and three cards: filter, evaporate, add water and stir
//
// Split diagrams are drawn at 840×560, showcase panels at 1120×440, vote cards
// at 720×320 and goal pictures at 480×300. Label <text> is written out
// literally so `npm run audit:svg` can measure it; the helpers in art.js and
// still.js draw shapes only.

import {
  INK, KEY, MUTED, BLUE, RED, TEAL, FONT, plate, leader, at, arrow,
  beaker, flask, funnel, basin, tripodBurner, goggles, tongs, sieve, pile,
  SAND, SALTY, WATER, CARBON_BLACK, SALT_GRAIN, RICE, PEA, PAPER, grain,
} from './art.js'
import { still } from './still.js'
import magnetPic from '../U02_7/images/magnet.jpg'
import filterFunnelPic from './images/filter-funnel.jpg'
import filterPaperPic from './images/filter-paper.jpg'
import saltNinhHoa from './images/salt-ninhhoa.jpg'
import saltPhuYen from './images/salt-phuyen.jpg'
import condenserPic from './images/condenser.jpg'

// The voting hands from 3.1 and 4.1–5.3.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`

// A photograph cropped to its cell, with rounded corners.
const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="m54-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#m54-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`

// A pale panel behind a drawing.
const panel = (x, y, w, h, fill = '#f7fafc', stroke = '#cbd5e1') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

// A white tag on a photo, for a label to sit on.
const tag = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#ffffff" fill-opacity="0.94" stroke="#cbd5e1" stroke-width="2"/>`

// Particles for the filter-paper picture.
const water = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#7fbde6" stroke="${INK}" stroke-width="2"/>`
const salt = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#b48ad8" stroke="${INK}" stroke-width="2"/>`
const fall = (x, y) => arrow(x, y, x, y + 34, MUTED, 3, 12)

// The filter paper seen close up: fibres with holes between them.
const paperBand = (y, h) => {
  const out = []
  for (let x = 16; x < 824; x += 64) out.push(`<rect x="${x + 12}" y="${y}" width="40" height="${h}" rx="6" fill="${PAPER}" stroke="#b9b4a4" stroke-width="2.5"/>`)
  return out.join('')
}

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  // Spot: rice and peas, and a sieve.
  PIC_SPOT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${pile(150, 250, 1, [[RICE, 6, 70], [PEA, 9, 18]], { w: 110, h: 110, seed: 3 })}
    ${sieve(340, 150, 0.85)}
  </svg>`,

  // Choose: a filter funnel in a flask, a beaker, an evaporating basin on a tripod.
  PIC_CHOOSE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${flask(96, 280, 0.62, { level: 0.25 })}
    ${funnel(96, 230, 0.62)}
    ${beaker(232, 214, 0.5, { level: 0.5 })}
    ${tripodBurner(370, 282, 0.62)}
    ${basin(370, 166, 0.62, { level: 0.5 })}
  </svg>`,

  // Stay safe: safety glasses, and a basin that spits.
  PIC_SAFE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${goggles(150, 150, 1.05)}
    ${tripodBurner(370, 288, 0.6)}
    ${basin(370, 176, 0.6, { spit: true, level: 0.35 })}
  </svg>`,

  // ── Spot ──────────────────────────────────────────────────────────────────
  // Separating a mixture: a magnet pulls the iron out of the sulfur (2.7's photo).
  SEPARATE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('mag', magnetPic, 16, 16, 528, 528)}
    <text x="572" y="104" font-family="${FONT}" font-size="38" font-weight="bold" fill="${KEY}">iron</text>
    <text x="572" y="144" font-family="${FONT}" font-size="30" font-weight="bold" fill="${MUTED}">magnetic</text>
    ${leader(564, 112, 410, 82)}
    <text x="572" y="404" font-family="${FONT}" font-size="38" font-weight="bold" fill="${KEY}">sulfur</text>
    <text x="572" y="444" font-family="${FONT}" font-size="30" font-weight="bold" fill="${MUTED}">not magnetic</text>
    ${leader(564, 412, 430, 420)}
  </svg>`,

  // ── Filter ────────────────────────────────────────────────────────────────
  // Filter: a filter funnel in a conical flask; a used filter paper, opened out.
  FILTER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <clipPath id="m54-ff"><rect x="16" y="16" width="400" height="528" rx="12"/></clipPath>
    <image href="${filterFunnelPic}" x="-180" y="-103" width="766" height="1021" clip-path="url(#m54-ff)"/>
    <rect x="16" y="16" width="400" height="528" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    ${tag(116, 478, 200, 50)}
    <text x="216" y="514" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">filtering</text>
    ${photo('fp', filterPaperPic, 440, 16, 384, 288)}
    <text x="632" y="356" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">afterwards:</text>
    <text x="632" y="396" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">the solid stays</text>
    <text x="632" y="436" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">on the paper</text>
  </svg>`,

  // Draw this: the filter funnel, the filter paper and the conical flask.
  DRAW_FILTER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${flask(360, 532, 1, { level: 0.3 })}
    ${funnel(360, 380, 1.25, { sand: true, fill: SALTY })}
    <path d="M 360 384 Q 366 394 360 400 Q 354 394 360 384 Z" fill="${WATER}" stroke="${BLUE}" stroke-width="2"/>
    <path d="M 360 412 Q 366 422 360 428 Q 354 422 360 412 Z" fill="${WATER}" stroke="${BLUE}" stroke-width="2"/>
    <text x="520" y="186" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}">filter paper</text>
    ${leader(512, 196, 404, 176)}
    <text x="520" y="300" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}">filter funnel</text>
    ${leader(512, 290, 377, 300)}
    <text x="520" y="452" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}">conical flask</text>
    ${leader(512, 442, 414, 444)}
    <text x="244" y="168" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="end">sand</text>
    ${leader(252, 160, 346, 220)}
    <text x="244" y="512" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="end">clear liquid</text>
    ${leader(252, 504, 318, 512)}
  </svg>`,

  // Vote: the clear liquid in the flask. Pure water, or still salty?
  ANS_PURE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(BLUE)}
    <text x="470" y="148" font-family="${FONT}" font-size="96" font-weight="bold" fill="${BLUE}" text-anchor="middle">pure</text>
    <text x="470" y="252" font-family="${FONT}" font-size="96" font-weight="bold" fill="${BLUE}" text-anchor="middle">water</text>
  </svg>`,

  ANS_SALTY: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <text x="250" y="148" font-family="${FONT}" font-size="96" font-weight="bold" fill="${KEY}" text-anchor="middle">still</text>
    <text x="250" y="252" font-family="${FONT}" font-size="96" font-weight="bold" fill="${KEY}" text-anchor="middle">salty</text>
  </svg>`,

  // Dissolve: the filter paper close up. Sand is too big for the holes; the
  // water particles and the salt particles go through.
  DISSOLVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 808, 262, '#f2f8fb', '#cfe3ee')}
    ${panel(16, 318, 808, 226, '#f2f8fb', '#cfe3ee')}
    ${grain(110, 232, 30, SAND, 10)}${grain(272, 236, 28, SAND, 70)}${grain(452, 232, 31, SAND, 130)}${grain(628, 236, 28, SAND, 40)}
    ${grain(196, 178, 26, SAND, 100)}${grain(548, 174, 28, SAND, 160)}${grain(730, 220, 26, SAND, 20)}
    ${water(160, 112)}${water(330, 96)}${water(410, 150)}${water(612, 118)}${water(250, 140)}${water(690, 160)}${water(500, 110)}${water(372, 196)}${water(96, 160)}${water(780, 130)}
    ${salt(214, 100)}${salt(456, 92)}${salt(310, 176)}${salt(660, 98)}${salt(560, 226)}${salt(128, 128)}
    ${paperBand(282, 34)}
    ${water(80, 300)}${salt(208, 300)}${water(400, 300)}${water(592, 300)}${salt(720, 300)}
    ${fall(80, 330)}${fall(208, 330)}${fall(400, 330)}${fall(592, 330)}${fall(720, 330)}
    ${water(110, 400)}${salt(176, 432)}${water(262, 410)}${water(330, 456)}${salt(430, 404)}${water(500, 440)}${water(624, 414)}${salt(690, 452)}${water(760, 404)}${water(560, 488)}${salt(300, 498)}${water(200, 492)}
    <circle cx="566" cy="44" r="8" fill="#7fbde6" stroke="${INK}" stroke-width="2"/>
    <text x="582" y="54" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}">water</text>
    <circle cx="700" cy="44" r="7" fill="#b48ad8" stroke="${INK}" stroke-width="2"/>
    <text x="716" y="54" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}">salt</text>
    <text x="32" y="56" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}">sand: too big</text>
    ${leader(110, 66, 110, 200)}
    <text x="420" y="532" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">water and salt go through</text>
    <text x="496" y="378" font-family="${FONT}" font-size="26" font-weight="bold" fill="${MUTED}" text-anchor="middle">filter paper</text>
    ${leader(496, 352, 496, 318, MUTED)}
  </svg>`,

  // ── Evaporate ─────────────────────────────────────────────────────────────
  // Heating safely: an evaporating basin on a tripod, a Bunsen burner,
  // safety glasses and tongs. The basin spits.
  HEAT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${tripodBurner(330, 540, 1.3)}
    ${basin(330, 298, 1.3, { spit: true, level: 0.4 })}
    ${goggles(680, 120, 0.95)}
    ${tongs(680, 306, 0.85)}
    <text x="24" y="214" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}">evaporating</text>
    <text x="24" y="250" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}">basin</text>
    ${leader(110, 258, 212, 292)}
    <text x="24" y="430" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}">tripod</text>
    ${leader(124, 420, 184, 428)}
    <text x="512" y="534" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}">Bunsen burner</text>
    ${leader(504, 524, 352, 486)}
    <text x="680" y="200" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">safety glasses</text>
    <text x="680" y="372" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">tongs</text>
    <text x="440" y="196" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}">it spits!</text>
  </svg>`,

  // Salt fields: the Sun evaporates the sea water and the salt is left.
  SALT_FIELDS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 440" class="w-full h-full">
    ${plate(1120, 440)}
    ${photo('nh', saltNinhHoa, 16, 16, 640, 360)}
    ${photo('py', saltPhuYen, 672, 16, 432, 360)}
    <text x="336" y="418" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">Ninh Hòa, Khánh Hòa</text>
    <text x="888" y="418" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">Phú Yên</text>
  </svg>`,

  // ── Condense ──────────────────────────────────────────────────────────────
  // A real condenser: drops of water inside the tube.
  CONDENSER_PHOTO: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('cond', condenserPic, 12, 12, 816, 536)}
    ${tag(300, 474, 260, 52)}
    <text x="430" y="511" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">drops of water</text>
    ${leader(430, 474, 420, 330, KEY)}
    ${tag(330, 40, 260, 52)}
    <text x="460" y="77" font-family="${FONT}" font-size="30" font-weight="bold" fill="${BLUE}" text-anchor="middle">cold water pipe</text>
    ${leader(590, 66, 636, 120, BLUE)}
  </svg>`,

  // The book's condenser (page 170), labelled.
  CONDENSER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${at(40, 96, 0.8, still({ lit: true, steam: true, arm: true, cold: true, drip: true, beaker: 0.5, dye: 0.3 }))}
    <text x="204" y="124" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}">100 °C</text>
    <text x="374" y="172" font-family="${FONT}" font-size="28" font-weight="bold" fill="${BLUE}">water out</text>
    <text x="690" y="262" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">steam condenses</text>
    ${leader(680, 272, 650, 334)}
    <text x="440" y="388" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">condenser</text>
    ${leader(470, 360, 486, 322)}
    <text x="604" y="466" font-family="${FONT}" font-size="28" font-weight="bold" fill="${BLUE}" text-anchor="end">cold water in</text>
    <text x="214" y="372" font-family="${FONT}" font-size="30" font-weight="bold" fill="${RED}">heat</text>
    <text x="24" y="488" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}">red food dye</text>
    <text x="24" y="522" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}">and water</text>
    ${leader(120, 462, 150, 306)}
    <text x="740" y="500" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">pure water</text>
    ${leader(740, 474, 740, 440)}
  </svg>`,

  // ── Put it together ───────────────────────────────────────────────────────
  // Carbon powder + salt, and three cards to put in order.
  CARBON: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <text x="420" y="50" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">carbon powder + salt</text>
    <ellipse cx="420" cy="176" rx="200" ry="18" fill="#eef2f6" stroke="${INK}" stroke-width="4"/>
    ${pile(420, 172, 1, [[CARBON_BLACK, 5, 110], [SALT_GRAIN, 5.5, 80]], { w: 170, h: 96, seed: 9 })}
    ${panel(24, 222, 252, 322)}
    ${panel(294, 222, 252, 322)}
    ${panel(564, 222, 252, 322)}
    <circle cx="56" cy="254" r="22" fill="${TEAL}"/>
    <text x="56" y="264" font-family="${FONT}" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">A</text>
    <circle cx="326" cy="254" r="22" fill="${TEAL}"/>
    <text x="326" y="264" font-family="${FONT}" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">B</text>
    <circle cx="596" cy="254" r="22" fill="${TEAL}"/>
    <text x="596" y="264" font-family="${FONT}" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">C</text>
    ${flask(150, 470, 0.66, { level: 0.25 })}
    ${funnel(150, 418, 0.66, { sand: CARBON_BLACK })}
    ${tripodBurner(420, 470, 0.7)}
    ${basin(420, 340, 0.7, { level: 0.45 })}
    ${beaker(690, 384, 0.7, { level: 0.55, fill: '#e3e6ea' })}
    <line x1="650" y1="292" x2="706" y2="436" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <line x1="650" y1="292" x2="706" y2="436" stroke="#eef7fb" stroke-width="4" stroke-linecap="round"/>
    <text x="150" y="524" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">filter</text>
    <text x="420" y="524" font-family="${FONT}" font-size="30" font-weight="bold" fill="${INK}" text-anchor="middle">evaporate</text>
    <text x="690" y="490" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}" text-anchor="middle">add water</text>
    <text x="690" y="524" font-family="${FONT}" font-size="28" font-weight="bold" fill="${INK}" text-anchor="middle">and stir</text>
  </svg>`,
}
