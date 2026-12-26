// content/y7-math/U09_1/jumps.jsx
// JUMPS — Mr Bowen jumps along a number line. Three jumps, then two questions, each with its own
// press: what is his rule (it lands on every jump in signs, and over the jumps in words, and stays
// there while he jumps on), and where does he land next?
// Three rules: add 7 (the jumps are the same size), subtract 8 (he goes back), multiply by 2
// (each jump is bigger than the one before). Every place and every jump is worked out from the
// first number and the rule.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, MoveUpRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { ANSWER } from '../../../src/lib/answers.js'
import { Stage } from './terms.jsx'
import { t, say, ruleWords, english, apply } from './words.js'
import { FONT, INK, ORANGE, ease } from './art.js'

const RULES = [
  { first: 4, op: '+', n: 7 },
  { first: 45, op: '−', n: 8 },
  { first: 3, op: '×', n: 2 },
].map((r) => { const list = [r.first]; for (let i = 0; i < 4; i++) list.push(apply(list[i], r.op, r.n)); return { ...r, list } })

const FLOOR = 338
const px = (v) => 62 + v * 27.5
const S = 0.82
const MS = 900
const high = (a, b) => Math.min(92, 44 + Math.abs(px(b) - px(a)) * 0.17)
const arc = (a, b, q) => [px(a) + (px(b) - px(a)) * q, FLOOR - 4 * high(a, b) * q * (1 - q)]

