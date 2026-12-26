// content/y7-math/U09_2/pattern.jsx
// How a pattern of patterns.js is drawn, and the two cards it sits in.
//
//   <Pieces>  the drawing itself, as SVG. `tone`: 'plain'; 'new', the pieces added in this
//             pattern in orange (or what was eaten, dashed); 'answer', the same pieces in green.
//             `since` k: everything added from pattern k on, not only the last pieces
//   <Trio>    patterns 1, 2 and 3 in one row, with one scale; `names` under them, `lit` what is new
//   <Frame>   a white card with a pattern in it
//   <Slot>    the same card as a dashed green question mark; press it and the pattern is there
//   <Count>   a number in its tile (terms.jsx of 9.1), given or a slot, in the middle of its space
//
// Every card in a row gets the same `box`, so the shapes keep one scale and are seen to grow.
import { Fragment, useRef } from 'react'
import { useSlideButton } from '../../../src/lib/deckControls.js'
import { ANSWER, ANSWER_DARK } from '../../../src/lib/answers.js'
import { Tile } from '../U09_1/terms.jsx'
import { size } from '../U09_1/size.js'
import { INK, BLUE } from '../U09_1/art.js'
import { KINDS } from './patterns.js'
import { t, show, patternName } from './words.js'

const U = 40
const LOOK = {
  dot: ['#0087a8', '#00566b'], heart: ['#fbd65c', '#8a6410'], sq: ['#7fb2e0', '#1a4f8a'], choc: ['#7a4a2b', '#4a2a16'], tile: ['#e4e9ee', '#5d6c7b'], stick: [BLUE, '#0f3f73'],
}
const NEW = ['#ef8a3a', '#a8490a']
const GREEN = [ANSWER, ANSWER_DARK]

