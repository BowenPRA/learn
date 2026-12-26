// DRONE SHOW 2. Which rule makes this line? The rings are already in the sky; a rule is a button, and
// tapping it sends every drone by that rule. A wrong rule flies past the rings and stays there, so
// "add 3" is seen to be n + 3: 4, 5, 6, not 3, 6, 9.
import { useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { LINES, TOP, num, rule, same, sum, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Onward } from '../pieces.jsx'
import { iso, withN } from '../words.js'
import { layout, useFlight } from './geo.js'
import { Boat, Fleet, Night, Rings, Scale } from './sky.jsx'

const HUE = ['blue', 'yellow', 'pink']
export function Lines({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 2 : 0)
  const [card, setCard] = useState(done ? LINES[2].r : null)
  const [end, setEnd] = useState(!!done) // the drones have arrived
  const [found, setFound] = useState(!!done)
  const [tried, setTried] = useState([])
  const marks = useMarks()
  const { up, setUp, fly } = useFlight()
  const { r, n, cards } = LINES[at]
  const ids = Array.from({ length: n }, (_, i) => i + 1)
  const last = at === LINES.length - 1
  const air = done && !Object.keys(up).length ? Object.fromEntries(ids.map((k) => [k, term(r, k)])) : up
  const go = (c) => {
    setCard(c); setEnd(false)
    fly(ids.map((k) => [k, term(c, k)]), () => {
      setEnd(true)
      if (!same(c, r)) { marks.miss(); setTried((x) => [...x, c]); return }
      const got = marks.right(2)
      setFound(true)
      if (last) onDone(got)
    })
  }
  const bad = card && ids.find((k) => term(card, k) !== term(r, k))
  const busy = card && !end
  const WHY = bad && end && (bad === 1
    ? t(lang, `Drone 1: ${iso(sum(card, 1))}. Its ring is at ${term(r, 1)}. Tap another rule.`, `Drone 1 : ${iso(sum(card, 1))}. Son anneau est à ${term(r, 1)}. Touche une autre règle.`, `רחפן 1: ${iso(sum(card, 1))}. הטבעת שלו בגובה ${term(r, 1)}. לחצו על כלל אחר.`)
    : t(lang, `Drone 1 is right. Drone 2 is not: ${iso(sum(card, 2))}, and its ring is at ${term(r, 2)}.`, `Le drone 1 est bien placé. Pas le drone 2 : ${iso(sum(card, 2))}, et son anneau est à ${term(r, 2)}.`, `רחפן 1 במקום. רחפן 2 לא: ${iso(sum(card, 2))}, והטבעת שלו בגובה ${term(r, 2)}.`))
  return (
    <Frame lang={lang} dark done={done || (found && last)}
      ask={found && end ? withN(iso(`nth term = ${rule(r)}`), 'dark') : t(lang, 'Which rule makes this line? Tap it.', 'Quelle règle fait cette ligne ? Touche-la.', 'איזה כלל יוצר את הקו הזה? לחצו עליו.')}
      say={found && end ? { kind: 'good', text: t(lang, 'Every drone is in its ring.', 'Chaque drone est dans son anneau.', 'כל רחפן בטבעת שלו.') }
        : WHY ? { kind: 'miss', text: WHY }
          : { kind: 'hint', text: withN(busy ? t(lang, `They fly by ${iso(rule(card))}.`, `Ils volent avec ${iso(rule(card))}.`, `הם טסים לפי ${iso(rule(card))}.`) : t(lang, `Line ${at + 1} of 3. Tap a rule and the drones fly.`, `Ligne ${at + 1} sur 3. Touche une règle et les drones volent.`, `קו ${at + 1} מתוך 3. לחצו על כלל והרחפנים יטוסו.`)) }}
      actions={found && !last && !done ? <Go icon={Onward} disabled={!end} onClick={() => { setAt(at + 1); setCard(null); setFound(false); setEnd(false); setTried([]); setUp({}) }}>{t(lang, 'Next line', 'Ligne suivante', 'הקו הבא')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const bw = upright ? Math.min(150, (box.w - 32) / 3) : Math.min(190, box.w * 0.17)
        const bh = upright ? 58 : Math.min(76, (box.h - 40) / 3.4)
        const g = layout(box, { n, top: TOP, right: upright ? 0 : bw + 22, foot: upright ? bh + 18 : 0 })
        return (
          <>
            <Night w={box.w} h={box.h} zero={g.zero} dim /><Scale g={g} />
            <Rings g={g} rings={ids.map((k) => ({ k, h: term(r, k), state: found && end ? 'right' : 'wait' }))} />
            <Boat g={g} />
            <Fleet g={g} drones={ids.map((k) => ({ id: `${at}-${k}`, k, hue: HUE[at], h: air[k] ?? null, state: end && air[k] != null && air[k] !== term(r, k) ? 'wrong' : undefined, sum: end && (k === bad || (found && k <= 2 && g.cw > 118)) ? sum(card, k) : air[k] > TOP && end ? `↑ ${num(air[k])}` : null }))} />
            <div dir="ltr" className={`absolute flex ${upright ? 'inset-x-0 justify-center gap-2' : 'flex-col justify-center gap-3'}`} style={upright ? { bottom: 8 } : { right: 12, top: 0, bottom: 0, width: bw }}>
              {cards.map((c) => {
                const out = tried.some((x) => same(x, c))
                const right = found && end && same(c, r)
                return (
                  <button key={rule(c)} type="button" data-rule={rule(c)} disabled={!!busy || found} onClick={() => go(c)}
                    className={`whitespace-nowrap rounded-2xl border-[3px] border-b-[6px] font-black tabular-nums leading-none transition-all active:translate-y-[2px] ${right ? 'border-[#8fe05a] bg-[#3d7a1c] text-white' : busy && same(c, card) ? 'border-[#099adf] bg-[#e3f5fe] text-[#075985]' : out ? 'border-slate-500 bg-slate-300 text-slate-500 line-through decoration-[3px]' : 'border-slate-400 bg-white text-slate-900 hover:border-[#1cb0f6]'}`}
                    style={{ width: bw, height: bh, fontSize: Math.min(32, bh * 0.46) }}>{withN(rule(c), right || out ? 'same' : 'card')}</button>
                )
              })}
            </div>
          </>
        )
      }}
    </Frame>
  )
}
