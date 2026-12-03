// The units someone sees and that count for them (their XP, the arcade's gold), in the
// order of src/data/units.js. One copy for the portal (src/components/UnitCards.jsx) and
// the unit pages (unit/app/arcade/economy.js), which each had their own until tutoring
// came (3 December 2026).
//
//   a PRA student      their year group's units and their extra classes'
//                      (learn_accounts.extra_classes, the same rule as saving: learn_in_class)
//   a tutoring student the units of the courses their tutor gave them (me.courses: ['ADD_MATH'])
//   staff              every unit; a tutoring unit (`tutoring: true`) only for a tutor
//   the demo           every unit, but a tutoring unit only for the demo tutor and the demo
//                      tutoring student, and a tutoring student sees only their courses
// Never a hidden unit.
import { DEMO } from './api.js'
import { UNITS } from '../data/units.js'
import { splitClass } from '../data/subjects.js'

const norm = (s) => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase()

export function unitsSeenBy(me) {
  const shown = UNITS.filter((u) => !u.hidden)
  if (me?.kind === 'student' && me.tutee) {
    const courses = new Set(me.courses || [])
    return shown.filter((u) => courses.has(u.track))
  }
  if (me?.kind === 'student') {
    const pra = shown.filter((u) => !u.tutoring)
    if (DEMO) return pra
    const extra = new Set((me.extra_classes || []).map(norm))
    return pra.filter((u) => norm(splitClass(u.classKey)[1]) === norm(me.year_group) || extra.has(norm(u.classKey)))
  }
  return shown.filter((u) => !u.tutoring || me?.tutor)
}
