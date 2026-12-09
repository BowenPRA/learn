// content/y7-math/U08_4/views.jsx
// TOP, FRONT, SIDE — a 3D shape and three empty boxes. The class draws each
// view on whiteboards first. Each press swings round to look at the shape
// from above, from the front or from the right side: the drawing flattens
// until it IS the view, then that flat picture drops into its box and the
// shape swings back. The boxes keep the views the way the Workbook draws
// them: one pale tint, only the edges you can see, all three at the same
// size, so a view shows no depth.
//
// Shapes: cuboid, triangular prism (lying down, a triangle at the front),
// square-based pyramid (from above: a square and its diagonals), cylinder,
// cone (from above: a circle with its vertex in the middle). Every view is
// the same model drawn from another side (solid.js). English, French and
// Hebrew (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, RotateCcw } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say, NAMES } from './words.js'
import { SHAPES, HOME, VIEWS, scene, boundsOf, ease } from './solid.js'
import { Solid } from './Solid.jsx'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const BLUE = '#1a5fa8'

const CX = 290
const CY = 292
const AREA = 190
const BOX = { w: 268, h: 318, y: 132, x: { top: 596, front: 898, side: 1200 } }
const SWING_MS = 1100
const HOLD_MS = 450
const DROP_MS = 800

const LIST = ['cuboid', 'triPrism', 'squarePyramid', 'cylinder', 'cone']
const KINDS = ['top', 'front', 'side']
const LABEL = {
  top: ['Top view', 'Vue de dessus', 'מבט מלמעלה'],
  front: ['Front view', 'Vue de face', 'מבט מלפנים'],
  side: ['Side view', 'Vue de côté', 'מבט מהצד'],
}
const FROM = {
  top: ['From above', 'D’en haut', 'מלמעלה'],
  front: ['From the front', 'De face', 'מלפנים'],
  side: ['From the side', 'De côté', 'מהצד'],
}

// the buttons' pictures: a box, and where you look at it from
function ViewGlyph({ from, className, strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="11" width="10" height="10" rx="1" strokeWidth="1.8" />
      {from === 'top' && <path d="M12 1.5 V8.5 M8.8 5.6 L12 8.8 L15.2 5.6" strokeWidth="2.4" />}
      {from === 'front' && <path d="M1.5 22.5 L5.6 18.4 M1.9 18.2 L5.8 18.2 L5.8 22.1" strokeWidth="2.4" />}
      {from === 'side' && <path d="M23 16 H19.2 M21.4 12.8 L18.6 16 L21.4 19.2" strokeWidth="2.4" />}
    </svg>
  )
}
const ICON = {
  top: function TopGlyph(p) { return <ViewGlyph from="top" {...p} /> },
  front: function FrontGlyph(p) { return <ViewGlyph from="front" {...p} /> },
  side: function SideGlyph(p) { return <ViewGlyph from="side" {...p} /> },
}

/** Where each view sits in its box: one scale for all three, each centred. */
function boxPlaces(model) {
  const bounds = KINDS.map((k) => boundsOf(scene(model, { ...VIEWS[k], ox: 0, oy: 0, s: 1 })))
  const s = Math.min(...bounds.map(([x0, y0, x1, y1]) => Math.min((BOX.w - 56) / (x1 - x0), (BOX.h - 70) / (y1 - y0))))
  const out = {}
  KINDS.forEach((k, i) => {
    const [x0, y0, x1, y1] = bounds[i]
    out[k] = { ox: BOX.x[k] + BOX.w / 2 - s * (x0 + x1) / 2, oy: BOX.y + BOX.h / 2 - s * (y0 + y1) / 2, s }
  })
  return out
}

