// content/y7-math/U09_2/build.jsx
// THE PENS. The class builds squares in a row with its own pens; the screen builds them too.
//
//   BuildIt   slide 3    one press, one more square: three new pens fly in, because the fourth is
//                        already there. The number stays a slot until it is pressed or the next
//                        square comes, and the question asks for the next one first. At the end:
//                        three new pens (orange), because the purple one is in two squares
//   Double    slide 12   pattern 4 has 13 pens. Has pattern 8 got 26? Vote, then push two
//                        pattern 4s together: two pens land in one place, so one is left over.
//                        (Not 5 and 10: the class knows 31 from slides 10 and 11.) The sum
//                        comes only with the answer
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
const SHARED = ['#a04fd0', PURPLE] // the pen that is in two squares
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
        <Pieces key={n} kind="pens" n={n} box={[MOST, 1]} pen pad={0.16} tone={n === 1 ? 'plain' : 'new'} pop={n > 1} />
        {open && (
          <svg viewBox={`${-0.16 * 40} ${-0.16 * 40} ${(MOST + 0.32) * 40} ${1.32 * 40}`} className="absolute inset-0 h-full w-full animate-in fade-in duration-500" aria-hidden="true">
            <Piece p={{ k: 'stick', x1: MOST - 1, y1: 0, x2: MOST - 1, y2: 1 }} pen c={SHARED} />
          </svg>
        )}
      </Stage>
      <Stage flex={0.95}>
        <Terms lang={lang} labels wide={2.2} gap={1} style={size(rowWidth(MOST, 2.2, 1) + 1, 3.4)} items={items} arrows={Array.from({ length: MOST - 1 }, () => ({ text: '+ 3', state: open ? 'answer' : 'off' }))} />
      </Stage>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => { setN(1); setTold(1); setOpen(false) }} disabled={n === 1} />}
        prompt={end
          ? t(lang, 'How many new pens for one more square?', 'Combien de nouveaux stylos pour un carré de plus ?', 'כמה עטים חדשים לעוד ריבוע?')
          : n === 1 ? t(lang, '4 pens. How many for 2 squares?', '4 stylos. Combien pour 2 carrés ?', '4 עטים. כמה לשני ריבועים?')
            : told < n ? t(lang, 'How many pens now?', 'Combien de stylos maintenant ?', 'כמה עטים יש עכשיו?')
              : t(lang, `How many for ${n + 1} squares?`, `Combien pour ${n + 1} carrés ?`, `כמה ל-${n + 1} ריבועים?`)}>
        {end
          ? <Answer open={open} onToggle={() => { setOpen((v) => !v); setTold(MOST) }} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'The purple pen is in two squares.', 'Le stylo violet est dans deux carrés.', 'העט הסגול נמצא בשני ריבועים.')}>{t(lang, 'Only 3: add 3', 'Seulement 3 : ajoute 3', 'רק 3: הוסיפו 3')}</Answer>
          : <Btn big={big} tone="orange" icon={Plus} onClick={() => { setTold(n); setN(n + 1) }}>{say(lang, t(lang, 'One more square', 'Un carré de plus', 'עוד ריבוע'))}</Btn>}
      </Bar>
    </div>
  )
}

