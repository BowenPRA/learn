// content/y7-science/U05_4/words.js
// The widgets' words in English, French and Hebrew, and the right-to-left
// handling Hebrew needs inside them (the pattern of Maths 7.2, U07_2/words.js).
// A widget sits in a left-to-right box even on a Hebrew slide (Media in
// src/components/layouts/primitives.jsx), so its stage never mirrors; only its
// Hebrew text turns right to left. Kept out of the component files so React's
// fast refresh still works there.
import { createElement } from 'react'
import { tr } from '../../../src/lib/lang.js'

/** One string in the deck's language: English, French or Hebrew. */
export const t = (lang, en, fr, he) => tr(lang, en, null, fr, he)

/** Pick from an [English, French, Hebrew] triple. */
export const pick3 = (lang, three) => t(lang, three[0], three[1], three[2])

/**
 * Props for an SVG <text>. In Hebrew the text runs right to left, and its
 * anchor flips so the label keeps the edge it has in English.
 */
export function svgText(lang, anchor = 'start') {
  if (lang !== 'he') return { textAnchor: anchor }
  const flip = { start: 'end', middle: 'middle', end: 'start' }
  return { textAnchor: flip[anchor], direction: 'rtl' }
}

/** Numbers and units inside a Hebrew sentence, kept left to right (Unicode isolates). */
export const ltr = (s) => `\u2066${s}\u2069`

/** A button label: Hebrew runs right to left inside the button. */
export const say = (lang, label) => (lang === 'he' ? createElement('span', { dir: 'rtl' }, label) : label)

/**
 * A font size that fits `text` into `width` (bold Inter is about 0.58 of the
 * size per character), never bigger than `max`. Hebrew letters run narrower.
 */
export const fit = (text, width, max, k = 0.58) => Math.min(max, Math.floor(width / (Math.max(1, [...text].length) * k)))