/** A koi in a pond of side s, seen from above. */
const Koi = ({ x, y, s, turn = 0, spot = '#f2f2ee', body = '#ee6a2c' }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <path d="M -9 0 Q -17 -8 -20 -7 Q -17 0 -20 7 Q -17 8 -9 0 Z" fill={body} opacity="0.85" />
    <path d="M 1 -5 Q -3 -13 -8 -12 Q -5 -6 -5 -3 Z M 1 5 Q -3 13 -8 12 Q -5 6 -5 3 Z" fill={body} opacity="0.7" />
    <path d="M -12 0 Q -4 -8 7 -6 Q 15 -4 16 0 Q 15 4 7 6 Q -4 8 -12 0 Z" fill={body} />
    <path d="M -4 -5 Q 2 -8 5 -5 Q 3 0 -2 0 Q -6 -1 -4 -5 Z" fill={spot} />
    <circle cx="11.5" cy="-2.8" r="1.3" fill={INK} /><circle cx="11.5" cy="2.8" r="1.3" fill={INK} />
  </g>
)
function Water({ x, y, n }) {
  const s = n * U
  const fish = [[0.5, 0.5, 24], [0.3, 0.68, -150], [0.7, 0.3, 160], [0.28, 0.27, 70], [0.72, 0.74, -40]].slice(0, n)
  return (
    <g>
      <rect x={x * U} y={y * U} width={s} height={s} fill="#5fb7dc" />
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${x * U + 6} ${y * U + (i + 0.3) * U} q 7 -5 14 0 t 14 0`} fill="none" stroke="#a5dbf0" strokeWidth="2.4" strokeLinecap="round" transform={`translate(${((i * 53) % Math.max(1, s - 38))} 0)`} />)}
      {fish.map(([fx, fy, turn], i) => <Koi key={i} x={x * U + s * fx} y={y * U + s * fy} s={n === 1 ? 0.84 : 1} turn={turn} body={i % 2 ? '#f4f1ea' : '#ee6a2c'} spot={i % 2 ? '#ee6a2c' : '#f4f1ea'} />)}
    </g>
  )
}

/** One piece. `c` its two colours. `pen` draws a stick as a pen with a cap. */
export function Piece({ p, c, pen = false }) {
  if (p.k === 'stick') {
    const [x1, y1, x2, y2] = [p.x1 * U, p.y1 * U, p.x2 * U, p.y2 * U]
    const len = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    if (!pen) {
      const k = 3.4 / len
      return <line x1={x1 + (x2 - x1) * k} y1={y1 + (y2 - y1) * k} x2={x2 - (x2 - x1) * k} y2={y2 - (y2 - y1) * k} stroke={c[0]} strokeWidth="5.4" strokeLinecap="round" />
    }
    return (
      <g transform={`translate(${x1} ${y1}) rotate(${a})`}>
        <path d={`M ${len - 6.5} -1.5 L ${len - 2.4} 0 L ${len - 6.5} 1.5 Z`} fill="#3a3a3a" />
        <rect x="2.4" y="-2.5" width={len - 8.6} height="5" rx="1.6" fill="#f7f7f4" stroke={c[1]} strokeWidth="0.7" />
        <rect x="2.4" y="-2.9" width={len * 0.4} height="5.8" rx="1.8" fill={c[0]} stroke={c[1]} strokeWidth="0.7" />
        <rect x="4.4" y="-0.8" width={len * 0.3} height="1.6" rx="0.8" fill={c[1]} opacity="0.55" />
        <rect x={len - 10.4} y="-2.5" width="4.2" height="5" rx="1" fill={c[0]} stroke={c[1]} strokeWidth="0.7" />
      </g>
    )
  }
  const x = p.x * U, y = p.y * U
  if (p.k === 'dot' || p.k === 'heart') return <circle cx={x + U / 2} cy={y + U / 2} r={U * 0.38} fill={c[0]} stroke={c[1]} strokeWidth="2.4" />
  if (p.k === 'lost') return <circle cx={x + U / 2} cy={y + U / 2} r={U * 0.36} fill={c ? '#ffffff' : 'none'} stroke={c ? c[1] : 'none'} strokeWidth="4" strokeDasharray="7 5" />
  if (p.k === 'gone') return <rect x={x + 3} y={y + 3} width={U - 6} height={U - 6} rx="4" fill="none" stroke={c[1]} strokeWidth="3.4" strokeDasharray="7 5" />
  if (p.k === 'choc') return (
    <g><rect x={x + 1} y={y + 1} width={U - 2} height={U - 2} rx="4" fill={c[0]} stroke={c[1]} strokeWidth="2.2" /><rect x={x + 8} y={y + 8} width={U - 16} height={U - 16} rx="3" fill="#ffffff" opacity="0.16" /></g>
  )
  return <rect x={x + 1.2} y={y + 1.2} width={U - 2.4} height={U - 2.4} rx="4" fill={c[0]} stroke={c[1]} strokeWidth="2.6" />
}

/**
 * Pattern n of a kind. `box` [w, h] in squares: the room every card in the row has. `parts`
 * replaces the pieces (the fakes of slide 17). `pop`: the new pieces come in one after another.
 * `paper`: squared paper behind it, its lines where the squares of the pattern are.
 */
export function Pieces({ kind, n, box, tone = 'plain', parts, pop = false, pen = false, pad = 0.35, className = 'absolute inset-0 h-full w-full', align, since, paper = false }) {
  const def = KINDS[kind]
  const [w, h] = def.size(n)
  const [bw, bh] = box
  const how = align ?? def.align
  const dx = how === 'left' ? 0 : (bw - w) / 2
  const dy = how === 'foot' ? bh - h : how === 'top' ? 0 : (bh - h) / 2
  const list = parts ?? def.make(n)
  const fresh = tone === 'answer' ? GREEN : NEW
  let k = 0
  return (
    <svg viewBox={`${-pad * U} ${-pad * U} ${(bw + 2 * pad) * U} ${(bh + 2 * pad) * U}`} className={`${className} ${paper ? 'overflow-visible' : ''}`} aria-hidden="true">
      <g transform={`translate(${dx * U} ${dy * U})`}>
        {paper && <path d={Array.from({ length: 61 }, (_, i) => `M ${(i - 30) * U} ${-30 * U} V ${30 * U} M ${-30 * U} ${(i - 30) * U} H ${30 * U}`).join(' ')} fill="none" stroke="#d3e0ea" strokeWidth="2.4" />}
        {def.under?.(n).map((u, i) => <Water key={i} {...u} />)}
        {list.map((p, i) => {
          const mine = tone !== 'plain' && (since ? p.b >= since : p.b === n)
          const late = pop && p.b === n ? k++ : 0
          return (
            <g key={i} className={pop && p.b === n ? 'animate-in fade-in zoom-in-50 duration-300' : undefined} style={pop && p.b === n ? { transformBox: 'fill-box', transformOrigin: 'center', animationDelay: `${Math.min(late, 11) * 70}ms`, animationFillMode: 'both' } : undefined}>
              <Piece p={p} pen={pen} c={mine ? fresh : LOOK[p.k]} />
            </g>
          )
        })}
        {tone !== 'plain' && def.gone?.(n).map((p, i) => <Piece key={`g${i}`} p={p} c={fresh} />)}
      </g>
    </svg>
  )
}

/**
 * Patterns 1, 2 and 3 of a kind side by side. Each has a share of the row as wide as its drawing,
 * so all three have one scale. `gap`: the space between two patterns, in squares. `names`:
 * "pattern 1" under each. `lit`: what is new in 2 and 3 is orange.
 */
export function Trio({ kind, gap = 0.9, pen = false, pad = 0.2, names = false, lit = false, lang = 'en' }) {
  const def = KINDS[kind]
  const sizes = [1, 2, 3].map((n) => def.size(n))
  const tall = Math.max(...sizes.map((z) => z[1]))
  return (
    <div dir="ltr" className="absolute inset-0 flex items-stretch">
      {sizes.map(([w, h], i) => (
        <Fragment key={i}>
          {i > 0 && <div style={{ flex: `${gap} 1 0` }} />}
          <div className="flex min-h-0 min-w-0 flex-col gap-[0.5vh]" style={{ flex: `${w + 2 * pad} 1 0` }}>
            <div className="relative min-h-0 flex-1">
              <svg viewBox={`${-pad * U} ${-pad * U} ${(w + 2 * pad) * U} ${(tall + 2 * pad) * U}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
                <g transform={`translate(0 ${(def.align === 'foot' ? tall - h : def.align === 'top' ? 0 : (tall - h) / 2) * U})`}>
                  {def.make(i + 1).map((p, k) => <Piece key={k} p={p} pen={pen} c={lit && i > 0 && p.b === i + 1 ? NEW : LOOK[p.k]} />)}
                </g>
              </svg>
            </div>
            {names && <div className="flex justify-center"><Name lang={lang} className="whitespace-nowrap max-sm:!text-[0.62rem] dark:!text-slate-600">{patternName(lang, i + 1)}</Name></div>}
          </div>
        </Fragment>
      ))}
    </div>
  )
}

