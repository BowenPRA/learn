// content/y7-math/U09_1/asks.jsx
// THE QUESTIONS OF 9.1. Every answer lands where the question is, in green (terms.jsx).
//
//   FindTheRule    slide 7   four sequences: the next two numbers in the row, the rule beside it
//   GoatYears      slide 8   a real sequence: 1991, 2003, 2015, 2027, and one going back
//   FillTheGaps    slide 9   find two terms next to each other, find the rule, fill the row
//   ThirdTerm      slide 10  a vote: 11 or 14? The third term is two jumps
//   LineByLine     slide 11  multiply by 3, then subtract 2: one line for each term; the terms
//                            are solid green in one column, the numbers on the way are pale
//   SameWords      slide 12  add 3 then multiply by 2, beside multiply by 2 then add 3
//   FirstThree     slide 13  a first term and a rule: write the first three terms, and show the working
//   TwoRules       slide 21  the exit question: 3, 9, … with two different rules
//
// Every sequence is worked out from its first number and its rule. None is in Exercise 9.1.
import { useState } from 'react'
import { ChevronRight, Hand, Search } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again, Page, Heading } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Answer, Choice } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Stage, Terms, Working } from './terms.jsx'
import { size, rowWidth } from './size.js'
import { t, pick3, say, ltr, ruleWords, english, apply, show } from './words.js'
import { BLUE, PURPLE } from './art.js'
import goatPic from './images/goat.jpg'
import moonPic from './images/moon.jpg'

const run = (first, ops, n) => { const l = [first]; while (l.length < n) l.push(ops.reduce((v, [op, k]) => apply(v, op, k), l[l.length - 1])); return l }
const Num = ({ children }) => <span className="flex aspect-square w-[1.75em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white text-[clamp(0.95rem,min(1.7vw,3vh),1.9rem)] font-black short:!text-sm">{children}</span>
/** What to do, over its column. `only`: 'wide' for a column a phone does not have, 'phone' for the same words over the whole row there. */
const Head = ({ children, lang, big, only, className = '' }) => <div dir={lang === 'he' ? 'rtl' : undefined} className={`self-end ${only === 'wide' ? 'max-sm:hidden' : only === 'phone' ? 'sm:hidden' : ''} text-center font-black leading-tight text-slate-700 dark:text-slate-200 ${big ? 'text-[clamp(1rem,min(2vw,3.6vh),2.4rem)]' : 'text-[clamp(0.9rem,1.7vw,1.5rem)]'} short:!text-sm ${className}`}>{children}</div>
const useOpen = () => {
  const [open, setOpen] = useState([])
  return { open, has: (k) => open.includes(k), flip: (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k])), show: (k) => setOpen((o) => (o.includes(k) ? o : [...o, k])), clear: () => setOpen([]) }
}

/** What to do to go back: the rule box says it once a term before the first one has opened. */
const goBack = (lang, n) => t(lang, `Going back: subtract ${n}`, `En arrière\u00a0: soustrais ${n}`, `אחורה: החסירו ${n}`)

