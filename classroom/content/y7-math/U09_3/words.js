// content/y7-math/U09_3/words.js
// The widgets' words in English, French and Hebrew: the helpers of 9.1, and what this lesson adds.
// The line "nth term = 6n" stays in English in every language, as the Workbook writes it.
//
// ONE NAME FOR EACH THING, on every slide:
//   the 100th term       never "term 100": only 10th, 20th, 100th leads to nth
//   nth term rule        from the position number to the term. Its partner is "term to term" (9.1).
//                        Where both are near, never "the rule" alone
//   orange               n, and the number that takes its place. Nothing else in the maths is orange
import { createElement } from 'react'
import { t } from '../U09_1/words.js'

export { t, pick3, svgText, ltr, say, fit, ruleWords, english, show } from '../U09_1/words.js'

/** "Position number", the top row of every table. */
export const position = (lang) => t(lang, 'Position number', 'Numéro de position', 'מספר המקום')
/** The name under a term in a row: "position 1". */
export const place = (lang, k) => t(lang, `position ${k}`, `position ${k}`, `מקום ${k}`)
export const termWord = (lang) => t(lang, 'Term', 'Terme', 'איבר')

/** The end of 1st, 2nd, 3rd, 4th, 11th, 100th. */
export const suffix = (k) => (k % 100 > 10 && k % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] ?? 'th')
/** "2nd term", "2e terme", "האיבר ה-2". */
export const theTerm = (lang, k) => t(lang, `${k}${suffix(k)} term`, `${k}${k === 1 ? 'er' : 'e'} terme`, `האיבר ה-${k}`)

/**
 * Words or a rule with the letter n in italics, as the book prints it: "6n", "nth term", "le n-ième
 * terme". The n inside a word ("position", "n’importe") is left alone. `className` goes on the n.
 */
export const withN = (s, className = '') => String(s).split(/(?<!\p{L})(n)(?=th\b|[^\p{L}’]|$)/u).map((p, i) => (p === 'n' ? createElement('i', { key: i, className: `font-serif font-bold ${className}` }, 'n') : p))
