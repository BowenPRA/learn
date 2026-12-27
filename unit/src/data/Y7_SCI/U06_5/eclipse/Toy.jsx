// THE TOY OF "WHO GOES DARK?": a small round Earth with grass and people on its edge, the Sun on the
// left and the Moon on its path. Everything in the light is worked out from where the Moon is
// (utils/eclipseMarks.js): the shadow, the piece of sky over every place, what everybody does.
//
//   <Toy box lang stop light figures ghost line tone>
//     stop      where the Moon is, 0 to 46 and on, any number (it glides)
//     light     0 the Sun is off, 1 its light has reached everything
//     figures   [{ id, deg, svg, says, size, name, mark, can }]; `can`: it can be tapped, and `onTap(id)` is told
//     ghost     a stop: where the shadow went the last time, as a dotted line
//     line      a line from an eye: { from: deg, to: 'moon' | 'ground' }
//   plain     without the grass and the sky, for the lesson
//   view      which part of it a box shows (view.js)
//   <MoonKeys>  the two buttons that move the Moon; hold one to run
import { useEffect, useMemo, useRef } from 'react'
import { t, useBox } from '../../../../components/scenes/kit.js'
import earthPic from '../../../../../../classroom/content/y7-science/U06_5/images/earth-top.jpg'
import { TOY, ease, moonAt, moonIn, offBy, placeAt, shadowGoes, shadowOf } from '../../../../utils/eclipseMarks.js'
import { lightAt, viewOf } from './view.js'
import { MoonBall, Pic, SunBall, Word } from '../bits.jsx'
import { moonPic, useKey } from '../pics.js'
import { seeded } from '../art.js'

const { sun: SUN, earth: EARTH, path: PATH } = TOY
const RAD = Math.PI / 180
const GRASS = 18 // how thick the ring of grass is
const SKYTOP = 286 // how far out the sky over a place goes

const mix = (a, b, u) => a.map((v, i) => Math.round(v + (b[i] - v) * u))
const rgb = (c) => `rgb(${c.join(' ')})`
const at = (r, deg) => `${(EARTH.x - r * Math.cos(deg * RAD)).toFixed(1)} ${(EARTH.y - r * Math.sin(deg * RAD)).toFixed(1)}`
const wedge = (a, b, r0, r1) => `M${at(r0, a)}L${at(r1, a)}A${r1} ${r1} 0 ${b - a > 180 ? 1 : 0} 1 ${at(r1, b)}L${at(r0, b)}A${r0} ${r0} 0 ${b - a > 180 ? 1 : 0} 0 ${at(r0, a)}Z`

const STEP = 3
const DEGS = Array.from({ length: 360 / STEP }, (_, i) => -180 + i * STEP + STEP / 2)
const LEVELS = 20
const NIGHT = [13, 20, 48]
const DUSK = [176, 120, 128]
const DAY = [126, 196, 246]
const colour = (u) => (u < 0.35 ? mix(NIGHT, DUSK, (u / 0.35) * 0.8) : mix(mix(NIGHT, DUSK, 0.8), DAY, Math.min(1, (u - 0.35) / 0.35)))
const RINGSTARS = (() => { const r = seeded(31); return Array.from({ length: 150 }, () => [-180 + r() * 360, EARTH.r + 26 + r() * 92, 1.3 + r() * 1.9]) })()
const TUFTS = (() => { const r = seeded(7); return Array.from({ length: 60 }, (_, i) => [i * 6 - 178 + r() * 3, 5 + r() * 6]) })()

/** Neighbouring places with the same light, as one piece: [from, to, level]. */
const runs = (list) => list.reduce((out, l, i) => { const a = -180 + i * STEP; const last = out[out.length - 1]; if (last && last[2] === l) last[1] = a + STEP; else out.push([a, a + STEP, l]); return out }, [])

