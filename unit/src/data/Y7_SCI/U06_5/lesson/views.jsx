// The pictures the lesson's screens share: the same Sun, Earth, Moon and light as the toy of "Who Goes
// Dark?". Two of them show one moment of the eclipse of Phan Thiết, 1995: <Beach>, the sky from
// Vietnam, and <FromSpace>. The place of the Moon on its path, in degrees, runs both.
import coastPic from '../../../../../../classroom/content/y7-science/U06_3/images/ganh-da-dia.jpg'
import earthPic from '../../../../../../classroom/content/y7-science/U06_5/images/earth-top.jpg'
import { t } from '../../../../components/scenes/kit.js'
import { dimness, ease, shadowOf } from '../../../../utils/eclipseMarks.js'
import { MoonBall, SunBall, Word } from '../bits.jsx'
import { totalPic, useKey } from '../pics.js'
import { EARTH, MOON, PATH, SUN, US, moonOn, skyAt } from './phanThiet.js'

/** The Earth from above the North Pole; its right half is in the night. Children are cut off at its edge. */
export function EarthBall({ x, y, r, turn = 0, children }) {
  const id = useKey()
  return (
    <g className="pointer-events-none">
      <defs>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1={x - r * 0.15} x2={x + r * 0.26} y1="0" y2="0"><stop offset="0" stopColor="#02040a" stopOpacity="0" /><stop offset="1" stopColor="#02040a" stopOpacity="0.9" /></linearGradient>
        <clipPath id={`${id}c`}><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <image href={earthPic} x={x - r * 1.015} y={y - r * 1.015} width={r * 2.03} height={r * 2.03} transform={turn ? `rotate(${turn} ${x} ${y})` : undefined} />
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={`url(#${id}n)`} />
        {children}
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#7fb6e6" strokeWidth="2" opacity="0.7" />
    </g>
  )
}

/** The sunlight from the Sun to the right edge, `wide` each side of the middle at x = far. Children are the shadows in it. */
export function Light({ sun, from = sun.x, far, wide, children }) {
  const id = useKey()
  const half = (x) => sun.r - 2 + ((x - sun.x) * (wide - sun.r)) / (far - sun.x)
  const [a, b] = [from, far + 1400]
  const d = `M${a} ${sun.y - half(a)}L${b} ${sun.y - half(b)}V${sun.y + half(b)}L${a} ${sun.y + half(a)}Z`
  return (
    <g className="pointer-events-none">
      <defs>
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={Math.max(a, sun.x + sun.r * 0.7)} x2={far} y1="0" y2="0"><stop offset="0" stopColor="#ffe9a6" stopOpacity="0.95" /><stop offset="0.5" stopColor="#fbe3a0" stopOpacity="0.62" /><stop offset="1" stopColor="#e6cf9c" stopOpacity="0.4" /></linearGradient>
        <clipPath id={`${id}k`}><path d={d} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}k)`}><path d={d} fill={`url(#${id}l)`} /><g fill="#04060d">{children}</g></g>
    </g>
  )
}

// ── the eclipse of 24 October 1995, from two places (the deck's hide.jsx) ─────
const EARTH_DARK = shadowOf(SUN, EARTH).darkPath(3000)

