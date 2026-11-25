// A lesson module: default-exports { meta, slides, plan }. The registry
// auto-discovers this file (content/<course>/<unit>/index.js).
//
// Upper Secondary English Unit 2, Part 2, Tense: the class deck for the second half of the
// Unit 2 notes (/unit/#/UPPER_ENG/U02/lesson, slides 11-19), 15 slides in about 30 minutes.
// Part 1, Be and Agreement, is U02. English only.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'upper-english',
    unit: '2b',
    id: 'U02b',
    title: 'Tense',
    subtitle: 'Every day, right now, finished or later: the time word picks the tense',
    objective:
      'Let the time word pick the tense: present simple for every day, am / is / are + -ing for right now, ' +
      'the past simple (with -ed spelling, irregular verbs and didn’t) for finished time, and will or going to for later.',
    order: 2.5,
    vietnamese: false,
  },
  slides,
  plan,
}
