// content/y7-science/U06_2/places.js
// The eight places of Echo or No Echo? (game.jsx), each drawn in a 440 × 230 box
// at (0, 0), with Mr Bowen in it about to clap. No text. Hard, bare places are
// grey, white or rock; soft places are full of cloth, so the class can read the
// answer off the picture.
import { INK, SKY, GRASS, seeded, f1, tiles, curtain } from './art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'

const S = 0.44
const him = (x, floor, s = S) => mrBowenSvg({ x, y: floor - 268 * s, scale: s, handLeft: [-20, 112], handRight: [20, 112] })
const box = (fill) => `<rect width="440" height="230" fill="${fill}"/>`

const cave = `${box('#3b332c')}
  <path d="M 30 230 Q 20 120 80 70 Q 150 16 240 26 Q 350 34 392 110 Q 414 160 408 230 Z" fill="#6d5f51"/>
  <path d="M 118 230 Q 112 150 160 112 Q 214 76 272 104 Q 326 134 322 230 Z" fill="#8d7c69"/>
  <path d="M 84 66 L 98 128 L 114 52 Z M 140 36 L 152 84 L 168 30 Z M 214 24 L 226 96 L 242 26 Z M 288 32 L 300 80 L 314 42 Z M 344 56 L 356 122 L 372 84 Z" fill="#584b3f" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M 52 214 L 70 142 L 92 214 Z M 340 214 L 362 128 L 388 214 Z M 306 216 L 318 176 L 332 216 Z" fill="#a18e78" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M 0 208 Q 110 196 220 206 T 440 204 V 230 H 0 Z" fill="#4c4138" stroke="${INK}" stroke-width="3"/>
  ${him(216, 212)}`

const bedroom = `${box('#fbeedd')}
  <rect y="186" width="440" height="44" fill="#d8a86c"/><line x1="0" y1="186" x2="440" y2="186" stroke="${INK}" stroke-width="3"/>
  <rect x="176" y="40" width="92" height="76" fill="#cfeaf5" stroke="${INK}" stroke-width="3"/>
  ${curtain(140, 26, 52, 142, 13)}${curtain(252, 26, 52, 142, 13)}
  <path d="M 128 24 H 316" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="120" cy="208" rx="112" ry="16" fill="#b0483f" stroke="${INK}" stroke-width="2.5"/>
  <rect x="396" y="86" width="16" height="120" rx="4" fill="#8a5a2b" stroke="${INK}" stroke-width="3"/>
  <rect x="236" y="150" width="166" height="46" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <path d="M 236 162 Q 236 142 256 142 H 340 V 204 H 236 Z" fill="#5b8fd0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M 252 154 q 40 14 78 0 M 252 176 q 40 14 78 0" fill="none" stroke="#3f6fae" stroke-width="3"/>
  <rect x="344" y="122" width="50" height="32" rx="13" fill="#fdf6e9" stroke="${INK}" stroke-width="3"/>
  ${him(92, 214)}`

const pool = `${box('#ffffff')}
  ${tiles(0, 0, 440, 166, 28)}
  <path d="M 0 166 H 440 L 440 230 H 0 Z" fill="#dfeaf0" stroke="${INK}" stroke-width="3"/>
  <path d="M 150 178 H 420 L 440 230 H 120 Z" fill="#b9d9e8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M 158 184 H 414 L 418 196 H 150 Z" fill="#93bdd2"/>
  <path d="M 206 196 L 190 230 M 284 196 L 282 230 M 362 196 L 376 230" stroke="#ffffff" stroke-width="4"/>
  <path d="M 386 146 V 198 M 406 146 V 198 M 386 160 H 406 M 386 174 H 406 M 386 188 H 406 M 386 148 q 0 -14 -12 -14 M 406 148 q 0 -14 12 -14" fill="none" stroke="#7b8792" stroke-width="4.5" stroke-linecap="round"/>
  ${him(74, 218)}`

const stars = () => { const r = seeded(4); return Array.from({ length: 26 }, () => `<circle cx="${f1(r() * 440)}" cy="${f1(r() * 130)}" r="1.8" fill="#fff"/>`).join('') }
const moon = `${box('#0b0f1a')}${stars()}
  <circle cx="96" cy="50" r="27" fill="#2f77b8" stroke="#dcecf6" stroke-width="2"/><path d="M 78 40 q 12 -12 24 -4 q 2 12 -10 14 q -14 4 -14 -10 M 100 60 q 12 -8 18 0 q -4 12 -14 10 Z" fill="#6fae5a"/>
  <path d="M 292 196 L 300 40 Q 340 18 372 34 Q 410 20 440 40 V 230 H 292 Z" fill="#9b9da1" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M 330 64 q 10 40 -4 84 M 378 60 q -8 46 6 92 M 414 76 q 8 30 -2 60" fill="none" stroke="#74777c" stroke-width="4" stroke-linecap="round"/>
  <path d="M 0 194 Q 120 180 240 194 T 440 192 V 230 H 0 Z" fill="#c3c5c8" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="62" cy="212" rx="34" ry="7" fill="#a3a6aa"/><ellipse cx="238" cy="216" rx="24" ry="5" fill="#a3a6aa"/>
  ${him(170, 208)}
  <circle cx="170" cy="${f1(208 - 268 * S + 18)}" r="29" fill="#cfe8f7" fill-opacity="0.34" stroke="#eef6fb" stroke-width="4"/>`

