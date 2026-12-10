// unit/src/data/Y7_SCI/Q2/ui.jsx — the pieces every try of the Quarter 2 Review's answers
// shares: the button and the white stage (try.jsx has the answer cards). A self-study deck has no
// projector remote, so the button is a plain one (as in Maths 7.1's ui.jsx).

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
