// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 8.1 Identifying the symmetry of 2D shapes: lines of symmetry (vertical,
// horizontal, diagonal), found by folding; rotational symmetry and its order,
// found by turning tracing paper. Two widgets: Mirror Lines and Tracing
// Paper. A short lesson, 16 slides, about 40 minutes. English, French and
// Hebrew (right to left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '8.1',
    id: 'U08_1',
    title: 'Symmetry of 2D Shapes',
    subtitle: 'Lines of symmetry by folding; rotational symmetry and its order by turning tracing paper',
    objective:
      'Find the lines of symmetry of a 2D shape and say whether each is vertical, horizontal or diagonal; ' +
      'use tracing paper to find the order of rotational symmetry: how many times the shape fits on itself in one full turn.',
    order: 28,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
