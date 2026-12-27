// content/y7-science/U06_3/plates.jsx
// FOAM ON HOT WATER: the book's Activity 6.3.1 (pages 214–215), drawn moving.
//   Heat it: hot water rises in the middle, spreads out along the top, cools and sinks at the
//   sides, and the two pieces of foam ride apart on it. Only when they have moved does the second
//   question come: the dish is a model of the Earth, so what is the foam, the water, the heat?
//   Each answer also names that part of the drawing, in green. Last: how is the real Earth
//   different? (The book's activity question 2, strengths and weaknesses.)
//
// THE HEAT is "heat inside the Earth", not "the core": much of what drives the mantle is made in
// the mantle itself and is left from when the Earth was new; the core gives a smaller share.
//
// THE FLOW is two turning loops, ψ = sin(πu) sin(πv). In the real Earth this takes millions of
// years, and geologists think the sinking edges of plates pull them along more than the flow
// pushes (plan.js).
import { useEffect, useRef, useState } from 'react'
import { Flame } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { Bar, Again } from '../U06_2/page.jsx'
import { INK, FONT, seeded, foamBlock, flame } from './art.js'
import { t, pick3, svgText, say } from './words.js'
import { Pic, Tag } from './bits.jsx'

const N = 120
const fresh = () => { const r = seeded(17); return { at: Array.from({ length: N }, () => [r() * 1.94 - 0.97, 0.04 + r() * 0.92]), foam: 0.15, run: 0 } }

