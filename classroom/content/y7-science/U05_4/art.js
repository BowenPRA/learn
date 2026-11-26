// content/y7-science/U05_4/art.js
// The pictures of 5.4 Separating mixtures, as SVG strings. It re-exports 5.3's
// art (and through it 5.2's, 5.1's and 3.5's: the colours, plate, leader,
// arrow, flame, the magnet) and adds the laboratory things this lesson needs.
// Flat pale fills, dark ink outlines, NO text: labels are written out
// literally where a picture is used, so `npm run audit:svg` can measure them.
//
// Each object is drawn about its own centre (0, 0) and placed with (x, y, s),
// unless its comment says otherwise.
//
//   beaker         a glass beaker with a spout; { fill, level, sand }
//   flask          a conical flask, its base at y = 0; { fill, level }
//   funnel         a filter funnel with a folded filter paper in it, its stem
//                  ending at y = 0; { sand, fill } what sits in the paper
//   basin          an evaporating basin; { fill, salt, spit }
//   tripodBurner   a tripod with a pipe clay triangle, a Bunsen burner under
//                  it, its feet at y = 0; { lit } — a basin sits at y = -168
//   goggles        safety glasses, front view
//   tongs          a pair of tongs, jaws to the left
//   sieve          a round kitchen sieve with a handle
//   pile           a heap of grains; colours and grain size given
//   potLid         a cooking pot on a burner; { lid, steam, drops }
//   pencil         a pencil, point down
//   sun            a small sun
//   grain          one grain of sand (an irregular stone)

import {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, flame, sparkle,
} from '../U05_3/art.js'
import { magnet, sulfur, IRON, SULFUR, SULFUR_DARK, STEEL } from '../U05_1/art.js'

export {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE, at, flame, sparkle,
  magnet, sulfur, IRON, SULFUR, SULFUR_DARK, STEEL,
}

// Colours of the lesson's mixtures.
export const GLASS = '#eef7fb'
export const WATER = '#cfe8f5'
export const WATER_EDGE = '#8cc4e0'
export const SALTY = '#d9ecf5'
export const SAND = '#e3c48f'
export const SAND_DARK = '#b8955a'
export const DYE = '#e0475a'
export const DYE_PALE = '#f6b8c0'
export const COPPER_SULFATE = '#5fa8de'
export const SALT_GRAIN = '#ffffff'
export const CARBON_BLACK = '#3a3d42'
export const RICE = '#f7f1e1'
export const PEA = '#7cbf4a'
export const PAPER = '#fbfaf5'

// A simple seeded random, so every drawing is the same on every load.
export const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

/** One grain of sand: an irregular rounded stone about 2r across. */
export const grain = (x, y, r, fill = SAND, rot = 0) => `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})" d="M ${-r} ${f1(-r * 0.2)} Q ${f1(-r * 0.9)} ${-r} ${f1(-r * 0.1)} ${f1(-r * 0.95)} Q ${f1(r * 0.8)} ${f1(-r * 0.9)} ${r} ${f1(-r * 0.1)} Q ${f1(r * 1.05)} ${f1(r * 0.8)} ${f1(r * 0.1)} ${f1(r * 0.9)} Q ${f1(-r * 0.9)} ${f1(r * 0.95)} ${-r} ${f1(-r * 0.2)} Z" fill="${fill}" stroke="${INK}" stroke-width="${r > 10 ? 2.5 : 1.5}" stroke-linejoin="round"/>`

/**
 * A glass beaker with a spout, about 160 wide and 180 tall, centre (0, 0).
 * `level` 0..1 is how full it is; `sand` puts sand on the bottom.
 */
