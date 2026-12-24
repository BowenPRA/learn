// content/y7-science/U06_1/diagrams.js
// Inline SVG for 6.1 Sound waves. House style: a white plate first, dark ink,
// pale flat fills, labels in the book's orange. Diagrams stay in English.
//
//   The goals       PIC_MAKE, PIC_WAVE, PIC_SPACE   three pictures, no words
//   Make a sound    VIBRATE      gongs of the Central Highlands (photo), and a
//                                ruler that moves backwards and forwards
//                   ANS_LOUDER / ANS_HIGHER   vote: hit the drum harder
//                   LOUDNESS     a quiet and a loud wave
//                   PITCH        a low and a high wave
//   Move it         SOUND_WAVE   draw this: speaker, bunched air, ear (page 194)
//                   ARROWS       the book's Question 5, with a radio
//                   THUNDER      lightning (photo) and one second of sound
//                   MEDIUM       gas, liquid, solid: what sound goes through
//                   VACUUM       the Moon (photo): no air
//
// Split diagrams are 840×560, vote cards 720×320, goal pictures 480×300. Label
// <text> is written out literally so `npm run audit:svg` can measure it.
import {
  INK, KEY, BLUE, RED, PURPLE, FONT, WOOD, WOOD_DARK, plate, arrow, leader,
  speaker, ear, bigDrum, wave, airDots, shakes,
} from './art.js'
import { radio } from '../U03_6/art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import gongPic from './images/gongs.jpg'
import stormPic from './images/lightning.jpg'
import dolphinPic from './images/dolphin.jpg'
import moonPic from './images/moon.jpg'

// The voting hands from 3.1 and 4.1–5.5.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`

