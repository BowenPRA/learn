// content/y7-science/U06_2/words.js
// The widgets' words in English, French and Hebrew, and the right-to-left
// handling Hebrew needs inside them: the helpers of 5.4 and 5.5, re-exported so
// this lesson's widgets import them from one place.
// One decimal style per language: 1.5 in English and Hebrew, 1,5 in French.
export const dec = (lang, s) => (lang === 'fr' ? String(s).replace(/(\d)\.(\d)/g, '$1,$2') : String(s))

export { t, pick3, svgText, ltr, say, fit, lines } from '../U05_5/words.js'