// ── 7. Find the rule ───────────────────────────────────────────────────────
// The rule lands in its box and on every arrow of its row. Row 2 goes below 0. In row 3 the first
// two terms look like "add 3": the box answers it (`not`), because a rule must work at every step.
const FIND = [{ first: 6, op: '+', n: 5 }, { first: 14, op: '−', n: 4 }, { first: 3, op: '×', n: 2, not: ['Add 3? No:', 'Ajoute 3 ? Non :', 'להוסיף 3? לא:', '6 + 3 = 9'] }, { first: 160, op: '÷', n: 2 }]
export function FindTheRule({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,2.3fr)_minmax(0,1fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.8%] gap-y-[2.6%] max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:grid-rows-[auto_repeat(8,minmax(0,1fr))]">
      <span className="max-sm:hidden" /><Head only="wide" lang={lang} big={big}>{t(lang, 'Write the next two terms.', 'Écris les deux termes suivants.', 'כתבו את שני האיברים הבאים.')}</Head><Head only="wide" lang={lang} big={big}>{t(lang, 'What is the rule?', 'Quelle est la règle ?', 'מה הכלל?')}</Head>
      <Head only="phone" lang={lang} big={big} className="col-span-2 px-8">{t(lang, 'Write the next two terms. What is the rule?', 'Écris les deux termes suivants. Quelle est la règle ?', 'כתבו את שני האיברים הבאים. מה הכלל?')}</Head>
      {FIND.map(({ first, op, n, not }, i) => {
        const list = run(first, [[op, n]], 6)
        const flip = () => o.flip(`t${i}`)
        return (
          <div key={i} className="contents">
            <Num>{i + 1}</Num>
            <div className="flex h-full min-h-0 w-full"><Stage>
              <Terms lang={lang} low wide={2.1} gap={0.42} style={size(rowWidth(6, 2.1, 0.42), 2.05, 0.99)}
                arrows={list.slice(1).map(() => ({ text: `${op} ${n}`, state: o.has(`r${i}`) ? 'answer' : 'off' }))}
                items={list.map((v, k) => ({ v: show(v), slot: k > 3, open: o.has(`t${i}`), onToggle: flip, phone: k === 4 ? t(lang, `${i + 1}: next two terms`, `${i + 1} : termes suivants`, `${i + 1}: האיברים הבאים`) : '' }))} />
            </Stage></div>
            <Answer open={o.has(`r${i}`)} onToggle={() => o.flip(`r${i}`)} label="" phone={t(lang, `${i + 1}: the rule`, `${i + 1} : la règle`, `${i + 1}: הכלל`)} lang={lang} big={big} small className="h-[92%] min-h-0 !px-[0.4em] !py-0 max-sm:col-start-2 short:[&>span]:!text-xs" why={not ? <>{pick3(lang, not)} {ltr(not[3])}</> : english(lang, op, n)}>{ruleWords(lang, op, n)}</Answer>
          </div>
        )
      })}
    </div>
  )
}

// ── 8. The Year of the Goat ────────────────────────────────────────────────
export function GoatYears({ lang = 'en' }) {
  const o = useOpen()
  const rtl = lang === 'he' ? 'rtl' : undefined
  const rule = o.has('r')
  const list = run(1979, [['+', 12]], 6)
  return (
    <Page className="bg-[#12261b]">
      <img src={goatPic} alt={t(lang, 'A brown and white goat in a field', 'Une chèvre brune et blanche dans un champ', 'עז חומה ולבנה בשדה')} draggable={false} className="absolute right-0 top-0 h-[66%] w-[56%] object-cover" style={{ objectPosition: '50% 12%' }} />
      <div className="absolute right-0 top-0 h-[66%] w-[57%]" style={{ background: 'linear-gradient(90deg, #12261b 0%, rgba(18,38,27,.25) 34%, rgba(18,38,27,0) 60%), linear-gradient(0deg, #12261b 0%, rgba(18,38,27,0) 34%)' }} />
      <Heading lang={lang} eyebrow={t(lang, 'A real sequence', 'Une vraie suite', 'סדרה אמיתית')} title={t(lang, 'The Year of the Goat', 'L’année de la chèvre', 'שנת העז')} />
      <div dir={rtl} className="absolute left-[3.4%] top-[27%] w-[44%] text-balance font-black leading-[1.2] text-white text-[clamp(1.1rem,min(2.5vw,4.4vh),3.2rem)] short:!text-base max-sm:w-[92%]" style={SHADOW}>
        <div>{t(lang, 'In Vietnam every year has an animal.', 'Au Vietnam, chaque année a un animal.', 'בווייטנאם לכל שנה יש חיה.')}</div>
        <div className="mt-[0.5em] text-[#ffd966]">{t(lang, 'At Tết 2027 the goat comes back.', 'Au Tết 2027, la chèvre revient.', 'בטט 2027 העז חוזרת.')}</div>
      </div>
      <div className="absolute inset-x-[3.4%] top-[53%] bottom-[19%] flex">
        <Stage plain>
          <Terms lang={lang} wide={2.95} gap={0.5} style={size(rowWidth(6, 2.95, 0.5), 2.6)}
            arrows={list.slice(1).map((_, i) => ({ text: i === 0 ? '− 12' : '+ 12', back: i === 0, state: (i === 0 ? o.has(0) : rule) ? 'answer' : 'off', colour: '#a5e07c' }))}
            items={list.map((v, i) => ({ v, slot: i === 0 || i === 5, open: o.has(i), onToggle: () => o.flip(i), phone: i ? t(lang, 'After 2027', 'Après 2027', 'אחרי 2027') : t(lang, 'Before 1991', 'Avant 1991', 'לפני 1991') }))} />
        </Stage>
      </div>
      <div className="absolute inset-x-[3.4%] bottom-[2.6%]">
        <Bar lang={lang} big again={<Again lang={lang} dark onClick={o.clear} disabled={!o.open.length} />}
          prompt={rule
            ? t(lang, 'The next goat year? And the one before 1991?', 'La prochaine année de la chèvre ? Et celle avant 1991 ?', 'מהי שנת העז הבאה? ומה הייתה לפני 1991?')
            : t(lang, 'How do you get from one goat year to the next?', 'Comment passer d’une année de la chèvre à la suivante ?', 'איך מגיעים משנת עז אחת לבאה?')}>
          <Answer open={rule} onToggle={() => o.flip('r')} lang={lang} big small className="h-full min-h-0 !py-0" why={o.has(0) ? [english(lang, '+', 12), goBack(lang, 12)].filter(Boolean).join(' · ') : english(lang, '+', 12)}>{ruleWords(lang, '+', 12)}</Answer>
        </Bar>
      </div>
    </Page>
  )
}

