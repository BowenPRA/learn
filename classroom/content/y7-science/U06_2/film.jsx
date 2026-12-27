// content/y7-science/U06_2/film.jsx
// Real films with their own sound, and the loudness of each one drawn while it plays.
//
// The films are copyrighted, so they are embedded from YouTube, never copied: they
// need the internet. YouTube covers the picture with its title and a pause symbol for
// 4.0 seconds after EVERY start or jump (measured, 25 December 2026), so a film started
// by the button would keep the class waiting. Instead two muted players get ready
// before the button is pressed, and take turns to wait just before the first moment:
//
//   player 1   … YouTube's 4 seconds … │ waits: creeps at a quarter speed │ …
//   player 2                           │ … YouTube's 4 seconds …          │ waits …
//
// The button lets the waiting one go: it plays the last second or less at normal speed,
// unseen, and at `from` the picture and the sound come on together. At `to` it stops,
// and the other one is already getting ready for the next clip.
import { useEffect, useRef, useState } from 'react'
import { Volume2, WifiOff } from 'lucide-react'
import { t } from './words.js'

const YT = 'https://www.youtube-nocookie.com'
const SETTLE = 4200 // ms after a player really starts until YouTube's own buttons are gone
const WAIT = 1.3 // seconds of film a waiting player creeps through, at SLOW speed
const SLOW = 0.25
const PRE = SETTLE / 1000 + 0.15 + WAIT // so a player starts this long before `from`
const LOST = 12000 // ms after the press without a picture: say so, and soon after go on to the question

/**
 * `clips` [{ from, to }] of one YouTube film. `on` is the clip to play now (null: none) and
 * `run` a number that grows with every press. `next` is the clip that will be wanted next:
 * it is the one that gets ready. `boxes` says where each clip is shown, in pixels
 * ({ left, top, width, height }); without it a clip fills the whole layer.
 * onTime(seconds, clip) runs on every frame, so the trace and the labels keep up with the sound.
 */
