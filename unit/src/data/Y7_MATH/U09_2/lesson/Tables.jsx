// SCREEN 10. Back to the first question. Two tables with 4 people each are pushed together: the student taps
// the two who lose their place. So a new table adds 2, and 10 tables seat 22. A wrong 40 brings all
// 40 people, and 18 of them have to go.
import { useRef, useState } from 'react'
import { Check, ChevronsRightLeft } from 'lucide-react'
import { STREET, T, SEAT, table, person } from '../../../../../../classroom/content/y7-math/U09_2/tableart.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, pick3, t, useLater, useScene } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { useTyped } from '../../../../components/scenes/typed.js'
import { seats, seatsMark, worth } from '../../../../utils/patternMarks.js'
import { Moves } from '../shapes.jsx'
import { CHECK, GUESSES, PRESS_CHECK, ltr } from '../words.js'

const Raw = ({ html, ...rest }) => <g {...rest} dangerouslySetInnerHTML={{ __html: html }} />
const MOVE = { transition: 'transform 1s cubic-bezier(.5,0,.3,1), opacity .9s ease-in' }

export function Tables({ lang, done, onDone }) {
  const { notes } = useScene()
  const [step, setStep] = useState(done ? 3 : 0) // 0 apart · 1 pushed together: who goes? · 2 ten tables? · 3 finished
  const [gone, setGone] = useState(done ? ['a', 'b'] : [])
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const slot = useTyped({
    want: step === 2 ? seats(10) : null,
    onRight: () => { got.current += worth(misses.current, 2); setMiss(null); setStep(3); onDone(got.current) },
    onMiss: (v) => { misses.current += 1; setMiss({ kind: seatsMark(v), v, tries: misses.current }) },
  })
  const tap = (who) => {
    if (step !== 1 || gone.includes(who)) return
    if (who !== 'a' && who !== 'b') { misses.current += 1; setMiss({ kind: 'stays' }); return }
    setMiss(null); setGone([...gone, who])
    if (gone.length === 1) { got.current += worth(misses.current); misses.current = 0; later(1000, () => setStep(2)) }
  }
  const first = GUESSES.find((g) => g.id === notes.guess)
  const WHY = miss && {
    stays: t(lang, 'That place is still there. Look where the tables touch.', 'Cette place existe toujours. Regarde où les tables se touchent.', 'המקום הזה עדיין קיים. הסתכלו איפה השולחנות נוגעים.'),
    all: t(lang, 'Two people lose their place every time two tables touch. That is 9 times.', 'Deux personnes perdent leur place à chaque fois que deux tables se touchent : 9 fois.', 'שני אנשים מאבדים את המקום בכל פעם ששני שולחנות נוגעים. זה 9 פעמים.'),
    jump: t(lang, 'That is 10 new tables. The first table is there already: 9 are new.', 'Ça fait 10 nouvelles tables. La première est déjà là : 9 sont nouvelles.', 'זה 10 שולחנות חדשים. השולחן הראשון כבר שם: רק 9 חדשים.'),
    other: miss.tries > 1 ? t(lang, '4 people at the first table. Then 9 new tables, 2 people each.', '4 personnes à la première table. Puis 9 nouvelles tables, 2 personnes chacune.', '4 אנשים בשולחן הראשון. אחר כך 9 שולחנות חדשים, 2 אנשים בכל אחד.') : t(lang, 'Pattern 1 + jumps × rule. Try again.', 'Motif 1 + sauts × règle. Essaie encore.', 'דגם 1 + קפיצות × כלל. נסו שוב.'),
  }[miss.kind]
  const end = step === 3
  return (
    <Frame lang={lang} photo done={done || end}
      ask={end ? t(lang, '22 people sit at 10 tables pushed together.', '22 personnes à 10 tables collées ensemble.', '22 אנשים יושבים ליד 10 שולחנות צמודים.')
        : step === 2 ? t(lang, 'How many people sit at 10 tables pushed together?', 'Combien de personnes à 10 tables collées ensemble ?', 'כמה אנשים יושבים ליד 10 שולחנות צמודים?')
          : step ? t(lang, 'Which two people lose their place? Tap them.', 'Quelles sont les deux personnes qui perdent leur place ? Touche-les.', 'אילו שני אנשים מאבדים את המקום? לחצו עליהם.')
            : t(lang, '2 tables, 4 people at each. Push the tables together.', '2 tables, 4 personnes à chacune. Colle les tables.', '2 שולחנות, 4 אנשים ליד כל אחד. הצמידו את השולחנות.')}
      say={end ? { kind: 'good', text: first && !first.right ? t(lang, `4 + 9 × 2 = 22. Your first guess was ${first.n}.`, `4 + 9 × 2 = 22. Ta première idée était ${first.n}.`, `${ltr('4 + 9 × 2 = 22')}. הניחוש הראשון שלכם היה ${first.n}.`) : t(lang, '4 + 9 × 2 = 22. 10 above, 10 below, 1 at each end.', '4 + 9 × 2 = 22. 10 en haut, 10 en bas, 1 à chaque bout.', `${ltr('4 + 9 × 2 = 22')}. 10 למעלה, 10 למטה, 1 בכל קצה.`) }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
          : miss ? { kind: 'miss', text: WHY }
            : step === 2 ? { kind: 'good', text: t(lang, 'A new table adds only 2 people. Write how many for 10 tables.', 'Une nouvelle table n’ajoute que 2 personnes. Écris combien pour 10 tables.', 'שולחן חדש מוסיף רק 2 אנשים. כתבו כמה ליד 10 שולחנות.') }
              : { kind: 'hint', text: step ? (gone.length ? t(lang, 'Now the other one.', 'Maintenant, l’autre.', 'עכשיו השני.') : t(lang, 'Look where the tables touch.', 'Regarde où les tables se touchent.', 'הסתכלו איפה השולחנות נוגעים.')) : t(lang, 'Press Push.', 'Appuie sur Coller.', 'לחצו על להצמיד.') }}
      actions={step === 0 ? <Go icon={ChevronsRightLeft} onClick={() => setStep(1)}>{t(lang, 'Push', 'Coller', 'להצמיד')}</Go> : step === 2 ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{pick3(lang, CHECK)}</Go> : null}
      under={() => <div className="absolute inset-0" style={STREET} />}>
      {(box) => {
        const low = box.h < 280
        const row = step < 2 ? 0 : low ? 74 : Math.min(165, box.h * 0.31)
        const h = box.h - row - (low ? 6 : 20)
        const many = end || miss?.kind === 'all' ? 10 : 2
        return (
          <div dir="ltr" className="flex h-full flex-col items-center justify-evenly">
            <Moves />
            {many === 10 ? <Ten key={end ? 'end' : miss.tries} w={box.w - 12} h={h} all={!end} /> : <Two w={box.w - 12} h={h} step={step} gone={gone} onTap={tap} lang={lang} />}
            {row > 0 && <NumberRow lang={lang} dark typing={slot} width={Math.min(box.w - 30, 640)} most={row / 1.95} gap={0.5}
              items={[{ v: 4, label: t(lang, '1 table', '1 table', 'שולחן 1') }, { v: 6, label: t(lang, '2 tables', '2 tables', '2 שולחנות'), state: 'right' }, { v: 8, label: t(lang, '3 tables', '3 tables', '3 שולחנות') }, { v: '…' }, { v: 22, label: t(lang, '10 tables', '10 tables', '10 שולחנות'), state: end ? 'right' : 'ask' }]}
              arrows={[0, 1, 2, 3].map((i) => ({ text: '+\u00a02', state: i < 2 ? 'right' : 'off' }))} className="[&>span>span:nth-child(2)]:!text-white" />}
          </div>
        )
      }}
    </Frame>
  )
}

