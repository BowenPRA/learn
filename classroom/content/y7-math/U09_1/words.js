// content/y7-math/U09_1/words.js
// The widgets' words in English, French and Hebrew, and the right-to-left handling Hebrew
// needs inside them (the helpers of Science 5.5, re-exported so this lesson's widgets import
// them from one place), and the four kinds of term-to-term rule, in words and in signs.
import { pick3 } from '../../y7-science/U05_5/words.js'

export { t, pick3, svgText, ltr, say, fit } from '../../y7-science/U05_5/words.js'

const WORDS = {
  '+': ['Add', 'Ajoute', 'הוסיפו'],
  '−': ['Subtract', 'Soustrais', 'החסירו'],
  '×': ['Multiply by', 'Multiplie par', 'כפלו ב-'],
  '÷': ['Divide by', 'Divise par', 'חלקו ב-'],
}

/** A rule in words: "Add 6", "Ajoute 6", "הוסיפו 6". */
export const ruleWords = (lang, op, n) => {
  const w = pick3(lang, WORDS[op])
  return w.endsWith('-') ? `${w}${n}` : `${w} ${n}`
}

/** In French and Hebrew, the English of the rule: the class works from the English book. */
export const english = (lang, op, n) => (lang === 'en' ? null : ruleWords('en', op, n))

/** One step of a rule: apply(5, '×', 3) is 15. */
export const apply = (v, op, n) => (op === '+' ? v + n : op === '−' ? v - n : op === '×' ? v * n : v / n)

/** A number as the class writes it: a real minus sign, and thousands in groups. */
export const show = (v) => `${v < 0 ? '−' : ''}${String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, Math.abs(v) >= 10000 ? '\u00a0' : '')}`
