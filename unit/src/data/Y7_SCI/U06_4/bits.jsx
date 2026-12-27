// What several screens of 6.4 draw with: a picture of the deck that fills a box, a satellite map with
// any longitude in the middle, and a card with the deck's hands.
import { World } from '../../../../../classroom/content/y7-science/U06_4/land.jsx'
import { Hands } from './planet/Block.jsx'

/** A drawing (an SVG string) that fills its box: `view` [x, y, w, h], and `at` what to keep when it is cut. */
export function Full({ svg, view, at = 'xMidYMid', fit = 'slice', label, onClick, children, className = '' }) {
  return (
    <svg viewBox={view.join(' ')} preserveAspectRatio={`${at} ${fit}`} onClick={onClick} role="img" aria-label={label} className={`absolute inset-0 h-full w-full ${className}`}>
      {svg != null && <g dangerouslySetInnerHTML={{ __html: svg }} />}
      {children}
    </svg>
  )
}
export const Land = ({ m, w, h, dim = 0 }) => <><World m={m} box={[0, 0, w, h]} />{dim > 0 && <rect width={w} height={h} fill="#04121f" opacity={dim} />}</>

const CARD = { idle: 'border-slate-300 bg-white text-slate-900 hover:border-[#1cb0f6]', wrong: 'border-slate-200 bg-slate-100 text-slate-400 opacity-60', right: 'border-[#2c5a13] bg-[#3d7a1c] text-white', busy: 'border-slate-300 bg-white text-slate-900 opacity-70' }
export function HandCard({ kind, words, state = 'idle', onClick, disabled, style, side = false }) {
  return (
    <button type="button" data-card={kind} onClick={onClick} disabled={disabled || state !== 'idle'} style={style}
      className={`flex items-center justify-center overflow-hidden rounded-2xl border-[3px] border-b-[7px] px-2 shadow-md transition-all active:translate-y-[2px] ${side ? 'gap-2' : 'flex-col'} ${CARD[state]}`}>
      <span className={`flex items-center justify-center rounded-xl bg-white ${side ? 'h-[82%] w-[56%] shrink-0' : 'mt-1 min-h-0 w-full flex-1'}`}><Hands kind={kind} className="h-full w-full" /></span>
      <span className={`font-black leading-tight ${side ? 'text-base lg:text-xl short:!text-sm' : 'py-1 text-base'}`}>{words}</span>
    </button>
  )
}
