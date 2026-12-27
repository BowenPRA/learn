// "WHO GOES DARK?", 2. Bruno's red Moon. Now the Moon must go into the Earth's shadow, on the other side.
// Then the picture is asked: who can see the red Moon? The student taps everybody on the night side;
// a line runs from each eye, and on the day side it runs into the ground.
import { useRef, useState } from 'react'
import { ArrowRight, Sun } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { howlMark, offBy, seesMoon, worth } from '../../../../utils/eclipseMarks.js'
import { BRUNO, FRIENDS, bowen, cat, dogOf, hens } from '../art.js'
import { NotToScale, SkyWindow, Space } from '../bits.jsx'
import { calm, useGlide, useRide } from '../move.js'
import Toy, { Fill, MoonKeys } from './Toy.jsx'
import { viewOf } from './view.js'

const VIEW = { tall: 640, drop: -30 }
const START = 15
const WHERE = { bruno: 180, bowen: 145, cat: 215, hens: 0, dog: 32 }

export function Howl({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'aim') // aim → shine → miss | red → who → told
  const [mark, setMark] = useState(null)
  const [tried, setTried] = useState(done ? { bruno: 'yes', bowen: 'yes', cat: 'yes' } : {})
  const [last, setLast] = useState(null)
  const ride = useRide(done ? 23 : START)
  const [light, shine] = useGlide(done ? 1 : 0)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const night = phase === 'red' || phase === 'who' || phase === 'told'

  const step = (d) => {
    if (phase !== 'aim' && phase !== 'miss') return
    if (phase === 'miss') { setPhase('aim'); shine(0, 0.25) }
    ride.step(d)
  }
  const on = () => {
    setPhase('shine')
    shine(1, 1.3)
    later(calm() ? 200 : 1350, () => {
      const m = howlMark(ride.aim)
      setMark(m)
      if (m !== 'right') { misses.current += 1; setPhase('miss'); return }
      got.current += worth(misses.current)
      misses.current = 0
      setPhase('red')
    })
  }
  const tap = (id) => {
    if (phase !== 'who' || tried[id]) return
    const yes = seesMoon(WHERE[id], ride.aim)
    const now = { ...tried, [id]: yes ? 'yes' : 'no' }
    if (!yes) misses.current += 1
    setTried(now); setLast(yes ? 'yes' : 'no')
    if (Object.keys(WHERE).filter((k) => now[k] === 'yes').length === 3) { got.current += worth(misses.current, 2); setPhase('told'); onDone(got.current) }
  }

  const names = { bruno: t(lang, 'Bruno', 'Bruno', 'ברונו'), bowen: t(lang, 'Mr Bowen', 'M. Bowen', 'מר בואן'), cat: t(lang, 'the cat', 'le chat', 'החתול'), hens: t(lang, 'the hens', 'les poules', 'התרנגולות'), dog: t(lang, 'the white dog', 'le chien blanc', 'הכלב הלבן') }
  const all = phase === 'told'
  const svg = {
    bruno: dogOf(BRUNO, night ? 'howl' : 'sit'),
    bowen: bowen(tried.bowen === 'yes' ? { handRight: [70, 40] } : {}), cat: cat(false), hens: hens(false), dog: dogOf(FRIENDS[2], 'sit', 1),
  }
  const ring = { yes: '#8ddb5e', no: '#ff8a73' }
  const figures = (night && phase !== 'red' ? Object.keys(WHERE) : ['bruno']).map((id) => ({
    id, deg: WHERE[id], svg: svg[id], size: 1.06, name: names[id], mark: ring[tried[id]] || (phase === 'who' ? '#ffffffaa' : null), can: phase === 'who' && !tried[id],
    says: id === 'bruno' && phase === 'red' ? t(lang, 'AWOOO!', 'AOUUUH !', 'אאוווּ!') : null, sayTo: -17,
  }))
  const ask = phase === 'told' ? t(lang, 'Everybody on the night side sees the red Moon.', 'Tout le côté nuit voit la Lune rouge.', 'כל מי שבצד הלילה רואה את הירח האדום.')
    : phase === 'who' ? t(lang, 'Who can see the red Moon? Tap everyone who can.', 'Qui peut voir la Lune rouge ? Touche tous ceux qui la voient.', 'מי יכול לראות את הירח האדום? לחצו על כל מי שיכול.')
      : t(lang, 'Bruno wants to howl at a red Moon. Make the Moon red.', 'Bruno veut hurler à la Lune rouge. Rends la Lune rouge.', 'ברונו רוצה ליילל לירח אדום. תעשו שהירח יהיה אדום.')
  const why = {
    part: t(lang, 'Only a part of the Moon is in the shadow. Move it a little more.', 'Seule une partie de la Lune est dans l’ombre. Encore un peu.', 'רק חלק מהירח בתוך הצל. הזיזו אותו עוד קצת.'),
    solar: t(lang, 'Now the Moon’s shadow falls on the Earth: a solar eclipse. Bruno wants a red Moon.', 'Là, l’ombre de la Lune tombe sur la Terre : une éclipse de Soleil. Bruno veut une Lune rouge.', 'עכשיו הצל של הירח נופל על כדור הארץ: ליקוי חמה. ברונו רוצה ירח אדום.'),
    beside: t(lang, 'The Earth’s shadow goes straight away from the Sun. The Moon is not in it.', 'L’ombre de la Terre part tout droit, loin du Soleil. La Lune n’est pas dedans.', 'הצל של כדור הארץ הולך ישר, הרחק מהשמש. הירח לא בתוכו.'),
  }
  const say = phase === 'told' ? { kind: 'good', text: t(lang, 'A total solar eclipse is different: only a few places see it.', 'Une éclipse totale de Soleil, c’est différent : peu d’endroits la voient.', 'בליקוי חמה מלא זה אחרת: רק מעט מקומות רואים אותו.') }
    : phase === 'red' ? { kind: 'good', text: t(lang, 'The Earth is between the Sun and the Moon. Its shadow falls on the Moon.', 'La Terre est entre le Soleil et la Lune. Son ombre tombe sur la Lune.', 'כדור הארץ נמצא בין השמש לירח. הצל שלו נופל על הירח.') }
      : phase === 'who' ? last === 'no' ? { kind: 'miss', text: t(lang, 'The Earth is in the way. Here it is day.', 'La Terre est devant. Ici, c’est le jour.', 'כדור הארץ מסתיר. כאן יום.') }
        : last === 'yes' ? { kind: 'good', text: t(lang, 'Yes. It is night here. Who else?', 'Oui. Ici, c’est la nuit. Qui d’autre ?', 'כן. כאן לילה. מי עוד?') }
          : { kind: 'hint', text: t(lang, 'Look from each one to the Moon. Is the Earth in the way?', 'Regarde de chacun vers la Lune. La Terre est-elle devant ?', 'הסתכלו מכל אחד אל הירח. האם כדור הארץ מסתיר?') }
        : mark && mark !== 'right' ? { kind: 'miss', text: why[mark] }
          : { kind: 'hint', text: phase === 'shine' ? t(lang, 'The light runs in straight lines…', 'La lumière va en ligne droite…', 'האור הולך בקווים ישרים…') : t(lang, 'Which side of the Earth will be dark? Move the Moon there. Then press Sun on.', 'Quel côté de la Terre sera dans le noir ? Mets-y la Lune. Puis appuie sur Allumer le Soleil.', 'איזה צד של כדור הארץ יהיה חשוך? הזיזו לשם את הירח. אחר כך לחצו על להדליק את השמש.') }

  return (
    <Frame lang={lang} dark ask={ask} say={say} done={done || all} under={() => <Space />}
      actions={phase === 'told' || phase === 'who' ? null : phase === 'red' ? <Go icon={ArrowRight} onClick={() => { setPhase('who'); setLast(null) }}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
        : <Go icon={Sun} disabled={phase !== 'aim' || !ride.still || (mark && offBy(ride.aim) === offBy(ride.at) && phase === 'miss')} onClick={on}>{t(lang, 'Sun on', 'Allumer le Soleil', 'להדליק את השמש')}</Go>}>
      {(box) => {
        const v = viewOf(box, VIEW)
        const moves = phase === 'aim' || phase === 'miss' || phase === 'shine'
        const sky = phase === 'red' && <SkyWindow lang={lang} svg={dogOf(BRUNO, 'howl')} moon={{ lit: 1, red: 1 }} x={52} dark={1} name={t(lang, 'Bruno’s sky', 'le ciel de Bruno', 'השמיים של ברונו')} className={v.upright ? 'h-[164px] w-[205px]' : 'absolute bottom-2 right-[1%] aspect-[5/4] h-[38%] short:!bottom-1'} />
        return (
          <div className="flex h-full flex-col">
            <div className="relative min-h-0 flex-1">
              <Fill>{(inner) => <Toy box={inner} view={{ ...VIEW, upright: v.upright }} lang={lang} stop={ride.at} light={light} figures={figures} onTap={tap} sight={phase === 'who' || all ? tried : null} way={phase === 'aim' ? ride.way : 0} />}</Fill>
              <NotToScale lang={lang} words={t(lang, 'A toy Earth: not to scale', 'Une Terre jouet : pas à l’échelle', 'כדור ארץ צעצוע: לא בקנה מידה')} className={v.upright ? 'inset-x-3 top-1 text-center' : 'right-4 top-2 text-right'} />
              {!v.upright && sky}
              {moves && !v.upright && <MoonKeys lang={lang} ride={ride} onStep={step} disabled={phase === 'shine'} className="absolute bottom-4 left-[4%] short:!bottom-2" />}
            </div>
            {v.upright && phase !== 'who' && <div className={`flex shrink-0 justify-center ${sky ? 'pb-3' : 'h-[76px] items-start'}`}>{sky}{moves && <MoonKeys lang={lang} ride={ride} onStep={step} disabled={phase === 'shine'} />}</div>}
          </div>
        )
      }}
    </Frame>
  )
}
