// content/y7-math/U08_showcase/push.jsx
// PUSH THE FRAME: the quadrilaterals model, working on screen before a pair
// builds it. Four card strips joined at the corners by split pins (5.3's
// "Mr Bowen's frame"). Push leans the side strips over, so the top slides to
// the right: the strips keep their lengths, the angles change. The square
// becomes a rhombus, the rectangle a parallelogram.
//
// The class says what will change before every press. At rest the panel shows
// the name, the sides, the angles, the lines of symmetry and the order; after a
// push a changed number shows as before → now in orange, an unchanged one in
// green with a tick. The lines of symmetry are drawn on the frame. Everything
// is worked out from the corners drawn (frame.js), never written in: the
// square goes 4 → 2 and 4 → 2, the rectangle 2 → 0 and keeps order 2.
//
// English, French and Hebrew (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import { RAD, frameCorners, centreOf, cornerAngles, mirrorAngles, orderOf, nameOf } from './frame.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const KEY = '#c25e12'
const GREEN = '#2f6b12'
const RED = '#c8102e'
const FILL = '#bfe3ee'
const CARD = '#ecd9b6'
const BRASS = '#d9a520'
const BRASS_D = '#7a5a12'

const PUSHED = 60 // the angle in the bottom-left corner after a push
const MS = 1000
const STRIP = 30

const FRAMES = {
  // yb: where the bottom strip lies; it stays put when the frame is pushed
  square: { w: 290, h: 290, x0: 162, yb: 440 },
  rectangle: { w: 380, h: 210, x0: 138, yb: 410 },
}

const NAMES = {
  square: ['Square', 'Carré', 'ריבוע'],
  rhombus: ['Rhombus', 'Losange', 'מעוין'],
  rectangle: ['Rectangle', 'Rectangle', 'מלבן'],
  parallelogram: ['Parallelogram', 'Parallélogramme', 'מקבילית'],
}

const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k))
const P = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
const unit = (a, b) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
}

// button pictures, drawn in the button's own colour
function SquareGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" />
    </svg>
  )
}
function RectGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="6.5" width="21" height="11" />
    </svg>
  )
}
function PushGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <polygon points="2,21 13,21 20,11 9,11" />
      <path d="M8 5.5 H20 M16.5 2.5 L20 5.5 L16.5 8.5" />
    </svg>
  )
}
function StandGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="10" width="11" height="11" />
      <path d="M20 5.5 H8 M11.5 2.5 L8 5.5 L11.5 8.5" />
    </svg>
  )
}

/**
 * Where an angle's label goes: on the line that halves the corner, at the
 * nearest point where the whole label (about 10 units a character wide, 26
 * high) is clear of both strips. Nearest keeps the four labels apart even on
 * the flat parallelogram, whose corners are close together.
 */
function labelSpot(v, u, s, chars) {
  const half = 10.2 * chars
  const bis = unit([0, 0], [u[0] + s[0], u[1] + s[1]])
  const inward = (d) => {
    const n = [-d[1], d[0]]
    return n[0] * bis[0] + n[1] * bis[1] > 0 ? n : [d[1], -d[0]]
  }
  const nu = inward(u)
  const ns = inward(s)
  const clear = STRIP / 2 + 11
  for (let d = 40; d < 260; d += 2) {
    const cx = d * bis[0]
    const cy = d * bis[1]
    const box = [[cx - half, cy - 13], [cx + half, cy - 13], [cx - half, cy + 13], [cx + half, cy + 13]]
    if (box.every((p) => p[0] * nu[0] + p[1] * nu[1] >= clear && p[0] * ns[0] + p[1] * ns[1] >= clear)) return [v[0] + cx, v[1] + cy]
  }
  return [v[0] + 120 * bis[0], v[1] + 120 * bis[1]]
}

/** The words for "angles": all 90°, or the two sizes. */
function anglesText(lang, angles) {
  const sizes = [...new Set(angles)].sort((a, b) => a - b)
  if (sizes.length === 1) return t(lang, `all ${sizes[0]}°`, `tous de ${sizes[0]}°`, `כולן ${sizes[0]}°`)
  return t(lang, `${sizes[0]}° and ${sizes[1]}°`, `${sizes[0]}° et ${sizes[1]}°`, `${sizes[0]}° ו-${sizes[1]}°`)
}

