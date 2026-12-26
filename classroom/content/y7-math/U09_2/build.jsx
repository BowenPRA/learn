// content/y7-math/U09_2/build.jsx
// THE PENS. The class builds squares in a row with its own pens; the screen builds them too.
//
//   BuildIt   slide 3    one press, one more square: three new pens fly in, because the fourth is
//                        already there. The number stays a slot until it is pressed or the next
//                        square comes. At the end: what is added each time, and which pens two
//                        squares share
//   Double    slide 12   pattern 5 has 16 pens. Has pattern 10 got 32? Vote, then push two
//                        pattern 5s together: two pens land in one place, so one is left over
import { useEffect, useState } from 'react'
import { ChevronsRightLeft, Plus } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { Answer, Choice } from '../../../src/components/Answers.jsx'
import { useChoice, ANSWER } from '../../../src/lib/answers.js'
import { Stage, Terms } from '../U09_1/terms.jsx'
import { size, rowWidth } from '../U09_1/size.js'
import { FONT, BLUE, PURPLE, ORANGE } from '../U09_1/art.js'
import { Pieces, Piece } from './pattern.jsx'
import { KINDS, count } from './patterns.js'
import { t, say, svgText, patternName } from './words.js'

const MOST = 5
export function BuildIt({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(1)
  const [told, setTold] = useState(1)
  const [open, setOpen] = useState(false)
  const end = n === MOST
  const items = Array.from({ length: MOST }, (_, i) => {
    const k = i + 1
    if (k === 1) return { v: count('pens', 1), label: patternName(lang, 1) }
    if (k > n) return { v: '', label: patternName(lang, k) }
    return { v: count('pens', k), slot: true, open: told >= k || open, onToggle: () => setTold(told >= k ? k - 1 : k), phone: patternName(lang, k), label: patternName(lang, k) }
  })
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <Stage flex={1.12}>
        <Pieces key={n} kind="pens" n={n} box={[MOST, 1]} pen pad={0.16} tone={n === 1 || open ? 'plain' : 'new'} pop={!open && n > 1} />
        {open && (
          <svg viewBox={`${-0.16 * 40} ${-0.16 * 40} ${(MOST + 0.32) * 40} ${1.32 * 40}`} className="absolute inset-0 h-full w-full animate-in fade-in duration-500" aria-hidden="true">
            {[1, 2, 3, 4].map((x) => <rect key={x} x={x * 40 - 5.6} y="-3.6" width="11.2" height="47.2" rx="5.6" fill="none" stroke={PURPLE} strokeWidth="2" />)}
          </svg>
        )}
      </Stage>
      <Stage flex={0.95}>
        <Terms lang={lang} labels wide={2.2} gap={1} style={size(rowWidth(MOST, 2.2, 1) + 1, 3.4)} items={items} arrows={Array.from({ length: MOST - 1 }, () => ({ text: '+ 3', state: open ? 'answer' : 'off' }))} />
      </Stage>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => { setN(1); setTold(1); setOpen(false) }} disabled={n === 1} />}
        prompt={end
          ? t(lang, 'How many new pens for one more square?', 'Combien de nouveaux stylos pour un carré de plus ?', 'כמה עטים חדשים לעוד ריבוע?')
          : t(lang, 'Build it with your pens too. How many pens?', 'Construis-le avec tes stylos aussi. Combien de stylos ?', 'בנו גם אתם עם העטים שלכם. כמה עטים?')}>
        {end
          ? <Answer open={open} onToggle={() => { setOpen((v) => !v); setTold(MOST) }} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'Purple ring: one pen, two squares.', 'Cercle violet : un stylo, deux carrés.', 'טבעת סגולה: עט אחד, שני ריבועים.')}>{t(lang, 'Only 3: add 3', 'Seulement 3 : ajoute 3', 'רק 3: הוסיפו 3')}</Answer>
          : <Btn big={big} tone="orange" icon={Plus} onClick={() => { setTold(n); setN(n + 1) }}>{say(lang, t(lang, 'One more square', 'Un carré de plus', 'עוד ריבוע'))}</Btn>}
      </Bar>
    </div>
  )
}

