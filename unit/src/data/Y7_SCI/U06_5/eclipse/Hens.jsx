// "WHO GOES DARK?", 1. The noisy hens. The Sun is off. The student moves the Moon, looks along a
// straight line, and presses Sun on: the light runs out, the Moon's shadow falls, and somebody's day
// goes dark. Three goes: the hens at noon, the hens somewhere else (the trap is the Moon straight over
// their heads), then three wishes at once. After a miss the light stays until the Moon moves, and a
// dotted line keeps showing where the shadow went.
import { useRef, useState } from 'react'
import { ArrowRight, Check, Sun, X } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { WISHES, henMark, kindOf, offBy, sunFrom, worth, wrongWishes } from '../../../../utils/eclipseMarks.js'
import { BRUNO, bowen, dogOf, face, flower, hammock, hens } from '../art.js'
import { NotToScale, Pic, SkyWindow, Space, SunView } from '../bits.jsx'
import { calm, useGlide, useRide } from '../move.js'
import Toy, { Fill, MoonKeys } from './Toy.jsx'
import { viewOf } from './view.js'

const START = [5, -10, 5]
const BED = [-66, -38] // where Mr Bowen's hammock is
const HENS_AT = [0, 66, -28]
const VIEWS = [{ tall: 560 }, { tall: 560, drop: 96 }, { tall: 560, side: 100 }] // in the second go the Moon passes high over the hens
const WHO = ['bowen', 'bruno', 'hens']
const wish = (k) => sunFrom(WISHES[k].deg, -1)

