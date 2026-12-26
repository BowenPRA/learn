// DRONE SHOW 4. Two rules at once: in which number do the two drones meet in the sky? Tapping a number
// sends both; a wrong pair stays as small lights, so every try helps to see the two lines. Then all
// of them fly, and the lines cross.
import { useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { DRONES, MEETS, TOP, meetAt, num, rule, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Onward } from '../pieces.jsx'
import { withN } from '../words.js'
import { HUES, layout, useFlight } from './geo.js'
import { Boat, Fleet, Night, Pads, Scale } from './sky.jsx'

const PAIR = [{ a: 'blue', b: 'pink' }, { a: 'blue', b: 'yellow' }]
const NAME = { blue: ['Blue', 'Bleu', 'כחול'], pink: ['Pink', 'Rose', 'ורוד'], yellow: ['Yellow', 'Jaune', 'צהוב'] }
export function Cross({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 1 : 0)
  const [tries, setTries] = useState([])
  const [miss, setMiss] = useState(null)
  const [busy, setBusy] = useState(false)
  const [met, setMet] = useState(!!done) // they met
  const [told, setTold] = useState(!!done) // and all have flown
  const marks = useMarks()
  const { up, setUp, fly } = useFlight()
  const m = MEETS[at]
  const hues = PAIR[at]
  const want = meetAt(m)
  const both = (k) => [[`a${k}`, term(m.a, k)], [`b${k}`, term(m.b, k)]]
  const air = done && !Object.keys(up).length ? Object.fromEntries(DRONES.flatMap(both)) : up
  const last = at === MEETS.length - 1
  const name = (h) => { const [e, f, i] = NAME[h]; return t(lang, e, f, i) }
  const tap = (k) => {
    if (busy || met) return
    setBusy(true); setMiss(null)
    fly(both(k), () => {
      setBusy(false)
      if (k !== want) { marks.miss(); setMiss(k); setTries((x) => [...x, k]); return }
      const got = marks.right(2)
      setMet(true)
      if (last) onDone(got)
      fly(DRONES.filter((d) => d !== k && !tries.includes(d)).flatMap(both), () => setTold(true), 120)
    }, 60)
  }
  const text = (h, r) => <span key={h} className="whitespace-nowrap" style={{ color: HUES[h] }}>{name(h)}{lang === 'fr' ? '\u00a0: ' : ': '}<span dir="ltr">{withN(rule(r), 'same')}</span></span>
  return (
    <Frame lang={lang} dark done={done || (told && last)}
      ask={met ? t(lang, `Both fly to ${term(m.a, want)}.`, `Les deux volent à ${term(m.a, want)}.`, `שניהם טסים לגובה ${term(m.a, want)}.`) : [t(lang, 'Which blue and pink drones meet in the sky? Tap them.', 'Quels drones bleu et rose se rencontrent dans le ciel ? Touche-les.', 'אילו רחפנים, כחול וורוד, נפגשים בשמיים? לחצו עליהם.'), t(lang, 'Which blue and yellow drones meet in the sky? Tap them.', 'Quels drones bleu et jaune se rencontrent dans le ciel ? Touche-les.', 'אילו רחפנים, כחול וצהוב, נפגשים בשמיים? לחצו עליהם.')][at]}
      sub={<span className="flex justify-center gap-6 text-xl sm:text-3xl short:!text-lg">{text(hues.a, m.a)}{text(hues.b, m.b)}</span>}
      say={met ? { kind: 'good', text: t(lang, `Number ${want} is where the two lines cross.`, `Le numéro ${want}, c’est là où les deux lignes se croisent.`, `במספר ${want} שני הקווים נחתכים.`) }
        : miss ? { kind: 'miss', text: t(lang, `Number ${miss}: one flies to ${num(term(m.a, miss))}, the other to ${num(term(m.b, miss))}. Tap another number.`, `Numéro ${miss} : un drone vole à ${num(term(m.a, miss))}, l’autre à ${num(term(m.b, miss))}. Touche un autre numéro.`, `מספר ${miss}: אחד טס לגובה ${num(term(m.a, miss))}, השני לגובה ${num(term(m.b, miss))}. לחצו על מספר אחר.`) }
          : { kind: 'hint', text: at === 0 ? t(lang, 'Number 1: blue flies to 2, pink to 8. They do not meet. Try another number.', 'Numéro 1 : le bleu vole à 2, le rose à 8. Ils ne se rencontrent pas. Essaie un autre numéro.', 'מספר 1: הכחול טס לגובה 2, הוורוד לגובה 8. הם לא נפגשים. נסו מספר אחר.') : t(lang, 'New rules. Tap a number.', 'De nouvelles règles. Touche un numéro.', 'כללים חדשים. לחצו על מספר.') }}
      actions={met && !last ? <Go icon={Onward} disabled={!told} onClick={() => { setAt(1); setTries([]); setMiss(null); setMet(false); setTold(false); setUp({}) }}>{t(lang, 'New rules', 'Nouvelles règles', 'כללים חדשים')}</Go> : null}>
      {(box) => {
        const g = layout(box, { n: 6, top: TOP })
        const s = Math.min(g.size, g.cw * 0.56)
        const list = DRONES.flatMap((k) => ['a', 'b'].map((x) => {
          const id = `${x}${k}`
          const h = air[id] ?? null
          const star = met && k === want
          return { id: `${at}${id}`, k, hue: hues[x], h, dx: (x === 'a' ? -1 : 1) * (h == null ? 0.42 : term(m.a, k) === term(m.b, k) ? 0.4 : 0), state: star ? 'right' : tries.includes(k) && !met ? 'dim' : undefined, sum: h != null && (k === miss || (star && x === 'a')) ? num(h) : null }
        }))
        return (
          <>
            <Night w={box.w} h={box.h} zero={g.zero} dim /><Scale g={g} /><Boat g={g} />
            <Pads g={g} ids={DRONES} off={tries} onTap={met || busy ? null : tap} name={(k) => t(lang, `Number ${k}`, `Numéro ${k}`, `מספר ${k}`)} />
            <Fleet g={g} size={s} drones={list} />
          </>
        )
      }}
    </Frame>
  )
}
