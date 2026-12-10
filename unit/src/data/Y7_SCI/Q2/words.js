// unit/src/data/Y7_SCI/Q2/words.js — the widgets' words in English, French and Hebrew, and
// the right-to-left handling Hebrew needs inside them (as Maths 7.1's words.js). A widget
// sits in a left-to-right box even on a Hebrew slide (Media in
// src/components/notes/layouts/primitives.jsx), so its stage never mirrors; only its
// Hebrew text runs right to left.
import { createElement } from 'react'
import { tr } from '../../../utils/lang.js'

/** One string in the deck's language: English, French or Hebrew. */
export const t = (lang, en, fr, he) => tr(lang, en, null, fr, he)

/** Pick from an [English, French, Hebrew] triple. */
export const t3 = (lang, three) => t(lang, three[0], three[1], three[2])

/**
 * Props for an SVG <text>. In Hebrew the text runs right to left and its anchor flips, so
 * a label that starts at x in English ends at x in Hebrew and keeps its edge.
 */
export function svgText(lang, anchor = 'start') {
  if (lang !== 'he') return { textAnchor: anchor }
  const flip = { start: 'end', middle: 'middle', end: 'start' }
  return { textAnchor: flip[anchor], direction: 'rtl' }
}

/** Numbers and units inside a Hebrew sentence, kept left to right (Unicode isolates). */
export const ltr = (s) => `⁦${s}⁩`

/** A button label: Hebrew runs right to left inside the button. */
export const say = (lang, label) => (lang === 'he' ? createElement('span', { dir: 'rtl' }, label) : label)
