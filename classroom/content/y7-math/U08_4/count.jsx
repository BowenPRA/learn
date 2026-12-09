// content/y7-math/U08_4/count.jsx
// COUNT THEM — one 3D shape at a time, drawn as the Workbook draws it (the
// edges at the back dashed). The class says the number before every press.
// Faces lights the faces one at a time, in groups, and numbers them; Edges
// and Vertices light theirs. The sum builds as the groups light: a prism's
// edges are its two ends and the edges that join them (4 + 4 + 4), a
// pyramid's are its base and the edges up to the top (4 + 4). Turn it turns
// the shape all the way round, tipping it so its bottom shows halfway, and the
// numbers and colours stay on their parts: the dashed ones really are at the
// back.
//
// Cube first (the starter's dice), then the prisms and pyramids, then the
// cylinder, cone and sphere, whose edges are the circles where a flat face
// meets the curved surface. Every number is counted from the model
// (solid.js). English, French and Hebrew (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, RotateCcw, RotateCw } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say, NAMES } from './words.js'
import { SHAPES, HOME, partsOf, sumSoFar, countOf, ease, GROUP } from './solid.js'
import { Solid } from './Solid.jsx'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const HIDDEN = '#6b7a85'

const CX = 372
const CY = 262
const AREA = 226 // the shape stays inside this circle whichever way it turns

const LIST = ['cube', 'cuboid', 'triPrism', 'pentPrism', 'squarePyramid', 'tetrahedron', 'hexPyramid', 'cylinder', 'cone', 'sphere']
const KINDS = ['faces', 'edges', 'vertices']
const STEP_MS = { faces: 520, edges: 270, vertices: 340 }
const GAP_MS = 380 // a pause between groups
const TURN_MS = 4600

const LABEL = {
  faces: ['Faces', 'Faces', 'פאות'],
  edges: ['Edges', 'Arêtes', 'מקצועות'],
  vertices: ['Vertices', 'Sommets', 'קודקודים'],
}
const NONE = {
  faces: ['', '', ''],
  edges: ['No edges', 'Aucune arête', 'אין מקצועות'],
  vertices: ['No vertices', 'Aucun sommet', 'אין קודקודים'],
}

// the buttons' pictures: a small cube with a face, an edge or a corner picked out
function Glyph({ part, className, strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {part === 'faces' && <polygon points="3,8 15,8 15,20 3,20" fill="currentColor" fillOpacity="0.55" stroke="none" />}
      <polygon points="3,8 15,8 15,20 3,20" strokeWidth="1.6" />
      <polyline points="3,8 9,3 21,3 21,15 15,20" strokeWidth="1.6" />
      <line x1="15" y1="8" x2="21" y2="3" strokeWidth="1.6" />
      {part === 'edges' && <line x1="15" y1="8" x2="15" y2="20" strokeWidth="4" />}
      {part === 'vertices' && <circle cx="15" cy="8" r="3.6" fill="currentColor" stroke="none" />}
    </svg>
  )
}
const glyph = (part) => function PartGlyph(props) { return <Glyph part={part} {...props} /> }
const ICON = { faces: glyph('faces'), edges: glyph('edges'), vertices: glyph('vertices') }

