// content/y7-math/U09_3/asks.jsx
// THE QUESTIONS OF 9.3. Every answer lands where the question is, in green; n is orange.
//
//   MeetN         slide 5    6 × 1, 6 × 2, 6 × 3, … 6 × n: the column under n, and 6n
//   WriteIt       slide 7    English sentences to rules; the trap is "subtract … from 10"
//   SevenN        slide 8    a vote: is term 3 of 7n equal to 73 or 21?
//   PutItIn       slide 9    the position number takes the place of n in the rule
//   MakeIt        slide 10   whiteboards: the first four terms and the 50th
//   WhatHappened  slide 13   find the rule: what is done to every position number?
//   PlusOrTimes   slide 14   a vote: 22, 44, 66, 88. n + 22 or 22n?
//   FindRule      slide 15   whiteboards: the rule and the 20th term
//   IsHeCorrect   slide 17   Mr Bowen says something; yes or no, and the reason
//
// Every number is worked out from its rule (rules.js). None of these is in Exercise 9.3.
import { useState } from 'react'
import { ArrowDown, ChevronRight, Hand } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Answer, Blank, Choice } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Stage, Terms } from '../U09_1/terms.jsx'
import { size, rowWidth } from '../U09_1/size.js'
import { Table, Line, In } from './grid.jsx'
import { term, terms, rule, put, does } from './rules.js'
import { t, say, pick3, show, withN, position, termWord } from './words.js'

const N = 'text-[#c25e12]' // the letter n, on white
const NX = 'text-[#c25e12] dark:text-[#ffb071]' // and on the slide itself
const useOpen = () => {
  const [open, setOpen] = useState([])
  return { open, has: (k) => open.includes(k), flip: (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k])), show: (...ks) => setOpen((o) => [...new Set([...o, ...ks])]), clear: () => setOpen([]) }
}
const Num = ({ children }) => <span className="flex aspect-square w-[1.75em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white text-[clamp(0.95rem,min(1.7vw,3vh),1.9rem)] font-black short:!text-sm">{children}</span>
const Head = ({ children, lang, big, wide = false }) => <div dir={lang === 'he' ? 'rtl' : undefined} className={`self-end ${wide ? 'max-sm:hidden' : ''} text-center font-black leading-tight text-slate-500 dark:text-slate-300 ${big ? 'text-[clamp(0.95rem,min(1.6vw,2.9vh),1.9rem)]' : 'text-[clamp(0.8rem,1.4vw,1.2rem)]'} short:!text-xs`}>{children}</div>
const Ask = ({ children, lang, big }) => <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.4rem,min(3.1vw,5.6vh),3.9rem)]' : 'text-[clamp(1.2rem,2.5vw,2.2rem)]'} short:!text-xl`}>{children}</div>
const Eq = ({ children, className = '' }) => <span dir="ltr" className={`whitespace-nowrap ${className}`}>{children}</span>
const NTH = <>{withN('nth term')} =</>

// ── 5. Meet n ──────────────────────────────────────────────────────────────
const MEET = [['×', 6], ['+', 9]]
export function MeetN({ lang = 'en', isDisplayMode: big = false }) {
  const [q, setQ] = useState(0)
  const o = useOpen()
  const r = MEET[q]
  const go = (k) => { setQ(k); o.clear() }
  const cols = [1, 2, 3, 4]
  const dots = { v: '…', colour: '#64748b' }
  const both = o.has('do') && o.has('n')
  const slot = (id, v, phone) => ({ slot: true, open: o.has(id), onToggle: () => o.flip(id), v: withN(v), phone })
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div key={q} className="min-h-0 flex-1 animate-in fade-in duration-300 max-sm:mt-8 max-sm:max-h-[56%]">
        <Table lang={lang} big={big} head={[position(lang), <Eq key="d">{does(r)}</Eq>, termWord(lang)]} wide={1.25} tall={[0.8, 1, 1]} fs={[31, 42]} rows={[
          [...cols.map((k) => ({ v: k })), dots, { v: withN('n'), lit: true }],
          [...cols.map((k) => ({ v: put(r, k) })), dots, slot('do', put(r, 'n'), t(lang, 'Under n: the sum', 'Sous n : le calcul', 'מתחת ל-n: התרגיל'))],
          [...cols.map((k) => ({ v: term(r, k) })), dots, slot('n', rule(r), t(lang, 'Under n: the term', 'Sous n : le terme', 'מתחת ל-n: האיבר'))],
        ]} />
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={!q && !o.open.length} />}
        prompt={both ? <Eq>{NTH} {withN(rule(r))}</Eq>
          : o.has('do') ? (q ? t(lang, 'Can you write it shorter?', 'Peux-tu l’écrire plus court ?', 'אפשר לכתוב את זה קצר יותר?') : withN(t(lang, 'We do not write the ×. So 6 × n is…', 'On n’écrit pas le ×. Donc 6 × n, c’est…', 'לא כותבים את ה-×. אז \u20666 × n\u2069 זה…')))
            : withN(t(lang, 'n is any position number. What goes under n?', 'n est n’importe quel numéro. Que met-on sous n ?', 'n הוא כל מספר מקום. מה כותבים מתחת ל-n?'))}>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!both || q > 0} onClick={() => go(1)}>{say(lang, t(lang, 'Now add 9', 'Maintenant, ajoute 9', 'עכשיו הוסיפו 9'))}</Btn>
      </Bar>
    </div>
  )
}

