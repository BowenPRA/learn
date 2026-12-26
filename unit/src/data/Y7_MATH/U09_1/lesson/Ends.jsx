// SCREEN 11. Five sequences, one at a time: tap the last term, or the three dots if there is none.
// When the dots are right the row runs on; when a term is right it is marked as the last one. The
// traps: the same numbers with and without dots, dots in the middle, and a row that reaches 0.
import { useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { ENDS, endMark, next, worth } from '../../../../utils/sequenceMarks.js'
import { inline } from '../words.js'

const WHY = [
  ['Three dots at the end: 35, 42, 49, … It is infinite.', 'Trois points à la fin : 35, 42, 49, … Elle est infinie.', `שלוש נקודות בסוף: ${inline([35, 42, 49, '…'])} היא אינסופית.`],
  ['No dots. It stops at 28, so it is finite.', 'Pas de points. Elle s’arrête à 28 : elle est finie.', 'אין נקודות. היא נעצרת ב-28, אז היא סופית.'],
  ['The dots are in the middle: some numbers are not written. It stops at 30.', 'Les points sont au milieu : des nombres ne sont pas écrits. Elle s’arrête à 30.', 'הנקודות באמצע: חלק מהמספרים לא כתובים. היא נעצרת ב-30.'],
  ['After 0 come −20, −40, −60, … It is infinite.', 'Après 0 viennent −20, −40, −60, … Elle est infinie.', `אחרי 0 באים ${inline(['−20', '−40', '−60', '…'])} היא אינסופית.`],
  ['It is long, but it has a last term: 900.', 'Elle est longue, mais elle a un dernier terme : 900.', 'היא ארוכה, אבל יש לה איבר אחרון: 900.'],
]
const NAME = [null, null, ['the days of April', 'les jours d’avril', 'הימים של חודש אפריל'], null, null]
const MISS = {
  early: ['The numbers go on after the dots. Go to the very end.', 'Les nombres continuent après les points. Va jusqu’au bout.', 'המספרים ממשיכים אחרי הנקודות. לכו עד הסוף.'],
  dots: ['Look after the dots: there is one more number.', 'Regarde après les points : il y a encore un nombre.', 'הסתכלו אחרי הנקודות: יש עוד מספר אחד.'],
}
const show = (v) => String(v).replace('-', '−')
/** Why the tile tapped is not the end of the row: the dots go on, or there is a term after it. */
const why = (r, { how, i }) => {
  const v = show(r.list[i])
  const after = r.list[i + 1]
  if (how === 'goes') return [`The three dots mean: it goes on. ${v} is not the last term.`, `Les trois points veulent dire : elle continue. ${v} n’est pas le dernier terme.`, `שלוש הנקודות אומרות: היא נמשכת. ${v} הוא לא האיבר האחרון.`]
  if (how === 'early' && after !== '…') return [`${v} is not the last term: ${show(after)} comes after it.`, `${v} n’est pas le dernier terme : ${show(after)} vient après.`, `${v} הוא לא האיבר האחרון: אחריו בא ${show(after)}.`]
  return how === 'dots' ? MISS.dots : MISS.early
}

export function Ends({ lang, done, onDone }) {
  const [n, setN] = useState(done ? ENDS.length - 1 : 0)
  const [right, setRight] = useState(done)
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const r = ENDS[n]
  const last = n === ENDS.length - 1
  const tap = (i) => {
    if (right) return
    const how = endMark(r, i)
    if (how !== 'right') { misses.current += 1; setMiss({ how, i }); return }
    got.current += worth(misses.current); misses.current = 0; setMiss(null); setRight(true)
    if (last) onDone(got.current)
  }
  return (
    <Frame lang={lang} done={done || (last && right)}
      ask={t(lang, 'Tap the last term. If there is no last term, tap the three dots.', 'Touche le dernier terme. S’il n’y en a pas, touche les trois points.', 'לחצו על האיבר האחרון. אם אין איבר אחרון, לחצו על שלוש הנקודות.')}
      say={right ? { kind: 'good', text: pick3(lang, WHY[n]) } : miss ? { kind: 'miss', text: pick3(lang, why(r, miss)) }
        : { kind: 'hint', text: t(lang, `Sequence ${n + 1} of ${ENDS.length}`, `Suite ${n + 1} sur ${ENDS.length}`, `סדרה ${n + 1} מתוך ${ENDS.length}`) }}
      actions={right && !last ? <Go icon={ChevronRight} onClick={() => { setN(n + 1); setRight(false); setMiss(null) }}>{t(lang, 'Next', 'Suivante', 'הבאה')}</Go> : null}>
      {(box) => {
        const tile = Math.min(150, box.h * 0.36, (box.w - 28) / 6.1)
        const gap = tile * 0.24
        const step = tile + gap
        const flow = right && r.more
        // the row runs on: the terms after the dots, worked out from the rule
        const more = []
        if (flow) { let v = r.list[r.last - 1]; for (let i = 0; i < 16; i++) { v = next(v, r.more); more.push(v) } }
        const tiles = flow ? [...r.list.slice(0, -1), ...more, '…'] : r.list
        const wide = r.list.length * step - gap
        const run = (tiles.length - r.list.length) * step
        const font = (v) => Math.min(tile * 0.46, (tile * 0.86) / (show(v).length * 0.58))
        return (
          <div className="flex h-full flex-col items-center justify-center overflow-hidden" style={{ gap: tile * 0.3 }}>
            <style>{`@keyframes u091-run { to { transform: translateX(${-run}px) } }`}</style>
            <p className="min-h-[1.4em] text-lg font-black text-slate-500 dark:text-slate-300 sm:text-2xl" dir={lang === 'he' ? 'rtl' : undefined}>{NAME[n] ? pick3(lang, NAME[n]) : ''}</p>
            <div key={n} dir="ltr" className="relative font-black tabular-nums leading-none animate-in fade-in zoom-in-95 duration-300" style={{ width: wide, height: tile * 1.36 }}>
              <div className="absolute inset-0" style={flow ? { animation: 'u091-run 5s .5s cubic-bezier(.5,0,.3,1) forwards' } : undefined}>
                {tiles.map((v, i) => {
                  const dots = v === '…'
                  const hit = right && (flow ? i >= r.last : i === r.last)
                  const bad = miss?.i === i
                  return (
                    <button key={i} type="button" data-end={i} disabled={right} onClick={() => tap(i)} aria-label={dots ? t(lang, 'three dots', 'trois points', 'שלוש נקודות') : show(v)}
                      className={`absolute flex items-center justify-center border-b-[6px] transition-colors ${hit ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : bad ? 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]' : `border-slate-300 bg-white text-slate-900 ${right ? '' : 'hover:border-[#1cb0f6] active:translate-y-[2px]'}`}`}
                      style={{ left: i * step, top: 0, width: tile, height: tile, borderRadius: tile * 0.2, borderWidth: Math.max(3, tile * 0.03), fontSize: dots ? tile * 0.6 : font(v), paddingBottom: dots ? tile * 0.24 : 0 }}>{dots ? '…' : show(v)}</button>
                  )
                })}
              </div>
              {right && !flow && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute whitespace-nowrap text-end text-[#3d7a1c] dark:text-[#b9e59a]" style={{ right: 0, top: tile * 1.12, fontSize: Math.max(15, tile * 0.2) }}>{t(lang, 'the last term', 'le dernier terme', 'האיבר האחרון')}</span>}
            </div>
            <p className={`text-2xl font-black text-[#3d7a1c] transition-opacity duration-500 dark:text-[#b9e59a] sm:text-4xl ${right ? 'opacity-100' : 'opacity-0'}`}>{r.more ? t(lang, 'infinite', 'infinie', 'אינסופית') : t(lang, 'finite', 'finie', 'סופית')}</p>
          </div>
        )
      }}
    </Frame>
  )
}
