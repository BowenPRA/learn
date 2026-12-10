// content/games/G07_memory-hunt/gallery.jsx
// The Memory Photo Safari's memories for anyone with the link (Bowen, 10 Dec
// 2026: visible to anyone with the link for now, so the teachers can see the
// memories): learn.pra.edu.vn/memories, which opens /classroom/#/memories. No
// sign-in. It is See every memory (preview.jsx), read only: every memory
// switched on, from learn_hunt_gallery(), which never carries a code (a code
// collects the memory without finding its sign) or where a sign is. Nothing
// here is saved or reaches the leaderboard. Bowen takes the page down with one
// line of SQL (supabase/learn-hunt.sql); then it says the memories are not shared.
//
// On a phone it fills the screen, as the families' pages do. On a laptop
// (Bowen, 10 Dec 2026: make it clearer it is meant for a phone) it stands in a
// phone frame, with the title, a line about it and a QR code to open it on a
// phone beside it. CSS alone switches between the two.
import { useEffect, useState } from 'react'
import { QrCode } from '../../../src/lib/remote/QrCode.jsx'
import { BASE_CSS, Backdrop } from '../G06_guess-the-teacher/look.jsx'
import { TITLE, fetchGallery, galleryUrl } from './hunt.js'
import { PHONE_CSS } from './phone.jsx'
import { HuntPreview } from './preview.jsx'

// Narrow screens: the frame's boxes step aside and the page fills the screen.
// Wide screens: the side panel and a phone whose screen holds the page. The
// screen's transform makes it the box the page's fixed layers fill.
const GALLERY_CSS = `
.mg-side, .mg-island, .mg-sky { display: none }
.mg-phone, .mg-screen { display: contents }
@media (min-width: 900px) and (min-height: 640px) {
  .gt.mg { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; gap: clamp(48px, 7vw, 120px); padding: 28px 40px }
  .mg-sky { display: block; position: absolute; inset: 0 }
  .mg-side { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; width: min(400px, 36vw); position: relative; z-index: 1 }
  .mg-logo { height: 54px; width: auto }
  .mg-side h1 { margin: 0; font-size: clamp(34px, 3.4vw, 48px); line-height: 1.05; font-weight: 800; color: var(--blue-ink); letter-spacing: -.02em }
  .mg-side p { margin: 0; font-size: 17px; line-height: 1.5; color: var(--ink-soft); font-weight: 600 }
  .mg-count { padding: 6px 14px; border-radius: 999px; background: #fff; border: 1px solid var(--line); font-size: 14px; font-weight: 800; color: var(--blue-deep); box-shadow: var(--shadow-sm) }
  .mg-qr { display: flex; align-items: center; gap: 16px; margin-top: 10px; padding: 14px 18px 14px 14px; background: #fff; border: 1px solid var(--line); border-radius: 20px; box-shadow: var(--shadow) }
  .mg-qr svg { width: 108px; height: 108px; flex: none }
  .mg-qr b { display: block; font-size: 16px; line-height: 1.25; font-weight: 800; color: var(--blue-ink) }
  .mg-qr span { display: block; margin-top: 6px; font-size: 13.5px; font-weight: 700; color: var(--blue); word-break: break-all }
  .mg-phone { display: block; position: relative; z-index: 1; flex: none; padding: 11px; border-radius: 56px; background: #13203a;
    box-shadow: inset 0 0 0 2px #2c3d5e, 0 40px 80px -20px rgba(14,42,92,.45), 0 18px 36px rgba(14,42,92,.18) }
  .mg-screen { display: block; position: relative; width: 384px; height: min(812px, calc(100vh - 80px)); border-radius: 45px; overflow: hidden; transform: translateZ(0); background: var(--blue-pale) }
  .mg-island { display: block; position: absolute; z-index: 2; top: 23px; left: 50%; width: 100px; height: 28px; margin-left: -50px; border-radius: 14px; background: #0a0f1c }
  .mg-screen .gt.mh.hp { top: 42px }
  .mg-screen .mh-in { scrollbar-width: none }
  .mg-screen .mh-in::-webkit-scrollbar { display: none }
}
`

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
    const url = galleryUrl()
    return (
      <div className="gt mg">
        <style>{BASE_CSS + GALLERY_CSS}</style>
        <div className="mg-sky"><Backdrop /></div>
        <aside className="mg-side">
          <img className="mg-logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="Palm River Academy" />
          <h1>{hunt.title}</h1>
          <p>Every memory from this quarter, as families see it on their phones. Tap one in the phone to open it.</p>
          <span className="mg-count">{hunt.memories.length} memories</span>
          <div className="mg-qr">
            <QrCode text={url} ink="#0E2A5C" />
            <div><b>Scan to open it on your phone</b><span>{url.replace(/^https?:\/\//, '')}</span></div>
          </div>
        </aside>
        <div className="mg-phone">
          <span className="mg-island" aria-hidden="true" />
          <div className="mg-screen"><HuntPreview hunt={hunt} shared /></div>
        </div>
      </div>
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
