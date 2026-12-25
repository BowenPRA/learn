// THE LAST SCREEN OF "FIND IT IN THE DARK": the echo studio. Tap a place and a sound, and hear it
// there: a real recording with that place's echoes worked out (PLACES in utils/echoMarks.js,
// inPlace in utils/soundDesk.js) and drawn, blue for the sound itself, orange for what comes
// back. Nothing is marked. The makers of the photos and sounds are thanked here.
import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import { pick3, t, useFrames, useSounds } from '../../../../components/scenes/kit.js'
import { inPlace, peaks, play, stopAll } from '../../../../utils/soundDesk.js'
import { BACK, OUT } from '../lesson/guesses.js'

const BARS = 90

export function Places({ scene, lang, done, onDone }) {
  const { places, sounds: list, credits } = scene
  const sounds = useSounds(Object.fromEntries(list.map((s) => [s.id, s.url])))
  const [p, setP] = useState(0)
  const [s, setS] = useState(0)
  const [heard, setHeard] = useState(null) // { bars, own, secs, turn }
  const at = useRef(null)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  const run = async (pi = p, si = s) => {
    const place = places[pi]
    const sound = list[si]
    const buffer = sounds[sound.id]
    stopAll()
    if (!done) onDone(0, null)
    if (!buffer) return
    const use = sound.use || [0, buffer.duration]
    if (!place.echo) { at.current = null; setHeard({ silent: true }); return }
    const made = await inPlace(buffer, { ...place.echo, use })
    if (!alive.current) return
    const secs = Math.max(made.duration, 2.4)
    const got = peaks(made, Math.round((BARS * made.duration) / secs)).map((v) => v ** 0.55)
    stopAll()
    play(made, { loud: 0.95 })
    at.current = performance.now()
    setHeard({ bars: got, own: use[1], secs })
  }
  const chip = (on) => `shrink-0 rounded-xl border-2 px-3.5 py-2 text-[15px] font-black transition-colors sm:text-base short:!py-1 short:!text-sm ${on ? 'border-[#7fd4ff] bg-[#0f6d9c] text-white' : 'border-slate-600 bg-slate-800 text-slate-200 hover:border-slate-400'}`
  const place = places[p]
  return (
    <Frame lang={lang} dark done={done} ask={t(lang, 'Echo studio: any sound, any place.', 'Studio d’échos : n’importe quel son, n’importe où.', 'אולפן ההדים: כל קול, בכל מקום.')}
      say={{ kind: 'hint', text: heard?.silent ? t(lang, 'Silence: there is no air on the Moon. No sound, so no echo.', 'Silence : il n’y a pas d’air sur la Lune. Pas de son, donc pas d’écho.', 'שקט: אין אוויר על הירח. אין קול, אז אין הד.')
        : heard && place.say ? pick3(lang, place.say) : t(lang, 'Tap a place, or a sound, and listen. No marks here: have fun!', 'Touche un endroit ou un son, et écoute. Rien n’est noté : amuse-toi !', 'לחצו על מקום או על קול, והקשיבו. כאן אין ציונים: תיהנו!') }}
      actions={<Go icon={Play} onClick={() => run()}>{t(lang, 'Play', 'Écouter', 'הפעלה')}</Go>}>
      {() => (
        <div className="flex h-full flex-col gap-2 pt-1">
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex shrink-0 flex-col gap-2 px-3 sm:px-5 short:!flex-row short:!gap-4">
            {[[t(lang, 'Place', 'Endroit', 'מקום'), places, p, (k) => { setP(k); run(k, s) }], [t(lang, 'Sound', 'Son', 'קול'), list, s, (k) => { setS(k); run(p, k) }]].map(([name, items, on, set]) => (
              <div key={name} className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] short:!min-w-0 short:!flex-1">
                <span className="w-14 shrink-0 text-sm font-black text-slate-400 sm:w-20 sm:text-base">{name}</span>
                {items.map((x, k) => <button key={x.id} type="button" onClick={() => set(k)} className={chip(k === on)}>{pick3(lang, x.name)}</button>)}
              </div>
            ))}
          </div>
          <div className="relative mx-3 min-h-0 flex-1 overflow-hidden rounded-2xl border-2 border-slate-600 sm:mx-5">
            <img key={place.id} src={place.pic} alt={pick3(lang, place.name)} draggable={false} className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-500" style={{ objectPosition: place.keep }} />
            <Drawn heard={heard} at={at} lang={lang} />
          </div>
          <Thanks lang={lang} credits={credits} />
        </div>
      )}
    </Frame>
  )
}

/** The sound and its echoes along the foot of the photo, drawn as they are heard. */
function Drawn({ heard, at, lang }) {
  const box = useRef(null)
  useFrames(() => {
    if (!box.current || !heard?.bars) return
    const k = at.current == null ? 1 : Math.min(1, (performance.now() - at.current) / 1000 / heard.secs)
    box.current.style.clipPath = `inset(0 ${(100 - k * 100).toFixed(1)}% 0 0)`
  })
  if (!heard) return null
  return (
    <div dir="ltr" className="absolute inset-x-0 bottom-0 h-[26%] min-h-[66px] bg-[#07111c]/85">
      {heard.silent ? <span className="absolute inset-x-0 top-1/2 h-[3px] bg-slate-500" /> : (
        <svg ref={box} viewBox={`0 0 ${BARS * 10} 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {heard.bars.map((v, i) => { const h = Math.max(2, v * 88); return <rect key={i} x={i * 10 + 2} y={50 - h / 2} width="6.5" height={h} rx="3" fill={((i + 0.5) / BARS) * heard.secs < heard.own ? OUT : BACK} /> })}
        </svg>
      )}
      {!heard.silent && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-full end-2 mb-1.5 flex gap-2 text-xs font-black sm:text-base"><b className="rounded-full bg-black/75 px-3 py-0.5 text-[#5cc3ff]">{t(lang, 'the sound', 'le son', 'הקול')}</b><b className="rounded-full bg-black/75 px-3 py-0.5 text-[#ffab3d]">{t(lang, 'its echoes', 'ses échos', 'ההדים שלו')}</b></span>}
    </div>
  )
}
