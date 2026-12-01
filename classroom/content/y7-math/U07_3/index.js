// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 7.3 Multiplying fractions: of means ×, multiply the tops and the bottoms,
// cancel the answer to its simplest form, cross-cancel before multiplying (added
// at Mr Bowen's request, 30 November 2026), × a proper fraction makes it smaller,
// area of a rectangle with fraction sides, and the Workbook's words (of, not,
// the rest, product). 27 slides. English, French and Hebrew (Hebrew added at
// Mr Bowen's request, 1 December 2026; right to left; no Hebrew speaker has
// checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '7.3',
    id: 'U07_3',
    title: 'Multiplying Fractions',
    subtitle: 'A part of a part: of means times, tops times tops, bottoms times bottoms, then cancel',
    objective:
      'Find a fraction of a fraction (of means ×); multiply two proper fractions by multiplying the numerators and the denominators; ' +
      'cancel the answer to its simplest form, or cross-cancel before multiplying; know that multiplying by a proper fraction makes a number smaller; ' +
      'and use fraction multiplication for areas and word problems.',
    order: 25,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