/** From space. `ray`: one ray of light that the Moon stops; `hint`: the way it goes. */
export function FromSpace({ lang, deg, ray = false, bright = 0, shade = true, words = true }) {
  const id = useKey()
  const moon = moonOn(deg)
  const sh = shadowOf(SUN, moon)
  const arc = (d) => { const p = moonOn(d); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}` }
  const spot = ease(skyAt(deg).cover, 0.7, 1)
  return (
    <svg viewBox="-30 0 790 500" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The Sun, the Moon and the Earth, seen from space', 'Le Soleil, la Lune et la Terre, vus de l’espace', 'השמש, הירח וכדור הארץ מהחלל')}>
      <Light sun={SUN} far={760} wide={236}>
        {shade && <><path d={sh.palePath(3000)} opacity="0.42" /><path d={sh.darkPath(PATH)} opacity="0.95" /></>}
        <path d={EARTH_DARK} opacity="0.95" />
      </Light>
      <path d={`M${arc(46)}A${PATH} ${PATH} 0 0 0 ${arc(-46)}`} fill="none" stroke="#cdd8f3" strokeWidth="3.5" strokeDasharray="3 11" strokeLinecap="round" opacity="0.85" />
      <SunBall {...SUN} glow={1.45} />
      <EarthBall {...EARTH}>
        {shade && spot > 0 && <g opacity={spot}><circle cx={US.x} cy={US.y} r="46" fill={`url(#${id}g)`} /></g>}
        <radialGradient id={`${id}g`}><stop offset="0.25" stopColor="#000" stopOpacity="0.96" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </EarthBall>
      {ray && <g strokeLinecap="round"><path d={`M${SUN.x + SUN.r + 6} ${moon.y + 4}H${moon.x - MOON - 3}`} stroke="#fff6cf" strokeWidth="7" /><circle cx={moon.x - MOON - 2} cy={moon.y + 4} r="9" fill="#e0352b" stroke="#fff" strokeWidth="2.5" /></g>}
      <MoonBall {...moon} />
      {bright > 0 && <g opacity={bright}><circle cx={moon.x} cy={moon.y} r={MOON * 2.1} fill="#fff6cf" opacity="0.4" /><circle cx={moon.x} cy={moon.y} r={MOON} fill="#fffbe3" /></g>}
      <path d={`M${US.x - 2} ${US.y + 9}L${US.x - 24} 366`} stroke="#fff" strokeWidth="3" /><circle cx={US.x} cy={US.y} r="8" fill="#e0352b" stroke="#fff" strokeWidth="3" />
      {words && <>
        <text x={SUN.x + 14} y={SUN.y + 12} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="34" fontWeight="900" fill="#5a2f00" textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>
        <Word lang={lang} x={moon.x} y={moon.y - MOON - 14}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
        <Word lang={lang} x={EARTH.x} y={EARTH.y - EARTH.r - 16}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
        <Word lang={lang} x={US.x - 40} y={396} fill="#ffd400">{t(lang, 'Vietnam', 'Vietnam', 'וייטנאם')}</Word>
      </>}
    </svg>
  )
}

const STARS = [[-310, -260], [-250, -150], [-390, -190], [-200, -310], [220, -290], [310, -220], [260, -120], [390, -300], [420, -160], [-440, -320], [140, -190], [-140, -180], [470, -250], [-480, -120], [60, -330]]
/** The beach in Vietnam under the Sun: `v` is what seen() gives. It goes dark only when all of the Sun is hidden. */
export function Beach({ v, lang, R = 116, cloud = false, extra = 0, edge = false }) {
  const id = useKey()
  const k = R / v.sun
  const m = v.ball * k
  const x = v.apart * k
  const w = m / 0.471 // the black disc is 47.1 % of the photo
  const dim = Math.min(1, dimness(v.cover) + extra)
  const all = ease(v.cover, 0.985, 1)
  const glare = (1 - v.cover) ** 0.6
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
      <div className="absolute inset-0" style={{ filter: `brightness(${1 - 0.84 * dim}) saturate(${1 + 0.5 * dim})` }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(#4f86c0, #a3c6e4)' }} />
        <img src={coastPic} alt={t(lang, 'Rocks, a round boat and the sea in Vietnam, under a blue sky', 'Des rochers, un bateau rond et la mer au Vietnam, sous un ciel bleu', 'סלעים, סירה עגולה והים בווייטנאם, תחת שמיים כחולים')} draggable={false} className="absolute left-0 max-w-none object-cover object-left" style={{ top: '36%', height: '80%', width: '100%', maskImage: 'linear-gradient(transparent, #000 16%)', WebkitMaskImage: 'linear-gradient(transparent, #000 16%)' }} />
      </div>
      <div className="absolute inset-x-0" style={{ top: '46%', height: '22%', opacity: 0.34 * all, background: 'linear-gradient(transparent, #c8672a 90%, transparent)', mixBlendMode: 'screen' }} />
      <svg viewBox="-500 -500 1000 1000" className="absolute max-w-none overflow-visible" style={{ left: '50%', top: '36%', width: '115cqh', height: '115cqh', transform: 'translate(-50%, -50%)' }} aria-hidden="true">
        <defs>
          <radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#fff6cf" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6cf" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}s`}><stop offset="0.55" stopColor="#fffdf0" /><stop offset="1" stopColor="#ffd84a" /></radialGradient>
          <radialGradient id={`${id}f`}><stop offset="0.6" stopColor="#ffffff" /><stop offset="0.98" stopColor="#000000" /></radialGradient>
          <mask id={`${id}r`} maskUnits="userSpaceOnUse" x={x - w} y={-w} width={2 * w} height={2 * w}><circle cx={x} cy="0" r={w} fill={`url(#${id}f)`} /></mask>
          <clipPath id={`${id}d`}><circle r={R + 1} /></clipPath>
        </defs>
        {all > 0 && STARS.map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3.4 + (i % 3)} fill="#fff" opacity={all * 0.9} />)}
        <circle r={R * (1.5 + 1.9 * glare)} fill={`url(#${id}g)`} opacity={0.9 * glare} />
        {all > 0 && <g mask={`url(#${id}r)`} opacity={all} style={{ mixBlendMode: 'screen' }}><image href={totalPic} x={x - w} y={-w} width={2 * w} height={2 * w} /></g>}
        <circle r={R} fill={`url(#${id}s)`} opacity={1 - all} />
        <g clipPath={`url(#${id}d)`}><circle cx={x} r={m} fill="#16233f" /></g>
        {all > 0 && <circle cx={x} r={m} fill="#04060d" opacity={all} />}
        {edge && <circle cx={x} r={m + 4} fill="none" stroke="#8ddb5e" strokeWidth="13" />}
        {cloud && <g className="animate-in fade-in slide-in-from-left-10 duration-700"><path d="M-250 70Q-300 -20 -200 -50Q-180 -150 -60 -120Q20 -190 110 -110Q230 -120 230 -10Q300 60 190 90H-190Q-230 95 -250 70Z" fill="#5c6675" stroke="#434c59" strokeWidth="8" /><path d="M-190 60Q-60 86 170 58" stroke="#7c8696" strokeWidth="14" fill="none" strokeLinecap="round" /></g>}
      </svg>
    </div>
  )
}