export const beaker = (x, y, s = 1, { fill = WATER, level = 0.6, sand = false, edge = WATER_EDGE } = {}) => {
  const top = -90, bottom = 90, half = 76
  const ly = f1(bottom - (bottom - top - 16) * level)
  const rnd = seeded(11)
  const sandBits = sand
    ? `<path d="M ${-half + 6} ${bottom - 6} Q 0 ${bottom - 34} ${half - 6} ${bottom - 6} Z" fill="${SAND}" stroke="${SAND_DARK}" stroke-width="2"/>` +
      Array.from({ length: 14 }, () => `<circle cx="${f1(-half + 16 + rnd() * (half * 2 - 32))}" cy="${f1(bottom - 8 - rnd() * 14)}" r="2.5" fill="${SAND_DARK}"/>`).join('')
    : ''
  return at(x, y, s, `
    ${level > 0 ? `<path d="M ${-half} ${ly} H ${half} V ${bottom - 8} Q ${half} ${bottom} ${half - 8} ${bottom} H ${-half + 8} Q ${-half} ${bottom} ${-half} ${bottom - 8} Z" fill="${fill}"/>
    <line x1="${-half}" y1="${ly}" x2="${half}" y2="${ly}" stroke="${edge}" stroke-width="3"/>` : ''}
    ${sandBits}
    <path d="M ${-half - 14} ${top - 4} Q ${-half} ${top} ${-half} ${top + 14} V ${bottom - 8} Q ${-half} ${bottom} ${-half + 8} ${bottom} H ${half - 8} Q ${half} ${bottom} ${half} ${bottom - 8} V ${top}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M ${-half + 14} ${top + 22} V ${bottom - 22}" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
    ${[0.25, 0.5, 0.75].map((k) => `<line x1="${half - 26}" y1="${f1(bottom - (bottom - top) * k)}" x2="${half}" y2="${f1(bottom - (bottom - top) * k)}" stroke="${MUTED}" stroke-width="2.5"/>`).join('')}`)
}

/**
 * A conical flask, its base centred at (x, y): about 170 wide and 230 tall.
 * `level` 0..1 is how full the cone is.
 */
export const flask = (x, y, s = 1, { fill = WATER, level = 0.25, edge = WATER_EDGE } = {}) => {
  // The cone: neck from y -230 to -150, 26 wide each side; base 85 each side.
  const yAt = (h) => -h
  const halfAt = (h) => (h <= 150 ? 85 - (59 * h) / 150 : 26)
  const lh = f1(150 * level)
  const lw = f1(halfAt(lh))
  return at(x, y, s, `
    ${level > 0 ? `<path d="M ${-lw} ${yAt(lh)} H ${lw} L 85 -8 Q 86 0 78 0 H -78 Q -86 0 -85 -8 Z" fill="${fill}"/>
    <line x1="${-lw}" y1="${yAt(lh)}" x2="${lw}" y2="${yAt(lh)}" stroke="${edge}" stroke-width="3"/>` : ''}
    <path d="M -26 -230 V -150 L -85 -8 Q -86 0 -78 0 H 78 Q 86 0 85 -8 L 26 -150 V -230" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -34 -236 H 34" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -50 -60 L -26 -120" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`)
}

/**
 * A filter funnel holding a folded filter paper. The tip of its stem is at
 * (x, y); the rim is 150 wide, 200 above the tip. `sand` puts wet sand in the
 * paper (or a colour: another solid), `fill` some liquid above it.
 */
export const funnel = (x, y, s = 1, { sand = false, fill = null } = {}) => {
  const rnd = seeded(5)
  // `sand` is true for sand, or a colour for another solid (black carbon)
  const solid = typeof sand === 'string' ? sand : SAND
  const dots = typeof sand === 'string' ? '#1f2226' : SAND_DARK
  const sandBits = sand
    ? `<path d="M -40 -150 Q 0 -160 40 -150 L 8 -112 Q 0 -106 -8 -112 Z" fill="${solid}" stroke="${dots}" stroke-width="2"/>` +
      Array.from({ length: 10 }, () => `<circle cx="${f1(-22 + rnd() * 44)}" cy="${f1(-148 + rnd() * 26)}" r="2.5" fill="${dots}"/>`).join('')
    : ''
  const liquid = fill ? `<path d="M -54 -172 Q 0 -180 54 -172 L 40 -150 Q 0 -160 -40 -150 Z" fill="${fill}"/>` : ''
  return at(x, y, s, `
    <path d="M -75 -200 L -12 -104 V 0 M 75 -200 L 12 -104 V 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -12 0 H 12" stroke="${INK}" stroke-width="4"/>
    <path d="M -64 -196 L 0 -104 L 64 -196 Z" fill="${PAPER}" stroke="#b9b4a4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -64 -196 L 0 -104 L 18 -196" fill="none" stroke="#d6d1c2" stroke-width="2"/>
    ${liquid}${sandBits}
    <ellipse cx="0" cy="-200" rx="75" ry="10" fill="none" stroke="${INK}" stroke-width="5"/>`)
}

