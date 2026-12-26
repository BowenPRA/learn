// SCREEN 7. From the rule to the first four terms, tapped in order on a number line from −4 to 4:
// n − 4, then 4 − n. Bruno steps on each one: up the first time, down the second. Below zero is
// tapped, never typed (a phone's number pad may have no minus).
import { useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { BRUNO } from '../../../../../../classroom/src/lib/dogs.js'
import { MAKES, STONES, num, put, stoneMark, term, terms } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Dog, Onward } from '../pieces.jsx'
import { iso, nth, theTerm, withN } from '../words.js'

export function Make({ lang, done, onDone }) {
  const [round, setRound] = useState(done ? 1 : 0)
  const [at, setAt] = useState(done ? 4 : 0) // how many terms are there
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const r = MAKES[round]
  const full = at === 4
  const told = full && round === 1
  const k = at + 1
  const tap = (v) => {
    if (full) return
    const kind = stoneMark(r, at, v)
    if (kind !== 'right') { marks.miss(); setMiss({ kind, v }); return }
    setMiss(null); setAt(k)
    if (k === 4) { const got = marks.right(2); if (round === 1) onDone(got) }
  }
  const p = iso(put(r, k))
  const WHY = miss && {
    zero: t(lang, `n starts at 1, not at 0. Work out ${p}.`, `n commence à 1, pas à 0. Calcule ${p}.`, `n מתחיל ב-1, לא ב-0. חשבו ${p}.`),
    turned: t(lang, `That is ${iso(put(MAKES[1 - round], k))}. Here ${r[0] === 'from' ? '4' : 'n'} comes first: ${p}.`, `Ça, c’est ${iso(put(MAKES[1 - round], k))}. Ici, ${r[0] === 'from' ? '4' : 'n'} vient en premier : ${p}.`, `זה ${iso(put(MAKES[1 - round], k))}. כאן ${r[0] === 'from' ? '4' : 'n'} בא ראשון: ${p}.`),
    position: t(lang, `${k} is the position number. Now work out ${p}.`, `${k}, c’est le numéro de position. Calcule ${p}.`, `${k} הוא מספר המקום. עכשיו חשבו ${p}.`),
    other: t(lang, `Not ${num(miss.v)}. Work out ${p}.`, `Pas ${num(miss.v)}. Calcule ${p}.`, `לא ${iso(num(miss.v))}. חשבו ${p}.`),
  }[miss.kind]
  const list = iso(terms(r, at).map(num).join(', ') + (full ? ', …' : ''))
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? withN(t(lang, `${iso('n − 4')} goes up. ${iso('4 − n')} goes down.`, `${iso('n − 4')} monte. ${iso('4 − n')} descend.`, `${iso('n − 4')} עולה. ${iso('4 − n')} יורדת.`))
        : withN(t(lang, `${nth(r)}. Tap the first four terms, in order.`, `${nth(r)}. Touche les quatre premiers termes, dans l’ordre.`, `${nth(r)}. לחצו על ארבעת האיברים הראשונים, לפי הסדר.`))}
      say={told ? { kind: 'good', text: withN(t(lang, `${nth(r)} makes ${list}`, `${nth(r)} donne ${list}`, `${nth(r)} נותן ${list}`)) }
        : full ? { kind: 'good', text: t(lang, `The sequence is ${list} Press Now ${iso('4 − n')}.`, `La suite est ${list} Appuie sur Et ${iso('4 − n')}.`, `הסדרה היא ${list} לחצו על עכשיו ${iso('4 − n')}.`) }
          : miss ? { kind: 'miss', text: withN(WHY) }
            : { kind: 'hint', text: withN(at === 0 ? t(lang, 'Start with n = 1. Tap the 1st term.', 'Commence avec n = 1. Touche le 1er terme.', `התחילו עם ${iso('n = 1')}. לחצו על האיבר ה-1.`) : t(lang, `Yes. Now n = ${k}. Tap the ${theTerm('en', k)}.`, `Oui. Maintenant n = ${k}. Touche le ${theTerm('fr', k)}.`, `כן. עכשיו ${iso(`n = ${k}`)}. לחצו על ${theTerm('he', k)}.`)) }}
      actions={full && round === 0 && !done ? <Go icon={Onward} onClick={() => { setRound(1); setAt(0) }}>{withN(t(lang, `Now ${iso('4 − n')}`, `Et ${iso('4 − n')}`, `עכשיו ${iso('4 − n')}`), 'same')}</Go> : null}>
      {(box) => <NumberLine box={box} r={r} at={at} miss={miss?.v} onTap={full ? null : tap} />}
    </Frame>
  )
}

