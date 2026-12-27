// SCREEN 5. How much of the Sun must be hidden before the day goes dark? Four Suns to tap; the tap lets
// the Moon come until that much is hidden, and the beach shows the light at that moment. Only "all of
// it" makes the night of 24 October 1995; then the Moon moves on by itself and the light comes back.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { PARTS, worth } from '../../../../utils/eclipseMarks.js'
import { Space, SunView } from '../bits.jsx'
import { calm, useGlide } from '../move.js'
import { Beach, FromSpace, TwoPages } from './views.jsx'
import { placeFor, skyAt } from './phanThiet.js'

const START = 17
const PLACE = PARTS.map(placeFor)
const VIEW = PARTS.map((p, i) => skyAt(PLACE[i]))

export function Dark({ lang, done, onDone }) {
  const [pick, setPick] = useState(null)
  const [phase, setPhase] = useState(done ? 'told' : 'ask') // ask → go → miss | dark → told
  const [deg, move] = useGlide(done ? -11 : START)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const { later } = useLater()
  const tap = (i) => {
    if (phase === 'go' || phase === 'dark' || phase === 'told') return
    setPick(i); setPhase('go')
    move(PLACE[i], 2.2, () => {
      if (PARTS[i] < 1) { misses.current += 1; setTried((l) => [...l, i]); setPhase('miss'); return }
      setPhase('dark')
      later(calm() ? 400 : 3600, () => move(-11, 3.6, () => { setPhase('told'); onDone(worth(misses.current, 2)) }))
    })
  }
  const names = [t(lang, 'a quarter hidden', 'un quart caché', 'רבע מוסתר'), t(lang, 'half hidden', 'une moitié cachée', 'חצי מוסתר'), t(lang, 'nearly all hidden', 'presque tout caché', 'כמעט הכול מוסתר'), t(lang, 'all hidden', 'tout caché', 'הכול מוסתר')]
  const told = phase === 'told'
  const v = skyAt(deg)
  return (
    <Frame lang={lang} dark done={done || told} under={() => <Space />}
      ask={told ? t(lang, 'The Moon comes between the Sun and the Earth: a solar eclipse.', 'La Lune passe entre le Soleil et la Terre : une éclipse de Soleil.', 'הירח בא בין השמש לכדור הארץ: ליקוי חמה.') : t(lang, 'How much of the Sun must be hidden before the day goes dark? Tap a Sun.', 'Quelle part du Soleil doit être cachée pour qu’il fasse nuit ? Touche un Soleil.', 'כמה מהשמש צריך להיות מוסתר כדי שהיום יחשיך? לחצו על שמש.')}
      say={told ? { kind: 'good', text: t(lang, 'Its shadow falls on the Earth. When the Moon moves on, the light comes back.', 'Son ombre tombe sur la Terre. Quand la Lune continue, la lumière revient.', 'הצל שלו נופל על כדור הארץ. כשהירח ממשיך לזוז, האור חוזר.') }
        : phase === 'dark' ? { kind: 'good', text: t(lang, 'All of it! At 11:14 in the morning the day went dark.', 'Tout ! À 11 h 14 du matin, il a fait nuit.', 'הכול! בשעה 11:14 בבוקר נהיה חושך.') }
          : phase === 'miss' ? { kind: 'miss', text: PARTS[pick] < 0.9 ? t(lang, 'A part of the Sun is hidden, and it is still bright day. Tap another Sun.', 'Une partie du Soleil est cachée, et il fait encore grand jour. Touche un autre Soleil.', 'חלק מהשמש מוסתר, ועדיין יום בהיר. לחצו על שמש אחרת.') : t(lang, 'A thin piece of the Sun is left. It is still day. Tap another Sun.', 'Il reste un fin morceau du Soleil. Il fait encore jour. Touche un autre Soleil.', 'נשאר חלק דק של השמש. עדיין יום. לחצו על שמש אחרת.') }
            : { kind: 'hint', text: phase === 'go' ? t(lang, 'Look at the beach…', 'Regarde la plage…', 'הסתכלו על החוף…') : t(lang, 'Phan Thiết, 24 October 1995. The Moon is coming.', 'Phan Thiết, 24 octobre 1995. La Lune arrive.', 'פאן תייט, 24 באוקטובר 1995. הירח מגיע.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        return (
          <div className="flex h-full flex-col gap-2 px-2 pb-2 pt-1 sm:gap-3 sm:px-5 sm:pb-3 sm:pt-2 short:!flex-row short:!gap-2">
            <div className="min-h-0 min-w-0 flex-1"><TwoPages upright={upright} lang={lang} left={<Beach v={v} lang={lang} extra={v.cover > 0.9 && v.cover < 0.985 ? 0.06 : 0} />} right={<FromSpace lang={lang} deg={deg} />} /></div>
            <div dir={lang === 'he' ? 'rtl' : undefined} className="grid shrink-0 grid-cols-4 gap-1.5 sm:gap-3 short:!grid-cols-2 short:!content-center">
              {PARTS.map((p, i) => {
                const right = p === 1 && (phase === 'dark' || told)
                const wrong = tried.includes(i)
                return (
                  <button key={p} type="button" data-sun={i} onClick={() => tap(i)} disabled={wrong || phase === 'go' || phase === 'dark' || told} aria-label={names[i]}
                    className={`flex flex-col items-center gap-1 rounded-2xl border-[4px] px-1 py-1 transition-colors sm:flex-row sm:justify-center sm:gap-3 sm:py-1.5 short:!flex-col short:!gap-0 short:!py-0.5 ${right ? 'border-[#5fae2f] bg-[#3d7a1c]' : pick === i ? 'border-[#4fb4ff] bg-[#0f2742]' : 'border-white/70 bg-[#101a2c] hover:border-[#4fb4ff]'} ${wrong || told ? right ? '' : 'opacity-50' : ''}`}>
                    <svg viewBox="-52 -52 104 104" className="h-[62px] w-[62px] shrink-0 sm:h-[84px] sm:w-[84px] short:!h-[46px] short:!w-[46px]" aria-hidden="true"><SunView v={VIEW[i]} edge="#ffffff" /></svg>
                    <span className="text-balance text-center text-[13px] font-black leading-tight text-white sm:text-lg short:!text-[11px]">{names[i]}</span>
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
