// content/games/G07_memory-hunt/gallery.jsx
// The Memory Photo Safari's memories for anyone with the link (Bowen, 10 Dec
// 2026: visible to anyone with the link for now, so the teachers can see the
// memories): learn.pra.edu.vn/memories, which opens /classroom/#/memories. No
// sign-in. It is See every memory (preview.jsx), read only: every memory
// switched on, from learn_hunt_gallery(), which never carries a code (a code
// collects the memory without finding its sign) or where a sign is. Nothing
// here is saved or reaches the leaderboard. Bowen takes the page down with one
// line of SQL (supabase/learn-hunt.sql); then it says the memories are not shared.
import { useEffect, useState } from 'react'
import { BASE_CSS, Backdrop } from '../G06_guess-the-teacher/look.jsx'
import { TITLE, fetchGallery } from './hunt.js'
import { PHONE_CSS } from './phone.jsx'
import { HuntPreview } from './preview.jsx'

export default function HuntGallery() {
  const [hunt, setHunt] = useState(undefined) // undefined while loading, null when not shared
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let alive = true
    fetchGallery().then(
      (h) => alive && setHunt(h?.memories.length ? h : null),
      // Taken down (no right to call it): not shared. Anything else: the internet.
      (e) => alive && (/permission denied/i.test(e?.message || '') ? setHunt(null) : setFailed(true)),
    )
    return () => { alive = false }
  }, [attempt])
  const title = hunt?.title || TITLE
  useEffect(() => { document.title = `${title} · PRA Learn` }, [title])
  const retry = () => { setFailed(false); setHunt(undefined); setAttempt((n) => n + 1) }

  if (hunt) {
    return (
      <>
        <style>{BASE_CSS}</style>
        <HuntPreview hunt={hunt} shared />
      </>
    )
  }
  return (
    <div className="gt mh">
      <style>{BASE_CSS + PHONE_CSS}</style>
      <Backdrop />
      <div className="mh-in">
        <div className="mh-center">
          {failed ? (
            <div className="mh-card">
              <p className="mh-h">No internet</p>
              <p className="mh-p">Check the Wi-Fi or mobile data, then try again.</p>
              <button type="button" className="mh-btn" onClick={retry}>Try again</button>
            </div>
          ) : hunt === null ? (
            <div className="mh-card">
              <p className="mh-h">{TITLE}</p>
              <p className="mh-p">The memories are not shared right now.</p>
            </div>
          ) : (
            <p className="mh-h gt-ellipsis">Loading<i>.</i><i>.</i><i>.</i></p>
          )}
        </div>
      </div>
    </div>
  )
}