const Name = ({ children, lang, className = '' }) => <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-none text-slate-600 text-[clamp(0.85rem,min(1.5vw,2.7vh),1.8rem)] short:!text-xs dark:text-slate-300 ${className}`}>{children}</div>
const CARD = 'relative min-h-0 w-full flex-1 overflow-hidden rounded-2xl border-[4px]'

// `name`: true for "pattern 3", or other words; `nameLook`: classes for it
export function Frame({ n, lang, name = true, nameLook, children, className = '', edge = 'border-slate-300 bg-white', ...rest }) {
  return (
    <div className={`flex h-full min-h-0 min-w-0 flex-col gap-[0.5vh] ${className}`}>
      <div data-card className={`${CARD} ${edge}`}>{children ?? <Pieces n={n} {...rest} />}</div>
      {name && <Name lang={lang} className={nameLook}>{typeof name === 'string' ? name : patternName(lang, n)}</Name>}
    </div>
  )
}

export function Slot({ n, lang, open, onToggle, name = true, nameLook, phone, children, className = '', ...rest }) {
  const ref = useRef(null)
  useSlideButton(ref, onToggle)
  return (
    <div className={`flex h-full min-h-0 min-w-0 flex-col gap-[0.5vh] ${className}`}>
      <button type="button" data-card onClick={onToggle} aria-expanded={open} className={`${CARD} ${open ? 'border-solid border-[#3d7a1c] bg-[#f3faee]' : 'border-dashed border-[#3d7a1c] bg-[#eaf5e1] hover:bg-[#dcefcd]'}`} style={{ containerType: 'size' }}>
        <span ref={ref} className="sr-only">{open ? t(lang, 'Hide', 'Cacher', 'הסתרה') : phone ?? patternName(lang, n)}</span>
        {open ? (children ?? <Pieces n={n} tone="answer" pop {...rest} />) : <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-black leading-none text-[#2c5a13]" style={{ fontSize: 'min(46cqh, 40cqw)' }}>?</span>}
      </button>
      {name && <Name lang={lang} className={nameLook}>{typeof name === 'string' ? name : patternName(lang, n)}</Name>}
    </div>
  )
}

export function Count({ v, wide = 2.3, most = 0.94, className = '', ...rest }) {
  return (
    <div className={`relative h-full min-h-0 w-full ${className}`} style={{ containerType: 'size' }}>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: `${wide}em`, height: '1.42em', ...size(wide, 1.42, most) }}><Tile v={show(v)} {...rest} style={{ inset: 0 }} /></div>
    </div>
  )
}
