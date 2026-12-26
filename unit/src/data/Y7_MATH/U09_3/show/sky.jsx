// The night over the Hàn River in Đà Nẵng, and everything that flies in it.
//   <Night>   sky, city, the Dragon Bridge and the water. `fire` lets the dragon breathe fire
//   <Scale>   the heights at the side, big enough to read, with a faint line for each
//   <Rings>   where a light should be
//   <Fleet>   the drones: each keeps its number while it flies, and draws a beam of light under it
//   <Pads>    the buttons over the waiting drones
import { memo } from 'react'
import { FONT, GREEN } from '../../../../components/scenes/kit.js'
import { num } from '../../../../utils/nthMarks.js'
import { HUES } from './geo.js'

const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }

/** The Dragon Bridge from the side: three arches of its body over the road, the head at the right. */
function Bridge({ w, h, y, fire }) {
  const X = (f) => w * f
  const arch = (a, b, t, o) => `M${X(a)} ${y - o * 0.4}Q${X((a + b) / 2)} ${y - t * 2 - o} ${X(b)} ${y - o * 0.4}`
  const humps = [[0.17, 0.36, h * 0.46], [0.36, 0.66, h * 0.86], [0.66, 0.83, h * 0.5]]
  const s = h / 88
  return (
    <g>
      <rect x="0" y={y} width={w} height={Math.max(3, h * 0.06)} fill="#f7c65b" opacity="0.75" />
      {[0.17, 0.36, 0.66, 0.83].map((f) => <rect key={f} x={X(f) - h * 0.05} y={y} width={h * 0.1} height={h * 0.3} fill="#5a4b3a" />)}
      {humps.map(([a, b, t], i) => Array.from({ length: 9 }, (_, j) => { const u = (j + 1) / 10; return <path key={`${i}${j}`} d={`M${X(a + (b - a) * u)} ${y}V${y - 4 * u * (1 - u) * t}`} stroke="#f7c65b" strokeWidth="1" opacity="0.45" /> }))}
      <g fill="none" strokeLinecap="round">
        {[0, 1, 2].map((o) => humps.map(([a, b, t], i) => <path key={`${o}${i}`} d={arch(a, b, t, o * h * 0.06)} stroke={['#d9912a', '#f5b83d', '#ffd97a'][o]} strokeWidth={Math.max(2, h * 0.05)} />))}
        <path d={`M${X(0.17)} ${y}Q${X(0.12)} ${y - h * 0.1} ${X(0.1)} ${y - h * 0.5}Q${X(0.09)} ${y - h * 0.72} ${X(0.065)} ${y - h * 0.62}`} stroke="#f5b83d" strokeWidth={Math.max(3, h * 0.09)} />
        <path d={`M${X(0.83)} ${y}Q${X(0.87)} ${y - h * 0.08} ${X(0.885)} ${y - h * 0.52}`} stroke="#f5b83d" strokeWidth={Math.max(4, h * 0.14)} />
      </g>
      <g transform={`translate(${X(0.885)} ${y - h * 0.5}) scale(${s})`}>
        <path d="M-9 4C-12 -16 -4 -32 14 -34L38 -28L30 -22L40 -15L22 -13C12 -10 9 -4 9 6Z" fill="#ffcf5c" stroke="#8a5a14" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M2 -29L-12 -46L10 -36M-6 -20L-22 -30L-6 -26M-9 -8L-22 -14L-9 -13" fill="#f5b83d" stroke="#8a5a14" strokeWidth="2" strokeLinejoin="round" /><circle cx="13" cy="-26" r="3.2" fill="#c8372d" />
        {fire && <g><path className="u093-fire" d="M36 -22C60 -40 84 -34 108 -46C100 -32 112 -26 126 -26C108 -16 104 -8 112 2C88 -6 62 -6 36 -18Z" fill="#ff8a1f" /><path className="u093-fire" d="M36 -21C54 -30 72 -27 90 -32C84 -24 90 -19 98 -18C80 -11 58 -12 36 -18Z" fill="#ffe27a" /></g>}
      </g>
    </g>
  )
}

