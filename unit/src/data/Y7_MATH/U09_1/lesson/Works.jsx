// SCREEN 8. A rule of two steps is a machine: multiply by 3, then subtract 4. The first turn is
// shown. Then the student writes what comes out of each block; the last number is the next term,
// and it goes back in at the start. 3, 5, 11, 29.
import { useEffect, useRef, useState } from 'react'
import { Check, Play } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { useTyped } from '../../../../components/scenes/typed.js'
import { MACHINE, sign, works, worth } from '../../../../utils/sequenceMarks.js'
import { HUE, PRESS_CHECK, SIZE, stepWords, termName } from '../words.js'
import Machine from '../machine.jsx'

const TURNS = works(MACHINE)
const TERMS = [MACHINE.first, ...TURNS.map((x) => x[2])]

export function Works({ lang, done, onDone }) {
  const [turn, setTurn] = useState(done ? TURNS.length : 0)
  const [at, setAt] = useState(done ? 0 : -1) // −1 waiting to start · 0 in · 1 first block done · 2 out
  const [miss, setMiss] = useState(null)
  const [busy, setBusy] = useState(false)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const told = turn === TURNS.length
  const now = TURNS[Math.min(turn, TURNS.length - 1)]
  const asking = turn > 0 && !told && !busy && at < 2
  const on = () => { // the last number becomes the next term and goes back in
    setBusy(true)
    later(1000, () => { setTurn((k) => k + 1); setAt(0); setBusy(false) })
  }
  const start = () => { setBusy(true); setAt(0); later(1000, () => setAt(1)); later(2100, () => setAt(2)); later(3100, () => { setTurn(1); setAt(0); setBusy(false) }) }
  const slot = useTyped({
    want: now[at + 1],
    onRight: () => {
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setAt(at + 1)
      if (at === 1) { if (turn === TURNS.length - 1) onDone(got.current); on() }
    },
    onMiss: (v) => { misses.current += 1; setMiss(v) },
  })
  const row = useRef(null)
  useEffect(() => { if (turn > 0 && !told && row.current) row.current.animate([{ transform: 'translateY(-26px)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'ease-out' }) }, [turn, told])
  const vals = told ? [TERMS[2], TURNS[2][1], TERMS[3]] : at < 0 ? [now[0], null, null] : [now[0], at > 0 ? now[1] : asking ? 'ask' : null, at > 1 ? now[2] : asking && at === 1 ? 'ask' : null]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'One number and one rule make the whole sequence.', 'Un nombre et une règle font toute la suite.', 'מספר אחד וכלל אחד יוצרים את כל הסדרה.')
        : <>{t(lang, 'The rule has two steps: ', 'La règle a deux étapes : ', 'בכלל יש שני צעדים: ')}<span className="whitespace-nowrap" style={{ color: HUE[0] }}><span className="dark:brightness-150">{stepWords(lang, MACHINE.ops[0])}</span></span>{t(lang, ', then ', ', puis ', ', ואז ')}<span className="whitespace-nowrap" style={{ color: HUE[1] }}><span className="dark:brightness-150">{stepWords(lang, MACHINE.ops[1])}</span></span>.</>}
      say={told ? { kind: 'good', text: t(lang, 'What comes out goes back in. That is the next term.', 'Ce qui sort rentre à nouveau. C’est le terme suivant.', 'מה שיוצא נכנס שוב. זה האיבר הבא.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
        : miss != null ? { kind: 'miss', text: t(lang, `Not ${miss}. What is ${at ? now[1] : now[0]} ${sign(MACHINE.ops[Math.max(0, at)])}?`, `Pas ${miss}. Combien font ${at ? now[1] : now[0]} ${sign(MACHINE.ops[Math.max(0, at)])} ?`, `לא ${miss}. כמה זה \u2066${at ? now[1] : now[0]} ${sign(MACHINE.ops[Math.max(0, at)])}\u2069?`) }
          : { kind: 'hint', text: at < 0 ? t(lang, 'The first term is 3. Press Start.', 'Le premier terme est 3. Appuie sur Démarrer.', 'האיבר הראשון הוא 3. לחצו על התחלה.')
            : busy && turn ? t(lang, `Yes! ${now[2]} is the next term. It goes back in.`, `Oui ! ${now[2]} est le terme suivant. Il rentre à nouveau.`, `כן! ${now[2]} הוא האיבר הבא. הוא נכנס שוב.`)
              : turn === 0 ? t(lang, 'Watch what the machine does to 3.', 'Regarde ce que la machine fait à 3.', 'הסתכלו מה המכונה עושה ל-3.')
              : at === 0 ? t(lang, `Now ${now[0]} goes in. What comes out of the first block?`, `Maintenant, ${now[0]} entre. Que sort-il du premier bloc ?`, `עכשיו ${now[0]} נכנס. מה יוצא מהחלק הראשון?`)
                : t(lang, 'What comes out of the second block?', 'Que sort-il du deuxième bloc ?', 'מה יוצא מהחלק השני?') }}
      actions={told ? null : at < 0 ? <Go icon={Play} onClick={start}>{t(lang, 'Start', 'Démarrer', 'התחלה')}</Go> : <Go icon={Check} disabled={!asking || !slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}>
      {(box) => {
        const low = box.h < 250
        const u = Math.min((box.w - 16) / SIZE.w, box.h * (low ? 0.17 : 0.148), 116)
        const have = told ? 4 : turn + 1 + (at === 2 ? 1 : 0)
        const items = TERMS.map((v, i) => ({ v: i < have ? v : '', state: i >= have ? 'wait' : i > 1 ? 'right' : 'given', label: termName(lang, i) }))
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: u * (low ? 0.2 : 0.7) }}>
            <div ref={row}><NumberRow lang={lang} width={Math.min(box.w - 24, low ? 380 : 700)} most={Math.min(118, box.h * (low ? 0.24 : 0.19))} items={items} gap={0.34} /></div>
            <Machine u={u} ops={MACHINE.ops} vals={vals} states={['given', turn ? 'right' : 'given', turn ? 'right' : 'given']} typing={asking ? slot : null} lang={lang} on={told ? -1 : at < 0 ? -1 : at === 0 ? 0 : at === 1 ? 1 : -1} moving={busy} />
          </div>
        )
      }}
    </Frame>
  )
}
