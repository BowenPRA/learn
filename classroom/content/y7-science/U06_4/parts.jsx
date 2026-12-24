// content/y7-science/U06_4/parts.jsx
// The pieces the widgets of 6.4 share. The white stage, the buttons and the line of words
// are 6.3's (U06_3/parts.jsx); here are the framed moving picture and the pressure gauge.
import { useId } from 'react'
import { INK, FONT, RULE } from '../U06_3/art.js'
import { t, svgText, fit } from './words.js'
export { Pic, Say, Stage } from '../U06_3/parts.jsx'

/** One of the pictures of cuts.js or volc.js in a frame: placed at (x, y), w × h on the
 *  stage, showing the part (vx, vy, vw, vh) of it. */
export function Frame({ svg, x = 24, y = 16, w = 1452, h = 410, vx = 0, vy = 0, vw = w, vh = h, children }) {
  const id = useId()
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx="14" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <svg x={x} y={y} width={w} height={h} viewBox={`${vx} ${vy} ${vw} ${vh}`} preserveAspectRatio="xMidYMid slice">
          <g dangerouslySetInnerHTML={{ __html: svg }} />
          {children}
        </svg>
      </g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill="none" stroke={INK} strokeWidth="4" />
    </g>
  )
}

/** A name on the picture, in a white pill. */
export function Pill({ lang, text, x, y, w = 260, size = 32, color = INK, fill = '#ffffff' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={size * 1.55} rx={size * 0.5} fill={fill} stroke={INK} strokeWidth="3" />
      <text x={x + w / 2} y={y + size * 1.13} fontFamily={FONT} fontSize={fit(text, w - 26, size)} fontWeight="900" fill={color} {...svgText(lang, 'middle')}>{text}</text>
    </g>
  )
}

const BARS = 12
const barColor = (i) => (i < 5 ? '#6fb04a' : i < 9 ? '#f2b632' : '#e0402b')
/** A pressure gauge: twelve bars that light up from the bottom, v from 0 to 1. */
export function Gauge({ lang, x, y, h = 300, w = 96, v }) {
  const gap = h / BARS
  const word = t(lang, 'pressure', 'pression', 'לחץ')
  return (
    <g>
      <rect x={x - 12} y={y - 12} width={w + 24} height={h + 20} rx="16" fill="#ffffff" stroke={INK} strokeWidth="4" />
      {Array.from({ length: BARS }, (_, i) => (
        <rect key={i} x={x} y={y + h - (i + 1) * gap + 2} width={w} height={gap - 6} rx="5" fill={v * BARS >= i + 0.5 ? barColor(i) : RULE} />
      ))}
      <text x={x + w / 2} y={y + h + 48} fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{word}</text>
    </g>
  )
}