/** The ring of sky and grass round the Earth, lit place by place. `on` 0 to 1. */
function Ring({ stop, on }) {
  const id = useKey()
  const cells = useMemo(() => DEGS.map((d) => lightAt(d, stop)), [stop])
  const off = [52, 66, 104]
  const level = (u) => Math.round(u * (LEVELS - 1))
  return (
    <g className="pointer-events-none">
      <defs>
        {Array.from({ length: LEVELS }, (_, i) => {
          const c = rgb(mix(off, colour(i / (LEVELS - 1)), on))
          return <radialGradient key={i} id={`${id}${i}`} gradientUnits="userSpaceOnUse" cx={EARTH.x} cy={EARTH.y} r={SKYTOP}><stop offset="0.56" stopColor={c} stopOpacity="0.97" /><stop offset="0.82" stopColor={c} stopOpacity="0.72" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
        })}
      </defs>
      {runs(cells.map((u) => (on > 0 ? level(u) : 0))).map(([a, b, l]) => (b - a >= 360 ? <circle key={a} cx={EARTH.x} cy={EARTH.y} r={SKYTOP} fill={`url(#${id}${l})`} /> : <path key={a} d={wedge(a, b, EARTH.r - 3, SKYTOP)} fill={`url(#${id}${l})`} />))}
      {RINGSTARS.map(([d, r, s], i) => { const u = 1 - Math.min(1, lightNear(cells, d) / 0.3); const o = on * u; return o > 0.02 && <circle key={i} cx={EARTH.x - r * Math.cos(d * RAD)} cy={EARTH.y - r * Math.sin(d * RAD)} r={s} fill="#fff" opacity={o} /> })}
      {DEGS.map((d, i) => { const u = 1 - on * (1 - cells[i]) * 0.72 - (1 - on) * 0.3; return <path key={d} d={wedge(d - STEP / 2 - 0.15, d + STEP / 2 + 0.15, EARTH.r - GRASS, EARTH.r)} fill={rgb(mix([14, 30, 26], [116, 184, 72], u))} /> })}
      {TUFTS.map(([d, h], i) => { const u = 1 - on * (1 - lightNear(cells, d)) * 0.72 - (1 - on) * 0.3; return <path key={i} d={`M${at(EARTH.r - 1, d - 1.6)}L${at(EARTH.r + h, d - 1)}L${at(EARTH.r + 1, d)}L${at(EARTH.r + h * 0.8, d + 1.2)}L${at(EARTH.r - 1, d + 1.8)}Z`} fill={rgb(mix([14, 30, 26], [96, 160, 58], u))} /> })}
    </g>
  )
}
const lightNear = (cells, deg) => cells[Math.max(0, Math.min(cells.length - 1, Math.floor((deg + 180) / STEP)))]

/** The Earth itself: the photo from above the North Pole, its night side dark when the Sun is on. */
function Globe({ on, r = EARTH.r - GRASS + 1 }) {
  const id = useKey()
  return (
    <g className="pointer-events-none">
      <defs>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1={EARTH.x - r * 0.15} x2={EARTH.x + r * 0.26} y1="0" y2="0"><stop offset="0" stopColor="#02040a" stopOpacity="0" /><stop offset="1" stopColor="#02040a" stopOpacity="0.86" /></linearGradient>
        <clipPath id={`${id}c`}><circle cx={EARTH.x} cy={EARTH.y} r={r} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <image href={earthPic} x={EARTH.x - r * 1.015} y={EARTH.y - r * 1.015} width={r * 2.03} height={r * 2.03} />
        <rect x={EARTH.x - r} y={EARTH.y - r} width={r * 2} height={r * 2} fill={`url(#${id}n)`} opacity={on} />
        <rect x={EARTH.x - r} y={EARTH.y - r} width={r * 2} height={r * 2} fill="#02040a" opacity={0.34 * (1 - on)} />
      </g>
      <circle cx={EARTH.x} cy={EARTH.y} r={r} fill="none" stroke="#12351d" strokeWidth="3" opacity="0.7" />
    </g>
  )
}

const EARTH_DARK = shadowOf(SUN, EARTH).darkPath(2600)
const FAN = `M${SUN.x} ${SUN.y - SUN.r + 2}L3400 -1110V1710L${SUN.x} ${SUN.y + SUN.r - 2}Z`

/** The sunlight, and the two shadows in it. It runs out of the Sun as `light` goes from 0 to 1. */
function Beam({ moon, light, x0, far, moonShadow }) {
  const id = useKey()
  const from = Math.max(SUN.x, x0 - 20)
  const sh = shadowOf(SUN, moon)
  return (
    <g className="pointer-events-none">
      <defs>
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={Math.max(SUN.x + 70, x0)} x2="1500" y1="0" y2="0"><stop offset="0" stopColor="#ffe9a6" stopOpacity="0.95" /><stop offset="0.35" stopColor="#fbe3a0" stopOpacity="0.66" /><stop offset="1" stopColor="#e6cf9c" stopOpacity="0.28" /></linearGradient>
        <clipPath id={`${id}k`}><rect x={from} y="-1200" width={Math.max(0, light * (far - from + 40))} height="3000" /></clipPath>
        <clipPath id={`${id}f`}><path d={FAN} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}k)`}>
        <path d={FAN} fill={`url(#${id}l)`} />
        <g clipPath={`url(#${id}f)`} fill="#04060d">
          {moonShadow && <><path d={sh.palePath(2400)} opacity="0.42" /><path d={sh.darkPath(2400)} opacity="0.94" /></>}
          <path d={EARTH_DARK} opacity="0.95" />
        </g>
      </g>
    </g>
  )
}