export const Night = memo(function Night({ w, h, zero, fire = false, dim = false }) {
  const water = h - zero
  const tall = Math.min(h * 0.2, w * 0.13, 120)
  const base = zero - Math.max(6, tall * 0.12)
  const blocks = Array.from({ length: Math.ceil(w / 34) }, (_, i) => ({ x: i * 34 + rnd(i) * 8, w: 20 + rnd(i + 50) * 16, h: tall * (0.25 + rnd(i + 90) * 0.75), k: i }))
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden="true">
      <defs>
        <linearGradient id="u093-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b151d" /><stop offset="0.16" stopColor="#0b1430" /><stop offset="0.62" stopColor="#152352" /><stop offset="1" stopColor="#43376f" /></linearGradient>
        <linearGradient id="u093-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b3560" /><stop offset="1" stopColor="#081428" /></linearGradient>
      </defs>
      <rect width={w} height={zero + 1} fill="url(#u093-night)" />
      {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={rnd(i + 200) * w} cy={rnd(i + 300) * zero * 0.72} r={0.7 + rnd(i + 400) * 1.1} fill="#fff" opacity={0.25 + rnd(i + 500) * 0.5} />)}
      <g opacity={dim ? 0.45 : 0.8}>
        {blocks.map((b) => (
          <g key={b.k}>
            <rect x={b.x} y={base - b.h} width={b.w} height={b.h + 12} fill="#121b38" />
            {Array.from({ length: Math.floor(b.h / 11) }, (_, r) => [0.25, 0.62].map((c, j) => rnd(b.k * 9 + r * 3 + j) > 0.45 && <rect key={`${r}${j}`} x={b.x + b.w * c - 2} y={base - b.h + 5 + r * 11} width="4" height="5" fill="#ffdf8f" opacity="0.6" />))}
          </g>
        ))}
        <Bridge w={w} h={tall} y={base} fire={fire} />
      </g>
      <rect y={zero} width={w} height={water} fill="url(#u093-river)" />
      <g opacity="0.3">{Array.from({ length: 26 }, (_, i) => <rect key={i} x={rnd(i + 600) * w} y={zero + 4 + rnd(i + 700) * Math.max(6, water - 8)} width={16 + rnd(i + 800) * 46} height="2" rx="1" fill={i % 3 ? '#f7c65b' : '#8fb7ff'} />)}</g>
      <style>{'@keyframes u093-fire { 0%, 100% { transform: scaleX(1) } 50% { transform: scaleX(1.14) } } .u093-fire { transform-origin: 36px -20px; animation: u093-fire .22s ease-in-out infinite }'}</style>
    </svg>
  )
})

export function Scale({ g, step }) {
  const every = step ?? (g.level >= 21 ? 1 : 2)
  const size = Math.max(14, Math.min(24, g.level * every * 0.62))
  const list = Array.from({ length: g.top - g.low + 1 }, (_, i) => g.low + i)
  return (
    <svg width={g.box.w} height={g.box.h} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {list.map((h) => (
        <g key={h}>
          <path d={`M${g.side} ${g.y(h)}H${g.box.w - g.right - 6}`} stroke={h ? '#dbe6ff' : '#fff'} strokeWidth={h ? 1.2 : 2.4} opacity={h ? (h % every ? 0.1 : 0.24) : 0.75} />
          {h % every === 0 && <text x={g.side - 8} y={g.y(h) + size * 0.35} fontFamily={FONT} fontSize={size} fontWeight="900" fill="#fff" stroke="#0a1230" strokeWidth="4" paintOrder="stroke" textAnchor="end">{num(h)}</text>}
        </g>
      ))}
    </svg>
  )
}

/** rings: [{ k, h, state: 'now' | 'wait' | 'right' }] */
export function Rings({ g, rings }) {
  return (
    <svg width={g.box.w} height={g.box.h} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {rings.map((r) => {
        const c = r.state === 'right' ? '#8fe05a' : '#ffffff'
        return <g key={`${r.k}-${r.h}`} transform={`translate(${g.x(r.k)} ${g.y(r.h)})`}><circle r={g.size * 0.6} fill={c} opacity="0.1" /><circle r={g.size * 0.6} fill="none" stroke={c} strokeWidth="3.5" strokeDasharray={r.state === 'right' ? undefined : '7 6'} className={r.state === 'now' ? 'animate-pulse' : ''} /></g>
      })}
    </svg>
  )
}

const LOW = 1.4 // a drone that would be out of the picture waits just inside it
/**
 * drones: [{ id, k, hue, h: a height, or null while it waits, dx, state: 'wrong' | 'right' | 'dim',
 *   sum: words in the air beside it }]. `size` makes them smaller (the studio).
 */
