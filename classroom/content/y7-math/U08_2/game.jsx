// content/y7-math/U08_2/game.jsx
// REGULAR OR NOT? — a game for the whole class, standing. Each round shows one
// shape. Arms up: it is a regular polygon. Arms down: it is not. Show the
// answer marks the sides and the angles the way the Workbook does: sides of
// the same length get the same colour and the same number of ticks, angles of
// the same size the same colour and the same number of arcs. Two lines say
// whether the sides are all the same and whether the angles are, and the card
// for the right answer lights up.
//
// Ten rounds in a fixed order, five regular and five not, with the traps of
// the lesson: a rectangle (the angles are all the same, the sides are not), a
// rhombus (the sides are all the same, the angles are not), a square standing
// on its corner (it looks like the rhombus, and it is regular), a star with
// ten equal sides, and a circle (no straight sides: not a polygon at all).
// Every verdict is worked out from the corners (regularity in geo.js).
// English, French and Hebrew (words.js); the stage never mirrors.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say } from './words.js'
import { RAD, regularPoints, regularity, insideAngles, toPoints } from './geo.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const KEY = '#c25e12'
const BLUE = '#1a5fa8'
const PURPLE = '#5c2483'
const GREEN = '#2f6b12'
const GREEN_T = '#e4f1da'
const RED = '#c8102e'
const FILL = '#bfe3ee'

const CX = 370
const CY = 332
const at = (list) => list.map(([x, y]) => [CX + x, CY + y])

// a five-pointed star: ten corners, every side the same length
const star = Array.from({ length: 10 }, (_, k) => {
  const a = -90 + 36 * k
  const r = k % 2 ? 190 * 0.382 : 190
  return [CX + r * Math.cos(a * RAD), CY + 8 + r * Math.sin(a * RAD)]
})

const ROUNDS = [
  { pts: regularPoints(3, CX, CY + 24, 190) },
  { pts: at([[-200, -110], [200, -110], [200, 110], [-200, 110]]) },
  { pts: regularPoints(6, CX, CY, 180) },
  { pts: at([[0, -190], [110, 0], [0, 190], [-110, 0]]) },
  { pts: at([[0, -185], [185, 0], [0, 185], [-185, 0]]) },
  { pts: at([[-140, 169], [-140, -29], [0, -169], [140, -29], [140, 169]]) },
  { pts: star },
  { pts: regularPoints(8, CX, CY, 182) },
  { pts: regularPoints(5, CX, CY - 12, 188, 180) },
  { circle: true },
].map((r) => (r.circle ? { ...r, regular: false } : { ...r, ...regularity(r.pts) }))

const SIDE_COLOURS = [BLUE, KEY, PURPLE]
const ANGLE_COLOURS = [GREEN, PURPLE, KEY]

function Tick({ x, y, s = 1, colour = GREEN }) {
  return <path d={`M ${x - 22 * s} ${y} l ${15 * s} ${15 * s} l ${30 * s} ${-34 * s}`} stroke={colour} strokeWidth={10 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
}

function Cross({ x, y, s = 1 }) {
  const a = 18 * s
  return <path d={`M ${x - a} ${y - a} L ${x + a} ${y + a} M ${x + a} ${y - a} L ${x - a} ${y + a}`} stroke={RED} strokeWidth={10 * s} fill="none" strokeLinecap="round" />
}

/** g + 1 small ticks across the middle of a side. */
function sideTicks(p, q, g, colour, key) {
  const mx = (p[0] + q[0]) / 2
  const my = (p[1] + q[1]) / 2
  const len = Math.hypot(q[0] - p[0], q[1] - p[1])
  const ux = (q[0] - p[0]) / len
  const uy = (q[1] - p[1]) / len
  const count = g + 1
  return Array.from({ length: count }, (_, i) => {
    const off = (i - (count - 1) / 2) * 11
    const x = mx + ux * off
    const y = my + uy * off
    return <line key={`${key}-${i}`} x1={x + uy * 15} y1={y - ux * 15} x2={x - uy * 15} y2={y + ux * 15} stroke={colour} strokeWidth="5" strokeLinecap="round" />
  })
}

/** g + 1 arcs inside the corner at v, between the sides to a and to b. */
function cornerArcs(a, v, b, inside, g, colour, key) {
  const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]) / RAD
  const a2 = Math.atan2(b[1] - v[1], b[0] - v[0]) / RAD
  const wrap = (x) => ((x % 360) + 540) % 360 - 180
  const dir = Math.abs(wrap(a1 + inside - a2)) < 1 ? 1 : -1 // which way round is inside
  const large = inside > 180 ? 1 : 0
  return Array.from({ length: g + 1 }, (_, i) => {
    const r = inside > 180 ? 16 + i * 8 : 30 + i * 10 // a corner that points in: small arcs, close to it
    const s = [v[0] + r * Math.cos(a1 * RAD), v[1] + r * Math.sin(a1 * RAD)]
    const e = [v[0] + r * Math.cos((a1 + dir * inside) * RAD), v[1] + r * Math.sin((a1 + dir * inside) * RAD)]
    return <path key={`${key}-${i}`} d={`M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 ${large} ${dir > 0 ? 1 : 0} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`} fill="none" stroke={colour} strokeWidth="4.5" />
  })
}

