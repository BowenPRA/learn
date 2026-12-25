// Writing not yet confirmed by the live site, kept in this browser under the essay's own id:
// a timed essay whose connection dropped, and corrections part way through. Read back only
// when the same essay is opened again, so nobody else on a shared computer meets it, and
// gone once the site has it.
const KEY = (id, what) => `learn-writing:${what}:${id}`

export function keepWriting(id, what, value) {
  if (!id) return false
  try { localStorage.setItem(KEY(id, what), JSON.stringify({ ...value, at: Date.now() })); return true } catch { return false }
}
export function keptWriting(id, what) {
  try { return JSON.parse(localStorage.getItem(KEY(id, what)) || 'null') } catch { return null }
}
export function dropWriting(id, what) {
  try { localStorage.removeItem(KEY(id, what)) } catch { /* nothing was kept */ }
}

const count = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length

/**
 * The draft to go on from: the site's, or the text this browser kept when its last save did
 * not get through. `base` is the site's own time stamp of the last save this browser knows
 * of; if the site has a newer one the essay was carried on somewhere else, and then the
 * longer of the two is the one to keep.
 */
export function newestDraft(essay, kept) {
  if (!kept || typeof kept.body !== 'string') return essay
  const elsewhere = kept.base && essay.updatedAt && kept.base !== essay.updatedAt
  if (elsewhere && count(kept.body) <= count(essay.body)) return essay
  return { ...essay, body: kept.body, plan: kept.plan || essay.plan, flags: { ...essay.flags, ...kept.flags } }
}
