// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 9.1 Generating sequences: sequence, term, term-to-term rule (add, subtract, multiply, divide,
// and rules of two steps), finite and infinite. The first maths deck at the standard of Science
// 6.1: every answer lands where the question is. terms.jsx holds the pieces later maths lessons
// can copy. English, French and Hebrew (right to left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '9.1',
    id: 'U09_1',
    title: 'Generating Sequences',
    subtitle: 'Terms and term-to-term rules; finite and infinite sequences; a sheet of paper folded to the Moon',
    objective:
      'Say what a sequence and a term are; find the term-to-term rule of a sequence and use it to write the next terms and the missing ones; ' +
      'make a sequence from a first term and a rule of one or two steps; and say whether a sequence is finite or infinite.',
    order: 32,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
