// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 9.2 Generating sequences (2): sequences of patterns. Count the pieces, find what is added, put
// it in a table, and work out a far pattern without drawing it. Built on the maths exemplar,
// 9.1: its terms.jsx, size.js, words.js and art.js are imported from there. patterns.js and
// pattern.jsx here draw any pattern of pieces. English, French and Hebrew (right to left; no
// Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '9.2',
    id: 'U09_2',
    title: 'Sequences of Patterns',
    subtitle: 'Shapes that grow by a rule: count them, put them in a table, and find pattern 10 without drawing it',
    objective:
      'Say what a sequence of patterns is; see what is added from one pattern to the next and give the term-to-term rule; put the numbers in a table and draw the next pattern; ' +
      'work out how many pieces a far pattern has without drawing it; and explain why a number can or cannot be in the sequence.',
    order: 33,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
