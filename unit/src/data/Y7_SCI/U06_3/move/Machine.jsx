// "MOVE THE WORLD", 5. The time machine: free play, nothing marked. The whole Earth, to turn with a
// finger or the two arrows; any time from 225 million years ago to 50 million years from now; and a
// place to follow, with the way it has come. Four things to look for tick themselves off.
// The past is the real plate model. The future is only today's speeds carried on (earth/turns.js).
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor } from '../../../../components/scenes/kit.js'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import { CITIES } from '../../../../utils/earthMarks.js'
import Earth from '../earth/Earth.jsx'
import { FUTURE, OLDEST, kmBetween, lonLat, ortho, rode, turnsAt } from '../earth/turns.js'
import { Star } from '../earth/bits.jsx'

const PLACES = [
  { id: 'hoian', words: ['Hội An', 'Hội An', 'הוי אן'] }, { id: 'paris', words: ['Paris', 'Paris', 'פריז'] }, { id: 'newyork', words: ['New York', 'New York', 'ניו יורק'] },
  { id: 'delhi', words: ['Delhi', 'Delhi', 'דלהי'] }, { id: 'sydney', words: ['Sydney', 'Sydney', 'סידני'] }, { id: 'rio', words: ['Rio', 'Rio', 'ריו'] },
]
const FIND = [
  { id: 'one', words: ['all the land in one piece', 'une seule grande terre', 'כל היבשה בחתיכה אחת'], ok: (time) => time >= 200 },
  { id: 'atlantic', words: ['the Atlantic begins to open', 'l’Atlantique commence à s’ouvrir', 'האטלנטי מתחיל להיפתח'], ok: (time) => time >= 100 && time <= 130 },
  { id: 'island', words: ['India is an island', 'l’Inde est une île', 'הודו היא אי'], ok: (time) => time >= 50 && time <= 95 },
  { id: 'future', words: ['Australia reaches Asia', 'l’Australie touche l’Asie', 'אוסטרליה מגיעה לאסיה'], ok: (time) => time <= -40 },
]
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export function Machine({ scene, lang, done, onDone }) {
  const [time, setTime] = useState(OLDEST)
  const [ball, setBall] = useState([20, 8])
  const [place, setPlace] = useState('hoian')
  const [playing, setPlaying] = useState(false)
  const [found, setFound] = useState([])
  const [begun, setBegun] = useState(false) // nothing pressed yet: say what to do
  const rtl = lang === 'he' ? 'rtl' : undefined
  useEffect(() => { if (!done) onDone(0) }, []) // eslint-disable-line react-hooks/exhaustive-deps -- free play: open from the start
  const see = (v) => { setBegun(true); setTime(v); setFound((l) => { const more = FIND.filter((f) => f.ok(v) && !l.includes(f.id)).map((f) => f.id); return more.length ? [...l, ...more] : l }) }
  const now = useRef({})
  useEffect(() => { now.current = { time, see } })
  useEffect(() => {
    if (!playing) return undefined
    let id
    let last = null
    const step = (ms) => {
      const next = now.current.time - (last == null ? 0 : ((ms - last) / 1000) * 20) // 20 million years a second
      last = ms
      if (next <= FUTURE) { now.current.see(FUTURE); setPlaying(false); return }
      now.current.see(next)
      id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [playing])
  const city = CITIES.find((c) => c.id === place)
  const years = Math.round(time / 5) * 5
  const way = Math.round(kmBetween(rode(city.on, city.lon, city.lat, time), rode(city.on, city.lon, city.lat, 0)) / 100) * 100
  const name = pick3(lang, PLACES.find((p) => p.id === place).words)
  const spin = (d) => setBall(([lo, la]) => [lo + d, la])
  const when = years > 0 ? t(lang, `${years} million years ago`, `il y a ${years} millions d’années`, `לפני ${years} מיליון שנה`) : years < 0 ? t(lang, `in ${-years} million years`, `dans ${-years} millions d’années`, `בעוד ${-years} מיליון שנה`) : t(lang, 'today', 'aujourd’hui', 'היום')
  const chip = (on) => `rounded-xl border-2 px-2 py-1.5 text-xs font-black transition-colors sm:px-4 sm:text-base short:!px-1.5 short:!py-0 short:!text-xs ${on ? 'border-[#7fd4ff] bg-[#075985] text-white' : 'border-white/25 bg-white/10 text-white hover:bg-white/20'}`
  return (
    <Frame lang={lang} dark done
      ask={t(lang, 'Time machine: turn the Earth, and go to any time.', 'Machine à remonter le temps : tourne la Terre et va où tu veux.', 'מכונת זמן: סובבו את כדור הארץ, ולכו לכל זמן.')}
      say={{ kind: 'hint', text: !begun || years === 0 ? t(lang, 'Pull the round button, or press Play.', 'Tire le bouton rond, ou appuie sur Lecture.', 'משכו את הכפתור העגול, או לחצו על הפעלה.')
        : years < 0 ? t(lang, 'The future is a guess: the plates go on as they go today.', 'Le futur est une supposition : les plaques continuent comme aujourd’hui.', 'העתיד הוא ניחוש: הלוחות ממשיכים כמו היום.')
          : t(lang, `${name} was ${way} km from where it is today.`, `${name} était à ${way} km de sa place d’aujourd’hui.`, `${name}: ${way} ק"מ מהמקום שלה היום.`) }}
      actions={<Go icon={playing ? Pause : Play} onClick={() => { if (!playing && time <= FUTURE + 0.5) see(OLDEST); setPlaying((v) => !v) }}>{playing ? t(lang, 'Stop', 'Arrêter', 'עצירה') : t(lang, 'Play', 'Lecture', 'הפעלה')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        return (
          <div className={`flex h-full gap-3 px-3 pb-2 sm:gap-5 sm:px-6 sm:pb-4 ${upright ? 'flex-col' : 'flex-row'}`}>
            <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-3xl"><Globe time={time} ball={ball} setBall={setBall} city={city} name={name} lang={lang} />
              {[[-1, ChevronLeft, 'start-2', ['Turn left', 'Tourner à gauche', 'לסובב שמאלה']], [1, ChevronRight, 'end-2', ['Turn right', 'Tourner à droite', 'לסובב ימינה']]].map(([d, Icon, side, words]) => (
                <button key={d} type="button" onClick={() => spin(d * 30)} aria-label={t(lang, ...words)} dir="ltr" className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/40 bg-black/50 text-white hover:bg-black/75 ${side} short:!h-9 short:!w-9`}><Icon className="h-6 w-6" strokeWidth={3} /></button>
              ))}
            </div>
            <div dir={rtl} className={`flex shrink-0 flex-col justify-center gap-1.5 sm:gap-4 short:!gap-1 ${upright ? '' : 'w-[42%] max-w-[34rem]'}`}>
              <div className="text-center font-black leading-none text-[#ffab3d]" style={{ fontSize: Math.min(46, box.w * (upright ? 0.07 : 0.034), box.h * 0.12) }}>{when}</div>
              <div dir="ltr" className="px-1">
                <input type="range" min={-OLDEST} max={-FUTURE} step="1" value={-time} onChange={(e) => { setPlaying(false); see(-Number(e.target.value)) }} aria-label={t(lang, 'Time', 'Le temps', 'זמן')} aria-valuetext={when} className="h-8 w-full cursor-pointer accent-[#ff8f2b] short:!h-5" />
                <div className="flex justify-between text-xs font-black text-white/80 sm:text-sm">{[t(lang, '225 million years ago', 'il y a 225 millions d’années', 'לפני 225 מיליון שנה'), t(lang, 'the future', 'le futur', 'העתיד')].map((w) => <span key={w} dir={rtl}>{w}</span>)}</div>
              </div>
              <div className="flex flex-wrap justify-center gap-1 sm:gap-2 short:!gap-1">{PLACES.map((p) => <button key={p.id} type="button" aria-pressed={place === p.id} onClick={() => { setBegun(true); setPlace(p.id); const c = CITIES.find((q) => q.id === p.id); const [lo, la] = lonLat(rode(c.on, c.lon, c.lat, time)); setBall([lo, clamp(la, -40, 40)]) }} className={chip(place === p.id)}>{pick3(lang, p.words)}</button>)}</div>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 rounded-2xl bg-white/10 p-2.5 text-xs font-bold leading-tight text-white sm:grid-cols-1 sm:p-3 sm:text-base short:!grid-cols-2 short:!gap-0.5 short:!p-1 short:!text-[11px]">
                <li className="col-span-full font-black text-white/70 max-sm:hidden short:!hidden">{t(lang, 'Can you find…', 'Peux-tu trouver…', 'אתם מוצאים…')}</li>
                {FIND.map((f) => { const on = found.includes(f.id); return <li key={f.id} className={`flex items-center gap-2 ${on ? 'text-[#b9e59a]' : ''}`}><span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-[#3d7a1c] bg-[#3d7a1c] text-white' : 'border-white/50'}`}>{on && <Check className="h-3.5 w-3.5" strokeWidth={4} />}</span>{pick3(lang, f.words)}</li> })}
              </ul>
              {scene.credits && <Thanks lang={lang} credits={scene.credits} label={['Who made these photos, maps and films?', 'Qui a fait ces photos, ces cartes et ces films ?', 'מי עשה את התמונות, המפות והסרטים?']} />}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Globe({ time, ball, setBall, city, name, lang }) {
  const holder = useRef(null)
  const [box, setBox] = useState(null)
  useEffect(() => {
    const el = holder.current
    const watch = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  const g = useMemo(() => { if (!box?.w) return null; const { W, H } = unitsFor(box, { tall: 600, wide: 600 }); return { W, H, cx: W / 2, cy: H / 2, r: Math.min(W, H) * 0.46 } }, [box])
  const drag = useRef(null)
  const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, ball }; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const k = 75 / ((Math.min(box.w, box.h) * 0.46) || 1) // degrees a pixel
    setBall([d.ball[0] - (e.clientX - d.x) * k, clamp(d.ball[1] + (e.clientY - d.y) * k, -75, 75)])
  }
  const map = g && ortho(g.cx, g.cy, g.r, ...ball)
  const track = []
  if (map) for (let k = OLDEST; k >= time - 0.01; k -= 5) { const v = rode(city.on, city.lon, city.lat, k); track.push(map.front(v) ? map.dot(v) : null) }
  const here = map && rode(city.on, city.lon, city.lat, time)
  const [x, y] = map ? map.dot(here) : [0, 0]
  return (
    <div ref={holder} className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing" onPointerDown={down} onPointerMove={move} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
      {g && (
        <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} ball={ball} turns={turnsAt(time)} lit={1} sea="#2280ba" deep="#0d3b63" out="#0b151d" label={t(lang, 'The whole Earth. Drag it to turn it.', 'La Terre entière. Fais-la glisser pour la tourner.', 'כדור הארץ כולו. גררו כדי לסובב.')}>
          {track.map((p, i) => p && <circle key={i} cx={p[0]} cy={p[1]} r="4.5" fill="#ffd400" stroke="#07111c" strokeWidth="2" className="pointer-events-none" />)}
          {map.front(here) && <Star x={x} y={y} s={0.8} name={name} lang={lang === 'he' ? 'en' : lang} side={x > g.cx + g.r * 0.35 ? -1 : 1} />}
        </Earth>
      )}
    </div>
  )
}
