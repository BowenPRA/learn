import { useEffect } from 'react'

// Every picture of the deck, fetched soon after it opens, so a slide never waits for its
// picture and a lesson survives the internet dropping. The pictures live inside the slides'
// own code, so the build lists them (`deckPictures` in vite.config.js writes
// /classroom/pictures.json); a dev server has no list and simply does nothing here.
//
// The Image objects are kept: the browser then uses them again for as long as the deck is
// open, without asking the site even after its ten minutes of caching are over.
const kept = new Map()
const AT_ONCE = 3

async function fetchAll(deck, stopped) {
  if (kept.has(deck)) return
  let list
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}classroom/pictures.json`)
    list = res.ok ? (await res.json())[deck] : null
  } catch { return }
  if (!Array.isArray(list) || stopped()) return
  const images = []
  kept.set(deck, images)
  let next = 0
  const one = async () => {
    while (next < list.length && !stopped()) {
      const img = new Image()
      img.fetchPriority = 'low'
      img.src = import.meta.env.BASE_URL + list[next]
      next += 1
      images.push(img)
      await new Promise((done) => { img.onload = done; img.onerror = done })
    }
  }
  await Promise.all(Array.from({ length: AT_ONCE }, one))
  if (next < list.length) kept.delete(deck) // stopped half way: finish it next time
}

export function usePicturesAhead(deck, on) {
  useEffect(() => {
    if (!on) return undefined
    let stop = false
    // The slide on screen first.
    const t = setTimeout(() => fetchAll(deck, () => stop), 1200)
    return () => { stop = true; clearTimeout(t) }
  }, [deck, on])
}
