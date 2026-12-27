// content/y7-science/U06_4/parts.jsx
// The pieces the widgets of 6.4 share.
//
//   Cut      one of the pictures of cuts.js or volc.js, filling a full page, under a real sky
//   Meter    the dark panel with the pressure in it (and, on slide 20, the years)
//   Trio     three pictures side by side, each with a name and a slot for its answer
//   Caption  the words at the foot of a photo that fills its frame
import { useId } from 'react'
import { Answer } from '../../../src/components/Answers.jsx'
import { FONT } from '../U06_3/art.js'
import { usePhone } from '../U06_3/phone.js'
import { SHADOW } from '../U06_2/look.js'
import { t, svgText, fit } from './words.js'

/** `view` [x, y, w, h] is the part of the picture to show; `narrow` the part for a phone held upright; `at` what to
 *  keep when the page is wider than the picture. */
export function Cut({ svg, view, narrow, at = 'xMidYMid', label, children }) {
  const phone = usePhone()
  const id = useId().replace(/[^a-z0-9]/gi, '')
  const [x, y, w, h] = phone && narrow ? narrow : view
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio={`${at} slice`} className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2="190"><stop offset="0" stopColor="#17507d" /><stop offset="0.45" stopColor="#4b97c6" /><stop offset="1" stopColor="#d6eefa" /></linearGradient></defs>
      <rect x={x - 40} y={y - 40} width={w + 80} height={h + 80} fill={`url(#${id})`} />
      <g dangerouslySetInnerHTML={{ __html: svg }} />
      {children}
    </svg>
  )
}

const BARS = 12
const barColor = (i) => (i < 5 ? '#ffd84d' : i < 9 ? '#ff9a2e' : '#ff3f30')
/** Pressure from 0 to 1: yellow, orange, red (green is kept for the answer). `years` puts a number on top. */
export function Meter({ lang, v, years = null, className = '' }) {
  const pressure = t(lang, 'pressure', 'pression', 'לחץ'), word = t(lang, 'years', 'ans', 'שנים')
  const top = years == null ? 176 : 0
  return (
    <svg viewBox={`0 ${top} 240 ${600 - top}`} preserveAspectRatio="xMaxYMid meet" className={`absolute right-[3.4%] ${className}`} role="img" aria-label={years == null ? pressure : `${years} ${word}`}>
      <rect x="3" y={top + 3} width="234" height={594 - top} rx="26" fill="#07111c" fillOpacity="0.86" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
      {years != null && <text x="120" y="112" fontFamily={FONT} fontSize="92" fontWeight="900" fill="#ffab3d" textAnchor="middle">{years}</text>}
      {years != null && <text x="120" y="166" fontFamily={FONT} fontSize="38" fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{word}</text>}
      {Array.from({ length: BARS }, (_, i) => <rect key={i} x="66" y={502 - i * 27} width="108" height="20" rx="5" fill={v * BARS >= i + 0.5 ? barColor(i) : '#ffffff'} fillOpacity={v * BARS >= i + 0.5 ? 1 : 0.16} />)}
      <text x="120" y="570" fontFamily={FONT} fontSize={fit(pressure, 212, 42)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{pressure}</text>
    </svg>
  )
}

/** items: { pic (a node that fills its box), name, a, why }. On a phone the pictures stand on the left. */
export function Trio({ items, open, flip, lang, big, dark = false }) {
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full min-h-0 w-full grid-cols-3 gap-[1.8%] max-sm:grid-cols-1 max-sm:grid-rows-3">
      {items.map((p, i) => (
        <div key={i} className="flex min-h-0 min-w-0 flex-col gap-[3%] max-sm:grid max-sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] max-sm:grid-rows-[auto_minmax(0,1fr)] max-sm:gap-x-3 max-sm:gap-y-1">
          <div className={`relative min-h-0 flex-1 overflow-hidden rounded-2xl max-sm:row-span-2 ${dark ? 'border-[3px] border-white/70' : 'border-2 border-slate-200 bg-[#f7fafc]'}`}>{p.pic}</div>
          <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center font-black leading-tight ${dark ? 'text-white' : 'text-slate-900 dark:text-white'} ${big ? 'text-[clamp(1.15rem,min(2.5vw,4.4vh),3.2rem)]' : 'text-[clamp(1.05rem,min(2vw,3.2vh),1.8rem)]'} short:!text-base`}>{p.name}</div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={p.name} lang={lang} big={big} small why={p.why} className="h-[clamp(3.4rem,15vh,9rem)] min-h-0 !py-0 short:!h-12 max-sm:!h-full short:[&>span]:!text-sm">{p.a}</Answer>
        </div>
      ))}
    </div>
  )
}

/** Words at the foot of a picture, white on a dark fade. */
export const Caption = ({ lang, big, children, small = false }) => (
  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-[3%] pb-[2%] pt-[6%] text-center">
    <span dir={lang === 'he' ? 'rtl' : undefined} className={`font-black leading-tight text-white ${small ? (big ? 'text-[clamp(1rem,min(1.9vw,3.4vh),2.4rem)]' : 'text-lg') : big ? 'text-[clamp(1.1rem,min(2.1vw,3.8vh),2.6rem)]' : 'text-xl'} short:!text-sm`} style={SHADOW}>{children}</span>
  </div>
)
