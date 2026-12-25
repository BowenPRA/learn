// content/y7-science/U06_1/filmloop.jsx
// A FEW SECONDS OF A YOUTUBE FILM, SILENT, REPLAYING LIKE A GIF.
//
// The films are copyrighted, so they are embedded, never copied into this (public) repo.
// YouTube makes that awkward: after EVERY start or jump it covers the picture with its
// title, a pause symbol and its logo for 4.0 seconds (measured, 25 December 2026), and no
// setting turns that off. So two players take turns:
//
//   player 1   … shows from ───────── to
//   player 2            starts LEAD seconds early, unseen ─┤ shows from ───────── to
//   player 1                                                     starts early, unseen …
//
// Each one starts while the other is on show, plays through YouTube's four seconds where
// nobody sees them, and takes over on a clean picture, just as the other one ends. The
// class sees the seconds from `from` to `to`, again and again, with no gap.
// So a clip must be longer than LEAD, and the film needs LEAD seconds before `from`.
//
// It loads and runs before it is shown (the widget mounts it under the photo), so it is
// there the moment "Look in slow motion" is pressed.
import { useEffect, useRef, useState } from 'react'

const YT = 'https://www.youtube-nocookie.com'
const LEAD = 4.5 // seconds a player starts before `from`
const SETTLE = 4200 // ms after a player really starts until YouTube's own buttons are gone
const HOLD = 140 // ms the finished player stays on top at a swap: a new one can be late to draw, and is black until then
const FADE = 200 // ms it then takes to fade away
const GIVE_UP = 14000 // ms without a picture: say so

// Where a drawing that follows the picture stands at film second `s`.
function along(points, s) {
  let k = points.findIndex((q) => q[0] > s)
  if (k < 0) k = points.length - 1
  k = Math.max(1, k)
  const [a, b] = [points[k - 1], points[k]]
  const f = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0])))
  return `translate(${((a[1] + (b[1] - a[1]) * f) / 160) * 100}%, ${((a[2] + (b[2] - a[2]) * f) / 90) * 100}%)`
}

/**
 * `film` { yt, from, to, zoom, x, y }: `zoom` enlarges the picture and x, y (0–1) say which
 * point of it to keep in view; `shift` slides the whole picture sideways (0–1 of the width),
 * for a film on black. `children` are drawn over the film in the film's own
 * coordinates (0–160 across, 0–90 down), so a ring stays on what it rings. When that
 * drifts, `follow` moves the drawing with it: [[film second, across, down], …].
 * `onChange` hears 'loading' → 'ready', or 'trouble' when no film comes.
 */
