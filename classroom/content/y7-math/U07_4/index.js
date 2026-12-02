// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// 7.4 Dividing fractions: ÷ asks how many fit, the reciprocal (a fraction
// turned upside down), keep the first, change ÷ to ×, flip the second, then
// multiply and simplify (a mixed number when the top is bigger), ÷ a proper
// fraction makes a number bigger, and width = area ÷ length. 22 slides, for
// Mr Bowen's class on 2 December 2026. English, French and Hebrew (right to
// left; no Hebrew speaker has checked it yet).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-math',
    unit: '7.4',
    id: 'U07_4',
    title: 'Dividing Fractions',
    subtitle: 'How many fit? Turn the second fraction upside down, then multiply',
    objective:
      'Understand dividing by a fraction as "how many fit"; find the reciprocal of a fraction by turning it upside down; ' +
      'divide two proper fractions by keeping the first, changing ÷ to × and multiplying by the reciprocal of the second; ' +
      'simplify the answer and write a top-heavy answer as a mixed number; know that dividing by a proper fraction makes a number bigger; ' +
      'and find a missing side from an area.',
    order: 26,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
