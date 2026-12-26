// content/y7-math/U09_3/line.jsx
// THE CLASS IS THE SEQUENCE (slide 3) and THE RACE TO THE 100TH TERM (slide 11).
//
//   BeTheSequence   everyone stands in a line and counts off: that is their position number. The
//                   screen gives the rule (× 6, then + 9, then − 4); each one says their own term.
//                   Then: what would student 100 say? One step, not 99
//   Race            Mr Bowen adds 13 again and again, 99 jumps in real time; Bruno uses the nth
//                   term, 13n, so 13 × 100
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Megaphone, Flag } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { ANSWER } from '../../../src/lib/answers.js'
import { Tile } from '../U09_1/terms.jsx'
import { FONT, INK, BLUE, PURPLE, ORANGE } from '../U09_1/art.js'
import { dog, BRUNO } from '../../../src/lib/dogs.js'
import { term, does, put } from './rules.js'
import { t, say, show, svgText, ltr, withN } from './words.js'

// ── 3. You are the sequence ─────────────────────────────────────────────────────
const RULES = [
  { r: ['×', 6], words: ['Multiply your number by 6.', 'Multiplie ton numéro par 6.', 'כפלו את המספר שלכם ב-6.'] },
  { r: ['+', 9], words: ['Add 9 to your number.', 'Ajoute 9 à ton numéro.', 'הוסיפו 9 למספר שלכם.'] },
  { r: ['−', 4], words: ['Subtract 4 from your number.', 'Soustrais 4 de ton numéro.', 'החסירו 4 מהמספר שלכם.'] },
]
const PEOPLE = Array.from({ length: 12 }, (_, i) => i + 1)
const SKIN = ['#f2c9a5', '#e0ac82', '#c98f63', '#f6d7bb', '#a9714a']
const HAIR = ['#2b2320', '#4a2f1f', '#1f1b1a', '#6b4425', '#2b2320']
const SHIRT = ['#1a5fa8', '#5c2483', '#0087a8', '#b4432e', '#8a5a14', '#39424f']
/** One student, head and shoulders, with the position number on the shirt. */
function Student({ n }) {
  const i = n % 97
  const skin = SKIN[i % 5], hair = HAIR[(i * 3) % 5]
  return (
    <svg viewBox="-60 -2 120 112" className="h-full w-full" aria-hidden="true">
      {i % 2 === 0 && <path d="M -27 24 Q -32 58 -22 66 H 22 Q 32 58 27 24 Z" fill={hair} stroke={INK} strokeWidth="2.5" />}
      <path d="M -52 110 V 88 Q -50 62 -24 60 H 24 Q 50 62 52 88 V 110 Z" fill={SHIRT[i % 6]} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M -10 50 V 61 Q 0 70 10 61 V 50 Z" fill={skin} stroke={INK} strokeWidth="2.5" />
      <ellipse cx="0" cy="33" rx="23" ry="25" fill={skin} stroke={INK} strokeWidth="2.5" />
      <path d={i % 2 === 0 ? 'M -24 33 Q -26 3 0 3 Q 26 3 24 33 Q 17 20 4 18 Q -14 18 -24 33 Z' : 'M -24 29 Q -25 2 0 2 Q 25 2 24 29 Q 20 15 10 17 Q -8 21 -17 14 Q -21 20 -24 29 Z'} fill={hair} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="-8.5" cy="35" rx="2.7" ry="3.4" fill={INK} /><ellipse cx="8.5" cy="35" rx="2.7" ry="3.4" fill={INK} />
      <path d="M -8 45 Q 0 53 8 45 Z" fill="#fff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <text x="0" y="101" fontFamily={FONT} fontSize={n > 99 ? 31 : 36} fontWeight="900" fill="#ffffff" textAnchor="middle">{n}</text>
    </svg>
  )
}

