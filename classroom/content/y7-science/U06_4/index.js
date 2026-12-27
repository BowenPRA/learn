// content/y7-science/U06_4/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.4 Changes in the Earth, TWO 50-minute periods, 26 slides. Period 1, Push: real
// earthquakes and volcanoes on a satellite map, plate boundaries, two hands as two plates, Three
// Ways to Move, subduction, sea animals on Everest, Push the Cloth, fold mountains and their
// drawing, Together, Apart or Past? with the whole class standing, India and Asia. Period 2,
// Erupt and Shake: a real eruption, Inside a Volcano, its parts, magma and lava, Mr Bowen's cheap
// house, active, dormant and extinct, back to the starter, Stuck, Stuck, SLIP, a real slip on film,
// earthquake and magnitude, the earthquake Hội An felt, the book's questions, a checklist and the
// exit question. Built from Learner's Book pages 216–221. English, French and Hebrew.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.4',
    id: 'U06_4',
    title: 'Changes in the Earth',
    subtitle: 'Push, erupt and shake: real earthquakes on a map, a shell on top of a mountain, a volcano that grows, and plates that stick, then slip',
    objective:
      'Explain how fold mountains and volcanoes are formed at plate boundaries (plates moving together, apart and past each other, subduction, magma and lava); ' +
      'and explain how earthquakes happen, and what magnitude means.',
    order: 36,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
