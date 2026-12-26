// content/y7-math/U09_1/race.jsx
// 6 OR 8? — "2, 4, …": what comes next? Two rules start with the same two numbers: add 2 and
// multiply by 2. Side by side, one term a press, on one scale: the same, the same, a little
// different, then very different. Two terms are not enough; you need the rule.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { t, say, svgText, ruleWords } from './words.js'
import { FONT, INK, RULE, BLUE, PURPLE } from './art.js'

const N = 7
const A = Array.from({ length: N }, (_, i) => 2 + 2 * i)
const B = Array.from({ length: N }, (_, i) => 2 ** (i + 1))
const FLOOR = 428
const UNIT = 340 / B[N - 1]
const cx = (i) => 128 + i * 207

export function SixOrEight({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(1) // the last term shown, from 0
  const [open, setOpen] = useState(false)
  const done = k === N - 1
  const bar = (x, v, c) => (
    <g>
      <rect x={x} y={FLOOR - v * UNIT} width="76" height={v * UNIT} rx={Math.min(6, v * UNIT / 3)} fill={c} className="animate-in fade-in duration-500" />
      <text x={x + 38} y={FLOOR - v * UNIT - 14} fontFamily={FONT} fontSize="46" fontWeight="900" fill={c} textAnchor="middle" className="animate-in fade-in duration-500">{v}</text>
    </g>
  )
  const names = [[BLUE, ruleWords(lang, '+', 2)], [PURPLE, ruleWords(lang, '×', 2)]]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <div className="relative min-h-0 flex-1 rounded-2xl dark:bg-white">
        <svg viewBox="0 0 1500 500" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Two sequences that start 2, 4: add 2, and multiply by 2', 'Deux suites qui commencent par 2, 4 : ajoute 2, et multiplie par 2', 'שתי סדרות שמתחילות ב-2, 4: הוסיפו 2, וכפלו ב-2')}>
          {names.map(([c, w], i) => (
            <g key={i} transform={`translate(24 ${34 + i * 62})`}>
              <rect width="44" height="44" rx="9" fill={c} />
              <text x="62" y="36" fontFamily={FONT} fontSize="42" fontWeight="900" fill={c} {...svgText(lang, 'start')}>{k > 1 ? w : '?'}</text>
            </g>
          ))}
          <line x1="20" y1={FLOOR} x2="1480" y2={FLOOR} stroke={INK} strokeWidth="5" strokeLinecap="round" />
          {A.map((a, i) => (
            <g key={i}>
              {i <= k ? <>{bar(cx(i) - 82, a, BLUE)}{bar(cx(i) + 6, B[i], PURPLE)}</>
                : i === k + 1 && <text x={cx(i)} y={FLOOR - 22} fontFamily={FONT} fontSize="70" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
              <text x={cx(i)} y={FLOOR + 48} fontFamily={FONT} fontSize="31" fontWeight="800" fill={i <= k ? INK : '#9aa7b3'} {...svgText(lang, 'middle')}>{t(lang, ['1st', '2nd', '3rd'][i] ?? `${i + 1}th`, i ? `${i + 1}e` : '1er', `${i + 1}`)}</text>
            </g>
          ))}
        </svg>
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => { setK(1); setOpen(false) }} disabled={k === 1} />}
        prompt={k === 1 ? t(lang, '2, 4, … What comes next: 6 or 8?', '2, 4, … Et ensuite : 6 ou 8 ?', '\u20662, 4, …\u2069 מה בא אחר כך: 6 או 8?')
          : done ? t(lang, '2, 4, … So which is right, 6 or 8?', '2, 4, … Alors, 6 ou 8 ?', '\u20662, 4, …\u2069 אז מה נכון, 6 או 8?')
            : t(lang, 'Say both numbers first.', 'Dis d’abord les deux nombres.', 'קודם אמרו את שני המספרים.')}>
        {done
          ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'Two terms are not enough. You need the rule.', 'Deux termes ne suffisent pas. Il faut la règle.', 'שני איברים לא מספיקים. צריך את הכלל.')}>{t(lang, 'Both!', 'Les deux !', 'שניהם!')}</Answer>
          : <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => setK(k + 1)}>{say(lang, t(lang, 'Next term', 'Terme suivant', 'האיבר הבא'))}</Btn>}
      </Bar>
    </div>
  )
}
