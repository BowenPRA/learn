// THE NUMBER MACHINE (screens 8 and 9, and a quiz question): a number goes in on a belt, through one
// or two blocks, and comes out. Everything is placed in one unit `u`, so it keeps its shape from a
// phone to a wide screen. It runs left to right in Hebrew too.
//
//   ops      [['×', 3], ['−', 4]]; null is an empty place for a block
//   vals     the numbers on the belt: [in, middle, out]; null shows nothing, 'ask' is typed (typing)
//   states   the same for how each looks: given · right · wait (as NumberRow)
//   on       which block is working now (0 or 1), for its light
//   next     which empty place is filled next (0 or 1): it is orange, like the box for a number
import { Slot } from '../../../components/scenes/NumberRow.jsx'
import { sign } from '../../../utils/sequenceMarks.js'
import { HUE, SIZE } from './words.js'

const LOOK = {
  given: 'border-slate-300 bg-white text-slate-900',
  right: 'border-[#2c5a13] bg-[#3d7a1c] text-white animate-in fade-in zoom-in-75 duration-300',
  wait: 'border-dashed border-slate-400 bg-white/70 text-slate-400',
  ask: 'scene-ready border-[#c25e12] bg-[#fdf1e3] text-slate-900',
}
const X = { in: 0.15, a: 2.05, mid: 4.65, b: 6.55, out: 9.15 }

export default function Machine({ u, ops, vals, states = [], typing, lang, on = -1, next = -1, mid = true, moving = false }) {
  const at = (x, y, w, h) => ({ position: 'absolute', left: x * u, top: y * u, width: w * u, height: h * u })
  const tile = (key, v, x, state = 'given') => {
    if (v == null) return null
    const style = { ...at(x, 1.02, 1.8, 1.4), borderRadius: u * 0.3, borderWidth: Math.max(3, u * 0.05), fontSize: Math.min(u * 0.86, (u * 1.5) / (Math.max(2, String(v).length) * 0.58)) }
    if (v === 'ask' && typing) return <Slot key={`${key}-ask`} typing={typing} lang={lang} size={u * 0.8} className={LOOK.ask} style={style} />
    return <span key={`${key}-${v}`} className={`flex items-center justify-center ${LOOK[v === 'ask' ? 'wait' : state]}`} style={style}>{v === 'ask' ? '?' : v}</span>
  }
  const block = (i, x) => {
    const op = ops[i]
    const busy = on === i
    const here = !op && next === i
    return (
      <span key={i} style={at(x, 0, 2.4, 2.62)}>
        <svg viewBox="0 0 240 262" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d="M70 34L52 4H188L170 34Z" fill={op ? '#64748b' : '#cbd5e1'} />
          <rect x="6" y="32" width="228" height="226" rx="30" fill={op ? HUE[i] : here ? '#fdf1e3' : '#e8eef4'} stroke={op ? '#0f172a' : here ? '#c25e12' : '#94a3b8'} strokeWidth={here ? 9 : 6} strokeDasharray={op || here ? undefined : '16 13'} />
          {op && <><rect x="26" y="52" width="188" height="16" rx="8" fill="#ffffff" opacity="0.25" /><path d="M6 148h-14v74h14M234 148h14v74h-14" fill="#1f2937" /></>}
          {op && [0, 1, 2].map((k) => <circle key={k} cx={92 + k * 28} cy="232" r="8" fill={busy ? '#ffd966' : '#ffffff'} opacity={busy ? 1 : 0.35} className={busy ? 'animate-pulse' : ''} />)}
        </svg>
        <span className="absolute inset-0 flex items-center justify-center" style={{ paddingTop: u * 0.24, fontSize: u * 0.92, color: op ? '#ffffff' : here ? '#8a3f08' : '#64748b' }}>{op ? sign(op) : i + 1}</span>
      </span>
    )
  }
  return (
    <div dir="ltr" className="relative shrink-0 select-none font-black tabular-nums leading-none" style={{ width: SIZE.w * u, height: SIZE.h * u }}>
      <svg viewBox="0 0 1110 90" className="absolute left-0 w-full" style={{ top: u * 2.52, height: u * 0.9 }} aria-hidden="true">
        <rect x="4" y="4" width="1102" height="58" rx="29" fill="#334155" /><path d="M34 12H1076M34 54H1076" stroke="#94a3b8" strokeWidth="7" strokeDasharray="26 14" style={moving ? { animation: 'u091-belt .5s linear infinite' } : undefined} />
        {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={39 + i * 86} cy="33" r="13" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />)}
        <path d="M120 62v26M990 62v26" stroke="#334155" strokeWidth="18" />
      </svg>
      <style>{'@keyframes u091-belt { to { stroke-dashoffset: -40px } }'}</style>
      {block(0, X.a)}{block(1, X.b)}
      {tile('in', vals[0], X.in, states[0])}{mid && tile('mid', vals[1], X.mid, states[1])}{tile('out', vals[2], X.out, states[2])}
    </div>
  )
}
