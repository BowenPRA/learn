// content/y7-math/U09_3/stairs.jsx
// BRUNO'S STAIRS (slide 16) — Mr Bowen's own photo of his three dogs. The number of a step is the
// position number, its height above the floor is the term: 18, 36, 54, … so step n is 18n cm.
//   1  from the position to the term     Bruno is on step 5: 18 × 5 = 90
//   2  the nth term                      18n
//   3  BACK, from the term to the position: 270 cm is which step? 270 ÷ 18 = 15. This is the
//      Workbook's last question type. When it opens, the numbers light up on the real steps, one
//      after another, 1 to 15: the class counts aloud and checks it. Bruno is passed at 5, the
//      second dog at 11
// 18 cm is our number, a usual step; nobody measured these. The first four numbers are on the steps
// from the start, like paint, so that "step 5" can only mean one thing. No number and no line
// touches a dog.
import { useEffect, useRef, useState } from 'react'
import { Page, Heading } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { FONT } from '../U09_1/art.js'
import { t, withN } from './words.js'
import stairsPic from './images/stairs.jpg'

const W = 1080, H = 1462, ONE = 18, TOP = 15
// on the photo, for each step: where its number goes (x, middle y, size) and its front edge, from
// its left end (clear of the dogs) to the wall
const STEPS = [
  [640, 1396, 108, 28, 1291, 1080, 1343], [706, 1141, 104, 172, 1046, 1079, 1068], [762, 951, 92, 283, 857, 1061, 860],
  [808, 792, 80, 362, 716, 1051, 722], [846, 672, 70, 428, 609, 1039, 613],
  [912, 594, 40, 754, 579, 1010, 579], [968, 549, 46, 750, 517, 1003, 517], [908, 491, 46, 746, 461, 1001, 461],
  [966, 436, 45, 738, 410, 999, 409], [908, 391, 43, 716, 370, 997, 367], [968, 352, 42, 693, 333, 994, 332],
  [922, 319, 42, 894, 299, 992, 298], [968, 286, 41, 866, 267, 989, 266], [920, 255, 40, 828, 240, 987, 239], [968, 231, 40, 892, 219, 985, 218],
]