// ── 9. Fill the gaps ───────────────────────────────────────────────────────
// `gaps` the missing places, `pair` the only two terms that are next to each other at first
const GAPS = [
  { first: 5, op: '+', n: 8, gaps: [1, 4], pair: 2 },
  { first: 9, op: '+', n: 7, gaps: [0, 1, 4], pair: 2 },
]
export function FillTheGaps({ lang = 'en', isDisplayMode: big = false }) {
  const [q, setQ] = useState(0)
  const [step, setStep] = useState(0) // 0 find the pair · 1 the rule · 2 fill the gaps
  const o = useOpen()
  const { first, op, n, gaps, pair } = GAPS[q]
  const list = run(first, [[op, n]], 6)
  const go = (k) => { setQ(k); setStep(0); o.clear() }
  const full = gaps.every(o.has)
  const back = gaps[0] === 0 ? pair : 0 // before the pair, the way to a missing first term is back
  const wentBack = back > 0 && (o.has(0) || o.has(1))
  const items = list.map((v, i) => ({ v: show(v), slot: gaps.includes(i), open: o.has(i), onToggle: () => { setStep(2); o.flip(i) }, phone: t(lang, `Term ${i + 1}`, `Terme ${i + 1}`, `איבר ${i + 1}`), lit: step > 0 && (i === pair || i === pair + 1) }))
  const arrows = list.slice(1).map((_, i) => (i === pair
    ? { text: `${op} ${n}`, state: step === 0 ? 'off' : step === 1 ? 'ask' : 'answer' }
    : i < back ? { text: `− ${n}`, back: true, state: step === 2 && wentBack ? 'answer' : 'off' } : { text: `${op} ${n}`, state: step === 2 ? 'answer' : 'off' }))
  const a = list[pair], b = list[pair + 1]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <Stage><Terms lang={lang} style={size(rowWidth(6), 2.6)} items={items} arrows={arrows} /></Stage>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={q === 0 && step === 0} />}
        prompt={step === 0 ? t(lang, 'Which two terms are next to each other?', 'Quels sont les deux termes qui se suivent ?', 'אילו שני איברים נמצאים זה ליד זה?')
          : step === 1 ? t(lang, `How do you get from ${a} to ${b}?`, `Comment passer de ${a} à ${b} ?`, `איך מגיעים מ-${a} ל-${b}?`)
            : back ? t(lang, 'The first terms are missing. Which way do you go?', 'Les premiers termes manquent. Dans quel sens vas-tu ?', 'האיברים הראשונים חסרים. לאיזה כיוון הולכים?')
              : t(lang, 'Now fill the gaps.', 'Maintenant, complète.', 'עכשיו השלימו את החסרים.')}>
        {step === 0 ? <Btn big={big} tone="orange" icon={Search} onClick={() => setStep(1)}>{say(lang, t(lang, 'Show the two terms', 'Voir les deux termes', 'הצגת שני האיברים'))}</Btn>
          : full && q === 0 ? <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => go(1)}>{say(lang, t(lang, 'Next sequence', 'Suite suivante', 'הסדרה הבאה'))}</Btn>
            : <Answer open={step === 2} onToggle={() => setStep(step === 2 ? 1 : 2)} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={wentBack ? [english(lang, op, n), goBack(lang, n)].filter(Boolean).join(' · ') : english(lang, op, n)}>{ruleWords(lang, op, n)}</Answer>}
      </Bar>
    </div>
  )
}