/** Nine stones in a row; on a phone, a ladder with 4 at the top. */
function NumberLine({ box, r, at, miss, onTap }) {
  const upright = box.w < box.h * 0.95
  const n = STONES.length
  const step = upright ? Math.min((box.h - 14) / n, 74) : Math.min((box.w - 28) / n, 132)
  const w = upright ? Math.min(150, box.w * 0.36) : step * 0.9
  const h = upright ? step * 0.88 : Math.min(step * 0.8, box.h * 0.26, 96)
  const dogW = upright ? Math.min(step * 1.7, 120, box.w * 0.3) : Math.min(step * 1.05, box.h * 0.42, 130)
  const dogH = (dogW * 112) / 96
  const len = step * n
  const mid = box.w * 0.47
  const place = (v) => (upright ? { left: mid - w / 2, top: (box.h - len) / 2 + (4 - v) * step + (step - h) / 2 } : { left: (box.w - len) / 2 + (v + 4) * step + (step - w) / 2, top: Math.max(dogH + 6, box.h * 0.46 - h / 2) })
  const here = at ? term(r, at) : null
  const spot = here == null ? null : place(here)
  return (
    <div dir="ltr" className="relative h-full w-full select-none">
      <span className="absolute rounded-full bg-[#c9b98f] dark:bg-[#5b4f36]" style={upright ? { left: mid - 5, width: 10, top: (box.h - len) / 2 + step / 2, height: len - step } : { left: (box.w - len) / 2 + step / 2, width: len - step, top: place(0).top + h / 2 - 5, height: 10 }} />
      {STONES.map((v) => {
        const k = terms(r, at).indexOf(v) + 1
        const look = k ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : miss === v ? 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]' : 'border-slate-400 bg-white text-slate-900 hover:border-[#1cb0f6]'
        const at0 = place(v)
        return (
          <span key={v}>
            <button type="button" data-stone={v} disabled={!onTap || !!k} onClick={() => onTap(v)} className={`absolute flex items-center justify-center rounded-2xl border-[3px] border-b-[6px] font-black tabular-nums leading-none transition-colors ${look}`} style={{ ...at0, width: w, height: h, fontSize: Math.min(h * 0.56, w * 0.46), animation: miss === v ? 'scene-no 0.4s ease-out' : undefined }}>{num(v)}</button>
            {k > 0 && <span className="absolute whitespace-nowrap rounded-full bg-white px-2 text-center font-black text-slate-700 ring-2 ring-[#7a3ea8]/50 animate-in fade-in duration-300 dark:bg-slate-800 dark:text-slate-100" style={{ ...(upright ? { left: at0.left - 74, top: at0.top + h / 2 - 14, width: 66 } : { left: at0.left, width: w, top: at0.top + h + 8 }), fontSize: 17, lineHeight: '28px' }}>{withN(`n = ${k}`)}</span>}
          </span>
        )
      })}
      <Dog look={BRUNO} i={r[0] === 'from' ? 1 : 0} width={dogW} className="absolute" style={{ transition: 'left .45s ease-out, top .45s ease-out', ...(upright ? { left: mid + w / 2 + 8, top: spot ? spot.top + h - dogH + 4 : (box.h - len) / 2 + len - dogH } : { left: spot ? spot.left + (w - dogW) / 2 : (box.w - dogW) / 2, top: spot || box.h < 330 ? place(0).top - dogH + 8 : Math.min(place(0).top + h + 10, box.h - dogH) }) }} />
    </div>
  )
}