/**
 * An evaporating basin, about 200 wide and 70 tall, centre (0, 0).
 * `salt` leaves white crystals in it; `spit` throws drops out of it.
 */
export const basin = (x, y, s = 1, { fill = SALTY, salt = false, spit = false, level = 0.5 } = {}) => {
  const rnd = seeded(3)
  const crystals = salt
    ? Array.from({ length: 18 }, () => {
      const cx = f1(-60 + rnd() * 120), cy = f1(14 + rnd() * 12), r = f1(4 + rnd() * 4)
      return `<rect x="${f1(cx - r)}" y="${f1(cy - r)}" width="${f1(r * 2)}" height="${f1(r * 2)}" fill="${SALT_GRAIN}" stroke="${MUTED}" stroke-width="1.5" transform="rotate(${Math.round(rnd() * 40)} ${cx} ${cy})"/>`
    }).join('')
    : ''
  const drops = spit
    ? [[-50, -54, 7], [-16, -78, 6], [24, -66, 7], [60, -46, 5], [4, -100, 5]].map(([dx, dy, r]) =>
      `<path d="M ${dx} ${dy - r * 1.6} Q ${dx + r} ${dy} ${dx} ${dy + r} Q ${dx - r} ${dy} ${dx} ${dy - r * 1.6} Z" fill="${WATER}" stroke="${BLUE}" stroke-width="2"/>`).join('') +
      `<path d="M -36 -24 l -10 -14 M 0 -30 v -18 M 36 -24 l 10 -14" stroke="${BLUE}" stroke-width="3" stroke-linecap="round"/>`
    : ''
  const ly = f1(-6 + 30 * (1 - level))
  return at(x, y, s, `
    <path d="M -100 -12 Q -96 40 0 40 Q 96 40 100 -12 Z" fill="#ffffff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${level > 0 && !salt ? `<path d="M ${f1(-92 + 20 * (1 - level))} ${ly} Q 0 ${f1(ly + 4)} ${f1(92 - 20 * (1 - level))} ${ly} Q 80 34 0 34 Q -80 34 ${f1(-92 + 20 * (1 - level))} ${ly} Z" fill="${fill}"/>` : ''}
    ${crystals}
    <ellipse cx="0" cy="-12" rx="100" ry="12" fill="none" stroke="${INK}" stroke-width="5"/>
    <path d="M 100 -12 l 16 -8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    ${drops}`)
}

/**
 * A tripod with a pipe clay triangle on top and a Bunsen burner under it.
 * Its feet stand on y = 0 at x; the top of the triangle is at y = -170, so a
 * basin drawn by `basin` sits on it at (x, y - 186).
 */