/** The flow, moved on a little every frame while `on`. */
function useFlow(on) {
  const state = useRef(fresh())
  const [, show] = useState(0)
  useEffect(() => {
    if (!on) return undefined
    let frame = 0, last = null
    const tick = (ms) => {
      const dt = Math.min(0.05, last == null ? 0 : (ms - last) / 1000)
      last = ms
      const s = state.current
      s.run = Math.min(1, s.run + dt / 2.5) // it starts slowly, as the water warms
      s.at = s.at.map(([u, v]) => {
        const du = -Math.sin(Math.PI * u) * Math.cos(Math.PI * v), dv = Math.cos(Math.PI * u) * Math.sin(Math.PI * v)
        return [Math.max(-0.985, Math.min(0.985, u + du * dt * 0.3 * s.run)), Math.max(0.02, Math.min(0.98, v + dv * dt * 0.42 * s.run))]
      })
      s.foam = Math.min(0.66, s.foam + dt * 0.1 * s.run * Math.sin(Math.PI * Math.min(0.86, s.foam)))
      show((n) => n + 1)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [on])
  return [state.current, () => { state.current = fresh(); show((n) => n + 1) }] // eslint-disable-line react-hooks/refs -- the flow is a drawing moved every frame
}
const mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(' ')})`
const warm = (u, v) => Math.max(0, Math.min(1, 1.15 - Math.abs(u) * 1.25 - v * 0.15))
const L = 70, R = 830, TOP = 150, LOW = 440
const at = (u) => L + ((u + 1) / 2) * (R - L)
const Loop = ({ x, dir, o }) => {
  const y = 306, w = 132, h = 92
  return <path d={`M ${x - dir * w} ${y + h * 0.55} V ${y - h * 0.3} Q ${x - dir * w} ${y - h} ${x} ${y - h} Q ${x + dir * w} ${y - h} ${x + dir * w} ${y - h * 0.2} V ${y + h * 0.5} m -17 -23 l 17 23 l 17 -23`} fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={0.92 * o} />
}

const PARTS = [
  { is: ['foam', 'mousse', 'קלקר'], a: ['pieces of the crust', 'morceaux de croûte', 'חתיכות של הקרום'], why: ['We call them plates.', 'On les appelle des plaques.', 'קוראים להן לוחות.'] },
  { is: ['water', 'eau', 'מים'], a: ['the mantle', 'le manteau', 'המעטפת'], why: ['hot rock that flows', 'roche chaude qui coule', 'סלע חם שזורם'] },
  { is: ['heat', 'chaleur', 'חום'], a: ['heat inside the Earth', 'la chaleur de la Terre', 'חום בתוך כדור הארץ'], why: ['The core is the hottest part.', 'Le noyau est le plus chaud.', 'הליבה היא החלק הכי חם.'] },
]

export function DriftingPlates({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [on, setOn] = useState(false)
  const [apart, setApart] = useState(false)
  const [open, setOpen] = useState([])
  const [last, setLast] = useState(false)
  const [flow, reset] = useFlow(on)
  const flip = (i) => setOpen((o) => (o.includes(i) ? o.filter((v) => v !== i) : [...o, i]))
  useEffect(() => { if (!on) return undefined; const id = setTimeout(() => setApart(true), 4500); return () => clearTimeout(id) }, [on])
  const restart = () => { reset(); setOn(false); setApart(false); setOpen([]); setLast(false) }
  const all = open.length === PARTS.length
  // the name of a part; once its answer is open, the answer stands there in green
  const part = (i, x, y, words, anchor, tx, ty, size) => (open.includes(i) ? <Tag x={tx} y={ty} size={size} lang={lang}>{pick3(lang, PARTS[i].a)}</Tag> : label(x, y, words, anchor))
  const label = (x, y, words, anchor = 'middle') => <text x={x} y={y} fontFamily={FONT} fontSize="38" fontWeight="900" fill={INK} {...svgText(lang, anchor)}>{words}</text>

  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div className={`grid min-h-0 flex-1 transition-[grid-template-columns,grid-template-rows] duration-700 max-sm:grid-cols-1 ${apart ? 'grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-[2%] max-sm:grid-rows-[minmax(0,1fr)_minmax(0,1.1fr)]' : 'grid-cols-[minmax(0,1.1fr)_minmax(0,0fr)] max-sm:grid-rows-[minmax(0,1fr)_minmax(0,0fr)]'}`}>
        <div className="relative min-h-0 rounded-2xl dark:bg-white">
          <svg viewBox="0 0 900 600" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Two pieces of foam on water in a glass dish, over a flame', 'Deux morceaux de mousse sur l’eau, dans un plat en verre, sur une flamme', 'שתי חתיכות קלקר על מים בכלי זכוכית, מעל להבה')}>
            <defs>
              <linearGradient id="m63-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f5" /><stop offset="1" stopColor="#8cc6e6" /></linearGradient>
              <radialGradient id="m63-hot" gradientUnits="userSpaceOnUse" cx="450" cy={LOW + 20} r="330"><stop offset="0" stopColor="#ff5a2a" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ff9a4d" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a4d" stopOpacity="0" /></radialGradient>
              <clipPath id="m63-water"><rect x={L} y={TOP} width={R - L} height={LOW - TOP} rx="6" /></clipPath>
            </defs>
            <g clipPath="url(#m63-water)">
              <rect x={L} y={TOP} width={R - L} height={LOW - TOP} fill="url(#m63-cold)" />
              <rect x={L} y={TOP} width={R - L} height={LOW - TOP} fill="url(#m63-hot)" opacity={flow.run} />
              {flow.at.map(([u, v], i) => <circle key={i} cx={at(u)} cy={LOW - v * (LOW - TOP)} r="8.5" fill={mix([45, 118, 170], [205, 45, 20], warm(u, v) * flow.run)} />)}
              {on && [-1, 1].map((d) => <Loop key={d} x={at(d * 0.5)} dir={d} o={flow.run} />)}
            </g>
            <path d={`M ${L} ${TOP - 58} V ${LOW + 8} H ${R} V ${TOP - 58}`} fill="none" stroke={INK} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
            {[-1, 1].map((d) => <Pic key={d} svg={foamBlock(at(d * flow.foam) + d * 44, TOP + 30, 168, 70)} />)}
            {/* the burner, close under the dish */}
            <rect x="330" y="556" width="240" height="22" rx="7" fill="#59626c" stroke={INK} strokeWidth="4" />
            {on ? [-1, 0, 1].map((d) => <Pic key={d} svg={flame(450 + d * 74, 556, 1.55)} />) : <path d="M 376 556 v -20 M 450 556 v -20 M 524 556 v -20" stroke={INK} strokeWidth="16" strokeLinecap="round" />}
            {part(0, 450, 60, t(lang, 'foam', 'mousse', 'קלקר'), 'middle', 450, 42, 40)}
            <path d={`M 400 70 L ${at(-flow.foam) - 30} ${TOP - 48} M 500 70 L ${at(flow.foam) + 30} ${TOP - 48}`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
            {part(1, 104, 512, t(lang, 'water', 'eau', 'מים'), 'start', 450, 396, 40)}
            {!open.includes(1) && <path d="M 150 480 V 424" stroke={INK} strokeWidth="4" strokeLinecap="round" />}
            {part(2, 600, 574, t(lang, 'heat', 'chaleur', 'חום'), 'start', 450, 566, 38)}
          </svg>
        </div>
        {!apart && <div />}
        {apart && <div dir={rtl} className="flex min-h-0 min-w-0 flex-col gap-[3%] animate-in fade-in duration-700">
          <div className={`shrink-0 text-center font-black leading-tight text-[#5c2483] dark:text-[#cfa8ea] ${big ? 'text-[clamp(1.1rem,min(2.2vw,3.9vh),2.8rem)]' : 'text-[clamp(1rem,min(1.9vw,3vh),1.7rem)]'} short:!text-sm`}>{t(lang, 'This dish is a model of the Earth.', 'Ce plat est un modèle de la Terre.', 'הכלי הזה הוא מודל של כדור הארץ.')}</div>
          {PARTS.map((p, i) => (
            <div key={i} className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] items-center gap-[3%]">
              <div className={`font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,min(1.9vw,3vh),1.7rem)]'} short:!text-sm`}>{pick3(lang, p.is)} =</div>
              <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={pick3(lang, p.is)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={pick3(lang, p.why)}>{pick3(lang, p.a)}</Answer>
            </div>
          ))}
        </div>}
      </div>
      <Bar lang={lang} big={big} good={apart && !all}
        prompt={all ? t(lang, 'The real Earth is different. How?', 'La vraie Terre est différente. Comment ?', 'כדור הארץ האמיתי שונה. במה?') : apart ? t(lang, 'The foam moves apart!', 'Les morceaux s’écartent !', 'חתיכות הקלקר מתרחקות!') : t(lang, 'Two pieces of foam on cold water. We heat it. What will happen?', 'Deux morceaux de mousse sur l’eau froide. On chauffe. Que va-t-il se passer ?', 'שתי חתיכות קלקר על מים קרים. מחממים. מה יקרה?')}
        again={<Again lang={lang} onClick={restart} disabled={!on && !open.length} />}>
        {all
          ? <Answer open={last} onToggle={() => setLast((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'A few centimetres a year.', 'Quelques centimètres par an.', 'כמה סנטימטרים בשנה.')}>{t(lang, 'Much, much slower', 'Beaucoup, beaucoup plus lente', 'הרבה, הרבה יותר איטי')}</Answer>
          : <Btn big={big} tone="orange" icon={Flame} disabled={on} onClick={() => setOn(true)}>{say(lang, t(lang, 'Heat it', 'Chauffer', 'מחממים'))}</Btn>}
      </Bar>
    </div>
  )
}
