// content/y7-science/U06_1/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.1 Sound waves, the first topic of Unit 6 Earth physics, TWO periods
// (the scheme of work gives it 2–3 hours), 25 slides. Part 1, make a sound: four
// kinds of sound, a hand on your neck, What Is Moving?, vibrate, a vote, the Sound
// Lab (a real tone from the classroom speakers with its wave: loudness, then
// pitch), Match the Wave, What Changed? with the whole class standing, Mr Bowen's
// karaoke. Part 2, how it travels: across the room particle by particle, the
// sound wave, thunder, the desk, a medium, the bell in the jar, a vacuum,
// questions, a checklist and the exit question. Built from Learner's Book pages
// 192–201. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.1',
    id: 'U06_1',
    title: 'Sound Waves',
    subtitle: 'Make a sound, see its wave and stop it: vibrations, loudness and pitch on a live Sound Lab, and why space is silent',
    objective:
      'Say that every sound comes from something that vibrates; hear and see loudness (amplitude) and pitch change one at a time; explain how particles pass a sound wave on, backwards and forwards; ' +
      'and explain why sound needs a medium and cannot travel in a vacuum.',
    order: 33,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
