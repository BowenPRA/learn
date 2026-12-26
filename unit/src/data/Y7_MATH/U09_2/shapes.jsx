// THE DRAWINGS OF 9.2'S LESSON: a pattern drawn piece by piece with the classroom deck's own pieces
// (`Piece`, 40 units to a square), and the table a pattern is put in.
//
//   <Shape list dot tone />   pieces at { x, y, b }, in units of 40. `tone(p)` gives a piece's look
//   <PatternTable />          pattern numbers on top, how many under them, and a picture between
//   <Moves />                 the movements the screens use (a pen that rolls off, a hop, a leak)
import { Piece } from '../../../../../classroom/content/y7-math/U09_2/pattern.jsx'
import { Slot } from '../../../components/scenes/NumberRow.jsx'
import { pick3, t } from '../../../components/scenes/kit.js'
import { LOOKS, U } from './looks.js'
import { PATTERN_NUMBER } from './words.js'

/** `on(p)` makes a piece a button; `look(p)` one of LOOKS, or null to leave it out. */
export function Shape({ list, k = 'sq', look, on, name, id = 'p' }) {
  return list.map((p, i) => {
    const c = look ? look(p) : k
    if (!c) return null
    const art = <Piece p={{ ...p, k }} c={LOOKS[c]} />
    if (!on) return <g key={i}>{art}</g>
    return (
      <g key={i} role="button" tabIndex={0} aria-label={name} data-p={`${id}${i}`} onClick={() => on(p)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on(p) } }} className="cursor-pointer outline-none">
        <rect x={p.x * U - 1} y={p.y * U - 1} width={U + 2} height={U + 2} fill="transparent" />
        <g className={c === 'green' ? 'animate-in zoom-in-75 duration-200' : ''} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>{art}</g>
      </g>
    )
  })
}

const CELL = {
  given: 'bg-white text-slate-900', wait: 'bg-white text-transparent', ask: 'bg-[#fdf1e3] text-slate-900 ring-[3px] ring-inset ring-[#c25e12]',
  right: 'bg-[#3d7a1c] text-white', wrong: 'bg-[#fdeae5] text-[#8f2410]',
}
/**
 * `under`: [{ v, state }], one for each pattern; `label` what is counted; `row` how tall a row is;
 * `mid` how tall the picture row is and `picture(n, width)` what is in it. `onTap(row, n)` makes every
 * number a button ('top', 'dogs', 'under'); `tops` marks the numbers on top the same way. `heads`: other
 * pattern numbers than 1, 2, 3, …; `more`: a second row, { label, under }.
 */
export function PatternTable({ lang, width, row, label, under, more, heads, tops = [], mid = 0, picture, midLook = '', onTap, typing, className = '' }) {
  const n = under.length
  const name = Math.round(Math.min(190, Math.max(86, width * 0.2)))
  const w = Math.floor((width - name) / n)
  const size = Math.min(row * 0.62, w * 0.5, 44)
  const words = Math.min(22, name * 0.155, row * 0.36)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const head = (words3, h) => <span dir={rtl} className="flex shrink-0 items-center justify-center bg-slate-200 px-2 text-center font-black leading-[1.1] text-slate-900" style={{ width: name, height: h, fontSize: words }}>{pick3(lang, words3)}</span>
  const line = 'flex border-t-[3px] border-slate-500'
  const box = (which, i, v, state = 'given') => {
    const look = `flex shrink-0 items-center justify-center border-l-[3px] border-slate-500 font-black tabular-nums leading-none ${which === 'top' && state === 'given' ? 'bg-slate-100 text-slate-900' : CELL[state]}`
    const style = { width: w, height: row, fontSize: size }
    if (state === 'ask' && typing) return <Slot key={i} typing={typing} lang={lang} size={size} className={`${look} scene-ready`} style={style} />
    if (onTap && state === 'given') return <button key={i} type="button" data-cell={`${which}${i + 1}`} onClick={() => onTap(which, i + 1)} aria-label={which === 'top' ? `${pick3(lang, PATTERN_NUMBER)} ${v}` : `${pick3(lang, label)} ${v}`} className={`${look} hover:bg-[#e3f5fe] active:bg-[#bde7fb]`} style={style}>{v}</button>
    return <span key={i} className={`${look} ${state === 'right' ? 'animate-in fade-in duration-300' : ''}`} style={style}>{state === 'wait' ? '' : v}</span>
  }
  return (
    <div dir="ltr" className={`shrink-0 select-none overflow-hidden rounded-xl border-[3px] border-t-0 border-slate-500 ${className}`} style={{ width: name + w * n + 6 }}>
      <div className={line}>{head(PATTERN_NUMBER, row)}{under.map((_, i) => box('top', i, heads ? heads[i] : i + 1, tops[i]))}</div>
      {mid > 0 && (
        <div className={line} style={{ height: mid }}>
          <span className="shrink-0 bg-slate-200" style={{ width: name }} />
          {under.map((_, i) => {
            const look = `relative flex shrink-0 items-end justify-center overflow-hidden border-l-[3px] border-slate-500 ${midLook}`
            return onTap ? <button key={i} type="button" data-cell={`dogs${i + 1}`} onClick={() => onTap('dogs', i + 1)} aria-label={t(lang, `Picture ${i + 1}`, `Dessin ${i + 1}`, `ציור ${i + 1}`)} className={look} style={{ width: w }}>{picture(i + 1, w - 3)}</button>
              : <span key={i} className={look} style={{ width: w }}>{picture(i + 1, w - 3)}</span>
          })}
        </div>
      )}
      <div className={line}>{head(label, row)}{under.map((x, i) => box('under', i, x.v, x.state))}</div>
      {more && <div className={line}>{head(more.label, row)}{more.under.map((x, i) => box('more', i, x.v, x.state))}</div>}
    </div>
  )
}

/** Movements, as plain CSS: gone when the student's device asks for less movement. */
export const Moves = () => (
  <style>{`
@keyframes u92-roll { 0%, 30% { transform: translate(0, 0) rotate(0) } 100% { transform: translate(var(--dx, 14px), var(--dy, 58px)) rotate(84deg) } }
@keyframes u92-in { from { transform: translate(60px, 46px) rotate(40deg); opacity: 0 } to { transform: none; opacity: 1 } }
@keyframes u92-hop { 0%, 100% { transform: translateY(0) } 45% { transform: translateY(var(--up, -60px)) } }
@keyframes u92-leak { from { transform: scale(0.1); opacity: 0 } to { transform: scale(1); opacity: 1 } }
@keyframes u92-off { from { transform: none; opacity: 1 } 70% { opacity: 1 } to { transform: translate(var(--dx, 0), -170px); opacity: 0 } }
@keyframes u92-fall { from { transform: translate(0, -30px) rotate(0); opacity: 0 } 25% { opacity: 1 } to { transform: translate(var(--dx, 0), var(--dy, 60px)) rotate(220deg); opacity: 1 } }
@keyframes u92-splash { from { transform: scale(0.2); opacity: 1 } to { transform: scale(1.5); opacity: 0 } }
.u92 { transform-box: fill-box; transform-origin: center; animation-fill-mode: both }
@media (prefers-reduced-motion: reduce) { .u92 { animation-duration: 0.01s !important; animation-delay: 0s !important } }
`}</style>
)
