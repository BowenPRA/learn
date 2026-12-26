// content/y7-math/U09_2/asks.jsx
// THE QUESTIONS OF 9.2. Every answer lands where the question is, in green.
//
//   WhatIsNew     slide 5    three patterns: find the new part, say the rule and why, draw pattern 4
//   ToTable       slide 6    tiles round a fish pond: count, find the rule, fill the table, check
//   FourPatterns  slide 8    whiteboards: the first five numbers and the rule; the rule lights
//                            up what is new in the drawings
//   FarOnes       slide 13   whiteboards: a far pattern from pattern 1 and the rule
//   IsHeCorrect   slide 16   Mr Bowen says something; yes or no, and the reason as a sentence
//   DrawYourOwn   slide 21   the exit: draw patterns for 2, 5, 8; each box is one whole answer
//
// The numbers come from patterns.js. No drawing here is in Exercise 9.2.
import { useState } from 'react'
import { ChevronRight, Search } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again, Page, Heading } from '../../y7-science/U06_2/page.jsx'
import { MrBowen } from '../../y7-science/U03_coffee/dating.jsx'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { Stage, Terms } from '../U09_1/terms.jsx'
import { size, rowWidth } from '../U09_1/size.js'
import { Under } from './under.jsx'
import { KINDS, count, counts } from './patterns.js'
import { Pieces, Trio, Frame, Slot, Count } from './pattern.jsx'
import { t, say, pick3, ruleWords, english, show, patternName, thing } from './words.js'

const useOpen = () => {
  const [open, setOpen] = useState([])
  return { open, has: (k) => open.includes(k), flip: (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k])), show: (...ks) => setOpen((o) => [...new Set([...o, ...ks])]), clear: () => setOpen([]) }
}
const Num = ({ children }) => <span className="flex aspect-square w-[1.75em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white text-[clamp(0.95rem,min(1.7vw,3vh),1.9rem)] font-black short:!text-sm">{children}</span>
const Head = ({ children, lang, big, wide = false }) => <div dir={lang === 'he' ? 'rtl' : undefined} className={`self-end ${wide ? 'max-sm:hidden' : ''} text-center font-black leading-tight text-slate-500 dark:text-slate-300 ${big ? 'text-[clamp(0.95rem,min(1.6vw,2.9vh),1.9rem)]' : 'text-[clamp(0.8rem,1.4vw,1.2rem)]'} short:!text-xs`}>{children}</div>
const sign = (kind) => `${KINDS[kind].op} ${KINDS[kind].by}`
/** The rule in words; in French and Hebrew the English after it: "Ajoute 4 (Add 4)". */
const RuleBoth = ({ op, by, lang }) => <>{ruleWords(lang, op, by)}{lang === 'en' ? '' : ` (${english(lang, op, by)})`}</>