const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s61-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s61-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`
const panel = (x, y, w, h, fill = '#f7fafc', stroke = '#cbd5e1') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
// Particles in rows: a solid, close and regular, or a liquid, close and untidy.
const packed = (x, y, cols, rows, gap, r, fill, loose = 0) => Array.from({ length: cols * rows }, (_, i) => {
  const c = i % cols, w = Math.floor(i / cols)
  const j = (k) => loose * Math.sin(i * 12.9 + k * 78.2)
  return `<circle cx="${(x + c * gap + j(1)).toFixed(1)}" cy="${(y + w * gap + j(2)).toFixed(1)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`
}).join('')
const both = (x1, x2, y, color) => `${arrow((x1 + x2) / 2, y, x2, y, color, 7, 24)}${arrow((x1 + x2) / 2, y, x1, y, color, 7, 24)}`

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  PIC_MAKE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${bigDrum(230, 172, 0.98)}
    ${shakes(230, 104, 128)}
  </svg>`,
  PIC_WAVE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${speaker(116, 150, 0.8)}
    ${wave(176, 150, 276, 62, 3, BLUE, 10)}
  </svg>`,
  PIC_SPACE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${photo('goal', moonPic, 14, 14, 452, 272, 'xMidYMid')}
  </svg>`,

  // ── Make a sound ──────────────────────────────────────────────────────────
  VIBRATE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('gongs', gongPic, 16, 16, 808, 330, 'xMidYMax')}
    ${panel(16, 362, 808, 182, '#fff8ef', '#f0d9c0')}
    <rect x="44" y="452" width="250" height="26" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
    <path d="M 60 478 V 536 M 276 478 V 536" stroke="${WOOD_DARK}" stroke-width="12"/>
    <path d="M 210 446 H 294 Q 390 446 470 398" fill="none" stroke="#9db8c8" stroke-width="9" stroke-linecap="round" opacity="0.6"/>
    <path d="M 210 446 H 294 Q 390 446 470 494" fill="none" stroke="#9db8c8" stroke-width="9" stroke-linecap="round" opacity="0.6"/>
    <path d="M 210 446 H 478" stroke="${BLUE}" stroke-width="11" stroke-linecap="round"/>
    ${arrow(512, 446, 512, 396, KEY, 7, 22)}${arrow(512, 446, 512, 496, KEY, 7, 22)}
    <text x="542" y="438" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}">backwards</text>
    <text x="542" y="478" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}">and forwards</text>
  </svg>`,

  ANS_LOUDER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${leftHand(BLUE)}
    <text x="450" y="188" font-family="${FONT}" font-size="92" font-weight="bold" fill="${BLUE}" text-anchor="middle">louder</text>
  </svg>`,
  ANS_HIGHER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    ${plate(720, 320)}
    ${rightHand(KEY)}
    <text x="270" y="188" font-family="${FONT}" font-size="92" font-weight="bold" fill="${KEY}" text-anchor="middle">higher</text>
  </svg>`,

  LOUDNESS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 808, 254, '#f2f8fb', '#cfe3ee')}
    ${panel(16, 290, 808, 254, '#f2f8fb', '#cfe3ee')}
    <line x1="220" y1="143" x2="800" y2="143" stroke="#9fb6c4" stroke-width="3"/>
    <line x1="220" y1="427" x2="800" y2="427" stroke="#9fb6c4" stroke-width="3"/>
    ${wave(220, 143, 580, 26, 4, BLUE, 9)}
    ${wave(220, 427, 580, 84, 4, BLUE, 9)}
    ${arrow(256.2, 427, 256.2, 349, KEY, 6, 20)}
    <text x="112" y="154" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">quiet</text>
    <text x="112" y="438" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">loud</text>
    <text x="262" y="328" font-family="${FONT}" font-size="26" font-weight="bold" fill="${KEY}" text-anchor="middle">amplitude</text>
  </svg>`,

  PITCH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${panel(16, 16, 808, 254, '#f7f2fa', '#ddcfe8')}
    ${panel(16, 290, 808, 254, '#f7f2fa', '#ddcfe8')}
    <line x1="220" y1="143" x2="800" y2="143" stroke="#b8a9c6" stroke-width="3"/>
    <line x1="220" y1="417" x2="800" y2="417" stroke="#b8a9c6" stroke-width="3"/>
    ${wave(220, 143, 580, 76, 2, PURPLE, 9)}
    ${wave(220, 417, 580, 76, 8, PURPLE, 9)}
    <text x="112" y="132" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">low</text>
    <text x="112" y="172" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">thunder</text>
    <text x="112" y="406" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">high</text>
    <text x="112" y="446" font-family="${FONT}" font-size="28" font-weight="bold" fill="${KEY}" text-anchor="middle">a baby</text>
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

  THUNDER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('storm', stormPic, 16, 16, 808, 400)}
    ${arrow(60, 462, 780, 462, BLUE, 9, 30)}
    <path d="M 60 442 V 482" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>
    <text x="420" y="524" font-family="${FONT}" font-size="38" font-weight="bold" fill="${KEY}" text-anchor="middle">about 343 metres in 1 second</text>
  </svg>`,

  MEDIUM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('dolphin', dolphinPic, 16, 16, 808, 300)}
    ${panel(16, 334, 258, 152, '#f2f8fb', '#cfe3ee')}${panel(291, 334, 258, 152, '#f2f8fb', '#cfe3ee')}${panel(566, 334, 258, 152, '#f2f8fb', '#cfe3ee')}
    ${[[52, 366], [118, 436], [156, 372], [232, 398], [212, 458], [62, 462]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#bcd3e2" stroke="${INK}" stroke-width="2"/>`).join('')}
    ${packed(322, 364, 8, 4, 28, 12, '#7fbde6', 3)}
    ${packed(598, 364, 8, 4, 27.5, 12, '#d9a066')}
    <text x="145" y="528" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">gas</text>
    <text x="420" y="528" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">liquid</text>
    <text x="695" y="528" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">solid</text>
  </svg>`,

  VACUUM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('moon', moonPic, 16, 16, 808, 450)}
    <text x="420" y="524" font-family="${FONT}" font-size="38" font-weight="bold" fill="${KEY}" text-anchor="middle">the Moon: no air, no sound</text>
  </svg>`,
}
