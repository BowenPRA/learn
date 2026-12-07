// content/y7-math/U08_1/turn.jsx
// TRACING PAPER — the Workbook's method for the order of rotational symmetry.
// The shape is grey on the page. A sheet of tracing paper with the shape traced
// in blue lies on top, held at the centre by a pencil point. Each press
// of Turn turns the paper clockwise until the tracing next fits on the shape
// exactly, or until it is back at the start. Every fit is counted: once,
// twice, 3 times… After one full turn the order appears. A red corner on the
// paper shows how far it has turned, and the dial shows the turn so far.
//
// Shapes: rectangle (the Workbook's example, order 2), arrow (fits only at the
// end of the turn, order 1), equilateral triangle (3), square (4),
// parallelogram (2: no line of symmetry, but order 2). The orders are worked
// out from the corners (orderOf in shapes.js). The order stays hidden until
// the full turn. English, French and Hebrew (words.js).
import { useEffect, useRef, useState } from 'react'
import { RotateCw, RotateCcw, SkipForward } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import { SHAPES, halfBox, orderOf, rotate, toPoints } from './shapes.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const BLUE = '#1a5fa8'
const GREEN = '#2f6b12'
const RED = '#c8102e'
const PAGE = '#c9d1d6'

const LIST = [
  { key: 'rectangle', name: ['Rectangle', 'Rectangle', 'מלבן'] },
  { key: 'arrow', name: ['Arrow', 'Flèche', 'חץ'] },
  { key: 'triangle', name: ['Equilateral triangle', 'Triangle équilatéral', 'משולש שווה צלעות'] },
  { key: 'square', name: ['Square', 'Carré', 'ריבוע'] },
  { key: 'parallelogram', name: ['Parallelogram', 'Parallélogramme', 'מקבילית'] },
]

const U = 125
const CX = 430
const CY = 262
const DEG_MS = 9 // ms per degree of turn

// "once", "twice", "3 times"
const times = (lang, n) => (n === 1
  ? t(lang, 'once', 'une fois', 'פעם אחת')
  : n === 2
    ? t(lang, 'twice', 'deux fois', 'פעמיים')
    : t(lang, `${n} times`, `${n} fois`, `${n} פעמים`))