export function Hens({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 2 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'aim') // aim → shine → miss | right → … → told
  const [mark, setMark] = useState(null)
  const [ghost, setGhost] = useState(null)
  const ride = useRide(done ? -1 : START[0])
  const [light, shine] = useGlide(done ? 1 : 0)
  const [henDeg, walk] = useGlide(HENS_AT[done ? 2 : 0])
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const lit = phase === 'miss' || phase === 'right' || phase === 'told'

  const step = (d) => {
    if (phase !== 'aim' && phase !== 'miss') return
    if (phase === 'miss') { setPhase('aim'); shine(0, 0.25) }
    ride.step(d)
  }
  const on = () => {
    setPhase('shine')
    shine(1, 1.3)
    later(calm() ? 200 : 1350, () => {
      const s = ride.aim
      const at = { hens: HENS_AT[go], bruno: 28, bowen: BED[go] }
      const m = go < 2 ? henMark(s, 'hens', at) : wrongWishes(s).length ? 'wish' : 'right'
      setMark(m)
      if (m !== 'right') { misses.current += 1; setGhost(s); setPhase('miss'); return }
      got.current += worth(misses.current)
      misses.current = 0
      setGhost(null)
      if (go === 2) { setPhase('told'); onDone(got.current) } else setPhase('right')
    })
  }
  const next = () => {
    const n = go + 1
    setGo(n); setPhase('aim'); setMark(null); setGhost(null)
    shine(0, 0.3)
    ride.to(START[n], true)
    walk(HENS_AT[n], n === 1 ? 1.6 : 0)
  }

  const seeing = (deg) => (lit ? kindOf(sunFrom(deg, ride.at).cover) : 'none')
  const henDark = seeing(henDeg) === 'all'
  const quiet = henDark && lit
  const asleep = quiet && go < 2
  const cluck = t(lang, 'cluck!', 'cot cot !', 'קוּק קוּק!')
  const figures = go < 2 ? [
    ...(go ? [] : [{ id: 'flower', deg: -28, svg: flower(seeing(-28) !== 'all'), size: 0.98 }]),
    { id: 'bruno', deg: 28, svg: dogOf(BRUNO, seeing(28) === 'part' ? 'glasses' : 'sit'), size: 0.98 },
    { id: 'bowen', deg: BED[go], svg: hammock(asleep), size: 1.06, says: asleep ? 'z z z' : null, sayTo: 0, saysFill: '#bfe3ff' },
    { id: 'hens', deg: henDeg, svg: hens(quiet), size: 1.14, says: quiet ? null : cluck },
  ] : [
    { id: 'bowen', deg: 28, svg: bowen({ shades: seeing(28) === 'part' }), size: 1.06 },
    { id: 'bruno', deg: 0, svg: dogOf(BRUNO, seeing(0) === 'part' ? 'glasses' : 'sit'), size: 0.98 },
    { id: 'hens', deg: henDeg, svg: hens(quiet), size: 1.04 },
  ]

  const ask = go === 2 ? (phase === 'told' ? t(lang, 'One moment, three different skies.', 'Au même moment, trois ciels différents.', 'אותו רגע, שלושה שמיים שונים.') : t(lang, 'Now three wishes. Look at the three pictures.', 'Maintenant, trois vœux. Regarde les trois images.', 'עכשיו שלוש משאלות. הסתכלו על שלוש התמונות.'))
    : go === 1 ? t(lang, 'The hens are somewhere else now. Make it dark for them again.', 'Les poules sont ailleurs maintenant. Fais encore la nuit pour elles.', 'עכשיו התרנגולות במקום אחר. שוב תחשיכו להן.')
      : t(lang, 'The hens are noisy and Mr Bowen cannot sleep. Make it dark for the hens.', 'Les poules font du bruit et M. Bowen ne peut pas dormir. Fais la nuit pour les poules.', 'התרנגולות מרעישות, ומר בואן לא יכול לישון. תחשיכו לתרנגולות.')
  const why = {
    bruno: t(lang, 'The shadow is on Bruno. The hens are still noisy.', 'L’ombre est sur Bruno. Les poules font encore du bruit.', 'הצל על ברונו. התרנגולות עדיין מרעישות.'),
    bowen: t(lang, 'The shadow is on Mr Bowen. The hens are still noisy.', 'L’ombre est sur M. Bowen. Les poules font encore du bruit.', 'הצל על מר בואן. התרנגולות עדיין מרעישות.'),
    grass: t(lang, 'The shadow is on the grass. The hens are still noisy.', 'L’ombre est sur l’herbe. Les poules font encore du bruit.', 'הצל על הדשא. התרנגולות עדיין מרעישות.'),
    past: t(lang, 'Miss. The shadow goes past the Earth. Look at the straight line.', 'Raté. L’ombre passe à côté de la Terre. Regarde la ligne droite.', 'פספוס. הצל עובר ליד כדור הארץ. הסתכלו על הקו הישר.'),
    behind: t(lang, 'The Moon is behind the Earth. It hides nothing here.', 'La Lune est derrière la Terre. Elle ne cache rien ici.', 'הירח מאחורי כדור הארץ. הוא לא מסתיר כאן כלום.'),
    wish: t(lang, 'Look at the pictures: who has the wrong Sun?', 'Regarde les images : qui n’a pas le bon Soleil ?', 'הסתכלו על התמונות: למי יש שמש לא נכונה?'),
  }
  const say = phase === 'told' ? { kind: 'good', text: t(lang, 'Total for Mr Bowen, partial for Bruno, no eclipse for the hens.', 'Totale pour M. Bowen, partielle pour Bruno, pas d’éclipse pour les poules.', 'ליקוי מלא למר בואן, חלקי לברונו, ובלי ליקוי לתרנגולות.') }
    : phase === 'right' ? { kind: 'good', text: go ? t(lang, 'Yes! Not over their heads: on the straight line to the Sun.', 'Oui ! Pas au-dessus de leur tête : sur la ligne droite vers le Soleil.', 'כן! לא מעל הראש שלהן: על הקו הישר אל השמש.') : t(lang, 'One straight line: the Sun, the Moon, the hens. Hens really do go quiet!', 'Une ligne droite : le Soleil, la Lune, les poules. En vrai aussi, elles se taisent !', 'קו ישר אחד: השמש, הירח, התרנגולות. תרנגולות באמת משתתקות!') }
      : mark && mark !== 'right' ? { kind: 'miss', text: why[mark] }
        : { kind: 'hint', text: phase === 'shine' ? t(lang, 'The light runs in straight lines…', 'La lumière va en ligne droite…', 'האור הולך בקווים ישרים…') : go === 2 ? t(lang, 'One place for the Moon makes all three. Then press Sun on.', 'Une seule place pour la Lune fait les trois. Puis appuie sur Allumer le Soleil.', 'מקום אחד לירח עושה את שלושתן. אחר כך לחצו על להדליק את השמש.') : t(lang, 'Move the Moon with the two arrows. Then press Sun on.', 'Bouge la Lune avec les deux flèches. Puis appuie sur Allumer le Soleil.', 'הזיזו את הירח עם שני החיצים. אחר כך לחצו על להדליק את השמש.') }

  return (
    <Frame lang={lang} dark ask={ask} say={say} done={done || phase === 'told'} under={() => <Space />}
      actions={phase === 'told' ? null : phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
        : <Go icon={Sun} disabled={phase !== 'aim' || !ride.still || (ghost != null && offBy(ride.aim) === offBy(ghost))} onClick={on}>{t(lang, 'Sun on', 'Allumer le Soleil', 'להדליק את השמש')}</Go>}>
      {(box) => {
        const view = VIEWS[go]
        const v = viewOf(box, view)
        const sky = go < 2 && phase === 'right' && <SkyWindow lang={lang} svg={hens(true)} sun={sunFrom(HENS_AT[go], ride.aim)} dark={1} name={t(lang, 'the hens’ sky', 'le ciel des poules', 'השמיים של התרנגולות')} className={v.upright ? 'h-[176px] w-[220px]' : 'absolute bottom-3 right-[1.5%] aspect-[5/4] h-[37%] short:!bottom-1'} />
        const moves = phase === 'aim' || phase === 'miss' || phase === 'shine'
        return (
          <div className="flex h-full flex-col">
            {go === 2 && v.upright && <Wishes lang={lang} stop={ride.at} lit={lit} row />}
            <div className="relative min-h-0 flex-1">
              <Fill>{(inner) => <Toy box={inner} view={{ ...view, upright: v.upright }} lang={lang} stop={ride.at} light={light} figures={figures} ghost={phase === 'aim' && ghost != null ? ghost : null} line={lit ? ride.aim : null} way={phase === 'aim' ? ride.way : 0} />}</Fill>
              {go === 2 && !v.upright && <Wishes lang={lang} stop={ride.at} lit={lit} />}
              <NotToScale lang={lang} words={go ? t(lang, 'A toy Earth: not to scale', 'Une Terre jouet : pas à l’échelle', 'כדור ארץ צעצוע: לא בקנה מידה') : t(lang, 'A toy Earth, not to scale. Nobody can switch off the real Sun!', 'Une Terre jouet, pas à l’échelle. Personne ne peut éteindre le vrai Soleil !', 'כדור ארץ צעצוע, לא בקנה מידה. אף אחד לא יכול לכבות את השמש האמיתית!')} className={v.upright ? 'inset-x-3 top-1 text-center' : 'right-4 top-2 max-w-[17rem] text-right'} />
              {!v.upright && sky}
              {moves && !v.upright && <MoonKeys lang={lang} ride={ride} onStep={step} disabled={phase === 'shine'} className="absolute bottom-4 left-[4%] short:!bottom-2" />}
            </div>
            {v.upright && <div className={`flex shrink-0 items-start justify-center ${go === 2 ? 'h-[76px]' : 'h-[184px] items-end pb-3'}`}>{sky}{moves && <MoonKeys lang={lang} ride={ride} onStep={step} disabled={phase === 'shine'} />}</div>}
          </div>
        )
      }}
    </Frame>
  )
}

