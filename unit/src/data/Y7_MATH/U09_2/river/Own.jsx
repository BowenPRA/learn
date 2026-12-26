// THE RIVER, SCREEN 4. The Workbook's "draw patterns to show this sequence": 2 lanterns, then add 4. Any shape is
// right, and the first line says so. Then the student's own pattern grows by itself to pattern 6.
import { useMemo, useRef, useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { OWN, around, grow, same, term, worth } from '../../../../utils/patternMarks.js'
import { PatternTable } from '../shapes.jsx'
import { fitView, note, run } from './camera.js'
import River from './River.jsx'

const LAST = 6
const SHOWN = { one: [{ x: 0, y: 0 }, { x: 1, y: 0 }], fresh: [{ x: -1, y: -1 }, { x: 2, y: -1 }, { x: -1, y: 1 }, { x: 2, y: 1 }] }
const id = (p) => `${p.x},${p.y}`

export function Own({ lang, done, data, onDone }) {
  const [one, setOne] = useState(done ? data?.one ?? SHOWN.one : [])
  const [fresh, setFresh] = useState(done ? data?.fresh ?? SHOWN.fresh : [])
  const [step, setStep] = useState(done ? 2 : 0) // 0 pattern 1 · 1 the new ones · 2 it grows
  const [n, setN] = useState(done ? LAST : 1)
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const mine = step ? fresh : one
  const want = step ? OWN.by : OWN.first
  const tap = (p) => {
    if (step === 2) return
    if (step && one.some((q) => same(p, q))) { setMiss({ kind: 'there' }); return }
    setMiss(null)
    const set = step ? setFresh : setOne
    if (mine.some((q) => same(p, q))) set(mine.filter((q) => !same(p, q)))
    else if (mine.length < 12) { note(mine.length + (step ? 3 : 0)); set([...mine, { x: p.x, y: p.y }]) }
  }
  const ready = () => {
    if (mine.length !== want) { misses.current += 1; setMiss({ kind: 'many', n: mine.length }); return }
    got.current += worth(misses.current); misses.current = 0; setMiss(null)
    if (!step) { setStep(1); return }
    setStep(2); setN(2)
    for (let k = 3; k <= LAST; k++) later((k - 2) * 900, () => { setN(k); run(4, later) })
    later((LAST - 2) * 900 + 300, () => onDone(got.current, { one, fresh }))
  }
  const c = useMemo(() => (one.length ? { x: Math.round(one.reduce((s, p) => s + p.x, 0) / one.length), y: Math.round(one.reduce((s, p) => s + p.y, 0) / one.length) } : { x: 0, y: 0 }), [one])
  const list = useMemo(() => (step === 2 ? grow(one, fresh, n, c) : [...one.map((p) => ({ ...p, b: 1 })), ...fresh.map((p) => ({ ...p, b: 2 }))]), [step, one, fresh, n, c])
  const k = miss?.n
  const end = step === 2 && n === LAST
  return (
    <Frame lang={lang} dark done={done}
      ask={step === 2 ? t(lang, 'Your pattern grows by your rule.', 'Ton motif grandit avec ta règle.', 'הדגם שלכם גדל לפי הכלל שלכם.')
        : step ? t(lang, 'The rule is add 4. Make pattern 2: any shape is right.', 'La règle : ajoute 4. Fais le motif 2 : toutes les formes sont justes.', 'הכלל: הוסיפו 4. צרו את דגם 2: כל צורה נכונה.') : t(lang, 'Make your own pattern 1 with 2 lanterns. Any shape is right.', 'Fais ton motif 1 avec 2 lanternes. Toutes les formes sont justes.', 'צרו דגם 1 משלכם עם 2 עששיות. כל צורה נכונה.')}
      say={end ? { kind: 'good', text: t(lang, '2, 6, 10, 14, 18, 22: add 4 each time.', '2, 6, 10, 14, 18, 22 : ajoute 4 à chaque fois.', '\u20662, 6, 10, 14, 18, 22\u2069: הוסיפו 4 בכל פעם.') }
        : miss?.kind === 'there' ? { kind: 'hint', text: t(lang, 'That one is from pattern 1: it stays. Add new ones beside it.', 'Celle-là vient du motif 1 : elle reste. Ajoutes-en de nouvelles.', 'זאת מדגם 1: היא נשארת. הוסיפו חדשות לידה.') }
          : miss ? { kind: 'miss', text: step ? (k === 2 ? t(lang, 'There are 4 lanterns now. Add 4 new ones: 2 + 4.', 'Il y a 4 lanternes maintenant. Ajoute 4 nouvelles : 2 + 4.', 'עכשיו יש 4 עששיות. הוסיפו 4 חדשות: \u20662 + 4\u2069.') : t(lang, `You added ${k}. The rule is add 4.`, `Tu en as ajouté ${k}. La règle : ajoute 4.`, `הוספתם ${k}. הכלל: הוסיפו 4.`)) : k < 2 ? t(lang, 'You have 1 lantern. Pattern 1 has 2.', 'Tu as 1 lanterne. Le motif 1 en a 2.', 'יש לכם עששית אחת. בדגם 1 יש 2.') : t(lang, `You have ${k}. Pattern 1 has 2 lanterns. Tap a lantern to take it back.`, `Tu en as ${k}. Le motif 1 a 2 lanternes. Touche une lanterne pour la reprendre.`, `יש לכם ${k}. בדגם 1 יש 2 עששיות. לחצו על עששית כדי להוריד אותה.`) }
            : { kind: 'hint', text: step === 2 ? t(lang, 'Watch it grow.', 'Regarde-le grandir.', 'הסתכלו איך הוא גדל.') : !mine.length ? t(lang, 'Tap the water anywhere.', 'Touche l’eau où tu veux.', 'לחצו על המים, איפה שרוצים.') : step ? t(lang, 'When pattern 2 is finished, press Ready.', 'Quand le motif 2 est fini, appuie sur Prêt.', 'כשדגם 2 גמור, לחצו על מוכן.') : t(lang, 'When pattern 1 is finished, press Ready.', 'Quand le motif 1 est fini, appuie sur Prêt.', 'כשדגם 1 גמור, לחצו על מוכן.') }}
      actions={step < 2 ? <Go icon={step ? Sparkles : Check} disabled={!mine.length} onClick={ready}>{t(lang, 'Ready', 'Prêt', 'מוכן')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const row = low ? 32 : upright ? 46 : 50
        const table = !low || step === 2 // a phone on its side: the water needs the room while they tap
        const area = { l: 4, t: 2, r: box.w - 4, b: box.h - (table ? row * 2 + (low ? 10 : 24) : 4) }
        const [rx, ry] = upright ? [3, 4] : low ? [6, 2] : [6, 3]
        const grid = { x0: -rx, x1: rx, y0: -ry, y1: ry }
        const view = step === 2 ? fitView(around(list), area, box, { max: 62, pad: 2.4 }) : fitView(grid, area, box, { pad: 0.1, max: 76 })
        return (
          <Water box={box} view={view} list={list} grid={grid} open={step < 2} onTap={tap} lang={lang}>
            {table && <div className="absolute inset-x-0 flex justify-center" style={{ bottom: low ? 2 : 8 }}>
              <PatternTable lang={lang} width={Math.min(box.w - 12, 760)} row={row} label={['Lanterns', 'Lanternes', 'עששיות']}
                under={Array.from({ length: LAST }, (_, i) => ({ v: term(OWN.first, OWN.by, i + 1), state: i === 0 ? 'given' : step === 2 && i < n ? 'right' : 'wait' }))} />
            </div>}
          </Water>
        )
      }}
    </Frame>
  )
}

function Water({ box, view, list, grid, open, onTap, lang, children }) {
  const name = t(lang, 'a place on the water', 'une place sur l’eau', 'מקום על המים')
  const { x0, x1, y0, y1 } = grid
  const spots = useMemo(() => { const l = []; if (open) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) l.push({ x, y, name }); return l }, [open, x0, x1, y0, y1, name])
  const lanterns = useMemo(() => list.map((p) => ({ x: p.x, y: p.y, id: id(p), hue: p.b === 1 ? 'yellow' : p.b % 2 ? 'violet' : 'pink', delay: p.b > 2 ? 120 : 0 })), [list])
  return <River box={box} view={view} lanterns={lanterns} spots={spots} onTap={onTap} grid={open} label={t(lang, 'Your lanterns on the river', 'Tes lanternes sur la rivière', 'העששיות שלכם על הנהר')}>{children}</River>
}