/** Where the straight line from the Sun past the Moon goes: to the Earth, or past it. */
function aimed(stop) {
  const m = moonAt(stop)
  const L = Math.hypot(m.x - SUN.x, m.y - SUN.y)
  const u = [(m.x - SUN.x) / L, (m.y - SUN.y) / L]
  const deg = shadowGoes(stop)
  if (typeof deg === 'number') { const p = placeAt(deg); return { ...p, u, hit: true } }
  const far = deg === 'behind' ? L + 120 : L + 420
  return { x: SUN.x + u[0] * far, y: SUN.y + u[1] * far, u, hit: false }
}
function Straight({ stop, color, x0, cross = false, width = 5 }) {
  const e = aimed(stop)
  const from = Math.max(SUN.x + SUN.r * 0.96, x0 + 4)
  const y = SUN.y + ((from - SUN.x) * e.u[1]) / e.u[0]
  return (
    <g className="pointer-events-none" strokeLinecap="round" fill="none">
      <path d={`M${from} ${y}L${e.x} ${e.y}`} stroke="#04060d" strokeWidth={width + 5} opacity="0.5" /><path d={`M${from} ${y}L${e.x} ${e.y}`} stroke={color} strokeWidth={width} strokeDasharray="16 13" />
      {cross && !e.hit && <path d={`M${e.x - 13} ${e.y - 13}l26 26m0 -26l-26 26`} stroke="#ff6b57" strokeWidth="9" />}
    </g>
  )
}

export default function Toy({ box, lang, stop, light, view, figures = [], ghost = null, line = null, sight = null, way = 0, label, sunName = true, plain = false, onTap, children }) {
  const v = viewOf(box, view)
  const moon = moonAt(stop)
  const s = offBy(stop)
  const on = ease(light, 0.42, 0.9)
  const inside = moonIn(stop)
  const wide = shadowOf(SUN, EARTH).dark(moon.x - EARTH.x)
  const off = moon.y - EARTH.y
  const sunAt = v.upright ? { x: v.x - 62, y: SUN.y, r: 116 } : SUN
  const key = useKey()
  const low = moon.y + TOY.moon + 40 > v.y + v.H || (moon.y < 262 && moon.y - TOY.moon - 46 < v.y) // no room for its name under it, or over it
  return (
    <svg viewBox={`${v.x} ${v.y} ${v.W} ${v.H}`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label || t(lang, 'A toy Earth with people and animals on its edge, the Sun on the left and the Moon on its path', 'Une petite Terre avec des gens et des animaux sur son bord, le Soleil à gauche et la Lune sur son chemin', 'כדור ארץ קטן עם אנשים וחיות על הקצה שלו, השמש משמאל והירח על המסלול שלו')}>
      {light > 0 && <Beam moon={moon} light={light} x0={v.x} far={v.x + v.W} moonShadow={Math.abs(s) < TOY.stops / 4} />}
      {light > 0 && <><linearGradient id={`${key}t`} x1="0" x2="0" y1="0" y2="1"><stop offset="0.62" stopColor="#070b16" stopOpacity="0.86" /><stop offset="1" stopColor="#070b16" stopOpacity="0" /></linearGradient><rect x={v.x - 40} y={v.y - 210} width={v.W + 80} height="280" fill={`url(#${key}t)`} className="pointer-events-none" /></>}
      <circle cx={EARTH.x} cy={EARTH.y} r={PATH} fill="none" stroke="#cdd8f3" strokeWidth="3.5" strokeDasharray="3 12" strokeLinecap="round" opacity="0.75" />
      {!plain && <Ring stop={stop} on={on} />}
      <Globe on={on} r={plain ? EARTH.r : undefined} />
      <SunBall {...sunAt} on={ease(light, 0, 0.25)} glow={v.upright ? 1.35 : 1.6} />
      {sunName && !v.upright && <text x={SUN.x} y={SUN.y + 13} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="36" fontWeight="900" fill={light > 0 ? '#5a2f00' : '#e8d9b5'} textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>}
      {ghost != null && <><g opacity="0.45"><circle {...{ cx: moonAt(ghost).x, cy: moonAt(ghost).y }} r={TOY.moon} fill="none" stroke="#ffb3a6" strokeWidth="4" strokeDasharray="8 8" /></g><Straight stop={ghost} color="#ff9c8a" x0={v.x} cross /></>}
      {line != null && <Straight stop={line} color="#ffffff" x0={v.x} width={6} cross />}
      {figures.map((f) => <Figure key={f.id} f={f} onTap={onTap} dark={on * (1 - lightAt(f.deg, stop))} />)}
      <MoonBall {...moon} half={on} red={on > 0.5 && inside === 'all' ? 1 : 0} />
      {on > 0.5 && inside === 'part' && ( // a round bite: the edge of the Earth's shadow, at its true size
        <g transform={`translate(${moon.x} ${moon.y})`}><clipPath id={`${key}b`}><circle r={TOY.moon - 0.5} /></clipPath><g clipPath={`url(#${key}b)`}><image href={moonPic} x={-TOY.moon} y={-TOY.moon} width={TOY.moon * 2} height={TOY.moon * 2} style={{ filter: 'brightness(1.9)' }} /><circle cy={-off} r={wide} fill="#180704" opacity="0.93" /></g></g>
      )}
      {way !== 0 && <Way stop={stop} d={way} />}
      {!v.upright && <Word x={low ? moon.x - TOY.moon - 12 : moon.x} y={low ? moon.y + 12 : moon.y < 262 ? moon.y - TOY.moon - 14 : moon.y + TOY.moon + 34} anchor={low ? 'end' : 'middle'} size={30} lang={lang}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>}
      {figures.filter((f) => f.says).map((f) => { const w = placeAt(f.deg + (f.sayTo ?? 14), 122 * (f.size || 0.95)); return <Word key={f.id} x={w.x} y={w.y + 10} size={29} fill={f.saysFill || '#ffe08a'} lang={lang}>{f.says}</Word> })}
      {sight && figures.filter((f) => sight[f.id]).map((f) => <SightLine key={f.id} deg={f.deg} moon={moon} ok={sight[f.id] === 'yes'} />)}
      {children?.(v)}
    </svg>
  )
}

