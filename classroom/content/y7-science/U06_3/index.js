// content/y7-science/U06_3/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.3 Structure of the Earth, one 50-minute period, 21 slides: the Earth cut in
// half, Journey to the Centre (true scale), crust and mantle, core, the drawing, the pie
// of the crust, Three Clues, continental drift, 225 Million Years (the land turned by a
// real plate model, with Hội An on it), Wegener's evidence, a vote, Drifting Plates (the
// book's activity beside the Earth), tectonic plates, the plate map, Mr Bowen watching
// Vietnam move, a crack in Iceland, Crust, Mantle or Core? with the whole class standing,
// the book's questions, a checklist and the exit question. Built from Learner's Book pages
// 211–215. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.3',
    id: 'U06_3',
    title: 'Structure of the Earth',
    subtitle: 'Go inside, find the clues and watch the land move: crust, mantle and core, Wegener’s evidence, and 225 million years on one map',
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