// ── 12. Is it double? ──────────────────────────────────────────────────────
const S = 118 // one square, on 1500 × 330
const G = 104 // the gap between the two pattern 5s
const LEFT = 750 - (10 * S) / 2
const TOP = 92
/** Pattern 5, drawn at the scale of this slide. */
const Five = ({ x, skip = false, tone = [BLUE, '#0f3f73'] }) => (
  <g transform={`translate(${x} ${TOP}) scale(${S / 40})`}>
    {KINDS.pens.make(5).filter((p) => !(skip && p.x1 === 0 && p.x2 === 0)).map((p, i) => <Piece key={i} p={p} pen c={tone} />)}
  </g>
)
export function Double({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  const [pushed, setPushed] = useState(false)
  const [out, setOut] = useState(false)
  useEffect(() => {
    if (!pushed) return undefined
    const id = setTimeout(() => setOut(true), 1050)
    return () => clearTimeout(id)
  }, [pushed])
  const back = () => { setPushed(false); setOut(false) }
  const slide = { transition: 'transform 1s cubic-bezier(.5,0,.3,1)' }
  const again = () => { if (q.open) q.toggle(); back() }
  const label = `font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.3rem,min(2.9vw,5.2vh),3.6rem)]' : 'text-[clamp(1.1rem,2.3vw,2rem)]'} short:!text-lg`
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center ${label}`}>
        {t(lang, 'Pattern 5 has 16 pens. ', 'Le motif 5 a 16 stylos. ', 'בדגם 5 יש 16 עטים. ')}
        <span className="text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, 'How many pens are in pattern 10?', 'Combien de stylos dans le motif 10 ?', 'כמה עטים יש בדגם 10?')}</span>
      </div>
      <Stage flex={1.5}>
        <svg viewBox="0 0 1500 330" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Two rows of five squares made with pens', 'Deux rangées de cinq carrés faits avec des stylos', 'שתי שורות של חמישה ריבועים מעטים')}>
          <g style={{ ...slide, transform: `translateX(${pushed ? 0 : -G / 2}px)` }}><Five x={LEFT} /></g>
          <g style={{ ...slide, transform: `translateX(${pushed ? 0 : G / 2}px)` }}>
            <Five x={LEFT + 5 * S} skip />
            {/* the first pen of the second row: it lands on the last pen of the first, then comes out */}
            <g style={{ transition: 'transform .9s cubic-bezier(.3,0,.2,1)', transform: out ? 'translate(0px, -86px) rotate(0deg)' : 'none' }}>
              <g transform={`translate(${LEFT + 5 * S} ${TOP}) scale(${S / 40})`}><Piece p={{ k: 'stick', x1: 0, y1: 0, x2: 0, y2: 1 }} pen c={out ? ['#ef8a3a', '#a8490a'] : [BLUE, '#0f3f73']} /></g>
            </g>
          </g>
          {!pushed && [0, 1].map((i) => <text key={i} x={LEFT + 2.5 * S + i * 5 * S + (i ? G / 2 : -G / 2)} y="294" fontFamily={FONT} fontSize="54" fontWeight="900" fill="#475569" textAnchor="middle">16</text>)}
          {out && <text x={LEFT + 5 * S + 40} y="62" fontFamily={FONT} fontSize="44" fontWeight="900" fill={ORANGE} {...svgText(lang, 'start')} className="animate-in fade-in duration-500">{t(lang, '1 pen too many', '1 stylo de trop', 'עט אחד מיותר')}</text>}
          {out && <text x="750" y="300" fontFamily={FONT} fontSize="60" fontWeight="900" fill={ANSWER} textAnchor="middle" direction="ltr" className="animate-in fade-in duration-500">16 + 16 − 1 = 31</text>}
        </svg>
      </Stage>
      <div className="grid min-h-[clamp(2.7rem,8.6vh,5rem)] flex-[0.62] grid-cols-2 gap-[2.4%]">
        {[32, 31].map((v, i) => (
          <Choice key={v} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex"><Stage plain><span style={size(2.6, 1.12)} className="leading-none">{v}</span></Stage></Choice>
        ))}
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={again} disabled={!pushed && !q.open} />}
        prompt={pushed ? t(lang, 'Two pens land in one place.', 'Deux stylos arrivent à la même place.', 'שני עטים נוחתים באותו מקום.') : t(lang, 'Vote first. Then push the two rows together.', 'Vote d’abord. Puis pousse les deux rangées.', 'קודם הצביעו. אחר כך הצמידו את שתי השורות.')}>
        {!pushed
          ? <Btn big={big} tone="orange" icon={ChevronsRightLeft} onClick={() => setPushed(true)}>{say(lang, t(lang, 'Push them together', 'Pousse-les ensemble', 'מצמידים'))}</Btn>
          : <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={t(lang, 'Double counts one pen twice.', 'Le double compte un stylo deux fois.', 'כשמכפילים, סופרים עט אחד פעמיים.')}>{t(lang, 'B: 31, not double', 'B : 31, pas le double', 'תשובה B: 31, לא כפול')}</Answer>}
      </Bar>
    </div>
  )
}