/** Three cards: whose, the Sun they wish for and, in the light, the Sun they have now. */
function Wishes({ lang, stop, lit, row = false }) {
  const size = 'h-16 w-16 short:!h-11 short:!w-11 lg:h-[4.6rem] lg:w-[4.6rem]'
  const names = { bowen: t(lang, 'Mr Bowen', 'M. Bowen', 'מר בואן'), bruno: t(lang, 'Bruno', 'Bruno', 'ברונו'), hens: t(lang, 'The hens', 'Les poules', 'התרנגולות') }
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className={row ? 'relative z-10 grid shrink-0 grid-cols-3 gap-2 px-2 pt-2' : 'absolute right-[2.5%] top-1/2 flex -translate-y-[46%] flex-col gap-2.5 short:!gap-1'}>
      {WHO.map((k) => {
        const now = sunFrom(WISHES[k].deg, Math.round(stop))
        const ok = kindOf(now.cover) === WISHES[k].want
        return (
          <div key={`${k}${lit}`} data-wish={k} className={`rounded-2xl border-[3px] bg-[#101a30] p-1.5 text-center font-black text-white ${lit ? ok ? 'border-[#5fae2f]' : 'scene-no border-[#ff8a73]' : 'border-white/40'}`}>
            <div className="flex items-center justify-center gap-1.5 pb-1 text-xs leading-tight sm:text-base short:!pb-0 short:!text-[11px]"><svg viewBox="-36 -34 72 68" className="h-7 w-7 shrink-0 overflow-hidden short:!hidden" aria-hidden="true"><Pic svg={face[k]} /></svg>{names[k]}</div>
            <div className="flex items-center justify-center gap-1.5">
              <svg viewBox="-52 -52 104 104" className={size} role="img" aria-label={t(lang, 'the Sun on the card', 'le Soleil de la carte', 'השמש שעל הכרטיס')}><SunView v={wish(k)} edge="#ffffff" /></svg>
              {lit && <><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${ok ? 'bg-[#3d7a1c]' : 'bg-[#c2391b]'} max-sm:hidden`}>{ok ? <Check className="h-4 w-4" strokeWidth={4} /> : <X className="h-4 w-4" strokeWidth={4} />}</span>
                <svg viewBox="-52 -52 104 104" className={`${size} max-sm:!h-11 max-sm:!w-11`} role="img" aria-label={t(lang, 'the Sun they see now', 'le Soleil qu’ils voient', 'השמש שהם רואים עכשיו')}><SunView v={now} edge={ok ? '#8ddb5e' : '#ff8a73'} /></svg></>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