// ── 7. Write it with n ─────────────────────────────────────────────────────
const SAID = [
  { r: ['×', 11], en: 'Multiply the position number by 11.', words: ['', 'Multiplie le numéro de position par 11.', 'כפלו את מספר המקום ב-11.'] },
  { r: ['+', 5], en: 'Add 5 to the position number.', words: ['', 'Ajoute 5 au numéro de position.', 'הוסיפו 5 למספר המקום.'] },
  { r: ['−', 3], en: 'Subtract 3 from the position number.', words: ['', 'Soustrais 3 du numéro de position.', 'החסירו 3 ממספר המקום.'] },
  { r: ['from', 10], en: 'Subtract the position number from 10.', words: ['', 'Soustrais le numéro de position de 10.', 'החסירו את מספר המקום מ-10.'], trap: true },
]
export function WriteIt({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,1.9fr)_minmax(0,1fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.8%] gap-y-[2.2%]">
      <span /><Head lang={lang} big={big}>{t(lang, 'In words', 'En mots', 'במילים')}</Head><Head lang={lang} big={big}><Eq>{withN('nth term')} = ?</Eq></Head>
      {SAID.map(({ r, en, words }, i) => (
        <div key={en} className="contents">
          <Num>{i + 1}</Num>
          <div className={`font-black leading-[1.15] text-slate-900 dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.7vw,4.8vh),3.5rem)]' : 'text-[clamp(1rem,2.1vw,1.9rem)]'} short:!text-base`}>
            <div>{en}</div>
            {lang !== 'en' && <div dir={lang === 'he' ? 'rtl' : undefined} className="mt-[0.15em] text-start text-[0.72em] text-slate-500 dark:text-slate-300">{t(lang, ...words)}</div>}
          </div>
          <Answer open={o.has(i)} onToggle={() => o.flip(i)} label="" phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)} lang={lang} big={big} className="h-full min-h-0 !py-0"><Eq>{withN(rule(r))}</Eq></Answer>
        </div>
      ))}
    </div>
  )
}

// ── 8. 73 or 21? ───────────────────────────────────────────────────────────
const VoteHand = ({ i }) => <Hand className={`absolute end-[4%] top-[6%] h-[clamp(1.6rem,6vh,3.6rem)] w-auto opacity-60 ${i ? '' : '-scale-x-100'}`} strokeWidth={2.2} aria-hidden="true" />
export function SevenN({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.2%]">
      <Ask lang={lang} big={big}>
        <div><Eq>{NTH} 7<span className={NX}>{withN('n')}</span></Eq></div>
        <div className="text-[#5c2483] dark:text-[#cfa8ea]">{t(lang, 'What is the third term?', 'Quel est le troisième terme ?', 'מהו האיבר השלישי?')}</div>
      </Ask>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2.4%]">
        {[73, 21].map((v, i) => (
          <Choice key={v} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex flex-col !text-center">
            <VoteHand i={i} />
            <Stage plain><span style={size(2.6, 1.15)} className="leading-none">{v}</span></Stage>
            {q.state(i) === 'right' && <Stage plain flex={0.55}><Eq className="animate-in fade-in leading-none duration-500"><span style={size(6.2, 1.25)}>7 × <span className={N}>3</span> = 21</span></Eq></Stage>}
          </Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} why={withN(t(lang, '7n means 7 × n. Put 3 in place of n: 7 × 3.', '7n veut dire 7 × n. Mets 3 à la place de n : 7 × 3.', '\u20667n\u2069 זה \u20667 × n\u2069. שמים 3 במקום n: \u20667 × 3\u2069.'))}>
        {t(lang, 'B: the third term is 21', 'B : le troisième terme est 21', 'תשובה B: האיבר השלישי הוא 21')}
      </Answer>
    </div>
  )
}

