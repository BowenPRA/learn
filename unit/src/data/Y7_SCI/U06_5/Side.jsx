// The Sun, the Earth and the Moon's tilted path from the side: "Hit!" in the lesson and "An eclipse
// every month" in the activity. Heights and turns are real (utils/eclipseMarks.js, SIDE); the tilt is
// drawn 5 times too big, and the note says so.
//   m      the month, any number: 3.5 is half way from the 4th time to the 5th
//   nodes  NODES or FULL_NODES; `full`: the times are full Moons, on the other side of the Earth
//   part   how much of the real tilt the path has, 0 to 1
//   dark   0 to 1, how much of the shadow can be seen; `line`: only a straight line, as help
import earthPic from '../../../../../classroom/content/y7-science/U06_3/images/earth-asia.jpg'
import { svgText, t } from '../../../components/scenes/kit.js'
import { SIDE, placeAt, shadowOf, sideAt } from '../../../utils/eclipseMarks.js'
import { sideView } from './dates.js'
import { MoonBall, Pic, SunBall, Word } from './bits.jsx'
import { useKey } from './pics.js'

const { sun: SUN, earth: EARTH } = SIDE
const EARTH_DARK = shadowOf(SUN, EARTH).darkPath(3000)

const nodeAt = (nodes, m) => { const i = Math.max(0, Math.min(nodes.length - 2, Math.floor(m))); return nodes[i] + (nodes[i + 1] - nodes[i]) * (m - i) }

export default function Side({ box, lang, m, nodes, full = false, part = 1, dark = 0, hit = false, tall, figures = [], line = false, label }) {
  const id = useKey()
  const v = sideView(box, { full, tall })
  const node = nodeAt(nodes, m)
  const phi = (m - Math.floor(m)) * 360 + (full ? 180 : 0)
  const moon = sideAt(phi, node, part)
  const rings = [[], []]
  for (let f = 0; f <= 180; f += 5) for (const k of [0, 1]) { const p = sideAt(f + 180 * k, node, part); rings[k].push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`) }
  const sh = shadowOf(SUN, moon)
  const sunAt = v.upright ? { x: v.x - 34, y: 0, r: 82 } : SUN
  const x0 = Math.max(SUN.x, v.x - 10)
  const far = v.x + v.W + 60
  const side = (x) => SUN.r + ((x - SUN.x) * 230) / 900
  const ball = <MoonBall x={moon.x} y={moon.y} r={moon.r} red={full && hit ? dark : 0} />
  return (
    <svg viewBox={`${v.x} ${v.y} ${v.W} ${v.H}`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label || t(lang, 'The Sun, the Earth and the Moon’s tilted path, from the side', 'Le Soleil, la Terre et le chemin incliné de la Lune, de côté', 'השמש, כדור הארץ והמסלול הנטוי של הירח, מהצד')}>
      <defs>
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={Math.max(110, v.x)} x2="1400" y1="0" y2="0"><stop offset="0" stopColor="#ffe9a6" stopOpacity="0.9" /><stop offset="0.4" stopColor="#fbe3a0" stopOpacity="0.55" /><stop offset="1" stopColor="#e6cf9c" stopOpacity="0.25" /></linearGradient>
        <clipPath id={`${id}f`}><path d={`M${x0} ${-side(x0)}L${far} ${-side(far)}V${side(far)}L${x0} ${side(x0)}Z`} /></clipPath>
        <clipPath id={`${id}e`}><circle cx={EARTH.x} cy="0" r={EARTH.r} /></clipPath>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1={EARTH.x - 11} x2={EARTH.x + 19} y1="0" y2="0"><stop offset="0" stopColor="#02040a" stopOpacity="0" /><stop offset="1" stopColor="#02040a" stopOpacity="0.88" /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}f)`}>
        <rect x={x0} y="-900" width={far - x0} height="1800" fill={`url(#${id}l)`} />
        <path d={EARTH_DARK} fill="#04060d" opacity="0.95" />
        {!full && dark > 0 && <g fill="#04060d" opacity={dark}><path d={sh.palePath(2000)} opacity="0.4" /><path d={sh.darkPath(2000)} /></g>}
      </g>
      <path d={`M${rings[1].join('L')}`} fill="none" stroke="#aebbe0" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
      {!moon.front && ball}
      <SunBall {...sunAt} glow={1.5} />
      {!v.upright && <text x={SUN.x} y="11" fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="31" fontWeight="900" fill="#5a2f00" {...svgText(lang, 'middle')}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>}
      <g clipPath={`url(#${id}e)`}>
        <image href={earthPic} x={EARTH.x - EARTH.r * 1.03} y={-EARTH.r * 1.03} width={EARTH.r * 2.06} height={EARTH.r * 2.06} />
        <circle cx={EARTH.x} cy="0" r={EARTH.r} fill={`url(#${id}n)`} />
        {!full && hit && dark > 0 && <ellipse cx={EARTH.x - EARTH.r + 6} cy={(moon.y * 828) / (moon.x - SUN.x)} rx="13" ry="21" fill="#02040a" opacity={0.92 * dark} />}
      </g>
      <circle cx={EARTH.x} cy="0" r={EARTH.r} fill="none" stroke="#7fb6e6" strokeWidth="2" opacity="0.7" />
      {figures.map((f) => { const a = placeAt(f.deg); const [dx, dy] = [(a.x - 800) / 160, (a.y - 300) / 160]; return <g key={f.id} transform={`translate(${EARTH.x + dx * EARTH.r} ${dy * EARTH.r}) rotate(${f.deg - 90}) scale(${f.size || 0.7})`} className="pointer-events-none"><Pic svg={f.svg} /></g> })}
      <path d={`M${rings[0].join('L')}`} fill="none" stroke="#e2e9fb" strokeWidth="5" strokeDasharray="3 11" strokeLinecap="round" />
      {line && <path d={full ? `M${EARTH.x + EARTH.r} 0H${EARTH.x + 420}` : `M${x0 + 4} ${(moon.y * (x0 + 4 - SUN.x)) / (moon.x - SUN.x)}L${moon.x} ${moon.y}`} stroke="#ffffff" strokeWidth="5" strokeDasharray="14 11" strokeLinecap="round" fill="none" />}
      {moon.front && ball}
      <Word lang={lang} x={moon.x} y={moon.y - moon.r - 13} size={29}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={EARTH.x} y={EARTH.r + 36} size={29}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
    </svg>
  )
}
