// A sound wave the student shapes with their hands: drag it up or down to make it taller or
// shorter, sideways to squeeze in more waves or fewer; or use the buttons. It never says
// "loud" or "high": what a taller wave means is the student's to know.
//
//   value { height, waves }   both are levels, 0 … HEIGHTS.length − 1 and 0 … counts.length − 1
//   counts                    how many waves each level draws
//   only                      'height' or 'waves': the one that can change (both, without it)
import { useRef } from 'react'
import { Minus, Plus } from 'lucide-react'
import { COUNTS, HEIGHTS, t } from './kit.js'

const f1 = (v) => v.toFixed(1)
function path(x, y, w, amp, turns) {
  const n = Math.max(60, Math.round(turns * 22))
  let d = ''
  for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${f1(x + (w * i) / n)} ${f1(y - amp * Math.sin((2 * Math.PI * turns * i) / n))}`
  return d
}

/** The drawing alone. `ghost` is another wave in grey behind it. Fills its box. */
export function WaveView({ value, ghost, counts = COUNTS, colour = '#c25e12', flat = false, dark = false, w = 640, h = 220, draw = 0 }) {
  const mid = h / 2
  const one = (v) => path(16, mid, w - 32, HEIGHTS[v.height] * (h / 2 - 12), counts[v.waves])
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <line x1="10" x2={w - 10} y1={mid} y2={mid} stroke={dark ? '#4b6478' : '#9db0c0'} strokeWidth="2.5" strokeDasharray="10 8" vectorEffect="non-scaling-stroke" />
      {ghost && <path d={one(ghost)} fill="none" stroke={dark ? '#5b7084' : '#bac6d1'} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
      {flat ? <line x1="16" x2={w - 16} y1={mid} y2={mid} stroke={colour} strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        : <path key={draw} d={one(value)} fill="none" stroke={colour} strokeWidth="6.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={draw ? 'scene-draw' : ''} pathLength="1" />}
    </svg>
  )
}

function Step({ onClick, disabled, label, children, dark, next, big }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label}
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-b-[5px] transition-all active:translate-y-[2px] active:border-b-2 disabled:opacity-30 ${big ? 'sm:h-16 sm:w-16' : 'sm:h-[52px] sm:w-[52px]'} short:!h-10 short:!w-10 ${next && !disabled ? 'scene-ready border-[#9a470b] bg-[#c25e12] text-white hover:bg-[#d06816]' : dark ? 'border-slate-950 bg-slate-600 text-white hover:bg-slate-500' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'}`}>
      {children}
    </button>
  )
}

/** Two pairs of buttons: Height − +, Waves − +. Or `only` one of them, bigger.
 * `next`: they are what to press now, so they are orange. */
export function WaveSteps({ lang, value, onChange, counts = COUNTS, only, disabled, dark, marks = {}, compact = false, next = false }) {
  const set = (k, v) => onChange({ ...value, [k]: v })
  const rows = [
    ['height', HEIGHTS.length, t(lang, 'Height', 'Hauteur de l’onde', 'גובה הגל'), t(lang, 'shorter', 'moins haute', 'נמוך יותר'), t(lang, 'taller', 'plus haute', 'גבוה יותר')],
    ['waves', counts.length, t(lang, 'Waves', 'Nombre d’ondes', 'מספר הגלים'), t(lang, 'fewer waves', 'moins d’ondes', 'פחות גלים'), t(lang, 'more waves', 'plus d’ondes', 'יותר גלים')],
  ].filter(([k]) => !only || k === only)
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex flex-wrap items-center justify-center ${compact ? 'gap-x-2.5 gap-y-2 sm:gap-x-4' : 'gap-x-3 gap-y-3 sm:gap-x-8'}`}>
      {rows.map(([k, n, name, less, more]) => (
        <div key={k} className="flex items-center gap-1 sm:gap-2">
          <Step dark={dark} next={next} big={!!only} onClick={() => set(k, value[k] - 1)} disabled={disabled || value[k] <= 0} label={less}><Minus className="h-6 w-6" strokeWidth={3.5} /></Step>
          <span className={`w-[4.1rem] text-center text-[13px] sm:w-auto sm:min-w-[5.2rem] font-black leading-tight ${only ? 'sm:min-w-[7rem] sm:text-2xl' : 'sm:text-lg'} short:!text-sm ${marks[k] === 'ok' ? 'text-[#7bdc3a]' : marks[k] === 'bad' ? 'text-amber-400' : dark ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
            {name}
            <span className="mt-1 flex justify-center gap-1" aria-hidden="true">{Array.from({ length: n }, (_, i) => <span key={i} className={`h-1.5 w-3 rounded-full ${i <= value[k] ? 'bg-current' : dark ? 'bg-slate-700' : 'bg-slate-300 dark:bg-slate-700'}`} />)}</span>
          </span>
          <Step dark={dark} next={next} big={!!only} onClick={() => set(k, value[k] + 1)} disabled={disabled || value[k] >= n - 1} label={more}><Plus className="h-6 w-6" strokeWidth={3.5} /></Step>
        </div>
      ))}
    </div>
  )
}

/** The wave in its box, to drag. Children are drawn over it. */
export function WaveBoard({ lang, value, onChange, ghost, counts = COUNTS, only, disabled, colour, dark, flat, className = '', onLift, label, children, draw }) {
  const hold = useRef(null)
  const down = (e) => {
    if (disabled) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    hold.current = { x: e.clientX, y: e.clientY, from: value, last: value, r: e.currentTarget.getBoundingClientRect() }
  }
  const move = (e) => {
    const h = hold.current
    if (!h) return
    const dx = e.clientX - h.x
    const dy = e.clientY - h.y
    // up a fifth of the box is one step taller; a seventh of its width towards the left squeezes one step
    const next = (only ? only === 'height' : Math.abs(dy) > Math.abs(dx))
      ? { ...h.from, height: Math.max(0, Math.min(HEIGHTS.length - 1, h.from.height + Math.round(-dy / (h.r.height / 6)))) }
      : { ...h.from, waves: Math.max(0, Math.min(counts.length - 1, h.from.waves + Math.round(-dx / (h.r.width / 9)))) }
    if (next.height !== h.last.height || next.waves !== h.last.waves) { h.last = next; onChange(next) }
  }
  const up = () => { const h = hold.current; hold.current = null; if (h && (h.last.height !== h.from.height || h.last.waves !== h.from.waves)) onLift?.(h.last) }
  return (
    <div dir="ltr" className={`relative touch-none select-none overflow-hidden rounded-2xl border-[3px] ${dark ? 'border-slate-600 bg-[#0d1a24]' : 'border-[#c4d3df] bg-white'} ${disabled ? '' : 'cursor-grab active:cursor-grabbing'} ${className}`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label={label || t(lang, 'The sound wave', 'L’onde sonore', 'גל הקול')}>
      <WaveView value={value} ghost={ghost} counts={counts} colour={colour} dark={dark} flat={flat} draw={draw} />
      {children}
    </div>
  )
}

