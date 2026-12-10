// content/games/G07_memory-hunt/preview.jsx
// See every memory, over the TV screen (staff only), and the same screen read
// only for anyone with the link (`shared`, gallery.jsx: no close-to-TV, no sign
// places, no switched-off memories): the whole hunt as a family's phone shows
// it, with no scanning. First the memory book with every
// memory: its polaroid, the clue a family reads before finding it, and (for
// staff) where its sign goes. Tap one for its page exactly as a phone opens it
// after the scan: "You found a memory!", the photos, the story, the bonus
// question to try and the links. Previous and Next step through the hunt.
// Nothing here is saved or reaches the leaderboard; a bonus question answered
// here starts fresh the next time the memory is opened.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, LayoutGrid, X } from 'lucide-react'
import { Backdrop } from '../G06_guess-the-teacher/look.jsx'
import { CH_CSS } from './challenges.jsx'
import { FIND_PTS, smaller, tidyMemory } from './hunt.js'
import { MemoryPage, PHONE_CSS } from './phone.jsx'

const PREVIEW_CSS = `
.gt.mh.hp { z-index: 40; background: var(--blue-pale) }
.gt.mh.hp .mh-in { overflow-x: hidden }
.hp-head { position: sticky; top: 0; z-index: 3; display: flex; align-items: center; gap: 8px; min-height: 50px; padding: 6px 6px 6px 14px; margin: 0 -4px;
  background: rgba(255,255,255,.97); border: 1px solid var(--line); border-radius: 999px; box-shadow: var(--shadow-sm) }
.hp-head b { flex: 1; min-width: 0; font-size: 14.5px; font-weight: 800; color: var(--blue-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.hp-head b small { font-weight: 700; color: var(--ink-soft) }
.hp-ib { flex: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 38px; min-width: 38px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--line);
  background: #fff; color: var(--blue-ink); font: inherit; font-size: 13.5px; font-weight: 800; cursor: pointer }
.hp-ib:disabled { opacity: .35; cursor: default }
.hp-ib svg { width: 18px; height: 18px }
.hp-ib.close { background: var(--blue-ink); color: #fff; border-color: var(--blue-ink) }
.hp-note { margin: 0; font-size: 14px; line-height: 1.4; color: var(--ink-soft); font-weight: 600; text-align: center }
.hp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 12px }
.hp-card { display: flex; flex-direction: column; gap: 8px; min-width: 0; text-align: left; font: inherit; background: none; border: none; padding: 0; cursor: pointer; color: inherit }
.hp-card .mh-pol { transform: none !important }
.hp-card .mh-lock { min-height: 0; padding: 9px 10px; border-radius: 10px }
.hp-card .mh-lock p { font-size: 13px }
.hp-num { position: absolute; left: 12px; top: 12px; min-width: 26px; height: 26px; border-radius: 13px; padding: 0 7px; background: var(--blue-ink); color: #fff; font-size: 13px; font-weight: 800;
  display: grid; place-items: center }
.hp-polwrap { position: relative }
.hp-place { font-size: 12px; font-weight: 700; color: var(--ink-soft); line-height: 1.3; padding: 0 2px }
.hp-off { font-size: 12px; font-weight: 800; color: var(--coral-deep); padding: 0 2px }
.hp-card.off .mh-pol, .hp-card.off .mh-lock { opacity: .5 }
.hp-cluebox { margin: 0 16px; border: 2px dashed #B9CBE3; border-radius: 14px; background: rgba(238,245,255,.9); padding: 10px 12px }
.hp-cluebox small { display: block; font-size: 11.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--blue-deep) }
.hp-cluebox p { margin: 4px 0 0; font-size: 14.5px; font-weight: 700; color: var(--blue-ink); line-height: 1.35 }
.hp-cluebox .hp-place { padding: 6px 0 0 }
`

const Vn = ({ children }) => (children ? <span className="mh-vn">{children}</span> : null)

