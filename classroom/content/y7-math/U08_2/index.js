// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 8.2 Circles and polygons: chord and tangent (a tangent meets the radius at
// 90°), the names of polygons, regular polygons and their symmetry, sketch.
// Three widgets: Slide the Line, One More Side, Regular or Not? (a standing
// game). A short lesson, 19 slides, about 45 minutes. English, French and
// Hebrew (right to left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '8.2',
    id: 'U08_2',
    title: 'Circles and Polygons',
    subtitle: 'Chords and tangents on a circle; polygon names, regular polygons and their symmetry',
    objective:
      'Tell a chord from a tangent and know that a tangent meets the radius at 90°; ' +
      'name polygons from their number of sides, say whether a polygon is regular, and give the symmetry of a regular polygon.',
    order: 29,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