// ── 10. The third term ─────────────────────────────────────────────────────
export function ThirdTerm({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  const list = run(20, [['−', 3]], 4)
  const names = [['1st', '1er', '1'], ['2nd', '2e', '2'], ['3rd', '3e', '3']]
  const line = `font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.4rem,min(3.1vw,5.6vh),3.9rem)]' : 'text-[clamp(1.2rem,2.5vw,2.2rem)]'} short:!text-xl`
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center max-sm:px-8 ${line}`}>
        <div>{t(lang, 'First term: 20. Rule: subtract 3.', 'Premier terme : 20. Règle : soustrais 3.', 'איבר ראשון: 20. כלל: החסירו 3.')}</div>
        <div className="text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, 'What is the third term?', 'Quel est le troisième terme ?', 'מהו האיבר השלישי?')}</div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2.4%]">
        {[list[3], list[2]].map((v, i) => (
          <Choice key={i} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex flex-col !text-center">
            <Hand className={`absolute end-[4%] top-[6%] h-[clamp(1.6rem,6vh,3.6rem)] w-auto opacity-60 ${i ? '' : '-scale-x-100'}`} strokeWidth={2.2} aria-hidden="true" />
            <Stage plain flex={q.state(i) === 'right' ? 0.9 : 1}><span style={size(2.6, 1.15)} className="leading-none">{v}</span></Stage>
            {q.state(i) === 'right' && (
              <Stage plain flex={0.95}><Terms lang={lang} className="animate-in fade-in duration-500" style={size(rowWidth(3, 2.2, 1.1), 3.35)} gap={1.1} labels
                items={list.slice(0, 3).map((x, k) => ({ v: x, answer: k === 2, label: pick3(lang, names[k]) }))} arrows={[0, 1].map(() => ({ text: '− 3', state: 'given' }))} /></Stage>
            )}
          </Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} why={t(lang, '20 is the first term, so only two jumps. 11 is the fourth term.', '20 est le premier terme : deux sauts seulement. 11 est le quatrième.', '20 הוא האיבר הראשון, ולכן רק שתי קפיצות. 11 הוא האיבר הרביעי.')}>
        {t(lang, 'B: the third term is 14', 'B : le troisième terme est 14', 'תשובה B: האיבר השלישי הוא 14')}
      </Answer>
    </div>
  )
}

// ── 11. Line by line ───────────────────────────────────────────────────────
const ORDINALS = [['1st term', '1er terme', 'איבר ראשון'], ['2nd term', '2e terme', 'איבר שני'], ['3rd term', '3e terme', 'איבר שלישי'], ['4th term', '4e terme', 'איבר רביעי']]
/** A rule of two steps, each step in the colour it has in the sum. */
const TwoSteps = ({ ops, lang, plate = true }) => ( // plate: on white in dark mode too
  <>
    <span className={`whitespace-nowrap text-[#1a5fa8] ${plate ? '' : 'dark:text-[#8cc4f5]'}`}>{ruleWords(lang, ...ops[0])}</span>
    <span>{t(lang, ', then ', ', puis ', ', ואז ')}</span>
    <span className={`whitespace-nowrap text-[#5c2483] ${plate ? '' : 'dark:text-[#d3aef0]'}`}>{ruleWords(lang, ...ops[1]).replace(/^./, (c) => (lang === 'he' ? c : c.toLowerCase()))}</span>
  </>
)
export function LineByLine({ lang = 'en', isDisplayMode: big = false }) {
  const ops = [['×', 3], ['−', 2]]
  const [done, setDone] = useState(0)
  return (
    <div className="relative flex h-full w-full select-none flex-col gap-[2%] rounded-2xl dark:bg-white">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex min-h-[clamp(2.6rem,min(4vw,7.4vh),4.6rem)] shrink-0 flex-wrap items-center justify-center gap-x-[1.6em] pe-[clamp(3rem,5vw,5.4rem)] text-center font-black leading-tight text-slate-900 ${big ? 'text-[clamp(1.3rem,min(2.9vw,5.2vh),3.6rem)]' : 'text-[clamp(1.1rem,2.3vw,2rem)]'} short:!text-lg`}>
        <span>{t(lang, 'First term: 4.', 'Premier terme : 4.', 'איבר ראשון: 4.')}</span>
        <span>{t(lang, 'Rule: ', 'Règle : ', 'כלל: ')}<TwoSteps ops={ops} lang={lang} />.</span>
      </div>
      <Stage>
        <Working soft column={t(lang, 'sequence', 'suite', 'סדרה')} first={4} ops={ops} count={4} done={done} onDone={setDone} colours={[BLUE, PURPLE]} names={ORDINALS.map((o) => pick3(lang, o))} lang={lang} style={size(17.7, 7.86, 0.99)} />
      </Stage>
      <div className="absolute end-0 top-0 max-sm:bottom-0 max-sm:top-auto"><Again lang={lang} onClick={() => setDone(0)} disabled={!done} /></div>
    </div>
  )
}

// ── 12. The same words in another order ────────────────────────────────────
const TWO = [[['+', 3], ['×', 2]], [['×', 2], ['+', 3]]]
export function SameWords({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  const told = o.has('no')
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.3rem,min(2.9vw,5.2vh),3.6rem)]' : 'text-[clamp(1.1rem,2.3vw,2rem)]'} short:!text-lg`}>
        {t(lang, 'The first term is 2. Will the sequences be the same?', 'Le premier terme est 2. Les suites seront-elles les mêmes ?', 'האיבר הראשון הוא 2. האם הסדרות יהיו זהות?')}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-[3%]">
        {TWO.map((ops, i) => {
          const list = [2]
          for (let k = 0; k < 4; k++) list.push(apply(list[k], ...ops[k % 2]))
          const seen = (k) => o.has(`${i}${k}`)
          return (
            <div key={i} data-card className="flex min-h-0 flex-1 items-stretch gap-[1%] rounded-2xl border-[4px] border-slate-300 bg-white px-[1.4%] max-sm:flex-col max-sm:py-2">
              <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex w-[31%] shrink-0 items-center max-sm:w-full max-sm:justify-center font-black leading-[1.2] text-slate-900 ${big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,1.9vw,1.7rem)]'} short:!text-base`}>
                <span><TwoSteps ops={ops} lang={lang} /></span>
              </div>
              <Stage>
                <Terms lang={lang} wide={1.95} gap={0.75} style={size(rowWidth(5, 1.95, 0.75), 2.6)}
                  items={list.map((v, k) => (k === 0 ? { v } : k % 2 ? { v: seen(Math.ceil(k / 2)) ? v : '', small: true } : { v, slot: true, open: seen(k / 2), onToggle: () => o.flip(`${i}${k / 2}`), phone: t(lang, `${'AB'[i]}: term ${k / 2 + 1}`, `${'AB'[i]} : terme ${k / 2 + 1}`, `${'AB'[i]}: איבר ${k / 2 + 1}`) }))}
                  arrows={list.slice(1).map((_, k) => ({ text: ops[k % 2].join(' '), colour: k % 2 ? PURPLE : BLUE }))} />
              </Stage>
            </div>
          )
        })}
      </div>
      <Answer open={told} onToggle={() => o.flip('no')} lang={lang} big={big} why={t(lang, '“Then” tells you what to do second.', '« Puis » (then) dit ce qu’on fait en deuxième.', '"ואז" (then) אומר מה עושים בשלב השני.')}>
        {t(lang, 'No. The order changes the numbers.', 'Non. L’ordre change les nombres.', 'לא. הסדר משנה את המספרים.')}
      </Answer>
    </div>
  )
}