// ── 9. Put it in ───────────────────────────────────────────────────────────
const PUTS = [['+', 12], ['×', 15], ['from', 20]]
const AT = [1, 2, 3, 4, 10, 100]
export function PutItIn({ lang = 'en', isDisplayMode: big = false }) {
  const [q, setQ] = useState(0)
  const [i, setI] = useState(-1) // which position is in the rule
  const o = useOpen()
  const r = PUTS[q]
  const [op, a] = r
  const k = AT[i]
  const last = i === AT.length - 1
  const go = (v) => { setQ(v); setI(-1); o.clear() }
  const next = () => { if (i >= 0) o.show(AT[i]); setI(i + 1) }
  const flip = (p) => { setI(AT.indexOf(p)); o.flip(p) }
  const tile = <In key={k ?? 'n'} w={k === 100 ? 2.1 : 1.5} v={<span className="animate-in slide-in-from-bottom-4 zoom-in-50 duration-300">{k ?? withN('n', N)}</span>} lit />
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <Line flex={1.05} style={size(15.2, 1.75, 0.98)}>
        <span className="text-slate-500">{NTH}</span>
        {op === '×' ? <><span className={k ? '' : '-me-[0.18em]'}>{a}</span>{k && <span className="animate-in zoom-in-50 fade-in text-[#c25e12] duration-300">×</span>}{tile}</>
          : op === 'from' ? <><span>{a} −</span>{tile}</> : <>{tile}<span>{op} {a}</span></>}
        {k && <><span>=</span><In w={2.7} slot v={show(term(r, k))} open={o.has(k)} onToggle={() => flip(k)} lang={lang} phone={t(lang, `Term ${k}`, `Terme ${k}`, `איבר ${k}`)} /></>}
      </Line>
      <div className="min-h-0 flex-1 max-sm:max-h-[36%]">
        <Table lang={lang} big={big} head={[position(lang), termWord(lang)]} wide={1.35} tall={[0.72, 1]} fs={[34, 50]} rows={[
          AT.map((p) => ({ v: p, lit: p === k })),
          AT.map((p) => (o.has(p) || p === k ? { slot: true, v: show(term(r, p)), open: o.has(p), onToggle: () => flip(p), phone: ' ' } : { v: '' })),
        ]} />
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={!q && i < 0} />}
        prompt={i < 0 ? withN(t(lang, 'Put a position number in place of n.', 'Mets un numéro de position à la place de n.', 'שמים מספר מקום במקום ה-n.'))
          : k > 4 ? t(lang, `Term ${k}. You can go straight to it.`, `Terme ${k}. Tu peux y aller directement.`, `איבר ${k}. אפשר להגיע אליו ישר.`)
            : t(lang, `What is term ${k}?`, `Quel est le terme ${k} ?`, `מהו איבר ${k}?`)}>
        {last && o.has(k)
          ? <Btn big={big} tone="orange" icon={ChevronRight} disabled={q === PUTS.length - 1} onClick={() => go(q + 1)}>{say(lang, t(lang, 'Next rule', 'Règle suivante', 'הכלל הבא'))}</Btn>
          : <Btn big={big} tone="orange" icon={ArrowDown} disabled={last} onClick={next}><span dir="ltr" className="text-[1.35em] normal-case tracking-normal">{withN(`n = ${AT[Math.min(i + 1, AT.length - 1)]}`)}</span></Btn>}
      </Bar>
    </div>
  )
}

