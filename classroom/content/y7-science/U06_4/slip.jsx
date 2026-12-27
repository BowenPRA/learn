// content/y7-science/U06_4/slip.jsx
// STUCK, STUCK, SLIP — why an earthquake is sudden. A full page: the land from above, two
// plates pushing past each other, a road across the join. Each press pushes for 50 years.
// Rough rock holds at the join, so the road bends and the pressure grows, and nothing else
// happens …
//   0  the plates, the road       1–3  50, 100, 150 years: stuck
//   4  the next 50 years: it holds, holds, and lets go. (Nobody can say when: not even us.)
//      Then the question: will it slip again? The answer lands where the button was.
//
// THE NUMBERS. 4 cm a year (6.3) for 200 years is 8 metres, and the near house is 8 metres
// wide on the picture: the road is broken by one house (slipland.js draws it to that scale).
// A slip this big is about magnitude 7.5 to 8. The pressure is yellow, orange, red: green is
// kept for the answer.
import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { MapPage, Tag } from '../U06_3/bits.jsx'
import { FONT, INK, RED } from '../U06_3/art.js'
import { t, say, svgText, fit, ltr } from './words.js'
import { Meter } from './parts.jsx'
import { land, joinX, movedAt, LW, LH, JOIN, FULL, ROAD } from './slipland.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

const PUSH = 3, HOLD = 1.5, LAST = PUSH + HOLD // the last push, then one more second and a half
const LONG = [0, PUSH, PUSH, PUSH, LAST + 4]
const PAPER = 172 // where the trace begins on the seismograph
/** The needle of the seismograph: how far it is from the middle, a time after the slip. */
const wiggle = (a) => (a <= 0 ? 0 : 33 * Math.exp(-a * 0.75) * Math.min(1, a * 7) * (Math.sin(a * 31) + 0.55 * Math.sin(a * 53 + 1)))

