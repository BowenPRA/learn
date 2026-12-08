// content/y7-math/U08_2/sides.jsx
// ONE MORE SIDE — a regular polygon in a circle gains a side each press:
// triangle, square, pentagon … decagon, then the dodecagon (12; 11 is skipped,
// as the Workbook does). The class says the name before every press. Its
// corners stay on the circle, so every side is a chord; a small tick on every
// side says the sides are the same length.
//
// Two more buttons tie it to 8.1. Lines of symmetry draws them one at a time
// and counts them. Turn turns a blue tracing of the shape one full turn,
// glowing green at every fit and counting them, as on 8.1's tracing paper; the
// order appears at the end. Both come out at n for an n-sided regular polygon,
// and both are worked out from the corners (geo.js), not written in.
//
// The new corner grows out of the top, so the shape stays symmetrical while
// every corner slides round the circle to its new place. English, French and
// Hebrew (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { Plus, RotateCcw, RotateCw } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import {
  RAD, regularAngles, regularPoints, regularMirrorAngles, toPoints, turnAbout, orderAbout, sameCorners, reflectIn, ease,
} from './geo.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const KEY = '#c25e12'
const BLUE = '#1a5fa8'
const GREEN = '#2f6b12'
const RED = '#c8102e'
const FILL = '#bfe3ee'
const PAGE = '#c9d1d6'

const CX = 390
const CY = 262
const R = 212
const MORPH_MS = 900
const LINE_MS = 150

const LIST = [
  { n: 3, name: ['Equilateral triangle', 'Triangle équilatéral', 'משולש שווה צלעות'] },
  { n: 4, name: ['Square', 'Carré', 'ריבוע'] },
  { n: 5, name: ['Pentagon', 'Pentagone', 'מחומש'] },
  { n: 6, name: ['Hexagon', 'Hexagone', 'משושה'] },
  { n: 7, name: ['Heptagon', 'Heptagone', 'משובע'] },
  { n: 8, name: ['Octagon', 'Octogone', 'מתומן'] },
  { n: 9, name: ['Nonagon', 'Ennéagone', 'מתושע'] },
  { n: 10, name: ['Decagon', 'Décagone', 'מעושר'] },
  { n: 12, name: ['Dodecagon', 'Dodécagone', 'מצולע בן 12 צלעות'] },
]

// the button's picture: a hexagon with a dashed line through it
function MirrorGlyph({ className, strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true">
      <polygon points="7,4.5 17,4.5 21.5,12 17,19.5 7,19.5 2.5,12" strokeWidth="1.6" opacity="0.6" />
      <line x1="12" y1="1" x2="12" y2="23" strokeDasharray="3.2 3" />
    </svg>
  )
}

// polar (angle, distance) about the centre
const polar = (p) => {
  const a = Math.atan2(p[1] - CY, p[0] - CX) / RAD
  return [a, Math.hypot(p[0] - CX, p[1] - CY)]
}
const fromPolar = ([a, r]) => [CX + r * Math.cos(a * RAD), CY + r * Math.sin(a * RAD)]

/**
 * The corners at the start of a morph from n to m sides (m > n), and at the
 * end, as [angle, distance] in order round the circle (angles 90 to 450). The
 * new corners come out of the top, so the shape stays symmetrical while it
 * grows: an odd n has a corner at the top, which splits in two; an even n has
 * a flat top side, which bends out. Every other corner slides a little way
 * round the circle.
 */
function morphEnds(n, m) {
  const angs = regularAngles(n)
  const from = angs.map((a) => [a, R])
  const extra = m - n
  let at
  let starts
  if (n % 2) {
    const top = (n - 1) / 2 // this corner is at the top (270°)
    at = top + 1
    starts = Array.from({ length: extra }, () => [angs[top], R])
  } else {
    const k = n / 2 // corners k − 1 and k end the top side
    at = k
    const pa = fromPolar([angs[k - 1], R])
    const pb = fromPolar([angs[k], R])
    starts = Array.from({ length: extra }, (_, j) => {
      const q = (j + 1) / (extra + 1)
      const [a, r] = polar([pa[0] + q * (pb[0] - pa[0]), pa[1] + q * (pb[1] - pa[1])])
      return [a < 90 ? a + 360 : a, r]
    })
  }
  from.splice(at, 0, ...starts)
  const to = regularAngles(m).map((a) => [a, R])
  return [from, to]
}

