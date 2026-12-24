// content/y7-science/U06_2/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.2 Reflections of sound, one 50-minute period, 22 slides: the voice in
// the cave, One Clap (real time through the speakers, then slow motion), a ball and
// a sound at one wall, echo, a vote, the race between a near and a far wall, there
// and back, The Bat in the Dark, a drawing, sonar pings over a hidden ship, two
// pictures made with echoes, Mr Bowen's empty room, tiles then curtains, the best
// surfaces, unwanted echoes, Echo or No Echo? with the whole class standing, the
// book's questions, the cave wall, a checklist and the exit question. Built from
// Learner's Book pages 202–208. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.2',
    id: 'U06_2',
    title: 'Reflections of Sound',
    subtitle: 'Hear an echo, use it and stop it: a clap at a cliff, a bat in the dark, a ship under the sea, and a room with curtains',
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
