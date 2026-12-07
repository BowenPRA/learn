// content/games/G07_memory-hunt/photos.js
// The photos Edit memories offers: every photo in every issue of the Palm River
// Post on pra.edu.vn, read when the picker opens (the website allows it, as for
// Guess the Teacher's staff page). These are photos the newsletter has already
// published, so a memory never puts a new photo in public, and none is copied
// into this repo. Kept in this tab for the rest of the visit.
const SITE = 'https://pra.edu.vn'
const ISSUE_RE = /\/newsletter\/(\d{4}-\d{2}-q\d-week-\d+(?:-early-years)?)\//g
let cached = null

/** "2026-27-q2-week-3-early-years" → "Quarter 2, Week 3 (Early Years)". */
export function issueName(slug) {
  const m = String(slug).match(/q(\d)-week-(\d+)(-early-years)?/)
  return m ? `Quarter ${m[1]}, Week ${m[2]}${m[3] ? ' (Early Years)' : ''}` : slug
}

function photosIn(html, issue) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const main = doc.querySelector('main') || doc
  const out = []
  for (const img of main.querySelectorAll('img')) {
    const src = img.getAttribute('src') || ''
    if (!/\/object\/public\/newsletter\//.test(src)) continue
    const alt = (img.getAttribute('alt') || '').trim()
    if (!alt) continue
    out.push({ src: src.replace(/-800\.jpg$/, '-1600.jpg'), alt, issue })
  }
  return out
}

/** [{ src, alt, issue }], newest issue first, each photo once. */
export async function loadPostPhotos() {
  if (cached) return cached
  const index = await fetch(`${SITE}/newsletter/`).then((r) => { if (!r.ok) throw new Error(`pra.edu.vn ${r.status}`); return r.text() })
  const issues = [...new Set([...index.matchAll(ISSUE_RE)].map((m) => m[1]))].sort().reverse()
  const pages = await Promise.all(issues.map((slug) => fetch(`${SITE}/newsletter/${slug}/`).then((r) => (r.ok ? r.text() : ''), () => '')))
  const seen = new Set()
  const photos = []
  pages.forEach((html, i) => {
    for (const p of photosIn(html, issues[i])) {
      if (seen.has(p.src)) continue
      seen.add(p.src)
      photos.push(p)
    }
  })
  cached = photos
  return photos
}
