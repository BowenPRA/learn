// The words the screens of 9.1 share: the four kinds of rule, and the first guess of screen 1.
import { pick3 } from '../../../components/scenes/kit.js'

const RULE = {
  '+': ['add', 'ajoute', 'הוסיפו'],
  '−': ['subtract', 'soustrais', 'החסירו'],
  '×': ['multiply by', 'multiplie par', 'כפלו ב-'],
  '÷': ['divide by', 'divise par', 'חלקו ב-'],
}
/** One step in words: "add 6", "ajoute 6", "הוסיפו 6". */
export const stepWords = (lang, [op, n]) => { const w = pick3(lang, RULE[op]); return w.endsWith('-') ? `${w}${n}` : `${w} ${n}` }
/** A whole rule: "multiply by 3, then subtract 4". */
export const ruleWords = (lang, ops) => ops.map((o) => stepWords(lang, o)).join(pick3(lang, [', then ', ', puis ', ', ואז ']))
/** A list of numbers in a sentence: it reads left to right in Hebrew too. */
export const inline = (list) => `\u2066${list.join(', ')}\u2069`

export const PLACE = [['1st', '1er', '1'], ['2nd', '2e', '2'], ['3rd', '3e', '3'], ['4th', '4e', '4'], ['5th', '5e', '5'], ['6th', '6e', '6']]
/** "4th term", "4e terme", "איבר 4". */
export const termName = (lang, i) => { const p = pick3(lang, PLACE[i]); return pick3(lang, [`${p} term`, `${p} terme`, `איבר ${p}`]) }

/** A wrong number is typed and waits (typed.js). */
export const PRESS_CHECK = ['Press Check.', 'Appuie sur Vérifier.', 'לחצו על בדיקה.']

const NB = '\u00a0'
export const GUESSES = [
  { id: 'few', n: '42', words: ['42 folds', '42 plis', '42 קיפולים'], right: true },
  { id: 'many', n: `42${NB}000`, words: [`42${NB}000 folds`, `42${NB}000 plis`, `42${NB}000 קיפולים`] },
  { id: 'huge', n: `42${NB}000${NB}000`, words: [`42${NB}000${NB}000 folds`, `42${NB}000${NB}000 plis`, `42${NB}000${NB}000 קיפולים`] },
]

// The number machine (machine.jsx): the colours of its two blocks, used in the words of the rule
// too, and how wide and tall it is, in its own units.
export const HUE = ['#1a5fa8', '#7a3ea8']
export const SIZE = { w: 11.1, h: 3.5 }
