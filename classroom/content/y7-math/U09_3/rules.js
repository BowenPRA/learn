// content/y7-math/U09_3/rules.js
// AN nth TERM RULE of one step, as data, so no number on a slide is typed twice:
//   ['×', 6] is 6n · ['+', 9] is n + 9 · ['−', 4] is n − 4 · ['from', 10] is 10 − n
import { show } from './words.js'

/** The term at position k. */
export const term = ([op, a], k) => (op === '×' ? a * k : op === '+' ? k + a : op === '−' ? k - a : a - k)
/** The rule as we write it: "6n", "n + 9". */
export const rule = ([op, a], n = 'n') => (op === '×' ? `${show(a)}${n}` : op === 'from' ? `${a} − ${n}` : `${n} ${op} ${a}`)
/** The rule with a number in place of n: "6 × 3", "3 + 9". */
export const put = ([op, a], k) => (op === '×' ? `${show(a)} × ${k}` : op === 'from' ? `${a} − ${k}` : `${k} ${op} ${a}`)
/** What is done to every position number: "× 6", "+ 9". */
export const does = ([op, a]) => `${op} ${show(a)}`
export const terms = (r, n) => Array.from({ length: n }, (_, i) => term(r, i + 1))
