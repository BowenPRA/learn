// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Upper Secondary Maths Unit 2, Formulas: the class deck for the Unit 2 notes
// (/unit/#/UPPER_MATH/U02/lesson), 14 slides in about 10 minutes. English only.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'upper-math',
    unit: '2',
    id: 'U02',
    title: 'Formulas',
    subtitle: 'Put the numbers in, change the subject, then use it',
    objective:
      'Put numbers into a formula, and change its subject: one move, two moves, ' +
      'a letter on the bottom and a bracket. Then use it.',
    order: 2,
    vietnamese: false,
  },
  slides,
  plan,
}