export function PushFrame({ lang = 'en', isDisplayMode = false }) {
  const [kind, setKind] = useState('square')
  const [angle, setAngle] = useState(90)
  const [moving, setMoving] = useState(false)
  const raf = useRef(0)
  const big = isDisplayMode

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const { w, h, x0, yb } = FRAMES[kind]
  const pts = frameCorners(x0, yb, w, h, angle)
  const upright = !moving && angle === 90
  const atRest = !moving

  const go = (to) => {
    if (moving) return
    const from = angle
    let t0 = null
    setMoving(true)
    const step = (now) => {
      if (t0 === null) t0 = now
      const q = Math.min(1, (now - t0) / MS)
      if (q < 1) {
        setAngle(from + (to - from) * ease(q))
        raf.current = requestAnimationFrame(step)
      } else {
        setAngle(to)
        setMoving(false)
      }
    }
    raf.current = requestAnimationFrame(step)
  }

  const choose = (k) => {
    if (moving || k === kind) return
    setKind(k)
    setAngle(90)
  }

  // what the frame is now, and what it was standing up
  const before = frameCorners(x0, yb, w, h, 90)
  const linesNow = mirrorAngles(pts)
  const linesBefore = mirrorAngles(before).length
  const orderNow = orderOf(pts)
  const orderBefore = orderOf(before)
  const angles = cornerAngles(pts)
  const c = centreOf(pts)

  // corner marks: a right-angle square, or an arc with its size; drawn under the strips
  const marks = atRest ? pts.map((v, k) => {
    const a = pts[(k + 3) % 4]
    const b = pts[(k + 1) % 4]
    const u = unit(v, a)
    const s = unit(v, b)
    const deg = angles[k]
    if (deg === 90) {
      const L = 56
      return (
        <polyline key={k} points={P([[v[0] + L * u[0], v[1] + L * u[1]], [v[0] + L * (u[0] + s[0]), v[1] + L * (u[1] + s[1])], [v[0] + L * s[0], v[1] + L * s[1]]])}
          fill="none" stroke={RED} strokeWidth="5" />
      )
    }
    const R = deg < 90 ? 76 : 44 // a sharp corner's arc sits further out, clear of the strips
    const p1 = [v[0] + R * u[0], v[1] + R * u[1]]
    const p2 = [v[0] + R * s[0], v[1] + R * s[1]]
    const sweep = u[0] * s[1] - u[1] * s[0] > 0 ? 1 : 0
    return (
      <path key={k} d={`M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${R} ${R} 0 0 ${sweep} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`} fill="none" stroke={RED} strokeWidth="5" />
    )
  }) : null

  // the size of every angle that is not a right angle, on a white halo so a line of symmetry never hides it
  const angleLabels = atRest ? pts.map((v, k) => {
    if (angles[k] === 90) return null
    const [lx, ly] = labelSpot(v, unit(v, pts[(k + 3) % 4]), unit(v, pts[(k + 1) % 4]), `${angles[k]}°`.length)
    return (
      <text key={k} x={lx} y={ly + 12} fontFamily={FONT} fontSize="34" fontWeight="900" fill={RED} textAnchor="middle"
        stroke="#ffffff" strokeWidth="8" strokeLinejoin="round" paintOrder="stroke">{angles[k]}°</text>
    )
  }) : null

  // one tick across the middle of every strip for equal strips, two on the short pair of a rectangle
  const lens = pts.map((p, k) => Math.hypot(pts[(k + 1) % 4][0] - p[0], pts[(k + 1) % 4][1] - p[1]))
  const shortest = Math.min(...lens)
  const ticks = pts.map((p, k) => {
    const q = pts[(k + 1) % 4]
    const d = unit(p, q)
    const n = [-d[1], d[0]]
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const count = kind === 'rectangle' && Math.abs(lens[k] - shortest) < 0.5 ? 2 : 1
    return Array.from({ length: count }, (_, j) => {
      const off = (j - (count - 1) / 2) * 12
      const cx = m[0] + d[0] * off
      const cy = m[1] + d[1] * off
      return <line key={`${k}-${j}`} x1={cx - n[0] * 12} y1={cy - n[1] * 12} x2={cx + n[0] * 12} y2={cy + n[1] * 12} stroke={INK} strokeWidth="4" strokeLinecap="round" />
    })
  })

  // the panel
  const name = atRest ? t(lang, ...NAMES[nameOf(pts)]) : ''
  const sidesText = kind === 'square'
    ? t(lang, 'all the same', 'tous égaux', 'כולן שוות')
    : t(lang, '2 long, 2 short', '2 longs, 2 courts', '2 ארוכות, 2 קצרות')
  const rowY = [218, 306, 394, 482]
  const label = (y, text) => (
    <text x="822" y={y - 2} fontFamily={FONT} fontSize="32" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{text}</text>
  )
  // a number: plain when standing up; before → now in orange, or now with a tick in green, after a push
  const number = (y, was, now) => {
    if (!atRest) return null
    if (upright) return <text x="1464" y={y} fontFamily={FONT} fontSize="54" fontWeight="900" fill={INK} textAnchor="end">{now}</text>
    const same = was === now
    return (
      <text x="1464" y={y} fontFamily={FONT} fontSize="54" fontWeight="900" fill={same ? GREEN : KEY} textAnchor="end">
        {same ? `${now} ✓` : `${was} → ${now}`}
      </text>
    )
  }
  const words = (y, text, colour) => (
    atRest ? <text x="1464" y={y} fontFamily={FONT} fontSize="40" fontWeight="900" fill={colour} {...svgText(lang, 'end')}>{text}</text> : null
  )

  const top = Math.min(pts[2][1], pts[3][1])

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* the hole in the middle of the frame */}
          <polygon points={P(pts)} fill={FILL} fillOpacity="0.5" stroke="none" />
          {marks}

          {/* the four card strips, then the marks that say they are equal */}
          {pts.map((p, k) => {
            const q = pts[(k + 1) % 4]
            return (
              <g key={k}>
                <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={INK} strokeWidth={STRIP + 6} strokeLinecap="round" />
                <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={CARD} strokeWidth={STRIP} strokeLinecap="round" />
              </g>
            )
          })}
          {/* its lines of symmetry */}
          {atRest && linesNow.map((a) => {
            const d = [Math.cos(a * RAD), Math.sin(a * RAD)]
            const reach = Math.max(...pts.map((p) => Math.abs((p[0] - c[0]) * d[0] + (p[1] - c[1]) * d[1]))) + 40
            const dx = d[0] * reach
            const dy = d[1] * reach
            return <line key={a} x1={c[0] - dx} y1={c[1] - dy} x2={c[0] + dx} y2={c[1] + dy} stroke={KEY} strokeWidth="5" strokeDasharray="16 10" strokeLinecap="round" />
          })}
          {ticks}
          {angleLabels}

          {/* a split pin at every corner */}
          {pts.map((p, k) => (
            <g key={k}>
              <circle cx={p[0]} cy={p[1]} r="13" fill={BRASS} stroke={BRASS_D} strokeWidth="3" />
              <circle cx={p[0] - 4} cy={p[1] - 4} r="4" fill="#fff3c4" />
            </g>
          ))}

          {/* which way the push goes */}
          {upright && (
            <g>
              <line x1={pts[3][0] + 10} y1={top - 52} x2={pts[3][0] + w * 0.62} y2={top - 52} stroke={KEY} strokeWidth="8" strokeLinecap="round" />
              <polygon points={P([[pts[3][0] + w * 0.62 + 22, top - 52], [pts[3][0] + w * 0.62 - 4, top - 68], [pts[3][0] + w * 0.62 - 4, top - 36]])} fill={KEY} />
            </g>
          )}

          {/* the panel */}
          {atRest && (
            <text x="822" y="108" fontFamily={FONT} fontSize={name.length > 11 ? 54 : 64} fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{name}</text>
          )}
          {rowY.map((y) => <line key={y} x1="822" y1={y - 58} x2="1476" y2={y - 58} stroke={RULE} strokeWidth="3" />)}

          {label(rowY[0], t(lang, 'Sides', 'Côtés', 'צלעות'))}
          {words(rowY[0], upright ? sidesText : `${sidesText} ✓`, upright ? INK : GREEN)}

          {label(rowY[1], t(lang, 'Angles', 'Angles', 'זוויות'))}
          {words(rowY[1], anglesText(lang, angles), upright ? INK : KEY)}

          {label(rowY[2], t(lang, 'Lines of symmetry', 'Axes de symétrie', 'צירי סימטריה'))}
          {number(rowY[2], linesBefore, linesNow.length)}

          {label(rowY[3], t(lang, 'Order of rotational symmetry', 'Ordre de symétrie de rotation', 'סדר הסימטריה הסיבובית'))}
          {number(rowY[3], orderBefore, orderNow)}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={SquareGlyph} disabled={moving || kind === 'square'} onClick={() => choose('square')}>{say(lang, t(lang, 'Square', 'Carré', 'ריבוע'))}</Btn>
        <Btn big={big} tone="teal" icon={RectGlyph} disabled={moving || kind === 'rectangle'} onClick={() => choose('rectangle')}>{say(lang, t(lang, 'Rectangle', 'Rectangle', 'מלבן'))}</Btn>
        {angle === 90 || (moving && angle > (90 + PUSHED) / 2)
          ? <Btn big={big} tone="orange" icon={PushGlyph} disabled={moving} onClick={() => go(PUSHED)}>{say(lang, t(lang, 'Push', 'Pousse', 'דחפו'))}</Btn>
          : <Btn big={big} tone="blue" icon={StandGlyph} disabled={moving} onClick={() => go(90)}>{say(lang, t(lang, 'Stand it up', 'Redresse', 'העמידו'))}</Btn>}
      </div>
    </div>
  )
}