// ── 10. Make the sequence ──────────────────────────────────────────────────
const MAKE = [['+', 20], ['×', 25], ['−', 6], ['from', 30]]
export function MakeIt({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,0.85fr)_minmax(0,2.5fr)_minmax(0,0.9fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.8%] gap-y-[1.8%] max-sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] max-sm:grid-rows-[auto_repeat(8,minmax(0,1fr))]">
      <span />
      <Head lang={lang} big={big}><Eq>{NTH}</Eq></Head>
      <Head wide lang={lang} big={big}>{t(lang, 'Write the first four terms.', 'Écris les quatre premiers termes.', 'כתבו את ארבעת האיברים הראשונים.')}</Head>
      <Head lang={lang} big={big}>{t(lang, '50th term', '50e terme', 'איבר 50')}</Head>
      {MAKE.map((r, i) => (
        <div key={i} className="contents">
          <Num>{i + 1}</Num>
          <div className={`flex h-full items-center justify-center font-black text-slate-900 dark:text-white ${big ? 'text-[clamp(1.4rem,min(3.3vw,5.8vh),4.2rem)]' : 'text-[clamp(1.2rem,2.6vw,2.3rem)]'} short:!text-xl`}><Eq>{withN(rule(r), NX)}</Eq></div>
          <div className="flex h-full min-h-0 w-full max-sm:order-last max-sm:hidden"><Stage>
            <Terms lang={lang} wide={2.3} gap={0.45} style={size(rowWidth(4, 2.3, 0.45), 1.42, 0.98)} items={terms(r, 4).map((v, k) => ({ v: show(v), slot: true, open: o.has(i), onToggle: () => o.flip(i), phone: k ? '' : t(lang, `${i + 1}: four terms`, `${i + 1} : quatre termes`, `${i + 1}: ארבעה איברים`) }))} />
          </Stage></div>
          <Answer open={o.has(`f${i}`)} onToggle={() => o.flip(`f${i}`)} label="" phone={t(lang, `${i + 1}: 50th term`, `${i + 1} : 50e terme`, `${i + 1}: איבר 50`)} lang={lang} big={big} className="h-full min-h-0 !px-1 !py-0"><Eq>{show(term(r, 50))}</Eq></Answer>
          <div className="hidden h-full min-h-0 w-full max-sm:col-span-3 max-sm:flex"><Stage>
            <Terms lang={lang} wide={2.3} gap={0.45} style={size(rowWidth(4, 2.3, 0.45), 1.42, 0.98)} items={terms(r, 4).map((v) => ({ v: show(v), slot: true, open: o.has(i), onToggle: () => o.flip(i), phone: ' ' }))} />
          </Stage></div>
        </div>
      ))}
    </div>
  )
}

// ── 13. What happened to the position number? ──────────────────────────────
const FIND = [['×', 20], ['+', 40], ['−', 2]]
export function WhatHappened({ lang = 'en', isDisplayMode: big = false }) {
  const [q, setQ] = useState(0)
  const o = useOpen()
  const r = FIND[q]
  const last = q === FIND.length - 1
  const go = (k) => { setQ(k); o.clear() }
  const P = [1, 2, 3, 4, 5]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div key={q} className="min-h-0 flex-[1.9] animate-in fade-in duration-300 max-sm:mt-8 max-sm:max-h-[44%]">
        <Table lang={lang} big={big} head={[position(lang), t(lang, 'What do you do?', 'Que fais-tu ?', 'מה עושים?'), termWord(lang)]} wide={1.35} tall={[0.8, 1, 0.8]} fs={[31, 50]} rows={[
          P.map((k) => ({ v: k })),
          P.map((k) => ({ slot: true, v: does(r), open: o.has('do'), onToggle: () => o.flip('do'), phone: k > 1 ? ' ' : t(lang, 'What do you do?', 'Que fais-tu ?', 'מה עושים?') })),
          P.map((k) => ({ v: show(term(r, k)) })),
        ]} />
      </div>
      <Line flex={0.8} style={size(11, 1.6, 0.96)}><span className="text-slate-500">{NTH}</span><In w={4.4} slot v={withN(rule(r))} open={o.has('n')} onToggle={() => { o.flip('n'); o.show('do') }} lang={lang} phone="nth term" /></Line>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={!q && !o.open.length} />}
        prompt={!o.has('do') ? t(lang, 'What do you do to every position number?', 'Que fais-tu à chaque numéro de position ?', 'מה עושים לכל מספר מקום?')
          : !o.has('n') ? withN(t(lang, 'Now write the rule with n.', 'Maintenant, écris la règle avec n.', 'עכשיו כתבו את הכלל עם n.'))
            : t(lang, 'It works for every position.', 'Ça marche pour chaque position.', 'זה עובד בכל מקום.')}>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!o.has('n') || last} onClick={() => go(q + 1)}>{say(lang, t(lang, 'Next sequence', 'Suite suivante', 'הסדרה הבאה'))}</Btn>
      </Bar>
    </div>
  )
}

