// content/y7-science/U06_2/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.2 Reflections of sound, one 50-minute period, 23 slides, rebuilt 24
// December 2026 on the look of 3.4 Tides and the new 6.1. One question: why do you
// hear yourself again in a cave? Sound bounces like a ball (reflected), the bounce is
// an echo, large smooth flat surfaces bounce it best, the time there and back says how
// far (a canyon, a bat, a boat, a baby), and echoes can be unwanted. Real films with
// their own sound, real recordings, photos that fill the slide. Learner's Book pages
// 202–207. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.2',
    id: 'U06_2',
    title: 'Reflections of Sound',
    subtitle: 'Why you hear yourself again in a cave: a trumpet and a canyon, a bat in the dark, a boat on the sea, and how to stop an echo',
    objective:
      'Say that sound waves are reflected from surfaces and that the reflection is called an echo; use the time an echo takes (there and back) to say how far away something is, as bats and boats do; ' +
      'and choose surfaces that give good echoes or stop unwanted ones.',
    order: 34,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
