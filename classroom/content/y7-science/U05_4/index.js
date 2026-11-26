// content/y7-science/U05_4/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 5.4 Using the properties of materials to separate mixtures, after 5.3
// Metal mixtures, one period, 20 slides: the starter (dry rice and peas: how
// would you separate them?), three goals (spot, choose, stay safe), What's
// Different? (a magnet, a sieve, a warm place, then sandy salty water),
// separating a mixture, how do you get the sand out?, filter, the filtering
// drawing, a vote (is the clear liquid pure water?), dissolve, a phin, heating
// safely, salt fields in Vietnam, Good Idea or Bad Idea? with the whole class
// standing, Mr Bowen's red soup, Follow the Steam (the book's condenser),
// condenser, Questions 1–3, carbon and salt, a checklist and the exit
// question. Built from Learner's Book pages 169–172. English, French and
// Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '5.4',
    id: 'U05_4',
    title: 'Separating Mixtures',
    subtitle: 'Spot, choose and stay safe: a property that is different, filter paper, the evaporating basin and the condenser',
    objective:
      'Separate a mixture by using a property that is different for each substance; choose and name the equipment to filter, evaporate and condense, and explain why filtering leaves dissolved salt in the water; ' +
      'and heat safely.',
    order: 31,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