// ── 14. Plus or times? ─────────────────────────────────────────────────────
export function PlusOrTimes({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  const two = [['+', 22], ['×', 22]]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.2%]">
      <Ask lang={lang} big={big}>
        <div><Eq>22, 44, 66, 88, …</Eq> <span className="whitespace-nowrap text-slate-500 dark:text-slate-300">{t(lang, 'The rule is add 22.', 'La règle est ajoute 22.', 'הכלל הוא הוסיפו 22.')}</span></div>
        <div className="text-[#5c2483] dark:text-[#cfa8ea]">{withN(t(lang, 'What is the nth term?', 'Quel est le n-ième terme (nth term) ?', 'מהו האיבר ה-\u2066n\u2069 (\u2066nth term\u2069)?'))}</div>
      </Ask>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2.4%]">
        {two.map((r, i) => (
          <Choice key={i} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex flex-col !text-center">
            <VoteHand i={i} />
            <Stage plain><Eq className="leading-none"><span style={size(4.6, 1.3)}>{withN(rule(r), N)}</span></Eq></Stage>
            {q.state(i) === 'right' && <Stage plain flex={0.62}><Terms lang={lang} className="animate-in fade-in duration-500" style={size(rowWidth(4, 2.1, 0.4), 1.6, 0.92)} wide={2.1} gap={0.4} items={terms(r, 4).map((v) => ({ v }))} /></Stage>}
          </Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} why={withN(t(lang, 'Check with 1, 2, 3: n + 22 makes 23, 24, 25.', 'Vérifie avec 1, 2, 3 : n + 22 donne 23, 24, 25.', 'בדקו עם 1, 2, 3: \u2066n + 22\u2069 נותן \u206623, 24, 25\u2069.'))}>
        {t(lang, 'B: ', 'B : ', 'תשובה B: ')}<Eq>{withN('22n')}</Eq>
      </Answer>
    </div>
  )
}

// ── 15. Find the rule ──────────────────────────────────────────────────────
const RULES = [['×', 14], ['+', 15], ['−', 1], ['from', 50]]
export function FindRule({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,2fr)_minmax(0,1.05fr)_minmax(0,0.85fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.8%] gap-y-[1.8%] max-sm:grid-cols-[auto_minmax(0,1.2fr)_minmax(0,1fr)] max-sm:grid-rows-[auto_repeat(8,minmax(0,1fr))]">
      <span /><Head wide lang={lang} big={big}>{t(lang, 'Sequence', 'Suite', 'סדרה')}</Head>
      <Head lang={lang} big={big}><Eq>{withN('nth term')} = ?</Eq></Head><Head lang={lang} big={big}>{t(lang, '20th term', '20e terme', 'איבר 20')}</Head>
      {RULES.map((r, i) => (
        <div key={i} className="contents">
          <Num>{i + 1}</Num>
          <div className="flex h-full min-h-0 w-full max-sm:col-span-2"><Stage><Terms lang={lang} dots wide={2} gap={0.35} style={size(rowWidth(4, 2, 0.35) + 1.1, 1.42, 0.96)} items={terms(r, 4).map((v) => ({ v: show(v) }))} /></Stage></div>
          <Answer open={o.has(i)} onToggle={() => o.flip(i)} label="" phone={t(lang, `${i + 1}: the rule`, `${i + 1} : la règle`, `${i + 1}: הכלל`)} lang={lang} big={big} className="h-full min-h-0 !px-1 !py-0 max-sm:col-start-2"><Eq>{withN(rule(r))}</Eq></Answer>
          <Answer open={o.has(`t${i}`)} onToggle={() => o.flip(`t${i}`)} label="" phone={t(lang, `${i + 1}: 20th term`, `${i + 1} : 20e terme`, `${i + 1}: איבר 20`)} lang={lang} big={big} className="h-full min-h-0 !px-1 !py-0"><Eq>{term(r, 20)}</Eq></Answer>
        </div>
      ))}
    </div>
  )
}

