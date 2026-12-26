// SCREEN 3. The three words of the lesson, on the paper's own row. Tap the 4th term: it is 8, and
// the number 4 is the trap. Tap the term after 16. Tap the rule: any arrow.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { LAYERS, placeMark, sign, worth } from '../../../../utils/sequenceMarks.js'
import { PLACE, termName } from '../words.js'
import { Pile } from './paper.jsx'

export function Terms({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 3 : 0) // fourth → after → rule → told
  const [miss, setMiss] = useState(null) // { kind, i }
  const [places, setPlaces] = useState(false) // 1st, 2nd, 3rd … under the tiles, after a first mistake
  const misses = useRef(0)
  const got = useRef(0)
  const right = () => {
    got.current += worth(misses.current); misses.current = 0; setMiss(null); setAt(at + 1)
    if (at === 2) onDone(got.current)
  }
  const wrong = (kind, i) => { misses.current += 1; setPlaces(true); setMiss({ kind, i, n: misses.current }) }
  const tapTile = (i) => {
    if (at === 0) { const how = placeMark(LAYERS, i, 4); if (how === 'right') right(); else wrong(how, i) }
    if (at === 1) { if (LAYERS[i] === 32) right(); else wrong('after', i) }
    if (at === 2) wrong('tile', i)
  }
  const tapArrow = () => { if (at === 2) right(); else wrong('arrow', null) }
  const told = at === 3
  const WHY = miss && {
    number: ['That is the number 4. Count the places from the left: 1st, 2nd, 3rd, …', 'C’est le nombre 4. Compte les places depuis la gauche : 1er, 2e, 3e, …', 'זה המספר 4. ספרו את המקומות משמאל: \u20661, 2, 3, …\u2069'],
    other: [`That is the ${pick3('en', PLACE[miss.i ?? 0])} term. Count the places from the left.`, `C’est le ${pick3('fr', PLACE[miss.i ?? 0])} terme. Compte les places depuis la gauche.`, `זה איבר ${(miss.i ?? 0) + 1}. ספרו את המקומות משמאל.`],
    after: ['Find 16 first. “After” means the next one.', 'Trouve d’abord 16. « Après » veut dire le suivant.', 'קודם מצאו את 16. "אחרי" פירושו הבא בתור.'],
    tile: [`${LAYERS[miss.i ?? 0]} is a term. The rule takes you from one term to the next.`, `${LAYERS[miss.i ?? 0]} est un terme. La règle mène d’un terme au suivant.`, `${LAYERS[miss.i ?? 0]} הוא איבר. הכלל מעביר אתכם מאיבר אחד לאיבר הבא.`],
    arrow: ['That is an arrow. The terms are the numbers in the boxes.', 'C’est une flèche. Les termes sont les nombres dans les cases.', 'זה חץ. האיברים הם המספרים בתוך התיבות.'],
  }[miss.kind]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'The term-to-term rule takes you from one term to the next.', 'La règle terme à terme mène d’un terme au suivant.', 'הכלל מאיבר לאיבר מעביר אתכם מאיבר אחד לאיבר הבא.')
        : [t(lang, 'Tap the 4th term.', 'Touche le 4e terme.', 'לחצו על איבר מספר 4.'),
          t(lang, 'Tap the term after 16.', 'Touche le terme après 16.', 'לחצו על האיבר שאחרי 16.'),
          t(lang, 'Now tap the rule.', 'Maintenant, touche la règle.', 'עכשיו לחצו על הכלל.')][at]}
      sub={t(lang, 'The numbers from your paper make a sequence. Each number is a term.', 'Les nombres de ta feuille font une suite. Chaque nombre est un terme.', 'המספרים מהדף שלכם יוצרים סדרה. כל מספר הוא איבר.')}
      say={told ? { kind: 'good', text: t(lang, 'Here it is multiply by 2, on every arrow.', 'Ici, c’est multiplie par 2, sur chaque flèche.', 'כאן הכלל הוא כפלו ב-2, על כל חץ.') }
        : miss ? { kind: 'miss', text: pick3(lang, WHY) }
          : { kind: 'hint', text: at === 0 ? t(lang, 'Tap it in the row.', 'Touche-le dans la suite.', 'לחצו עליו בשורה.') : t(lang, 'Yes! One more.', 'Oui ! Encore une.', 'כן! עוד אחת.') }}>
      {(box) => {
        const wide = Math.min(box.w - 28, 1060, box.h * 2.5)
        const most = Math.min(136, box.h * 0.26)
        const tile = Math.min(most, wide / 7.2)
        const items = LAYERS.map((v, i) => ({
          v, name: `${v}`, onTap: told ? undefined : () => tapTile(i),
          state: (at > 0 && i === 3) || (at > 1 && i === 5) ? 'right' : miss?.i === i ? 'wrong' : 'given',
          label: at > 0 || places ? (told || (at > 0 && i === 3) ? termName(lang, i) : pick3(lang, PLACE[i])) : null,
        }))
        const th = Math.min(7, (box.h - tile * 2.5) / 34)
        const row = tile * 7.2
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: tile * 0.3 }}>
            <NumberRow lang={lang} width={wide} most={most} items={items}
              arrows={LAYERS.slice(1).map((_, i) => ({ text: sign(['×', 2]), state: told ? 'right' : 'given', name: t(lang, `Arrow ${i + 1}: times 2`, `Flèche ${i + 1} : fois 2`, `חץ ${i + 1}: כפול 2`), onTap: told ? undefined : tapArrow }))} />
            {th > 1.6 && (
              <svg className="shrink-0" width={row} height={th * 32 + 4} viewBox={`0 0 ${row} ${th * 32 + 4}`} aria-hidden="true">
                {LAYERS.map((k, i) => <Pile key={k} x0={i * tile * 1.24 + tile * 0.12} x1={i * tile * 1.24 + tile * 0.88} y={th * k + 1} k={k} th={th} />)}
              </svg>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