// ── 5. What is new? ────────────────────────────────────────────────────────
const NEWS = [
  { kind: 'plus', box: [7, 7], why: ['One new dot on each arm.', 'Un nouveau point sur chaque bras.', 'נקודה חדשה אחת בכל זרוע.'] },
  { kind: 'arch', box: [6.4, 5], why: ['One new square on each leg.', 'Un nouveau carré sur chaque jambe.', 'ריבוע חדש אחד בכל רגל.'] },
  { kind: 'choc', box: [6.4, 6], gone: true, why: ['One row of 4 is gone.', 'Une rangée de 4 a disparu.', 'שורה אחת של 4 נעלמה.'] },
]
export function WhatIsNew({ lang = 'en', isDisplayMode: big = false }) {
  const [s, setS] = useState(0)
  const [step, setStep] = useState(0) // 0 look · 1 the new part is lit · 2 the rule
  const [four, setFour] = useState(false)
  const { kind, box, gone, why } = NEWS[s]
  const last = s === NEWS.length - 1
  const go = (k) => { setS(k); setStep(0); setFour(false) }
  const list = counts(kind, 1, 4)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <div className="grid min-h-0 flex-[2.05] grid-cols-4 gap-[1.6%] max-sm:grid-cols-2 max-sm:grid-rows-2">
        {[1, 2, 3].map((n) => <Frame key={`${kind}${n}`} n={n} lang={lang} kind={kind} box={box} tone={step && n > 1 ? 'new' : 'plain'} />)}
        <Slot key={`${kind}4`} n={4} lang={lang} kind={kind} box={box} open={four} onToggle={() => { setFour((v) => !v); if (step < 2) setStep(2) }} />
      </div>
      <Under lang={lang}
            items={list.map((v, i) => (i < 3 ? { v: step ? v : '' } : { v, slot: true, open: four, onToggle: () => { setFour((x) => !x); if (step < 2) setStep(2) }, phone: '' }))}
            arrows={[0, 1, 2].map((i) => ({ text: sign(kind), state: step === 2 ? (i < 2 || four ? 'answer' : 'ask') : step === 1 && i < 2 ? 'ask' : 'off' }))} />
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={s === 0 && !step && !four} />}
        prompt={step === 0
          ? (gone ? t(lang, 'What is gone each time?', 'Qu’est-ce qui disparaît à chaque fois ?', 'מה נעלם בכל פעם?') : t(lang, 'What is new each time?', 'Qu’est-ce qui est nouveau à chaque fois ?', 'מה חדש בכל פעם?'))
          : step === 1 ? t(lang, 'What is the term-to-term rule?', 'Quelle est la règle terme à terme ?', 'מהו הכלל מאיבר לאיבר?')
            : four ? t(lang, 'Did you draw the same?', 'As-tu dessiné la même chose ?', 'ציירתם אותו דבר?')
              : t(lang, 'Draw pattern 4. How many now?', 'Dessine le motif 4. Combien maintenant ?', 'ציירו את דגם 4. כמה יש עכשיו?')}>
        {step === 0 ? <Btn big={big} tone="orange" icon={Search} onClick={() => setStep(1)}>{say(lang, gone ? t(lang, 'Show what is gone', 'Voir ce qui a disparu', 'הצגת מה שנעלם') : t(lang, 'Show what is new', 'Voir ce qui est nouveau', 'הצגת מה שחדש'))}</Btn>
          : four && !last ? <Btn big={big} tone="orange" icon={ChevronRight} onClick={() => go(s + 1)}>{say(lang, t(lang, 'Next pattern', 'Motif suivant', 'הדגם הבא'))}</Btn>
            : <Answer open={step === 2} onToggle={() => { setStep(step === 2 ? 1 : 2); setFour(false) }} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={pick3(lang, why)}><RuleBoth {...KINDS[kind]} lang={lang} /></Answer>}
      </Bar>
    </div>
  )
}

