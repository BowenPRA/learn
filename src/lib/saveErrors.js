// Why the live site did not take a save (or give an answer), from what Supabase hands back:
//
//   'offline'    no connection reached it
//   'signedout'  the sign-in has run out
//   'refused'    the database said no to this save, and will say no again: its own rule
//                (raise exception), a value it cannot hold or a check that fails
//   'server'     anything else: the site is busy, restarting or not fully set up. The same
//                save may well go through later, so it must be kept
//
// `e` is Supabase's error, `status` the HTTP status beside it. tests/save-errors.test.mjs.
const words = (e) => `${e?.message || ''} ${e?.details || ''}`

export function saveProblem(e, status = 0, online = true) {
  if (!online || (!status && /fetch|network|load failed|timed? ?out/i.test(words(e)))) return 'offline'
  if (status === 401 || /jwt|not authenticated|permission denied/i.test(`${words(e)} ${e?.code || ''}`)) return 'signedout'
  if (/^(P0001|22\w{3}|23\w{3})$/.test(e?.code || '')) return 'refused'
  if (/fetch|network|load failed|timed? ?out/i.test(words(e))) return 'offline'
  return 'server'
}