// ── 17. Is he correct? ─────────────────────────────────────────────────────
const CLAIMS = [
  { r: ['×', 7], yes: true, says: ['Term 10 is 70, so term 20 is 140.', 'Le terme 10 est 70, donc le terme 20 est 140.', 'איבר 10 הוא 70, אז איבר 20 הוא 140.'] },
  { r: ['+', 20], yes: false, says: ['Term 5 is 25, so term 10 is 50.', 'Le terme 5 est 25, donc le terme 10 est 50.', 'איבר 5 הוא 25, אז איבר 10 הוא 50.'] },
  { r: ['−', 6], yes: false, says: ['The first term is −5, so the nth term is n − 5.', 'Le premier terme est −5, donc le n-ième terme est n − 5.', 'האיבר הראשון הוא \u2066−5\u2069, אז האיבר ה-n הוא \u2066n − 5\u2069.'] },
]
export function IsHeCorrect({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const o = useOpen()
  const c = CLAIMS[k]
  const rtl = lang === 'he' ? 'rtl' : undefined
  const last = k === CLAIMS.length - 1
  const go = (n) => { setK(n); o.clear() }
  const reason = t(lang, 'The reason', 'La raison', 'הסיבה')
  const blank = (id, words, phone = reason) => <Blank open={o.has(id)} onToggle={() => o.flip(id)} phone={phone} lang={lang}>{words}</Blank>
  const sum = (s) => <span dir="ltr" className="inline-block whitespace-nowrap">{s}</span>
  const yesNo = blank('v', c.yes ? t(lang, 'Yes', 'Oui', 'כן') : t(lang, 'No', 'Non', 'לא'), t(lang, 'Yes or no?', 'Oui ou non ?', 'כן או לא?'))
  const theRule = t(lang, ', because the rule is ', ', car la règle est ', ', כי הכלל הוא ')
  const and = t(lang, ', and ', ', et ', ', וגם ')
  const WHY = [
    <>{yesNo}{theRule}{sum(blank('a', withN('7n')))}{and}{sum(<>7 × 20 = {blank('b', '140')}</>)}.</>,
    <>{yesNo}{theRule}{sum(blank('a', withN('n + 20')))}{and}{sum(<>10 + 20 = {blank('b', '30')}</>)}.</>,
    <>{yesNo}{t(lang, ', because ', ', car ', ', כי ')}{sum(<>1 − 5 = {blank('a', '−4')}</>)}{t(lang, '. The rule is ', '. La règle est ', '. הכלל הוא ')}{sum(blank('b', withN('n − 6')))}.</>,
  ]
  const full = ['v', 'a', 'b'].every(o.has)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div className="flex min-h-0 flex-[1.55] items-stretch gap-[2%]">
        <div className="relative min-h-0 w-[16%] shrink-0 rounded-2xl dark:bg-white max-sm:w-[22%]">
          <svg viewBox="-80 -40 160 316" className="absolute inset-0 h-full w-full" aria-hidden="true"><MrBowen x={0} y={0} scale={1} handRight={[72, 60]} /></svg>
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-[4%]">
          <div key={k} dir={rtl} data-card className={`relative flex min-h-0 flex-[0.8] items-center justify-center rounded-3xl border-[4px] border-[#2b2b2b] bg-white px-[2%] text-center font-black leading-tight text-slate-900 animate-in fade-in duration-300 ${big ? 'text-[clamp(1.3rem,min(3.1vw,5.6vh),4rem)]' : 'text-[clamp(1.1rem,2.5vw,2.2rem)]'} short:!text-lg`}>
            <span aria-hidden="true" className="absolute left-[-0.62em] top-1/2 h-[0.9em] w-[0.9em] -translate-y-1/2 -rotate-45 border-l-[4px] border-t-[4px] border-[#2b2b2b] bg-white" />
            <span className="text-balance">{withN(pick3(lang, c.says))}</span>
          </div>
          <Stage flex={1.05}><Terms key={k} lang={lang} dots labels wide={2.3} gap={0.6} className="animate-in fade-in duration-300" style={size(rowWidth(4, 2.3, 0.6) + 1.1, 2.3, 0.96)} items={terms(c.r, 4).map((v, i) => ({ v: show(v), label: `${i + 1}` }))} /></Stage>
        </div>
      </div>
      <div dir={rtl} key={`w${k}`} className={`flex min-h-0 flex-[0.72] items-center justify-center text-center font-black leading-[1.5] text-slate-900 max-sm:leading-[1.9] dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.9vw,5.2vh),3.7rem)]' : 'text-[clamp(1.05rem,2.3vw,2rem)]'} short:!text-base`}><span className="text-balance">{WHY[k]}</span></div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={k === 0 && !o.open.length} />}
        prompt={t(lang, 'Is he correct? Explain your answer.', 'A-t-il raison ? Explique ta réponse.', 'האם הוא צודק? הסבירו.')}>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!full || last} onClick={() => go(k + 1)}>{say(lang, t(lang, 'He says something else', 'Il dit autre chose', 'הוא אומר עוד משהו'))}</Btn>
      </Bar>
    </div>
  )
}
