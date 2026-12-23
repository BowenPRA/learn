import { useEffect, useState } from 'react'
import { loadAllUnits } from '../lib/unitProgress.js'
import { unitsSeenBy } from '../lib/unitsSeen.js'
import { unitKey, unitXP } from '../data/units.js'

/**
 * The units someone sees, newest first (src/lib/unitsSeen.js: a student's year group and
 * extra classes, a tutoring student's courses, staff all but tutoring units unless a tutor).
 */
export const unitsFor = (me) => [...unitsSeenBy(me)].reverse()

/** Every unit's progress for the signed-in student ({} for staff, or before units are set up). */
export function useUnitProgress(enabled = true) {
  const [all, setAll] = useState(null)
  useEffect(() => {
    if (!enabled) return undefined
    let alive = true
    loadAllUnits().then((a) => alive && setAll(a)).catch(() => alive && setAll({}))
    return () => { alive = false }
  }, [enabled])
  return enabled ? all : {}
}

/** XP across all of someone's units. */
export const totalXP = (units, progress) => units.reduce((s, u) => s + unitXP(u, progress?.[unitKey(u)] || {}).xp, 0)
