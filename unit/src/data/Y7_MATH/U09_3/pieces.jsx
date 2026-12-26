// The pieces several screens of 9.3 share.
//   <Dog>    a dog from classroom/src/lib/dogs.js, with a number on its chest
//   <Box>    a number in a box: given, ask (typed here), wait, right, wrong, blue
//   <Table>  the Workbook's table: position numbers on top, terms at the bottom, and what is done to
//            each position number between them. Left to right in Hebrew too
import { ArrowRight } from 'lucide-react'
import { Slot } from '../../../components/scenes/NumberRow.jsx'
import { FONT } from '../../../components/scenes/kit.js'
import { dog } from '../../../../../classroom/src/lib/dogs.js'
import { VIOLET } from './words.js'

/** The arrow on a "next" button: it points the other way in Hebrew. */
export const Onward = ({ className = '', ...rest }) => <ArrowRight {...rest} className={`${className} rtl:-scale-x-100`} />

const LOOK = {
  given: 'border-slate-300 bg-white text-slate-900',
  ask: 'border-[#c25e12] bg-[#fdf1e3] text-slate-900',
  wait: 'border-dashed border-slate-400 bg-white/60 text-slate-400 dark:bg-slate-800',
  right: 'border-[#2c5a13] bg-[#3d7a1c] text-white',
  wrong: 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]',
  blue: 'border-[#099adf] bg-[#e3f5fe] text-[#075985]',
}
/** `n` true draws the letter n on its chest. `v` null leaves the chest empty. */
export function Dog({ look, i = 0, v, n = false, width, className = '', style }) {
  const size = v == null ? 0 : Math.min(27, 46 / (String(v).length * 0.58))
  return (
    <svg viewBox="-48 -108 96 112" width={width} height={width == null ? undefined : (width * 112) / 96} className={`block shrink-0 ${className}`} style={style} aria-hidden="true">
      <g dangerouslySetInnerHTML={{ __html: dog(0, 0, 1, look, i) }} />
      {(v != null || n) && (
        <g>
          <rect x="-26" y="-42" width="52" height="33" rx="6" fill="#fff" stroke={n ? VIOLET : '#1f2937'} strokeWidth="3" />
          {n ? <text y="-17" fontFamily="Georgia, serif" fontStyle="italic" fontSize="34" fontWeight="700" fill={VIOLET} textAnchor="middle">n</text>
            : <text y={-25.5 + size * 0.355} fontFamily={FONT} fontSize={size} fontWeight="900" fill="#1f2937" textAnchor="middle">{v}</text>}
        </g>
      )}
    </svg>
  )
}

export function Box({ state = 'given', typing, lang, size, style, className = '', children, ...rest }) {
  const look = `flex items-center justify-center rounded-[0.35em] border-[3px] font-black tabular-nums leading-none ${LOOK[state]} ${className}`
  if (state === 'ask' && typing) return <Slot typing={typing} lang={lang} size={size} className={`scene-ready ${look}`} style={{ ...style, fontSize: size }} />
  return <span dir="ltr" className={`${look} ${state === 'right' ? 'animate-in fade-in zoom-in-75 duration-300' : ''}`} style={{ ...style, fontSize: size }} {...rest}>{children}</span>
}

const CELL = { given: '', right: 'bg-[#3d7a1c] text-white', wrong: 'bg-[#fdeae5] text-[#8f2410]', on: 'bg-[#e3f5fe]', dim: 'opacity-40' }
/**
 * rows: [{ name, tone: 'head' | 'work' | 'term', cells: [{ v, state, label, onTap }] }]. `heads` draws
 * something over each column. The row in the middle is lower, with smaller letters.
 */
export function Table({ width, height, rows, heads, lang, headH = 0 }) {
  const n = rows[0].cells.length
  const side = Math.max(82, Math.min(210, width * 0.2))
  const col = Math.min((width - side) / n, 150)
  const h = (height - headH) / rows.length
  const all = side + col * n
  const words = Math.min(24, side / 6.6, h * 0.34)
  return (
    <div dir="ltr" className="relative shrink-0 select-none" style={{ width: all, height }}>
      {heads && <div className="absolute flex" style={{ left: side, top: 0, height: headH }}>{heads.map((x, i) => <span key={i} className="flex items-end justify-center" style={{ width: col, height: headH }}>{x}</span>)}</div>}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden rounded-xl border-[3px] border-slate-500 bg-white text-slate-900" style={{ height: height - headH }}>
        {rows.map((r, y) => (
          <div key={y} className={`flex ${y ? 'border-t-[3px] border-slate-500' : ''}`} style={{ height: `${100 / rows.length}%` }}>
            <span dir={lang === 'he' ? 'rtl' : undefined} className="flex shrink-0 items-center justify-center bg-slate-200 px-1 text-center font-black leading-[1.1]" style={{ width: side - 3, fontSize: words }}>{r.name}</span>
            {r.cells.map((c, i) => {
              const work = r.tone === 'work'
              const size = Math.min(col * (work ? 0.3 : 0.5), h * (work ? (c.lines === 3 ? 0.24 : 0.36) : 0.56), (col * (work ? 0.93 : 0.86)) / (Math.max(1, String(c.long ?? c.v ?? '').length) * 0.56))
              const look = `flex h-full items-center justify-center border-s-[3px] border-slate-500 font-black tabular-nums leading-none transition-colors ${r.tone === 'head' && (c.state || 'given') === 'given' ? 'bg-slate-200' : ''} ${CELL[c.state || 'given']}`
              const style = { width: col, fontSize: size }
              return c.onTap ? <button key={i} type="button" data-cell={`${y}-${i + 1}`} aria-label={c.label} onClick={c.onTap} className={`${look} hover:bg-[#d9f1fd] active:bg-[#bfe6fb]`} style={style}>{c.v}</button> : <span key={i} className={look} style={style}>{c.v}</span>
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
