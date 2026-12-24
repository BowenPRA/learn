// content/y7-science/U06_5/diagrams.js
// Diagrams for Science 6.5 — Solar and Lunar Eclipses. The things are drawn in art.js; every
// shadow is worked out in sky.js.
//
//   The goals        PIC_SHADOW · PIC_SUN · PIC_MOON    no words, and no eclipse shown yet
//   Make a shadow    TWO_HANDS      one hand near the wall, one near the light: no shadows drawn
//                    PLANE          the plane, the light it stops, its real shadow (photo, page 223)
//                    ANS_YES · ANS_NO    the vote
//   Hide the Sun     SOLAR_LINE     draw this: Sun, Moon, shadow, Earth (page 224)
//                    TOTAL_PARTIAL  the Earth from space with the shadow on it, and what people
//                                   see from the middle and from the edge (three photos)
//                    GLASSES        astronauts in eclipse glasses (photo)
//   Darken the Moon  SWAP           the three in the new order, no shadow, a question mark
//                    LUNAR_LINE     Sun, Earth, shadow, Moon (page 225), and two photos
//
// Split diagrams are 840×560, vote cards 720×320, goal pictures 480×300, the showcase
// 1160×470. Label <text> is written out literally so `npm run audit:svg` can measure it.
import {
  INK, KEY, BLUE, MUTED, FONT, SPACE, SUN, GREY_PALE, GREY_DARK, RED, plate, arrow, leader, plane, hand, phone, stars,
  earthSide, moonBall, sunBall, flatShadow,
} from './art.js'
import { shadowOf } from './sky.js'
import planePic from './images/plane-shadow.jpg'
import totalPic from './images/total-solar.jpg'
import partialPic from './images/partial-solar.jpg'
import earthPic from './images/earth-shadow.jpg'
import glassesPic from './images/eclipse-glasses.jpg'
import moonPic from './images/full-moon.jpg'
import bitePic from './images/lunar-partial.jpg'
import redPic from './images/lunar-total.jpg'

// The voting hands from 3.1 and 4.1–6.3.
const HAND_PATHS = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const leftHand = (color) => `<g transform="translate(192 76) scale(-7 7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const rightHand = (color) => `<g transform="translate(528 76) scale(7)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${HAND_PATHS}</g>`
const photo = (id, href, x, y, w, h, align = 'xMidYMid', r = 12) => `<clipPath id="s65-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" clip-path="url(#s65-${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`
// A square photo, `size` wide with its corner at (px, py), seen through a window; black round it.
const crop = (id, href, x, y, w, h, px, py, size) => `<clipPath id="s65-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#06060a"/><image href="${href}" x="${px}" y="${py}" width="${size}" height="${size}" clip-path="url(#s65-${id})"/>`
const box = (id, x, y, w, h, inside) => `<clipPath id="s65-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath><g clip-path="url(#s65-${id})">${inside}</g>`

