// content/y7-science/U06_5/space.jsx
// The Sun, the Earth and the Moon of every "from space" picture of 6.5 (slides 6, 7, 10, 15, 17,
// 18), as pieces of an SVG. Earth and Moon are photographs. The Sun is drawn, here and only here:
// NASA's photograph of it was tried on 27 December, and small it was a dull orange ball.
//   Sun      { x, y, r }, its name written on the part of it that can be seen (tx)
//   Earth    view 'top': from above the North Pole, Vietnam at the left edge (turn 180: at the
//            right edge); view 'side': Asia. The half away from the Sun (right) is in the night.
//            Children are drawn on it and cut off at its edge: the shadows
//   Moon     its left half in the light; `red` 0–1 the colour of an eclipse, `dim` 0–1 in the dark
//   Sunbeam  space is black, so the sunlight on its way to the Earth is a pale beam. Children are
//            the shadows, black, cut off at its edge: a shadow is where the light is missing
import { useKey } from './glide.js'
import topPic from './images/earth-top.jpg'
import sidePic from '../U06_3/images/earth-asia.jpg'
import moonPic from './images/full-moon.jpg'

export function Sun({ x, y, r, name, tx = x, size = 34, lang, glow = 1.83 }) {
  const id = useKey()
  return (
    <g>
      <defs>
        <radialGradient id={`${id}a`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}><stop offset="0" stopColor="#fffbe3" /><stop offset="0.62" stopColor="#ffe27a" /><stop offset="1" stopColor="#ffab1f" /></radialGradient>
        <radialGradient id={`${id}b`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r * glow}><stop offset={0.92 / glow} stopColor="#ffc24a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb02e" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * glow} fill={`url(#${id}b)`} /><circle cx={x} cy={y} r={r} fill={`url(#${id}a)`} />
      {name && <text x={tx} y={y + size * 0.35} fontSize={size} fontWeight="900" fill="#5a2f00" textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{name}</text>}
    </g>
  )
}

export function Earth({ x, y, r, view = 'top', turn = 0, children }) {
  const id = useKey(), k = view === 'top' ? 1.015 : 1.024 // how much bigger the picture is than the Earth in it
  return (
    <g>
      <defs>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1={x - r * 0.15} x2={x + r * 0.26} y1="0" y2="0"><stop offset="0" stopColor="#02040a" stopOpacity="0" /><stop offset="1" stopColor="#02040a" stopOpacity="0.93" /></linearGradient>
        <clipPath id={`${id}c`}><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <image href={view === 'top' ? topPic : sidePic} x={x - r * k} y={y - r * k} width={r * k * 2} height={r * k * 2} transform={turn ? `rotate(${turn} ${x} ${y})` : undefined} />
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={`url(#${id}n)`} />
        {children}
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#7fb6e6" strokeWidth="1.6" opacity="0.6" />
    </g>
  )
}

export function Moon({ x, y, r, red = 0, dim = 0 }) {
  const id = useKey()
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}h`} x1="0" x2="1" y1="0" y2="0"><stop offset="0.44" stopColor="#02040a" stopOpacity="0" /><stop offset="0.58" stopColor="#02040a" stopOpacity="0.93" /></linearGradient>
        <clipPath id={`${id}m`}><circle r={r} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}m)`}>
        <image href={moonPic} x={-r} y={-r} width={r * 2} height={r * 2} style={{ filter: 'brightness(2)' }} /><circle r={r} fill={`url(#${id}h)`} opacity={1 - red} />
        <circle r={r} fill="#02040a" opacity={0.9 * dim} />
        <circle r={r} fill="#d2492f" opacity={0.92 * red} />
      </g>
      <circle r={r} fill="none" stroke="#dfe6f2" strokeWidth="1.5" opacity="0.7" />
    </g>
  )
}

/** The light from the Sun's edges to `wide` above and below y at x = 1700. */
export function Sunbeam({ sun, y = sun.y, wide = 240, far = 760, children }) {
  const id = useKey()
  const far4 = sun.r + ((wide - sun.r) * (4000 - sun.x)) / (1700 - sun.x) // drawn on to x = 4000, for a very wide window
  const d = `M ${sun.x} ${sun.y - sun.r + 2} L 4000 ${y - far4} V ${y + far4} L ${sun.x} ${sun.y + sun.r - 2} Z`
  return (
    <g>
      <defs>
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={sun.x + sun.r * 0.77} x2={far} y1="0" y2="0"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="0.25" stopColor="#f3cf8c" stopOpacity="0.46" /><stop offset="1" stopColor="#d9c39a" stopOpacity="0.3" /></linearGradient>
        <clipPath id={`${id}k`}><path d={d} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}k)`}><path d={d} fill={`url(#${id}l)`} />{children}</g>
    </g>
  )
}
