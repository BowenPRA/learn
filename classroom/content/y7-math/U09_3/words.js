// content/y7-math/U09_3/words.js
// The widgets' words in English, French and Hebrew: the helpers of 9.1, and what this lesson adds.
// The line "nth term = 6n" stays in English in every language, as the Workbook writes it.
import { createElement } from 'react'
import { t } from '../U09_1/words.js'

export { t, pick3, svgText, ltr, say, fit, ruleWords, english, show } from '../U09_1/words.js'

/** "Position number", the top row of every table. */
export const position = (lang) => t(lang, 'Position number', 'Numéro de position', 'מספר המקום')
export const termWord = (lang) => t(lang, 'Term', 'Terme', 'איבר')

/**
 * Words or a rule with the letter n in italics, as the book prints it: "6n", "nth term", "le n-ième
 * terme". The n inside a word ("position", "n’importe") is left alone. `className` goes on the n.
 */
export const withN = (s, className = '') => String(s).split(/(?<!\p{L})(n)(?=th\b|[^\p{L}’]|$)/u).map((p, i) => (p === 'n' ? createElement('i', { key: i, className: `font-serif font-bold ${className}` }, 'n') : p))