export function TracingPaper({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [angle, setAngle] = useState(0)
  const [moving, setMoving] = useState(false)
  const raf = useRef(0)
  const big = isDisplayMode
  const shape = LIST[si]
  const pts = SHAPES[shape.key]
  const order = orderOf(pts)
  const stepDeg = 360 / order
  const fits = Math.floor(angle / stepDeg + 1e-6)
  const done = angle >= 360 - 1e-6 && !moving
  const [hw, hh] = halfBox(pts)

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const go = (n) => {
    cancelAnimationFrame(raf.current)
    setMoving(false)
    setSi(n)
    setAngle(0)
  }

  const turn = () => {
    if (moving || done) return
    const from = angle
    const to = Math.min(360, (fits + 1) * stepDeg)
    const dur = (to - from) * DEG_MS
    let t0 = null
    setMoving(true)
    const step = (now) => {
      if (t0 === null) t0 = now
      const k = Math.min(1, (now - t0) / dur)
      const e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)
      setAngle(from + (to - from) * e)
      if (k < 1) raf.current = requestAnimationFrame(step)
      else { setAngle(to); setMoving(false) }
    }
    raf.current = requestAnimationFrame(step)
  }

  // the tracing paper: a sheet a little bigger than the shape's box
  const paper = [[-hw - 0.24, -hh - 0.22], [hw + 0.24, -hh - 0.22], [hw + 0.24, hh + 0.22], [-hw - 0.24, hh + 0.22]]
  const turned = (p) => rotate(p, angle)
  const corner = turned([paper[0][0] + 0.14, paper[0][1] + 0.14])
  const atFit = !moving && angle > 0 && Math.abs(angle / stepDeg - Math.round(angle / stepDeg)) < 1e-6

  // the dial: how much of one full turn, with a dot at every fit so far
  const DX = 1300
  const DY = 330
  const DR = 92
  const arc = (a) => {
    if (a <= 0) return ''
    if (a >= 359.9) return `M ${DX} ${DY - DR} A ${DR} ${DR} 0 1 1 ${DX - 0.01} ${DY - DR} Z`
    const [ex, ey] = rotate([0, -DR], a)
    return `M ${DX} ${DY} L ${DX} ${DY - DR} A ${DR} ${DR} 0 ${a > 180 ? 1 : 0} 1 ${(DX + ex).toFixed(1)} ${(DY + ey).toFixed(1)} Z`
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* the shape on the page */}
          <polygon points={toPoints(pts, U, CX, CY)} fill={PAGE} stroke={MUTED} strokeWidth="4" strokeLinejoin="round" />

          {/* the tracing paper (with a soft shadow) and the traced shape, turned */}
          <polygon points={toPoints(paper.map(turned), U, CX + 5, CY + 7)} fill="#000000" fillOpacity="0.07" />
          <polygon points={toPoints(paper.map(turned), U, CX, CY)} fill="#eef5fb" fillOpacity="0.55" stroke="#9db7cf" strokeWidth="3" />
          {atFit && <polygon points={toPoints(pts.map(turned), U, CX, CY)} fill="none" stroke={GREEN} strokeOpacity="0.25" strokeWidth="22" strokeLinejoin="round" />}
          <polygon points={toPoints(pts.map(turned), U, CX, CY)} fill="none" stroke={atFit ? GREEN : BLUE} strokeWidth="6" strokeLinejoin="round" />

          {/* the pencil, its point on the centre, holding the paper still */}
          <g transform={`translate(${CX} ${CY}) rotate(-58)`}>
            <path d="M 0 0 L 34 -12 L 34 12 Z" fill="#e8c9a0" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 0 0 L 11 -3.9 L 11 3.9 Z" fill={INK} />
            <rect x="34" y="-12" width="112" height="24" fill="#f2c230" stroke={INK} strokeWidth="2.5" />
            <line x1="34" y1="0" x2="146" y2="0" stroke="#d9a514" strokeWidth="3" />
            <rect x="146" y="-12" width="14" height="24" fill="#b8c4ca" stroke={INK} strokeWidth="2.5" />
            <rect x="160" y="-12" width="20" height="24" rx="5" fill="#f19aa6" stroke={INK} strokeWidth="2.5" />
          </g>
          <circle cx={CX + corner[0] * U} cy={CY + corner[1] * U} r="13" fill={RED} />

          {/* the panel */}
          <text x="800" y="96" fontFamily={FONT} fontSize="46" fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{t(lang, ...shape.name)}</text>
          <text x="1476" y="46" fontFamily={FONT} fontSize="30" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Shape ${si + 1} of ${LIST.length}`, `Forme ${si + 1} sur ${LIST.length}`, `צורה ${si + 1} מתוך ${LIST.length}`)}</text>

          <text x="800" y="200" fontFamily={FONT} fontSize="34" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'It fits:', 'Ça colle\u00a0:', 'מתאים:')}</text>
          <text x="800" y="290" fontFamily={FONT} fontSize="72" fontWeight="900" fill={fits ? GREEN : RULE} {...svgText(lang, 'start')}>{fits ? times(lang, fits) : '0'}</text>
          {done && (
            <g>
              <rect x="790" y="350" width="390" height="104" rx="18" fill="#e4f1da" stroke={GREEN} strokeWidth="4" />
              <text x="985" y="420" fontFamily={FONT} fontSize="50" fontWeight="900" fill={GREEN} {...svgText(lang, 'middle')}>{t(lang, `Order ${order}`, `Ordre ${order}`, `סדר ${order}`)}</text>
            </g>
          )}

          {/* the dial */}
          <circle cx={DX} cy={DY} r={DR} fill="#ffffff" stroke={RULE} strokeWidth="6" />
          <path d={arc(angle)} fill={BLUE} fillOpacity="0.25" />
          {Array.from({ length: fits }, (_, i) => {
            const [x, y] = rotate([0, -DR], (i + 1) * stepDeg)
            return <circle key={i} cx={DX + x} cy={DY + y} r="13" fill={GREEN} stroke="#ffffff" strokeWidth="3" />
          })}
          <circle cx={DX} cy={DY - DR} r="9" fill={RED} />
          <text x={DX} y={DY + DR + 52} fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'One full turn', 'Un tour complet', 'סיבוב שלם')}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="orange" icon={RotateCw} disabled={moving || done} onClick={turn}>{say(lang, t(lang, 'Turn', 'Tourne', 'סובבו'))}</Btn>
        <Btn big={big} tone="blue" icon={SkipForward} disabled={moving || si === LIST.length - 1} onClick={() => go(si + 1)}>{say(lang, t(lang, 'Next shape', 'Forme suivante', 'הצורה הבאה'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={si === 0 && angle === 0} onClick={() => go(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