const carpark = `${box('#d3d2cc')}
  <rect width="440" height="26" fill="#a9a8a1"/><path d="M 0 26 H 440 M 0 54 H 440" stroke="${INK}" stroke-width="3"/><rect y="27" width="440" height="26" fill="#bdbcb5"/>
  <rect y="172" width="440" height="58" fill="#9c9b95"/><path d="M 0 172 H 440" stroke="${INK}" stroke-width="3"/>
  ${[24, 208, 392].map((x) => `<rect x="${x}" y="54" width="34" height="138" fill="#e3e2dd" stroke="${INK}" stroke-width="3"/><path d="M ${x} 150 l 34 -14 v 14 l -34 14 Z M ${x} 178 l 34 -14 v 14 l -34 14 Z" fill="#f0b323"/>`).join('')}
  <path d="M 92 230 L 118 176 M 190 230 L 198 176 M 290 230 L 280 176 M 386 230 L 360 176" stroke="#ffffff" stroke-width="5"/>
  <path d="M 112 40 H 160 M 292 40 H 340" stroke="#fffbe0" stroke-width="8" stroke-linecap="round"/>
  ${him(142, 214)}`

const seat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -24 40 V -10 Q -24 -26 0 -26 Q 24 -26 24 -10 V 40 Z" fill="#b8323b" stroke="${INK}" stroke-width="3"/><path d="M -14 34 V -8 Q 0 -16 14 -8 V 34" fill="none" stroke="#8c222a" stroke-width="3"/></g>`
const cinema = `${box('#33262b')}
  <rect x="104" y="18" width="232" height="96" rx="4" fill="#f4f7fa" stroke="${INK}" stroke-width="3"/>
  <path d="M 104 92 Q 160 62 214 88 T 336 78 V 114 H 104 Z" fill="#9cc7a0"/><circle cx="296" cy="42" r="12" fill="#f0b323"/>
  ${curtain(12, 6, 92, 130, 15, '#a8303c', '#7a1f29')}${curtain(336, 6, 92, 130, 15, '#a8303c', '#7a1f29')}
  <rect y="136" width="440" height="94" fill="#6d2b34"/>
  ${[60, 114, 168, 222, 276, 330, 384].map((x) => seat(x, 150, 0.86)).join('')}
  ${[32, 90, 266, 324, 382, 428].map((x) => seat(x, 200, 1.02)).join('')}
  ${him(178, 226)}`

const field = `${box(SKY)}
  <path d="M 0 118 Q 60 84 130 108 Q 200 74 280 106 Q 360 82 440 112 V 130 H 0 Z" fill="#b9d6cc"/>
  <rect y="122" width="440" height="108" fill="${GRASS}"/>
  <path d="M 0 122 H 440" stroke="#6b9a4a" stroke-width="3"/>
  <path d="M 0 150 H 440 M 0 184 H 440 M 220 122 L 120 230 M 236 122 L 380 230" stroke="#8a6a3b" stroke-width="5"/>
  ${Array.from({ length: 44 }, (_, i) => { const x = (i * 71) % 432 + 4, y = 140 + ((i * 37) % 84); return `<path d="M ${x} ${y} l -4 -11 M ${x + 4} ${y} v -13 M ${x + 8} ${y} l 4 -11" stroke="#5f9140" stroke-width="2.4" stroke-linecap="round"/>` }).join('')}
  <circle cx="370" cy="42" r="19" fill="#f6c945"/>
  ${him(166, 218)}`

const tunnel = `${box('#b7c8a4')}
  <path d="M 0 230 V 96 Q 90 40 220 34 Q 350 40 440 96 V 230 Z" fill="#a8ada5" stroke="${INK}" stroke-width="3"/>
  <path d="M 68 230 V 150 A 152 116 0 0 1 372 150 V 230 Z" fill="#d6d5cf" stroke="${INK}" stroke-width="4"/>
  <path d="M 92 230 V 154 A 128 100 0 0 1 348 154 V 230 Z" fill="#5a5d61"/>
  <path d="M 140 230 V 166 A 80 64 0 0 1 300 166 V 230 Z" fill="#43464a"/>
  <path d="M 184 230 V 184 A 36 34 0 0 1 256 184 V 214 H 184 Z" fill="#e9f4fa"/>
  <path d="M 92 230 L 184 206 H 256 L 348 230 Z" fill="#7d8085"/><path d="M 220 228 V 220 M 220 214 V 209" stroke="#ffffff" stroke-width="4"/>
  <path d="M 128 114 l 18 -10 M 294 104 l 18 10 M 164 134 l 12 -7 M 264 127 l 12 7" stroke="#ffe9a8" stroke-width="6" stroke-linecap="round"/>
  ${him(154, 226, 0.4)}`

export const PLACES = { cave, bedroom, pool, moon, carpark, cinema, field, tunnel }
