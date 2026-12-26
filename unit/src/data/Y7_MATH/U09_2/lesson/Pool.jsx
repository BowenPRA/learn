// SCREEN 4. Bruno's pool gets bigger, with one row of tiles all round it. The numbers of patterns 1, 2 and 3
// are in the table; the student writes 4 and 5, and the number lays the tiles. Four sides without
// the corners leak; too few leave a gap; too many are left in a heap.
import { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { BRUNO, LOOKS as DOGS, dogHead } from '../../../../../../classroom/src/lib/dogs.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { poolMark, poolRing, poolTiles, worth } from '../../../../utils/patternMarks.js'
import { Moves, PatternTable } from '../shapes.jsx'
import { CHECK, PRESS_CHECK } from '../words.js'

const TILES = ['Number of tiles', 'Nombre de carreaux', 'מספר האריחים']
const SWIM = [[0.3, 0.36, BRUNO], [0.7, 0.3, DOGS.whitePoodle], [0.36, 0.74, DOGS.harness], [0.73, 0.7, DOGS.brownPoodle]]

/** The pool of pattern n from above. `laid`: how many tiles; `mark` what poolMark says of them. */
export function PoolView({ n, size, mark, dogs = false, plain = false }) {
  const s = 2 * n + 2
  const ring = poolRing(n)
  const kind = mark?.kind
  const shown = !mark ? [] : kind === 'corners' ? ring.filter((p) => !p.corner) : kind === 'less' ? ring.slice(0, Math.max(0, ring.length - mark.by)) : ring
  const open = !mark ? [] : ring.filter((p) => !shown.includes(p))
  const pad = plain ? 0.1 : 1.1
  const look = kind === 'right' ? ['#3d7a1c', '#24500e'] : ['#e4e9ee', '#5d6c7b']
  const heap = kind === 'more' ? Math.min(mark.by, 14) : 0
  return (
    <svg width={size} height={size} viewBox={`${-pad} ${-pad} ${s + 2 * pad} ${s + 2 * pad}`} className="shrink-0" aria-hidden="true">
      {!plain && <rect x={-pad} y={-pad} width={s + 2 * pad} height={s + 2 * pad} rx="0.5" fill="#cfe3b4" />}
      <rect x="0.92" y="0.92" width={2 * n + 0.16} height={2 * n + 0.16} fill="#5fb7dc" />
      {!plain && Array.from({ length: n * 2 }, (_, i) => <path key={i} d={`M${1.3 + ((i * 2.7) % (2 * n - 1.6))} ${1.6 + i}q.35 -.24 .7 0t.7 0`} fill="none" stroke="#a5dbf0" strokeWidth="0.13" strokeLinecap="round" />)}
      {dogs && SWIM.map(([x, y, who], i) => <g key={i}><ellipse cx={1 + x * 2 * n} cy={1 + y * 2 * n + 0.78} rx="1.15" ry="0.34" fill="none" stroke="#e0f4fc" strokeWidth="0.12" /><g dangerouslySetInnerHTML={{ __html: `<g transform="translate(${1 + x * 2 * n} ${1 + y * 2 * n}) scale(0.0315)">${dogHead(0, 0, 1, who)}</g>` }} /></g>)}
      {open.slice(0, 60).map((p, i) => (
        <g key={`o${i}`}>
          {(p.corner || i % 2 === 0) && <g className="u92" style={{ animation: `u92-leak 1s ease-out ${300 + i * 60}ms both` }}><ellipse cx={p.x + 0.5 + (p.x === 0 ? -0.35 : p.x === s - 1 ? 0.35 : 0)} cy={p.y + 0.5 + (p.y === 0 ? -0.35 : p.y === s - 1 ? 0.35 : 0)} rx="0.95" ry="0.85" fill="#5fb7dc" /></g>}
          <rect x={p.x + 0.08} y={p.y + 0.08} width="0.84" height="0.84" rx="0.1" fill="none" stroke="#d9482b" strokeWidth="0.13" strokeDasharray="0.24 0.16" />
        </g>
      ))}
      {shown.map((p, i) => <rect key={`t${i}`} x={p.x + 0.04} y={p.y + 0.04} width="0.92" height="0.92" rx="0.12" fill={look[0]} stroke={look[1]} strokeWidth="0.08" className={plain ? '' : 'animate-in fade-in zoom-in-50'} style={plain ? undefined : { transformBox: 'fill-box', transformOrigin: 'center', animationDuration: '200ms', animationDelay: `${i * 22}ms`, animationFillMode: 'both' }} />)}
      {Array.from({ length: heap }, (_, i) => <rect key={`h${i}`} x={s - 0.9 - (i % 7) * 0.62} y={s - 0.12 - Math.floor(i / 7) * 0.4 + (i % 2) * 0.1} width="0.92" height="0.92" rx="0.12" fill="#f3b8a8" stroke="#8f2410" strokeWidth="0.08" transform={`rotate(${(i * 37) % 50 - 25} ${s - 0.2 - (i % 7) * 0.62} ${s + 0.4})`} />)}
    </svg>
  )
}

export function Pool({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 6 : 4) // the pattern being written; 6 when both are right
  const [laid, setLaid] = useState(null) // a wrong number: { v, ...mark, tries }
  const misses = useRef(0)
  const got = useRef(0)
  const end = n === 6
  const slot = useTyped({
    want: end ? null : poolTiles(n),
    onRight: () => { got.current += worth(misses.current); misses.current = 0; setLaid(null); setN(n + 1); if (n === 5) onDone(got.current) },
    onMiss: (v) => { misses.current += 1; setLaid({ v, ...poolMark(n, v), tries: misses.current }) },
  })
  const [a, b] = [poolTiles(n - 2), poolTiles(n - 1)]
  const WHY = laid && {
    corners: t(lang, 'The 4 corners are open. The water runs out.', 'Les 4 coins sont ouverts. L’eau s’en va.', '4 הפינות פתוחות. המים בורחים.'),
    less: laid.tries > 1 ? t(lang, `From ${a} to ${b} is 8 more. Do the same from ${b}.`, `De ${a} à ${b}, c’est 8 de plus. Fais pareil à partir de ${b}.`, `מ-${a} ל-${b} יש עוד 8. עשו אותו דבר מ-${b}.`) : t(lang, 'Not enough tiles. Look at the table: how many more each time?', 'Pas assez de carreaux. Regarde le tableau : combien de plus à chaque fois ?', 'אין מספיק אריחים. הסתכלו בטבלה: כמה מוסיפים בכל פעם?'),
    more: laid.tries > 1 ? t(lang, `From ${a} to ${b} is 8 more. Do the same from ${b}.`, `De ${a} à ${b}, c’est 8 de plus. Fais pareil à partir de ${b}.`, `מ-${a} ל-${b} יש עוד 8. עשו אותו דבר מ-${b}.`) : t(lang, 'Too many tiles. Look at the table: how many more each time?', 'Trop de carreaux. Regarde le tableau : combien de plus à chaque fois ?', 'יותר מדי אריחים. הסתכלו בטבלה: כמה מוסיפים בכל פעם?'),
  }[laid.kind]
  const fine = !end && n === 5 && !laid // pattern 4 has just come right
  return (
    <Frame lang={lang} done={done || end}
      ask={end ? t(lang, 'The table tells you, and you did not draw it.', 'Le tableau te le dit, sans dessiner.', 'הטבלה אומרת לכם, בלי לצייר.') : t(lang, `How many tiles are in pattern ${n}?`, `Combien de carreaux dans le motif ${n} ?`, `כמה אריחים יש בדגם ${n}?`)}
      sub={end ? null : t(lang, 'Tiles go around Bruno’s pool. The pool gets bigger each time.', 'Des carreaux entourent la piscine de Bruno. Elle grandit à chaque fois.', 'אריחים מקיפים את הבריכה של ברונו. הבריכה גדלה בכל פעם.')}
      say={end ? { kind: 'good', text: t(lang, '8 more each time: 2 on each side.', '8 de plus à chaque fois : 2 de chaque côté.', 'עוד 8 בכל פעם: 2 בכל צד.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
          : laid ? { kind: 'miss', text: WHY }
            : fine ? { kind: 'good', text: t(lang, 'The pool is closed. Now write the number for pattern 5.', 'La piscine est fermée. Écris maintenant le nombre du motif 5.', 'הבריכה סגורה. עכשיו כתבו את המספר של דגם 5.') }
              : { kind: 'hint', text: t(lang, 'Look at the table. Write the number for pattern 4.', 'Regarde le tableau. Écris le nombre du motif 4.', 'הסתכלו בטבלה. כתבו את המספר של דגם 4.') }}
      actions={end ? null : <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{pick3(lang, CHECK)}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const tw = upright ? box.w - 16 : Math.min(box.w * 0.6, 760)
        const mid = low ? 0 : upright ? Math.min(76, box.h * 0.14) : Math.min(140, box.h * 0.28)
        const row = low ? 52 : upright ? 58 : 72
        const pool = Math.min(upright ? box.w - 24 : box.w * 0.36, box.h - (upright ? 2 * row + mid + 40 : 24), 470)
        // while pattern 5 waits for its number, pattern 4 stays, closed, until something is written
        const view = end ? { n: 5, mark: { kind: 'right' } } : fine && !slot.value ? { n: 4, mark: { kind: 'right' } } : { n, mark: laid }
        return (
          <div dir="ltr" className={`flex h-full items-center justify-evenly ${upright ? 'flex-col' : ''}`}>
            <Moves />
            <PoolView key={`${view.n}${laid?.tries ?? ''}${view.mark?.kind ?? ''}`} n={view.n} size={pool} mark={view.mark} dogs />
            <PatternTable lang={lang} width={tw} row={row} label={TILES} typing={slot} mid={mid} midLook="bg-[#cfe3b4]"
              picture={(k, w) => (k < 4 || k < n ? <span className="flex h-full w-full items-center justify-center"><PoolView n={k} size={Math.min(w - 4, mid - 8) * ((2 * k + 2) / 12)} mark={{ kind: k > 3 ? 'right' : 'given' }} plain /></span> : null)}
              under={[1, 2, 3, 4, 5].map((k) => ({ v: poolTiles(k), state: k < 4 ? 'given' : k < n ? 'right' : k === n ? 'ask' : 'wait' }))} />
          </div>
        )
      }}
    </Frame>
  )
}
