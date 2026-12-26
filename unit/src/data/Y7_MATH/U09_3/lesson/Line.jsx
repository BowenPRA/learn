// SCREEN 2. The dogs stand in a line and each says its own number × 6, as the class did on the deck.
// The student types what dogs 2, 3, 10 and 100 say, in the speech bubble. Dog 100 needs one step.
import { useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { LINE, SIX, lineMiss, num, put, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Box, Dog } from '../pieces.jsx'
import { iso, lookOf } from '../words.js'

const LOOKS = { 1: 1, 2: 2, 3: 3, 10: 4, 100: 6 } // five different dogs; dog 100 is the vet's

export function Line({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? LINE.ask.length : 0)
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const k = LINE.ask[at]
  const told = at === LINE.ask.length
  const slot = useTyped({
    want: told ? null : term(SIX, k),
    onRight: () => { const got = marks.right(); setMiss(null); setAt(at + 1); if (at + 1 === LINE.ask.length) onDone(got) },
    onMiss: (v) => { marks.miss(); setMiss({ v, kind: lineMiss(k, v) }) },
  })
  const p = iso(put(SIX, k ?? 1))
  const WHY = miss && {
    number: t(lang, `${miss.v} is its number. Now multiply it by 6.`, `${miss.v}, c’est son numéro. Multiplie-le par 6.`, `${miss.v} הוא המספר שלו. עכשיו כפלו אותו ב-6.`),
    plus: t(lang, `${miss.v} is + 6. The dogs do × 6: ${p}.`, `${miss.v}, c’est + 6. Les chiens font × 6 : ${p}.`, `${miss.v} זה ${iso('+ 6')}. הכלבים עושים ${iso('× 6')}: ${p}.`),
    'other-dog': t(lang, `${miss.v} is what dog ${miss.v / 6} says. Dog ${k} says ${p}.`, `${miss.v}, c’est le chien ${miss.v / 6}. Le chien ${k} dit ${p}.`, `${miss.v} זה מה שאומר כלב ${miss.v / 6}. כלב ${k} אומר ${p}.`),
    other: t(lang, `Not ${miss.v}. Dog ${k} says ${p}.`, `Pas ${miss.v}. Le chien ${k} dit ${p}.`, `לא ${miss.v}. כלב ${k} אומר ${p}.`),
  }[miss.kind]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Dog 100 says 600. That was one step.', 'Le chien 100 dit 600. Une seule étape.', 'כלב 100 אומר 600. זה היה צעד אחד.') : t(lang, 'Every dog says its number × 6.', 'Chaque chien dit son numéro × 6.', 'כל כלב אומר את המספר שלו כפול 6.')}
      sub={t(lang, 'Bruno is number 1. He says 6 × 1 = 6.', 'Bruno est le numéro 1. Il dit 6 × 1 = 6.', 'ברונו הוא מספר 1. הוא אומר 6 × 1 = 6.')}
      say={told ? { kind: 'good', text: t(lang, 'You did not need the dogs in between.', 'Tu n’as pas eu besoin des chiens entre les deux.', 'לא הייתם צריכים את הכלבים שבאמצע.') }
        : miss ? { kind: 'miss', text: WHY }
          : { kind: 'hint', text: at ? t(lang, `Yes. Now dog ${k}.`, `Oui. Maintenant, le chien ${k}.`, `כן. עכשיו כלב ${k}.`) : t(lang, 'What does dog 2 say? Write it. Then press Check.', 'Que dit le chien 2 ? Écris-le. Puis appuie sur Vérifier.', 'מה אומר כלב 2? כתבו. אחר כך לחצו על בדיקה.') }}
      actions={told ? null : <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const rows = upright ? [[1, 2, 3], ['…', 10, '…', 100]] : [[1, 2, 3, '…', 10, '…', 100]]
        const u = Math.min(upright ? box.w / 3.3 : (box.w - 40) / 6.6, (box.h - 12) / (rows.length * 1.98), 230)
        return (
          <div dir="ltr" className="flex h-full flex-col items-center justify-center" style={{ gap: u * 0.12 }}>
            {rows.map((row, r) => (
              <div key={r} className="relative flex items-end justify-center" style={{ gap: u * 0.06 }}>
                <span className="absolute rounded-full bg-[#d8c79f] dark:bg-[#5b4f36]" style={{ left: -u * 0.12, right: -u * 0.12, bottom: 0, height: u * 0.13 }} />
                {row.map((d, i) => (d === '…' ? <span key={`dots${i}`} className="relative pb-[0.5em] font-black text-slate-500 dark:text-slate-300" style={{ width: u * 0.42, fontSize: u * 0.3, textAlign: 'center' }}>…</span> : <Talker key={d} k={d} u={u} lang={lang} slot={slot} state={d === 1 ? 'given' : d === k ? 'ask' : LINE.ask.indexOf(d) < at ? 'right' : 'wait'} />))}
              </div>
            ))}
          </div>
        )
      }}
    </Frame>
  )
}

/** A dog with its number, and what it says over its head. */
function Talker({ k, u, state, slot, lang }) {
  const edge = { given: '#cbd5e1', ask: '#c25e12', right: '#2c5a13', wait: '#94a3b8' }[state]
  return (
    <span className="relative flex flex-col items-center" style={{ width: u, height: u * 1.74 }}>
      <Box state={state} typing={slot} lang={lang} size={Math.min(u * 0.34, 58)} style={{ width: u * 0.98, height: u * 0.54 }}>{state === 'wait' ? '' : state === 'ask' ? '' : num(term(SIX, k))}</Box>
      <svg viewBox="0 0 30 20" style={{ width: u * 0.16, height: u * 0.1, marginTop: -2 }} aria-hidden="true"><path d="M2 0L15 18L28 0" fill={edge} /></svg>
      <Dog look={lookOf(LOOKS[k])} i={k} v={k} width={u * 0.9} className="absolute bottom-0" />
      {state === 'right' && <span dir="ltr" className="absolute rounded-full bg-white/90 px-2 font-black tabular-nums text-[#2c5a13] ring-2 ring-[#3d7a1c] animate-in fade-in" style={{ top: u * 0.6, fontSize: Math.max(12, u * 0.115), lineHeight: 1.5 }}>{put(SIX, k)}</span>}
    </span>
  )
}
