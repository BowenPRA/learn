// SCREEN 5. From words to a rule with n. Four dogs hold four signs, always with 21, so only the
// English decides: "Subtract n from 21" is the trap. A wrong sign is read out. The signs stay, so
// the last sentence cannot be found by what is left over.
import { useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { SAID, SIGNS, rule, signMark } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Dog } from '../pieces.jsx'
import { iso, lookOf, withN } from '../words.js'

const WORDS = [
  ['Multiply n by 21.', 'Multiplie n par 21.', 'כפלו את n ב-21.'],
  ['Add 21 to n.', 'Ajoute 21 à n.', 'הוסיפו 21 ל-n.'],
  ['Subtract 21 from n.', 'Soustrais 21 de n.', 'החסירו 21 מ-n.'],
  ['Subtract n from 21.', 'Soustrais n de 21.', 'החסירו n מ-21.'],
]
const ORDER = [2, 0, 3, 1] // which sign each dog holds, from the left

export function Signs({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? SAID.length : 0)
  const [hit, setHit] = useState(null) // the right sign, green for a moment
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const { later } = useLater()
  const told = at === SAID.length
  const tap = (g) => {
    if (told || hit != null) return
    const kind = signMark(SAID[at], g)
    if (kind !== 'right') { marks.miss(); setMiss({ kind, g }); return }
    const got = marks.right()
    setMiss(null); setHit(g)
    if (at === SAID.length - 1) onDone(got)
    later(1300, () => { setHit(null); setAt((n) => n + 1) })
  }
  const r = miss && iso(rule(SIGNS[miss.g]))
  const WHY = miss && {
    from21: t(lang, '“From 21” means 21 comes first.', '« De 21 » veut dire que 21 vient en premier.', 'הפירוש של "מ-21" הוא ש-21 בא ראשון.'),
    fromN: t(lang, '“From n” means n comes first.', '« De n » veut dire que n vient en premier.', 'הפירוש של "מ-n" הוא ש-n בא ראשון.'),
    reads: t(lang, `${r} says: ${WORDS[miss.g][0]}`, `${r} dit : ${WORDS[miss.g][1]}`, `${r} אומר: ${WORDS[miss.g][2]}`),
  }[miss.kind]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'What comes after “from” goes first.', 'Ce qui vient après « de » se place en premier.', 'מה שבא אחרי "מ-" נכתב ראשון.') : t(lang, 'Which dog has this rule? Tap it.', 'Quel chien a cette règle ? Touche-le.', 'לאיזה כלב יש הכלל הזה? לחצו עליו.')}
      say={told ? { kind: 'good', text: withN(t(lang, `From 21: ${iso('21 − n')}. From n: ${iso('n − 21')}.`, `De 21 : ${iso('21 − n')}. De n : ${iso('n − 21')}.`, `מ-21: ${iso('21 − n')}. מ-n: ${iso('n − 21')}.`)) }
        : miss ? { kind: 'miss', text: withN(WHY) }
          : { kind: 'hint', text: hit != null ? t(lang, 'Yes.', 'Oui.', 'כן.') : t(lang, `Rule ${at + 1} of 4. Tap a dog.`, `Règle ${at + 1} sur 4. Touche un chien.`, `כלל ${at + 1} מתוך 4. לחצו על כלב.`) }}>
      {(box) => {
        const upright = box.w < box.h * 0.95
        const cols = upright ? 2 : 4
        const fs = Math.min(box.w * (upright ? 0.078 : 0.042), box.h * 0.13, 50)
        const u = Math.min((box.w - 30) / cols - 14, (box.h - fs * 2.3 - 24) / (upright ? 2 : 1) / 1.16 - 10, 260)
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: Math.min(20, box.h * 0.035) }}>
            <p dir={lang === 'he' ? 'rtl' : undefined} key={at} className="rounded-2xl border-[3px] border-slate-300 bg-white px-[0.8em] py-[0.3em] text-center font-black leading-tight text-slate-900 animate-in fade-in slide-in-from-top-2 duration-300" style={{ fontSize: fs }}>
              {withN(pick3(lang, WORDS[told ? 3 : SAID[at]]), 'card')}
            </p>
            <div dir="ltr" className="grid justify-items-center" style={{ gridTemplateColumns: `repeat(${cols}, auto)`, gap: 12 }}>
              {ORDER.map((g, i) => {
                const right = hit === g || (told && g === 3)
                const wrong = miss?.g === g
                return (
                  <button key={g} type="button" data-sign={g} disabled={told} onClick={() => tap(g)} aria-label={rule(SIGNS[g])}
                    className={`relative rounded-2xl transition-transform ${told ? '' : 'hover:-translate-y-1 active:translate-y-0'}`} style={{ width: u, height: u * 1.16, animation: wrong ? 'scene-no 0.4s ease-out' : undefined }}>
                    <Dog look={lookOf(i === 2 ? 1 : i + 2)} i={i} width={u * 0.94} className="absolute left-[3%] top-0" />
                    <span className={`absolute bottom-0 left-[1%] flex items-center justify-center rounded-xl border-[4px] font-black tabular-nums leading-none shadow-md transition-colors ${right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : wrong ? 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]' : 'border-slate-700 bg-white text-slate-900'}`}
                      style={{ width: u * 0.98, height: u * 0.37, fontSize: u * 0.225 }}><span>{withN(rule(SIGNS[g]), right || wrong ? 'same' : 'card')}</span></span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