export function BeTheSequence({ lang = 'en', isDisplayMode: big = false }) {
  const [q, setQ] = useState(0)
  const [open, setOpen] = useState([])
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const { r, words } = RULES[q]
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const go = (k) => { clearInterval(timer.current); setQ(k); setOpen([]) }
  const all = PEOPLE.every((k) => open.includes(k))
  const far = open.includes(100)
  const last = q === RULES.length - 1
  const run = () => {
    clearInterval(timer.current)
    let k = 0
    timer.current = setInterval(() => { k += 1; const v = k; setOpen((o) => (o.includes(v) ? o : [...o, v])); if (v >= 12) clearInterval(timer.current) }, 130)
  }
  const Person = (k) => (
    <div key={k} className="relative flex min-h-0 min-w-0 flex-col items-center" style={{ containerType: 'size' }}>
      <span className="relative block h-[36%] w-[94%] shrink-0" style={{ fontSize: 'min(33cqw, 24cqh)' }}>
        <Tile slot v={show(term(r, k))} open={open.includes(k)} onToggle={() => flip(k)} lang={lang} phone={t(lang, `Student ${k}`, `Élève ${k}`, `תלמיד ${k}`)} style={{ inset: 0 }} />
      </span>
      <span className={`h-0 w-0 shrink-0 border-x-[0.6rem] border-t-[0.6rem] border-x-transparent ${open.includes(k) ? 'border-t-[#2c5a13]' : 'border-t-[#3d7a1c]'}`} />
      <span className="block min-h-0 w-full flex-1"><Student n={k} /></span>
    </div>
  )
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <div className={`flex shrink-0 items-center justify-center gap-[0.8em] text-center font-black leading-tight max-sm:px-8 ${big ? 'text-[clamp(1.4rem,min(3.3vw,5.8vh),4.2rem)]' : 'text-[clamp(1.2rem,2.5vw,2.2rem)]'} short:!text-lg`}>
        <span dir={lang === 'he' ? 'rtl' : undefined} className="text-slate-900 dark:text-white">{t(lang, ...words)}</span>
        <span dir="ltr" className="whitespace-nowrap rounded-[0.25em] border-[3px] border-[#c25e12] bg-[#fdf1e6] px-[0.4em] text-[#c25e12]">{does(r)}</span>
      </div>
      <div key={q} className="grid min-h-0 flex-1 animate-in fade-in grid-cols-7 grid-rows-2 gap-x-[1.4%] gap-y-[2.4%] rounded-2xl duration-300 dark:bg-white dark:p-[0.6%] max-sm:grid-cols-4 max-sm:grid-rows-4">
        {PEOPLE.map(Person)}
        <div className="flex items-center justify-center font-black text-slate-500 text-[clamp(2rem,5vw,6rem)] max-sm:hidden" aria-hidden="true">…</div>
        {Person(100)}
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={q === 0 && !open.length} />}
        prompt={!all ? t(lang, 'Say your answer out loud, in order.', 'Dis ta réponse à voix haute, dans l’ordre.', 'אמרו את התשובה בקול, לפי הסדר.')
          : !far ? t(lang, 'What would student 100 say?', 'Que dirait l’élève 100 ?', 'מה היה אומר תלמיד 100?')
            : <><span className="block" dir="ltr">{put(r, 100)} = {term(r, 100)}</span><span className="block">{t(lang, 'You did not need the other 99.', 'Tu n’as pas eu besoin des 99 autres.', 'לא הייתם צריכים את 99 האחרים.')}</span></>}>
        {far && all && !last
          ? <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => go(q + 1)}>{say(lang, t(lang, 'Next rule', 'Règle suivante', 'הכלל הבא'))}</Btn>
          : <Btn big={big} tone="orange" icon={Megaphone} disabled={all} onClick={run}>{say(lang, t(lang, 'Show the line', 'Voir la file', 'הצגת השורה'))}</Btn>}
      </Bar>
    </div>
  )
}