// ── 6. From the picture to the table ───────────────────────────────────────
const TH = 'flex items-center justify-center border-[3px] border-slate-400 bg-slate-200 px-[4%] text-center font-black leading-[1.1] text-slate-900'
export function ToTable({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  const N = [1, 2, 3, 4, 5]
  const counted = [1, 2, 3].every((n) => o.has(n))
  const rule = o.has('r')
  const full = [4, 5].every((n) => o.has(n))
  const rtl = lang === 'he' ? 'rtl' : undefined
  const text = big ? 'text-[clamp(0.95rem,min(1.75vw,3.1vh),2.2rem)]' : 'text-[clamp(0.7rem,min(1.5vw,2vh),1.35rem)]'
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.86fr)_repeat(5,minmax(0,1fr))] grid-rows-[minmax(0,2.15fr)_minmax(0,0.62fr)_minmax(0,0.9fr)] gap-x-0 max-sm:max-h-[62%] max-sm:grid-cols-[minmax(0,1.3fr)_repeat(5,minmax(0,1fr))] max-sm:grid-rows-[minmax(0,1fr)_minmax(0,0.62fr)_minmax(0,0.8fr)]">
        <div dir={rtl} className={`flex items-center justify-center px-[6%] text-center font-black leading-tight text-slate-700 dark:text-slate-200 ${text} short:!text-xs`}>{t(lang, 'Tiles around a fish pond', 'Des carreaux autour d’un bassin à poissons', 'אריחים סביב בריכת דגים')}</div>
        {N.map((n) => (
          <div key={n} className="min-h-0 px-[4%] pb-[3%]">
            {n < 4 ? <Frame n={n} lang={lang} kind="pond" box={[7, 7]} name={false} tone={rule && n > 1 ? 'new' : 'plain'} />
              : <Slot n={n} lang={lang} kind="pond" box={[7, 7]} name={false} open={o.has(`p${n}`)} onToggle={() => o.flip(`p${n}`)} phone={t(lang, `Picture ${n}`, `Dessin ${n}`, `ציור ${n}`)} />}
          </div>
        ))}
        <div dir={rtl} className={`${TH} rounded-ss-xl ${text} short:!text-[0.65rem]`}>{t(lang, 'Pattern number', 'Numéro du motif', 'מספר הדגם')}</div>
        {N.map((n) => <div key={n} className={`${TH} -ms-[3px] ${big ? 'text-[clamp(1.2rem,min(2.5vw,4.5vh),3.2rem)]' : 'text-[clamp(1.1rem,2.2vw,2rem)]'} short:!text-sm`}>{n}</div>)}
        <div dir={rtl} className={`${TH} -mt-[3px] rounded-es-xl ${text} short:!text-[0.65rem]`}>{t(lang, 'Number of tiles', 'Nombre de carreaux', 'מספר האריחים')}</div>
        {N.map((n) => <div key={n} className="-ms-[3px] -mt-[3px] min-h-0 border-[3px] border-slate-400 bg-white p-[4%]"><Count v={count('pond', n)} wide={2.1} most={0.96} slot open={o.has(n)} onToggle={() => o.flip(n)} lang={lang} phone={`${patternName(lang, n)}: ${thing(lang, 'tiles')}`} /></div>)}
      </div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={o.clear} disabled={!o.open.length} />}
        prompt={!counted ? t(lang, 'Count the tiles in patterns 1, 2 and 3.', 'Compte les carreaux des motifs 1, 2 et 3.', 'ספרו את האריחים בדגמים 1, 2 ו-3.')
          : !rule ? t(lang, 'What is the term-to-term rule?', 'Quelle est la règle terme à terme ?', 'מהו הכלל מאיבר לאיבר?')
            : !full ? t(lang, 'Fill in patterns 4 and 5. Do not draw.', 'Complète les motifs 4 et 5. Ne dessine pas.', 'השלימו את דגמים 4 ו-5. בלי לצייר.')
              : t(lang, 'Now check with the pictures.', 'Maintenant, vérifie avec les dessins.', 'עכשיו בדקו בעזרת הציורים.')}>
        <Answer open={rule} onToggle={() => { o.flip('r'); o.show(1, 2, 3) }} label={t(lang, 'The rule', 'La règle', 'הכלל')} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={t(lang, 'One more tile on each side.', 'Un carreau de plus de chaque côté.', 'עוד אריח אחד בכל צד.')}><RuleBoth op="+" by={4} lang={lang} /></Answer>
      </Bar>
    </div>
  )
}