export const tripodBurner = (x, y, s = 1, { lit = true } = {}) => at(x, y, s, `
  <path d="M -110 -170 H 110" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <path d="M -96 -168 L -128 0 M 96 -168 L 128 0 M 0 -168 L 0 -150" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M -74 -178 L 74 -178 L 0 -164 Z" fill="none" stroke="#c9b7a2" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -74 -178 L 74 -178" stroke="#e6d7c6" stroke-width="4"/>
  ${lit ? flame(0, -82, 74, '#5b9bd5') : ''}
  <rect x="-13" y="-82" width="26" height="72" rx="3" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>
  <rect x="-16" y="-58" width="32" height="12" fill="#9aa5ae" stroke="${INK}" stroke-width="3"/>
  <path d="M -48 0 Q -48 -14 -34 -14 H 34 Q 48 -14 48 0 Z" fill="${MUTED}" stroke="${INK}" stroke-width="4"/>
  <path d="M 48 -6 Q 86 -6 120 -18" fill="none" stroke="#e8823a" stroke-width="10" stroke-linecap="round"/>`)

/** Safety glasses, front view, about 200 wide. */
export const goggles = (x, y, s = 1) => at(x, y, s, `
  <path d="M -100 -6 Q -100 -36 -60 -36 H 60 Q 100 -36 100 -6 V 10 Q 100 34 70 34 Q 40 34 26 14 Q 14 2 0 2 Q -14 2 -26 14 Q -40 34 -70 34 Q -100 34 -100 10 Z" fill="#d8eefa" fill-opacity="0.8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -84 -18 Q -70 -26 -50 -24 M 30 -24 Q 52 -26 70 -18" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  <path d="M -100 -4 L -122 -10 M 100 -4 L 122 -10" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`)

/** A pair of tongs, jaws to the left, about 220 long. */
export const tongs = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})">
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${MUTED}" stroke-width="9" stroke-linecap="round"/>
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
  <circle cx="112" cy="0" r="9" fill="${MUTED}" stroke="${INK}" stroke-width="3"/></g>`)

/** A round kitchen sieve with a handle to the right, about 240 wide. */
export const sieve = (x, y, s = 1) => {
  const mesh = []
  for (let k = -70; k <= 70; k += 14) mesh.push(`<line x1="${k}" y1="-6" x2="${f1(k * 0.92)}" y2="${f1(38 - Math.abs(k) * 0.26)}" stroke="#9aa5ae" stroke-width="2"/>`)
  for (let k = 4; k <= 34; k += 10) mesh.push(`<path d="M ${f1(-80 + k * 0.7)} ${k} Q 0 ${k + 10} ${f1(80 - k * 0.7)} ${k}" fill="none" stroke="#9aa5ae" stroke-width="2"/>`)
  return at(x, y, s, `
    <path d="M -84 -6 Q -80 46 0 48 Q 80 46 84 -6 Z" fill="#f4f6f8" stroke="${INK}" stroke-width="4"/>
    ${mesh.join('')}
    <ellipse cx="0" cy="-6" rx="84" ry="14" fill="none" stroke="${INK}" stroke-width="5"/>
    <path d="M 84 -8 H 150" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M 84 -8 H 150" stroke="${MUTED}" stroke-width="5" stroke-linecap="round"/>`)
}

/**
 * A heap of grains on a surface: `kinds` is a list of [fill, r, count]; the
 * heap is about 2w wide and h tall, its base on y = 0.
 */
export const pile = (x, y, s = 1, kinds = [[SAND, 5, 40]], { w = 90, h = 50, seed = 7, shape = 'round' } = {}) => {
  const rnd = seeded(seed)
  const bits = []
  for (const [fill, r, count] of kinds) {
    for (let i = 0; i < count; i++) {
      const u = rnd() * 2 - 1
      const top = h * (1 - u * u)
      const px = f1(u * w), py = f1(-r - rnd() * Math.max(0, top - r * 2))
      bits.push({ px, py, fill, r, z: rnd() })
    }
  }
  bits.sort((a, b) => a.z - b.z)
  return at(x, y, s, bits.map((b) => shape === 'grain'
    ? grain(b.px, b.py, b.r, b.fill, Math.round(b.z * 180))
    : (b.fill === PEA || b.r >= 7
      ? `<circle cx="${b.px}" cy="${b.py}" r="${b.r}" fill="${b.fill}" stroke="${INK}" stroke-width="2"/>`
      : `<ellipse cx="${b.px}" cy="${b.py}" rx="${b.r}" ry="${f1(b.r * 0.55)}" fill="${b.fill}" stroke="${INK}" stroke-width="1.5" transform="rotate(${Math.round(b.z * 180)} ${b.px} ${b.py})"/>`)).join(''))
}