export function FilmLoop({ film, title, onChange, children }) {
  const { yt, from, to, zoom = 1, x = 0.5, y = 0.5, shift = 0, follow } = film
  const frames = useRef([null, null])
  const drawing = useRef(null)
  const [front, setFront] = useState(null) // the player on show; null while there is no clean picture
  const [both, setBoth] = useState(false) // the second player loads once the first one runs
  const told = useRef(onChange)
  useEffect(() => { told.current = onChange })

  useEffect(() => {
    // on: meant to be running · since: when it really started · time/at: its clock, and when we heard it
    const players = [0, 1].map(() => ({ on: false, since: null, state: null, time: 0, at: 0, asked: 0, paused: 0 }))
    players[0].on = true // the first one starts by itself
    let shown = null
    let lastPicture = performance.now()
    let said = null

    const post = (k, data) => frames.current[k]?.contentWindow?.postMessage(JSON.stringify(data), YT)
    const tell = (k, func, args = []) => post(k, { event: 'command', func, args })
    const say = (word) => { if (word !== said) { said = word; told.current?.(word) } }
    const clock = (k, now) => players[k].time + (players[k].state === 1 ? (now - players[k].at) / 1000 : 0)
    const start = (k) => {
      Object.assign(players[k], { on: true, since: null, time: from - LEAD, at: performance.now(), state: 3 })
      tell(k, 'seekTo', [from - LEAD, true])
      tell(k, 'playVideo')
    }
    const show = (k) => { shown = k; setFront(k) }
    say('loading') // also when a film that was ready earlier is opened again

    const hear = (e) => {
      if (e.origin !== YT || typeof e.data !== 'string' || e.data[0] !== '{') return
      const k = frames.current.findIndex((f) => f && f.contentWindow === e.source)
      if (k < 0) return
      const { info } = JSON.parse(e.data)
      if (!info || typeof info !== 'object') return
      const p = players[k]
      const now = performance.now()
      p.heard = true
      if (typeof info.playerState === 'number') {
        // the clock runs on from the last time heard, so settle it before the state changes
        p.time = clock(k, now); p.at = now
        p.state = info.playerState
        if (p.state === 1 && p.on && p.since == null) p.since = now
        if (p.state === 1 && k === 0) setBoth(true)
      }
      if (typeof info.currentTime === 'number') { p.time = info.currentTime; p.at = now }
    }

    const tick = () => {
      const now = performance.now()
      players.forEach((p, k) => {
        if (!frames.current[k]) return
        // YouTube only reports to a page that keeps asking until it answers
        if (!p.heard && now - p.asked > 300) { p.asked = now; post(k, { event: 'listening' }) }
        // a player that has had its turn (or has just loaded) waits, paused
        if (!p.on && p.state === 1 && now - p.paused > 300) { p.paused = now; tell(k, 'pauseVideo') }
      })
      const clean = (k) => players[k].on && players[k].state === 1 && players[k].since != null && now - players[k].since > SETTLE
      const inClip = (k) => clock(k, now) >= from && clock(k, now) < to - 0.4

      if (shown != null) {
        lastPicture = now
        if (follow && drawing.current) drawing.current.style.transform = along(follow, clock(shown, now))
        const other = 1 - shown
        // the other player gets ready, underneath, to arrive as this one ends
        if (!players[other].on && players[other].heard && clock(shown, now) >= to - LEAD - 0.3) start(other)
        if (clean(other) && inClip(other)) {
          const old = shown
          show(other)
          setTimeout(() => { if (shown !== old) players[old].on = false }, HOLD + FADE + 60)
        } else if (clock(shown, now) > to + 1 || players[shown].state === 0) {
          players[shown].on = false // the other one is late (slow internet): back to the photo until it is clean
          shown = null
          setFront(null)
          say('loading')
        }
      } else {
        const k = [0, 1].find((n) => clean(n) && inClip(n))
        if (k != null) { show(k); say('ready') } else {
          const coming = players.some((p, n) => p.on && clock(n, now) < to - 0.4)
          if (!coming && players[0].heard) { players[1].on = false; start(0) }
          if (now - lastPicture > GIVE_UP) say('trouble')
        }
      }
    }
    window.addEventListener('message', hear)
    const timer = setInterval(tick, 40)
    return () => { clearInterval(timer); window.removeEventListener('message', hear) }
  }, [from, to, follow])

  // Where the enlarged picture sits so that (x, y) stays in view, never showing past its edge.
  const place = (at) => `${-Math.min(zoom - 1, Math.max(0, at * zoom - 0.5)) * 100}%`
  return (
    <div className="absolute inset-0 isolate overflow-hidden bg-black">
      <div className="absolute" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%`, left: `calc(${place(x)} + ${shift * 100}%)`, top: place(y) }}>
        {[0, 1].map((k) => (k === 0 || both) && (
          <iframe
            key={k}
            ref={(el) => { frames.current[k] = el }}
            className="pointer-events-none absolute inset-0 h-full w-full"
            // The new one comes up underneath and the old one fades off the top of it. Waiting, a
            // player lies on top at 1%: nobody sees it, and the browser goes on drawing it.
            style={front === k ? { opacity: 1, zIndex: 1 } : { opacity: 0.01, zIndex: 2, transition: `opacity ${FADE}ms linear ${HOLD}ms` }}
            src={`${YT}/embed/${yt}?start=${Math.max(0, Math.floor(from - LEAD))}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`}
            title={title}
            tabIndex={-1}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media"
          />
        ))}
        <svg ref={drawing} viewBox="0 0 160 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-visible" aria-hidden="true">{children}</svg>
      </div>
    </div>
  )
}
