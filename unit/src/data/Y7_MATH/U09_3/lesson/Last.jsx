// SCREEN 11. Back to the vet. What is added to a dog's number to get its ticket (23, not 24)? Then
// the last dog, in one step. Then all 100 dogs come in and the sign counts to 123, and the first
// guess of screen 1 comes back.
import { useEffect, useRef, useState } from 'react'
import { Check, Dog as DogIcon } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useScene } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { GUESSES, VET, addMiss, lastMiss, num } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Box } from '../pieces.jsx'
import { GREEN_TICKET, iso, nth, withN } from '../words.js'
import Room from './Room.jsx'

export function Last({ lang, done, onDone }) {
  const { notes } = useScene()
  const [at, setAt] = useState(done ? 2 : 0) // + 23 → 123 → call the dogs
  const [was] = useState(!!done) // it was finished before: nothing to wait for
  const [n, setN] = useState(done ? 100 : 0)
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const slot = useTyped({
    want: [23, 123][at] ?? null,
    onRight: () => { const got = marks.right(at ? 2 : 1); setMiss(null); setAt(at + 1); if (at === 1) onDone(got) },
    onMiss: (v) => { marks.miss(); setMiss({ v, kind: at ? lastMiss(v) : addMiss(v) }) },
  })
  const call = () => { clearInterval(timer.current); setN(1); timer.current = setInterval(() => setN((v) => { if (v >= 99) clearInterval(timer.current); return Math.min(100, v + 1) }), 50) }
  const all = n === 100
  const guess = GUESSES.find((g) => g.id === notes.guess)
  const WHY = miss && (at === 0 ? {
    first: t(lang, `${iso('1 + 24')} is 25, but Bruno has ticket 24.`, `${iso('1 + 24')}, c’est 25, mais Bruno a le ticket 24.`, `${iso('1 + 24')} הוא 25, אבל לברונו יש כרטיס 24.`),
    step: t(lang, '+ 1 goes from one dog to the next. Start from the dog’s number.', '+ 1, c’est d’un chien au suivant. Pars du numéro du chien.', `${iso('+ 1')} מעביר מכלב לכלב. התחילו מהמספר של הכלב.`),
    other: t(lang, `Try it for Bruno: ${iso(`1 + ${num(miss.v)} = ${num(1 + miss.v)}`)}. He has ticket 24.`, `Essaie avec Bruno : ${iso(`1 + ${num(miss.v)} = ${num(1 + miss.v)}`)}. Il a le ticket 24.`, `נסו עם ברונו: ${iso(`1 + ${num(miss.v)} = ${num(1 + miss.v)}`)}. יש לו כרטיס 24.`),
  } : {
    first: t(lang, `Bruno is ${iso('1 + 23')}. Dog 100 is ${iso('100 + 23')}.`, `Bruno, c’est ${iso('1 + 23')}. Le chien 100, c’est ${iso('100 + 23')}.`, `ברונו הוא ${iso('1 + 23')}. כלב 100 הוא ${iso('100 + 23')}.`),
    times: t(lang, `There is a plus here: ${iso('100 + 23')}.`, `Ici, il y a un plus : ${iso('100 + 23')}.`, `יש כאן פלוס: ${iso('100 + 23')}.`),
    other: t(lang, `Put 100 in place of n: ${iso('100 + 23')}.`, `Mets 100 à la place de n : ${iso('100 + 23')}.`, `שימו 100 במקום n: ${iso('100 + 23')}.`),
  })[miss.kind]
  const back = !guess ? '' : guess.id === 'plus23' ? t(lang, 'That was your first guess too.', 'C’était aussi ta première idée.', 'זה היה גם הניחוש הראשון שלכם.')
    : guess.id === 'plus24' ? t(lang, 'Your first guess was 124: that adds 24. Every ticket adds 23.', 'Ta première idée était 124 : tu ajoutais 24. Chaque ticket ajoute 23.', 'הניחוש הראשון שלכם היה 124: הוא מוסיף 24. כל כרטיס מוסיף 23.')
      : t(lang, 'Your first guess was 2400: that is × 24. Every ticket adds 23.', 'Ta première idée était 2400 : c’est × 24. Chaque ticket ajoute 23.', `הניחוש הראשון שלכם היה 2400: זה ${iso('× 24')}. כל כרטיס מוסיף 23.`)
  return (
    <Frame lang={lang} photo done={all || was}
      ask={all ? t(lang, '100 dogs. The last ticket is 123.', '100 chiens. Le dernier ticket est le 123.', '100 כלבים. הכרטיס האחרון הוא 123.')
        : n ? t(lang, 'Watch the sign.', 'Regarde le panneau.', 'הביטו בשלט.')
          : at === 0 ? t(lang, 'What do you add to a dog’s number to get its ticket?', 'Qu’ajoutes-tu au numéro du chien pour trouver son ticket ?', 'מה מוסיפים למספר של הכלב כדי לקבל את הכרטיס שלו?')
            : withN(at === 1 ? t(lang, `${nth(VET)}. What ticket does dog 100 get?`, `${nth(VET)}. Quel ticket a le chien 100 ?`, `${nth(VET)}. איזה כרטיס מקבל כלב 100?`) : t(lang, `${nth(VET)}, so dog 100 gets ticket 123.`, `${nth(VET)}, donc le chien 100 a le ticket 123.`, `${nth(VET)}, לכן כלב 100 מקבל כרטיס 123.`), 'dark')}
      say={all ? { kind: 'good', text: back || withN(iso('100 + 23 = 123')) }
        : miss ? { kind: 'miss', text: withN(WHY) }
          : { kind: at === 2 && !n ? 'good' : 'hint', text: withN(n ? '' : at === 0 ? t(lang, 'It must work for all five dogs. Write it, then press Check.', 'Ça doit marcher pour les cinq chiens. Écris-le, puis appuie sur Vérifier.', 'זה חייב להתאים לכל חמשת הכלבים. כתבו ולחצו על בדיקה.') : at === 1 ? t(lang, 'Yes, 23. Dog n gets n + 23. Now dog 100.', 'Oui, 23. Le chien n a n + 23. Maintenant, le chien 100.', `כן, 23. כלב n מקבל ${iso('n + 23')}. עכשיו כלב 100.`) : t(lang, 'Check it with all 100 dogs. Press Call the dogs.', 'Vérifie avec les 100 chiens. Appuie sur Appelle les chiens.', 'בדקו עם כל 100 הכלבים. לחצו על לקרוא לכלבים.')) }}
      actions={at < 2 ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>
        : all ? null : <Go icon={DogIcon} disabled={n > 0} onClick={call}>{t(lang, 'Call the dogs', 'Appelle les chiens', 'לקרוא לכלבים')}</Go>}
      under={(box) => <Room box={box} lang={lang} names="all" last={at === 2 ? 123 : '?'} look={at === 2 ? GREEN_TICKET : undefined} crowd={n} at={n ? 23 + n : at < 2 && box.w < box.h * 0.95 ? 24 : null} tall={0.62} />}>
      {(box) => {
        if (n || at === 2) return null
        const upright = box.w < box.h * 0.95
        const size = upright ? Math.min(box.w * 0.082, 36) : Math.min(box.w * 0.04, box.h * 0.12, 46)
        const cell = { width: size * 2.5, height: size * 1.5 }
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex h-full justify-center pt-[3%] short:pt-1">
            <div className={`flex h-fit items-center whitespace-nowrap ${upright ? 'flex-col gap-[0.35em]' : 'gap-[0.4em]'} rounded-2xl bg-white px-[0.8em] py-[0.45em] font-black leading-none text-slate-900 shadow-2xl`} style={{ fontSize: size }}>
              <span>{at === 0 ? t(lang, 'dog’s number', 'numéro du chien', 'מספר הכלב') : t(lang, 'dog 100: ticket', 'chien 100 : ticket', 'כלב 100: כרטיס')}</span>
              <span className="flex items-center gap-[0.35em]">{at === 0 && <span>+</span>}<Box state="ask" typing={slot} lang={lang} size={size} style={cell} /></span>
              {at === 0 && <span>= {t(lang, 'ticket', 'ticket', 'כרטיס')}</span>}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
