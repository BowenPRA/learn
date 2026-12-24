// content/y7-science/U06_2/film.jsx
// Real films with their own sound, and the loudness of each one drawn while it plays.
//
// The films are copyrighted, so they are embedded from YouTube, never copied: they
// need the internet. YouTube shows its title and a pause symbol for about three
// seconds after a film starts, so each one starts LEAD seconds early, muted, behind
// the cover; at `from` the cover lifts and the sound comes on. At `to` it stops and
// the cover comes back. onTime(seconds) runs on every frame, so the trace and the
// labels keep up with the sound.
import { useEffect, useRef, useState } from 'react'
import { Volume2, WifiOff } from 'lucide-react'
import { t } from './words.js'

const YT = 'https://www.youtube-nocookie.com'
const LEAD = 3.6

export function Film({ id, from, to, title, lang, onTime, onEnd, cover, zoom = 1.06, top = 50, filter }) {
  const ref = useRef(null)
  const [clear, setClear] = useState(false)
  const [lost, setLost] = useState(false)
  const calls = useRef({})
  useEffect(() => { calls.current = { onTime, onEnd } })
  const rtl = lang === 'he' ? 'rtl' : undefined

  useEffect(() => {
    let last = null // the newest time YouTube gave us, and when
    let playing = null
    let on = false
    let over = false
    let frame = 0
    const tell = (func, args = []) => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT)
    const hello = setInterval(() => ref.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), YT), 300)
    const noNet = setTimeout(() => { if (!playing) setLost(true) }, 12000)
    const hear = (e) => {
      if (e.origin !== YT || e.source !== ref.current?.contentWindow) return
      if (typeof e.data !== 'string' || e.data[0] !== '{') return
      const m = JSON.parse(e.data)
      const state = m.info?.playerState
      if (state === 1 && playing == null) { playing = performance.now(); setLost(false) }
      if (typeof m.info?.currentTime === 'number') last = { time: m.info.currentTime, at: performance.now(), runs: playing != null && state !== 2 && state !== 3 }
    }
    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (!last || over) return
      const now = last.time + (last.runs ? Math.min(0.6, (performance.now() - last.at) / 1000) : 0)
      if (!on && playing != null && now >= from) {
        on = true
        clearInterval(hello)
        tell('unMute'); tell('setVolume', [100])
        setClear(true)
      }
      if (on) calls.current.onTime?.(Math.min(now, to))
      if (on && now >= to) {
        over = true
        tell('mute'); tell('pauseVideo')
        setClear(false)
        calls.current.onEnd?.()
      }
    }
    window.addEventListener('message', hear)
    frame = requestAnimationFrame(tick)
    return () => { clearInterval(hello); clearTimeout(noNet); cancelAnimationFrame(frame); window.removeEventListener('message', hear) }
  }, [from, to])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <iframe
        ref={ref}
        className="absolute left-1/2 aspect-video -translate-x-1/2 -translate-y-1/2"
        style={{ height: `${zoom * 100}%`, minWidth: `${zoom * 100}%`, maxWidth: 'none', top: `${top}%`, filter }}
        src={`${YT}/embed/${id}?start=${Math.floor(Math.max(0, from - LEAD))}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`}
        title={title}
        tabIndex={-1}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media"
      />
      {/* keeps the mouse off YouTube's own buttons */}
      <div className="absolute inset-0" />
      <div className={`absolute inset-0 bg-black transition-opacity duration-200 ${clear ? 'opacity-0' : 'opacity-100'}`}>
        {cover}
        <div className="absolute inset-0 flex items-center justify-center bg-black/35">
          <span dir={rtl} className="flex items-center gap-3 rounded-full bg-black/70 px-[1.2em] py-[0.5em] font-black text-white text-[clamp(1rem,2vw,2.4rem)]">
            {lost ? <WifiOff className="h-[1.2em] w-[1.2em] text-[#ffc800]" strokeWidth={2.5} /> : <Volume2 className="h-[1.2em] w-[1.2em] text-[#ffc800]" strokeWidth={2.5} />}
            {lost
              ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט')
              : t(lang, 'Listen…', 'Écoute…', 'הקשיבו…')}
          </span>
        </div>
      </div>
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
