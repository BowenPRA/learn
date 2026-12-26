// DRONE SHOW 3. Below zero: nth term = n − 3 over the river. Which drones go under the water? Drone 3
// is at 0, so it sits on the water. The drones wait in a row above.
import { useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { DRONES, WATER, WET, num, sum, term, waterMark } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { iso, nth, withN } from '../words.js'
import { layout, useFlight } from './geo.js'
import { Fleet, Night, Pads, Scale } from './sky.jsx'

const home = (k) => [k, term(WATER, k)]
export function Splash({ lang, done, onDone }) {
  const [found, setFound] = useState(done ? WET : [])
  const [miss, setMiss] = useState(null)
  const [busy, setBusy] = useState(false)
  const [told, setTold] = useState(!!done)
  const marks = useMarks()
  const { up, fly } = useFlight()
  const air = done && !Object.keys(up).length ? Object.fromEntries(DRONES.map(home)) : up
  const tap = (k) => {
    if (busy) return
    const kind = waterMark(k)
    setBusy(true)
    if (kind !== 'right') { marks.miss(); setMiss(null); fly([home(k)], () => { setMiss({ k, kind }); setBusy(false) }); return }
    setMiss(null)
    const got = marks.right()
    const now = [...found, k]
    fly([home(k)], () => {
      setFound(now); setBusy(false)
      if (now.length < WET.length) return
      onDone(got)
      const rest = DRONES.filter((d) => up[d] == null && d !== k)
      setBusy(true)
      fly(rest.length ? rest.map(home) : [home(k)], () => { setBusy(false); setTold(true) })
    })
  }
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? withN(t(lang, `${iso('n − 3')} starts at −2.`, `${iso('n − 3')} commence à −2.`, `${iso('n − 3')} מתחיל ב-${iso('−2')}.`), 'dark') : withN(t(lang, `${nth(WATER)}. Which drones go under the water? Tap them.`, `${nth(WATER)}. Quels drones vont sous l’eau ? Touche-les.`, `${nth(WATER)}. אילו רחפנים נכנסים מתחת למים? לחצו עליהם.`), 'dark')}
      say={told ? { kind: 'good', text: t(lang, `The sequence is ${iso('−2, −1, 0, 1, 2, 3')}.`, `La suite est ${iso('−2, −1, 0, 1, 2, 3')}.`, `הסדרה היא ${iso('−2, −1, 0, 1, 2, 3')}.`) }
        : miss ? { kind: 'miss', text: miss.kind === 'sits' ? t(lang, `Drone 3: ${iso(sum(WATER, 3))}. It sits on the water, not under it.`, `Drone 3 : ${iso(sum(WATER, 3))}. Il est sur l’eau, pas dessous.`, `רחפן 3: ${iso(sum(WATER, 3))}. הוא על המים, לא מתחתם.`) : t(lang, `Drone ${miss.k}: ${iso(sum(WATER, miss.k))}. It flies above the water.`, `Drone ${miss.k} : ${iso(sum(WATER, miss.k))}. Il vole au-dessus de l’eau.`, `רחפן ${miss.k}: ${iso(sum(WATER, miss.k))}. הוא טס מעל המים.`) }
          : { kind: 'hint', text: found.length ? t(lang, `Yes, ${iso(sum(WATER, found[found.length - 1]))}. Is there another one?`, `Oui, ${iso(sum(WATER, found[found.length - 1]))}. Y en a-t-il un autre ?`, `כן, ${iso(sum(WATER, found[found.length - 1]))}. יש עוד אחד?`) : t(lang, 'The water is at 0. Tap a drone at the top.', 'L’eau est à 0. Touche un drone en haut.', 'המים בגובה 0. לחצו על רחפן למעלה.') }}>
      {(box) => {
        const g = layout(box, { n: 6, top: 4, low: -3, boat: false })
        return (
          <>
            <Night w={box.w} h={box.h} zero={g.zero} dim />
            <Scale g={g} step={1} />
            <Pads g={g} ids={DRONES} off={DRONES.filter((k) => air[k] != null)} onTap={told ? null : tap} name={(k) => t(lang, `Drone ${k}`, `Drone ${k}`, `רחפן ${k}`)} />
            <Fleet g={g} beams={false} drones={DRONES.map((k) => ({ id: k, k, hue: 'yellow', h: air[k] ?? null, state: found.includes(k) || (told && WET.includes(k)) ? 'right' : miss?.k === k ? 'wrong' : undefined, sum: air[k] == null ? null : told ? num(term(WATER, k)) : sum(WATER, k) }))} />
            {DRONES.filter((k) => air[k] < 0).map((k) => <Bubbles key={k} x={g.x(k)} y={g.y(term(WATER, k))} top={g.zero} s={g.size} />)}
          </>
        )
      }}
    </Frame>
  )
}

function Bubbles({ x, y, top, s }) {
  return (
    <span aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <span key={i} className="pointer-events-none absolute rounded-full border-2 border-white/70" style={{ left: x + (i % 2 ? 1 : -1) * s * (0.42 + i * 0.06), top: y - s * 0.2, width: 7 + i * 2, height: 7 + i * 2, '--rise': `${top - y}px`, animation: `u093-rise 1.9s ${0.9 + i * 0.45}s ease-in infinite both` }} />)}
      <style>{'@keyframes u093-rise { 0% { transform: translateY(0); opacity: 0 } 15% { opacity: 1 } 90% { opacity: .8 } 100% { transform: translateY(var(--rise)); opacity: 0 } }'}</style>
    </span>
  )
}
