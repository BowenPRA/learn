// unit/src/data/Y7_SCI/Q2/ui.jsx — the pieces every widget of the Quarter 2 Review's answers
// shares: the button, the white stage, the row of step dots. A self-study deck has no
// projector remote, so the button is a plain one (as in Maths 7.1's ui.jsx).
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { t, say } from './words.js'

export const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
export const INK = '#2b2b2b'
export const MUTED = '#5b6770'
export const KEY = '#c25e12'
export const TEAL = '#0087a8'
export const GREEN = '#3e8a1e'
export const RED = '#c0392b'
export const BLUE = '#1a5fa8'
export const PURPLE = '#5c2483'
export const PALE = '#eef2f5'

const TONES = {
  teal: 'bg-[#0087a8] border-[#00697f]',
  orange: 'bg-[#c25e12] border-[#a04a0e]',
  blue: 'bg-[#1a5fa8] border-[#134a85]',
  purple: 'bg-[#5c2483] border-[#43195f]',
  green: 'bg-[#3e8a1e] border-[#2f6a16]',
  slate: 'bg-slate-500 border-slate-700',
  white: 'bg-white border-slate-300 !text-slate-700',
}

export function Btn({ onClick, disabled, tone = 'teal', icon: Icon, children, active = false, small = false, title }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-pressed={active || undefined}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-black tracking-wide text-white border-b-4 active:border-b-0 active:translate-y-1 transition-all disabled:opacity-35 disabled:pointer-events-none ${small ? 'px-3 py-1.5 text-xs sm:text-sm' : 'px-3.5 py-2 text-sm lg:px-4 lg:text-base'} ${active ? 'ring-4 ring-amber-300' : ''} ${TONES[tone]}`}
    >
      {Icon && <Icon className="w-4 h-4 lg:w-5 lg:h-5 rtl:-scale-x-100" strokeWidth={3} />}
      {children}
    </button>
  )
}

/** The white stage every widget draws on; children are SVG. */
export function Stage({ w = 960, h = 600, children, label }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      <rect x="0" y="0" width={w} height={h} rx="18" fill="#ffffff" />
      {children}
    </svg>
  )
}

/** Step dots and Back / Next / Again for a stepper of `n` steps at `k`. */
export function StepBar({ lang, k, n, onBack, onNext, onReset, nextLabel }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      <Btn tone="white" icon={ChevronLeft} onClick={onBack} disabled={k === 0} small>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
      <div className="flex items-center gap-1.5" aria-label={`${k + 1} / ${n}`}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className={`h-2.5 rounded-full transition-all ${i === k ? 'w-6 bg-[#c25e12]' : i < k ? 'w-2.5 bg-[#c25e12]/50' : 'w-2.5 bg-slate-300'}`} />
        ))}
      </div>
      {k < n - 1
        ? <Btn tone="orange" icon={ChevronRight} onClick={onNext}>{say(lang, nextLabel || t(lang, 'Next', 'Suivant', 'הבא'))}</Btn>
        : <Btn tone="white" icon={RotateCcw} onClick={onReset} small>{say(lang, t(lang, 'Again', 'Recommencer', 'שוב'))}</Btn>}
    </div>
  )
}

/** A line of explanation under a stage: what this step shows, in plain words. */
export function Say({ lang, children, tone = 'ink' }) {
  const col = tone === 'green' ? 'text-[#2f6a16]' : tone === 'red' ? 'text-[#a3281c]' : tone === 'key' ? 'text-[#a04a0e]' : 'text-slate-700'
  return (
    <p dir={lang === 'he' ? 'rtl' : undefined} className={`text-center font-bold leading-snug text-sm sm:text-base lg:text-lg ${col}`}>{children}</p>
  )
}
