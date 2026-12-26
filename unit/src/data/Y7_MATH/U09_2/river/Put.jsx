// THE RIVER, SCREEN 1. Pattern 3 lies on the water. The student taps where the new lanterns go, and when pattern
// 4 is whole the river does pattern 5 by itself. A lantern in the wrong place floats away. First a star
// with eight arms, then a row of windows, where two windows share a side.
import { useMemo, useRef, useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { SHAPES, around, pieces, same, term, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { patternName } from '../words.js'
import { fitView, note, run } from './camera.js'
import River, { Strip } from './River.jsx'

const GOES = [
  { kind: 'burst', hue: 'yellow', x: [-3, 3], y: [-3, 3] },
  { kind: 'windows', hue: 'red', x: [0, 8], y: [-1, 3] },
]
const id = (p) => `${p.x},${p.y}`

export function Put({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [put, setPut] = useState([])
  const [grown, setGrown] = useState(done) // pattern 5 is there too
  const [away, setAway] = useState([])
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const g = GOES[go]
  const { first, by } = SHAPES[g.kind]
  const full = grown || put.length === by
  const tap = (s) => {
    if (full) return
    const p = { x: s.x, y: s.y }
    if (put.some((q) => same(q, p))) return
    const hit = pieces(g.kind, 4).find((q) => same(q, p))
    if (hit?.b !== 4) {
      misses.current += 1
      setMiss({ kind: hit ? 'there' : 'off', n: misses.current })
      if (!hit) setAway((a) => [...a.slice(-4), { ...p, id: `a${misses.current}`, hue: g.hue }])
      return
    }
    note(put.length); setMiss(null); setPut([...put, p])
    if (put.length === by - 1) {
      got.current += worth(misses.current); misses.current = 0
      later(1100, () => { setGrown(true); run(by, later); if (go) onDone(got.current) })
    }
  }
  const lanterns = useMemo(() => {
    const base = pieces(g.kind, grown ? 5 : 3).map((p) => ({ x: p.x, y: p.y, b: p.b, id: `${go}${id(p)}`, hue: g.hue, delay: p.b === 5 ? 250 : 0 }))
    return grown ? base : [...base, ...put.map((p) => ({ ...p, id: `${go}${id(p)}`, hue: g.hue }))]
  }, [go, g, grown, put])
  const name = t(lang, 'a place on the water', 'une place sur l’eau', 'מקום על המים')
  const spots = useMemo(() => { const l = []; for (let y = g.y[0]; y <= g.y[1]; y++) for (let x = g.x[0]; x <= g.x[1]; x++) l.push({ x, y, name }); return l }, [g, name])
  const many = first + 3 * by
  return (
    <Frame lang={lang} dark done={done || (grown && go === 1)}
      ask={grown ? t(lang, `Pattern 4: ${many}. Pattern 5: ${many + by}. It grows by the rule.`, `Motif 4 : ${many}. Motif 5 : ${many + by}. Il grandit avec la règle.`, `דגם 4: ${many}. דגם 5: ${many + by}. הוא גדל לפי הכלל.`)
        : t(lang, 'This is pattern 3. Tap the water to make pattern 4.', 'Voici le motif 3. Touche l’eau pour faire le motif 4.', 'זה דגם 3. לחצו על המים כדי ליצור את דגם 4.')}
      say={full ? { kind: 'good', text: t(lang, `${by} new lanterns each time. The rule is add ${by}.`, `${by} nouvelles lanternes à chaque fois. La règle : ajoute ${by}.`, `${by} עששיות חדשות בכל פעם. הכלל: הוסיפו ${by}.`) }
        : miss ? { kind: 'miss', text: miss.kind === 'there' ? (go ? t(lang, 'There is a lantern here already. Two windows share it.', 'Il y a déjà une lanterne ici. Deux fenêtres la partagent.', 'כבר יש כאן עששית. היא משותפת לשני חלונות.') : t(lang, 'There is a lantern here already.', 'Il y a déjà une lanterne ici.', 'כבר יש כאן עששית.'))
          : miss.n > 1 ? t(lang, 'The white rings were new in pattern 3. Where do the next ones go?', 'Les cercles blancs étaient nouveaux dans le motif 3. Où vont les suivantes ?', 'העששיות בעיגול הלבן היו חדשות בדגם 3. איפה הבאות?') : t(lang, 'It floats away. Look at patterns 2 and 3: where did it grow?', 'Elle s’en va. Regarde les motifs 2 et 3 : où a-t-il grandi ?', 'היא שטה משם. הסתכלו על דגמים 2 ו-3: איפה הדגם גדל?') }
          : { kind: 'hint', text: go ? t(lang, 'Windows in a row. Tap where the new lanterns go.', 'Des fenêtres en rang. Touche où vont les nouvelles lanternes.', 'חלונות בשורה. לחצו איפה שהעששיות החדשות צריכות להיות.') : t(lang, 'Tap where the new lanterns go.', 'Touche où vont les nouvelles lanternes.', 'לחצו איפה שהעששיות החדשות צריכות להיות.') }}
      actions={grown && !go ? <Go icon={onward(lang)} onClick={() => { setGo(1); setPut([]); setGrown(false); setAway([]); setMiss(null) }}>{t(lang, 'Next pattern', 'Motif suivant', 'הדגם הבא')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const size = low ? 66 : upright ? 104 : 118
        const area = upright ? { l: 4, t: size / 1.5 + 44, r: box.w - 4, b: box.h - 6 } : { l: low ? 160 : 250, t: 4, r: box.w - (low ? 10 : 60), b: box.h - 6 }
        const view = grown ? fitView(around(pieces(g.kind, 5)), area, box, { max: 64, pad: 2.6 }) : fitView({ x0: g.x[0], x1: g.x[1], y0: g.y[0], y1: g.y[1] }, area, box, { pad: 0.15 })
        return (
          <River box={box} view={view} lanterns={lanterns} drift={away} spots={full ? [] : spots} onTap={tap} grid={!full} banks={grown ? (go ? 5 : 6.6) : null}
            rings={miss?.kind === 'off' && miss.n > 1 ? pieces(g.kind, 3).filter((p) => p.b === 3) : []} label={t(lang, 'Lanterns on the river', 'Des lanternes sur la rivière', 'עששיות על הנהר')}>
            <div className={`absolute ${upright ? 'inset-x-0 top-1 flex justify-center' : 'left-3 top-1/2 -translate-y-1/2 sm:left-5'}`}>
              <Strip column={!upright} low={low} size={size} name={(n) => (upright ? patternName(lang, n) : patternName(lang, n))} items={[1, 2, 3].map((n) => ({ n, list: pieces(g.kind, n).map((p) => ({ ...p, hue: g.hue })), count: term(first, by, n) }))} />
            </div>
          </River>
        )
      }}
    </Frame>
  )
}