export function OneMoreSide({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [morph, setMorph] = useState(null) // { from, to, q }
  const [lines, setLines] = useState(0) // lines of symmetry drawn so far
  const [linesDone, setLinesDone] = useState(false)
  const [turn, setTurn] = useState(null) // { angle, fits, done }
  const raf = useRef(0)
  const timer = useRef(0)
  const big = isDisplayMode
  const shape = LIST[si]
  const n = shape.n
  const busy = morph !== null || (lines > 0 && !linesDone) || (turn !== null && !turn.done)

  useEffect(() => () => { cancelAnimationFrame(raf.current); clearTimeout(timer.current) }, [])

  const stopAll = () => {
    cancelAnimationFrame(raf.current)
    clearTimeout(timer.current)
  }

  const oneMore = () => {
    if (busy || si === LIST.length - 1) return
    const m = LIST[si + 1].n
    const [from, to] = morphEnds(n, m)
    setLines(0)
    setLinesDone(false)
    setTurn(null)
    let t0 = null
    const step = (now) => {
      if (t0 === null) t0 = now
      const q = Math.min(1, (now - t0) / MORPH_MS)
      if (q < 1) {
        setMorph({ from, to, q: ease(q) })
        raf.current = requestAnimationFrame(step)
      } else {
        setMorph(null)
        setSi((v) => v + 1)
      }
    }
    setMorph({ from, to, q: 0 })
    raf.current = requestAnimationFrame(step)
  }

  const restart = () => {
    stopAll()
    setMorph(null)
    setSi(0)
    setLines(0)
    setLinesDone(false)
    setTurn(null)
  }

  // the lines of symmetry, one at a time; each is checked by reflecting the corners
  const mirrors = regularMirrorAngles(n).filter((a) => {
    const pts = regularPoints(n, CX, CY, R)
    return sameCorners(pts, pts.map((p) => reflectIn(p, CX, CY, a)))
  })
  const showLines = () => {
    if (busy || lines > 0) return
    let k = 0
    const tick = () => {
      k += 1
      setLines(k)
      if (k < mirrors.length) timer.current = setTimeout(tick, LINE_MS)
      else setLinesDone(true)
    }
    tick()
  }

  // one full turn, stopping at every fit
  const order = orderAbout(regularPoints(n, CX, CY, R), CX, CY)
  const doTurn = () => {
    if (busy || turn !== null) return
    const seg = 360 / order
    const segMs = Math.max(240, seg * 7)
    let fits = 0
    const run = (from) => {
      let t0 = null
      const step = (now) => {
        if (t0 === null) t0 = now
        const q = Math.min(1, (now - t0) / segMs)
        setTurn({ angle: from + seg * ease(q), fits, done: false, glow: false })
        if (q < 1) raf.current = requestAnimationFrame(step)
        else {
          fits += 1
          const end = from + seg
          setTurn({ angle: end, fits, done: false, glow: true })
          // the last fit glows too, then the order is final
          if (fits < order) timer.current = setTimeout(() => run(end), 200)
          else timer.current = setTimeout(() => setTurn((v) => ({ ...v, done: true })), 450)
        }
      }
      raf.current = requestAnimationFrame(step)
    }
    setTurn({ angle: 0, fits: 0, done: false, glow: false })
    run(0)
  }

  // what to draw
  const pts = morph
    ? morph.from.map((f, k) => fromPolar([f[0] + (morph.to[k][0] - f[0]) * morph.q, f[1] + (morph.to[k][1] - f[1]) * morph.q]))
    : regularPoints(n, CX, CY, R)
  const turning = turn !== null && !turn.done
  const traced = turn !== null ? pts.map((p) => turnAbout(p, CX, CY, turn.angle)) : null
  const redCorner = traced ? traced[0] : null
  const rest = morph === null

  // a small tick across the middle of every side: the sides are equal
  const ticks = rest ? pts.map((p, k) => {
    const q = pts[(k + 1) % pts.length]
    const mx = (p[0] + q[0]) / 2
    const my = (p[1] + q[1]) / 2
    const len = Math.hypot(q[0] - p[0], q[1] - p[1])
    const nx = -(q[1] - p[1]) / len
    const ny = (q[0] - p[0]) / len
    return <line key={k} x1={mx - nx * 13} y1={my - ny * 13} x2={mx + nx * 13} y2={my + ny * 13} stroke={INK} strokeWidth="4" strokeLinecap="round" />
  }) : null

  const nameText = t(lang, ...shape.name)
  const rowY = [218, 318, 418]
  const value = (v, colour, y) => <text x="1462" y={y} fontFamily={FONT} fontSize="66" fontWeight="900" fill={colour} textAnchor="end">{v}</text>

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* the circle the corners sit on */}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={RULE} strokeWidth="4" strokeDasharray="10 9" />

          {/* the shape (grey on the page while the tracing turns) */}
          <polygon points={toPoints(pts)} fill={turning ? PAGE : FILL} stroke={turning ? MUTED : INK} strokeWidth="5" strokeLinejoin="round" />
          {!turning && ticks}

          {/* its lines of symmetry */}
          {mirrors.slice(0, lines).map((a) => {
            const e = R + 34
            const dx = Math.cos(a * RAD) * e
            const dy = Math.sin(a * RAD) * e
            return <line key={a} x1={CX - dx} y1={CY - dy} x2={CX + dx} y2={CY + dy} stroke={KEY} strokeWidth="5" strokeDasharray="16 10" strokeLinecap="round" />
          })}

          {/* the corners, on the circle */}
          {!turning && pts.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r="7" fill={INK} />)}

          {/* the tracing, turning */}
          {traced && turning && (
            <g>
              {turn.glow && <polygon points={toPoints(traced)} fill="none" stroke={GREEN} strokeOpacity="0.25" strokeWidth="22" strokeLinejoin="round" />}
              <polygon points={toPoints(traced)} fill="none" stroke={turn.glow ? GREEN : BLUE} strokeWidth="6" strokeLinejoin="round" />
              <circle cx={CX} cy={CY} r="8" fill={INK} />
              <circle cx={redCorner[0]} cy={redCorner[1]} r="13" fill={RED} />
            </g>
          )}

          {/* the panel */}
          <text x="1476" y="44" fontFamily={FONT} fontSize="30" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Shape ${si + 1} of ${LIST.length}`, `Forme ${si + 1} sur ${LIST.length}`, `צורה ${si + 1} מתוך ${LIST.length}`)}</text>
          {rest && (
            <text x="760" y="122" fontFamily={FONT} fontSize={nameText.length > 12 ? 52 : 66} fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{nameText}</text>
          )}
          {rowY.map((y) => <line key={y} x1="760" y1={y - 66} x2="1476" y2={y - 66} stroke={RULE} strokeWidth="3" />)}

          <text x="760" y={rowY[0] - 4} fontFamily={FONT} fontSize="36" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Sides', 'Côtés', 'צלעות')}</text>
          {value(rest ? n : '', INK, rowY[0])}

          <text x="760" y={rowY[1] - 4} fontFamily={FONT} fontSize="36" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Lines of symmetry', 'Axes de symétrie', 'צירי סימטריה')}</text>
          {value(lines > 0 ? lines : '?', lines > 0 ? KEY : RULE, rowY[1])}

          <text x="760" y={rowY[2] - 4} fontFamily={FONT} fontSize="36" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Order of rotational symmetry', 'Ordre de symétrie de rotation', 'סדר הסימטריה הסיבובית')}</text>
          {value(!turn ? '?' : turn.fits || '', !turn ? RULE : turn.done ? GREEN : BLUE, rowY[2])}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        {/* one slot, so the row stays on one line: One more side, then Start again on the last shape */}
        {si < LIST.length - 1
          ? <Btn big={big} tone="orange" icon={Plus} disabled={busy} onClick={oneMore}>{say(lang, t(lang, 'One more side', 'Un côté de plus', 'עוד צלע'))}</Btn>
          : <Btn big={big} tone="teal" icon={RotateCcw} disabled={busy} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>}
        <Btn big={big} tone="orange" icon={MirrorGlyph} disabled={busy || lines > 0} onClick={showLines}>{say(lang, t(lang, 'Lines of symmetry', 'Axes de symétrie', 'צירי סימטריה'))}</Btn>
        <Btn big={big} tone="blue" icon={RotateCw} disabled={busy || turn !== null} onClick={doTurn}>{say(lang, t(lang, 'Turn it', 'Tourne-la', 'סובבו'))}</Btn>
      </div>
    </div>
  )
}