const RAYS = '#e8940c'
// An arrowhead a third of the way along a ray: light goes from the Sun.
const head = (x1, y1, x2, y2, u = 0.36) => { const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI; return `<path transform="translate(${(x1 + (x2 - x1) * u).toFixed(1)} ${(y1 + (y2 - y1) * u).toFixed(1)}) rotate(${a.toFixed(1)})" d="M -10 -9 L 12 0 L -10 9 Z" fill="${RAYS}"/>` }
const lines = (sh, len, w = 4) => sh.edges(len).map(([x1, y1, x2, y2]) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${RAYS}" stroke-width="${w}"/>${head(x1, y1, x2, y2)}`).join('')

// Slide 8: the Sun is cut off at the edge, as in the book, so that the rest can be big.
const SO = { sun: { x: 14, y: 252, r: 134 }, moon: { x: 490, y: 252, r: 27 }, earth: { x: 712, y: 252, r: 112 } }
const SO_SH = shadowOf(SO.sun, SO.moon)
// Slide 15.
const LU = { sun: { x: 6, y: 138, r: 104 }, earth: { x: 440, y: 138, r: 62 }, moon: { x: 700, y: 138, r: 17 } }
const LU_SH = shadowOf(LU.sun, LU.earth)

export const DIAGRAMS = {
  // ── The goals ─────────────────────────────────────────────────────────────
  PIC_SHADOW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${box('goal1', 14, 14, 452, 272, `<rect x="14" y="14" width="452" height="272" fill="#fff3c4"/>${flatShadow(hand(316, 190, 1.36))}${hand(176, 196, 1)}`)}
  </svg>`,
  PIC_SUN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${box('goal2', 14, 14, 452, 272, `<rect x="14" y="14" width="452" height="272" fill="${SPACE}"/>${stars(14, 14, 452, 272, 30)}${sunBall(150, 150, 104)}${moonBall(376, 150, 15)}`)}
  </svg>`,
  PIC_MOON: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    ${plate(480, 300)}
    ${box('goal3', 14, 14, 452, 272, `<rect x="14" y="14" width="452" height="272" fill="#0c1430"/>${stars(14, 14, 452, 272, 30, 4)}<clipPath id="s65-disc"><circle cx="240" cy="150" r="112"/></clipPath><image href="${moonPic}" x="128" y="38" width="224" height="224" clip-path="url(#s65-disc)" style="filter:brightness(1.35)"/>`)}
  </svg>`,

  // ── Make a shadow ─────────────────────────────────────────────────────────
  TWO_HANDS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <rect x="16" y="16" width="808" height="256" rx="12" fill="#eef3f7"/><rect x="16" y="288" width="808" height="256" rx="12" fill="#eef3f7"/>
    ${box('beamA', 16, 16, 736, 256, '<path d="M 108 144 L 752 -146 V 434 Z" fill="#fff3b0"/>')}${box('beamB', 16, 288, 736, 256, '<path d="M 108 416 L 752 126 V 706 Z" fill="#fff3b0"/>')}
    <rect x="752" y="16" width="72" height="256" rx="6" fill="#ffffff" stroke="${INK}" stroke-width="4"/><rect x="752" y="288" width="72" height="256" rx="6" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
    ${phone(104, 144, 0.98)}${phone(104, 416, 0.98)}
    ${hand(640, 170, 0.62)}${hand(284, 442, 0.62)}
    <text x="788" y="164" font-family="${FONT}" font-size="58" font-weight="bold" fill="${KEY}" text-anchor="middle">?</text>
    <text x="788" y="436" font-family="${FONT}" font-size="58" font-weight="bold" fill="${KEY}" text-anchor="middle">?</text>
    <text x="30" y="58" font-family="${FONT}" font-size="36" font-weight="bold" fill="${BLUE}" text-anchor="start">A: near the wall</text>
    <text x="30" y="330" font-family="${FONT}" font-size="36" font-weight="bold" fill="${KEY}" text-anchor="start">B: near the light</text>
  </svg>`,
  PLANE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    <rect x="16" y="16" width="808" height="240" rx="12" fill="#e4f2fa"/>
    ${photo('plane', planePic, 16, 232, 640, 312)}
    ${plane(398, 128, 1.72)}
    <path d="M 750 16 L 628 128" stroke="none" fill="none"/>
    ${arrow(660, 18, 541, 392, RAYS, 6, 24)}
    ${arrow(214, 18, 95, 392, RAYS, 6, 24)}
    ${arrow(360, 18, 344, 84, RAYS, 6, 24)}
    ${arrow(450, 18, 434, 84, RAYS, 6, 24)}
    ${arrow(540, 18, 524, 84, RAYS, 6, 24)}
    <text x="662" y="62" font-family="${FONT}" font-size="26" font-weight="bold" fill="${KEY}" text-anchor="start">light rays</text>
    ${leader(690, 154, 616, 134)}
    <text x="698" y="164" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="start">opaque</text>
    ${leader(690, 402, 470, 414)}
    <text x="698" y="412" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="start">shadow</text>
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

  // ── Hide the Sun ──────────────────────────────────────────────────────────
  SOLAR_LINE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${box('solar', 8, 40, 824, 424, `<path d="${SO_SH.palePath(146)}" fill="${GREY_PALE}"/><path d="${SO_SH.darkPath(146)}" fill="${GREY_DARK}"/>${lines(SO_SH, 146)}${sunBall(SO.sun.x, SO.sun.y, SO.sun.r, { glow: false })}${moonBall(SO.moon.x, SO.moon.y, SO.moon.r)}${earthSide(SO.earth.x, SO.earth.y, SO.earth.r)}`)}
    <text x="74" y="264" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">Sun</text>
    <text x="490" y="200" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">Moon</text>
    <text x="712" y="116" font-family="${FONT}" font-size="38" font-weight="bold" fill="${INK}" text-anchor="middle">Earth</text>
    ${leader(330, 420, 326, 301)}
    <text x="330" y="458" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">rays of light</text>
    ${leader(566, 420, 560, 258)}
    <text x="580" y="458" font-family="${FONT}" font-size="34" font-weight="bold" fill="${KEY}" text-anchor="middle">shadow</text>
    <text x="420" y="530" font-family="${FONT}" font-size="28" font-weight="bold" fill="${MUTED}" text-anchor="middle">not to scale: the real Moon is much further away</text>
  </svg>`,
  TOTAL_PARTIAL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('earth', earthPic, 16, 84, 376, 376)}
    ${photo('total', totalPic, 456, 16, 368, 214)}
    ${crop('partial', partialPic, 456, 292, 368, 214, 456, 174, 368)}
    <path d="M 224 174 L 452 122" stroke="#ffd400" stroke-width="6"/><circle cx="224" cy="174" r="9" fill="#ffd400" stroke="${INK}" stroke-width="2.5"/>
    <path d="M 270 216 L 452 396" stroke="#ffd400" stroke-width="6"/><circle cx="270" cy="216" r="9" fill="#ffd400" stroke="${INK}" stroke-width="2.5"/>
    <text x="640" y="268" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">from the dark middle</text>
    <text x="640" y="544" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">from the pale edge</text>
    <text x="204" y="500" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">the Moon’s shadow</text>
    <text x="204" y="536" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">on the Earth, 2017</text>
  </svg>`,
  GLASSES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${photo('glasses', glassesPic, 16, 16, 808, 478)}
    <text x="420" y="538" font-family="${FONT}" font-size="32" font-weight="bold" fill="${KEY}" text-anchor="middle">astronauts with eclipse glasses, 2024</text>
  </svg>`,

  // ── Darken the Moon ───────────────────────────────────────────────────────
  SWAP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 440" class="w-full h-full">
    ${plate(1160, 440)}
    ${box('swap', 10, 10, 1140, 420, `<rect x="10" y="10" width="1140" height="420" fill="${SPACE}"/>${stars(250, 20, 890, 400, 60)}${sunBall(96, 214, 152)}${earthSide(620, 214, 92)}${moonBall(960, 214, 34)}`)}
    <text x="112" y="230" font-family="${FONT}" font-size="46" font-weight="bold" fill="${INK}" text-anchor="middle">Sun</text>
    <text x="620" y="364" font-family="${FONT}" font-size="46" font-weight="bold" fill="#ffffff" text-anchor="middle">Earth</text>
    <text x="960" y="314" font-family="${FONT}" font-size="46" font-weight="bold" fill="#ffffff" text-anchor="middle">Moon</text>
    <text x="1062" y="260" font-family="${FONT}" font-size="130" font-weight="bold" fill="${SUN}" text-anchor="middle">?</text>
  </svg>`,
  LUNAR_LINE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    ${plate(840, 560)}
    ${box('lunar', 8, 14, 824, 248, `<path d="${LU_SH.darkPath(392)}" fill="${GREY_DARK}"/>${LU_SH.edges(392).filter((_, i) => i % 2 === 0).map(([x1, y1, x2, y2]) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${RAYS}" stroke-width="4"/>${head(x1, y1, x2, y2, 0.3)}`).join('')}${sunBall(LU.sun.x, LU.sun.y, LU.sun.r, { glow: false })}${earthSide(LU.earth.x, LU.earth.y, LU.earth.r)}<circle cx="${LU.moon.x}" cy="${LU.moon.y}" r="${LU.moon.r}" fill="${RED}" stroke="${INK}" stroke-width="3"/>`)}
    <text x="50" y="150" font-family="${FONT}" font-size="34" font-weight="bold" fill="${INK}" text-anchor="middle">Sun</text>
    <text x="440" y="250" font-family="${FONT}" font-size="34" font-weight="bold" fill="${INK}" text-anchor="middle">Earth</text>
    <text x="770" y="150" font-family="${FONT}" font-size="34" font-weight="bold" fill="#ffffff" text-anchor="middle">Moon</text>
    <text x="700" y="250" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">Earth’s shadow</text>
    ${crop('bite', bitePic, 16, 274, 396, 226, 72, 262, 284)}
    ${crop('red', redPic, 428, 274, 396, 226, 494, 252, 264)}
    <text x="214" y="540" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">partial: a part of it</text>
    <text x="626" y="540" font-family="${FONT}" font-size="30" font-weight="bold" fill="${KEY}" text-anchor="middle">total: all of it</text>
  </svg>`,
}
