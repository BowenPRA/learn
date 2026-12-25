// A FILM AND ITS SOUND. With `tools` the sound's wave is beside the film, to shape: taller, more
// waves, or both. The sound is a real recording, and more waves really is the recording played
// faster, so a change is heard at once. Without tools the film is alone, with `children` (the
// answers to tap) under it. Clip.jsx sets a job on it, Studio.jsx lets the student play.
//
//   film    { film | photo, keep, effects: [{ at, kind }], secs }
//   sound   { url, own, loop, from, secs }   `own` = the pitch level it was recorded at
//   fix     { loud, pitch, start, off }      `start` in seconds, `off` = no sound
//   tools   which of 'height', 'waves' are out
//   next    the wave is what to change now: its buttons are orange
//   auto    the film plays by itself, silent, as the screen opens
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { coverBox, pick3, t, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { WaveBoard, WaveSteps } from '../../../../components/scenes/WaveBoard.jsx'
import { audio, play, stopAll } from '../../../../utils/soundDesk.js'
import { LOUDNESS, evenRate, rateAt } from '../../../../utils/soundMarks.js'

const WAVES = [2, 3, 6, 10, 17] // waves drawn at each pitch level, about 1.75 times as many each time

/** The picture: a film, or a photo that moves a little and flashes or shakes on time. */
function Picture({ film, video, fx, box, lang, playing, auto }) {
  if (film.film) return <video ref={video} src={film.film} poster={film.poster} autoPlay={auto} muted playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />
  const p = coverBox(film.size, box, ...(film.keep || []))
  const go = fx && { hit: 'scene-quake', buzz: 'scene-shake' }[fx.kind]
  return (
    <div key={playing ? playing.at : 'still'} className="absolute inset-0" style={playing ? { animation: `scene-pan ${film.secs}s linear forwards` } : undefined}>
      <img key={fx?.n} src={film.photo} alt={pick3(lang, film.name)} draggable={false} className={`absolute max-w-none ${go || ''}`} style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
      {fx?.kind === 'flash' && <div key={`f${fx.n}`} className="scene-flash pointer-events-none absolute inset-0 bg-white" />}
    </div>
  )
}

export default function Editor({ ref, box, lang, film, sound, fix, onFix, tools = [], locked = false, marks = {}, right = false, next = false, auto = false, over, children }) {
  const sounds = useSounds({ s: sound.url })
  const video = useRef(null)
  const { later, clear } = useLater()
  const [playing, setPlaying] = useState(null)
  const [fx, setFx] = useState(null)
  const buffer = sounds.s
  const secs = sound.secs || buffer?.duration || 2

  const halt = () => { clear(); stopAll(); video.current?.pause(); setPlaying(null) }
  const say = (f, { when = 0, ms }) => play(buffer, { rate: rateAt(f.pitch, sound.own), loud: LOUDNESS[f.loud] * (sound.gain || 1) * evenRate(rateAt(f.pitch, sound.own)), when, ms, offset: sound.from || 0, loop: !!sound.loop })
  /** The film from the start, with its sound as it is set now. */
  const run = async (f = fix) => {
    halt(); audio()
    if (video.current) { video.current.currentTime = 0; try { await video.current.play() } catch { /* shown still */ } }
    setPlaying({ at: performance.now() })
    if (!f.off) {
      const left = film.secs - f.start
      say(f, { when: f.start, ms: (sound.loop ? left : Math.min(left, secs / rateAt(f.pitch, sound.own))) * 1000 })
    }
    for (const e of film.effects || []) later(e.at * 1000, () => setFx((x) => ({ kind: e.kind, n: (x?.n || 0) + 1 })))
    later(film.secs * 1000, () => { video.current?.pause(); setFx(null); setPlaying(null) })
  }
  useImperativeHandle(ref, () => ({ run, halt }))
  useEffect(() => () => stopAll(), [])

  /** A change to the wave is heard at once, for a second. */
  const shape = (v) => {
    const next = { ...fix, loud: v.height, pitch: v.waves }
    onFix(next)
    if (!buffer) return
    if (playing) halt(); else stopAll()
    say(next, { ms: Math.min(1300, (secs / rateAt(next.pitch, sound.own)) * 1000) })
  }

  const upright = box.w < box.h * 1.25 // a square window too: the film is bigger above its wave
  const short = box.h < 330
  const pad = upright || short ? 10 : 20
  const gap = upright || short ? 10 : 18
  const inner = { w: box.w - pad * 2, h: box.h - pad * 1.4 }
  const wide = (w, h) => { const see = Math.min(w, (h * 16) / 9); return { w: see, h: (see * 9) / 16 } }

  if (!tools.length) {
    // the film, and the answers: under it, or beside it where there is no height
    const see = short ? wide(inner.w * 0.58, inner.h) : wide(inner.w, inner.h - (upright ? Math.min(230, inner.h * 0.5) : 96))
    return (
      <div className={`flex h-full items-center justify-center ${short ? '' : 'flex-col'}`} style={{ padding: `${pad * 0.7}px ${pad}px`, gap }}>
        <div className="relative shrink-0 overflow-hidden rounded-2xl bg-black" style={{ width: see.w, height: see.h }}>
          <Picture film={film} video={video} fx={fx} box={see} lang={lang} playing={playing} auto={auto} />
          {over}
        </div>
        <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex shrink-0 justify-center ${short ? 'min-w-0 !shrink flex-1 flex-col gap-2' : upright ? 'w-full flex-col gap-2.5' : 'flex-wrap gap-4'}`}>{children}</div>
      </div>
    )
  }

  const see = upright ? wide(inner.w, inner.h * 0.5) : wide(inner.w * 0.6, inner.h)
  const value = { height: fix.loud, waves: fix.pitch }
  const only = tools.length === 1 ? tools[0] : undefined
  return (
    <div className={`flex h-full items-center justify-center ${upright ? 'flex-col' : ''}`} style={{ padding: `${pad * 0.7}px ${pad}px`, gap }}>
      <div className="relative shrink-0 overflow-hidden rounded-2xl bg-black" style={{ width: see.w, height: see.h }}>
        <Picture film={film} video={video} fx={fx} box={see} lang={lang} playing={playing} />
        {over}
      </div>
      <div className={`flex min-h-0 min-w-0 flex-col ${upright ? 'w-full flex-1' : 'flex-1'}`} style={{ gap: short ? 6 : 14, ...(upright ? { maxHeight: 330 } : { height: see.h }) }}>
        <WaveBoard lang={lang} dark value={value} counts={WAVES} onChange={shape} only={only} disabled={locked} colour={right ? '#7bdc3a' : '#7fd4ff'} className={`min-h-[64px] flex-1 ${right ? '!border-[#7bdc3a]' : ''}`} label={t(lang, 'The wave of this sound', 'L’onde de ce son', 'הגל של הקול הזה')}>
          <span dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute start-3 top-2 hidden text-base font-black text-slate-300 sm:block">{t(lang, 'the wave of this sound', 'l’onde de ce son', 'הגל של הקול הזה')}</span>
        </WaveBoard>
        <WaveSteps lang={lang} dark compact value={value} counts={WAVES} onChange={shape} only={only} next={next} disabled={locked} marks={{ height: marks.loud, waves: marks.pitch }} />
      </div>
    </div>
  )
}
