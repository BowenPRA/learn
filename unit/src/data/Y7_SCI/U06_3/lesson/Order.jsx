// SCREEN 7. Four maps of the Earth, mixed up: tap them from the oldest to today. Each is the real
// plate model's map of that time, drawn once (pictures in earth/gl.js). Then one map runs through
// all 225 million years, with a star on Hội An.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Play, RotateCcw, X } from 'lucide-react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { TIMES, oldest, worth } from '../../../../utils/earthMarks.js'
import Earth, { PlainEarth } from '../earth/Earth.jsx'
import { pictures } from '../earth/gl.js'
import { hammer, rode, turnsAt } from '../earth/turns.js'
import { Star, Words } from '../earth/bits.jsx'

const MIXED = [100, 0, 225, 150]
const PIC = { cx: 340, cy: 170, r: 336, out: '#0b1a2a' }
const YEARS = {
  225: ['225 million years ago', 'il y a 225 millions d’années', 'לפני 225 מיליון שנה'],
  150: ['150 million years ago', 'il y a 150 millions d’années', 'לפני 150 מיליון שנה'],
  100: ['100 million years ago', 'il y a 100 millions d’années', 'לפני 100 מיליון שנה'],
  0: ['today', 'aujourd’hui', 'היום'],
}
const WHY = { // why this map is not next
  150: ['Here the land has started to break. Is there a map with all the land in one piece?', 'Ici, les terres commencent à se casser. Y a-t-il une carte avec une seule terre ?', 'כאן היבשה התחילה להישבר. יש מפה שבה כל היבשה היא חתיכה אחת?'],
  100: ['Here there is already an ocean between South America and Africa. That is later.', 'Ici, il y a déjà un océan entre l’Amérique du Sud et l’Afrique. C’est plus tard.', 'כאן כבר יש אוקיינוס בין דרום אמריקה לאפריקה. זה מאוחר יותר.'],
  0: ['This is the Earth today. It comes last.', 'C’est la Terre aujourd’hui. Elle vient en dernier.', 'זה כדור הארץ היום. הוא האחרון.'],
}

