// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 8.4 3D shapes: faces, edges and vertices (curved shapes too), prisms and
// pyramids, the top, front and side views. Three widgets on one 3D engine
// (solid.js): Count Them, Top, Front, Side, and True or False? (a standing
// game). A short lesson, 12 slides, about 45 minutes. English, French and
// Hebrew (right to left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '8.4',
    id: 'U08_4',
    title: '3D Shapes',
    subtitle: 'Faces, edges and vertices; prisms, pyramids and curved shapes; top, front and side views',
    objective:
      'Count the faces, edges and vertices of a 3D shape, including a sphere, a cylinder and a cone; ' +
      'tell a prism from a pyramid and name it; draw the top, front and side views of a 3D shape and name a shape from its views.',
    order: 30,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
