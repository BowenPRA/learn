// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Upper Secondary English Unit 2, Part 1, Be and Agreement: the class deck for the first
// half of the Unit 2 notes (/unit/#/UPPER_ENG/U02/lesson, slides 1-10), 16 slides in about
// 30 minutes. Part 2, Tense, is U02b. English only.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'upper-english',
    unit: '2a',
    id: 'U02',
    title: 'Be and Agreement',
    subtitle: 'The verb be, the -s of he / she / it, the real subject, and there is / there are',
    objective:
      'Find the verb, use “be” where English needs it, and make the verb agree with its subject: ' +
      'the -s of he / she / it, the subject behind “of …”, A and B, everyone and each, and “there is / there are”.',
    order: 2,
    vietnamese: false,
  },
  slides,
  plan,
}
