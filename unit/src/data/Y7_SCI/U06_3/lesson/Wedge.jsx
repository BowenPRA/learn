// The Earth as a true-scale slice, from the ground to the centre: screens 2 and 3 draw on it.
// `lit` lists the layers in colour; the others are dark. `plain` hides where they meet.
// The crust really is a line.
import { CRUST, slice } from '../art.js'
import { LAYERS, EARTH } from '../../../../utils/earthMarks.js'

export function WedgeDefs({ x, top, px }) {
  const cy = top + EARTH * px
  return (
    <defs>
      <radialGradient id="u063-mantle" gradientUnits="userSpaceOnUse" cx={x} cy={cy} r={EARTH * px}><stop offset="0.54" stopColor="#ff7a45" /><stop offset="0.8" stopColor="#d6452a" /><stop offset="1" stopColor="#8d2417" /></radialGradient>
      <radialGradient id="u063-outer" gradientUnits="userSpaceOnUse" cx={x} cy={cy} r={3480 * px}><stop offset="0.35" stopColor="#ffd34d" /><stop offset="1" stopColor="#f58a1f" /></radialGradient>
      <radialGradient id="u063-inner" gradientUnits="userSpaceOnUse" cx={x} cy={cy} r={1220 * px}><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ffe57a" /></radialGradient>
    </defs>
  )
}
const FILL = { crust: CRUST, mantle: 'url(#u063-mantle)', outer: 'url(#u063-outer)', inner: 'url(#u063-inner)' }

export default function Wedge({ x, top, px, half = 22, lit = [], glow, plain = false }) {
  return (
    <g>
      <WedgeDefs x={x} top={top} px={px} />
      {LAYERS.map((l, i) => (plain && i ? null : (
        <path key={l.id} d={slice(EARTH - l.from, { px, top, x, half })} strokeLinejoin="round"
          fill={lit.includes(l.id) ? FILL[l.id] : i % 2 ? '#2b3a4d' : plain ? '#3a4b60' : '#223042'}
          stroke={i ? '#0b1420' : lit.includes('crust') ? '#ffcf8f' : '#8fa5bb'} strokeWidth={i ? 3 : 5}
          style={{ transition: 'fill .6s' }} opacity={glow && glow !== l.id && lit.includes(l.id) ? 0.55 : 1} />
      )))}
    </g>
  )
}