export function Order({ lang, done, onDone }) {
  const [taken, setTaken] = useState(done ? TIMES : [])
  const [miss, setMiss] = useState(null)
  const [phase, setPhase] = useState(done ? 'told' : 'sort') // sort → sorted → run → told
  const [pics, setPics] = useState(null)
  const [time, send] = useGlide(done ? 0 : 225)
  const misses = useRef(0)
  const { later, clear } = useLater()
  useEffect(() => {
    let alive = true
    pictures('order', MIXED.map((m) => ({ ...PIC, turns: turnsAt(m) })), 680, 340).then((l) => alive && setPics(l || 'plain'))
    return () => { alive = false }
  }, [])
  const tap = (m) => {
    if (phase !== 'sort' || taken.includes(m)) return
    if (m !== oldest(taken)) { misses.current += 1; setMiss(m); return }
    setMiss(null); setTaken([...taken, m])
    if (taken.length === 3) setPhase('sorted')
  }
  const run = () => {
    clear(); setPhase('run'); send(225, 0)
    later(900, () => send(0, 9))
    later(10200, () => { setPhase('told'); if (!done) onDone(2 * worth(misses.current)) })
  }
  const map = phase === 'run' || phase === 'told'
  return (
    <Frame lang={lang} photo={map} done={done || phase === 'told'}
      ask={phase === 'told' ? t(lang, 'The land broke up and moved. It is still moving.', 'Les terres se sont cassées et ont bougé. Elles bougent encore.', 'היבשה נשברה וזזה. היא עדיין זזה.')
        : phase === 'run' ? t(lang, 'Follow the star: that is Hội An.', 'Suis l’étoile : c’est Hội An.', 'עקבו אחרי הכוכב: זאת הוי אן.')
          : phase === 'sorted' ? t(lang, 'One land became many.', 'Une seule terre est devenue plusieurs.', 'מיבשה אחת נעשו הרבה.')
            : t(lang, 'Tap the four maps in order. Start with the oldest.', 'Touche les quatre cartes dans l’ordre. Commence par la plus ancienne.', 'לחצו על ארבע המפות לפי הסדר. התחילו מהעתיקה ביותר.')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, 'India moved a long way north and hit Asia. Hội An moved with Asia all the way.', 'L’Inde a beaucoup avancé vers le nord et a heurté l’Asie. Hội An a voyagé avec l’Asie, tout le temps.', 'הודו נעה הרבה צפונה ופגעה באסיה. הוי אן נעה עם אסיה כל הדרך.') }
        : phase === 'sorted' ? { kind: 'good', text: t(lang, 'Now press Watch it move.', 'Appuie maintenant sur La voir bouger.', 'עכשיו לחצו על לראות איך זה זז.') }
          : miss != null ? { kind: 'miss', text: pick3(lang, WHY[miss]) }
            : { kind: 'hint', text: phase === 'run' ? t(lang, '225 million years in 9 seconds.', '225 millions d’années en 9 secondes.', '225 מיליון שנה ב-9 שניות.')
              : taken.length ? t(lang, 'Good. Which map comes next?', 'Bien. Quelle carte vient ensuite ?', 'יפה. איזו מפה הבאה בתור?') : t(lang, 'Long ago, all the land was one piece.', 'Il y a très longtemps, il n’y avait qu’une seule terre.', 'לפני הרבה זמן כל היבשה הייתה חתיכה אחת.') }}
      actions={phase === 'sorted' ? <Go icon={Play} onClick={run}>{t(lang, 'Watch it move', 'La voir bouger', 'לראות איך זה זז')}</Go>
        : phase === 'told' ? <Go tone="plain" icon={RotateCcw} onClick={run}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}
      under={map ? (box) => <Film box={box} time={time} lang={lang} /> : null}>
      {(box) => {
        if (map) return null
        const pad = box.w < 700 ? 10 : 22
        const cols = box.w > box.h * 0.95 ? 2 : 1
        const w = Math.min((box.w - pad * (cols + 1)) / cols, ((box.h - pad * (4 / cols + 0.4)) / (4 / cols)) * 2)
        return (
          <div className="flex h-full items-center justify-center">
            <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: pad }}>
              {MIXED.map((m, i) => {
                const at = taken.indexOf(m)
                return (
                  <button key={m} type="button" data-map={m} onClick={() => tap(m)} disabled={at >= 0 || phase !== 'sort'} aria-label={t(lang, `Map ${i + 1}`, `Carte ${i + 1}`, `מפה ${i + 1}`)}
                    className={`relative overflow-hidden rounded-2xl border-[4px] bg-[#0b1a2a] transition-all ${at >= 0 ? 'border-[#3d7a1c]' : miss === m ? 'border-[#c2391b]' : 'border-slate-300 hover:border-[#1cb0f6] active:translate-y-[2px]'}`} style={{ height: w / 2 }}>
                    {Array.isArray(pics) && <img src={pics[i]} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
                    {pics === 'plain' && <svg viewBox="0 0 680 340" className="absolute inset-0 h-full w-full"><PlainEarth {...PIC} turns={turnsAt(m)} /></svg>}
                    {at >= 0 && (
                      <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-[#3d7a1c] px-2 py-1 text-base font-black text-white animate-in slide-in-from-bottom-4 duration-300 sm:text-xl short:!py-0 short:!text-xs">
                        <span className="flex h-[1.5em] w-[1.5em] items-center justify-center rounded-full bg-white text-[#2c5a13]">{at + 1}</span>{pick3(lang, YEARS[m])}{phase === 'sorted' && <Check className="h-[1em] w-[1em]" strokeWidth={4} aria-hidden="true" />}
                      </span>
                    )}
                    {miss === m && <span className="absolute start-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#b3432b] text-white animate-in zoom-in duration-200"><X className="h-5 w-5" strokeWidth={4} /></span>}
                  </button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Film({ box, time, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    const r = upright ? W * 0.74 : Math.min(W * 0.485, (H - 130) * 0.99)
    return { W, H, upright, r, cx: upright ? W * 0.43 : W / 2, cy: upright ? H * 0.5 : 112 + (H - 124) / 2 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = hammer(g.cx, g.cy, g.r * 2)
  const [x, y] = map.dot(rode('INC', 108.33, 15.88, time))
  const years = Math.round(time / 5) * 5
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} turns={turnsAt(time)} out="#081624" label={t(lang, 'A map of the whole Earth. The land moves.', 'Une carte de toute la Terre. Les terres bougent.', 'מפה של כל כדור הארץ. היבשה זזה.')}>
      <Star x={x} y={y} s={g.upright ? 0.9 : 1.1} name="Hội An" lang="en" side={x > g.W * 0.72 ? -1 : 1} />
      <text x={g.upright ? g.W / 2 : 40} y={g.upright ? g.H * 0.86 : g.H - 66} textAnchor={g.upright ? 'middle' : 'start'} fontSize={years ? 92 : 62} fontWeight="900" fill="#ffab3d" stroke="#081624" strokeWidth="12" paintOrder="stroke" className="tabular-nums">{years || pick3(lang, YEARS[0])}</text>
      {years > 0 && <Words x={g.upright ? g.W / 2 : 42} y={g.upright ? g.H * 0.92 : g.H - 26} size={30} anchor={g.upright ? 'middle' : 'start'} lang={lang}>{t(lang, 'million years ago', 'millions d’années avant nous', 'מיליון שנה לפני זמננו')}</Words>}
    </Earth>
  )
}
