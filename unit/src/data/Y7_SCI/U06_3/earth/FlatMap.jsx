// The whole Earth unrolled (NASA's satellite map) with the edges of the plates in red, for tapping:
// screen 11 of the lesson and "Closer or further?". On a phone held upright it shows a narrower
// piece of the Earth, `narrow` { lon, wide }, so that things stay big enough to tap.
import earthPic from '../../../../../../classroom/content/y7-science/U06_3/images/earth.jpg'
import { SHIFTS, edges } from './flat.js'

export default function FlatMap({ m, id, children, dim = 0 }) {
  return (
    <>
      <defs><clipPath id={id}><rect x={m.x0} y={m.y0} width={m.w} height={m.h} rx="18" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {SHIFTS.map((s) => <image key={s} href={earthPic} x={m.x0 + (s - 180 - m.lon0) * m.k} y={m.y0 + (m.north - 90) * m.k} width={360 * m.k + 1} height={180 * m.k} preserveAspectRatio="none" />)}
        {dim > 0 && <rect x={m.x0} y={m.y0} width={m.w} height={m.h} fill="#07111c" opacity={dim} />}
        {children}
      </g>
    </>
  )
}
export const RedEdges = ({ m }) => { const d = edges(m); return <><path d={d} fill="none" stroke="#07111c" strokeOpacity="0.55" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" /><path d={d} fill="none" stroke="#ff4133" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /></> }