// ── 12. Is it double? ──────────────────────────────────────────────────────
const H = 4 // squares in each half
const S = 138 // one square, on 1500 × 330
const G = 120 // the gap between the two pattern 4s
const LEFT = 750 - H * S
const TOP = 92
const MEET = LEFT + H * S // where the two rows meet
/** Pattern 4, drawn at the scale of this slide. */
const Half = ({ x, skip = false, tone = [BLUE, '#0f3f73'] }) => (
  <g transform={`translate(${x} ${TOP}) scale(${S / 40})`}>
    {KINDS.pens.make(H).filter((p) => !(skip && p.x1 === 0 && p.x2 === 0)).map((p, i) => <Piece key={i} p={p} pen c={tone} />)}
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
  const label = `font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.3rem,min(2.9vw,5.2vh),3.6rem)]' : 'text-[clamp(1.1rem,2.3vw,2rem)]'} short:!text-lg`
  const sum = out && q.open
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center ${label}`}>
        {t(lang, 'Pattern 4 has 13 pens. ', 'Le motif 4 a 13 stylos. ', 'בדגם 4 יש 13 עטים. ')}
        <span className="text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, 'How many pens are in pattern 8?', 'Combien de stylos dans le motif 8 ?', 'כמה עטים יש בדגם 8?')}</span>
      </div>
      <Stage flex={1.5}>
        <svg viewBox="0 0 1500 330" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Two rows of four squares made with pens', 'Deux rangées de quatre carrés faits avec des stylos', 'שתי שורות של ארבעה ריבועים מעטים')}>
          {[0, 1].map((i) => (
            <g key={i} style={{ ...slide, transform: `translateX(${pushed ? 0 : i ? G / 2 : -G / 2}px)` }}>
              <Half x={LEFT + i * H * S} skip={i === 1} />
              {!sum && <text x={LEFT + (i + 0.5) * H * S} y="308" fontFamily={FONT} fontSize="58" fontWeight="900" fill="#475569" textAnchor="middle">13</text>}
            </g>
          ))}
          <g style={{ ...slide, transform: `translateX(${pushed ? 0 : G / 2}px)` }}>
            {/* the first pen of the second row: it lands on the last pen of the first, then comes out and lies above the row */}
            <g style={{ transition: 'transform .9s cubic-bezier(.3,0,.2,1)', transformOrigin: `${MEET}px ${TOP + S / 2}px`, transform: out ? `translate(0px, ${40 - TOP - S / 2}px) rotate(-90deg)` : 'none' }}>
              <g transform={`translate(${MEET} ${TOP}) scale(${S / 40})`}><Piece p={{ k: 'stick', x1: 0, y1: 0, x2: 0, y2: 1 }} pen c={out ? ['#ef8a3a', '#a8490a'] : [BLUE, '#0f3f73']} /></g>
            </g>
          </g>
          {out && <text x={MEET + S / 2 + 22} y="55" fontFamily={FONT} fontSize="46" fontWeight="900" fill={ORANGE} {...svgText(lang, 'start')} className="animate-in fade-in duration-500">{t(lang, '1 pen too many', '1 stylo de trop', 'עט אחד מיותר')}</text>}
          {sum && <text x="750" y="310" fontFamily={FONT} fontSize="62" fontWeight="900" fill={ANSWER} textAnchor="middle" direction="ltr" className="animate-in fade-in duration-500">13 + 13 − 1 = 25</text>}
        </svg>
      </Stage>
      <div className="grid min-h-[clamp(2.7rem,8.6vh,5rem)] flex-[0.62] grid-cols-2 gap-[2.4%]">
        {[26, 25].map((v, i) => (
          <Choice key={v} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex"><Stage plain><span style={size(2.6, 1.12)} className="leading-none">{v}</span></Stage></Choice>
        ))}
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={again} disabled={!pushed && !q.open} />}
        prompt={pushed ? t(lang, 'Two pens land in one place. How many now?', 'Deux stylos arrivent à la même place. Combien maintenant ?', 'שני עטים נוחתים באותו מקום. כמה יש עכשיו?') : t(lang, 'Vote first. Then push the two rows together.', 'Vote d’abord. Puis pousse les deux rangées.', 'קודם הצביעו. אחר כך הצמידו את שתי השורות.')}>
        {!pushed
          ? <Btn big={big} tone="orange" icon={ChevronsRightLeft} onClick={() => setPushed(true)}>{say(lang, t(lang, 'Push them together', 'Pousse-les ensemble', 'מצמידים'))}</Btn>
          : <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={t(lang, '13 + 13 counts the orange pen twice.', '13 + 13 compte le stylo orange deux fois.', 'ב-\u206613 + 13\u2069 סופרים את העט הכתום פעמיים.')}>{t(lang, 'B: 25, not double', 'B : 25, pas le double', 'תשובה B: 25, לא כפול')}</Answer>}
      </Bar>
    </div>
  )
}
