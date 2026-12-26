// − value +: one number to set. `next` makes the two buttons orange, for the thing to change now.
import { Minus, Plus } from 'lucide-react'

export default function Stepper({ value, onChange, min = 1, max = 16, label, more, less, height = 54, wide = 1.1, disabled = false, look = '', next = false }) {
  const btn = `flex shrink-0 items-center justify-center rounded-xl border-b-4 text-white transition-all active:translate-y-[2px] disabled:pointer-events-none disabled:opacity-30 ${next ? 'border-[#8a3f08] bg-[#c25e12] hover:bg-[#d06816]' : 'border-slate-950 bg-slate-600 hover:bg-slate-500'}`
  const box = { height, width: height * 0.92 }
  return (
    <div dir="ltr" role="group" aria-label={label} className="flex items-center" style={{ gap: height * 0.1 }}>
      <button type="button" aria-label={less} disabled={disabled || value <= min} onClick={() => onChange(value - 1)} className={btn} style={box}><Minus style={{ width: height * 0.5, height: height * 0.5 }} strokeWidth={4} /></button>
      <span className={`flex items-center justify-center rounded-xl border-[3px] font-black tabular-nums leading-none ${look || 'border-slate-300 bg-white text-slate-900'}`} style={{ height, minWidth: height * wide, fontSize: height * 0.52 }}>{value}</span>
      <button type="button" aria-label={more} disabled={disabled || value >= max} onClick={() => onChange(value + 1)} className={btn} style={box}><Plus style={{ width: height * 0.5, height: height * 0.5 }} strokeWidth={4} /></button>
    </div>
  )
}
