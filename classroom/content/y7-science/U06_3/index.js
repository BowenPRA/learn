// content/y7-science/U06_3/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.3 Structure of the Earth, one 50-minute period, 24 slides, rebuilt 25 December
// 2026 to the standard of 6.1. One question: what is under your feet, and why does it move?
// The Earth has layers (a true-scale journey to the centre, a real river of lava); the land
// was once joined (land cut from satellite pictures and turned by a real plate model, with
// Hội An on it); the crust is in pieces that ride on hot, moving rock (a real lava lake, the
// book's foam on hot water, the plate map); slowly, about 4 cm a year. Learner's Book pages
// 211–215. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.3',
    id: 'U06_3',
    title: 'Structure of the Earth',
    subtitle: 'What is under your feet, and why it moves: a journey to the centre, three clues, 225 million years on one map, and a lake of lava',
    objective:
      'Describe a model of the structure of the Earth (crust, mantle, outer core, inner core); give the evidence for continental drift; ' +
      'and explain how tectonic plates move, slowly, on the hot rock under them.',
    order: 35,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
