// DRONE SHOW 1. The position goes in, the height comes out: every drone flies to 2 × its number.
// Drone 1 shows how; then a ring lights up and the student taps the drone that flies there. A wrong
// drone flies where the rule sends it (drone 6 to 12, not to 6), so the mistake is seen.
import { useState } from 'react'
import { Rocket } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, t } from '../../../../components/scenes/kit.js'
import { DRONES, FLY, droneFor, sum, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { iso, nth, withN } from '../words.js'
import { layout, useFlight } from './geo.js'
import { Boat, Fleet, Night, Pads, Rings, Scale } from './sky.jsx'

const { rule: R, rings: RINGS } = FLY
const home = (k) => [k, term(R, k)]

export function Fly({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 3 : -1) // −1: drone 1 has not flown yet
  const [miss, setMiss] = useState(null) // the drone sent to the wrong place
  const [busy, setBusy] = useState(false)
  const marks = useMarks()
  const { up, setUp, fly, later } = useFlight()
  const told = at === 3
  const air = done && !Object.keys(up).length ? Object.fromEntries(DRONES.map(home)) : up
  const first = () => { setBusy(true); fly([home(1)], () => { setBusy(false); setAt(0) }) }
  const tap = (k) => {
    if (busy) return
    const want = droneFor(R, RINGS[at])
    setBusy(true)
    if (k !== want) {
      marks.miss(); setMiss(k)
      fly([home(k)], () => later(1300, () => { setUp((u) => { const v = { ...u }; delete v[k]; return v }); setBusy(false) }))
      return
    }
    setMiss(null)
    const got = marks.right()
    fly([home(k)], () => {
      if (at < 2) { setAt(at + 1); setBusy(false); return }
      onDone(got)
      fly(DRONES.filter((d) => up[d] == null && d !== k).map(home), () => { setAt(3); setBusy(false) })
    })
  }
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'One rule makes a line of light.', 'Une règle fait une ligne de lumière.', 'כלל אחד יוצר קו של אור.')
        : at < 0 ? t(lang, 'Each drone flies to 2 × its number.', 'Chaque drone vole à la hauteur 2 × son numéro.', 'כל רחפן טס לגובה 2 כפול המספר שלו.') : t(lang, 'Which drone flies to the ring? Tap it.', 'Quel drone vole jusqu’à l’anneau ? Touche-le.', 'איזה רחפן טס אל הטבעת? לחצו עליו.')}
      sub={withN(nth(R), 'dark')}
      say={told ? { kind: 'good', text: withN(t(lang, `The number goes in, the height comes out: ${iso('2n')}.`, `Le numéro entre, la hauteur sort : ${iso('2n')}.`, `המספר נכנס, הגובה יוצא: ${iso('2n')}.`)) }
        : miss != null ? { kind: 'miss', text: t(lang, `Drone ${miss} flies to ${iso(sum(R, miss))}. The ring is at ${RINGS[at]}.`, `Le drone ${miss} vole à ${iso(sum(R, miss))}. L’anneau est à ${RINGS[at]}.`, `רחפן ${miss} טס ל-${iso(sum(R, miss))}. הטבעת בגובה ${RINGS[at]}.`) }
          : { kind: 'hint', text: at < 0 ? t(lang, 'Watch drone 1 first. Press Fly.', 'Regarde d’abord le drone 1. Appuie sur Décoller.', 'קודם הביטו ברחפן 1. לחצו על המראה.') : at === 0 ? t(lang, `Drone 1 is at ${iso(sum(R, 1))}. Now the ring at 8.`, `Le drone 1 est à ${iso(sum(R, 1))}. Maintenant, l’anneau à 8.`, `רחפן 1 בגובה ${iso(sum(R, 1))}. עכשיו הטבעת בגובה 8.`) : t(lang, `Yes. Now the ring at ${RINGS[Math.min(at, 2)]}.`, `Oui. Maintenant, l’anneau à ${RINGS[Math.min(at, 2)]}.`, `כן. עכשיו הטבעת בגובה ${RINGS[Math.min(at, 2)]}.`) }}
      actions={at < 0 ? <Go icon={Rocket} disabled={busy} onClick={first}>{t(lang, 'Fly', 'Décoller', 'המראה')}</Go> : null}>
      {(box) => {
        const g = layout(box, { n: 6, top: 12 })
        const rings = at < 0 ? [] : RINGS.slice(0, at + 1).map((h, i) => ({ k: droneFor(R, h), h, state: i < at || told ? 'right' : 'now' }))
        return (
          <>
            <Night w={box.w} h={box.h} zero={g.zero} /><Scale g={g} />
            {/* the ring to reach goes right across, so that it does not say which drone */}
            <Rings g={g} rings={rings.filter((r) => r.state === 'right')} />
            {at >= 0 && !told && <Band g={g} h={RINGS[at]} />}
            <Boat g={g} />
            <Pads g={g} ids={DRONES} off={DRONES.filter((k) => air[k] != null)} onTap={at >= 0 && !told ? tap : null} name={(k) => t(lang, `Drone ${k}`, `Drone ${k}`, `רחפן ${k}`)} />
            <Fleet g={g} drones={DRONES.map((k) => ({ id: k, k, hue: 'blue', h: air[k] ?? null, state: miss === k && busy ? 'wrong' : undefined, sum: air[k] == null ? null : told ? null : sum(R, k) }))} />
          </>
        )
      }}
    </Frame>
  )
}

/** A ring stretched over all the drones at one height: the student works out whose it is. */
function Band({ g, h }) {
  const r = g.size * 0.56
  return <svg width={g.box.w} height={g.box.h} className="pointer-events-none absolute inset-0" aria-hidden="true"><rect x={g.x0 + 2} y={g.y(h) - r} width={g.cw * g.n - 4} height={r * 2} rx={r} fill="#fff" fillOpacity="0.1" stroke="#fff" strokeWidth="3.5" strokeDasharray="9 7" className="animate-pulse" /><rect x={g.x0 - 6} y={g.y(h) - r * 0.8} width={r * 1.8} height={r * 1.6} rx={r * 0.5} fill="#fff" /><text x={g.x0 - 6 + r * 0.9} y={g.y(h) + r * 0.42} fontFamily={FONT} fontSize={r * 1.15} fontWeight="900" fill="#0b1430" textAnchor="middle">{h}</text></svg>
}