/** A pencil, point down, about 170 long, centre (0, 0). */
export const pencil = (x, y, s = 1, rot = 0) => at(x, y, s, `<g transform="rotate(${rot})">
  <rect x="-10" y="-84" width="20" height="130" fill="${GOLD}" stroke="${INK}" stroke-width="3.5"/>
  <rect x="-10" y="-96" width="20" height="14" fill="#f29aa0" stroke="${INK}" stroke-width="3"/>
  <path d="M -10 46 L 0 80 L 10 46 Z" fill="#f2d7b0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M -3 70 L 0 80 L 3 70 Z" fill="${INK}"/></g>`)

/** A small sun, radius r. */
export const sun = (x, y, r = 30) => `<g>${Array.from({ length: 10 }, (_, i) => {
  const a = (i * Math.PI) / 5
  return `<line x1="${f1(x + Math.cos(a) * (r + 8))}" y1="${f1(y + Math.sin(a) * (r + 8))}" x2="${f1(x + Math.cos(a) * (r + 22))}" y2="${f1(y + Math.sin(a) * (r + 22))}" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>`
}).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd45c" stroke="${GOLD}" stroke-width="4"/></g>`

/**
 * A cooking pot on a gas ring, centre of its base at (0, 0): about 230 wide.
 * `lid`: 'on' | 'off' | false; `steam` puffs above; `soup` the colour inside.
 */
export const pot = (x, y, s = 1, { lid = false, steam = false, soup = DYE, lit = true } = {}) => at(x, y, s, `
  ${lit ? [-50, -18, 18, 50].map((dx) => flame(dx, 34, 34, '#5b9bd5')).join('') : ''}
  <rect x="-90" y="34" width="180" height="16" rx="5" fill="${MUTED}" stroke="${INK}" stroke-width="3"/>
  <path d="M -96 -110 V -4 Q -96 22 -70 22 H 70 Q 96 22 96 -4 V -110" fill="#c3c9d1" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -96 -88 H -120 M 96 -88 H 120" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  ${lid !== 'on' ? `<ellipse cx="0" cy="-110" rx="96" ry="16" fill="${soup}" stroke="${INK}" stroke-width="5"/>` : ''}
  <path d="M -80 -60 V 0" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  ${lid === 'on' ? `<path d="M -104 -112 Q 0 -150 104 -112 Z" fill="#b2bac3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-16" y="-150" width="32" height="14" rx="6" fill="${INK}"/>` : ''}
  ${steam ? [[-60, -150], [10, -176], [70, -150]].map(([sx, sy]) => `<path d="M ${sx} ${sy} q -14 -16 0 -32 q 14 -16 0 -32" fill="none" stroke="#b9c4cd" stroke-width="7" stroke-linecap="round"/>`).join('') : ''}`)

/**
 * A pot lid held up, seen from below so its underside shows: drops of clear
 * water hang from it. About 210 wide, centre (0, 0).
 */
export const lidDrops = (x, y, s = 1) => at(x, y, s, `
  <path d="M -104 0 Q 0 -40 104 0 Q 0 22 -104 0 Z" fill="#b2bac3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <rect x="-16" y="-38" width="32" height="14" rx="6" fill="${INK}"/>
  ${[-76, -48, -18, 12, 42, 72].map((dx, i) => {
    const dy = 10 + (i % 2) * 6
    return `<path d="M ${dx} ${dy} Q ${dx + 8} ${dy + 14} ${dx} ${dy + 20} Q ${dx - 8} ${dy + 14} ${dx} ${dy} Z" fill="${GLASS}" stroke="${BLUE}" stroke-width="2.5"/>`
  }).join('')}`)
