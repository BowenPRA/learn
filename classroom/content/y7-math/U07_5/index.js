// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 7.5 Making fraction calculations easier: a fraction of a whole number, the
// easy way — split the bottom into factors and divide one step at a time;
// find one part first, or take one part away from the whole; make the bottom
// 10 or 100 with an equivalent fraction; and 7.3's cross-cancel again. A short
// lesson, 16 slides, about 40 minutes. English, French and Hebrew (right to
// left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '7.5',
    id: 'U07_5',
    title: 'Easier Fraction Calculations',
    subtitle: 'A fraction of a big number: split the bottom into factors, find one part first, or make the bottom 10',
    objective:
      'Work out a fraction of a whole number the easy way: split the denominator into factors and divide one step at a time; ' +
      'find one part first and multiply by the numerator, or take one part away from the whole; ' +
      'use an equivalent fraction with 10 or 100 on the bottom; and choose the easiest method for a calculation.',
    order: 27,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
