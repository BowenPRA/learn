// SCREEN 6. A number back in place of n: 21n, n + 11, 40 − n, one term each. The number waits over
// the n; a right answer drops it in and shows the sum. 213 for the 3rd term of 21n is the trap: then
// the hidden × opens between 21 and 3.
import { useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { PUTS, num, put, putMiss, rule, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Box, Onward } from '../pieces.jsx'
import { VIOLET, iso, theTerm, withN } from '../words.js'

export function Put({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? PUTS.length - 1 : 0)
  const [told, setTold] = useState(!!done)
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const { r, k } = PUTS[at]
  const last = at === PUTS.length - 1
  const slot = useTyped({
    want: told ? null : term(r, k),
    onRight: () => { const got = marks.right(); setMiss(null); setTold(true); if (last) onDone(got) },
    onMiss: (v) => { marks.miss(); setMiss({ v, kind: putMiss(PUTS[at], v) }) },
  })
  const p = iso(put(r, k))
  const all = iso(rule(r))
  const WHY = miss && {
    glued: t(lang, `${all} means ${iso(`${r[1]} × n`)}. Put ${k} in place of n: ${p}.`, `${all} veut dire ${iso(`${r[1]} × n`)}. Mets ${k} à la place de n : ${p}.`, `הפירוש של ${all} הוא ${iso(`${r[1]} × n`)}. שימו ${k} במקום n: ${p}.`),
    added: r[0] === '×' ? t(lang, `That is ${iso(`${r[1]} + ${k}`)}. ${all} means ${iso(`${r[1]} × n`)}.`, `Ça, c’est ${iso(`${r[1]} + ${k}`)}. ${all} veut dire ${iso(`${r[1]} × n`)}.`, `זה ${iso(`${r[1]} + ${k}`)}. הפירוש של ${all} הוא ${iso(`${r[1]} × n`)}.`)
      : t(lang, `There is a minus here: ${p}.`, `Ici, il y a un moins : ${p}.`, `יש כאן מינוס: ${p}.`),
    timesed: t(lang, `There is a plus here: ${p}.`, `Ici, il y a un plus : ${p}.`, `יש כאן פלוס: ${p}.`),
    back: t(lang, `40 comes first: ${p}.`, `40 vient en premier : ${p}.`, `40 בא ראשון: ${p}.`),
    other: t(lang, `Not ${miss.v}. Work out ${p}.`, `Pas ${miss.v}. Calcule ${p}.`, `לא ${miss.v}. חשבו ${p}.`),
  }[miss.kind]
  return (
    <Frame lang={lang} done={done || (told && last)}
      ask={t(lang, `What is the ${theTerm('en', k)}?`, `Quel est le ${theTerm('fr', k)} ?`, `מהו ${theTerm('he', k)}?`)}
      sub={withN(t(lang, `Put ${k} in place of n.`, `Mets ${k} à la place de n.`, `שימו ${k} במקום n.`))}
      say={told ? { kind: 'good', text: withN(last ? t(lang, 'The number goes in the place of n. Then you work it out.', 'Le nombre prend la place de n. Puis tu calcules.', 'המספר נכנס במקום n. ואז מחשבים.') : t(lang, `Yes. The ${theTerm('en', k)} is ${num(term(r, k))}. Press Next one.`, `Oui. Le ${theTerm('fr', k)} est ${num(term(r, k))}. Appuie sur Le suivant.`, `כן. ${theTerm('he', k)} הוא ${num(term(r, k))}. לחצו על הבא.`)) }
        : miss ? { kind: 'miss', text: withN(WHY) }
          : { kind: 'hint', text: t(lang, `Write the ${theTerm('en', k)}. Then press Check.`, `Écris le ${theTerm('fr', k)}. Puis appuie sur Vérifier.`, `כתבו את ${theTerm('he', k)}. אחר כך לחצו על בדיקה.`) }}
      actions={done ? null : told ? (last ? null : <Go icon={Onward} onClick={() => { setAt(at + 1); setTold(false) }}>{t(lang, 'Next one', 'Le suivant', 'הבא')}</Go>) : <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 0.95
        const size = Math.min(box.w / (upright ? 8.8 : 13), box.h * 0.155, 84)
        const opened = told || miss?.kind === 'glued'
        const left = <span className="text-slate-500 dark:text-slate-300">{withN(lang === 'en' ? theTerm('en', k) : t(lang, '', theTerm('fr', k), `\u2067${theTerm('he', k)}\u2069`))} =</span>
        return (
          <div dir="ltr" className="flex h-full flex-col items-center justify-center font-black leading-none tabular-nums" style={{ fontSize: size, gap: size * 0.62 }}>
            <div className="flex items-end gap-[0.28em]" key={`r${at}`}>
              <span className="text-slate-500 dark:text-slate-300">{withN('nth term')} =</span>
              <Rule r={r} k={k} size={size} />
            </div>
            <div className={`flex items-center gap-x-[0.28em] gap-y-[0.5em] ${opened && upright ? 'flex-col' : ''}`}>
              <span className="flex items-center gap-[0.28em]">{left}{opened ? <Sum key={`${at}${told}`} r={r} k={k} /> : null}</span>
              <span className="flex items-center gap-[0.28em]">{opened ? <span>=</span> : null}<Box key={told ? 'told' : 'ask'} state={told ? 'right' : 'ask'} typing={slot} lang={lang} size={size} style={{ height: size * 1.4, width: size * 2 }}>{num(term(r, k))}</Box></span>
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

/** The rule, with the number waiting over its n. */
function Rule({ r, k, size }) {
  return (
    <span className="flex items-end">
      {rule(r).split(/(n)/).map((p, i) => (p === 'n' ? (
        <span key={i} className="relative inline-flex justify-center px-[0.08em]">
          <span className="absolute bottom-[112%] flex flex-col items-center">
            <span className="flex items-center justify-center rounded-[0.35em] border-[3px] px-[0.35em] py-[0.16em]" style={{ borderColor: VIOLET, background: '#f3e8fb', color: '#5b2a82', fontSize: size * 0.56 }}>{k}</span>
            <svg viewBox="0 0 20 24" style={{ height: size * 0.28 }} aria-hidden="true"><path d="M10 1V20M3 13L10 21L17 13" fill="none" stroke={VIOLET} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          {withN('n')}
        </span>
      ) : <span key={i} className="whitespace-pre">{p}</span>))}
    </span>
  )
}
/** The sum, with the number that took the place of n in violet; in 21 × 3 the × opens up. */
function Sum({ r, k }) {
  const violet = <span className="text-[#7a3ea8] animate-in fade-in slide-in-from-top-6 duration-500 dark:text-[#cfa8ea]">{k}</span>
  if (r[0] === '×') return <span className="flex items-baseline">{r[1]}<span className="inline-flex justify-center overflow-hidden" style={{ animation: 'u093-open .8s .4s ease-in-out both' }}>×</span>{violet}<style>{'@keyframes u093-open { from { width: 0; opacity: 0 } to { width: 1.3em; opacity: 1 } }'}</style></span>
  return <span className="flex items-baseline whitespace-pre">{r[0] === 'from' ? <>{`${r[1]} − `}{violet}</> : <>{violet}{` ${r[0]} ${r[1]}`}</>}</span>
}