export function HuntPreview({ hunt, onClose, shared = false }) {
  const all = useMemo(() => hunt.memories.map((m) => ({ ...tidyMemory(m, true), place: m.place })), [hunt])
  const onCount = all.filter((m) => m.on).length
  const [at, setAt] = useState(-1) // -1: the book; else the memory at that place in the list
  const [visit, setVisit] = useState(0) // a fresh page (and an unanswered question) on every visit
  const scroller = useRef(null)
  const gridTop = useRef(0)

  const open = (i) => {
    if (at < 0) gridTop.current = scroller.current?.scrollTop || 0
    setAt(i)
    setVisit((v) => v + 1)
  }
  const book = () => setAt(-1)
  useEffect(() => {
    scroller.current?.scrollTo({ top: at < 0 ? gridTop.current : 0 })
  }, [at, visit])

  // Keys: Escape back (or close), arrows step through the memories.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { if (at >= 0) book(); else onClose?.() }
      if (at < 0) return
      if (e.key === 'ArrowRight' && at < all.length - 1) open(at + 1)
      if (e.key === 'ArrowLeft' && at > 0) open(at - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const m = at >= 0 ? all[at] : null
  return (
    <div className="gt mh hp">
      <style>{PHONE_CSS + CH_CSS + PREVIEW_CSS}</style>
      <Backdrop />
      <div className="mh-in" ref={scroller}>
        <div className="hp-head">
          {m ? (
            <>
              <button type="button" className="hp-ib" onClick={book} title="Every memory (Esc)"><LayoutGrid />All</button>
              <b>Memory {at + 1} of {all.length} <small>· as a phone shows it</small></b>
              <button type="button" className="hp-ib" disabled={at === 0} onClick={() => open(at - 1)} aria-label="Previous memory" title="Previous (←)"><ChevronLeft /></button>
              <button type="button" className="hp-ib" disabled={at === all.length - 1} onClick={() => open(at + 1)} aria-label="Next memory" title="Next (→)"><ChevronRight /></button>
            </>
          ) : (
            shared
              ? <b>{hunt.title} <small>· {all.length} memories</small></b>
              : <b>Every memory <small>· {onCount} on in the hunt</small></b>
          )}
          {onClose && <button type="button" className="hp-ib close" onClick={onClose} aria-label="Back to the TV" title="Back to the TV"><X /></button>}
        </div>
        {m ? (
          <>
            <div className="hp-cluebox">
              <small>The clue in the memory book</small>
              <p>{m.clue}</p>
              <Vn>{m.clueVn}</Vn>
              {m.place && <div className="hp-place">📍 Sign: {m.place} <span style={{ fontWeight: 600 }}>(staff only)</span></div>}
              {!m.on && <div className="hp-off">Switched off: families don’t see this one</div>}
            </div>
            <MemoryPage
              key={`${m.id}-${visit}`}
              f={{ memory: m, ch: null }}
              fresh
              n={at + 1}
              total={all.length}
              complete={false}
              onDone={() => {}}
              onBook={() => (at < all.length - 1 ? open(at + 1) : book())}
              onFinish={book}
              nextLabel={at < all.length - 1 ? 'Next memory ›' : 'Back to every memory'}
            />
          </>
        ) : (
          <>
            <p className="hp-note">
              {shared
                ? 'Every memory, as a family’s phone shows it after they find its sign. Tap a memory to open it.'
                : 'What a family’s phone shows, without scanning. Tap a memory to open it as a family does after the scan. Nothing here counts on the leaderboard.'}
            </p>
            <div className="hp-grid">
              {all.map((x, i) => (
                <button key={x.id} type="button" className={`hp-card ${x.on ? '' : 'off'}`} onClick={() => open(i)}>
                  <div className="hp-polwrap">
                    <div className="mh-pol">
                      <div className="ph" style={{ backgroundImage: x.photos[0] ? `url("${smaller(x.photos[0].src)}")` : undefined }} />
                      <div className="t">{x.title || 'No title yet'}</div>
                      <div className="k"><span>{x.tag}</span><em>★ {FIND_PTS}{x.challenge.kind === 'choice' ? ' +50' : ''}</em></div>
                    </div>
                    <span className="hp-num">{i + 1}</span>
                  </div>
                  <div className="mh-lock">
                    <p>{x.clue}</p>
                    <Vn>{x.clueVn}</Vn>
                  </div>
                  {x.place && <span className="hp-place">📍 {x.place}</span>}
                  {!x.on && <span className="hp-off">Switched off</span>}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