export function Fleet({ g, drones, size = g.size, beams = true, plain = false }) {
  const place = (d) => {
    const x = g.x(d.k) + (d.dx || 0) * size
    if (d.h == null) return [x, g.rest]
    const y = d.h > g.top ? size * 0.5 + 2 : g.y(d.h)
    return [x, Math.min(g.box.h - g.foot - size * 0.4, y)]
  }
  const fs = Math.max(13, Math.min(20, g.cw * 0.24))
  return (
    <svg width={g.box.w} height={g.box.h} className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
      <defs>{Object.entries(HUES).map(([k, c]) => <radialGradient key={k} id={`u093-${k}`}><stop offset="0" stopColor={c} stopOpacity="0.85" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}</defs>
      {beams && drones.map((d) => {
        const [x, y] = place(d)
        const on = d.h != null && d.h > 0
        return <rect key={`b${d.id}`} x={-Math.max(1.5, size * 0.05)} y="0" width={Math.max(3, size * 0.1)} height="1" fill={HUES[d.hue]} opacity={on ? (d.state === 'dim' ? 0.12 : 0.36) : 0} style={{ transform: `translate(${x}px, ${g.zero}px) scaleY(${on ? y - g.zero : 0})`, transition: 'transform 1s cubic-bezier(.3,.05,.3,1), opacity .4s' }} />
      })}
      {drones.map((d) => {
        const [x, y] = place(d)
        const lit = d.h != null
        const edge = d.state === 'wrong' ? '#ff5a4a' : d.state === 'right' ? '#8fe05a' : '#0b1430'
        return (
          <g key={d.id} style={{ transform: `translate(${x}px, ${y}px)`, transition: 'transform 1s cubic-bezier(.3,.05,.3,1), opacity .4s', opacity: d.state === 'dim' ? 0.55 : 1 }}>
            <circle r={size * (lit ? 0.95 : 0.5)} fill={`url(#u093-${d.hue})`} opacity={lit ? 0.95 : 0.35} />
            {!plain && <path d={`M${-size * 0.46} ${-size * 0.2}H${size * 0.46}M${-size * 0.4} ${-size * 0.2}V${-size * 0.32}M${size * 0.4} ${-size * 0.2}V${-size * 0.32}`} stroke="#c7d2e4" strokeWidth={Math.max(2.5, size * 0.07)} strokeLinecap="round" />}
            {!plain && [-1, 1].map((s) => <ellipse key={s} cx={s * size * 0.4} cy={-size * 0.34} rx={size * 0.2} ry={size * 0.045} fill="#eaf1ff" opacity={lit ? 0.6 : 0.95} />)}
            <circle r={size * 0.33} fill={HUES[d.hue]} stroke={edge} strokeWidth={d.state ? size * 0.08 : size * 0.05} />
            <text y={size * 0.145} fontFamily={FONT} fontSize={size * 0.42} fontWeight="900" fill="#0b1430" textAnchor="middle">{d.k}</text>
          </g>
        )
      })}
      {drones.filter((d) => d.sum && d.h != null).map((d) => {
        const [x, y] = place(d)
        const w = d.sum.length * fs * 0.6 + 14
        const cx = Math.max(g.side + w / 2, Math.min(g.box.w - g.right - w / 2 - 4, x))
        const above = y > size * 1.3 + fs * LOW
        const cy = above ? y - size * 0.62 - fs * 0.75 : y + size * 0.55 + fs * 0.9
        return (
          <g key={`s${d.id}`} className="animate-in fade-in fill-mode-both duration-300" style={{ animationDelay: '.85s' }}>
            <rect x={cx - w / 2} y={cy - fs * 0.78} width={w} height={fs * 1.5} rx="8" fill={d.state === 'right' ? GREEN : d.state === 'wrong' ? '#fdeae5' : '#ffffff'} />
            <text x={cx} y={cy + fs * 0.34} fontFamily={FONT} fontSize={fs} fontWeight="900" fill={d.state === 'right' ? '#fff' : d.state === 'wrong' ? '#8f2410' : '#0f172a'} textAnchor="middle">{d.sum}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** The boat the drones wait on. */
export function Boat({ g }) {
  const x0 = g.x0 - 12, x1 = g.x0 + g.cw * g.n + 12
  const y = g.zero + g.deck * 0.6
  const b = g.box.h - g.foot
  return <svg width={g.box.w} height={g.box.h} className="pointer-events-none absolute inset-0" aria-hidden="true"><path d={`M${x0} ${y}H${x1}L${x1 - 26} ${b + 6}H${x0 + 26}Z`} fill="#7a4a2b" stroke="#2f1c10" strokeWidth="3" strokeLinejoin="round" /><path d={`M${x0 + 6} ${y + g.deck * 0.13}H${x1 - 6}`} stroke="#c98a55" strokeWidth="4" /></svg>
}

/** One button for each waiting drone. */
export function Pads({ g, ids, onTap, name, off = [], at = g.boat ? g.zero : 0, tall = g.boat ? g.deck : g.wait }) {
  return ids.map((k) => (
    <button key={k} type="button" data-drone={k} disabled={!onTap || off.includes(k)} aria-label={name(k)} onClick={() => onTap(k)}
      className="absolute rounded-xl border-2 border-white/45 bg-white/10 transition-colors hover:bg-white/25 active:bg-white/35 disabled:border-transparent disabled:bg-transparent"
      style={{ left: g.x(k) - g.cw / 2 + 3, top: at + 2, width: g.cw - 6, height: tall - 4 }} />
  ))
}
