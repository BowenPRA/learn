// SCREEN 11. Take the air away. An alarm rings in a glass jar and the student works the pump:
// every pull of the handle takes air out and the bell gets quieter, until there is nothing to
// hear while the hammer still hits. Then why. The real film (Edwards Vacuum) is one tap away.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDownToLine, Film, Wind, X } from 'lucide-react'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { AIR, FONT, INK, svgText, t, useFrames } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { bell, bellOff, stopAll } from '../../../../utils/soundDesk.js'
import { restingAir, worth } from '../../../../utils/soundMarks.js'
import { WOOD, WOOD_DARK, electricBell, jar } from '../art.js'
import { clock } from './clock.js'

const PULLS = 6
const LOUD = [0.75, 0.42, 0.22, 0.1, 0.04, 0.012, 0]
const TILES = [
  { id: 'batt', words: ['electricity', 'électricité', 'חשמל'], why: ['Look at the hammer. It is still hitting the bell.', 'Regarde le marteau. Il frappe toujours la cloche.', 'הסתכלו על הפטיש. הוא עדיין מכה בפעמון.'] },
  { id: 'part', gap: 'what', words: ['particles', 'particules', 'חלקיקים'] },
  { id: 'vib', gap: 'do', words: ['vibrate', 'vibrer', 'לרטוט'] },
  { id: 'glass', words: ['glass', 'verre', 'זכוכית'], why: ['The glass was there at the start too, and you heard the bell.', 'Le verre était déjà là au début, et tu entendais la cloche.', 'הזכוכית הייתה שם גם בהתחלה, ושמעתם את הפעמון.'] },
]
const LINES = [[['There are no ', 'Il n’y a plus de ', 'אין '], { gap: 'what', wide: 4 }, [' left to ', ' pour ', ' שיכולים '], { gap: 'do', wide: 3.4 }, ['.', '.', '.']]]

