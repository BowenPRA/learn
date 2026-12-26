// SCREEN 5. The same table, two questions that sound alike: "how many dogs are in pattern 4?" and "which
// pattern has 4 dogs?" The dogs sit in the table, so the answer can be read off them too. Nothing to
// work out: only the English of the question.
import { useRef, useState } from 'react'
import { BRUNO, FRIENDS, dog } from '../../../../../../classroom/src/lib/dogs.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { DOGS, READS, readMark, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { PatternTable } from '../shapes.jsx'

const LABEL = ['Number of dogs', 'Nombre de chiens', 'מספר הכלבים']
/** The dogs of pattern n: Bruno in front, then the others. Two in a row, or one above the other on a phone. */
function Pack({ n, w, h, single, lit }) {
  const many = DOGS[n - 1]
  const spots = Array.from({ length: many }, (_, i) => (single ? [42, 446 - i * 66] : [i % 2 ? 128 : 48, 292 - Math.floor(i / 2) * 82]))
  const [vw, vh] = single ? [84, 452] : [176, 300]
  const html = spots.map(([x, y], i) => dog(x, y, single ? 0.94 : 1, i ? FRIENDS[(n * 2 + i * 3) % FRIENDS.length] : BRUNO, i)).reverse().join('')
  return <svg width={w} height={h} viewBox={`0 0 ${vw} ${vh}`} preserveAspectRatio="xMidYMax meet" className={lit ? 'animate-in zoom-in-95 duration-300' : ''} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
}

export function Read({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 2 : 0)
  const [ok, setOk] = useState(done)
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const q = READS[at]
  const many = q.ask === 'many'
  const want = many ? q.n : DOGS.indexOf(q.v) + 1
  const tap = (row, n) => {
    if (ok) return
    const how = readMark(q, row, n)
    if (how === 'right') { got.current += worth(misses.current); misses.current = 0; setMiss(null); setOk(true); if (at === 2) onDone(got.current); return }
    if (how !== 'nearly') misses.current += 1
    setMiss({ how, n })
  }
  const last = at === 2
  const WHY = miss && {
    nearly: many ? t(lang, 'Yes, those dogs. Now tap how many there are.', 'Oui, ces chiens-là. Touche maintenant combien il y en a.', 'כן, הכלבים האלה. עכשיו לחצו על כמה יש.') : t(lang, 'Yes, 4 dogs. Which pattern is it? Tap its number.', 'Oui, 4 chiens. Quel motif est-ce ? Touche son numéro.', 'כן, 4 כלבים. איזה דגם זה? לחצו על המספר שלו.'),
    number: t(lang, 'That is the pattern number. How many dogs sit there?', 'C’est le numéro du motif. Combien de chiens y a-t-il là ?', 'זה מספר הדגם. כמה כלבים יושבים שם?'),
    swap: many ? t(lang, 'Those 4 dogs are in pattern 3. Find pattern number 4.', 'Ces 4 chiens sont dans le motif 3. Trouve le motif numéro 4.', '4 הכלבים האלה הם בדגם 3. מצאו את דגם מספר 4.') : t(lang, 'That is pattern 4. It has 5 dogs. Find 4 dogs.', 'C’est le motif 4. Il a 5 chiens. Trouve 4 chiens.', 'זה דגם 4. יש בו 5 כלבים. מצאו 4 כלבים.'),
    other: t(lang, `That is pattern ${miss.n}, with ${DOGS[miss.n - 1]} dogs.`, `C’est le motif ${miss.n}, avec ${DOGS[miss.n - 1]} chiens.`, `זה דגם ${miss.n}, עם ${DOGS[miss.n - 1]} כלבים.`),
  }[miss.how]
  return (
    <Frame lang={lang} done={done || (ok && last)}
      ask={many ? t(lang, `How many dogs are in pattern ${q.n}?`, `Combien de chiens dans le motif ${q.n} ?`, `כמה כלבים יש בדגם ${q.n}?`) : t(lang, `Which pattern has ${q.v} dogs?`, `Quel motif a ${q.v} chiens ?`, `באיזה דגם יש ${q.v} כלבים?`)}
      say={ok ? { kind: 'good', text: last ? t(lang, '“How many” asks for dogs. “Which pattern” asks for its number.', '« Combien » demande des chiens. « Quel motif » demande son numéro.', '"כמה" שואל על כלבים. "איזה דגם" שואל על המספר שלו.') : many ? t(lang, `Pattern ${q.n} has ${DOGS[q.n - 1]} dogs.`, `Le motif ${q.n} a ${DOGS[q.n - 1]} chiens.`, `בדגם ${q.n} יש ${DOGS[q.n - 1]} כלבים.`) : t(lang, `Pattern ${want} has ${q.v} dogs.`, `Le motif ${want} a ${q.v} chiens.`, `בדגם ${want} יש ${q.v} כלבים.`) }
        : miss ? { kind: miss.how === 'nearly' ? 'hint' : 'miss', text: WHY }
          : { kind: 'hint', text: t(lang, 'Tap the answer in the table.', 'Touche la réponse dans le tableau.', 'לחצו על התשובה בטבלה.') }}
      actions={ok && !last ? <Go icon={onward(lang)} onClick={() => { setAt(at + 1); setOk(false); setMiss(null) }}>{t(lang, 'Next question', 'Question suivante', 'השאלה הבאה')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const width = Math.min(box.w - 12, 1120)
        const row = low ? 46 : upright ? 60 : Math.min(84, box.h * 0.17)
        const mid = Math.min(box.h - 2 * row - (low ? 14 : 36), upright ? 400 : 330)
        const mark = (which) => [1, 2, 3, 4, 5].map((n) => (ok && n === want && which === (many ? 'under' : 'top') ? 'right' : 'given'))
        const under = mark('under')
        return (
          <div className="flex h-full items-center justify-center">
            <PatternTable lang={lang} width={width} row={row} mid={mid} label={LABEL} tops={mark('top')} onTap={tap}
              midLook={`bg-gradient-to-b from-[#d9eefa] from-40% to-[#a9cf86] to-40%`}
              picture={(n, w) => <Pack n={n} w={w - 6} h={mid - 10} single={upright} lit={ok && n === want} />}
              under={DOGS.map((v, i) => ({ v, state: under[i] }))} />
          </div>
        )
      }}
    </Frame>
  )
}
