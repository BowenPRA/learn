// THE RIVER, SCREEN 3. How many lanterns does pattern 10 need? The boat brings exactly the number the student
// writes, and they float to their places: too few leave dark places, too many drift away. Patterns 1 to 3
// lie on the water and stand in the table. Yellow, then red (two kinds in one table, as in the Workbook),
// then a star of which pattern 5 is known: pattern 10 is not double pattern 5.
import { useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { LOADS, SHAPES, around, loadMark, middles, pieces, term, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { PatternTable } from '../shapes.jsx'
import { CHECK, PRESS_CHECK, patternName } from '../words.js'
import { fitView, note, run, spotAt } from './camera.js'
import River from './River.jsx'

const YELLOW = ['Yellow', 'Jaunes', 'צהובות']
const RED = ['Red', 'Rouges', 'אדומות']
const ALL = ['Lanterns', 'Lanternes', 'עששיות']
const NONE = []
const tint = (hue) => (p) => ({ ...p, hue })
const windowsOf = (n) => [...pieces('windows', n).map(tint('red')), ...middles(n).map(tint('yellow'))]
const burstOf = (n) => pieces('burst', n).map(tint('yellow'))

export function Boat({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 2 : 0)
  const [sent, setSent] = useState(done ? LOADS[2].want : null) // what the boat brought last
  const [ok, setOk] = useState(done)
  const [tries, setTries] = useState(0)
  const got = useRef(0)
  const { later } = useLater()
  const load = LOADS[go]
  const slot = useTyped({
    want: ok ? null : load.want,
    onRight: () => { got.current += worth(tries); setSent(load.want); setOk(true); run(8, later); if (go === 2) onDone(got.current) },
    onMiss: (v) => { setTries(tries + 1); setSent(v); note(2) },
  })
  const next = () => { setGo(go + 1); setSent(null); setOk(false); setTries(0) }
  const by = sent == null ? 0 : Math.abs(sent - load.want)
  const few = sent != null && sent < load.want
  const how = few ? t(lang, `${by} dark ${by === 1 ? 'place' : 'places'}.`, `${by} ${by === 1 ? 'place sombre' : 'places sombres'}.`, `${by} מקומות חשוכים.`) : t(lang, `${by} too many.`, `${by} de trop.`, `${by} יותר מדי.`)
  const WHY = sent != null && !ok && {
    all: t(lang, 'The windows share lanterns.', 'Les fenêtres partagent des lanternes.', 'לחלונות יש עששיות משותפות.'),
    jump: t(lang, 'From pattern 1 to pattern 10 there are 9 jumps.', 'Du motif 1 au motif 10, il y a 9 sauts.', 'מדגם 1 עד דגם 10 יש 9 קפיצות.'),
    first: t(lang, 'Do not forget the lanterns of pattern 1.', 'N’oublie pas les lanternes du motif 1.', 'אל תשכחו את העששיות של דגם 1.'),
    double: t(lang, 'Pattern 10 is not double pattern 5.', 'Le motif 10 n’est pas le double du motif 5.', 'דגם 10 הוא לא כפול מדגם 5.'),
    other: load.id === 'yellow' ? t(lang, 'Every window has 1 yellow lantern.', 'Chaque fenêtre a 1 lanterne jaune.', 'בכל חלון יש עששית צהובה אחת.')
      : tries > 1 ? t(lang, `${SHAPES[load.kind].first} in pattern 1, then 9 jumps of ${SHAPES[load.kind].by}.`, `${SHAPES[load.kind].first} dans le motif 1, puis 9 sauts de ${SHAPES[load.kind].by}.`, `${SHAPES[load.kind].first} בדגם 1, ואז 9 קפיצות של ${SHAPES[load.kind].by}.`) : t(lang, 'Pattern 1 + jumps × rule.', 'Motif 1 + sauts × règle.', 'דגם 1 + קפיצות × כלל.'),
  }[loadMark(load, sent)]
  return (
    <Frame lang={lang} dark done={done || (ok && go === 2)}
      ask={ok ? (go === 2 ? t(lang, '1 + 9 × 8 = 73. The whole river is alight.', '1 + 9 × 8 = 73. Toute la rivière est allumée.', '\u20661 + 9 × 8 = 73\u2069. כל הנהר מואר.') : go ? t(lang, '8 + 9 × 5 = 53 red, and 10 yellow: 63 lanterns.', '8 + 9 × 5 = 53 rouges, et 10 jaunes : 63 lanternes.', '\u20668 + 9 × 5 = 53\u2069 אדומות, ועוד 10 צהובות: 63 עששיות.') : t(lang, 'Pattern 10 has 10 windows: 10 yellow lanterns.', 'Le motif 10 a 10 fenêtres : 10 lanternes jaunes.', 'בדגם 10 יש 10 חלונות: 10 עששיות צהובות.'))
        : go === 2 ? t(lang, 'Pattern 5 has 33 lanterns. How many does pattern 10 need?', 'Le motif 5 a 33 lanternes. Combien pour le motif 10 ?', 'בדגם 5 יש 33 עששיות. כמה צריך לדגם 10?')
          : go ? t(lang, 'How many red lanterns does pattern 10 need?', 'Combien de lanternes rouges pour le motif 10 ?', 'כמה עששיות אדומות צריך לדגם 10?') : t(lang, 'How many yellow lanterns does pattern 10 need?', 'Combien de lanternes jaunes pour le motif 10 ?', 'כמה עששיות צהובות צריך לדגם 10?')}
      say={ok ? { kind: 'good', text: go === 0 ? t(lang, 'One in each window: add 1.', 'Une dans chaque fenêtre : ajoute 1.', 'אחת בכל חלון: הוסיפו 1.') : go === 1 ? t(lang, 'Every lantern has its place.', 'Chaque lanterne a sa place.', 'לכל עששית יש מקום.') : t(lang, 'Pattern 1 + jumps × rule.', 'Motif 1 + sauts × règle.', 'דגם 1 + קפיצות × כלל.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
          : sent != null && !slot.value ? { kind: 'miss', text: `${how} ${WHY}` }
            : { kind: 'hint', text: t(lang, 'Write the number under 10. The boat brings that many.', 'Écris le nombre sous 10. Le bateau en apporte autant.', 'כתבו את המספר מתחת ל-10. הסירה תביא בדיוק כמה שכתבתם.') }}
      actions={!ok ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{pick3(lang, CHECK)}</Go> : go < 2 ? <Go icon={onward(lang)} onClick={next}>{go ? t(lang, 'Next pattern', 'Motif suivant', 'הדגם הבא') : t(lang, 'Now the red ones', 'Et les rouges', 'עכשיו האדומות')}</Go> : null}>
      {(box) => <Water box={box} go={go} sent={sent} ok={ok} tries={tries} slot={slot} lang={lang} />}
    </Frame>
  )
}

function Water({ box, go, sent, ok, tries, slot, lang }) {
  const upright = box.w < box.h * 1.05
  const low = box.h < 280
  const load = LOADS[go]
  const star = go === 2
  const typing = !ok && !!slot.value
  const showing = sent != null && !typing // the boat's work is on the water; else patterns 1 to 3
  const row = low ? 34 : upright ? 46 : 52
  const table = row * (star ? 2 : 3) + 16
  const top = 4
  const water = { l: 6, t: top, r: box.w - 6, b: box.h - table - (low ? 4 : 14) }
  // patterns 1, 2, 3 (and 5 of the star) beside each other, on a phone the big one under them
  const few = useMemo(() => {
    const list = (star ? [1, 2, 3, 5] : [1, 2, 3]).map((n) => ({ n, l: (star ? burstOf : windowsOf)(n) }))
    let x = 0
    return list.map(({ n, l }) => {
      const a = around(l)
      const below = star && upright && n === 5
      const dx = below ? 4.5 - (a.x0 + a.x1) / 2 - 0.5 : x - a.x0
      const dy = below ? 9 : star ? 0 : -1
      if (!below) x += a.w + 2
      return { n, l: l.map((p) => ({ ...p, x: p.x + dx, y: p.y + dy })), mid: { x: (a.x0 + a.x1) / 2 + dx, y: a.y1 + dy } }
    })
  }, [star, upright])
  const all = around(few.flatMap((f) => f.l))
  const big = useMemo(() => (star ? burstOf(10) : windowsOf(10)), [star])
  const whole = around(big)
  const label = low ? 0.4 : 1.4
  const view = showing ? fitView(whole, water, box, { max: 60, pad: star ? 1.6 : 2 }) : fitView({ ...all, y1: all.y1 + label }, water, box, { max: 62, pad: 0.8 })
  // the boat waits beside the star, or below the row of windows
  const dock = star ? view.oy + (upright ? 2.5 * view.cell : 0) : Math.min(water.b - 24, view.oy + Math.max(2.9 * view.cell, 64))
  const port = [Math.min(90, box.w * 0.14), dock]
  const { lanterns, dark, drift } = useMemo(() => {
    if (!showing) return { lanterns: few.flatMap((f) => f.l.map((p) => ({ ...p, id: `f${go > 1}${f.n}:${p.x},${p.y}` }))), dark: [], drift: [] }
    // what this load is asked for, pattern by pattern; the yellow ones are there while the red come
    const mine = big.filter((p) => star || p.hue === load.id).sort((p, q) => p.b - q.b)
    const there = star || go === 0 ? [] : big.filter((p) => p.hue === 'yellow')
    const wait = Math.min(28, 1500 / Math.max(1, mine.length))
    const hue = load.id === 'red' ? 'red' : 'yellow'
    return {
      lanterns: [...there.map((p) => ({ ...p, id: `y${p.x},${p.y}` })), ...mine.slice(0, Math.max(0, sent)).map((p, i) => ({ ...p, id: `s${tries}${ok}${p.x},${p.y}`, from: port, delay: 500 + i * wait }))],
      dark: mine.slice(Math.max(0, sent)),
      drift: Array.from({ length: Math.min(36, Math.max(0, sent - mine.length)) }, (_, i) => ({ id: `d${tries}${i}`, x: 0, y: i, hue, from: port, delay: 1700 + i * 70, fall: ((i * 37) % 50) - 25, stay: true })),
    }
  }, [showing, sent, ok, tries, go, few, big, star]) // eslint-disable-line react-hooks/exhaustive-deps
  const heads = low || upright ? [1, 2, 3, star ? 5 : '…', 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const cells = (first, by, state) => heads.map((n) => ({ v: n === '…' ? '…' : term(first, by, n), state: n === '…' || n <= 3 || (star && n === 5) ? 'given' : n === 10 ? state : 'wait' }))
  const red = SHAPES.windows
  return (
    <River box={box} view={view} lanterns={lanterns} dark={dark} drift={drift} boat={showing ? { hue: load.id === 'red' ? 'red' : 'yellow', y: dock } : null} ghost={showing && go === 0 ? pieces('windows', 10) : NONE} banks={showing ? (star ? 10.4 : null) : null} lit={ok}
      label={t(lang, 'Lanterns on the river', 'Des lanternes sur la rivière', 'עששיות על הנהר')}>
      {!showing && !low && few.map((f) => { const at = spotAt(view, f.mid.x, f.mid.y + 0.55); return <span key={f.n} dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-sm font-black leading-none text-white sm:text-lg" style={{ left: at.left, top: at.top + 2 }}>{patternName(lang, f.n)}</span> })}
      <div className="absolute inset-x-0 flex justify-center" style={{ bottom: low ? 2 : 8 }}>
        <PatternTable lang={lang} width={Math.min(box.w - 12, 980)} row={row} heads={heads} typing={slot}
          label={star ? ALL : YELLOW} under={star ? cells(1, 8, ok ? 'right' : 'ask') : cells(1, 1, go ? 'given' : ok ? 'right' : 'ask')}
          more={star ? null : { label: RED, under: cells(red.first, red.by, go ? (ok ? 'right' : 'ask') : 'wait') }} />
      </div>
    </River>
  )
}