/** The line from an eye to the Moon. On the day side it runs into the ground. */
function SightLine({ deg, moon, ok }) {
  const eye = placeAt(deg, 62)
  if (ok) return <path className="pointer-events-none" d={`M${eye.x} ${eye.y}L${moon.x} ${moon.y}`} stroke="#8ddb5e" strokeWidth="6" strokeDasharray="14 11" strokeLinecap="round" />
  const L = Math.hypot(moon.x - eye.x, moon.y - eye.y)
  const u = [(moon.x - eye.x) / L, (moon.y - eye.y) / L]
  const along = (EARTH.x - eye.x) * u[0] + (EARTH.y - eye.y) * u[1]
  const miss = Math.abs((EARTH.x - eye.x) * u[1] - (EARTH.y - eye.y) * u[0])
  const d = miss < EARTH.r ? along - Math.sqrt(EARTH.r ** 2 - miss ** 2) : along
  const e = [eye.x + u[0] * d, eye.y + u[1] * d]
  return <g className="pointer-events-none" strokeLinecap="round" fill="none"><path d={`M${eye.x} ${eye.y}L${e}`} stroke="#ff9c8a" strokeWidth="6" strokeDasharray="10 9" /><path d={`M${e[0] - 13} ${e[1] - 13}l26 26m0 -26l-26 26`} stroke="#ff4d3a" strokeWidth="9" /></g>
}

function Figure({ f, dark, onTap }) {
  const p = placeAt(f.deg)
  const k = f.size || 0.95
  const tap = f.can ? { role: 'button', tabIndex: 0, 'aria-label': f.name, 'data-figure': f.id, className: 'cursor-pointer outline-none', onClick: () => onTap(f.id), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(f.id) } } } : { 'data-figure': f.id, className: 'pointer-events-none' }
  return (
    <g {...tap}>
      <g transform={`translate(${p.x} ${p.y}) rotate(${f.deg - 90}) scale(${k})`}>
        {f.can && <rect x="-52" y="-112" width="104" height="124" rx="20" fill="#fff" fillOpacity={f.next ? 0.1 : 0} />}
        {f.mark && <ellipse cx="0" cy="-46" rx="58" ry="62" fill="none" stroke={f.mark} strokeWidth="7" />}
        <g style={{ filter: `brightness(${(1 - 0.27 * dark).toFixed(2)})` }}><Pic svg={f.svg} /></g>
      </g>
    </g>
  )
}

