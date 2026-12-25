// What a lesson of scenes keeps (tasks/Scenes.jsx), and what it is worth.
//   { v: 1, at, got: { [scene]: marks }, data: { [scene]: … }, notes: {}, finished }

/** The save to start from: a blank one, or the student's, for the screens the lesson still has. */
export function restoreScenes(saved, list) {
  const blank = { v: 1, at: 0, got: {}, data: {}, notes: {}, finished: false }
  if (!saved || saved.v !== 1 || typeof saved.got !== 'object' || !saved.got) return blank
  const got = {}
  for (const s of list) {
    const g = saved.got[s.id]
    if (typeof g === 'number' && Number.isFinite(g)) got[s.id] = Math.max(0, Math.min(s.of, g))
  }
  // It opens at the first screen not done, never past it (a screen added later is not skipped).
  const first = list.findIndex((s) => got[s.id] == null)
  const at = first < 0 ? list.length : Math.min(first, Math.max(0, Math.round(Number(saved.at) || 0)))
  return { v: 1, at, got, data: saved.data || {}, notes: saved.notes || {}, finished: first < 0 && !!saved.finished }
}

/** The part of the marks held, 0 to 1. */
export function scenePart(save, list) {
  const of = list.reduce((s, x) => s + x.of, 0)
  return of ? list.reduce((s, x) => s + (save.got[x.id] || 0), 0) / of : 0
}

/** The screens that were not right first time and have not been put right. */
export const scenesLeft = (save, list) => list.filter((s) => s.of && save.got[s.id] != null && save.got[s.id] < s.of).map((s) => s.id)
