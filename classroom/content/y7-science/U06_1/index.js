// content/y7-science/U06_1/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.1 Sound waves, the first topic of Unit 6 Earth physics, TWO periods,
// 23 slides, built on the look of 3.4 Tides. One question: why is sound called a
// "wave"? Period 1: something vibrates (four real films), the push travels to the
// ear and the air stays (speaker, air, ear; the class as the air), the sound
// wave, the storm. Period 2: louder is a taller wave, higher is more waves (real
// tones, two waves side by side), a game, the karaoke strip, the desk, a medium,
// the alarm in the jar, a vacuum, and the exploded star. Learner's Book pages
// 192–199. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.1',
    id: 'U06_1',
    title: 'Sound Waves',
    subtitle: 'Something vibrates, the push travels, the air stays: what a sound wave is, loud and quiet, high and low, and why space is silent',
    objective:
      'Say that every sound comes from something that vibrates; explain that a sound wave is a push passed on from particle to particle, ' +
      'so the push travels to the ear while each particle moves backwards and forwards and stays in its place; ' +
      'say that a louder sound has a bigger amplitude and a higher sound has more waves in the same time; ' +
      'and explain why sound needs a medium and cannot travel in a vacuum.',
    order: 33,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