export function Jumps({ lang = 'en', isDisplayMode: big = false }) {
  const [s, setS] = useState(0)
  const [at, setAt] = useState(0) // where he stands: 0 to 3, and 4 is the answer
  const [p, setP] = useState(null)
  const [rule, setRule] = useState(false)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const r = RULES[s]
  const last = s === RULES.length - 1
  const start = (k) => { cancelAnimationFrame(raf.current); setS(k); setAt(0); setP(null); setRule(false) }

  const jump = () => {
    if (p != null || at >= 4) return
    let t0 = null
    const step = (now) => {
      t0 ??= now
      const q = Math.min(1, (now - t0) / MS)
      if (q < 1) { setP(ease(q)); raf.current = requestAnimationFrame(step) } else { setP(null); setAt(at + 1) }
    }
    setP(0)
    raf.current = requestAnimationFrame(step)
  }

  const words = ruleWords(lang, r.op, r.n)
  const sign = `${r.op}\u00a0${r.n}`
  const [bx, by] = p == null ? [px(r.list[at]), FLOOR] : arc(r.list[at], r.list[at + 1], p)
  const up = p != null && p > 0.05 && p < 0.95
  const done = Math.min(at, 3) + (at === 4 ? 1 : 0)
  const NOTE = [
    t(lang, 'Add: every jump is the same size.', 'Ajouter : tous les sauts sont égaux.', 'חיבור: כל הקפיצות באותו גודל.'),
    t(lang, 'Subtract: he goes back.', 'Soustraire : il recule.', 'חיסור: הוא חוזר אחורה.'),
    t(lang, 'Multiply: each jump is bigger.', 'Multiplier : chaque saut est plus grand.', 'כפל: כל קפיצה גדולה יותר.'),
  ][s]
  const prompt = at === 4 ? NOTE
    : at === 3 && rule ? t(lang, 'Say the next number. Then he jumps.', 'Dis le prochain nombre. Puis il saute.', 'אמרו את המספר הבא. אחר כך הוא קופץ.')
      : at === 3 ? t(lang, 'What is his rule?', 'Quelle est sa règle ?', 'מה הכלל שלו?')
        : t(lang, 'Watch the numbers.', 'Regarde les nombres.', 'הסתכלו על המספרים.')

  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <Stage>
        <svg viewBox="0 0 1500 462" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Mr Bowen on a number line from 0 to 50', 'M. Bowen sur une droite graduée de 0 à 50', 'מר בואן על ישר מספרים מ-0 עד 50')}>
          {/* the number line */}
          <line x1="30" y1={FLOOR} x2="1470" y2={FLOOR} stroke={INK} strokeWidth="6" strokeLinecap="round" />
          {Array.from({ length: 51 }, (_, v) => <line key={v} x1={px(v)} y1={FLOOR} x2={px(v)} y2={FLOOR + (v % 10 ? 11 : 22)} stroke={v % 10 ? '#9aa7b3' : INK} strokeWidth={v % 10 ? 3 : 5} />)}
          {[0, 10, 20, 30, 40, 50].map((v) => <text key={v} x={px(v)} y={FLOOR + 113} fontFamily={FONT} fontSize="27" fontWeight="700" fill="#5b6770" textAnchor="middle">{v}</text>)}

          {/* the jumps he has made */}
          {Array.from({ length: done }, (_, i) => {
            const a = r.list[i], b = r.list[i + 1]
            const h = high(a, b), mid = (px(a) + px(b)) / 2
            const c = rule ? ANSWER : ORANGE
            const dir = Math.sign(b - a)
            return (
              <g key={i}>
                <path d={`M ${px(a)} ${FLOOR - 4} Q ${mid} ${FLOOR - 2 * h} ${px(b)} ${FLOOR - 4}`} fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
                <path d={`M ${px(b) - dir * 25} ${FLOOR - 21} L ${px(b)} ${FLOOR - 5} L ${px(b) + dir * 1} ${FLOOR - 34}`} fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <text key={rule ? 'r' : 'q'} x={mid} y={FLOOR - h - 13} fontFamily={FONT} fontSize={rule ? 40 : 36} fontWeight="900" fill={rule ? ANSWER : '#64748b'} textAnchor="middle" className={rule ? 'animate-in fade-in duration-500' : undefined}>{rule ? sign : '?'}</text>
              </g>
            )
          })}

          {/* the numbers he landed on; the last one is the answer */}
          {r.list.slice(0, at + 1).map((v, i) => (
            <g key={`${s}-${i}`} transform={`translate(${px(v)} ${FLOOR + 52})`}><g className="animate-in fade-in duration-300">
              {i === 4
                ? <><rect x="-46" y="-30" width="92" height="62" rx="13" fill={ANSWER} /><text y="18" fontFamily={FONT} fontSize="50" fontWeight="900" fill="#fff" textAnchor="middle">{v}</text></>
                : <text y="17" fontFamily={FONT} fontSize="46" fontWeight="900" fill={INK} textAnchor="middle">{v}</text>}
            </g></g>
          ))}

          <MrBowen x={bx} y={by - 268 * S} scale={S} handLeft={up ? [-66, 52] : undefined} handRight={up ? [66, 52] : undefined} />
        </svg>
        {/* the rule in words, on the side he jumps away from */}
        {rule && (
          <div className={`absolute top-[2%] z-10 w-[35%] max-sm:left-0 max-sm:right-auto max-sm:w-[80%] ${r.op === '−' ? 'right-[1%]' : 'left-[1%]'}`}>
            <Answer open onToggle={() => { setRule(false); setAt(3) }} lang={lang} big={big} small className="!py-[0.15em]" why={english(lang, r.op, r.n)}>{t(lang, 'Rule:', 'Règle :', 'הכלל:')} {words.replace(/^./, (c) => c.toLowerCase())}</Answer>
          </div>
        )}
      </Stage>
      <Bar lang={lang} big={big} prompt={prompt} again={<Again lang={lang} onClick={() => start(0)} disabled={s === 0 && at === 0 && p == null} />}>
        {at === 3 && !rule
          ? <Answer open={false} onToggle={() => setRule(true)} lang={lang} big={big} small className="h-full min-h-0 !py-0">{words}</Answer>
          : at === 4
            ? <Btn big={big} tone="orange" icon={ChevronRight} disabled={last} onClick={() => start(s + 1)}>{say(lang, t(lang, 'Next rule', 'Règle suivante', 'הכלל הבא'))}</Btn>
            : <Btn big={big} tone="orange" icon={MoveUpRight} disabled={p != null} onClick={jump}>{say(lang, t(lang, 'Jump', 'Saute', 'קפיצה'))}</Btn>}
      </Bar>
    </div>
  )
}
