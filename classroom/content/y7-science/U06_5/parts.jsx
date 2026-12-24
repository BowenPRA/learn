// content/y7-science/U06_5/parts.jsx
// The pieces the models of 6.5 share. The stage, its buttons and the line of words under
// the picture are 6.3's (U06_3/parts.jsx).
//   SunSky   what somebody on the Earth sees when they look at the Sun: every size and place
//            comes from seen() in sky.js, and the sky goes dark only when all of the Sun is hidden
//   Corona   the photograph of a total eclipse, its black disc `r` wide, its edges faded away
//   Sight    the straight lines from an eye to the two edges of the lamp or the Sun; a line
//            that meets the ball or the Moon stops there
//   Word     a label with a dark edge, for the space pictures
import { FONT, INK, SUN, SUN_LINE, stars } from './art.js'
import { svgText } from './words.js'
import { dimness, ease, mix } from './sky.js'
import { Pic } from '../U06_3/parts.jsx'
import totalPic from './images/total-solar.jpg'

export function Word({ lang, x, y, size = 30, anchor = 'middle', fill = '#ffffff', edge = '#1a2850', children }) {
  return <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke={edge} strokeWidth={edge ? 7 : 0} paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{children}</text>
}

/** Where the straight line from `a` to `b` first meets the disc, or null. */
function meets(a, b, disc) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const along = ((disc.x - a[0]) * dx + (disc.y - a[1]) * dy) / L
  const off = Math.abs((disc.x - a[0]) * dy - (disc.y - a[1]) * dx) / L
  if (off >= disc.r || along <= 0 || along >= L) return null
  const u = (along - Math.sqrt(disc.r * disc.r - off * off)) / L
  return [a[0] + dx * u, a[1] + dy * u]
}

export function Sight({ from, lamp, ball, color = '#1a5fa8', opacity = 1 }) {
  const L = Math.hypot(lamp.x - from.x, lamp.y - from.y)
  const turn = Math.asin(lamp.r / L), to = Math.atan2(lamp.y - from.y, lamp.x - from.x), far = Math.sqrt(L * L - lamp.r * lamp.r)
  return (
    <g opacity={opacity} fill="none" strokeLinecap="round">
      {[turn, -turn].map((d) => {
        const end = [from.x + far * Math.cos(to + d), from.y + far * Math.sin(to + d)]
        const hit = meets([from.x, from.y], end, ball)
        const [x, y] = hit || end
        return (
          <g key={d}>
            <line x1={from.x} y1={from.y} x2={x} y2={y} stroke={color} strokeWidth="5" strokeDasharray="14 11" />
            {hit && <path d={`M ${x - 9} ${y - 9} l 18 18 M ${x + 9} ${y - 9} l -18 18`} stroke="#d63b2f" strokeWidth="7" />}
          </g>
        )
      })}
    </g>
  )
}

export function Corona({ id, x, y, r, opacity = 1 }) {
  const w = r / 0.2355
  return (
    <g>
      <radialGradient id={`cor65-${id}`}><stop offset="0.62" stopColor="#ffffff" /><stop offset="0.98" stopColor="#000000" /></radialGradient>
      <mask id={`corm65-${id}`} maskUnits="userSpaceOnUse" x={x - w / 2} y={y - w / 2} width={w} height={w}><rect x={x - w / 2} y={y - w / 2} width={w} height={w} fill={`url(#cor65-${id})`} /></mask>
      <circle cx={x} cy={y} r={r} fill="#05070f" opacity={opacity} />
      <g mask={`url(#corm65-${id})`} opacity={opacity} style={{ mixBlendMode: 'screen' }}><image href={totalPic} x={x - w / 2} y={y - w / 2} width={w} height={w} /></g>
    </g>
  )
}

const DAY = [118, 190, 234], NIGHT = [15, 22, 48]
/** `v` is what seen() gives; R is how big the Sun is drawn. `hint` = how clearly the Moon's edge shows. */
export function SunSky({ id, x, y, w, h, v, cx = x + w / 2, cy = y + h / 2, R = 88, hint = 1, children }) {
  const k = R / v.sun, m = v.ball * k, mx = cx + v.apart * k
  const all = ease(v.cover, 0.985, 1), dim = dimness(v.cover)
  return (
    <g>
      <defs>
        <clipPath id={`sky65-${id}`}><rect x={x} y={y} width={w} height={h} rx="16" /></clipPath>
        <clipPath id={`sun65-${id}`}><circle cx={cx} cy={cy} r={R + 1} /></clipPath>
      </defs>
      <g clipPath={`url(#sky65-${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={mix(DAY, NIGHT, dim)} />
        {all > 0 && <g opacity={all}><Pic svg={stars(x + 10, y + 8, w - 20, h * 0.62, 26, 5)} /></g>}
        <circle cx={cx} cy={cy} r={R * 1.5} fill="#fff3b0" opacity={0.34 * (1 - v.cover)} />
        <circle cx={cx} cy={cy} r={R * 1.2} fill="#fff3b0" opacity={0.5 * (1 - v.cover)} />
        {all > 0 && <Corona id={id} x={mx} y={cy} r={m} opacity={all} />}
        <circle cx={cx} cy={cy} r={R} fill={SUN} stroke={SUN_LINE} strokeWidth="4" opacity={1 - all} />
        <g clipPath={`url(#sun65-${id})`}><circle cx={mx} cy={cy} r={m} fill="#141a2e" /></g>
        {all > 0 && <circle cx={mx} cy={cy} r={m} fill="#05070f" opacity={all} />}
        {hint > 0 && <circle cx={mx} cy={cy} r={m} fill="none" stroke={INK} strokeWidth="3.5" strokeDasharray="4 11" strokeLinecap="round" opacity={0.75 * hint * (1 - all)} />}
        {children}
      </g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill="none" stroke={INK} strokeWidth="4" />
    </g>
  )
}
