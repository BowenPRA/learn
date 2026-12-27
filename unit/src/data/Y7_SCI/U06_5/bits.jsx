// The pieces every picture of the 6.5 unit shares. The photos of the Moon, the Earth and the black
// Sun are the classroom deck's.
import { FONT, svgText, t } from '../../../components/scenes/kit.js'
import { SKY } from './art.js'
import { moonPic, totalPic, useKey } from './pics.js'

export const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

/** Words written straight on a picture, white with a dark edge. */
export const Word = ({ x, y, size = 30, fill = '#ffffff', edge = '#05080f', anchor = 'middle', lang, children }) => (
  <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke={edge} strokeWidth={size * 0.22} paintOrder="stroke" strokeLinejoin="round" className="pointer-events-none" {...svgText(lang, anchor)}>{children}</text>
)

/** The night of space behind a whole screen. */
export const Space = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(ellipse at 60% 45%, #131c34 0%, #090e1b 55%, #04060c 100%)' }}>
    {SKY.map(([x, y, r, o], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, opacity: o }} />)}
  </div>
)

/** The Sun: { x, y, r }, `on` 0 to 1 how bright it is. */
export function SunBall({ x, y, r, on = 1, glow = 1.7 }) {
  const id = useKey()
  return (
    <g className="pointer-events-none">
      <defs>
        <radialGradient id={`${id}a`}><stop offset="0" stopColor="#fffbe3" /><stop offset="0.6" stopColor="#ffe27a" /><stop offset="1" stopColor="#ffab1f" /></radialGradient>
        <radialGradient id={`${id}b`}><stop offset={0.9 / glow} stopColor="#ffc24a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb02e" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}c`}><stop offset="0" stopColor="#6d5a37" /><stop offset="1" stopColor="#43361f" /></radialGradient>
      </defs>
      {on < 1 && <circle cx={x} cy={y} r={r} fill={`url(#${id}c)`} stroke="#8b7448" strokeWidth={r * 0.04} />}
      {on > 0 && <g opacity={on}><circle cx={x} cy={y} r={r * glow} fill={`url(#${id}b)`} /><circle cx={x} cy={y} r={r} fill={`url(#${id}a)`} /></g>}
    </g>
  )
}

/** The Moon, a real photo. `half` 0 to 1: its right half in the dark; `red`, `dim` (in a shadow) 0 to 1. */
export function MoonBall({ x, y, r, half = 1, red = 0, dim = 0, ring = true, children }) {
  const id = useKey()
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}h`} x1="0" x2="1" y1="0" y2="0"><stop offset="0.44" stopColor="#02040a" stopOpacity="0" /><stop offset="0.57" stopColor="#02040a" stopOpacity="0.93" /></linearGradient>
        <clipPath id={`${id}m`}><circle r={r} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}m)`}>
        <image href={moonPic} x={-r} y={-r} width={r * 2} height={r * 2} style={{ filter: 'brightness(1.9)' }} />
        {half > 0 && <circle r={r} fill={`url(#${id}h)`} opacity={half * (1 - red)} />}
        {dim > 0 && <circle r={r} fill="#02040a" opacity={0.88 * dim} />}
        {red > 0 && <circle r={r} fill="#d2492f" opacity={0.86 * red} />}
        {children}
      </g>
      {ring && <circle r={r} fill="none" stroke="#dfe6f2" strokeWidth={Math.max(1.5, r * 0.04)} opacity="0.75" />}
    </g>
  )
}

/**
 * The Sun as somebody sees it through eclipse glasses, `size` 100 wide, its middle at (0, 0): `v` is what
 * seen() gives. When all of it is hidden, the photo of the black Sun. `sky`: in the open sky, not in a black circle.
 */
export function SunView({ v, r = 34, back = '#05070e', edge = null, sky = false }) {
  const id = useKey()
  const k = r / v.sun
  const m = v.ball * k
  const x = v.apart * k
  const all = v.cover >= 0.99
  const w = r / 0.2355
  return (
    <g>
      <defs>
        <radialGradient id={`${id}s`}><stop offset="0" stopColor="#ffe9a0" /><stop offset="0.7" stopColor="#ffc93d" /><stop offset="1" stopColor="#ff9a1f" /></radialGradient>
        <radialGradient id={`${id}g`}><stop offset="0.5" stopColor="#ffa62e" stopOpacity="0.55" /><stop offset="1" stopColor="#ffa62e" stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}c`}><circle r="50" /></clipPath><clipPath id={`${id}d`}><circle r={r + 0.6} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        {!sky && <circle r="50" fill={back} />}
        {all ? <g style={sky ? { mixBlendMode: 'screen' } : undefined}><image href={totalPic} x={-w / 2} y={-w / 2} width={w} height={w} /></g>
          : <g><circle r={r * 1.45} fill={`url(#${id}g)`} /><circle r={r} fill={`url(#${id}s)`} />{v.cover > 0 && <g clipPath={`url(#${id}d)`}><circle cx={x} r={m} fill={sky ? '#1c2a4a' : back} /></g>}</g>}
        {all && sky && <circle r={r * 1.0} fill="#04060d" />}
      </g>
      {edge && <circle r="50" fill="none" stroke={edge} strokeWidth="5" />}
    </g>
  )
}