/** A big arrow with the word "plate" in it, lying on the land. dir 1 = right, -1 = left. */
const Plate = ({ x, y, dir, word, lang, on }) => (
  <g transform={`translate(${x} ${y})`}><g style={{ animation: on ? `u064-push${dir > 0 ? 'R' : 'L'} 1.1s ease-in-out infinite alternate` : undefined }}>
    <path d={dir > 0 ? 'M -130 -42 H 66 V -72 L 138 0 L 66 72 V 42 H -130 Z' : 'M 130 -42 H -66 V -72 L -138 0 L -66 72 V 42 H 130 Z'} fill="#12324f" fillOpacity="0.94" stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" />
    <text x={-20 * dir} y="17" fontFamily={FONT} fontSize={fit(word, 180, 48)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{word}</text>
  </g></g>
)

export function StuckSlip({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(false)
  const [s, run, jump] = useRun()
  const since = k === 4 ? s - LAST : -1
  const slipped = since > 0
  const moving = slipped && since < 3.9
  const over = since >= 2.8 // the shaking has died away: now the question
  const push = () => { if (k < 4) { setK(k + 1); run(LONG[k + 1]) } }
  const again = () => { setK(0); setOpen(false); jump(0); quiet() }
  useEffect(() => { if (moving) rumble(3, 1) }, [moving])
  useEffect(() => () => quiet(), [])

  const years = k === 0 ? 0 : 50 * (k - 1) + 50 * ramp(s, 0, PUSH)
  const u = (FULL * years) / 200
  const let_go = slipped ? u * ease(since, 0, 0.24) : 0
  // the answer is open: the plates push on, and the pressure starts to grow again
  const press = open ? 0.15 : slipped ? (years / 200) * (1 - ease(since, 0, 0.35)) : years / 200
  const svg = land({ u, s: let_go, shake: slipped ? Math.max(0, 1 - since / 2.8) : 0, time: s, dust: slipped ? Math.max(0, 1 - since / 3.4) : 0 })
  // the paper moves left: the trace is the last 3.2 seconds
  const trace = Array.from({ length: 121 }, (_, i) => { const a = since - 3.2 * (1 - i / 120); return `${(PAPER + i * 2.72).toFixed(1)} ${(58 + wiggle(a)).toFixed(1)}` }).join(' L ')

  const words = {
    plate: t(lang, 'plate', 'plaque', 'לוח'),
    shaking: t(lang, 'shaking', 'secousses', 'רעידות'),
  }
  const prompt = [
    t(lang, 'Two plates push past each other. What will happen to the road?', 'Deux plaques glissent côte à côte. Que va‑t‑il arriver à la route ?', 'שני לוחות נדחפים זה לצד זה. מה יקרה לכביש?'),
    t(lang, 'Stuck! The rock is rough. Look at the road.', 'Bloqué ! La roche est rugueuse. Regarde la route.', 'תקוע! הסלע מחוספס. הסתכלו על הכביש.'),
    t(lang, 'Still stuck. The road bends more, and the pressure grows.', 'Toujours bloqué. La route se plie, et la pression monte.', 'עדיין תקוע. הכביש מתעקם עוד, והלחץ עולה.'),
    t(lang, 'Still stuck! When will it slip? Write a number of years.', 'Toujours bloqué ! Quand cela va‑t‑il lâcher ? Écris un nombre d’années.', 'עדיין תקוע! מתי זה ישתחרר? כתבו מספר שנים.'),
    !slipped ? t(lang, 'Stuck… stuck…', 'Bloqué… bloqué…', 'תקוע… תקוע…')
      : !over ? t(lang, 'SLIP! An earthquake!', 'Ça lâche ! Un tremblement de terre !', 'השתחרר! רעידת אדמה!')
        : t(lang, 'The land moved 8 metres in a few seconds. Will it slip again?', 'Le sol a bougé de 8 mètres en quelques secondes. Cela va‑t‑il recommencer ?', `האדמה זזה ${ltr('8')} מטרים בכמה שניות. האם זה יקרה שוב?`),
  ][k]
  const eight = t(lang, '8 metres', '8 mètres', '8 מטרים')
  const nearEnd = joinX(ROAD, JOIN + 1, u, let_go), farEnd = joinX(ROAD, JOIN - 1, u, let_go)

  return (
    <MapPage lang={lang} big={big} className="bg-[#16240f]"
      eyebrow={t(lang, 'Plates sliding past · page 218', 'Des plaques qui glissent · page 218', 'לוחות זה לצד זה · עמוד 218')}
      title={t(lang, 'Stuck, Stuck, SLIP!', 'Bloqué, bloqué, ça lâche !', 'תקוע, תקוע, השתחרר!')}
      prompt={prompt}
      again={<Again lang={lang} dark onClick={again} disabled={k === 0} />}
      action={over
        ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'The plates never stop pushing.', 'Les plaques poussent toujours.', 'הלוחות לא מפסיקים לדחוף.')}>{t(lang, 'Yes!', 'Oui !', 'כן!')}</Answer>
        : <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === 4} onClick={push}>{say(lang, t(lang, 'Push for 50 years', 'Pousser 50 ans', 'דוחפים 50 שנה'))}</Btn>}
    >
      <style>{'@keyframes u064-pushR { to { transform: translateX(26px) } } @keyframes u064-pushL { to { transform: translateX(-26px) } }'}</style>
      <svg viewBox={`0 0 ${LW} ${LH}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Rice fields and a road from above. The join between two plates crosses them', 'Des rizières et une route vues d’en haut. La limite entre deux plaques les traverse', 'שדות אורז וכביש מלמעלה. הגבול בין שני לוחות חוצה אותם')}>
        <g dangerouslySetInnerHTML={{ __html: svg }} />
        <g className="max-sm:hidden">
          <Plate x={690 + movedAt(244, u, let_go)} y={244} dir={1} word={words.plate} lang={lang} on={open} />
          <Plate x={330 + movedAt(536, u, let_go)} y={536} dir={-1} word={words.plate} lang={lang} on={open} />
        </g>
        {k > 0 && !slipped && <Tag x={joinX(ROAD, JOIN, 0, 0) - 190} y={JOIN} lang={lang} size={42} tone="plain">{t(lang, 'stuck', 'bloqué', 'תקוע')}</Tag>}
        {over && (
          <g>
            <path d={`M ${nearEnd} ${JOIN + 46} V ${JOIN - 46} M ${farEnd} ${JOIN + 46} V ${JOIN - 46}`} stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
            <path d={`M ${nearEnd + 12} ${JOIN} H ${farEnd - 12} M ${nearEnd + 32} ${JOIN - 16} L ${nearEnd + 12} ${JOIN} L ${nearEnd + 32} ${JOIN + 16} M ${farEnd - 32} ${JOIN - 16} L ${farEnd - 12} ${JOIN} L ${farEnd - 32} ${JOIN + 16}`} fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* on a phone there is no room beside the road: above it */}
            <g className="max-sm:hidden"><Tag x={nearEnd - 150} y={JOIN} lang={lang} size={46} tone="plain">{eight}</Tag></g>
            <g className="sm:hidden"><Tag x={(nearEnd + farEnd) / 2 - 30} y={JOIN - 96} lang={lang} size={46} tone="plain">{eight}</Tag></g>
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-black/75 to-transparent" />

      {/* the years and the pressure */}
      <Meter lang={lang} v={press} years={Math.round(years)} className="bottom-[4%] h-[82%] w-[17%] max-sm:h-[60%] max-sm:w-[24%]" />

      {/* the seismograph: a flat line for 200 years, then the earthquake */}
      <svg viewBox="0 0 540 116" className="absolute bottom-[4%] left-[3.4%] w-[34%] max-sm:w-[56%] short:hidden" role="img" aria-label={words.shaking}>
        <rect x="3" y="3" width="534" height="110" rx="16" fill="#fffdf4" stroke={INK} strokeWidth="4" />
        <path d="M 232 6 V 110 M 302 6 V 110 M 372 6 V 110 M 442 6 V 110" stroke="#d9dde2" strokeWidth="2" />
        <path d={`M ${trace}`} fill="none" stroke={RED} strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx={PAPER + 326} cy={58 + wiggle(since)} r="9" fill={INK} />
        <text x="86" y="70" fontFamily={FONT} fontSize={fit(words.shaking, 140, 34)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{words.shaking}</text>
      </svg>
    </MapPage>
  )
}
