// content/y7-science/U06_3/asks.jsx
// Questions that answer themselves in place, the way of 6.1 (U06_1/asks.jsx):
//
//   FixDrawing      slide 7, back to the starter: the cut Earth, true to scale, and its four names
//   CrustQuestions  slide 8: the book's pie of the crust and its questions 1 to 4 (page 212)
//   BookQuestions   slide 22: the book's questions 5, 6 and 8 (page 214)
import { useState } from 'react'
import { Answer } from '../../../src/components/Answers.jsx'
import { INK, FONT } from './art.js'
import { t, pick3, svgText, fit } from './words.js'

const size = (big) => (big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,min(1.9vw,3.1vh),1.8rem)]')
const words = (s) => s.split('**').map((p, i) => (i % 2 ? <span key={i} className="text-[#c25e12] dark:text-[#ffb46b]">{p}</span> : p))
const useSlots = () => {
  const [open, setOpen] = useState([])
  return [open, (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))]
}

// ── 7. Fix your drawing ────────────────────────────────────────────────────
// Radii to scale: 6371, 6336, 3480 and 1220 km on 268 units. The crust is a thin line.
const R = 268
const LAYERS = [
  { r: R, fill: '#8a5a2b', from: [0.36, -0.933], name: ['crust', 'croûte', 'קרום'], sub: ['solid rock', 'roche solide', 'סלע מוצק'] },
  { r: R * 0.9945, fill: '#d9502e', from: [0.66, -0.34], name: ['mantle', 'manteau', 'מעטפת'], sub: ['hot rock that flows', 'roche chaude qui coule', 'סלע חם שזורם'] },
  { r: R * 0.546, fill: '#f39a2b', from: [0.37, 0.09], name: ['outer core', 'noyau externe', 'ליבה חיצונית'], sub: ['molten metal', 'métal en fusion', 'מתכת מותכת'] },
  { r: R * 0.1915, fill: '#ffe27a', from: [0.06, 0.1], name: ['inner core', 'noyau interne', 'ליבה פנימית'], sub: ['solid metal', 'métal solide', 'מתכת מוצקה'] },
]
/** The cut Earth, r units to its edge, with a line from each layer to its slot at (w, to(i)). */
function CutEarth({ cx, cy, r, w, elbow, to, thick }) {
  const s = r / R
  return (
    <>
      {LAYERS.map((l, i) => <circle key={i} cx={cx} cy={cy} r={l.r * s} fill={l.fill} stroke={INK} strokeWidth={i === 0 ? thick : i === 1 ? thick * 0.3 : thick * 0.7} />)}
      {LAYERS.map((l, i) => {
        const x = cx + l.from[0] * r, y = cy + l.from[1] * r
        return <g key={i}><path d={`M ${x} ${y} L ${elbow} ${to(i)} H ${w}`} fill="none" stroke={INK} strokeWidth={thick} strokeLinejoin="round" /><circle cx={x} cy={y} r={thick * 1.6} fill={INK} /></g>
      })}
    </>
  )
}

export function FixDrawing({ lang = 'en', isDisplayMode: big = false }) {
  const [open, flip] = useSlots()
  const words = t(lang, 'The Earth cut in half, with its four layers', 'La Terre coupée en deux, avec ses quatre couches', 'כדור הארץ חתוך לשניים, עם ארבע השכבות')
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,1fr)] items-stretch max-sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div className="relative h-full min-h-0 rounded-2xl [aspect-ratio:760/600] dark:bg-white max-sm:w-full max-sm:[aspect-ratio:auto]">
        <svg viewBox="0 0 760 600" className="absolute inset-0 h-full w-full max-sm:hidden" preserveAspectRatio="xMaxYMid meet" role="img" aria-label={words}>
          <CutEarth cx={292} cy={300} r={R} w={756} elbow={640} to={(i) => 36 + 141 * (i + 0.5)} thick={5} />
        </svg>
        <svg viewBox="0 0 380 1160" className="absolute inset-0 h-full w-full sm:hidden" preserveAspectRatio="xMaxYMid meet" role="img" aria-label={words}>
          <CutEarth cx={168} cy={600} r={162} w={378} elbow={346} to={(i) => 70 + 272 * (i + 0.5)} thick={6} />
        </svg>
      </div>
      <div dir={lang === 'he' ? 'rtl' : undefined} className="grid min-h-0 grid-rows-4 gap-[3%] self-end" style={{ height: '94%' }}>{/* clear of the Draw This badge */}
        {LAYERS.map((l, i) => (
          <Answer key={i} open={open.includes(i)} onToggle={() => flip(i)} label="" small={!big} phone={t(lang, `Name ${i + 1}`, `Nom ${i + 1}`, `שם ${i + 1}`)} lang={lang} big={big} className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={pick3(lang, l.sub)}>{pick3(lang, l.name)}</Answer>
        ))}
      </div>
    </div>
  )
}