export function TopFrontSide({ lang = 'en', isDisplayMode = false }) {
  const [si, setSi] = useState(0)
  const [view, setView] = useState(HOME)
  const [placed, setPlaced] = useState({}) // views in their boxes
  const [drop, setDrop] = useState(null) // { kind, q } a view on its way to its box
  const [from, setFrom] = useState(null) // the caption while the shape swings
  const [busy, setBusy] = useState(false)
  const raf = useRef(0)
  const timer = useRef(0)
  const big = isDisplayMode
  const key = LIST[si]
  const model = SHAPES[key]
  const s = AREA / model.radius
  const places = boxPlaces(model)

  useEffect(() => () => { cancelAnimationFrame(raf.current); clearTimeout(timer.current) }, [])

  const animate = (ms, frame, then) => {
    let t0 = null
    const step = (now) => {
      if (t0 === null) t0 = now
      const q = Math.min(1, (now - t0) / ms)
      frame(ease(q))
      if (q < 1) raf.current = requestAnimationFrame(step)
      else then()
    }
    raf.current = requestAnimationFrame(step)
  }

  const look = (kind) => {
    if (busy || placed[kind]) return
    setBusy(true)
    setFrom(kind)
    const to = VIEWS[kind]
    // the shortest way round to the view
    const dyaw = ((to.yaw - HOME.yaw + 540) % 360) - 180
    animate(SWING_MS, (q) => setView({ yaw: HOME.yaw + dyaw * q, pitch: HOME.pitch + (to.pitch - HOME.pitch) * q }), () => {
      timer.current = setTimeout(() => {
        setFrom(null)
        animate(DROP_MS, (q) => {
          setDrop({ kind, q })
          setView({ yaw: HOME.yaw + dyaw * (1 - q), pitch: to.pitch + (HOME.pitch - to.pitch) * q })
        }, () => {
          setDrop(null)
          setView(HOME)
          setPlaced((p) => ({ ...p, [kind]: true }))
          setBusy(false)
        })
      }, HOLD_MS)
    })
  }

  const goTo = (k) => {
    cancelAnimationFrame(raf.current)
    clearTimeout(timer.current)
    setSi(k)
    setView(HOME)
    setPlaced({})
    setDrop(null)
    setFrom(null)
    setBusy(false)
  }

  const last = si === LIST.length - 1
  const name = t(lang, ...NAMES[key])

  // the view on its way: from the shape's place and size to its box's
  let flying = null
  if (drop) {
    const p = places[drop.kind]
    const q = drop.q
    flying = <Solid model={model} plain view={{ ...VIEWS[drop.kind], ox: CX + (p.ox - CX) * q, oy: CY + (p.oy - CY) * q, s: s + (p.s - s) * q }} />
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          <text x="36" y="62" fontFamily={FONT} fontSize={name.length > 20 ? 42 : 50} fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{name}</text>
          <text x="1476" y="44" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Shape ${si + 1} of ${LIST.length}`, `Forme ${si + 1} sur ${LIST.length}`, `צורה ${si + 1} מתוך ${LIST.length}`)}</text>

          {/* the shape, swinging round */}
          <Solid model={model} view={{ ...view, ox: CX, oy: CY, s }} />
          {from && (
            <text x={CX} y="508" fontFamily={FONT} fontSize="34" fontWeight="900" fill={BLUE} {...svgText(lang, 'middle')}>{t(lang, ...FROM[from])}</text>
          )}

          {/* the three boxes */}
          {KINDS.map((k) => (
            <g key={k}>
              <text x={BOX.x[k] + BOX.w / 2} y={BOX.y - 22} fontFamily={FONT} fontSize="32" fontWeight="900" fill={placed[k] ? INK : MUTED} {...svgText(lang, 'middle')}>{t(lang, ...LABEL[k])}</text>
              <rect x={BOX.x[k]} y={BOX.y} width={BOX.w} height={BOX.h} rx="14" fill="#f7fafc" stroke={placed[k] ? INK : RULE} strokeWidth="3" strokeDasharray={placed[k] ? undefined : '12 9'} />
              {placed[k] && <Solid model={model} plain view={{ ...VIEWS[k], ...places[k] }} />}
            </g>
          ))}
          {flying}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        {KINDS.map((k) => (
          <Btn key={k} big={big} tone="blue" icon={ICON[k]} disabled={busy || placed[k]} onClick={() => look(k)}>{say(lang, t(lang, ...LABEL[k]))}</Btn>
        ))}
        {last
          ? <Btn big={big} tone="teal" icon={RotateCcw} disabled={busy} onClick={() => goTo(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
          : <Btn big={big} tone="teal" icon={ChevronRight} disabled={busy} onClick={() => goTo(si + 1)}>{say(lang, t(lang, 'Next shape', 'Forme suivante', 'לצורה הבאה'))}</Btn>}
      </div>
    </div>
  )
}
