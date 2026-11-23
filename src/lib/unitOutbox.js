// Unit saves not yet confirmed by the live site, kept in this browser so a lost
// connection or an expired sign-in loses nothing (Bowen, 23 November 2026: "if they
// get kicked out or dc they can easily continue").
//
//   box = { [unitKey]: { [taskId]: [patch, …] } }   oldest first
//   patch = { score?, finished?, saved?, at }        at = Date.now() when it was made
//
// Pure functions, so tests/unit-saving.test.mjs can run them in Node; unitProgress.js
// keeps the box in localStorage, one per student, and sends it in order.

/** Add a patch to a task's queue. Saves while a run is still going fold into one (best score kept). */
export function addPatch(list = [], patch) {
  const last = list[list.length - 1]
  if (!last || last.finished) return [...list, patch]
  const score = last.score == null ? patch.score ?? null : patch.score == null ? last.score : Math.max(last.score, patch.score)
  const merged = { ...last, ...patch, score, saved: patch.saved === undefined ? last.saved : patch.saved }
  return [...list.slice(0, -1), merged]
}

/** Put a patch in the box. Returns a new box. */
export function boxAdd(box = {}, key, part, patch) {
  const unit = { ...(box[key] || {}) }
  unit[part] = addPatch(unit[part], patch)
  return { ...box, [key]: unit }
}

/** Take the first `n` patches of one task off the box (they reached the server). */
export function boxDrop(box = {}, key, part, n = 1) {
  const list = (box[key]?.[part] || []).slice(n)
  const unit = { ...(box[key] || {}) }
  if (list.length) unit[part] = list
  else delete unit[part]
  const out = { ...box, [key]: unit }
  if (!Object.keys(unit).length) delete out[key]
  return out
}

/** Every task with patches waiting: [{ key, part, patch }], one entry a task (its oldest patch). */
export function boxHeads(box = {}) {
  const out = []
  for (const [key, unit] of Object.entries(box || {})) {
    for (const [part, list] of Object.entries(unit || {})) if (list?.length) out.push({ key, part, patch: list[0] })
  }
  return out
}

export const boxCount = (box = {}) => Object.values(box || {}).reduce((n, unit) => n + Object.values(unit || {}).reduce((m, l) => m + (l?.length || 0), 0), 0)

/**
 * The records the student sees: the server's, with what is still waiting laid on top.
 * A waiting patch older than the server's record (work saved since on another device)
 * keeps its score but not its saved work, so it never winds that device's work back.
 * `next` is unitProgress's nextRecord. Returns { all, box } (box with stale work dropped).
 */
export function overlay(all = {}, box = {}, next) {
  const out = { ...all }
  let kept = box || {}
  for (const [key, unit] of Object.entries(box || {})) {
    for (const [part, list] of Object.entries(unit || {})) {
      let rec = out[key]?.[part]
      const serverAt = rec?.updatedAt ? Date.parse(rec.updatedAt) : 0
      const fixed = (list || []).map((p) => (serverAt && p.at && p.at < serverAt && p.saved !== undefined ? { ...p, saved: undefined } : p))
      for (const p of fixed) rec = next(rec, p)
      out[key] = { ...(out[key] || {}), [part]: rec }
      if (fixed.some((p, i) => p !== list[i])) kept = { ...kept, [key]: { ...(kept[key] || {}), [part]: fixed } }
    }
  }
  return { all: out, box: kept }
}
