// A SMALL VIDEO EDITOR: the film, its sound's wave to shape (taller, more waves), and a timeline
// with the sound on it to drag. Clip.jsx sets a job on it ("the sound is wrong"), Studio.jsx
// lets the student play. The sound is a real recording: more waves really is the recording
// played faster, so a change is heard at once.
//
//   film    { film | photo, keep, effects: [{ at, kind }], secs, event: { at, words } }
//   sound   { url, own, loop, from, secs }   `own` = the pitch level it was recorded at
//   fix     { loud, pitch, start, off }
//   tools   which of 'wave', 'time', 'off' are out
import { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { coverBox, pick3, t, useFrames, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { WaveBoard, WaveSteps } from '../../../../components/scenes/WaveBoard.jsx'
import { audio, peaks, play, stopAll } from '../../../../utils/soundDesk.js'
import { LOUDNESS, evenRate, rateAt } from '../../../../utils/soundMarks.js'

const WAVES = [2, 3, 6, 10, 17] // waves drawn at each pitch level, about 1.75 times as many each time
const SNAP = 0.25

/** The picture: a film, or a photo that moves a little and flashes or shakes on time. */
function Picture({ film, video, fx, box, lang, playing }) {
  if (film.film) return <video ref={video} src={film.film} poster={film.poster} muted playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />
  const p = coverBox(film.size, box, ...(film.keep || []))
  const go = fx && { hit: 'scene-quake', buzz: 'scene-shake' }[fx.kind]
  return (
    <div key={playing ? playing.at : 'still'} className="absolute inset-0" style={playing ? { animation: `scene-pan ${film.secs}s linear forwards` } : undefined}>
      <img key={fx?.n} src={film.photo} alt={pick3(lang, film.name)} draggable={false} className={`absolute max-w-none ${go || ''}`} style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
      {fx?.kind === 'flash' && <div key={`f${fx.n}`} className="scene-flash pointer-events-none absolute inset-0 bg-white" />}
    </div>
  )
}

function Timeline({ film, sound, bars, fix, onFix, locked, canMove, playing, lang, height, right }) {
  const hold = useRef(null)
  const head = useRef(null)
  const { secs, event } = film
  const pct = (s) => `${(s / secs) * 100}%`
  const rate = rateAt(fix.pitch, sound.own)
  const long = Math.min(secs - fix.start, sound.loop ? secs : sound.secs / rate)
  useFrames(() => {
    if (!head.current) return
    const s = playing ? (performance.now() - playing.at) / 1000 : 0
    head.current.style.left = pct(Math.min(secs, s))
  })
  const to = (start) => onFix({ ...fix, start: Math.max(0, Math.min(secs - 0.5, Math.round(start / SNAP) * SNAP)) })
  const down = (e) => { if (!canMove || locked) return; e.currentTarget.setPointerCapture?.(e.pointerId); hold.current = { x: e.clientX, from: fix.start, w: e.currentTarget.parentElement.getBoundingClientRect().width } }
  const move = (e) => { const h = hold.current; if (h) to(h.from + ((e.clientX - h.x) / h.w) * secs) }
  const up = () => { hold.current = null }
  const key = (e) => { const d = { ArrowLeft: -SNAP, ArrowRight: SNAP }[e.key]; if (d && canMove && !locked) { e.preventDefault(); to(fix.start + d) } }
  const gap = event && fix.start - event.at
  const row = (height - 26) / 2
  return (
    <div dir="ltr" className="relative w-full select-none rounded-xl bg-[#13212c] px-3 pb-2" style={{ height }}>
      <div className="relative h-full">
        {/* seconds */}
        <div className="relative h-[20px]">
          {Array.from({ length: Math.floor(secs) + 1 }, (_, s) => <span key={s} className="absolute top-[3px] -translate-x-1/2 text-[12px] font-bold tabular-nums leading-none text-slate-400 first:translate-x-0" style={{ left: pct(s) }}>{s}{s === 0 ? ' s' : ''}</span>)}
        </div>
        {/* the film */}
        <div className="relative overflow-hidden rounded-lg bg-slate-700" style={{ height: row - 4 }}>
          <div className="absolute inset-0 flex">{Array.from({ length: 8 }, (_, i) => <span key={i} className="h-full flex-1 border-r border-black/40 bg-cover bg-center" style={film.strip ? { backgroundImage: `url(${film.strip})`, backgroundSize: '800% 100%', backgroundPosition: `${(i / 7) * 100}% 0` } : { backgroundImage: `url(${film.photo})`, backgroundPosition: `${(film.keep?.[0] ?? 0.5) * 100}% ${(film.keep?.[1] ?? 0.5) * 100}%` }} />)}</div>
          {event && (
            <span className="absolute inset-y-0 flex items-center" style={{ left: pct(event.at) }}>
              <span className="absolute inset-y-0 left-0 w-[4px] -translate-x-1/2 bg-[#ffc800]" />
              <span dir={lang === 'he' ? 'rtl' : undefined} className="ml-2 whitespace-nowrap rounded-md bg-[#ffc800] px-2 py-0.5 text-[13px] font-black text-slate-900">{pick3(lang, event.words)}</span>
            </span>
          )}
        </div>
        {/* its sound */}
        <div className="relative mt-1 rounded-lg bg-[#0b151d]" style={{ height: row }}>
          {event && canMove && !fix.off && gap >= 0.25 && (
            <span className="absolute inset-y-0 flex items-center justify-center border-l-4 border-[#ffc800] text-[13px] font-black tabular-nums text-[#ffd84d]" style={{ left: pct(event.at), width: pct(gap) }}>
              <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-[#ffc800]/70" /><span className="relative rounded bg-[#0b151d] px-1.5">{gap.toFixed(2).replace(/\.?0+$/, '')} s</span>
            </span>
          )}
          {!fix.off && (
            <button type="button" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} aria-label={t(lang, `The sound starts at ${fix.start} seconds. Drag it, or use the arrow keys`, `Le son commence à ${fix.start} secondes. Fais-le glisser, ou utilise les flèches`, `הקול מתחיל אחרי ${fix.start} שניות. גררו אותו, או השתמשו במקשי החצים`)}
              className={`absolute inset-y-0 touch-none overflow-hidden rounded-lg border-2 ${right ? 'border-[#7bdc3a] bg-[#3d7a1c]' : 'border-[#7fd4ff] bg-[#0f6d9c]'} ${canMove && !locked ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'} ${canMove && !locked ? 'scene-nudge' : ''}`}
              style={{ left: pct(fix.start), width: pct(Math.max(0.35, long)) }}>
              <svg viewBox={`0 0 ${bars.length * 10} 100`} preserveAspectRatio="none" className="absolute inset-x-1 inset-y-0 h-full w-[calc(100%-8px)] fill-white/90">
                {bars.map((v, k) => { const h = Math.max(4, v * 92 * (0.2 + 0.8 * LOUDNESS[fix.loud])); return <rect key={k} x={k * 10 + 2} width="6" rx="3" y={50 - h / 2} height={h} /> })}
              </svg>
            </button>
          )}
          {fix.off && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute inset-0 flex items-center justify-center rounded-lg border-2 border-dashed border-slate-600 text-sm font-black text-slate-400">{t(lang, 'no sound', 'pas de son', 'אין קול')}</span>}
        </div>
        <span ref={head} className="pointer-events-none absolute bottom-0 top-[16px] z-10 w-[3px] -translate-x-1/2 rounded bg-[#ff5a4d]"><span className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#ff5a4d]" /></span>
      </div>
    </div>
  )
}

export default function Editor({ ref, box, lang, film, sound, fix, onFix, tools, locked = false, marks = {}, right = false, onPlay, over }) {
  const sounds = useSounds({ s: sound.url })
  const video = useRef(null)
  const { later, clear } = useLater()
  const [playing, setPlaying] = useState(null)
  const [fx, setFx] = useState(null)
  const buffer = sounds.s
  const bars = useMemo(() => (buffer ? peaks(buffer, 36) : Array(36).fill(0.3)), [buffer])
  const settled = buffer ? { ...sound, secs: sound.secs || buffer.duration } : { secs: 2, ...sound }

  const halt = () => { clear(); stopAll(); video.current?.pause(); setPlaying(null) }
  const say = (f, { when = 0, ms }) => play(buffer, { rate: rateAt(f.pitch, sound.own), loud: LOUDNESS[f.loud] * (sound.gain || 1) * evenRate(rateAt(f.pitch, sound.own)), when, ms, offset: sound.from || 0, loop: !!sound.loop })
  /** The film from the start, with its sound as it is set now. */
  const run = async (f = fix) => {
    halt(); audio()
    if (video.current) { video.current.currentTime = 0; try { await video.current.play() } catch { /* shown still */ } }
    setPlaying({ at: performance.now() })
    onPlay?.()
    if (!f.off) {
      const long = sound.loop ? film.secs - f.start : Math.min(film.secs - f.start, settled.secs / rateAt(f.pitch, sound.own))
      say(f, { when: f.start, ms: long * 1000 })
    }
    for (const e of film.effects || []) later(e.at * 1000, () => setFx((x) => ({ kind: e.kind, n: (x?.n || 0) + 1 })))
    later(film.secs * 1000, () => { video.current?.pause(); setFx(null); setPlaying(null) })
  }
  useImperativeHandle(ref, () => ({ run, halt, ready: !!buffer }))
  useEffect(() => () => stopAll(), [])

  /** A change to the wave is heard at once, for a second. */
  const shape = (v) => {
    const next = { ...fix, loud: v.height, pitch: v.waves }
    onFix(next)
    if (fix.off || !buffer) return
    if (playing) halt(); else stopAll()
    say(next, { ms: Math.min(1300, (settled.secs / rateAt(next.pitch, sound.own)) * 1000) })
  }

  const upright = box.w < box.h * 1.05
  const short = box.h < 330
  const pad = upright || short ? 10 : 20
  const line = short ? 76 : upright ? 104 : Math.min(140, Math.max(112, box.h * 0.22))
  const inner = { w: box.w - pad * 2, h: box.h - pad * 1.4 - line - 12 }
  const see = upright ? { w: inner.w, h: Math.min((inner.w * 9) / 16, inner.h * 0.5) } : { h: inner.h, w: Math.min((inner.h * 16) / 9, inner.w * 0.6) }
  const value = { height: fix.loud, waves: fix.pitch }
  return (
    <div className="flex h-full flex-col" style={{ padding: `${pad * 0.7}px ${pad}px`, gap: 12 }}>
      <div className={`flex min-h-0 flex-1 ${upright ? 'flex-col' : ''}`} style={{ gap: upright ? 10 : 18 }}>
        <div className="relative shrink-0 overflow-hidden rounded-2xl bg-black" style={{ width: see.w, height: see.h }}>
          <Picture film={film} video={video} fx={fx} box={see} lang={lang} playing={playing} />
          {over}
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col" style={{ gap: short ? 6 : 12 }}>
          <WaveBoard lang={lang} dark value={value} counts={WAVES} onChange={shape} disabled={locked || fix.off || !tools.includes('wave')} flat={fix.off} colour={right ? '#7bdc3a' : '#7fd4ff'} className={`min-h-[64px] flex-1 ${right ? '!border-[#7bdc3a]' : ''}`} label={t(lang, 'The wave of this sound', 'L’onde de ce son', 'הגל של הקול הזה')}>
            <span dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute start-3 top-2 hidden text-base font-black text-slate-300 sm:block">{t(lang, 'the wave of this sound', 'l’onde de ce son', 'הגל של הקול הזה')}</span>
          </WaveBoard>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            <WaveSteps lang={lang} dark compact value={value} counts={WAVES} onChange={shape} disabled={locked || fix.off || !tools.includes('wave')} marks={{ height: marks.loud, waves: marks.pitch }} />
            {tools.includes('off') && (
              <button type="button" disabled={locked} onClick={() => { halt(); onFix({ ...fix, off: !fix.off }) }}
                className={`flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-b-[5px] border-slate-950 px-4 text-[15px] font-black text-white transition-all active:translate-y-[2px] active:border-b-2 disabled:opacity-30 sm:text-lg short:!min-h-[40px] short:!text-sm ${fix.off ? 'bg-[#0f6d9c] hover:bg-[#1380b6]' : 'bg-slate-600 hover:bg-slate-500'}`}>
                {fix.off ? <Volume2 className="h-5 w-5" strokeWidth={3} /> : <VolumeX className="h-5 w-5" strokeWidth={3} />}
                {fix.off ? t(lang, 'Put a sound in', 'Mettre un son', 'להוסיף קול') : t(lang, 'Take the sound out', 'Enlever le son', 'להוציא את הקול')}
              </button>
            )}
          </div>
        </div>
      </div>
      <Timeline film={film} sound={settled} bars={bars} fix={fix} onFix={(f) => { if (playing) halt(); onFix(f) }} locked={locked} canMove={tools.includes('time')} playing={playing} lang={lang} height={line} right={right} />
    </div>
  )
}
