// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 7.2 Part 1, Adding fractions. One period on Thursday 26 November 2026, the
// day before 7.2 Part 2 (U07_2, Adding Mixed Numbers), at Mr Bowen's request
// (25 November): the fundamentals of adding plain fractions first. The same
// denominator (add the numerators: the denominator names the piece), the
// simplest form by the HCF, answers more than 1 as mixed numbers, and different
// denominators through a common denominator from the LCM. English, French and
// Hebrew (Hebrew added 26 November for his Hebrew-speaking students; right to
// left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '7.2a',
    id: 'U07_2a',
    title: 'Adding Fractions',
    subtitle: 'Count the pieces: the same denominator, the simplest form, and a common denominator from the LCM',
    objective:
      'Add fractions with the same denominator by adding the numerators (the denominator names the piece and stays the same); write the answer in its ' +
      'simplest form by dividing by the HCF, or as a mixed number when it is more than 1; and add fractions with different denominators by changing both ' +
      'to a common denominator, the LCM.',
    order: 23,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
