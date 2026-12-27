// content/y7-science/U06_4/land.jsx
// SATELLITE LAND UNDER A FLAT MAP (mapOf of pacific.js), for slides 3, 4 and 23.
//
//   <World m box />        the whole picture, land and sea: sharp enough for a map of the world
//   <Close m box id />     a map close up: the picture is too small for that (6 pixels a degree), so
//                          only the land is cut from it, along a drawn coast that stays sharp, and
//                          the sea is plain blue
//
// ONE IMPORT. A bigger picture of the same kind (longitude across, latitude down, the whole Earth,
// 2:1) can take the place of earthPic; nothing else changes.
import earthPic from '../U06_3/images/earth.jpg'

/** The whole Earth laid out for map m, twice over, so that any longitude can be in the middle. */
const Earth = ({ m }) => [0, 1].map((k) => {
  const [x0, y0] = m.raw(-180 + 360 * k, 90), [x1, y1] = m.raw(180 + 360 * k, -90)
  return <image key={k} href={earthPic} x={x0} y={y0} width={x1 - x0 + 0.6} height={y1 - y0} preserveAspectRatio="none" />
})

export const World = ({ m, box: [x, y, w, h] }) => (
  <g><Earth m={m} /><rect x={x} y={y} width={w} height={h} fill="#04121f" opacity="0.2" /></g>
)

export const Close = ({ m, box: [x, y, w, h], id }) => (
  <g>
    <defs>
      {/* both: the rounded coast, and the plain one, which closes the joins between the pieces of land */}
      <clipPath id={`${id}-land`}><path d={m.softLand()} /><path d={m.land()} /></clipPath>
      <radialGradient id={`${id}-sea`} cx="0.6" cy="0.5" r="0.8"><stop offset="0" stopColor="#1f6fa1" /><stop offset="1" stopColor="#0f3f66" /></radialGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-sea)`} />
    <path d={m.softLand()} fill="none" stroke="#7fc3e3" strokeWidth="14" strokeLinejoin="round" opacity="0.35" />
    <path d={m.softLand()} fill="none" stroke="#e8f3dc" strokeWidth="5" strokeLinejoin="round" opacity="0.8" />
    <g clipPath={`url(#${id}-land)`}><rect x={x} y={y} width={w} height={h} fill="#4d6b35" /><g opacity="0.82"><Earth m={m} /></g></g>
  </g>
)