export function Films({ id, clips, on = null, run = 0, next = 0, boxes, title, lang, onTime, onEnd, zoom = 1.06, top = 50, filter }) {
  const frames = useRef([null, null])
  const [front, setFront] = useState(null) // the player on show
  const [places, setPlaces] = useState([next, next]) // which clip each player is on
  const [both, setBoth] = useState(false)
  const [lost, setLost] = useState(false)
  const props = useRef({})
  useEffect(() => { props.current = { clips, on, run, next, onTime, onEnd } })
  const [first] = useState(next)

  useEffect(() => {
    // stage: idle · lead (behind YouTube's buttons) · wait (creeping) · go (let go) · live (on show)
    const players = [0, 1].map(() => ({ stage: 'idle', clip: first, since: null, state: null, time: 0, at: 0, rate: 1, asked: 0, paused: 0 }))
    players[0].stage = 'lead' // the first one starts by itself
    let done = 0 // the last `run` that was played to its end, or given up
    let asked = null // when the button was pressed
    let frame = 0
    const post = (k, data) => frames.current[k]?.contentWindow?.postMessage(JSON.stringify(data), YT)
    const tell = (k, func, args = []) => post(k, { event: 'command', func, args })
    const clock = (p, now) => p.time + (p.state === 1 ? Math.min(0.8, (now - p.at) / 1000) * p.rate : 0)
    const speed = (k, rate, now) => { const p = players[k]; p.time = clock(p, now); p.at = now; p.rate = rate; tell(k, 'setPlaybackRate', [rate]) }
    const prepare = (k, clip) => {
      const start = Math.max(0, props.current.clips[clip].from - PRE)
      Object.assign(players[k], { stage: 'lead', clip, since: null, state: 3, time: start, at: performance.now(), rate: 1 })
      tell(k, 'mute'); tell(k, 'setPlaybackRate', [1]); tell(k, 'seekTo', [start, true]); tell(k, 'playVideo')
      setPlaces((l) => (l[k] === clip ? l : l.map((v, i) => (i === k ? clip : v))))
    }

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
        p.time = clock(p, now); p.at = now
        p.state = info.playerState
        if (p.state === 1 && p.stage !== 'idle' && p.since == null) p.since = now
        if (p.state === 1 && k === 0) setBoth(true)
      }
      if (typeof info.currentTime === 'number') { p.time = info.currentTime; p.at = now }
    }

    const tick = () => {
      frame = requestAnimationFrame(tick)
      const now = performance.now()
      const w = props.current
      const wanted = w.on != null && w.run !== done ? w.on : null
      if (wanted == null) asked = null
      else if (asked == null) { asked = now; setLost(false) }
      const live = players.findIndex((p) => p.stage === 'live')

      players.forEach((p, k) => {
        if (!frames.current[k]) return
        if (!p.heard && now - p.asked > 300) { p.asked = now; post(k, { event: 'listening' }) }
        if (p.stage === 'idle') { if (p.state === 1 && now - p.paused > 300) { p.paused = now; tell(k, 'pauseVideo') } return }
        const { from, to } = w.clips[p.clip]
        const c = clock(p, now)
        const clean = p.state === 1 && p.since != null && now - p.since > SETTLE
        if (p.stage === 'live') {
          w.onTime?.(Math.min(c, to), p.clip)
          if (c >= to) {
            p.stage = 'idle'; done = w.run
            tell(k, 'mute'); tell(k, 'pauseVideo')
            setFront(null)
            w.onEnd?.(p.clip)
          }
          return
        }
        const mine = wanted === p.clip && live < 0 && !players.some((q) => q !== p && q.stage === 'go')
        if (p.stage === 'lead' && clean && c >= from - WAIT) {
          if (mine) p.stage = 'go'
          else { p.stage = 'wait'; speed(k, SLOW, now) }
        } else if (p.stage === 'wait') {
          if (mine) { p.stage = 'go'; speed(k, 1, now) } else if (c >= from - 0.06) p.stage = 'idle' // its turn is over
        }
        if (p.stage === 'go' && clock(p, now) >= from) {
          p.stage = 'live'
          tell(k, 'unMute'); tell(k, 'setVolume', [100])
          setLost(false); setFront(k)
          const other = players[1 - k] // leaves the computer to the film that is on show
          if (other.stage !== 'idle') other.stage = 'idle'
        }
      })

      if (wanted != null && live < 0 && now - asked > LOST) {
        setLost(true)
        if (now - asked > LOST + 3500) { done = w.run; w.onEnd?.(wanted); return }
      }
      // who gets ready, and for which clip
      if (!players[0].heard) return
      const onShow = players.find((p) => p.stage === 'live')
      if (onShow && clock(onShow, now) < w.clips[onShow.clip].to - 6) return
      const clip = onShow || wanted == null ? w.next : wanted
      const ready = players.filter((p) => (p.stage === 'lead' || p.stage === 'wait' || p.stage === 'go') && p.clip === clip)
      const free = players.findIndex((p, k) => frames.current[k] && p.heard && p.stage !== 'live' && p.stage !== 'go' && !ready.includes(p))
      if (free >= 0 && (!ready.length || (wanted == null && !onShow && ready[0].stage === 'wait'))) prepare(free, clip)
    }
    window.addEventListener('message', hear)
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('message', hear) }
  }, [first])

  const rtl = lang === 'he' ? 'rtl' : undefined
  const box = (clip) => boxes?.[clip] ?? { left: 0, top: 0, width: '100%', height: '100%' }
  return (
    <div className="pointer-events-none absolute inset-0 isolate overflow-hidden">
      {[0, 1].map((k) => (k === 0 || both) && (
        // at 1% nobody sees the ones that get ready, and the browser goes on drawing them
        // it fades in, but goes at once: YouTube puts its title over a film that stops
        <div key={k} className="absolute overflow-hidden bg-black" style={{ ...box(places[k]), transition: front === k ? 'opacity .15s' : 'none', opacity: front === k ? 1 : 0.01, zIndex: front === k ? 2 : 1 }}>
          <iframe
            ref={(el) => { frames.current[k] = el }}
            className="absolute left-1/2 aspect-video -translate-x-1/2 -translate-y-1/2"
            style={{ height: `${zoom * 100}%`, minWidth: `${zoom * 100}%`, maxWidth: 'none', top: `${top}%`, filter }}
            src={`${YT}/embed/${id}?start=${Math.floor(Math.max(0, clips[first].from - PRE))}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`}
            title={title}
            tabIndex={-1}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media"
          />
        </div>
      ))}
      {on != null && front == null && (
        <div className="absolute z-[3] flex items-center justify-center" style={box(on)}>
          <span dir={rtl} className="flex items-center gap-3 rounded-full bg-black/80 px-[1.2em] py-[0.5em] font-black text-white text-[clamp(1rem,2vw,2.4rem)]">
            {lost ? <WifiOff className="h-[1.2em] w-[1.2em] text-[#ffc800]" strokeWidth={2.5} /> : <Volume2 className="h-[1.2em] w-[1.2em] text-[#ffc800]" strokeWidth={2.5} />}
            {lost
              ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט')
              : t(lang, 'Listen…', 'Écoute…', 'הקשיבו…')}
          </span>
        </div>
      )}
    </div>
  )
}

/**
 * How loud a film is, moment by moment, drawn like a sound wave up to `time`.
 * levels: [first second, last second, values 0–1] from levels.js. zones: where the
 * colour changes, [[from second, colour], …]. span: how many seconds the strip shows.
 */
export function Trace({ levels, time, span, zones, id, W = 1600, H = 200 }) {
  const [a, b, v] = levels
  const width = span || b - a
  const x = (s) => ((s - a) / width) * W
  const mid = H / 2
  const at = v.map((k, i) => [((i / (v.length - 1)) * (b - a) * W) / width, k * (mid - 8)])
  const d = `M${at.map(([px, k]) => `${px.toFixed(1)} ${(mid - k).toFixed(1)}`).join('L')}L${[...at].reverse().map(([px, k]) => `${px.toFixed(1)} ${(mid + k).toFixed(1)}`).join('L')}Z`
  const now = time == null ? 0 : Math.max(0, x(time))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <line x1="0" x2={W} y1={mid} y2={mid} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {zones.map(([s, color], i) => {
        const x0 = Math.max(0, x(s))
        const x1 = Math.min(now, i + 1 < zones.length ? x(zones[i + 1][0]) : W)
        if (x1 <= x0) return null
        return (
          <g key={s}>
            <clipPath id={`${id}-${i}`}><rect x={x0} y="0" width={x1 - x0} height={H} /></clipPath>
            <path d={d} fill={color} clipPath={`url(#${id}-${i})`} />
          </g>
        )
      })}
      {time != null && now < W && <line x1={now} x2={now} y1="0" y2={H} stroke="#ffffff" strokeWidth="3" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}