/** Two pictures of the same moment, side by side; on a phone one over the other. */
export function TwoPages({ upright, left, right, lang, names }) {
  const tag = 'absolute z-10 rounded-full bg-[#101a2c]/85 px-3 py-0.5 text-sm font-black text-white sm:text-lg short:!text-xs'
  return (
    <div dir="ltr" className={`grid h-full overflow-hidden rounded-3xl border-4 border-white bg-[#070b16] ${upright ? 'grid-rows-2' : 'grid-cols-[46fr_54fr]'}`}>
      <div className={`relative overflow-hidden border-white ${upright ? 'border-b-4' : 'border-r-4'}`}>{left}<span dir={lang === 'he' ? 'rtl' : undefined} className={`${tag} left-2 top-2`}>{names?.[0] || t(lang, 'from Vietnam', 'vu du Vietnam', 'מווייטנאם')}</span></div>
      <div className="relative overflow-hidden">{right}<span dir={lang === 'he' ? 'rtl' : undefined} className={`${tag} left-2 top-2`}>{names?.[1] || t(lang, 'from space', 'vu de l’espace', 'מהחלל')}</span><span dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-1.5 right-3 text-xs font-bold italic text-white/75 sm:text-base short:!text-[11px]">{t(lang, 'not to scale', 'pas à l’échelle', 'לא בקנה מידה')}</span></div>
    </div>
  )
}
/** Two straight lines from an eye to the edges of the Sun; one that meets the Moon stops there. */
export function Sight({ from, sun, moon, color = '#ffffff', width = 5 }) {
  const L = Math.hypot(sun.x - from.x, sun.y - from.y)
  const turn = Math.asin(sun.r / L)
  const to = Math.atan2(sun.y - from.y, sun.x - from.x)
  const far = Math.sqrt(L * L - sun.r * sun.r)
  return (
    <g fill="none" strokeLinecap="round" className="pointer-events-none">
      {[turn, -turn].map((d) => {
        const [dx, dy] = [far * Math.cos(to + d), far * Math.sin(to + d)]
        let u = 1
        if (moon) {
          const along = ((moon.x - from.x) * dx + (moon.y - from.y) * dy) / far
          const off = Math.abs((moon.x - from.x) * dy - (moon.y - from.y) * dx) / far
          if (off < moon.r && along > 0 && along < far) u = (along - Math.sqrt(moon.r ** 2 - off ** 2)) / far
        }
        const [x, y] = [from.x + dx * u, from.y + dy * u]
        return <g key={d}><path d={`M${from.x} ${from.y}L${x} ${y}`} stroke="#04060d" strokeWidth={width + 4} opacity="0.55" /><path d={`M${from.x} ${from.y}L${x} ${y}`} stroke={color} strokeWidth={width} strokeDasharray="14 11" />{u < 1 && <path d={`M${x - 9} ${y - 9}l18 18m0 -18l-18 18`} stroke="#ff4d3a" strokeWidth={width + 2} />}</g>
      })}
    </g>
  )
}