/** Questions down the left, each answer beside its own. */
function Slots({ list, lang, big, first = 0, cols = 'grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]' }) {
  const [open, flip] = useSlots()
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className={`grid h-full w-full min-w-0 select-none gap-x-[2%] gap-y-[2.4%] ${cols}`} style={{ gridTemplateRows: `repeat(${list.length}, minmax(0, 1fr))` }}>
      {list.map((k, i) => (
        <div key={i} className="contents">
          <div className={`flex min-h-0 items-center gap-[0.6em] text-balance font-black leading-tight text-slate-900 dark:text-white ${size(big)} short:!text-sm`}>
            <span className="flex aspect-square w-[1.7em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{k.n ?? first + i + 1}</span>
            <span>{words(pick3(lang, k.ask))}</span>
          </div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={t(lang, `Answer ${k.n ?? first + i + 1}`, `Réponse ${k.n ?? first + i + 1}`, `תשובה ${k.n ?? first + i + 1}`)} lang={lang} big={big} small={k.small} className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={k.why && pick3(lang, k.why)}>{pick3(lang, k.a)}</Answer>
        </div>
      ))}
    </div>
  )
}

// ── 8. The pie of the crust ────────────────────────────────────────────────
// Shares of the crust by mass, about: O 46, Si 28, Al 8, Fe 5, Ca 4, others 9 %.
const PIE = [
  { p: 46, fill: '#e4572e', name: ['oxygen', 'oxygène', 'חמצן'] },
  { p: 28, fill: '#2f5fa8', name: ['silicon', 'silicium', 'צורן'] },
  { p: 8, fill: '#8ab833', name: ['aluminium', 'aluminium', 'אלומיניום'] },
  { p: 5, fill: '#a8562a', name: ['iron', 'fer', 'ברזל'] },
  { p: 4, fill: '#3fb0e0', name: ['calcium', 'calcium', 'סידן'] },
  { p: 9, fill: '#f0cf3c', name: ['others', 'autres', 'אחרים'] },
]
const spot = (r, v) => { const g = (v / 100) * 2 * Math.PI; return [300 + r * Math.sin(g), 300 - r * Math.cos(g)] }
const PIECES = PIE.map((p, i) => { const a = PIE.slice(0, i).reduce((s, q) => s + q.p, 0); return { ...p, a, b: a + p.p } })
const FOUR = [
  { ask: ['What is the **centre** of the Earth?', 'Quel est le **centre** de la Terre ?', 'מהו **מרכז** כדור הארץ?'], a: ['The core', 'Le noyau', 'הליבה'], small: true },
  { ask: ['Which **two metals** is it made of?', 'De quels **deux métaux** est-il fait ?', 'מאילו **שתי מתכות** הוא עשוי?'], a: ['Iron and nickel', 'Le fer et le nickel', 'ברזל וניקל'], small: true },
  { ask: ['Most common **non‑metal** in the crust?', 'Le **non‑métal** principal de la croûte ?', '**האל-מתכת** הנפוצה ביותר בקרום?'], a: ['Oxygen', 'L’oxygène', 'חמצן'], why: ['almost half of the pie', 'presque la moitié', 'כמעט חצי מהעוגה'], small: true },
  { ask: ['Most common **metal** in the crust?', 'Le **métal** principal de la croûte ?', '**המתכת** הנפוצה ביותר בקרום?'], a: ['Aluminium', 'L’aluminium', 'אלומיניום'], why: ['silicon is not a metal', 'le silicium n’est pas un métal', 'צורן הוא לא מתכת'], small: true },
]
export function CrustQuestions({ lang = 'en', isDisplayMode: big = false }) {
  return (
    <div className="grid h-full w-full grid-cols-[minmax(0,0.64fr)_minmax(0,1fr)] gap-[2%] max-sm:grid-cols-1 max-sm:grid-rows-[minmax(0,0.7fr)_minmax(0,1fr)]">
      <div className="relative min-h-0 rounded-2xl dark:bg-white">
        <svg viewBox="-150 34 700 600" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A pie chart: what the crust is made of', 'Un graphique : de quoi est faite la croûte', 'תרשים עוגה: ממה עשוי הקרום')}>
          {PIECES.map((p) => { const [x, y] = spot(236, p.a), [u, v] = spot(236, p.b); return <path key={p.a} d={`M 300 300 L ${x} ${y} A 236 236 0 ${p.p > 50 ? 1 : 0} 1 ${u} ${v} Z`} fill={p.fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" /> })}
          {PIECES.map((p, i) => {
            const m = (p.a + p.b) / 2
            if (i < 2) { const [x, y] = spot(124, m); return <text key={i} x={x} y={y + 15} fontFamily={FONT} fontSize={fit(pick3(lang, p.name), 180, 44)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{pick3(lang, p.name)}</text> }
            const [x, y] = spot(258, m)
            return <text key={i} x={x} y={y + 8} fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} {...svgText(lang, 'end')}>{pick3(lang, p.name)}</text>
          })}
          <text x="300" y="610" fontFamily={FONT} fontSize="38" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'What the crust is made of', 'De quoi est faite la croûte', 'ממה עשוי הקרום')}</text>
        </svg>
      </div>
      <Slots list={FOUR} lang={lang} big={big} cols="grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]" />
    </div>
  )
}

// ── 22. The book's questions 5, 6 and 8 ────────────────────────────────────
const BOOK = [
  { n: 5, ask: ['Write Wegener’s three pieces of **evidence**.', 'Écris les trois **preuves** (evidence) de Wegener.', 'כתבו את שלוש **הראיות** (evidence) של וגנר.'], a: ['Shapes, rocks, fossils', 'Formes, roches, fossiles', 'צורות, סלעים, מאובנים'], why: ['The shapes fit. The rocks and the fossils match.', 'Les formes s’emboîtent. Les roches et les fossiles sont les mêmes.', 'הצורות מתאימות. הסלעים והמאובנים זהים.'] },
  { n: 6, ask: ['Some people said **no** to his idea. Why?', 'Certains ont dit **non** à son idée. Pourquoi ?', 'היו אנשים שאמרו **לא** לרעיון שלו. למה?'], a: ['He could not say how', 'Il ne savait pas dire comment', 'הוא לא ידע להגיד איך'], why: ['He could not explain how the land moves.', 'Il ne pouvait pas expliquer comment la terre bouge.', 'הוא לא ידע להסביר איך היבשה זזה.'] },
  { n: 8, ask: ['Why do the plates move? Use the words **heat** and **mantle**.', 'Pourquoi les plaques bougent-elles ? Utilise **chaleur** et **manteau**.', 'למה הלוחות זזים? השתמשו במילים **חום** ו**מעטפת**.'], a: ['Hot rock flows under them', 'La roche chaude coule dessous', 'סלע חם זורם מתחתם'], why: ['Heat from the core makes the mantle flow.', 'La chaleur du noyau fait couler le manteau.', 'החום מהליבה גורם למעטפת לזרום.'] },
]
export function BookQuestions({ lang = 'en', isDisplayMode: big = false }) {
  return <Slots list={BOOK} lang={lang} big={big} cols="grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]" />
}