// ── 13. The first three terms ──────────────────────────────────────────────
// The first term was given, so it lands black; the other two are green. The working lands under the
// rule: "Show your working" in the Workbook means these lines. Its room is there from the start.
/** "9 + 6 = 15", one for each jump. */
const workings = (list, ops) => list.slice(0, -1).map((v, i) => `${show(v)} ${ops.map((s) => s.join(' ')).join(' ')} = ${show(list[i + 1])}`)
const THREE = [[9, [['+', 6]]], [50, [['−', 8]]], [5, [['×', 3]]], [3, [['×', 2], ['+', 4]]]]
export function FirstThree({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  const cell = `flex h-full items-center font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.4vw,4.3vh),3rem)]' : 'text-[clamp(1rem,2vw,1.7rem)]'} short:!text-base`
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,0.6fr)_minmax(0,1.72fr)_minmax(0,1.9fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.6%] gap-y-[1.8%] max-sm:grid-cols-[auto_minmax(0,0.6fr)_minmax(0,1.6fr)] max-sm:grid-rows-[auto_auto_repeat(8,minmax(0,1fr))]">
      <Head only="phone" lang={lang} big={big} className="col-span-3 px-8">{t(lang, 'Write the first three terms.', 'Écris les trois premiers termes.', 'כתבו את שלושת האיברים הראשונים.')}</Head>
      <span />
      <Head lang={lang} big={big}>{t(lang, 'First term', 'Premier terme', 'איבר ראשון')}</Head>
      <Head lang={lang} big={big}>{t(lang, 'Rule', 'Règle', 'כלל')}</Head>
      <Head only="wide" lang={lang} big={big}>{t(lang, 'Write the first three terms.', 'Écris les trois premiers termes.', 'כתבו את שלושת האיברים הראשונים.')}</Head>
      {THREE.map(([first, ops], i) => (
        <div key={i} className="contents">
          <Num>{i + 1}</Num>
          <div className={`${cell} justify-center`}><span className="text-[1.25em]">{first}</span></div>
          <div dir={lang === 'he' ? 'rtl' : undefined} className={cell}>
            <span>
              <span className="block">{ops.length > 1 ? <TwoSteps ops={ops} lang={lang} plate={false} /> : ruleWords(lang, ...ops[0])}</span>
              <span dir="ltr" className={`mt-[0.3em] flex flex-wrap gap-x-[1em] ${lang === 'he' ? 'justify-end' : ''} text-[0.72em] text-[#2c5a13] dark:text-[#c4e8a8] ${o.has(i) ? 'animate-in fade-in duration-300' : 'invisible'}`}>{workings(run(first, ops, 3), ops).map((w) => <span key={w} className="whitespace-nowrap">{w}</span>)}</span>
            </span>
          </div>
          <div className="flex h-full min-h-0 w-full max-sm:col-span-3"><Stage>
            <Terms lang={lang} wide={2.6} gap={0.5} style={size(rowWidth(3, 2.6, 0.5), 1.42, 0.98)}
              items={run(first, ops, 3).map((v, k) => ({ v: show(v), slot: true, given: k === 0, open: o.has(i), onToggle: () => o.flip(i), phone: k ? '' : t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`) }))} />
          </Stage></div>
        </div>
      ))}
    </div>
  )
}

// ── 21. The exit question ──────────────────────────────────────────────────
export function TwoRules({ lang = 'en' }) {
  const o = useOpen()
  const rtl = lang === 'he' ? 'rtl' : undefined
  const RULES = [['+', 6], ['×', 3]]
  return (
    <Page className="bg-black">
      <img src={moonPic} alt={t(lang, 'The full Moon', 'La pleine Lune', 'הירח המלא')} draggable={false} className="absolute -right-[9%] -top-[14%] h-[92%] w-auto max-w-none opacity-80 max-sm:h-[60%]" />
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת סיום')} title={t(lang, 'Two Rules', 'Deux règles', 'שני כללים')} />
      <div className="absolute left-[3.4%] top-[28%] flex h-[23%] w-[56%] max-sm:w-[92%]"><Stage plain className="!items-start"><Terms lang={lang} dots wide={2.2} style={size(8, 1.5, 1)} items={[{ v: 3 }, { v: 9 }]} className="[&>span:last-child]:!text-white" /></Stage></div>
      <div className="absolute inset-x-[3.4%] bottom-[4%] flex flex-col gap-[1.6vh]">
        <div dir={rtl} className="w-[62%] rounded-3xl bg-white/95 px-[2vw] py-[1.4vh] text-start font-black leading-snug text-slate-900 shadow-2xl text-[clamp(1.1rem,min(2.5vw,4.4vh),3.2rem)] short:!rounded-xl short:!py-1 short:!text-base max-sm:w-full">
          {t(lang, 'Find two different rules. Write the next term for each one.', 'Trouve deux règles différentes. Écris le terme suivant pour chacune.', 'מצאו שני כללים שונים. כתבו את האיבר הבא לכל אחד.')}
        </div>
        <div className="grid w-[86%] grid-cols-2 gap-[1.6%] max-sm:w-full">
          {RULES.map(([op, n], i) => (
            <Answer key={i} open={o.has(i)} onToggle={() => o.flip(i)} lang={lang} big label={t(lang, `Rule ${i + 1}`, `Règle ${i + 1}`, `כלל ${i + 1}`)} why={[english(lang, op, n), `3, 9, ${apply(9, op, n)}`].filter(Boolean).join(' · ')}>{ruleWords(lang, op, n)}</Answer>
          ))}
        </div>
      </div>
    </Page>
  )
}