export function Vacuum({ lang, done, onDone }) {
  const [on, setOn] = useState(false) // the alarm
  const [out, setOut] = useState(done ? PULLS : 0) // pulls of the pump
  const [told, setTold] = useState(done)
  const [ask, setAsk] = useState(done) // the question is up
  const [miss, setMiss] = useState('')
  const [film, setFilm] = useState(false)
  const handle = useRef({ t0: -9 })
  const el = useRef({})
  const air = useMemo(() => restingAir({ x0: 142, x1: 378, y0: 128, y1: 408, gap: 24, seed: 7 }).filter((d) => Math.hypot((d.x - 260) / 1, d.y < 230 ? (d.y - 230) * 1.35 : 0) < 116), [])
  const order = useMemo(() => air.map((_, i) => ({ i, k: (i * 7919) % 101 })).sort((a, b) => a.k - b.k).map((x) => x.i), [air])
  const gone = useMemo(() => new Set(order.slice(0, Math.round((out / PULLS) * order.length))), [order, out])

  useEffect(() => { if (on && !film) bell(LOUD[out]); else bellOff() }, [on, out, film])
  useEffect(() => () => stopAll(), [])
  useFrames(() => {
    const p = el.current
    const s = clock()
    const swing = on ? Math.sin(s * 82) * 9 : 0
    if (p.bell) p.bell.innerHTML = electricBell(260, 366, 1.05, swing)
    if (p.handle) {
      const u = Math.min(1, Math.max(0, (s - handle.current.t0) / 0.6))
      p.handle.setAttribute('transform', `translate(0 ${(-74 * Math.sin(Math.PI * u)).toFixed(1)})`)
    }
    if (p.air) p.air.setAttribute('transform', `translate(${on ? (Math.sin(s * 60) * 2.2).toFixed(1) : 0} 0)`)
    if (p.rings) p.rings.setAttribute('opacity', on ? (Math.min(1, LOUD[out] * 1.6) * (0.55 + 0.45 * Math.sin(s * 11))).toFixed(2) : 0)
  })
  const start = () => { bell(LOUD[out]); setOn(true) }
  const pump = () => {
    if (out >= PULLS) return
    handle.current = { t0: clock() }
    setOut(out + 1)
  }
  const empty = out >= PULLS
  const letIn = () => { setOut(0); start() }

  return (
    <Frame lang={lang} done={done}
      ask={told ? t(lang, 'No air, no sound.', 'Pas d’air, pas de son.', 'אין אוויר, אין קול.')
        : ask ? t(lang, 'The hammer still hits the bell. Why is it silent?', 'Le marteau frappe toujours la cloche. Pourquoi ce silence ?', 'הפטיש עדיין מכה בפעמון. למה יש שקט?')
          : !on ? t(lang, 'An alarm in a glass jar. Switch it on.', 'Une alarme dans un bocal en verre. Allume-la.', 'פעמון אזעקה בצנצנת זכוכית. הפעילו אותו.')
            : empty ? t(lang, 'Silence… but look at the hammer!', 'Le silence… mais regarde le marteau !', 'שקט… אבל הסתכלו על הפטיש!') : t(lang, 'Now pump the air out. Keep listening.', 'Pompe l’air pour le faire sortir. Écoute bien.', 'עכשיו שאבו את האוויר החוצה. המשיכו להקשיב.')}
      say={told ? { kind: 'good', text: t(lang, 'A space with no particles is called a vacuum. Sound cannot travel in a vacuum.', 'Un espace sans particules s’appelle le vide (vacuum). Le son ne voyage pas dans le vide.', 'מקום בלי חלקיקים נקרא ריק (vacuum). קול לא יכול לעבור בריק.') }
        : miss ? { kind: 'miss', text: miss }
          : { kind: 'hint', text: ask ? t(lang, 'Finish the sentence.', 'Complète la phrase.', 'השלימו את המשפט.') : !on ? t(lang, 'The dots are the air inside the jar.', 'Les points, c’est l’air dans le bocal.', 'הנקודות הן האוויר שבתוך הצנצנת.') : empty ? '' : t(lang, `Press Pump ${PULLS - out} more ${PULLS - out === 1 ? 'time' : 'times'}.`, `Appuie encore ${PULLS - out} fois sur Pomper.`, PULLS - out === 1 ? 'לחצו על "לשאוב" עוד פעם אחת.' : `לחצו על "לשאוב" עוד ${PULLS - out} פעמים.`) }}
      actions={told ? <><Go tone="plain" icon={Film} className="whitespace-nowrap max-sm:!px-3 max-sm:!text-sm" onClick={() => { setOn(false); setFilm(true) }}>{t(lang, 'See it for real', 'Voir en vrai', 'לראות באמת')}</Go>{empty ? <Go tone="plain" icon={Wind} className="max-sm:hidden short:!inline-flex" onClick={letIn} label={t(lang, 'Let the air in', 'Remettre l’air', 'להכניס אוויר')}><span className="hidden lg:inline">{t(lang, 'Let the air in', 'Remettre l’air', 'להכניס אוויר')}</span></Go> : null}</>
        : !on ? <Go onClick={start}>{t(lang, 'Switch it on', 'Allumer', 'להפעיל')}</Go>
          : ask ? null : empty ? <Go onClick={() => setAsk(true)}>{t(lang, 'Why?', 'Pourquoi ?', 'למה?')}</Go>
            : <Go icon={ArrowDownToLine} onClick={pump}>{t(lang, 'Pump', 'Pomper', 'לשאוב')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const split = ask && !upright
        const pic = { w: split ? box.w * 0.46 : box.w, h: ask && upright ? box.h * 0.5 : box.h }
        // the drawing is 660 by 540: as big as fits, in the middle
        const k = Math.max(540 / pic.h, 660 / pic.w)
        const W = Math.round(pic.w * k)
        const H = Math.round(pic.h * k)
        const dx = (W - 660) / 2 + 14
        const dy = (H - 540) / 2 + 22
        const size = Math.max(22, Math.min(44, box.w * (upright ? 0.056 : 0.03), box.h * 0.09))
        return (
          <div className={`flex h-full ${split ? '' : 'flex-col'}`}>
            <div className="relative shrink-0" style={{ width: pic.w, height: pic.h }}>
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'An alarm in a glass jar, with a pump', 'Une alarme dans un bocal, avec une pompe', 'פעמון בצנצנת זכוכית, עם משאבה')}>
                <g transform={`translate(${dx} ${dy})`}>
                  <path d="M -400 494 H 1100" stroke="#c9d3dc" strokeWidth="5" />
                  <rect x="60" y="420" width="560" height="26" rx="6" fill={WOOD} stroke={INK} strokeWidth="4" />
                  <path d="M 100 446 V 494 M 580 446 V 494" stroke={WOOD_DARK} strokeWidth="16" />
                  <g ref={(n) => { el.current.air = n }}>{air.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="6.5" fill={AIR} style={{ transition: 'opacity .5s, transform .6s', opacity: gone.has(i) ? 0 : 0.85, transform: gone.has(i) ? 'translate(60px, 60px)' : 'none' }} />)}</g>
                  <g ref={(n) => { el.current.bell = n }} />
                  <g dangerouslySetInnerHTML={{ __html: jar(260, 420, 1) }} />
                  <path ref={(n) => { el.current.rings = n }} opacity="0" d="M 108 200 q -40 60 0 120 M 80 176 q -56 84 0 168 M 412 200 q 40 60 0 120 M 440 176 q 56 84 0 168" fill="none" stroke="#c25e12" strokeWidth="9" strokeLinecap="round" />
                  {/* the pump */}
                  <path d="M 388 404 H 470" stroke="#59626c" strokeWidth="18" strokeLinecap="round" />
                  <g className={on && !empty ? 'cursor-pointer' : ''} onClick={on && !empty && !ask ? pump : undefined}>
                    <g ref={(n) => { el.current.handle = n }}><path d="M 530 300 V 210" stroke="#7a8794" strokeWidth="12" /><rect x="482" y="190" width="96" height="26" rx="13" fill="#c25e12" stroke={INK} strokeWidth="4" /></g>
                    <rect x="492" y="262" width="76" height="158" rx="10" fill="#b9c4ce" stroke={INK} strokeWidth="5" />
                    <rect x="504" y="276" width="14" height="130" rx="7" fill="#e6ecf1" />
                    <rect x="470" y="170" width="130" height="260" fill="transparent" />
                  </g>
                  {/* how much air is left */}
                  <g transform="translate(16 128)">
                    <rect x="0" y="0" width="30" height="292" rx="15" fill="#e3e9ee" stroke={INK} strokeWidth="4" />
                    <rect x="5" y={5 + (282 * out) / PULLS} width="20" height={Math.max(0, 282 - (282 * out) / PULLS)} rx="10" fill={AIR} style={{ transition: 'y .5s, height .5s' }} />
                    <text x="15" y="-16" fontFamily={FONT} fontSize="28" fontWeight="800" className="fill-slate-700 dark:fill-slate-200" {...svgText(lang, 'middle')}>{t(lang, 'air', 'air', 'אוויר')}</text>
                  </g>
                </g>
              </svg>
            </div>
            {ask && (
              <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-4 animate-in fade-in slide-in-from-bottom-6 duration-500 sm:px-8">
                <Sentences lang={lang} lines={LINES} tiles={TILES} full={told} size={size} columns="grid-cols-2" onMiss={setMiss} onFill={() => setMiss('')} onAll={(m) => { setTold(true); setMiss(''); onDone(worth(m)) }} />
                {told && <Told size={size * 1.15} small={t(lang, 'a space with no particles', 'un espace sans particules', 'מקום בלי חלקיקים')}>{t(lang, 'a vacuum', 'le vide (vacuum)', 'ריק (vacuum)')}</Told>}
              </div>
            )}
            {film && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-8">
                <div className="relative w-full max-w-5xl" style={{ aspectRatio: '16 / 9', maxHeight: '100%' }}>
                  <iframe className="h-full w-full rounded-2xl" src="https://www.youtube-nocookie.com/embed/oY_9hKdTG8o?start=44&end=118&autoplay=1&rel=0&playsinline=1" title={t(lang, 'An alarm in a vacuum chamber', 'Une alarme dans une chambre à vide', 'פעמון בתא ריק')} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                  <button type="button" onClick={() => setFilm(false)} aria-label={t(lang, 'Close', 'Fermer', 'סגירה')} className="absolute -top-1 end-0 flex h-12 w-12 -translate-y-full items-center justify-center rounded-full bg-white text-slate-900 shadow-xl"><X className="h-7 w-7" strokeWidth={3} /></button>
                </div>
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
