// content/y7-math/U08_1/mirror.jsx
// MIRROR LINES — is this a line of symmetry? Each shape shows four dashed
// lines it might fold on: vertical, horizontal, and its two diagonals (corner
// to corner of the shape's box). Press a line (its button, or the line itself)
// and the shape folds on it like paper: one half lifts, turns over and lands
// on the other half, orange side up. If it covers the other half exactly, the
// line turns green and counts; if a piece sticks out, the line turns red.
// Press another line and the paper unfolds first, then folds on the new one.
// The class says "fits" or "doesn't fit" before every press.
//
// The halves are cut from the shape's own corners and folded point by point
// (shapes.js); the verdict reflects every corner and checks it lands on a
// corner, so what the widget says is true of what it draws.
//
// Shapes, in order: square (the starter: 4 lines), rectangle (its diagonals
// do NOT fit: the trap), T (1, vertical), E (1, horizontal), H (2). English,
// French and Hebrew (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { RotateCcw, SkipForward } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import { SHAPES, halfBox, reflect, fold, sameCorners, toPoints, cutHalf } from './shapes.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#b8c4ca'
const KEY = '#c25e12'
const GREEN = '#2f6b12'
const RED = '#c8102e'
const FILL = '#bfe3ee' // the shape: light teal
const BACK = '#f6c89f' // the back of the paper: light orange

const LIST = [
  { key: 'square', name: ['Square', 'Carré', 'ריבוע'] },
  { key: 'rectangle', name: ['Rectangle', 'Rectangle', 'מלבן'] },
  { key: 'T', name: ['The letter T', 'La lettre T', 'האות T'] },
  { key: 'E', name: ['The letter E', 'La lettre E', 'האות E'] },
  { key: 'H', name: ['The letter H', 'La lettre H', 'האות H'] },
]

const U = 135 // px per unit
const CX = 470
const CY = 262
const FOLD_MS = 900
const UNFOLD_MS = 380

// A small picture of each line for its button (the house Btn draws it like a
// lucide icon: className and strokeWidth come from the button).
const glyph = (x1, y1, x2, y2) => function LineGlyph({ className, strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="1.5" strokeWidth="1.6" opacity="0.6" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="3.2 3" />
    </svg>
  )
}
const GLYPHS = {
  v: glyph(12, 1.5, 12, 22.5),
  h: glyph(1.5, 12, 22.5, 12),
  d1: glyph(2, 22, 22, 2),
  d2: glyph(2, 2, 22, 22),
}

// the four lines: unit directions, from the shape's own box
function linesFor(pts) {
  const [w, h] = halfBox(pts)
  const n = Math.hypot(w, h)
  return [
    { id: 'v', d: [0, 1], label: ['Vertical', 'Verticale', 'אנכי'] },
    { id: 'h', d: [1, 0], label: ['Horizontal', 'Horizontale', 'אופקי'] },
    { id: 'd1', d: [w / n, -h / n], label: ['Diagonal', 'Diagonale', 'אלכסון'] },
    { id: 'd2', d: [w / n, h / n], label: ['Diagonal', 'Diagonale', 'אלכסון'] },
  ]
}

const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k))

