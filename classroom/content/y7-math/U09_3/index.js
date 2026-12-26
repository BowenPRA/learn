// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 9.3 Using the nth term: from a position number straight to its term. Rules of one step only
// (6n, n + 9, n − 4, 10 − n), as in the Workbook. Built on the maths exemplar, 9.1: its terms.jsx,
// size.js, words.js and art.js are imported from there. rules.js holds a rule as data, grid.jsx
// draws the Workbook's table. English, French and Hebrew (right to left; no Hebrew speaker has
// checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '9.3',
    id: 'U09_3',
    title: 'Using the nth Term',
    subtitle: 'From the position number straight to the term: 6n, n + 9, and the 100th term in one step',
    objective:
      'Say what a position number is; read and write an nth term rule of one step (6n, n + 9, n − 4, 10 − n); put a position number in place of n to find any term; ' +
      'find the nth term rule of a sequence by looking at what is done to every position number; go back from a term to its position; and explain why add 22 can be 22n and not n + 22.',
    order: 34,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
