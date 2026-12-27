// "WHO GOES DARK?", 3. Bruno's evening. The Sun stays on. Bruno stands where the evening is, and a card
// shows the Moon he wants: a half Moon, then a thin Moon. The student moves the Moon and wakes Bruno;
// the window shows what he really sees. Afterwards the Earth's shadow is pointed at: far from this Moon.
import { useRef, useState } from 'react'
import { ArrowRight, Eye } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { EVENING, TOY, eveningMark, litPart, placeAt, worth } from '../../../../utils/eclipseMarks.js'
import { BRUNO, dogOf } from '../art.js'
import { Caption, MoonPhase, NotToScale, SkyWindow, Space, Word } from '../bits.jsx'
import { calm, useGlide, useRide } from '../move.js'
import Toy, { Fill, MoonKeys } from './Toy.jsx'
import { viewOf } from './view.js'

const VIEW = { tall: 700, drop: -52, side: 300 }
const CARD = [{ id: 'half', lit: 0.5 }, { id: 'thin', lit: 0.13 }]
const START = 17
const TURN = 28 // the bright side points down to the Sun, which has just gone down

export function Evening({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'aim') // aim → look → miss | right → … → told
  const [mark, setMark] = useState(null)
  const ride = useRide(done ? 5 : START)
  const [shade, show] = useGlide(done ? 1 : 0) // the Earth's shadow is pointed at
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const card = CARD[n]
  const open = phase === 'miss' || phase === 'right' || phase === 'told'
  const step = (d) => { if (phase === 'aim' || phase === 'miss') { setPhase('aim'); ride.step(d) } }
  const look = () => {
    const m = eveningMark(card.id, ride.aim)
    setMark(m)
    if (m !== 'right') { misses.current += 1; setPhase('miss'); return }
    got.current += worth(misses.current)
    misses.current = 0
    setPhase('right')
    later(calm() ? 100 : 700, () => show(1, 0.8))
    if (n === 1) { setPhase('told'); onDone(got.current) }
  }
  const next = () => { setN(1); setPhase('aim'); setMark(null); show(0, 0) }

  const stop = ride.aim
  const seesIt = mark !== 'hidden'
  const wanted = n ? t(lang, 'a thin Moon', 'une Lune fine', 'ירח דק') : t(lang, 'a half Moon', 'une demi-Lune', 'חצי ירח')
  const why = {
    more: t(lang, 'Too much light on it. The card shows less.', 'Il y a trop de lumière dessus. La carte en montre moins.', 'יש עליו יותר מדי אור. בכרטיס יש פחות.'),
    less: t(lang, 'Too thin. The card shows more.', 'Trop fine. La carte en montre plus.', 'דק מדי. בכרטיס יש יותר.'),
    hidden: t(lang, 'The Earth is in the way. Bruno cannot see the Moon from here.', 'La Terre est devant. D’ici, Bruno ne voit pas la Lune.', 'כדור הארץ מסתיר. ברונו לא רואה מכאן את הירח.'),
    red: t(lang, 'The Earth’s shadow is on this Moon: an eclipse. The card has no eclipse.', 'L’ombre de la Terre est sur cette Lune : une éclipse. La carte n’a pas d’éclipse.', 'הצל של כדור הארץ על הירח הזה: ליקוי. בכרטיס אין ליקוי.'),
  }
  const say = phase === 'told' || phase === 'right' ? { kind: 'good', text: n ? t(lang, 'The Earth’s shadow does not touch it. We see a small part of the bright side.', 'L’ombre de la Terre ne la touche pas. On voit une petite partie du côté éclairé.', 'הצל של כדור הארץ לא נוגע בו. רואים חלק קטן מהצד המואר.') : t(lang, 'The Sun lights one half of the Moon. The Earth’s shadow is far away: no eclipse.', 'Le Soleil éclaire une moitié de la Lune. L’ombre de la Terre est loin : pas d’éclipse.', 'השמש מאירה חצי מהירח. הצל של כדור הארץ רחוק: אין ליקוי.') }
    : phase === 'miss' ? { kind: 'miss', text: why[mark] }
      : { kind: 'hint', text: t(lang, 'Move the Moon with the two arrows. Then press Look, Bruno!', 'Bouge la Lune avec les deux flèches. Puis appuie sur Regarde, Bruno !', 'הזיזו את הירח עם שני החיצים. אחר כך לחצו על תראה, ברונו!') }
  const figures = [{ id: 'bruno', deg: EVENING, svg: dogOf(BRUNO, phase === 'right' || phase === 'told' ? 'howl' : 'sit'), size: 1.12, says: phase === 'aim' ? 'z z z' : null, saysFill: '#bfe3ff', sayTo: 20 }]
  const moon = open && seesIt ? { lit: litPart(stop), red: mark === 'red' ? 1 : 0, turn: TURN } : null

  return (
    <Frame lang={lang} dark done={done || phase === 'told'} under={() => <Space />}
      ask={phase === 'told' ? t(lang, 'A thin Moon and a half Moon are not eclipses.', 'Une Lune fine et une demi-Lune ne sont pas des éclipses.', 'ירח דק וחצי ירח הם לא ליקויים.') : n ? t(lang, 'Now give Bruno a thin Moon.', 'Maintenant, donne à Bruno une Lune fine.', 'עכשיו תנו לברונו ירח דק.') : t(lang, 'Bruno looks at the sky every evening. Give him a half Moon.', 'Bruno regarde le ciel chaque soir. Donne-lui une demi-Lune.', 'ברונו מסתכל על השמיים בכל ערב. תנו לו חצי ירח.')}
      say={say}
      actions={phase === 'told' ? null : phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
        : <Go icon={Eye} disabled={phase !== 'aim' || !ride.still} onClick={look}>{t(lang, 'Look, Bruno!', 'Regarde, Bruno !', 'תראה, ברונו!')}</Go>}>
      {(box) => {
        const v = viewOf(box, VIEW)
        const moves = phase === 'aim' || phase === 'miss'
        const cards = (
          <div dir="ltr" className={v.upright ? 'relative z-10 flex shrink-0 justify-center gap-3 px-3 pt-2' : 'absolute right-[1.5%] top-[3%] flex h-[90%] flex-col gap-3 short:!h-[86%] short:!w-[300px] short:!flex-row short:!gap-1.5'}>
            <div className={`relative overflow-hidden rounded-3xl border-4 border-[#ffd400] bg-[#0b1330] text-center ${v.upright ? 'h-[142px] w-[150px]' : 'aspect-[11/10] min-h-0 flex-1 short:!aspect-auto'}`} data-card={card.id}>
              <svg viewBox="-75 -60 150 120" className="h-full w-full" role="img" aria-label={wanted}><g transform="translate(0 9)"><MoonPhase r={40} lit={card.lit} turn={TURN} dark={0.86} /></g></svg><Caption lang={lang}>{wanted}</Caption>
            </div>
            {open ? <SkyWindow key="open" lang={lang} svg={dogOf(BRUNO, 'howl')} moon={moon} x={52} dark={1} name={t(lang, 'what Bruno sees', 'ce que voit Bruno', 'מה שברונו רואה')} className={v.upright ? 'h-[142px] w-[178px]' : 'aspect-[11/10] min-h-0 flex-1 short:!aspect-auto'} />
              : <div className={`flex flex-col items-center justify-center rounded-3xl border-4 border-dashed border-white/50 bg-white/5 px-2 text-center font-black text-white/80 ${v.upright ? 'h-[142px] w-[178px]' : 'aspect-[11/10] min-h-0 flex-1 short:!aspect-auto'}`}><span className="text-3xl leading-none sm:text-5xl short:!text-2xl">?</span><span dir={lang === 'he' ? 'rtl' : undefined} className="text-sm leading-tight sm:text-base short:!text-xs">{t(lang, 'what Bruno sees', 'ce que voit Bruno', 'מה שברונו רואה')}</span></div>}
          </div>
        )
        return (
          <div className="flex h-full flex-col">
            {v.upright && cards}
            <div className="relative min-h-0 flex-1">
              <Fill>{(inner) => (
                <Toy box={inner} view={{ ...VIEW, upright: v.upright }} lang={lang} stop={ride.at} light={1} figures={figures} way={phase === 'aim' ? ride.way : 0}>
                  {() => <Told on={shade} lang={lang} />}
                </Toy>
              )}</Fill>
              {!v.upright && cards}
              <NotToScale lang={lang} words={t(lang, 'A toy Earth: not to scale', 'Une Terre jouet : pas à l’échelle', 'כדור ארץ צעצוע: לא בקנה מידה')} className={v.upright ? 'inset-x-3 top-1 text-center' : 'bottom-2 right-[27%] text-right short:!right-[40%]'} />
              {moves && !v.upright && <MoonKeys lang={lang} ride={ride} onStep={step} className="absolute bottom-4 left-[4%] short:!bottom-2" />}
            </div>
            {v.upright && <div className="flex h-[76px] shrink-0 items-start justify-center">{moves && <MoonKeys lang={lang} ride={ride} onStep={step} />}</div>}
          </div>
        )
      }}
    </Frame>
  )
}

/** The Earth's shadow, pointed at: it is somewhere else. */
function Told({ on, lang }) {
  if (on <= 0) return null
  const { earth } = TOY
  const e = placeAt(180)
  return (
    <g opacity={on} className="pointer-events-none">
      <path d={`M${e.x + 20} ${earth.y - earth.r - 4}L${e.x + 206} ${earth.y - earth.r - 14}M${e.x + 20} ${earth.y + earth.r + 4}L${e.x + 206} ${earth.y + earth.r + 14}`} stroke="#ffffff" strokeWidth="5" strokeDasharray="14 12" strokeLinecap="round" />
      <Word x={e.x + 118} y={earth.y - 8} size={33} lang={lang}>{t(lang, 'the Earth’s', 'l’ombre de', 'הצל של')}</Word><Word x={e.x + 118} y={earth.y + 32} size={33} lang={lang}>{t(lang, 'shadow', 'la Terre', 'כדור הארץ')}</Word>
    </g>
  )
}