export function Stairs({ lang = 'en' }) {
  const [open, setOpen] = useState([])
  const [n, setN] = useState(0) // how many steps have been counted
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const rtl = lang === 'he' ? 'rtl' : undefined
  const has = (k) => open.includes(k)
  const flip = (k) => {
    const opens = !has(k)
    setOpen((o) => (opens ? [...o, k] : o.filter((v) => v !== k)))
    if (k !== 2) return
    clearInterval(timer.current)
    setN(0)
    if (opens) timer.current = setInterval(() => setN((v) => { if (v >= TOP - 1) clearInterval(timer.current); return Math.min(TOP, v + 1) }), 420)
  }
  const N = 'text-[#c25e12]'
  const card = 'rounded-3xl bg-white/95 px-[1.6cqw] py-[1cqh] text-start font-black leading-[1.2] text-slate-900 shadow-2xl text-[clamp(1.05rem,min(2.1cqw,3.8cqh),2.8rem)] max-sm:px-3 max-sm:py-1.5 max-sm:text-[0.98rem] short:min-w-0 short:flex-1 short:!rounded-xl short:!py-0.5 short:!text-sm'
  const cm = t(lang, 'cm', 'cm', 'ס"מ')
  const ASK = [
    { q: [t(lang, 'Bruno is on step 5.', 'Bruno est sur la marche 5.', 'ברונו על מדרגה 5.'), t(lang, 'How far above the floor is he?', 'À quelle hauteur est-il ?', 'כמה ס"מ הוא מעל הרצפה?')], a: <>{ONE} × 5 = {ONE * 5}</> },
    { q: [withN(t(lang, 'How far above the floor is step n?', 'À quelle hauteur est la marche n ?', 'כמה ס"מ מעל הרצפה נמצאת מדרגה n?'), N)], a: withN(`${ONE}n`) },
    { q: [t(lang, 'The top dog is 270 cm above the floor.', 'Le chien du haut est à 270 cm du sol.', 'הכלב העליון נמצא 270 ס"מ מעל הרצפה.'), t(lang, 'Which step is that?', 'C’est quelle marche ?', 'באיזו מדרגה הוא?')], a: <>{ONE * TOP} ÷ {ONE} = {TOP}</>, back: true },
  ]
  return (
    <Page className="bg-[#1f1613]">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute right-0 top-0 h-full w-auto max-sm:h-[43.5%]" role="img" aria-label={t(lang, 'Three dogs on red stairs: Bruno near the bottom, one in the middle, one at the top', 'Trois chiens sur un escalier rouge : Bruno en bas, un au milieu, un en haut', 'שלושה כלבים על מדרגות אדומות: ברונו למטה, אחד באמצע ואחד למעלה')}>
        <defs><linearGradient id="stairs93"><stop offset="0" stopColor="#1f1613" /><stop offset="1" stopColor="#1f1613" stopOpacity="0" /></linearGradient></defs>
        <image href={stairsPic} width={W} height={H} />
        <rect x="-4" y="-4" width="250" height={H + 8} fill="url(#stairs93)" />
        <path d="M 226 1052 H 262 M 226 1200 H 262 M 244 1052 V 1200" fill="none" stroke="#ffd966" strokeWidth="9" strokeLinecap="round" />
        <text x="280" y="1150" fontFamily={FONT} fontSize="66" fontWeight="900" fill="#ffd966" stroke="#2a0f0a" strokeWidth="10" paintOrder="stroke" strokeLinejoin="round">{ONE} cm</text>
        {STEPS.map(([x, y, size, x1, y1, x2, y2], i) => {
          const k = i + 1, lit = n >= k, now = n === k
          if (!lit && k > (has(0) ? 5 : 4)) return null
          const c = k === TOP ? '#a5e07c' : '#ffe066'
          return (
            <g key={k}>
              {now && <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={c} strokeWidth={Math.max(7, size / 8)} strokeLinecap="round" />}
              <g className={lit ? 'animate-in fade-in zoom-in-50 duration-200' : undefined} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <text x={x} y={y + size * 0.36} fontFamily={FONT} fontSize={size} fontWeight="900" textAnchor="middle" fill={lit ? c : '#fff6e6'} stroke="#2a0f0a" strokeWidth={size / 7} paintOrder="stroke" strokeLinejoin="round" opacity={lit ? 1 : 0.92}>{k}</text>
              </g>
            </g>
          )
        })}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'A real sequence', 'Une vraie suite', 'סדרה אמיתית')} title={t(lang, 'Bruno’s Stairs', 'L’escalier de Bruno', 'המדרגות של ברונו')} />
      {/* sizes follow the page itself (cqw, cqh): at home the page is much lower than the window */}
      <div className="absolute inset-0" style={{ containerType: 'size' }}><div className="absolute bottom-[3.5%] left-[3.4%] top-[max(21%,calc(4%+6.6vw+0.9rem))] flex w-[52%] flex-col justify-between gap-[1vh] max-sm:bottom-[1.5%] max-sm:top-[44.6%] max-sm:w-[93%] max-sm:gap-1 short:!bottom-[3%] short:!top-[25%] short:!w-[62%] short:gap-1">
        <div dir={rtl} className="text-start font-black leading-[1.2] text-[#ffd966] text-[clamp(1.1rem,min(2.4cqw,4.3cqh),3.1rem)] short:!text-sm" style={SHADOW}>{t(lang, 'Each step is 18 cm high.', 'Chaque marche fait 18 cm de haut.', 'הגובה של כל מדרגה הוא 18 ס"מ.')}</div>
        {ASK.map(({ q, a, back }, i) => (
          <div key={i} className="flex flex-col gap-[0.7vh] short:flex-row short:gap-2">
            <div dir={rtl} className={card}>{q.map((line, l) => <div key={l}>{line}</div>)}</div>
            <Answer open={has(i)} onToggle={() => flip(i)} lang={lang} big small className="!py-[clamp(2px,calc(3.2cqh-12px),18px)] short:!w-[44%]" phone={`${i + 1}`}><span dir="ltr" className="whitespace-nowrap">{a}{!back && lang !== 'he' && ` ${cm}`}</span>{!back && lang === 'he' && ` ${cm}`}{back && <span className="ms-[0.8em] inline-block text-[0.8em] font-bold">{t(lang, 'Step 15. Count them!', 'Marche 15. Compte !', 'מדרגה 15. ספרו!')}</span>}</Answer>
          </div>
        ))}
      </div></div>
    </Page>
  )
}