/** Two tables: apart, then together, with the two in the middle to tap. */
function Two({ w, h, step, gone, onTap, lang }) {
  const far = step === 0
  const d = far ? 150 : T / 2 // how far each table is from the middle
  const all = [['l', -T / 2, -SEAT, 0, 0], ['m', -T / 2, SEAT, 180, 2], ['o', -T / 2 - SEAT, 0, -90, 3], ['a', -T / 2 + SEAT, 0, 90, 1]]
  const other = [['p', T / 2, -SEAT, 0, 5], ['q', T / 2, SEAT, 180, 7], ['r', T / 2 + SEAT, 0, 90, 8], ['b', T / 2 - SEAT, 0, -90, 6]]
  const board = (x, k) => <g style={{ ...MOVE, transform: `translate(${x}px, 0px)` }}><Raw html={table(k * (T / 2), 0)} /></g>
  const side = (list, x) => (
    <g style={{ ...MOVE, transform: `translate(${x}px, 0px)` }}>
      {list.map(([id, px, py, turn, look]) => {
        const off = gone.includes(id)
        const squeezed = !far && (id === 'a' || id === 'b')
        return (
          <g key={id} style={{ ...MOVE, transform: off ? `translate(${id === 'a' ? -30 : 30}px, -190px)` : squeezed ? `translate(${id === 'a' ? -16 : 16}px, ${id === 'a' ? -27 : 27}px)` : 'none', opacity: off ? 0 : 1 }}>
            <g role={step === 1 ? 'button' : undefined} tabIndex={step === 1 && !off ? 0 : undefined} data-who={id} aria-label={step === 1 ? t(lang, 'a person', 'une personne', 'אדם') : undefined} onClick={() => onTap(id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(id) } }} className={step === 1 && !off ? 'cursor-pointer outline-none' : ''}>
              <Raw html={person(px, py, turn, look)} />
              <circle cx={px} cy={py} r="34" fill="transparent" />
            </g>
          </g>
        )
      })}
    </g>
  )
  const span = 2 * T + 2 * 56
  return (
    <svg width={w} height={h} viewBox={`${far ? -270 : -span / 2 - 10} -120 ${far ? 540 : span + 20} 240`} style={{ transition: 'none' }} role="group" aria-label={t(lang, 'Two tables with people round them', 'Deux tables avec des gens autour', 'שני שולחנות ואנשים מסביב')}>
      {board(-d + T / 2, -1)}{board(d - T / 2, 1)}{side(all, -d + T / 2)}{side(other, d - T / 2)}
    </svg>
  )
}

