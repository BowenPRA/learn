// content/y7-science/U05_3/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 5.3 Metal mixtures, after 5.2 Comparing metals and non-metals, one
// period, 21 slides: the starter (soft copper + soft tin: softer or harder?),
// three goals (mix, explain, use), the book's Getting started as a stepper
// with a fifth box of copper and tin atoms, alloy, a vote back to the starter,
// bronze with a Đông Sơn drum, why harder?, Hit It! (the layers of a pure
// metal slide, an alloy's stick), disrupt, the two particle drawings, the
// bubble model, steel with the Dragon Bridge, Mr Bowen's 24K ring, 24K or 18K,
// alloys at work, brass, why two numbers, Pure Metal or Alloy? with the
// whole class standing, duralumin, a checklist and Question 6. Built from
// Learner's Book pages 161–168. English and French only, like every Year 7
// deck from 15 October 2026.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '5.3',
    id: 'U05_3',
    title: 'Metal Mixtures',
    subtitle: 'Mix, explain and use: what an alloy is, why its atoms make it harder, and the right alloy for a job',
    objective:
      'Describe an alloy as a mixture of a metal with other elements and name bronze, steel and brass; explain with a particle model why an alloy is harder than the pure metal (different-sized atoms disrupt the layers so they cannot slide); ' +
      'and choose alloys for jobs, saying why the pure metal would not do.',
    order: 30,
    french: true,
    vietnamese: false,
  },
  slides,
  plan,
}
