// content/y7-math/U08_4/words.js
// The widgets' words in English, French and Hebrew, and the right-to-left
// handling Hebrew needs inside them (the same helpers as 7.2–8.1, copied from U08_2/words.js so this deck stands on its own). A widget sits in a left-to-right box even
// on a Hebrew slide (Media in src/components/layouts/primitives.jsx), so its
// stage never mirrors; only its Hebrew text turns right to left. Kept out of the
// component files so React's fast refresh still works there.
import { createElement } from 'react'
import { tr } from '../../../src/lib/lang.js'

/** One string in the deck's language: English, French or Hebrew. */
export const t = (lang, en, fr, he) => tr(lang, en, null, fr, he)

/** Pick from an [English, French, Hebrew] triple. */
export const pick3 = (lang, three) => t(lang, three[0], three[1], three[2])

/**
 * Props for an SVG <text>. In Hebrew the text runs right to left, and its
 * anchor flips so the label keeps the edge it has in English: a label that
 * starts at x in English ends at x in Hebrew, so it still begins at the same
 * left edge and never spills off the stage.
 */
export function svgText(lang, anchor = 'start') {
  if (lang !== 'he') return { textAnchor: anchor }
  const flip = { start: 'end', middle: 'middle', end: 'start' }
  return { textAnchor: flip[anchor], direction: 'rtl' }
}

/**
 * Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
 * Without it "1/2 + 1/4 = 3/4" is laid out as "3/4 = 1/4 + 1/2", and 1¾
 * prints its ¾ before the 1.
 */
export const ltr = (s) => `\u2066${s}\u2069`

/** A button label: Hebrew runs right to left inside the button. */
export const say = (lang, label) => (lang === 'he' ? createElement('span', { dir: 'rtl' }, label) : label)

/** A no-break space, for French before ? ! : ; */
export const NB = '\u00a0'

/** The shapes' names, as [English, French, Hebrew]. */
export const NAMES = {
  cube: ['Cube', 'Cube', 'קובייה'],
  cuboid: ['Cuboid', 'Pavé droit', 'תיבה'],
  triPrism: ['Triangular prism', 'Prisme triangulaire', 'מנסרה משולשת'],
  pentPrism: ['Pentagonal prism', 'Prisme pentagonal', 'מנסרה מחומשת'],
  squarePyramid: ['Square-based pyramid', 'Pyramide à base carrée', 'פירמידה מרובעת'],
  tetrahedron: ['Tetrahedron', 'Tétraèdre', 'טטרהדרון'],
  hexPyramid: ['Hexagonal pyramid', 'Pyramide hexagonale', 'פירמידה משושה'],
  cylinder: ['Cylinder', 'Cylindre', 'גליל'],
  cone: ['Cone', 'Cône', 'חרוט'],
  sphere: ['Sphere', 'Sphère', 'כדור'],
}
