// content/y7-math/U08_showcase/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// The Unit 8 model task for the Quarter 2 showcase (Monday 14 December 2026,
// 3:30–4:15): pairs build a model that folds, turns, pushes or rolls, one for
// each of reflection, rotation, quadrilaterals and circles. A task launch like
// Q1's poster deck (T03_poster-showcase), 16 slides, with two widgets: Push the
// Frame and the pair board. English, French and Hebrew (right to left; no
// Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '8',
    id: 'U08_showcase',
    title: 'Task: Make a Model',
    subtitle: 'Quarter 2 showcase · Monday 14 December, 3:30–4:15',
    objective:
      'The launch for the Quarter 2 showcase. In pairs, students build a model that shows one Unit 8 idea to their parents by moving: ' +
      'card shapes that fold on every line of symmetry, a star on a split pin that turns to show its order, a frame of card strips that pushes a square into a rhombus, ' +
      'a wheel on a ruler road whose spoke meets the road at 90°. The deck shows each finished model, works the frame on screen, deals the pairs out on a board that uses the Pick button\'s class list, ' +
      'and ends with the one-minute explanation, modelled by Mr Bowen and then copied as a five-sentence frame.',
    order: 29.5, // after 8.2
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
