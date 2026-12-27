// SCREEN 10. The Moon goes round the Earth every month; its path is tilted. One button in one place:
// Go, then Hit! when the shadow will hit. The Moon waits a moment at each date, and its shadow is drawn
// only afterwards. Real dates and heights (eclipseMarks.js). After one mistake everything is slower;
// after two the Moon waits for an answer every time. Then the same with the full Moon.
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play, Target } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { FULL_MOONS, FULL_NODES, NEW_MOONS, NODES, hits, worth } from '../../../../utils/eclipseMarks.js'
import { Space } from '../bits.jsx'
import { calm } from '../move.js'
import Side from '../Side.jsx'
import { longDate, tiltNote } from '../dates.js'
import { Fill } from '../eclipse/Toy.jsx'

const RUNS = [
  { nodes: NODES.slice(3, 9), dates: NEW_MOONS.slice(3, 9), year: () => 2027, full: false },
  { nodes: FULL_NODES, dates: FULL_MOONS, year: () => 2028, full: true },
]

export function Months({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const run = RUNS[go]
  const last = run.dates.length - 1
  const right = run.dates.findIndex((d) => hits(d[2], run.full))
  const [phase, setPhase] = useState(done ? 'told' : 'ready') // ready → move → wait → show → … | wrong | late | right → … → told
  const [i, setI] = useState(done ? right : 0) // the month it goes to, or is at
  const [m, setM] = useState(done ? right : -0.6)
  const [misses, setMisses] = useState(0)
  const got = useRef(0)
  const slow = misses ? 1.8 : 1
  const asks = misses >= 2 // two buttons, and all the time in the world
  const isHit = i === right
  const shown = ['show', 'wrong', 'late', 'right', 'told'].includes(phase)

  // the Moon goes to its next date
  useEffect(() => {
    if (phase !== 'move') return undefined
    let id
    let began = null
    const from = i === 0 ? -0.6 : i - 1
    const ms = calm() ? 1 : 1700 * slow
    const tick = (now) => {
      if (began == null) began = now
      const u = Math.min(1, (now - began) / ms)
      setM(from + (i - from) * (u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2))
      if (u < 1) id = requestAnimationFrame(tick); else setPhase('wait')
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [phase, i, slow])
  // it waits, then its shadow shows, then it goes on
  useEffect(() => {
    if (phase === 'wait' && !asks) { const id = setTimeout(() => { if (isHit) { setMisses((k) => k + 1); setPhase('late') } else setPhase('show') }, 1250 * slow); return () => clearTimeout(id) }
    if (phase === 'show') { const id = setTimeout(() => { setI(i + 1); setPhase('move') }, 1050 * slow); return () => clearTimeout(id) }
    return undefined
  }, [phase, asks, isHit, i, slow])

  const start = () => { setI(0); setM(-0.6); setPhase('move') }
  const press = () => {
    if (phase !== 'wait') return
    if (!isHit) { setMisses((k) => k + 1); setPhase('wrong'); return }
    got.current += worth(misses)
    if (go) { setPhase('told'); onDone(got.current) } else setPhase('right')
  }
  const pass = () => { if (isHit) { setMisses((k) => k + 1); setPhase('late') } else setPhase('show') }
  const goOn = () => { if (phase === 'late' || i >= last) { start(); return } setI(i + 1); setPhase('move') }
  const next = () => { setGo(1); setMisses(0); setI(0); setM(-0.6); setPhase('ready') }

  const told = phase === 'told'
  const date = `${longDate(lang, run.dates[i])} ${run.year()}`
  const over = run.dates[i][2] > 0
  const ask = told ? t(lang, 'The Moon’s path is tilted. In most months there is no eclipse.', 'Le chemin de la Lune est incliné. La plupart des mois, il n’y a pas d’éclipse.', 'המסלול של הירח נטוי. ברוב החודשים אין ליקוי.')
    : go ? t(lang, 'Now the full Moon. Press Hit! when it goes into the Earth’s shadow.', 'Et la pleine Lune ? Appuie sur Touché ! quand elle entre dans l’ombre de la Terre.', 'עכשיו הירח המלא. לחצו על פגיעה! כשהוא נכנס לצל של כדור הארץ.')
      : t(lang, 'The Moon goes round the Earth every month. Press Hit! when its shadow will hit the Earth.', 'La Lune fait le tour de la Terre chaque mois. Appuie sur Touché ! quand son ombre va toucher la Terre.', 'הירח מקיף את כדור הארץ בכל חודש. לחצו על פגיעה! כשהצל שלו יפגע בכדור הארץ.')
  const missed = go ? t(lang, 'Miss. The full Moon goes over the shadow. Press Go on.', 'Raté. La pleine Lune passe au-dessus de l’ombre. Appuie sur Continuer.', 'פספוס. הירח המלא עובר מעל הצל. לחצו על ממשיכים.')
    : over ? t(lang, 'Miss. The shadow goes over the Earth. Press Go on.', 'Raté. L’ombre passe au-dessus de la Terre. Appuie sur Continuer.', 'פספוס. הצל עובר מעל כדור הארץ. לחצו על ממשיכים.')
      : t(lang, 'Miss. The shadow goes under the Earth. Press Go on.', 'Raté. L’ombre passe au-dessous de la Terre. Appuie sur Continuer.', 'פספוס. הצל עובר מתחת לכדור הארץ. לחצו על ממשיכים.')
  const say = told ? { kind: 'good', text: t(lang, 'Hit! 31 December 2028, just before midnight: a red Moon over Hội An.', 'Touché ! 31 décembre 2028, juste avant minuit : une Lune rouge sur Hội An.', 'פגיעה! 31 בדצמבר 2028, קצת לפני חצות: ירח אדום מעל הוי אן.') }
    : phase === 'right' ? { kind: 'good', text: t(lang, 'Hit! 2 August 2027: a part of Spain goes dark.', 'Touché ! 2 août 2027 : il fait nuit dans une partie de l’Espagne.', 'פגיעה! 2 באוגוסט 2027: חלק מספרד מחשיך.') }
      : phase === 'wrong' ? { kind: 'miss', text: missed }
        : phase === 'late' ? { kind: 'miss', text: go ? t(lang, 'It was here: the Moon is in the shadow. Watch again. Press Go.', 'C’était ici : la Lune est dans l’ombre. Regarde encore. Appuie sur Partir.', 'זה היה כאן: הירח בתוך הצל. הסתכלו שוב. לחצו על קדימה.') : t(lang, 'It was here: the shadow hits the Earth. Watch again. Press Go.', 'C’était ici : l’ombre touche la Terre. Regarde encore. Appuie sur Partir.', 'זה היה כאן: הצל פוגע בכדור הארץ. הסתכלו שוב. לחצו על קדימה.') }
          : { kind: 'hint', text: phase === 'ready' ? t(lang, 'Press Go. The Moon stops for a moment every month.', 'Appuie sur Partir. La Lune s’arrête un moment chaque mois.', 'לחצו על קדימה. הירח עוצר לרגע בכל חודש.') : phase === 'show' ? t(lang, 'Miss! No eclipse this month.', 'Raté ! Pas d’éclipse ce mois-ci.', 'פספוס! אין ליקוי בחודש הזה.')
            : go ? t(lang, 'Is the Moon on the straight line behind the Earth?', 'La Lune est-elle sur la ligne droite derrière la Terre ?', 'האם הירח על הקו הישר מאחורי כדור הארץ?') : t(lang, 'Look along a straight line from the Sun.', 'Regarde le long d’une ligne droite depuis le Soleil.', 'הסתכלו לאורך קו ישר מהשמש.') }
  const actions = told ? null
    : phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
      : phase === 'ready' || phase === 'late' ? <Go icon={Play} onClick={start} className="min-w-[8rem]">{t(lang, 'Go', 'Partir', 'קדימה')}</Go>
        : phase === 'wrong' ? <Go icon={Play} onClick={goOn} className="min-w-[8rem]">{t(lang, 'Go on', 'Continuer', 'ממשיכים')}</Go>
          : <>{asks && <Go tone="plain" disabled={phase !== 'wait'} onClick={pass}>{t(lang, 'Miss', 'Raté', 'פספוס')}</Go>}<Go icon={Target} disabled={phase !== 'wait'} onClick={press} className="min-w-[8rem]">{t(lang, 'Hit!', 'Touché !', 'פגיעה!')}</Go></>
  const dateTag = phase !== 'ready' && phase !== 'move'
  return (
    <Frame lang={lang} dark done={done || told} ask={ask} say={say} actions={actions} under={() => <Space />}>
      {() => (
        <div className="flex h-full flex-col">
          <div className="relative min-h-0 flex-1">
            <Fill>{(inner) => <Side box={inner} lang={lang} m={m} nodes={run.nodes} full={run.full} dark={shown ? 1 : 0} hit={isHit} tall={430} line={phase === 'wait' && misses > 0} />}</Fill>
            <span dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute inset-x-3 bottom-1.5 text-center text-xs font-bold italic text-white/75 sm:text-base short:!hidden">{tiltNote(lang)}</span>
            {dateTag && <span key={date} data-date dir={lang === 'he' ? 'rtl' : undefined} className={`absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full border-2 px-5 py-1 text-xl font-black text-white animate-in fade-in zoom-in-90 duration-200 sm:left-[21%] sm:top-[7%] sm:text-3xl short:!top-1 short:!text-base ${shown ? isHit ? 'border-[#8ddb5e] bg-[#3d7a1c]' : 'border-white/50 bg-black/70' : 'border-[#ffd400] bg-black/80'}`}>{date}{shown ? ` · ${isHit ? t(lang, 'hit', 'touché', 'פגיעה') : t(lang, 'miss', 'raté', 'פספוס')}` : ''}</span>}
          </div>
        </div>
      )}
    </Frame>
  )
}
