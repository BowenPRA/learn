// "WHO GOES DARK?", 4. An eclipse every month. From the side now: the student changes the Moon's path,
// not the Moon, and plays the year. 13 times in 2027 the Moon goes past on the Sun's side; the dates and
// the heights are real. First every time (a flat path), then the real 2027 (the real tilt).
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { NEW_MOONS, NODES, TILTS, ease, eclipses, worth } from '../../../../utils/eclipseMarks.js'
import { BRUNO, dogOf, hens } from '../art.js'
import { Space, SunView } from '../bits.jsx'
import { calm } from '../move.js'
import Side from '../Side.jsx'
import { shortDate, tiltNote } from '../dates.js'
import { Fill } from './Toy.jsx'

const SECONDS = 10
const WANT = [13, 2]
const FROM = -0.45

export function Year({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'aim') // aim → play → miss | right → … → told
  const [tilt, setTilt] = useState(done ? 2 : 1)
  const [m, setM] = useState(done ? 12.4 : FROM)
  const misses = useRef(0)
  const got = useRef(0)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const part = useTilt(TILTS[tilt])
  const list = eclipses(TILTS[tilt])
  const count = list.filter(Boolean).length
  const shown = phase === 'aim' ? -1 : Math.floor(m + 0.02)
  const i = Math.max(0, Math.min(12, Math.round(m)))
  const dark = phase !== 'aim' ? ease(Math.abs(m - i), 0.17, 0.05) : 0
  const hit = list[i]
  const seen = list.filter((x, k) => x && k <= shown).length

  const change = (d) => { if (phase === 'play') return; setPhase('aim'); setM(FROM); setTilt((k) => Math.max(0, Math.min(2, k + d))) }
  const end = () => {
    if (count !== WANT[go]) { misses.current += 1; setPhase('miss'); return }
    got.current += worth(misses.current)
    misses.current = 0
    if (go) { setPhase('told'); onDone(got.current) } else setPhase('right')
  }
  const play = () => {
    setPhase('play')
    if (calm()) { setM(12.4); end(); return }
    let began = null
    const tick = (ms) => {
      if (began == null) began = ms
      const u = Math.min(1, (ms - began) / 1000 / SECONDS)
      setM(FROM + (12.4 - FROM) * u)
      if (u < 1) frame.current = requestAnimationFrame(tick); else end()
    }
    frame.current = requestAnimationFrame(tick)
  }
  const next = () => { setGo(1); setPhase('aim'); setM(FROM) }

  const ask = phase === 'told' ? t(lang, 'The real path is tilted, so an eclipse is special.', 'Le vrai chemin est incliné : une éclipse, c’est rare.', 'המסלול האמיתי נטוי, ולכן ליקוי הוא דבר מיוחד.')
    : go ? t(lang, 'Now make the real 2027: only 2 solar eclipses.', 'Fais maintenant la vraie année 2027 : seulement 2 éclipses de Soleil.', 'עכשיו תעשו את 2027 האמיתית: רק 2 ליקויי חמה.')
      : t(lang, 'Bruno wants an eclipse every month. Change the Moon’s path.', 'Bruno veut une éclipse chaque mois. Change le chemin de la Lune.', 'ברונו רוצה ליקוי בכל חודש. שנו את המסלול של הירח.')
  const say = phase === 'told' ? { kind: 'good', text: t(lang, '6 February and 2 August. In the other months the shadow goes over or under the Earth.', 'Le 6 février et le 2 août. Les autres mois, l’ombre passe au-dessus ou au-dessous de la Terre.', '6 בפברואר ו-2 באוגוסט. בחודשים האחרים הצל עובר מעל כדור הארץ או מתחתיו.') }
    : phase === 'right' ? { kind: 'good', text: t(lang, 'No tilt: the shadow hits the Earth every time. 13 of 13!', 'Pas d’inclinaison : l’ombre touche la Terre à chaque fois. 13 sur 13 !', 'בלי נטייה: הצל פוגע בכדור הארץ בכל פעם. 13 מתוך 13!') }
      : phase === 'miss' ? { kind: 'miss', text: go ? t(lang, `Too many: ${count}. The real 2027 has only 2. Change the path.`, `Trop : ${count}. En vrai, 2027 en a seulement 2. Change le chemin.`, `יותר מדי: ${count}. ב-2027 האמיתית יש רק 2. שנו את המסלול.`)
        : t(lang, `Only ${count} of 13. In the others the shadow goes over or under the Earth.`, `Seulement ${count} sur 13. Les autres fois, l’ombre passe au-dessus ou au-dessous de la Terre.`, `רק ${count} מתוך 13. בפעמים האחרות הצל עובר מעל כדור הארץ או מתחתיו.`) }
        : phase === 'play' ? { kind: 'hint', text: t(lang, '13 times in 2027 the Moon goes past, on the Sun’s side.', '13 fois en 2027, la Lune passe du côté du Soleil.', '13 פעמים ב-2027 הירח עובר בצד של השמש.') }
          : { kind: 'hint', text: t(lang, 'Press Tilt less or Tilt more. Then press Play the year.', 'Appuie sur Moins incliné ou Plus incliné. Puis sur Jouer l’année.', 'לחצו על פחות נטוי או על יותר נטוי. אחר כך לחצו על להפעיל את השנה.') }
  const free = phase === 'aim' || phase === 'miss'
  const chip = 'pointer-events-auto flex min-h-[52px] items-center gap-2 rounded-2xl border-2 border-b-[5px] border-slate-300 bg-white px-3 text-[15px] font-black leading-tight text-slate-800 active:translate-y-[3px] active:border-b-2 disabled:opacity-35 sm:px-5 sm:text-lg short:!min-h-[42px] short:!text-sm'
  const line = (deg) => <svg viewBox="-16 -13 32 26" className="h-6 w-7 shrink-0" aria-hidden="true"><path d="M -14 0 H 14" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 3" /><path d="M -14 0 H 14" stroke="#c25e12" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${-deg})`} /></svg>
  return (
    <Frame lang={lang} dark ask={ask} say={say} done={done || phase === 'told'} under={() => <Space />}
      actions={phase === 'told' ? null : phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
        : <Go icon={Play} disabled={phase !== 'aim'} onClick={play}>{t(lang, 'Play the year', 'Jouer l’année', 'להפעיל את השנה')}</Go>}>
      {() => (
        <div className="flex h-full flex-col">
          <div className="relative min-h-0 flex-1">
            <Fill>{(inner) => <Side box={inner} lang={lang} m={m} nodes={NODES} part={part} dark={dark} hit={hit} tall={400}
              figures={[{ id: 'hens', deg: 0, svg: hens(hit && dark > 0.5), size: 0.74 }, { id: 'bruno', deg: 58, svg: dogOf(BRUNO, hit && dark > 0.4 ? 'glasses' : 'sit'), size: 0.8 }]} />}</Fill>
            <span dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute inset-x-3 top-1 text-center text-xs font-bold italic text-white/75 sm:text-base short:!hidden">{tiltNote(lang)}</span>
            {phase !== 'aim' && <span data-count dir={lang === 'he' ? 'rtl' : undefined} className="absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-4 py-1 text-lg font-black text-white sm:left-[17%] sm:top-[10%] sm:text-3xl short:!text-lg">{t(lang, `eclipses: ${seen}`, `éclipses : ${seen}`, `ליקויים: ${seen}`)}</span>}
          </div>
          {phase !== 'right' && phase !== 'told' && (
            <div dir={lang === 'he' ? 'rtl' : undefined} className="relative z-10 flex shrink-0 justify-center gap-3 pb-2">
              <button type="button" data-tilt="less" disabled={!free || tilt === 0} onClick={() => change(-1)} className={chip}>{line(6)}{t(lang, 'Tilt less', 'Moins incliné', 'פחות נטוי')}</button>
              <button type="button" data-tilt="more" disabled={!free || tilt === 2} onClick={() => change(1)} className={chip}>{line(26)}{t(lang, 'Tilt more', 'Plus incliné', 'יותר נטוי')}</button>
            </div>
          )}
          <div dir="ltr" className="relative z-10 grid shrink-0 grid-cols-7 gap-1 px-2 pb-2 sm:grid-cols-[repeat(13,minmax(0,1fr))] sm:gap-1.5 sm:px-4 sm:pb-3 short:!grid-cols-[repeat(13,minmax(0,1fr))]">
            {NEW_MOONS.map((d, k) => {
              const open = k <= shown
              return (
                <div key={k} data-month={k} className={`flex flex-col items-center rounded-xl border-2 py-1 text-center font-black text-white transition-colors ${open ? list[k] ? 'border-[#ffd400] bg-[#3a3212]' : 'border-white/30 bg-[#0d1526]' : 'border-dashed border-white/35 bg-[#0d1526]/80'}`}>
                  <span dir={lang === 'he' ? 'rtl' : undefined} className="whitespace-nowrap text-[12px] leading-tight sm:text-[15px] short:!text-[11px]">{shortDate(lang, d)}</span>
                  <svg viewBox="-52 -52 104 104" className="h-6 w-6 sm:h-10 sm:w-10 short:!h-6 short:!w-6" aria-hidden="true">{open ? list[k] ? <SunView v={{ sun: 1, ball: 1.04, apart: 0, cover: 1 }} r={26} /> : <path d="M-20 0H20" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="9" strokeLinecap="round" /> : null}</svg>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </Frame>
  )
}

/** The path swings to its new tilt. */
function useTilt(to) {
  const [v, setV] = useState(to)
  const now = useRef(to)
  useEffect(() => {
    let id
    const step = () => {
      const gap = to - now.current
      now.current = calm() || Math.abs(gap) < 0.01 ? to : now.current + gap * 0.16
      setV(now.current)
      if (now.current !== to) id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [to])
  return v
}