/** The note every space picture carries. */
export const NotToScale = ({ lang, words, className = '' }) => (
  <span dir={lang === 'he' ? 'rtl' : undefined} className={`pointer-events-none absolute text-xs font-bold italic text-white/75 sm:text-base short:!text-[11px] ${className}`}>{words || t(lang, 'not to scale', 'pas à l’échelle', 'לא בקנה מידה')}</span>
)

/** The Moon as we see it: the part `lit` (0 to 1) of its face is bright, on the right. `turn` in degrees; `red` in an eclipse. */
export function MoonPhase({ r, lit = 1, turn = 0, red = 0, dark = 0.94, ring = 0.35 }) {
  const id = useKey()
  const rx = Math.abs(r * (1 - 2 * lit))
  return (
    <g transform={turn ? `rotate(${turn})` : undefined}>
      <clipPath id={`${id}p`}><circle r={r} /></clipPath>
      <g clipPath={`url(#${id}p)`}>
        <image href={moonPic} x={-r} y={-r} width={r * 2} height={r * 2} transform={turn ? `rotate(${-turn})` : undefined} style={{ filter: `brightness(${red ? 1.7 : lit < 0.35 ? 2.3 : 1.6})` }} />
        {red > 0 && <circle r={r} fill="#cf4a2c" opacity={red * 0.95} style={{ mixBlendMode: 'multiply' }} />}
        {lit < 0.995 && <path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${rx} ${r} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-r}Z`} fill="#070b18" opacity={dark} />}
      </g>
      <circle r={r} fill="none" stroke="#9fb0d6" strokeWidth={Math.max(1, r * 0.02)} opacity={ring} />
    </g>
  )
}

/** What a picture shows, written across its top edge. */
export const Caption = ({ lang, children }) => <span dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute inset-x-0 top-0 bg-black/55 px-1 py-0.5 text-center text-[13px] font-black leading-tight text-white sm:py-1 sm:text-base short:!py-0 short:!text-[11px]">{children}</span>

const WINDOW_STARS = [[-138, -96, 2], [-104, -58, 1.6], [-120, -20, 1.4], [-70, -104, 1.5], [112, -100, 2], [134, -52, 1.5], [96, -30, 1.7], [66, -92, 1.4], [-34, -112, 1.3], [142, -8, 1.3], [-146, 20, 1.6], [30, -114, 1.6]]
/**
 * A window: somebody big, on the grass, under the sky they have now. `sun` is what seen() gives (day);
 * `moon` = { lit, red } or null (night). `dark` 0 to 1. `whole`: nothing is cut off, for a poster.
 */
export function SkyWindow({ svg, sun = null, moon = null, dark = 0, scale = 1.4, className = '', label, lang, name, x = 0, whole = false }) {
  const id = useKey()
  const mixed = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * dark)).join(' ')})`
  return (
    <div className={`overflow-hidden rounded-3xl border-4 border-white shadow-2xl ${/absolute/.test(className) ? '' : 'relative'} ${className}`}>
      <svg viewBox="-150 -120 300 240" className="absolute inset-0 h-full w-full" preserveAspectRatio={whole ? 'xMidYMid meet' : 'xMidYMid slice'} role="img" aria-label={label || name}>
        <defs><linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mixed([74, 144, 208], [8, 12, 34])} /><stop offset="0.75" stopColor={mixed([176, 218, 246], [38, 44, 88])} /></linearGradient></defs>
        <rect x="-900" y="-120" width="1800" height="240" fill={`url(#${id}s)`} /><rect x="-900" y="-900" width="1800" height="781" fill={mixed([74, 144, 208], [8, 12, 34])} />
        {dark > 0.5 && (whole ? [...WINDOW_STARS, ...WINDOW_STARS.map(([sx, sy, r]) => [sx * 1.9 + (sx > 0 ? 40 : -40), sy * 0.8 - 14, r]), ...WINDOW_STARS.map(([sx, sy, r]) => [sx * 0.9, sy - 150, r])] : WINDOW_STARS).map(([sx, sy, r]) => <circle key={`${sx}${sy}`} cx={sx} cy={sy} r={r} fill="#fff" opacity="0.9" />)}
        {sun && <g transform="translate(0 -52)"><SunView v={sun} r={sun.cover >= 0.99 ? 25 : 27} sky /></g>}
        {moon && <g transform={`translate(${x} -44)`}><circle r="58" fill={moon.red ? '#d2553a' : '#dfe8ff'} opacity="0.1" /><MoonPhase r={40} lit={moon.lit ?? 1} red={moon.red || 0} turn={moon.turn || 0} dark={0.86} /></g>}
        <path d="M-900 96Q-300 84 -150 72Q-60 60 0 66T220 72T900 90V900H-900Z" fill={mixed([116, 184, 72], [24, 52, 40])} />
        <g transform={`translate(${moon ? -x * 0.8 : 0} 106) scale(${scale})`} style={{ filter: `brightness(${1 - 0.35 * dark})` }}><Pic svg={svg} /></g>
      </svg>
      {name && <Caption lang={lang}>{name}</Caption>}
    </div>
  )
}
