// content/y7-science/U06_5/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 6.5 Solar and Lunar Eclipses, one 50-minute period, 22 slides: the black circle over
// Phan Thiết, a hand and a phone light, Make a Shadow, opaque and ray and shadow, a vote at true
// size, Hide the Sun, solar eclipse and its drawing, a film of the light coming back, Where Are You
// Standing?, total and partial, Mr Bowen looking for his glasses, a film of the black spot, safe
// glasses, Darken the Moon, lunar eclipse, Why Not Every Month?, Solar or Lunar? with the whole
// class standing, the book's questions, solar beside lunar, a checklist and a red Moon to end.
// Built from Learner's Book pages 222–227. English, French and Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '6.5',
    id: 'U06_5',
    title: 'Solar and Lunar Eclipses',
    subtitle: 'Make a shadow, hide the Sun and darken the Moon: why day can go dark, why the Moon goes red, and why it does not happen every month',
    objective:
      'Describe how a shadow is made; explain how a solar eclipse and a lunar eclipse happen, using the places of the Sun, the Moon and the Earth; ' +
      'and say why there is not an eclipse every month.',
    order: 37,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
