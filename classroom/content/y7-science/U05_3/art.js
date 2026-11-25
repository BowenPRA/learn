// content/y7-science/U05_3/art.js
// The pictures of 5.3 Metal mixtures, as SVG strings. It re-exports 5.2's art
// (and through it 5.1's and 3.5's: the hammer, the key, the nail, the spoon,
// the thermometer, the colours, plate, leader, arrow) and adds atoms and the
// things this lesson needs. Flat pale fills, dark ink outlines, NO text:
// labels are written out literally where a picture is used, so
// `npm run audit:svg` can measure them.
//
// Each object is drawn about its own centre (0, 0) and placed with (x, y, s).
//
//   atom           one atom: a flat circle with a glint
//   rows           close-packed rows of atoms (the book's metal), as a list
//                  of { x, y, r, fill }; `big` swaps some for bigger atoms and
//                  pushes their neighbours aside, as an alloy's rows are
//   drawAtoms      turns that list into SVG
//   ring           a gold ring seen from the front; { bent } after a week
//   drum           a Đông Sơn bronze drum, side-on (for the game)
//   glasses        a pair of glasses; { bent } twisted out of shape
//   basketball     a basketball
//   wire           a cut wire: plastic outside, copper inside
//   plane          a plane seen from the side
//   dish           a shallow dish of soapy water, seen from the side

import {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE,
  COPPER, COPPER_DARK, IRON, STEEL, at, sparkle, hammer, spoon, flame, mark, key, nail, thermo, coin,
} from '../U05_2/art.js'

export {
  INK, KEY, MUTED, RED, GOLD, BLUE, GREEN, TEAL, PURPLE, f1, arrow, leader, plate, FONT, RULE,
  COPPER, COPPER_DARK, IRON, STEEL, at, sparkle, hammer, spoon, flame, mark, key, nail, thermo, coin,
}

// Atom colours. Copper and gold are warm, tin and aluminium silvery, carbon dark.
export const CU = '#e7a272'
export const SN = '#bccad6'
export const FE = '#a9b3bc'
export const CARBON = '#4a4f55'
export const AU = '#f2c94c'
export const AU_DARK = '#b8901a'
export const AL = '#dde4ea'
export const MG = '#b5dca8'

/** One atom: a flat circle, dark outline, a small white glint. */
export const atom = (x, y, r, fill) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${r > 14 ? 3 : 2.5}"/>` +
  (r > 10 ? `<path d="M ${f1(x - r * 0.5)} ${f1(y - r * 0.15)} A ${f1(r * 0.55)} ${f1(r * 0.55)} 0 0 1 ${f1(x - r * 0.1)} ${f1(y - r * 0.55)}" fill="none" stroke="#ffffff" stroke-width="${Math.max(2, f1(r * 0.14))}" stroke-linecap="round" opacity="0.85"/>` : '')

/**
 * Close-packed rows of atoms, the top-left atom's centre at (x0, y0).
 * Odd rows sit half an atom to the right, as in the book (page 163).
 * `big` is a list of [row, col, r, fill]: those atoms become bigger (or
 * smaller) ones, and the atoms around a bigger one are pushed aside until no
 * two overlap. That push is the "disrupted" pattern.
 */
export const rows = (x0, y0, nRows, nCols, r, fill, big = []) => {
  const d = r * 2 + 2
  const dy = d * 0.866
  const pts = []
  for (let i = 0; i < nRows; i++) {
    for (let j = 0; j < nCols; j++) {
      pts.push({ i, j, x: x0 + j * d + (i % 2) * (d / 2), y: y0 + i * dy, r, fill })
    }
  }
  const fixed = new Set()
  for (const [bi, bj, br, bf] of big) {
    const b = pts.find((p) => p.i === bi && p.j === bj)
    if (!b) continue
    b.r = br
    b.fill = bf
    fixed.add(b)
  }
  // Push overlapping atoms apart a little at a time until none overlap. The
  // big atoms stay put; everything else gives way.
  for (let pass = 0; pass < 40; pass++) {
    let moved = false
    for (let a = 0; a < pts.length; a++) {
      for (let b = a + 1; b < pts.length; b++) {
        const p = pts[a], q = pts[b]
        const dx = q.x - p.x, ddy = q.y - p.y
        const dist = Math.hypot(dx, ddy) || 1
        const need = p.r + q.r + 1.5
        if (dist >= need) continue
        moved = true
        const push = need - dist
        const pFix = fixed.has(p), qFix = fixed.has(q)
        const kp = pFix ? 0 : qFix ? 1 : 0.5
        const kq = qFix ? 0 : pFix ? 1 : 0.5
        p.x -= (dx / dist) * push * kp
        p.y -= (ddy / dist) * push * kp
        q.x += (dx / dist) * push * kq
        q.y += (ddy / dist) * push * kq
      }
    }
    if (!moved) break
  }
  return pts
}

/** The atoms from `rows`, as SVG. */
export const drawAtoms = (pts) => pts.map((p) => atom(p.x, p.y, p.r, p.fill)).join('')