// ── 8. Four patterns ───────────────────────────────────────────────────────
// `gap`: more space between two patterns than between two flowers of one pattern.
const FOUR = [['houses', 1.1], ['tee', 2.2], ['hexes', 1.1], ['flowers', 2]]
export function FourPatterns({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.2%]">
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight text-slate-900 max-sm:px-8 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.1vw,3.7vh),2.6rem)]' : 'text-[clamp(0.95rem,1.7vw,1.6rem)]'} short:!text-sm`}>
        {t(lang, 'Write the first five numbers and the rule.', 'Écris les cinq premiers nombres et la règle.', 'כתבו את חמשת המספרים הראשונים ואת הכלל.')}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-[1.8%] max-sm:grid-cols-1 max-sm:grid-rows-4">
        {FOUR.map(([kind, gap], i) => {
          const d = KINDS[kind]
          const flip = () => o.flip(`n${i}`)
          return (
            <div key={kind} data-card className="flex min-h-0 min-w-0 flex-col gap-[1.5%] rounded-2xl border-[4px] border-slate-300 bg-white p-[1.2%]">
              <div className="flex min-h-0 flex-[1.7] items-stretch gap-[2%]">
                <span className="self-start"><Num>{i + 1}</Num></span>
                <div className="relative min-h-0 min-w-0 flex-1"><Trio kind={kind} gap={gap} names lit={o.has(`r${i}`)} lang={lang} /></div>
              </div>
              <div className="flex min-h-0 flex-1 items-stretch gap-[2%]">
                <Stage flex={2.5}><Terms lang={lang} wide={2.1} gap={0.34} style={size(rowWidth(5, 2.1, 0.34), 1.42, 0.98)} items={counts(kind, 1, 5).map((v, k) => ({ v: show(v), slot: true, open: o.has(`n${i}`), onToggle: flip, phone: k ? '' : t(lang, `${i + 1}: the numbers`, `${i + 1} : les nombres`, `${i + 1}: המספרים`) }))} /></Stage>
                <div className="min-h-0 min-w-0 flex-1 py-[0.4%]"><Answer open={o.has(`r${i}`)} onToggle={() => o.flip(`r${i}`)} label={t(lang, 'Rule', 'Règle', 'כלל')} phone={t(lang, `${i + 1}: the rule`, `${i + 1} : la règle`, `${i + 1}: הכלל`)} lang={lang} big={big} small className="h-full min-h-0 !px-1 !py-0"><span className={`whitespace-nowrap ${lang === 'en' ? '' : 'text-[0.8em] max-sm:text-[0.68em]'}`}>{ruleWords(lang, d.op, d.by)}</span></Answer></div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── 13. Far patterns on whiteboards ────────────────────────────────────────
const FAR = [[5, '+', 4, 6], [8, '+', 3, 11], [7, '+', 6, 21], [40, '−', 2, 10]]
export function FarOnes({ lang = 'en', isDisplayMode: big = false }) {
  const o = useOpen()
  const rtl = lang === 'he' ? 'rtl' : undefined
  const cell = `flex h-full items-center justify-center text-center font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.3vw,4.1vh),2.9rem)]' : 'text-[clamp(1rem,1.9vw,1.7rem)]'} short:!text-base`
  return (
    <div className="grid h-full w-full select-none grid-cols-[auto_minmax(0,0.75fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1.75fr)_minmax(0,0.95fr)] grid-rows-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[1.6%] gap-y-[1.8%] max-sm:pt-7 max-sm:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] max-sm:grid-rows-[auto_repeat(8,minmax(0,1fr))]">
      <span />
      <Head lang={lang} big={big}>{t(lang, 'Pattern 1 has', 'Le motif 1 a', 'בדגם 1 יש')}</Head>
      <Head lang={lang} big={big}>{t(lang, 'Rule', 'Règle', 'כלל')}</Head>
      <Head lang={lang} big={big}>{t(lang, 'How many in', 'Combien dans', 'כמה יש ב-')}</Head>
      <Head wide lang={lang} big={big}>{t(lang, 'Write the sum.', 'Écris le calcul.', 'כתבו את התרגיל.')}</Head>
      <Head wide lang={lang} big={big}>{t(lang, 'Answer', 'Réponse', 'תשובה')}</Head>
      {FAR.map(([first, op, by, n], i) => {
        const v = op === '+' ? first + (n - 1) * by : first - (n - 1) * by
        const slot = (k, words, phone, place, small) => (
          <Answer open={o.has(`${k}${i}`)} onToggle={() => o.flip(`${k}${i}`)} label={<span className="hidden max-sm:inline">{small}</span>} phone={phone} lang={lang} big={big} className={`h-full min-h-0 !px-1 !py-0 ${place}`}><span dir="ltr" className="whitespace-nowrap">{words}</span></Answer>
        )
        return (
          <div key={i} className="contents">
            <Num>{i + 1}</Num>
            <div className={cell}>{first}</div>
            <div dir={rtl} className={cell}><span>{ruleWords(lang, op, by)}</span></div>
            <div dir={rtl} className={`${cell} text-[#5c2483] dark:!text-[#cfa8ea]`}><span>{t(lang, `pattern ${n}?`, `le motif ${n} ?`, `דגם ${n}?`)}</span></div>
            {slot('s', `${first} ${op} ${n - 1} × ${by}`, t(lang, `${i + 1}: the sum`, `${i + 1} : le calcul`, `${i + 1}: התרגיל`), 'max-sm:col-span-2 max-sm:col-start-2', t(lang, 'The sum', 'Le calcul', 'התרגיל'))}
            {slot('a', v, t(lang, `${i + 1}: the answer`, `${i + 1} : la réponse`, `${i + 1}: התשובה`), '', t(lang, 'Answer', 'Réponse', 'תשובה'))}
          </div>
        )
      })}
    </div>
  )
}

// ── 16. Is he correct? ─────────────────────────────────────────────────────
const CLAIMS = [
  { kind: 'flowers', list: [7, 14, 21], says: ['One of my patterns has 42 dots.', 'Un de mes motifs a 42 points.', 'באחד הדגמים שלי יש 42 נקודות.'], yes: true },
  { kind: 'arch', list: [6, 8, 10], says: ['One of my patterns has 35 squares.', 'Un de mes motifs a 35 carrés.', 'באחד הדגמים שלי יש 35 ריבועים.'], yes: false },
  { kind: 'pens', list: [4, 7, 10], says: ['Pattern 20 has 4 + 20 × 3 = 64 pens.', 'Le motif 20 a 4 + 20 × 3 = 64 stylos.', 'בדגם 20 יש \u20664 + 20 × 3 = 64\u2069 עטים.'], yes: false },
]
export function IsHeCorrect({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const o = useOpen()
  const c = CLAIMS[k]
  const rtl = lang === 'he' ? 'rtl' : undefined
  const last = k === CLAIMS.length - 1
  const go = (n) => { setK(n); o.clear() }
  const blank = (id, words, phone) => <Blank open={o.has(id)} onToggle={() => o.flip(id)} phone={phone} lang={lang}>{words}</Blank>
  const yesNo = blank('v', c.yes ? t(lang, 'Yes', 'Oui', 'כן') : t(lang, 'No', 'Non', 'לא'), t(lang, 'Yes or no?', 'Oui ou non ?', 'כן או לא?'))
  const reason = t(lang, 'The reason', 'La raison', 'הסיבה')
  const WHY = [
    <>{yesNo}{t(lang, ', because every number in this sequence is in the ', ', car tous les nombres de cette suite sont dans la table de ', ', כי כל המספרים בסדרה הזאת נמצאים בלוח הכפל של ')}{blank('a', '7', reason)}{t(lang, ' times table, and ', ', et ', ', וגם ')}<span dir="ltr" className="inline-block whitespace-nowrap">6 × 7 = {blank('b', '42', reason)}</span>.</>,
    <>{yesNo}{t(lang, ', because every number in this sequence is ', ', car tous les nombres de cette suite sont ', ', כי כל המספרים בסדרה הזאת הם ')}{blank('a', t(lang, 'even', 'pairs', 'זוגיים'), reason)}{t(lang, ', and 35 is ', ', et 35 est ', ', ו-35 הוא ')}{blank('b', t(lang, 'odd', 'impair', 'אי-זוגי'), reason)}.</>,
    <>{yesNo}{t(lang, ', because there are only ', ', car il y a seulement ', ', כי יש רק ')}{blank('a', '19', reason)}{t(lang, ' jumps: ', ' sauts : ', ' קפיצות: ')}{blank('b', <span dir="ltr" className="whitespace-nowrap">4 + 19 × 3 = 61</span>, reason)}</>,
  ]
  const full = ['v', 'a', 'b'].every(o.has)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div className="flex min-h-0 flex-[1.7] items-stretch gap-[2%]">
        <div className="relative min-h-0 w-[16%] shrink-0 rounded-2xl dark:bg-white max-sm:w-[22%]">
          <svg viewBox="-80 -40 160 316" className="absolute inset-0 h-full w-full" aria-hidden="true"><MrBowen x={0} y={0} scale={1} handRight={[72, 60]} /></svg>
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-[4%]">
          <div key={k} dir={rtl} data-card className={`relative flex min-h-0 flex-[0.8] items-center justify-center rounded-3xl border-[4px] border-[#2b2b2b] bg-white px-[2%] text-center font-black leading-tight text-slate-900 animate-in fade-in duration-300 ${big ? 'text-[clamp(1.3rem,min(3.1vw,5.6vh),4rem)]' : 'text-[clamp(1.1rem,2.5vw,2.2rem)]'} short:!text-lg`}>
            <span aria-hidden="true" className="absolute left-[-0.62em] top-1/2 h-[0.9em] w-[0.9em] -translate-y-1/2 -rotate-45 border-l-[4px] border-t-[4px] border-[#2b2b2b] bg-white" />
            <span>{pick3(lang, c.says)}</span>
          </div>
          <div data-card className="flex min-h-0 flex-1 items-stretch gap-[2%] rounded-2xl bg-white p-[1%] max-sm:flex-col">
            <div className="relative min-h-0 min-w-0 flex-[1.7]"><Trio kind={c.kind} pen={c.kind === 'pens'} gap={c.kind === 'pens' ? 1.1 : 2.2} names lang={lang} /></div>
            <div dir="ltr" className={`flex min-w-0 flex-1 items-center justify-center whitespace-nowrap font-black leading-none text-slate-900 ${big ? 'text-[clamp(1.3rem,min(3vw,5.4vh),3.8rem)]' : 'text-[clamp(1.1rem,2.4vw,2.1rem)]'} short:!text-lg`}>{c.list.join(', ')}, …</div>
          </div>
        </div>
      </div>
      <div dir={rtl} key={`w${k}`} className={`flex min-h-0 flex-[0.86] items-center justify-center text-center font-black leading-[1.75] text-slate-900 max-sm:leading-[2.1] [&_button]:leading-[1.3] dark:text-white ${big ? 'text-[clamp(1.2rem,min(2.75vw,4.9vh),3.5rem)]' : 'text-[clamp(1.05rem,2.2vw,1.95rem)]'} short:!text-base`}><span className="text-balance">{WHY[k]}</span></div>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={() => go(0)} disabled={k === 0 && !o.open.length} />}
        prompt={t(lang, 'Is he correct? Explain your answer.', 'A-t-il raison ? Explique ta réponse.', 'האם הוא צודק? הסבירו.')}>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!full || last} onClick={() => go(k + 1)}>{say(lang, t(lang, 'He says something else', 'Il dit autre chose', 'הוא אומר עוד משהו'))}</Btn>
      </Bar>
    </div>
  )
}

// ── 21. The exit: draw your own ────────────────────────────────────────────
const OWN = [{ kind: 'brick', box: [3, 3] }, { kind: 'fan', box: [4.9, 5.3] }, { kind: 'eyes', box: [4.4, 4.8] }]
export function DrawYourOwn({ lang = 'en' }) {
  const o = useOpen()
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <Page className="bg-[#16233f]">
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת סיום')} title={t(lang, 'Draw Your Own', 'Dessine le tien', 'ציירו דגם משלכם')}>
        <div dir={rtl} className="mt-[1.6vh] w-fit rounded-3xl bg-white/95 px-[1.8vw] py-[1.2vh] text-start font-black leading-[1.2] text-slate-900 shadow-2xl text-[clamp(1.05rem,min(2.5vw,4.2vh),3.2rem)] short:!mt-1 short:!rounded-xl short:!py-1 short:!text-sm">
          <div>{t(lang, 'Pattern 1 has 2 dots. The rule is add 3.', 'Le motif 1 a 2 points. La règle est ajoute 3 (add 3).', 'בדגם 1 יש 2 נקודות. הכלל הוא הוסיפו 3 (add 3).')}</div>
          <div>{t(lang, 'Draw patterns 1, 2 and 3.', 'Dessine les motifs 1, 2 et 3.', 'ציירו את דגמים 1, 2 ו-3.')}</div>
        </div>
      </Heading>
      <div className="absolute inset-x-[3.4%] bottom-[5%] top-[44%] grid grid-cols-3 gap-[2%] max-sm:grid-cols-1 short:!top-[45%]">
        {OWN.map(({ kind, box }, i) => (
          <Slot key={kind} n={i + 1} lang={lang} name={i ? t(lang, 'another answer', 'une autre réponse', 'עוד תשובה') : t(lang, 'one answer', 'une réponse', 'תשובה אחת')} nameLook="!text-white" open={o.has(i)} onToggle={() => o.flip(i)} phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)}>
            <span className="absolute inset-0 flex items-stretch gap-[2%] p-[3%] animate-in fade-in zoom-in-95 duration-300">
              {[1, 2, 3].map((n) => (
                <span key={n} className="flex min-w-0 flex-1 flex-col items-center">
                  <span className="relative block min-h-0 w-full flex-1"><Pieces kind={kind} n={n} box={box} tone={n > 1 ? 'new' : 'plain'} pad={0.15} /></span>
                  <span className="font-black leading-none text-[#2c5a13] text-[clamp(1.1rem,min(2.4vw,4.3vh),3rem)] short:!text-base">{count(kind, n)}</span>
                </span>
              ))}
            </span>
          </Slot>
        ))}
      </div>
    </Page>
  )
}