// ── 11. The race ───────────────────────────────────────────────────────────
const X = (n) => 130 + (n - 1) * 12.55 // term n on the track
const A = 214, B = 440 // the two floors
const JUMP = 115 // ms for one jump of his
/** Words with n in italics and in orange, and so the number that takes its place: "nth term = 13n, so 13 × 100". */
const inSvg = (s) => s.split(/(?<!\p{L})(n(?=th\b|[^\p{L}’]|$)|100)/u).map((p, i) => (p === 'n' ? <tspan key={i} fill={ORANGE} fontFamily="Georgia, serif" fontStyle="italic">n</tspan> : p === '100' ? <tspan key={i} fill={ORANGE}>100</tspan> : p))
const Track = ({ y }) => ( // the terms are written in the track itself
  <g>
    <rect x="70" y={y} width="1386" height="42" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />
    {[1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => <text key={n} x={X(n)} y={y + 32} fontFamily={FONT} fontSize="31" fontWeight="900" fill={n === 100 ? PURPLE : '#475569'} textAnchor="middle">{n}</text>)}
    <path d={`M ${X(100) + 44} ${y} V ${y - 138}`} stroke={INK} strokeWidth="5" /><path d={`M ${X(100) + 42} ${y - 136} h -52 l 13 17 l -13 17 h 52 z`} fill={ORANGE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </g>
)
/** The number he has reached, in a box; green when it is the answer. */
function Badge({ x, y, v, ok, fs = 52 }) {
  const w = String(v).length * fs * 0.6 + 36
  const bx = Math.max(8 + w / 2, x)
  return <g><rect x={bx - w / 2} y={y - fs * 0.98} width={w} height={fs * 1.32} rx="14" fill={ok ? ANSWER : '#ffffff'} stroke={ok ? '#2c5a13' : INK} strokeWidth="4" /><text x={bx} y={y} fontFamily={FONT} fontSize={fs} fontWeight="900" fill={ok ? '#ffffff' : INK} textAnchor="middle">{v}</text></g>
}
export function Race({ lang = 'en', isDisplayMode: big = false }) {
  const [ms, setMs] = useState(-1)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const END = 99 * JUMP
  const start = () => {
    cancelAnimationFrame(raf.current)
    let t0 = null
    const step = (now) => { t0 ??= now; const v = Math.min(END, now - t0); setMs(v); if (v < END) raf.current = requestAnimationFrame(step) }
    raf.current = requestAnimationFrame(step)
  }
  const reset = () => { cancelAnimationFrame(raf.current); setMs(-1) }
  const jumps = ms < 0 ? 0 : ms / JUMP
  const at = Math.min(100, 1 + Math.floor(jumps + 1e-6))
  const p = at < 100 ? jumps % 1 : 0
  const c = ms < 0 ? 0 : Math.min(1, ms / 900)
  const done = at === 100
  const dogX = X(1 + 99 * c), dogY = B - 4 * 150 * c * (1 - c)
  const his = t(lang, 'Mr Bowen: add 13, again and again', 'M. Bowen : ajoute 13, encore et encore', 'מר בואן: מוסיף 13, שוב ושוב')
  const brunos = t(lang, 'Bruno: nth term = 13n, so 13 × 100', 'Bruno : nth term = 13n, donc 13 × 100', `ברונו: ${ltr('nth term = 13n')}, אז ${ltr('13 × 100')}`)
  const label = (y, words, fill) => <text className="max-sm:hidden" x={lang === 'he' ? 1300 : 200} y={y} fontFamily={FONT} fontSize="38" fontWeight="900" fill={fill} {...(lang === 'he' ? { textAnchor: 'start', direction: 'rtl' } : svgText(lang, 'start'))}>{inSvg(words)}</text>
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.3rem,min(3vw,5.3vh),3.8rem)]' : 'text-[clamp(1.1rem,2.4vw,2.1rem)]'} short:!text-lg`}>
        <span dir="ltr" className="whitespace-nowrap">13, 26, 39, 52, …</span>{' '}<span className="text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, 'What is the 100th term?', 'Quel est le 100e terme ?', 'מהו האיבר ה-100?')}</span>
      </div>
      <div dir={lang === 'he' ? 'rtl' : undefined} className="hidden shrink-0 text-center text-base font-black leading-snug max-sm:block"><div className="text-[#1a5fa8] dark:text-[#8cc4f5]">{his}</div><div className="text-[#5c2483] dark:text-[#cfa8ea]">{withN(brunos)}</div></div>
      <div className="relative min-h-0 flex-1 rounded-2xl dark:bg-white">
        <svg viewBox="0 -24 1500 510" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Mr Bowen and Bruno race to the 100th term', 'M. Bowen et Bruno font la course jusqu’au 100e terme', 'מר בואן וברונו מתחרים מי יגיע לאיבר ה-100')}>
          <Track y={A} /><Track y={B} />
          {label(20, his, BLUE)}
          {label(306, brunos, PURPLE)}
          <MrBowen x={X(at + p)} y={A - 268 * 0.6 - 34 * p * (1 - p)} scale={0.6} />
          {ms >= 0 && <Badge x={X(at + p) + (at + p < 60 ? 116 : -122)} y={A - 40} v={13 * at} ok={done} />}
          <g dangerouslySetInnerHTML={{ __html: dog(dogX, dogY, 1.28, BRUNO) }} />
          {c === 1 && <g className="animate-in fade-in duration-300"><Badge x={X(100) - 160} y={B - 34} v={1300} ok /></g>}
        </svg>
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={reset} disabled={ms < 0} />}
        prompt={ms < 0 ? t(lang, 'Who gets there first?', 'Qui arrive en premier ?', 'מי יגיע ראשון?')
          : done ? t(lang, 'The same answer: 99 jumps, or 1 step.', 'La même réponse : 99 sauts, ou 1 étape.', 'אותה תשובה: 99 קפיצות, או צעד אחד.')
            : t(lang, `Mr Bowen: ${at - 1} jumps`, `M. Bowen : ${at - 1} sauts`, `מר בואן: ${at - 1} קפיצות`)}>
        <Btn big={big} tone="orange" icon={Flag} disabled={ms >= 0} onClick={start}>{say(lang, t(lang, 'Go!', 'Partez !', 'צאו לדרך!'))}</Btn>
      </Bar>
    </div>
  )
}