/** A gold ring seen from the front, about 120 across. `bent` squashes and scratches it. */
export const ring = (x, y, s = 1, { bent = false, fill = AU } = {}) => at(x, y, s, bent
  ? `<path d="M -58 -6 Q -50 -52 6 -46 Q 46 -40 56 -8 Q 64 26 30 44 Q -10 60 -44 40 Q -66 24 -58 -6 Z
       M -36 -4 Q -30 -28 4 -26 Q 32 -22 36 -4 Q 40 18 20 26 Q -8 36 -26 24 Q -40 14 -36 -4 Z" fill="${fill}" fill-rule="evenodd" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
     <path d="M -50 -20 l 14 6 M 30 -40 l 10 10 M 44 18 l 12 -4 M -30 44 l 8 -10 M -52 10 l 12 2" stroke="${AU_DARK}" stroke-width="3" stroke-linecap="round"/>`
  : `<circle cx="0" cy="0" r="58" fill="${fill}" stroke="${INK}" stroke-width="4"/>
     <circle cx="0" cy="0" r="38" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
     <path d="M -44 -18 A 48 48 0 0 1 -14 -46" fill="none" stroke="#fff6c8" stroke-width="7" stroke-linecap="round"/>`)

/** A Đông Sơn bronze drum, side-on, about 200 wide and 150 tall. */
export const drum = (x, y, s = 1) => at(x, y, s, `
  <path d="M -100 -60 Q -112 -32 -84 -12 Q -64 6 -66 30 Q -70 58 -84 74 H 84 Q 70 58 66 30 Q 64 6 84 -12 Q 112 -32 100 -60 Z" fill="#9a8a5a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-60" rx="100" ry="16" fill="#b5a26a" stroke="${INK}" stroke-width="4"/>
  <path d="M -16 -62 l 16 -6 l 16 6 l -16 6 Z" fill="#7d6f45"/>
  <path d="M -94 -40 H 94 M -74 40 H 74 M -78 56 H 78" stroke="#6f6440" stroke-width="3"/>
  <path d="M -88 -24 Q -110 -8 -92 8" fill="none" stroke="${INK}" stroke-width="4"/>
  <path d="M 88 -24 Q 110 -8 92 8" fill="none" stroke="${INK}" stroke-width="4"/>`)

/** A pair of glasses, front view, about 220 wide. `bent` twists the bridge and one arm. */
export const glasses = (x, y, s = 1, { bent = false } = {}) => at(x, y, s, bent
  ? `<g transform="rotate(-14)">
       <ellipse cx="-56" cy="6" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${INK}" stroke-width="6"/>
     </g>
     <g transform="rotate(22 40 0)">
       <ellipse cx="58" cy="-4" rx="44" ry="34" fill="#e8f4fb" fill-opacity="0.6" stroke="${INK}" stroke-width="6"/>
     </g>
     <path d="M -12 -12 Q 2 -40 14 -12" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -100 -12 Q -120 -30 -112 -60 Q -104 -80 -126 -92" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
     <path d="M 100 -24 L 126 -8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
  : `<ellipse cx="-58" cy="0" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${INK}" stroke-width="6"/>
     <ellipse cx="58" cy="0" rx="46" ry="36" fill="#e8f4fb" fill-opacity="0.6" stroke="${INK}" stroke-width="6"/>
     <path d="M -12 -8 Q 0 -22 12 -8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -104 -8 L -124 -14 M 104 -8 L 124 -14" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
     <path d="M -80 -20 Q -72 -28 -60 -28 M 36 -20 Q 44 -28 56 -28" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`)

/** A basketball, about 90 across. */
export const basketball = (x, y, s = 1) => at(x, y, s, `
  <circle cx="0" cy="0" r="44" fill="#e8823a" stroke="${INK}" stroke-width="4"/>
  <path d="M -44 0 H 44 M 0 -44 V 44 M -30 -32 Q -6 0 -30 32 M 30 -32 Q 6 0 30 32" fill="none" stroke="${INK}" stroke-width="3"/>`)

/** A cut wire, about 230 long: plastic outside, copper strands out of its right end. */
export const wire = (x, y, s = 1) => at(x, y, s, `
  <rect x="-116" y="-26" width="180" height="52" rx="24" fill="#eef3f7" stroke="${INK}" stroke-width="4"/>
  <path d="M -102 -12 H 48" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  ${[-16, -8, 0, 8, 16].map((dy) => `<path d="M 60 ${dy * 0.7} Q 88 ${dy} 114 ${f1(dy * 1.9)}" fill="none" stroke="${COPPER}" stroke-width="6" stroke-linecap="round"/>`).join('')}
  <ellipse cx="64" cy="0" rx="8" ry="22" fill="#d4dde5" stroke="${INK}" stroke-width="3"/>`)

/** A plane seen from the side, nose to the right, about 260 long. */
export const plane = (x, y, s = 1) => at(x, y, s, `
  <path d="M -96 -52 L -70 -52 L -40 -14 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M -124 -8 Q -124 -20 -104 -20 H 96 Q 132 -18 134 0 Q 132 18 96 20 H -104 Q -124 20 -124 8 Z" fill="${AL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -20 6 L 40 6 L -6 54 L -30 54 Z" fill="#b7c3cd" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M 106 -12 Q 120 -10 124 -2 H 104 Z" fill="${BLUE}"/>
  ${[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((wx) => `<circle cx="${wx}" cy="-6" r="3.5" fill="${BLUE}"/>`).join('')}`)

/** A shallow dish of soapy water seen from the side and a little above; about 360 wide. */
export const dish = (x, y, s = 1) => at(x, y, s, `
  <path d="M -180 0 V 40 Q -180 64 0 64 Q 180 64 180 40 V 0" fill="#e2f2f6" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="0" cy="0" rx="180" ry="40" fill="#cfe9f2" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="0" cy="6" rx="164" ry="32" fill="none" stroke="#9ccfe0" stroke-width="3"/>`)