export function CountThem({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [lit, setLit] = useState(null) // { kind, n }
  const [done, setDone] = useState({}) // kinds counted on this shape
  const [view, setView] = useState(HOME)
  const [busy, setBusy] = useState(false)
  const timer = useRef(0)
  const raf = useRef(0)
  const big = isDisplayMode
  const key = LIST[si]
  const model = SHAPES[key]

  useEffect(() => () => { clearTimeout(timer.current); cancelAnimationFrame(raf.current) }, [])

  const count = (kind) => {
    if (busy) return
    const parts = partsOf(model, kind)
    setLit({ kind, n: 0 })
    if (!parts.length) { setDone((d) => ({ ...d, [kind]: true })); return }
    setBusy(true)
    let n = 0
    const tick = () => {
      n += 1
      setLit({ kind, n })
      if (n < parts.length) {
        const gap = parts[n].group !== parts[n - 1].group ? GAP_MS : 0
        timer.current = setTimeout(tick, STEP_MS[kind] + gap)
      } else {
        setDone((d) => ({ ...d, [kind]: true }))
        setBusy(false)
      }
    }
    timer.current = setTimeout(tick, 120)
  }

  const turn = () => {
    if (busy) return
    setBusy(true)
    let t0 = null
    const step = (now) => {
      if (t0 === null) t0 = now
      const q = Math.min(1, (now - t0) / TURN_MS)
      const e = ease(q)
      setView({ yaw: HOME.yaw + 360 * e, pitch: HOME.pitch * Math.cos(2 * Math.PI * e) })
      if (q < 1) raf.current = requestAnimationFrame(step)
      else { setView(HOME); setBusy(false) }
    }
    raf.current = requestAnimationFrame(step)
  }

  const goTo = (k) => {
    clearTimeout(timer.current)
    cancelAnimationFrame(raf.current)
    setBusy(false)
    setSi(k)
    setLit(null)
    setDone({})
    setView(HOME)
  }

  const last = si === LIST.length - 1
  const name = t(lang, ...NAMES[key])
  const hasHidden = !model.curved || model.kind !== 'sphere'
  const s = AREA / model.radius

  // one row of the panel: its label, the sum so far, and the total
  const rowY = [212, 322, 432]
  const row = (kind, y) => {
    const counting = lit && lit.kind === kind
    const shown = counting || done[kind]
    const total = countOf(model, kind)
    const n = counting ? lit.n : total
    const terms = shown ? sumSoFar(model, kind, n) : []
    const finished = done[kind] && (!counting || lit.n === total)
    return (
      <g key={kind}>
        <line x1="760" y1={y - 80} x2="1476" y2={y - 80} stroke={RULE} strokeWidth="3" />
        <text x="760" y={y - 36} fontFamily={FONT} fontSize="36" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, ...LABEL[kind])}</text>
        {shown && terms.length > 0 && (
          <text x="760" y={y + 14} fontFamily={FONT} fontSize="36" fontWeight="900" direction="ltr" textAnchor="start">
            {terms.map((term, k) => (
              <tspan key={k} fill={GROUP[term.group]}>{k ? ` + ${term.value}` : `${term.value}`}</tspan>
            ))}
          </text>
        )}
        {shown && total === 0 && (
          <text x="760" y={y + 14} fontFamily={FONT} fontSize="32" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, ...NONE[kind])}</text>
        )}
        {model.curved && kind === 'faces' && shown && (lang === 'he'
          ? (
            // right to left: each word, then its colour on its right
            <g>
              <rect x="1112" y={y - 10} width="26" height="26" rx="5" fill={GROUP[0]} />
              <text x="1102" y={y + 12} fontFamily={FONT} fontSize="30" fontWeight="800" fill={GROUP[0]} textAnchor="start" direction="rtl">{t(lang, 'flat', 'plate', 'שטוחה')}</text>
              <rect x="1352" y={y - 10} width="26" height="26" rx="5" fill={GROUP[1]} />
              <text x="1342" y={y + 12} fontFamily={FONT} fontSize="30" fontWeight="800" fill={GROUP[1]} textAnchor="start" direction="rtl">{t(lang, 'curved', 'courbe', 'מעוקלת')}</text>
            </g>
          )
          : (
            <g>
              <rect x="952" y={y - 10} width="26" height="26" rx="5" fill={GROUP[0]} />
              <text x="988" y={y + 12} fontFamily={FONT} fontSize="30" fontWeight="800" fill={GROUP[0]} textAnchor="start">{t(lang, 'flat', 'plate', 'שטוחה')}</text>
              <rect x="1110" y={y - 10} width="26" height="26" rx="5" fill={GROUP[1]} />
              <text x="1146" y={y + 12} fontFamily={FONT} fontSize="30" fontWeight="800" fill={GROUP[1]} textAnchor="start">{t(lang, 'curved', 'courbe', 'מעוקלת')}</text>
            </g>
          ))}
        <text x="1466" y={y + 12} fontFamily={FONT} fontSize="70" fontWeight="900" fill={!shown ? RULE : finished ? INK : MUTED} textAnchor="end">{shown ? n : '?'}</text>
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          <Solid model={model} view={{ ...view, ox: CX, oy: CY, s }} lit={lit} />

          {hasHidden && (
            <g>
              <line x1="34" y1="500" x2="94" y2="500" stroke={HIDDEN} strokeWidth="3.5" strokeDasharray="11 9" />
              <text x="108" y="509" fontFamily={FONT} fontSize="26" fontWeight="700" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'at the back', 'derrière', 'מאחור')}</text>
            </g>
          )}

          <text x="1476" y="36" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Shape ${si + 1} of ${LIST.length}`, `Forme ${si + 1} sur ${LIST.length}`, `צורה ${si + 1} מתוך ${LIST.length}`)}</text>
          <text x="760" y="110" fontFamily={FONT} fontSize={name.length > 20 ? 48 : 58} fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{name}</text>

          {KINDS.map((k, i) => row(k, rowY[i]))}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        {KINDS.map((k) => (
          <Btn key={k} big={big} tone="orange" icon={ICON[k]} disabled={busy} onClick={() => count(k)}>{say(lang, t(lang, ...LABEL[k]))}</Btn>
        ))}
        <Btn big={big} tone="blue" icon={RotateCw} disabled={busy} onClick={turn}>{say(lang, t(lang, 'Turn it', 'Tourne-la', 'סובבו'))}</Btn>
        {last
          ? <Btn big={big} tone="teal" icon={RotateCcw} onClick={() => goTo(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
          : <Btn big={big} tone="teal" icon={ChevronRight} onClick={() => goTo(si + 1)}>{say(lang, t(lang, 'Next shape', 'Forme suivante', 'לצורה הבאה'))}</Btn>}
      </div>
    </div>
  )
}