export function MirrorLines({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [tested, setTested] = useState({}) // line id → true (fits) / false
  const [active, setActive] = useState(null) // the line folded on
  const [s, setS] = useState(1) // the fold: 1 flat, 0 standing up, −1 folded over
  const [busy, setBusy] = useState(false)
  const raf = useRef(0)
  const big = isDisplayMode
  const shape = LIST[si]
  const pts = SHAPES[shape.key]
  const lines = linesFor(pts)

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  // run s from a to b over ms, then call done
  const animate = (a, b, ms, done) => {
    let t0 = null
    const step = (now) => {
      if (t0 === null) t0 = now
      const k = Math.min(1, (now - t0) / ms)
      setS(a + (b - a) * ease(k))
      if (k < 1) raf.current = requestAnimationFrame(step)
      else done()
    }
    raf.current = requestAnimationFrame(step)
  }

  const go = (n) => {
    cancelAnimationFrame(raf.current)
    setBusy(false)
    setSi(n)
    setTested({})
    setActive(null)
    setS(1)
  }

  const foldOn = (ln) => {
    setActive(ln.id)
    setS(1)
    animate(1, -1, FOLD_MS, () => {
      setTested((m) => ({ ...m, [ln.id]: sameCorners(pts, pts.map((p) => reflect(p, ln.d))) }))
      setBusy(false)
    })
  }

  const test = (ln) => {
    if (busy || ln.id in tested) return
    cancelAnimationFrame(raf.current)
    setBusy(true)
    if (active !== null && s < 1) animate(s, 1, UNFOLD_MS, () => foldOn(ln)) // unfold first
    else foldOn(ln)
  }

  const act = lines.find((l) => l.id === active)
  const done = act && !busy && act.id in tested
  const verdict = done ? tested[act.id] : null
  const found = Object.values(tested).filter(Boolean).length
  const all = Object.keys(tested).length === lines.length && !busy

  // the two halves: `moving` folds over the line onto `staying`
  let staying = pts
  let moving = null
  if (act) {
    const n = [-act.d[1], act.d[0]]
    staying = cutHalf(pts, n, -1)
    moving = cutHalf(pts, n, 1).map((p) => fold(p, act.d, s))
  }
  const flipped = s < 0 // the back of the paper is showing

  // a line: long enough to reach past the shape
  const lineEnds = (d) => {
    const L = 1.9
    return [CX - d[0] * L * U, CY - d[1] * L * U, CX + d[0] * L * U, CY + d[1] * L * U]
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* where the shape was, while one half is lifted */}
          {act && s < 1 && (
            <polygon points={toPoints(pts, U, CX, CY)} fill="none" stroke={RULE} strokeWidth="3" strokeDasharray="8 7" strokeLinejoin="round" />
          )}

          {/* the shape, or the half that stays on the table */}
          <polygon points={toPoints(staying, U, CX, CY)} fill={FILL} stroke={INK} strokeWidth="5" strokeLinejoin="round" />

          {/* the four lines it might fold on */}
          {lines.map((ln) => {
            const [x1, y1, x2, y2] = lineEnds(ln.d)
            const r = tested[ln.id]
            const isAct = ln.id === active && busy
            const colour = isAct ? KEY : r === true ? GREEN : r === false ? RED : RULE
            const width = r === true || isAct ? 7 : 4
            return (
              <g key={ln.id} onClick={() => test(ln)} style={{ cursor: busy || ln.id in tested ? 'default' : 'pointer' }}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="34" />
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={colour} strokeWidth={width} strokeDasharray="18 12" strokeLinecap="round" opacity={r === false && !isAct ? 0.6 : 1} />
              </g>
            )
          })}

          {/* the half that folds over: teal side up, then orange (its back) */}
          {moving && (
            <polygon
              points={toPoints(moving, U, CX, CY)}
              fill={flipped ? BACK : FILL}
              fillOpacity={flipped ? 0.78 : 1}
              stroke={flipped ? KEY : INK}
              strokeWidth="5"
              strokeLinejoin="round"
              pointerEvents="none"
            />
          )}

          {/* the panel */}
          <text x="900" y="104" fontFamily={FONT} fontSize="52" fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{t(lang, ...shape.name)}</text>
          <text x="1476" y="46" fontFamily={FONT} fontSize="30" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Shape ${si + 1} of ${LIST.length}`, `Forme ${si + 1} sur ${LIST.length}`, `צורה ${si + 1} מתוך ${LIST.length}`)}</text>

          {verdict === true && (
            <g>
              <path d="M 906 196 L 936 226 L 990 166" fill="none" stroke={GREEN} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <text x="1012" y="214" fontFamily={FONT} fontSize="54" fontWeight="900" fill={GREEN} {...svgText(lang, 'start')}>{t(lang, 'It fits!', 'Ça colle\u00a0!', 'זה מתאים!')}</text>
            </g>
          )}
          {verdict === false && (
            <g>
              <path d="M 912 170 L 968 226 M 968 170 L 912 226" fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" />
              <text x="1000" y="214" fontFamily={FONT} fontSize="54" fontWeight="900" fill={RED} {...svgText(lang, 'start')}>{t(lang, 'It does not fit.', 'Ça ne colle pas.', 'זה לא מתאים.')}</text>
            </g>
          )}

          <text x="900" y="330" fontFamily={FONT} fontSize="34" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'Lines of symmetry found:', 'Axes de symétrie trouvés\u00a0:', 'צירי סימטריה שמצאנו:')}</text>
          <text x="900" y="420" fontFamily={FONT} fontSize="80" fontWeight="900" fill={found ? GREEN : RULE} {...svgText(lang, 'start')}>{found}</text>
          {all && (
            <text x="900" y="486" fontFamily={FONT} fontSize="32" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, `All four tested: ${found} ${found === 1 ? 'line' : 'lines'}.`, `Les quatre testés\u00a0: ${found} ${found === 1 ? 'axe' : 'axes'}.`, found === 1 ? 'בדקנו את כל הארבעה: ציר אחד.' : `בדקנו את כל הארבעה: ${found} צירים.`)}</text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-2 flex-wrap">
        {lines.map((ln) => (
          <Btn key={ln.id} big={big} tone="orange" icon={GLYPHS[ln.id]} disabled={busy || ln.id in tested} onClick={() => test(ln)}>{say(lang, t(lang, ...ln.label))}</Btn>
        ))}
        {/* one slot, so the row fits on one line in French too: Next shape, then Start again on the last shape */}
        {si < LIST.length - 1
          ? <Btn big={big} tone="blue" icon={SkipForward} onClick={() => go(si + 1)}>{say(lang, t(lang, 'Next shape', 'Forme suivante', 'הצורה הבאה'))}</Btn>
          : <Btn big={big} tone="teal" icon={RotateCcw} onClick={() => go(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>}
      </div>
    </div>
  )
}
