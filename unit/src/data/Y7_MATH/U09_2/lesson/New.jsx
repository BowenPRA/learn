// SCREEN 3. What is new in pattern 3? The student taps the new pieces themselves, and the number of taps
// is the rule. First a star of dots, then a bridge, where a leg is shared. A piece that was there
// already shows itself: pattern 2 lights up inside pattern 3.
import { useRef, useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { SHAPES, around, pieces, worth } from '../../../../utils/patternMarks.js'
import { U, onward } from '../looks.js'
import { Shape } from '../shapes.jsx'
import { patternName } from '../words.js'

const GOES = [{ kind: 'star', k: 'dot' }, { kind: 'bridge', k: 'sq' }]

export function New({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [found, setFound] = useState([]) // places in the list of pattern 3
  const [miss, setMiss] = useState(0)
  const misses = useRef(0)
  const got = useRef(0)
  const { kind, k } = GOES[go]
  const { first, by } = SHAPES[kind]
  const all = found.length === by || (done && !found.length && go === 1)
  const p3 = pieces(kind, 3)
  const tap = (p) => {
    if (all) return
    if (p.b < 3) { misses.current += 1; setMiss(misses.current); return }
    const i = p3.findIndex((q) => q.x === p.x && q.y === p.y)
    if (found.includes(i)) return
    setMiss(0); setFound([...found, i])
    if (found.length === by - 1) { got.current += worth(misses.current); misses.current = 0; if (go === 1) onDone(got.current) }
  }
  const dots = kind === 'star'
  const isNew = (p) => all ? p.b === 3 : found.includes(p3.findIndex((q) => q.x === p.x && q.y === p.y))
  return (
    <Frame lang={lang} done={done || (all && go === 1)}
      ask={t(lang, 'Tap everything that is new in pattern 3.', 'Touche tout ce qui est nouveau dans le motif 3.', 'לחצו על כל מה שחדש בדגם 3.')}
      say={all ? { kind: 'good', text: dots ? t(lang, '6 new dots. The rule is add 6.', '6 nouveaux points. La règle : ajoute 6.', '6 נקודות חדשות. הכלל: הוסיפו 6.') : t(lang, '5 new squares. The rule is add 5.', '5 nouveaux carrés. La règle : ajoute 5.', '5 ריבועים חדשים. הכלל: הוסיפו 5.') }
        : miss ? { kind: 'miss', text: dots ? t(lang, 'That dot is in pattern 2 already.', 'Ce point est déjà dans le motif 2.', 'הנקודה הזאת כבר נמצאת בדגם 2.') : t(lang, 'That square is in pattern 2 already.', 'Ce carré est déjà dans le motif 2.', 'הריבוע הזה כבר נמצא בדגם 2.') }
          : { kind: 'hint', text: dots ? t(lang, 'Compare patterns 2 and 3. Tap the new dots.', 'Compare les motifs 2 et 3. Touche les nouveaux points.', 'השוו בין דגמים 2 ו-3. לחצו על הנקודות החדשות.') : t(lang, 'Now a bridge. Tap the new squares.', 'Maintenant, un pont. Touche les nouveaux carrés.', 'עכשיו גשר. לחצו על הריבועים החדשים.') }}
      actions={all && go === 0 && !done ? <Go icon={onward(lang)} onClick={() => { setGo(1); setFound([]); setMiss(0) }}>{t(lang, 'Next pattern', 'Motif suivant', 'הדגם הבא')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const row = low ? 0 : Math.min(120, box.h * 0.23)
        const sizes = [1, 2, 3].map((n) => { const a = around(pieces(kind, n)); return { ...a, h: Math.max(a.h, 1) } })
        const tall = sizes[2].h
        const label = low ? 20 : 30
        const wide = sizes.reduce((s, a) => s + a.w, 0)
        // one scale for all three, so the pattern is seen to grow; on a phone pattern 3 has its own line
        const u = upright ? Math.min(74, (box.w - 24) / (sizes[2].w + 0.4), (box.w - 52) / (sizes[0].w + sizes[1].w + 0.6), (box.h - row - 2 * label - 34) / (sizes[1].h + tall + 0.4)) : Math.min(96, (box.w - 60) / (wide + 3.2), (box.h - row - label - 26) / (tall + 0.3))
        const card = (n) => {
          const a = sizes[n - 1]
          const h = upright && n < 3 ? sizes[1].h : tall
          return (
            <div key={n} className="flex shrink-0 flex-col items-center">
              <svg width={(a.w + 0.3) * u} height={(h + 0.3) * u} viewBox={`${(a.x0 - 0.15) * U} ${(kind === 'star' ? -h / 2 + 0.35 : a.y1 - h + 0.85) * U} ${(a.w + 0.3) * U} ${(h + 0.3) * U}`} role={n === 3 ? 'group' : 'img'} aria-label={patternName(lang, n)}>
                <Shape list={pieces(kind, n)} k={k} on={n === 3 && !all ? tap : undefined} name={dots ? t(lang, 'a dot', 'un point', 'נקודה') : t(lang, 'a square', 'un carré', 'ריבוע')}
                  look={(p) => (n === 3 ? (isNew(p) ? 'green' : miss && p.b < 3 ? 'purple' : k) : n === 2 && miss ? 'purple' : k)} />
              </svg>
              <span dir={lang === 'he' ? 'rtl' : undefined} className="flex items-center font-black text-slate-600 dark:text-slate-300" style={{ height: label, fontSize: low ? 13 : 18 }}>{patternName(lang, n)}</span>
            </div>
          )
        }
        const count = first + by + found.length
        return (
          <div dir="ltr" className="flex h-full flex-col items-center justify-evenly">
            {upright ? <><div className="flex items-end gap-7">{card(1)}{card(2)}</div>{card(3)}</> : <div className="flex items-end justify-center" style={{ gap: u * 0.9 }}>{[1, 2, 3].map(card)}</div>}
            {row > 0 && <NumberRow lang={lang} width={box.w * 0.8} most={row / 1.6} gap={0.8}
              items={[{ v: first }, { v: first + by }, { v: all ? first + 2 * by : found.length ? count : '', state: all ? 'right' : found.length ? 'picked' : 'wait' }]}
              arrows={[0, 1].map(() => ({ text: `+\u00a0${by}`, state: all ? 'right' : 'off' }))} />}
          </div>
        )
      }}
    </Frame>
  )
}
