// content/y7-science/U05_5/index.js
// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Science 5.5 Acids and alkalis, after 5.4 Separating mixtures, one period,
// 20 slides: the starter (five words for "acid"), three goals (spot, stay
// safe, read the signs), Box A or Box B? (eight kitchen and bathroom things,
// then the boxes named: acids taste sour, alkalis clean), acid, alkali, back
// to the starter, corrosive (a real strong acid and strong alkali), a vote
// (lots of water in a strong acid), Dilute It, Mr Bowen's lime, harmful,
// spot four mistakes, working safely, What Does It Mean? (the eight hazard
// signs), the four-sign drawing, Right Sign or Wrong Sign? with the whole
// class standing, Questions 1–4, Mr Bowen's stomach, a checklist and the exit
// question. Built from Learner's Book pages 173–178. English, French and
// Hebrew (right to left).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'y7-science',
    unit: '5.5',
    id: 'U05_5',
    title: 'Acids and Alkalis',
    subtitle: 'Spot, stay safe and read the signs: sour foods and cleaners, corrosive and harmful, and the eight hazard signs',
    objective:
      'Say what acids and alkalis are and where we find them; explain corrosive, harmful and irritate, and why diluting with water makes an acid less dangerous; work safely with the book’s four rules; ' +
      'and read the eight hazard warning signs.',
    order: 32,
    french: true,
    vietnamese: false,
    hebrew: true,
  },
  slides,
  plan,
}