/** Measures the room a flexible part of the screen has. */
export function Fill({ children }) {
  const [ref, box] = useBox()
  return <div ref={ref} className="absolute inset-0">{box && box.h > 0 && children(box)}</div>
}

/** A short orange arrow on the path, beside the Moon: the way it goes now. */
function Way({ stop, d }) {
  const a = (stop / TOY.stops) * 360
  const p = (deg, r = PATH) => [EARTH.x - r * Math.cos(deg * RAD), EARTH.y + r * Math.sin(deg * RAD)]
  const [from, to, tip] = [a + d * 10.5, a + d * 22, a + d * 29].map((q) => q)
  const path = `M${p(from)}A${PATH} ${PATH} 0 0 ${d > 0 ? 0 : 1} ${p(to)}`
  const head = `M${p(tip)}L${p(to, PATH + 19)}L${p(to, PATH - 19)}Z`
  return <g className="pointer-events-none" strokeLinecap="round" strokeLinejoin="round"><path d={path} fill="none" stroke="#04060d" strokeWidth="24" opacity="0.6" /><path d={head} fill="#04060d" stroke="#04060d" strokeWidth="11" opacity="0.6" /><path d={path} fill="none" stroke="#ff9a3d" strokeWidth="14" /><path d={head} fill="#ff9a3d" stroke="#ff9a3d" strokeWidth="4" /></g>
}

/**
 * The two buttons that move the Moon. Each shows the Moon where it is now beside a small Earth, and the
 * way round this button takes it. Hold one to run.
 */
export function MoonKeys({ lang, ride, onStep, disabled = false, className = '' }) {
  const hold = useRef(0)
  const stop = () => { clearTimeout(hold.current); hold.current = 0 }
  useEffect(() => stop, [])
  const press = (d) => {
    stop()
    onStep(d)
    let wait = 420
    const again = () => { onStep(d); wait = 150; hold.current = setTimeout(again, wait) }
    hold.current = setTimeout(again, wait)
  }
  const a = (ride.at / TOY.stops) * 360
  const p = (deg, r = 21) => `${(-r * Math.cos(deg * RAD)).toFixed(1)} ${(r * Math.sin(deg * RAD)).toFixed(1)}`
  return (
    <div dir="ltr" className={`pointer-events-auto z-10 flex gap-3 ${/absolute/.test(className) ? '' : 'relative'} ${className}`}>
      {[[-1, t(lang, 'Move the Moon back', 'Reculer la Lune', 'להחזיר את הירח')], [1, t(lang, 'Move the Moon on', 'Avancer la Lune', 'לקדם את הירח')]].map(([d, words]) => (
        <button key={d} type="button" disabled={disabled} aria-label={words} data-moon={d > 0 ? 'on' : 'back'}
          onPointerEnter={() => ride.point(d)} onPointerLeave={() => ride.point(0)}
          onPointerDown={(e) => { if (e.button) return; e.currentTarget.setPointerCapture?.(e.pointerId); press(d) }} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
          onClick={(e) => { if (e.detail === 0) onStep(d) }} onContextMenu={(e) => e.preventDefault()}
          className="flex h-[68px] w-[84px] touch-none select-none items-center justify-center rounded-2xl border-2 border-b-[5px] border-slate-300 bg-white transition-transform active:translate-y-[3px] active:border-b-2 disabled:pointer-events-none disabled:opacity-40 short:!h-[50px] short:!w-[68px]">
          <svg viewBox="-32 -32 64 64" className="h-full w-full" aria-hidden="true">
            <circle r="21" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="2 4" /><circle r="9.5" fill="#3f86c6" stroke="#4e9a3b" strokeWidth="3" />
            <path d={`M${p(a + d * 26)}A21 21 0 0 ${d > 0 ? 0 : 1} ${p(a + d * 84)}`} fill="none" stroke="#c25e12" strokeWidth="6.5" />
            <path d={`M${p(a + d * 116)}L${p(a + d * 80, 31)}L${p(a + d * 80, 11)}Z`} fill="#c25e12" stroke="#c25e12" strokeWidth="2" strokeLinejoin="round" />
            <circle cx={p(a).split(' ')[0]} cy={p(a).split(' ')[1]} r="7.5" fill="#dfe4ec" stroke="#374151" strokeWidth="2.4" />
          </svg>
        </button>
      ))}
    </div>
  )
}
