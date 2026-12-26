// content/y7-math/U09_3/game.jsx
// TIMES, PLUS OR MINUS? (slide 19) — the whole class standing. A sequence comes up: what do you do
// to every position number? Everyone makes the sign with their arms, all at once; wrong, sit down.
// The traps: the same first number, but not the same rule (1 and 2); a sequence that starts big
// and goes up by 1 is plus, not times (5 and 7); one that starts under zero and goes up is minus
// (3 and 6); negative numbers that go down in threes are times −3 (8).
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Again } from '../../y7-science/U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { Stage, Terms } from '../U09_1/terms.jsx'
import { size, rowWidth } from '../U09_1/size.js'
import { terms, rule, put, term } from './rules.js'
import { t, say, pick3, show, withN, place } from './words.js'

const ROUNDS = [['×', 35], ['+', 34], ['−', 3], ['×', 70], ['+', 70], ['−', 9], ['+', 199], ['×', -3]]
// drawn on 120 × 110; the arms are the sign
const POSES = [
  { op: '×', c: '#5c2483', name: ['Times', 'Fois', 'כפול'], how: ['arms like an ×', 'bras en ×', 'ידיים בצורת ×'], en: 'times', arms: ['M42 43L26 74L80 40', 'M78 43L94 74L40 40'] },
  { op: '+', c: '#1a5fa8', name: ['Plus', 'Plus', 'ועוד'], how: ['arms wide', 'bras ouverts', 'ידיים לצדדים'], en: 'plus', arms: ['M42 47H6', 'M78 47H114'] },
  { op: '−', c: '#c25e12', name: ['Minus', 'Moins', 'פחות'], how: ['one arm out', 'un bras tendu', 'יד אחת לצד'], en: 'minus', arms: ['M42 48L32 84', 'M78 47H114'] },
]
const Pose = ({ p, back }) => (
  <svg viewBox="0 -2 120 112" className="h-[92%] w-auto min-w-0 max-sm:h-auto max-sm:min-h-0 max-sm:w-[80%] max-sm:flex-1" aria-hidden="true">
    <circle cx="60" cy="20" r="13" fill="currentColor" />
    <rect x="38" y="37" width="44" height="41" rx="11" fill="currentColor" />
    <g fill="none" stroke="currentColor" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 74L47 104M70 74L73 104" />
      {p.arms.map((d) => <g key={d}>{p.op === '×' && <path d={d} stroke={back} strokeWidth="17" strokeLinecap="butt" />}<path d={d} /></g>)}
    </g>
  </svg>
)

export function TimesPlusMinus({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const r = ROUNDS[n]
  const last = n === ROUNDS.length - 1
  const right = POSES.find((p) => p.op === r[0])
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <Stage flex={0.95}>
        <Terms key={n} lang={lang} dots labels wide={2.5} gap={0.55} className="animate-in fade-in zoom-in-95 duration-300" style={size(rowWidth(4, 2.5, 0.55) + 1.1, 2.24, 0.95)} items={terms(r, 4).map((v, i) => ({ v: show(v), label: place(lang, i + 1) }))} />
      </Stage>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-[2%]">
        {POSES.map((p) => {
          const yes = told && p === right, no = told && p !== right
          return (
            <div key={p.en} data-card className={`flex min-h-0 items-center justify-center gap-[4%] rounded-2xl border-[5px] px-[2%] bg-white transition-all duration-300 max-sm:flex-col max-sm:gap-1 max-sm:py-2 ${yes ? 'scale-[1.03] border-[#3d7a1c] !bg-[#eaf5e1] shadow-xl' : 'border-slate-300'} ${no ? 'opacity-25' : ''}`} style={{ color: yes ? '#2c5a13' : p.c }}>
              <Pose p={p} back={yes ? '#eaf5e1' : '#ffffff'} />
              <div dir={rtl} className="text-start font-black leading-[1.08] max-sm:text-center">
                <div className={`flex items-center gap-[0.3em] whitespace-nowrap max-sm:justify-center ${big ? 'text-[clamp(1.3rem,min(2.6vw,4.7vh),3.4rem)]' : 'text-[clamp(1.1rem,2.1vw,1.9rem)]'} short:!text-lg`}><span>{pick3(lang, p.name)}</span><span aria-hidden="true" className="text-[1.45em] leading-[0.8]">{p.op}</span></div>
                <div className={`font-bold ${big ? 'text-[clamp(0.95rem,min(1.6vw,2.9vh),2.1rem)]' : 'text-[clamp(0.85rem,1.3vw,1.15rem)]'} short:!text-xs`}>{pick3(lang, p.how)}{lang !== 'en' && <span className="block opacity-75">{p.en}</span>}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto_auto] items-stretch gap-3 max-sm:grid-cols-[minmax(0,1fr)_auto] [&>button]:max-sm:col-span-2">
        <Answer open={told} onToggle={() => setTold((v) => !v)} lang={lang} big={big} small label={t(lang, 'What do you do to every position number?', 'Que fais-tu à chaque numéro de position ?', 'מה עושים לכל מספר מקום?')} why={<span dir="ltr">{put(r, 1)} = {show(term(r, 1))}, {put(r, 2)} = {show(term(r, 2))}</span>}><span dir="ltr">{withN(`nth term = ${rule(r)}`)}</span></Answer>
        <div className="flex items-center"><Btn big={big} tone="orange" icon={ChevronRight} disabled={!told || last} onClick={() => { setN(n + 1); setTold(false) }}>{say(lang, t(lang, `Round ${Math.min(n + 2, ROUNDS.length)} of ${ROUNDS.length}`, `Manche ${Math.min(n + 2, ROUNDS.length)} sur ${ROUNDS.length}`, `סיבוב ${Math.min(n + 2, ROUNDS.length)} מתוך ${ROUNDS.length}`))}</Btn></div>
        <div className="flex items-center"><Again lang={lang} onClick={() => { setN(0); setTold(false) }} disabled={n === 0 && !told} /></div>
      </div>
    </div>
  )
}
