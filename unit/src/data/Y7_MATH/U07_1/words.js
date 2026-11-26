// unit/src/data/Y7_MATH/U07_1/words.js — the deck's words.js (classroom/content/y7-math/U07_1a), for the unit's copies of its two steppers.
// The same helper as 7.2 Parts 1 and 2 (U07_2/words.js), copied so this deck
// stands on its own. The widgets' words in English, French and Hebrew, and the right-to-left
// handling Hebrew needs inside them. A widget sits in a left-to-right box even
// on a Hebrew slide (Media in src/components/layouts/primitives.jsx), so its
// stage never mirrors; only its Hebrew text turns right to left. Kept out of the
// component files so React's fast refresh still works there.
import { createElement } from 'react'
import { tr } from '../../../utils/lang.js'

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
