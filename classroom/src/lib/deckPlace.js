// Where a deck was left, so a reload, a look at the plan or a crashed browser comes back
// to the same slide.
//
//  - Anyone: this tab only (sessionStorage), so the next student on a shared computer
//    starts at slide 1.
//  - Staff: this browser too (localStorage), for the length of a lesson, and the last deck
//    opened, which PRA Learn's staff home offers as "Carry on teaching"
//    (src/components/CarryOn.jsx).
//
// Slide numbers and titles only. Every read and write is wrapped: storage throws in
// private windows, and a deck that forgets its place beats one that crashes.
const TAB_KEY = 'classroom:place'
export const LAST_KEY = 'classroom:last-deck'
// Longer than this and it is another lesson: start at slide 1.
const KEEP_MS = 3 * 60 * 60 * 1000

const read = (store, key) => {
  try { return JSON.parse(window[store].getItem(key) || 'null') } catch { return null }
}
const write = (store, key, value) => {
  try { window[store].setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ }
}

const fits = (p, deck, total) =>
  p && p.deck === deck && Number.isInteger(p.i) && p.i > 0 && p.i < total && Date.now() - p.at < KEEP_MS

/** The slide (0-based) to open a deck on. `asked` is a slide number from the link (?slide=12). */
export function placeOf(deck, total, { staff = false, asked = null } = {}) {
  if (Number.isInteger(asked) && asked >= 1 && asked <= total) return asked - 1
  const here = read('sessionStorage', TAB_KEY)
  if (fits(here, deck, total)) return here.i
  const last = staff ? read('localStorage', LAST_KEY) : null
  return fits(last, deck, total) ? last.i : 0
}

/** Remember the slide on screen. */
export function keepPlace(deck, i, total, { staff = false, title = '' } = {}) {
  const place = { deck, i, n: total, at: Date.now() }
  write('sessionStorage', TAB_KEY, place)
  if (staff) write('localStorage', LAST_KEY, { ...place, title })
}

/** The lesson was finished (the Finish button): next time it opens at slide 1. */
export function clearPlace(deck) {
  for (const [store, key] of [['sessionStorage', TAB_KEY], ['localStorage', LAST_KEY]]) {
    const p = read(store, key)
    if (p?.deck === deck) write(store, key, { ...p, i: 0 })
  }
}
