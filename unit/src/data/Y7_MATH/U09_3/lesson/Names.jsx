// SCREEN 3. The two names, on the table the Workbook uses: the same dogs, their position numbers on
// top and their terms below. The number 6 is in both rows, so the 6th term is not where a 6 is.
import { useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { TABLE, cellMark, num, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Dog, Table } from '../pieces.jsx'
import { lookOf, position, termWord } from '../words.js'

export function Names({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 2 : 0)
  const [miss, setMiss] = useState(null) // { kind, row, k }
  const marks = useMarks()
  const told = at === 2
  const tap = (row, k) => {
    const kind = cellMark(at, row, k)
    if (kind !== 'right') { marks.miss(); setMiss({ kind, row, k }); return }
    const got = marks.right()
    setMiss(null); setAt(at + 1)
    if (at === 1) onDone(got)
  }
  const WHY = miss && {
    term: ['24 is the term. Its position number is above it.', '24, c’est le terme. Son numéro de position est au-dessus.', '24 הוא האיבר. מספר המקום שלו נמצא מעליו.'],
    number: ['That is the number 6. The 6th term is under position number 6.', 'C’est le nombre 6. Le 6e terme est sous le numéro de position 6.', 'זה המספר 6. האיבר ה-6 נמצא מתחת למספר המקום 6.'],
    position: ['That is the position number. The 6th term is under it.', 'C’est le numéro de position. Le 6e terme est en dessous.', 'זה מספר המקום. האיבר ה-6 נמצא מתחתיו.'],
    lost: at === 0 ? ['Find 24 first. Then look above it.', 'Trouve d’abord 24. Puis regarde au-dessus.', 'קודם מצאו את 24. אחר כך הסתכלו מעליו.'] : ['Find position number 6 first. Then look under it.', 'Trouve d’abord le numéro de position 6. Puis regarde en dessous.', 'קודם מצאו את מספר המקום 6. אחר כך הסתכלו מתחתיו.'],
  }[miss.kind]
  const cells = (row) => Array.from({ length: TABLE.n }, (_, i) => {
    const k = i + 1
    const v = num(row ? term(TABLE.rule, k) : k)
    const right = (row === 0 && k === 4 && at > 0) || (row === 1 && k === 6 && told)
    return { v, state: right ? 'right' : miss?.row === row && miss.k === k ? 'wrong' : 'given', onTap: told ? undefined : () => tap(row, k), label: `${row ? termWord(lang) : position(lang)}: ${v}` }
  })
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'The position number is on top. The term is below.', 'Le numéro de position est en haut. Le terme est en bas.', 'מספר המקום למעלה. האיבר למטה.')
        : at === 0 ? t(lang, 'Tap the position number of 24.', 'Touche le numéro de position de 24.', 'לחצו על מספר המקום של 24.') : t(lang, 'Tap the 6th term.', 'Touche le 6e terme.', 'לחצו על האיבר ה-6.')}
      sub={t(lang, 'The number on a dog is its position number. The number it says is the term.', 'Le numéro du chien est son numéro de position. Le nombre qu’il dit est le terme.', 'המספר שעל הכלב הוא מספר המקום שלו. המספר שהוא אומר הוא האיבר.')}
      say={told ? { kind: 'good', text: t(lang, 'The 4th term is 24. The 6th term is 36.', 'Le 4e terme est 24. Le 6e terme est 36.', 'האיבר ה-4 הוא 24. האיבר ה-6 הוא 36.') }
        : miss ? { kind: 'miss', text: pick3(lang, WHY) }
          : { kind: 'hint', text: at ? t(lang, 'Yes. One more.', 'Oui. Encore une fois.', 'כן. עוד אחד.') : t(lang, 'Tap it in the table.', 'Touche-le dans le tableau.', 'לחצו עליו בטבלה.') }}>
      {(box) => {
        const width = Math.min(box.w - 16, 1080)
        const side = Math.max(82, Math.min(210, width * 0.2))
        const col = Math.min((width - side) / TABLE.n, 150)
        const headH = Math.min(col * 1.16, box.h * 0.4)
        const height = Math.min(box.h - 16, headH + Math.max(112, Math.min(250, col * (box.h > box.w ? 3 : 1.9))))
        return (
          <div className="flex h-full items-center justify-center">
            <Table lang={lang} width={width} height={height} headH={headH}
              heads={Array.from({ length: TABLE.n }, (_, i) => <Dog key={i} look={lookOf(i + 1)} i={i + 1} v={i + 1} width={Math.min(col * 0.98, headH * 0.84)} />)}
              rows={[{ name: position(lang), tone: 'head', cells: cells(0) }, { name: termWord(lang), tone: 'term', cells: cells(1) }]} />
          </div>
        )
      }}
    </Frame>
  )
}
