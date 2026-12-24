// content/y7-science/U06_4/slip.jsx
// STUCK, STUCK, SLIP — why an earthquake is sudden. Two plates slide past each other with a
// road across the join. Each press pushes for 50 years. Rough rock holds at the join, so
// the road bends and the pressure grows, and nothing else happens …
//   0  the plates, the road       1–3  50, 100, 150 years: stuck
//   4  the next 50 years: it holds, holds, and lets go. (Nobody can say when: not even us.)
//
// THE NUMBERS. 4 cm a year (6.3) for 200 years is 8 metres, and the house is about 8 metres
// wide on the picture: the road is broken by about one house. Before the slip the ground far
// from the join has moved and the join has not; after it, the ground is straight again on
// each side (elastic rebound). A slip this big is about magnitude 7.5 to 8.
import { useEffect, useState } from 'react'
import { INK, FONT, KEY, MUTED, RED, RULE } from '../U06_3/art.js'
import { t, svgText, fit, ltr } from './words.js'
import { Stage, Say, Frame, Gauge } from './parts.jsx'
import { past, H } from './cuts.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

const PUSH = 3, HOLD = 1.5, LAST = PUSH + HOLD // the last push, then one more second and a half
const LONG = [0, PUSH, PUSH, PUSH, LAST + 4]
const W = 1010, U = 48
/** The needle of the seismograph: how far it is from the middle, a time after the slip. */
const wiggle = (a) => (a <= 0 ? 0 : 27 * Math.exp(-a * 0.75) * Math.min(1, a * 7) * (Math.sin(a * 31) + 0.55 * Math.sin(a * 53 + 1)))

export function StuckSlip({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const go = (n) => { const on = n === k + 1; setK(n); if (on) run(LONG[n]); else jump(LONG[n]) }
  const since = k === 4 ? s - LAST : -1
  const slipped = since > 0
  const moving = slipped && since < 3.9
  useEffect(() => { if (moving) rumble(3, 1) }, [moving])
  useEffect(() => () => quiet(), [])

  const years = k === 0 ? 0 : 50 * (k - 1) + 50 * ramp(s, 0, PUSH)
  const u = (U * years) / 200
  const s2 = slipped ? u * ease(since, 0, 0.24) : 0
  const press = slipped ? (years / 200) * (1 - ease(since, 0, 0.35)) : years / 200
  const svg = past({ u, s: s2, shake: slipped ? Math.max(0, 1 - since / 2.8) : 0, time: s, w: W, road: 470, trees: 300, home: 392 })
  // the paper of the seismograph moves left: the trace is the last 3.2 seconds
  const trace = Array.from({ length: 111 }, (_, i) => { const a = since - 3.2 * (1 - i / 110); return `${(1118 + i * 1.8).toFixed(1)} ${(388 + wiggle(a)).toFixed(1)}` }).join(' L ')

  const line = [
    t(lang, 'Two plates push past each other. But rock is rough. What will happen?', 'Deux plaques glissent côte à côte. Mais la roche est rugueuse. Que va-t-il se passer ?', 'שני לוחות נדחפים זה לצד זה. אבל הסלע מחוספס. מה יקרה?'),
    t(lang, 'Stuck! Nothing moves at the join. But look at the road.', 'Bloqué ! Rien ne bouge au milieu. Mais regarde la route.', 'תקוע! שום דבר לא זז באמצע. אבל הסתכלו על הכביש.'),
    t(lang, 'Still stuck. The road bends more, and the pressure grows.', 'Toujours bloqué. La route se plie, et la pression monte.', 'עדיין תקוע. הכביש מתעקם עוד, והלחץ עולה.'),
    t(lang, 'Still stuck… When will it slip? Say a number of years.', 'Toujours bloqué… Quand va-t-il lâcher ? Dis un nombre d’années.', 'עדיין תקוע… מתי זה ישתחרר? אמרו מספר שנים.'),
    !slipped ? t(lang, 'Stuck… stuck…', 'Bloqué… bloqué…', 'תקוע… תקוע…')
      : since < 2.6 ? t(lang, 'SLIP! An earthquake!', 'Ça lâche ! Un tremblement de terre !', 'השתחרר! רעידת אדמה!')
        : t(lang, '200 years of pushing, then 8 metres in seconds. Is it finished now?', '200 ans de poussée, puis 8 mètres en quelques secondes. Est-ce fini ?', `${ltr('200')} שנים של דחיפה, ואז ${ltr('8')} מטרים בשניות. האם זה נגמר?`),
  ][k]
  const next = t(lang, 'Push for 50 years', 'Pousse pendant 50 ans', 'דחפו 50 שנה')
  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <Frame svg={svg} x={24} y={16} w={W} h={H} />
      <text x="1165" y="96" fontFamily={FONT} fontSize="80" fontWeight="900" fill={KEY} textAnchor="middle">{Math.round(years)}</text>
      <text x="1165" y="140" fontFamily={FONT} fontSize={fit(t(lang, 'years', 'ans', 'שנים'), 200, 34)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'years', 'ans', 'שנים')}</text>
      <Gauge lang={lang} x={1330} y={36} h={246} w={92} v={press} />
      <rect x="1060" y="350" width="416" height="76" rx="12" fill="#fffdf4" stroke={INK} strokeWidth="4" />
      <path d="M 1118 354 V 422 M 1168 354 V 422 M 1218 354 V 422 M 1268 354 V 422" stroke={RULE} strokeWidth="2" />
      <path d={`M ${trace}`} fill="none" stroke={RED} strokeWidth="3.5" strokeLinejoin="round" />
      <path d={`M 1424 388 L 1322 ${(388 + wiggle(since)).toFixed(1)}`} stroke={INK} strokeWidth="5" strokeLinecap="round" /><circle cx="1430" cy="388" r="13" fill={MUTED} stroke={INK} strokeWidth="3" />
      <text x="1165" y="336" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'shaking', 'secousses', 'רעידות')}</text>
      <Say lang={lang} text={line} />
    </Stage>
  )
}
