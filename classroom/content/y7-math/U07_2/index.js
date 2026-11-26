// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 7.2 Part 2, Adding mixed numbers (Friday 27 November 2026, the day after
// 7.2 Part 1, Adding Fractions, U07_2a): add the wholes, then the fractions;
// simplest form; fractions that make more than one whole; and different
// denominators where one is a multiple of the other, plus halves and thirds
// into sixths (Mr Bowen, 25 November 2026). English, French and Hebrew (Hebrew
// added 25 November for his Hebrew-speaking students; right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '7.2b',
    id: 'U07_2',
    title: 'Adding Mixed Numbers',
    subtitle: 'Wholes, then fractions: simplest form, a new whole, and making the bottoms the same',
    objective:
      'Add two mixed numbers by collecting like terms (the whole numbers, then the fractions), estimating first; write the answer in its simplest form; ' +
      'change fractions that make more than one whole into a mixed number and add it to the wholes; and add fractions with different denominators ' +
      'by making the denominators the same first.',
    order: 24,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