export function RegularOrNot({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const r = ROUNDS[n]
  const last = n === ROUNDS.length - 1
  const next = () => { setN((v) => Math.min(ROUNDS.length - 1, v + 1)); setShown(false) }

  const card = (x, up) => {
    const right = shown && up === r.regular
    const fade = shown && up !== r.regular
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="40" width="340" height="262" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 100} y={160} up={up} color={up ? BLUE : KEY} s={0.95} />
        {up ? <Tick x={x + 250} y={148} s={1.6} /> : <Cross x={x + 250} y={142} s={1.6} />}
        <text x={x + 170} y="276" fontFamily={FONT} fontSize="30" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>
          {up ? t(lang, 'REGULAR', 'RÉGULIER', 'משוכלל') : t(lang, 'NOT REGULAR', 'PAS RÉGULIER', 'לא משוכלל')}
        </text>
      </g>
    )
  }

  // the shape, plain before the answer, marked after it
  let shape
  if (r.circle) {
    shape = <circle cx={CX} cy={CY} r="172" fill={FILL} stroke={INK} strokeWidth="5" />
  } else {
    const pts = r.pts
    const inside = insideAngles(pts)
    shape = (
      <g>
        <polygon points={toPoints(pts)} fill={FILL} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {shown && pts.map((p, k) => {
          const q = pts[(k + 1) % pts.length]
          const g = r.sides[k]
          return (
            <g key={`s${k}`}>
              <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={SIDE_COLOURS[g]} strokeWidth="7" strokeLinecap="round" />
              {sideTicks(p, q, g, SIDE_COLOURS[g], `t${k}`)}
            </g>
          )
        })}
        {shown && pts.map((v, k) => {
          const a = pts[(k + pts.length - 1) % pts.length]
          const b = pts[(k + 1) % pts.length]
          return <g key={`a${k}`}>{cornerArcs(a, v, b, inside[k], r.angles[k], ANGLE_COLOURS[r.angles[k]], `c${k}`)}</g>
        })}
      </g>
    )
  }

  const check = (y, ok, en, fr, he) => (
    <g>
      {ok ? <Tick x={808} y={y - 12} s={1} /> : <Cross x={806} y={y - 12} s={0.9} />}
      <text x="846" y={y} fontFamily={FONT} fontSize="33" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, en, fr, he)}</text>
    </g>
  )

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 560" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="560" rx="16" fill="#ffffff" />

          <text x="40" y="54" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="40" y="100" fontFamily={FONT} fontSize="36" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Is it a regular polygon?', 'Est-ce un polygone régulier\u00a0?', 'האם זה מצולע משוכלל?')}</text>
          {shape}

          {card(760, true)}
          {card(1124, false)}

          {!shown && (
            <g>
              <text x="780" y="408" fontFamily={FONT} fontSize="32" fontWeight="900" fill={MUTED} {...svgText(lang)}>{t(lang, 'Everyone answers at once.', 'Tout le monde répond en même temps.', 'כולם עונים יחד.')}</text>
              <text x="780" y="456" fontFamily={FONT} fontSize="32" fontWeight="900" fill={MUTED} {...svgText(lang)}>{t(lang, 'Wrong? Sit down.', 'Faux\u00a0? Assieds-toi.', 'טעיתם? שבו.')}</text>
            </g>
          )}
          {shown && r.circle && (
            <g>
              {check(392, false, 'No straight sides.', 'Pas de côtés droits.', 'אין לו צלעות ישרות.')}
              <text x="780" y="470" fontFamily={FONT} fontSize="40" fontWeight="900" fill={KEY} {...svgText(lang)}>{t(lang, 'A circle is not a polygon.', 'Un cercle n’est pas un polygone.', 'מעגל הוא לא מצולע.')}</text>
            </g>
          )}
          {shown && !r.circle && (
            <g>
              {check(380, r.sidesSame, ...(r.sidesSame
                ? ['Sides: all the same length', 'Côtés\u00a0: tous de la même longueur', 'צלעות: כולן באותו אורך']
                : ['Sides: not all the same', 'Côtés\u00a0: pas tous pareils', 'צלעות: לא כולן שוות']))}
              {check(440, r.anglesSame, ...(r.anglesSame
                ? ['Angles: all the same size', 'Angles\u00a0: tous de la même taille', 'זוויות: כולן באותו גודל']
                : ['Angles: not all the same', 'Angles\u00a0: pas tous pareils', 'זוויות: לא כולן שוות']))}
              <text x="780" y="516" fontFamily={FONT} fontSize="42" fontWeight="900" fill={r.regular ? BLUE : KEY} {...svgText(lang)}>
                {r.regular ? t(lang, 'Regular', 'Régulier', 'משוכלל') : t(lang, 'Not regular', 'Pas régulier', 'לא משוכלל')}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the answer', 'Montrer la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={last} onClick={next}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
