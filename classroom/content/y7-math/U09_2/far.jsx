// content/y7-math/U09_2/far.jsx
// A PATTERN FAR AWAY, without drawing it.
//
//   JumpsVote  slide 9    from pattern 1 to pattern 10: 10 jumps or 9? Vote; then Mr Bowen jumps
//                         and the class counts
//   FarAway    slide 10   pattern 10 of the pens in three lines, one box a press: the jumps, the
//                         new pens, all the pens. Then the pens are built to check, the 4 of
//                         pattern 1 in blue and all the new ones in orange, with a counter. The
//                         same again for pattern 20
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Hammer } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Answer, Blank, Choice } from '../../../src/components/Answers.jsx'
import { useChoice, ANSWER } from '../../../src/lib/answers.js'
import { Stage } from '../U09_1/terms.jsx'
import { size } from '../U09_1/size.js'
import { FONT, INK, BLUE, PURPLE, ease } from '../U09_1/art.js'
import { Pieces } from './pattern.jsx'
import { count } from './patterns.js'
import { t, say, thing } from './words.js'

const sx = (i) => 96 + i * 145.4 // stone i, 0 to 9
const STONE = 268
const SC = 0.6
const MS = 430
export function JumpsVote({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  const [at, setAt] = useState(0)
  const [p, setP] = useState(0)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const run = () => {
    cancelAnimationFrame(raf.current)
    let t0 = null
    const step = (now) => {
      t0 ??= now
      const all = (now - t0) / MS
      if (all >= 9) { setAt(9); setP(0); return }
      setAt(Math.floor(all)); setP(ease(all % 1)); raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }
  const reset = () => { cancelAnimationFrame(raf.current); setAt(0); setP(0) }
  const pick = (i) => { q.pick(i); if (i === 1 && !q.open) run() }
  const toggle = () => { if (q.open) reset(); else run(); q.toggle() }
  const up = p > 0.08 && p < 0.92
  const x = sx(at) + (at < 9 ? (sx(1) - sx(0)) * p : 0)
  const y = STONE - 8 - 4 * 34 * p * (1 - p)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.4rem,min(3.1vw,5.6vh),3.9rem)]' : 'text-[clamp(1.2rem,2.5vw,2.2rem)]'} short:!text-xl`}>
        {t(lang, 'How many jumps from pattern 1 to pattern 10?', 'Combien de sauts du motif 1 au motif 10 ?', 'כמה קפיצות יש מדגם 1 לדגם 10?')}
      </div>
      <Stage flex={1.55}>
        <svg viewBox="0 0 1500 326" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Mr Bowen and ten stones in the water', 'M. Bowen et dix pierres dans l’eau', 'מר בואן ועשר אבנים במים')}>
          <rect x="4" y="226" width="1492" height="98" rx="24" fill="#bfe3f2" />
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${30 + i * 136} ${i % 2 ? 312 : 242} q 10 -7 20 0 t 20 0`} fill="none" stroke="#8cc8e2" strokeWidth="4" strokeLinecap="round" />)}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i}>
              <ellipse cx={sx(i)} cy={STONE + 9} rx="55" ry="29" fill="#6f7780" /><ellipse cx={sx(i)} cy={STONE} rx="55" ry="28" fill="#aab2ba" stroke="#6f7780" strokeWidth="3" />
              <text x={sx(i)} y={STONE + 45} fontFamily={FONT} fontSize="34" fontWeight="900" fill="#ffffff" stroke="#39424b" strokeWidth="7" paintOrder="stroke" textAnchor="middle">{i + 1}</text>
            </g>
          ))}
          {Array.from({ length: at }, (_, i) => {
            const a = sx(i) + 14, b = sx(i + 1) - 14, m = (a + b) / 2
            return (
              <g key={i}>
                <path d={`M ${a} ${STONE - 26} Q ${m} ${STONE - 92} ${b} ${STONE - 30}`} fill="none" stroke={ANSWER} strokeWidth="6" strokeLinecap="round" />
                <path d={`M ${b - 21} ${STONE - 40} L ${b} ${STONE - 28} L ${b - 1} ${STONE - 54}`} fill="none" stroke={ANSWER} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <text x={m} y={STONE - 70} fontFamily={FONT} fontSize="42" fontWeight="900" fill={ANSWER} textAnchor="middle">{i + 1}</text>
              </g>
            )
          })}
          <MrBowen x={x} y={y - 268 * SC} scale={SC} handLeft={up ? [-66, 52] : undefined} handRight={up ? [66, 52] : undefined} />
        </svg>
      </Stage>
      <div className="grid min-h-[clamp(2.7rem,8.6vh,5rem)] flex-[0.72] grid-cols-2 gap-[2.4%]">
        {[10, 9].map((v, i) => (
          <Choice key={v} state={q.state(i)} letter={'AB'[i]} onClick={() => pick(i)} big={big} className="flex"><Stage plain><span style={size(2.6, 1.12)} className="leading-none">{v}</span></Stage></Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={toggle} lang={lang} big={big} why={t(lang, 'He starts on pattern 1. That is not a jump.', 'Il commence sur le motif 1. Ce n’est pas un saut.', 'הוא מתחיל בדגם 1. זאת לא קפיצה.')}>
        {t(lang, 'B: 9 jumps', 'B : 9 sauts', 'תשובה B: 9 קפיצות')}
      </Answer>
    </div>
  )
}

// ── 10. Far away ───────────────────────────────────────────────────────────
export function FarAway({ lang = 'en', isDisplayMode: big = false }) {
  const [N, setN] = useState(10)
  const [has, setHas] = useState([])
  const [k, setK] = useState(1) // squares built
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const rtl = lang === 'he' ? 'rtl' : undefined
  const flip = (i) => setHas((o) => (o.includes(i) ? o.filter((v) => v !== i) : [...o, i]))
  const start = (n) => { clearInterval(timer.current); setN(n); setHas([]); setK(1) }
  const build = () => { clearInterval(timer.current); timer.current = setInterval(() => setK((v) => { if (v + 1 >= N) clearInterval(timer.current); return Math.min(N, v + 1) }), N > 10 ? 150 : 260) }
  const ready = has.length === 3
  const built = k === N
  const LINES = [
    [t(lang, `Jumps from pattern 1 to pattern ${N}`, `Sauts du motif 1 au motif ${N}`, `קפיצות מדגם 1 לדגם ${N}`), <>{N} − 1 =</>, N - 1],
    [t(lang, 'New pens: 3 in every jump', 'Nouveaux stylos : 3 par saut', 'עטים חדשים: 3 בכל קפיצה'), <><span style={{ color: BLUE }}>{N - 1}</span> × <span style={{ color: PURPLE }}>3</span> =</>, (N - 1) * 3],
    [t(lang, 'Pattern 1 and all the new pens', 'Le motif 1 et tous les nouveaux stylos', 'דגם 1 וכל העטים החדשים'), <>4 + {(N - 1) * 3} =</>, count('pens', N)],
  ]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <div dir={rtl} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.7vw,4.9vh),3.4rem)]' : 'text-[clamp(1.1rem,2.2vw,1.95rem)]'} short:!text-base`}>
        {t(lang, 'Pattern 1 has 4 pens. The rule is add 3. ', 'Le motif 1 a 4 stylos. La règle est ajoute 3. ', 'בדגם 1 יש 4 עטים. הכלל הוא הוסיפו 3. ')}
        <span className="whitespace-nowrap text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, `How many in pattern ${N}?`, `Combien dans le motif ${N} ?`, `כמה יש בדגם ${N}?`)}</span>
      </div>
      <div className="flex min-h-0 flex-[1.95] flex-col gap-[2%] rounded-2xl dark:bg-white dark:px-[1.5%]">
        {LINES.map(([name, sum, v], i) => {
          const live = i === 0 || has.includes(i - 1) || has.includes(i)
          return (
            <div key={i} className={`grid min-h-0 flex-1 grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-[2%] font-black transition-opacity duration-300 ${live ? '' : 'opacity-30'}`}>
              <div dir={rtl} className={`text-start leading-tight text-slate-600 ${big ? 'text-[clamp(1.05rem,min(2.25vw,4vh),2.9rem)]' : 'text-[clamp(1rem,1.9vw,1.7rem)]'} short:!text-sm`}>{name}</div>
              <div dir="ltr" className={`flex items-center justify-start gap-[0.35em] whitespace-nowrap leading-none tabular-nums text-slate-900 ${big ? 'text-[clamp(1.5rem,min(3.9vw,6.9vh),5rem)]' : 'text-[clamp(1.1rem,min(3.1vw,3.9vh),2.7rem)]'} short:!text-xl`}><span className="w-[4.9em] text-end">{live ? sum : ''}</span>{live && <Blank open={has.includes(i)} onToggle={() => flip(i)} phone={name} lang={lang}>{v}</Blank>}</div>
            </div>
          )
        })}
      </div>
      <div className="relative flex min-h-0 flex-1 items-stretch gap-[1.5%] rounded-2xl dark:bg-white">
        <div className="relative min-h-0 flex-1"><Pieces kind="pens" n={k} box={[N, 1]} pen pad={0.12} tone={k > 1 ? 'new' : 'plain'} since={2} /></div>
        <div className="flex w-[13%] shrink-0 flex-col items-center justify-center" style={{ containerType: 'size' }}>
          <span className="flex items-center justify-center rounded-[0.2em] px-[0.25em] font-black leading-[1.25] tabular-nums" style={{ fontSize: 'min(42cqw, 50cqh)', color: built ? '#fff' : INK, background: built ? ANSWER : 'transparent' }}>{count('pens', k)}</span>
          <span className="font-black leading-[1.2] text-slate-600" style={{ fontSize: 'min(20cqw, 23cqh)' }}>{thing(lang, 'pens')}</span>
        </div>
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => start(10)} disabled={N === 10 && !has.length && k === 1} />}
        prompt={built ? t(lang, `The pens say ${count('pens', N)} too.`, `Les stylos disent aussi ${count('pens', N)}.`, `גם העטים אומרים ${count('pens', N)}.`) : ready ? t(lang, 'Check: build it.', 'Vérifie : construis-le.', 'בודקים: בונים אותו.') : t(lang, 'Fill one box at a time.', 'Complète une case à la fois.', 'השלימו משבצת אחת בכל פעם.')}>
        {built && N === 10
          ? <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => start(20)}>{say(lang, t(lang, 'Now pattern 20', 'Maintenant le motif 20', 'עכשיו דגם 20'))}</Btn>
          : <Btn big={big} tone="orange" icon={Hammer} disabled={!ready || k > 1} onClick={build}>{say(lang, t(lang, 'Build it', 'Construis', 'בונים'))}</Btn>}
      </Bar>
    </div>
  )
}