/** Ten tables. `all`: four people at every one, and then the 18 in the middle have to go. */
function Ten({ w, h, all }) {
  const x = (i) => (i + 0.5) * T
  const tall = w / h > 2.4 ? 250 : 300
  return (
    <svg width={w} height={h} viewBox={`-66 ${-tall / 2} ${10 * T + 132} ${tall}`} aria-hidden="true">
      <Raw html={person(-23, 0, -90, 3)} /><Raw html={person(10 * T + 23, 0, 90, 1)} />
      {Array.from({ length: 10 }, (_, i) => <g key={i} className="animate-in fade-in duration-300" style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}><Raw html={`${table(x(i), 0)}${person(x(i), -SEAT, 0, i * 5)}${person(x(i), SEAT, 180, i * 5 + 2)}`} /></g>)}
      {all && Array.from({ length: 9 }, (_, i) => [-1, 1].map((k) => (
        <g key={`${i}${k}`} className="u92" style={{ animation: `u92-off 1.1s ease-in ${1500 + i * 150}ms both`, '--dx': `${k * 14}px` }}>
          <Raw html={person((i + 1) * T + k * 15, k * 15, k * -90, i * 3 + (k > 0 ? 6 : 1))} /><circle cx={(i + 1) * T + k * 15} cy={k * 15} r="29" fill="none" stroke="#ff7a62" strokeWidth="6" />
        </g>
      )))}
      {!all && <g className="animate-in fade-in duration-700" style={{ animationDelay: '900ms', animationFillMode: 'both' }} fontFamily={FONT} fontWeight="900" fontSize="44" fill="#a5dc7a" textAnchor="middle">
        <text x={5 * T} y={-SEAT - 34}>10</text><text x={5 * T} y={SEAT + 66}>10</text><text x="-52" y="-34">1</text><text x={10 * T + 52} y="-34">1</text>
      </g>}
    </svg>
  )
}
