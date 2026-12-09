// content/y7-math/U08_4/game.jsx
// TRUE OR FALSE? — a game for the whole class, standing. Each round makes one
// claim about a 3D shape: "A cylinder has no edges." Arms up: true. Arms
// down: false. Show the answer counts the parts on the shape, one at a time
// as Count Them does, then lights the right card.
//
// Ten rounds in a fixed order, five true and five false, with the traps of
// the lesson: a cylinder does have edges (2), a cone has 1 vertex, not 2, a
// square-based pyramid has 5 faces (its base counts), a pentagonal prism 7,
// a hexagonal pyramid 7 vertices (its top counts). Every verdict is the
// count of the model (solid.js), not written in. English, French and Hebrew
// (words.js); the stage never mirrors.
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { ArmsFigure } from '../../y7-science/U03_4/bodies.jsx'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { t, svgText, say, NB } from './words.js'
import { SHAPES, HOME, partsOf, countOf, sumSoFar, GROUP } from './solid.js'
import { Solid } from './Solid.jsx'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"
const INK = '#2b2b2b'
const MUTED = '#5b6770'
const RULE = '#cfd8dc'
const KEY = '#c25e12'
const BLUE = '#1a5fa8'
const GREEN = '#2f6b12'
const GREEN_T = '#e4f1da'
const RED = '#c8102e'

const CX = 330
const CY = 340
const AREA = 168
const STEP_MS = { faces: 520, edges: 280, vertices: 360 }

const ROUNDS = [
  { shape: 'cube', kind: 'vertices', claim: 8, say: ['A cube has 8 vertices.', 'Un cube a 8 sommets.', 'לקובייה יש 8 קודקודים.'] },
  { shape: 'cylinder', kind: 'edges', claim: 0, say: ['A cylinder has no edges.', 'Un cylindre n’a aucune arête.', 'לגליל אין מקצועות.'] },
  { shape: 'squarePyramid', kind: 'faces', claim: 4, say: ['A square-based pyramid has 4 faces.', 'Une pyramide à base carrée a 4 faces.', 'לפירמידה מרובעת יש 4 פאות.'] },
  { shape: 'sphere', kind: 'vertices', claim: 0, say: ['A sphere has no vertices.', 'Une sphère n’a aucun sommet.', 'לכדור אין קודקודים.'] },
  { shape: 'triPrism', kind: 'edges', claim: 9, say: ['A triangular prism has 9 edges.', 'Un prisme triangulaire a 9 arêtes.', 'למנסרה משולשת יש 9 מקצועות.'] },
  { shape: 'cone', kind: 'vertices', claim: 2, say: ['A cone has 2 vertices.', 'Un cône a 2 sommets.', 'לחרוט יש 2 קודקודים.'] },
  { shape: 'cuboid', kind: 'faces', claim: 6, say: ['A cuboid has 6 faces.', 'Un pavé droit a 6 faces.', 'לתיבה יש 6 פאות.'] },
  { shape: 'pentPrism', kind: 'faces', claim: 5, say: ['A pentagonal prism has 5 faces.', 'Un prisme pentagonal a 5 faces.', 'למנסרה מחומשת יש 5 פאות.'] },
  { shape: 'cone', kind: 'edges', claim: 1, say: ['A cone has 1 edge.', 'Un cône a 1 arête.', 'לחרוט יש מקצוע אחד.'] },
  { shape: 'hexPyramid', kind: 'vertices', claim: 6, say: ['A hexagonal pyramid has 6 vertices.', 'Une pyramide hexagonale a 6 sommets.', 'לפירמידה משושה יש 6 קודקודים.'] },
]

// "2 edges", "1 vertex", "0 sommet" (French keeps 0 and 1 singular)
const WORD = {
  faces: [['face', 'faces'], ['face', 'faces'], ['פאה', 'פאות']],
  edges: [['edge', 'edges'], ['arête', 'arêtes'], ['מקצוע', 'מקצועות']],
  vertices: [['vertex', 'vertices'], ['sommet', 'sommets'], ['קודקוד', 'קודקודים']],
}
function howMany(lang, kind, n) {
  const k = lang === 'fr' ? 1 : lang === 'he' ? 2 : 0
  const plural = lang === 'fr' ? n >= 2 : n !== 1
  return `${n} ${WORD[kind][k][plural ? 1 : 0]}`
}

function Tick({ x, y, s = 1, colour = GREEN }) {
  return <path d={`M ${x - 22 * s} ${y} l ${15 * s} ${15 * s} l ${30 * s} ${-34 * s}`} stroke={colour} strokeWidth={10 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
}

function Cross({ x, y, s = 1 }) {
  const a = 18 * s
  return <path d={`M ${x - a} ${y - a} L ${x + a} ${y + a} M ${x + a} ${y - a} L ${x - a} ${y + a}`} stroke={RED} strokeWidth={10 * s} fill="none" strokeLinecap="round" />
}

export function TrueOrFalse({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [lit, setLit] = useState(null) // the count while the answer shows
  const [shown, setShown] = useState(false) // the verdict
  const timer = useRef(0)
  const big = isDisplayMode
  const r = ROUNDS[n]
  const model = SHAPES[r.shape]
  const total = countOf(model, r.kind)
  const truth = total === r.claim
  const last = n === ROUNDS.length - 1
  const counting = lit !== null && !shown

  useEffect(() => () => clearTimeout(timer.current), [])

  const reset = (k) => {
    clearTimeout(timer.current)
    setN(k)
    setLit(null)
    setShown(false)
  }

  const show = () => {
    if (lit !== null) return
    const parts = partsOf(model, r.kind)
    let k = 0
    setLit({ kind: r.kind, n: 0 })
    const tick = () => {
      if (k === parts.length) { setShown(true); return }
      k += 1
      setLit({ kind: r.kind, n: k })
      timer.current = setTimeout(tick, k === parts.length ? 500 : STEP_MS[r.kind])
    }
    timer.current = setTimeout(tick, parts.length ? 200 : 600)
  }

  const card = (x, up) => {
    const right = shown && up === truth
    const fade = shown && up !== truth
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="150" width="340" height="250" rx="20" fill={right ? GREEN_T : '#f7fafc'} stroke={right ? GREEN : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 100} y={262} up={up} color={up ? BLUE : KEY} s={0.95} />
        {up ? <Tick x={x + 250} y={250} s={1.6} /> : <Cross x={x + 250} y={244} s={1.6} />}
        <text x={x + 170} y="378" fontFamily={FONT} fontSize="34" fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>
          {up ? t(lang, 'TRUE', 'VRAI', 'נכון') : t(lang, 'FALSE', 'FAUX', 'לא נכון')}
        </text>
      </g>
    )
  }

  const so = lit ? lit.n : 0
  const terms = lit ? sumSoFar(model, r.kind, so) : []

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 560" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="560" rx="16" fill="#ffffff" />

          <text x="40" y="44" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="40" y="112" fontFamily={FONT} fontSize="50" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, ...r.say)}</text>

          <Solid model={model} view={{ ...HOME, ox: CX, oy: CY, s: AREA / model.radius }} lit={lit} />

          {card(760, true)}
          {card(1124, false)}

          {lit === null && (
            <g>
              <text x="780" y="470" fontFamily={FONT} fontSize="32" fontWeight="900" fill={MUTED} {...svgText(lang)}>{t(lang, 'Everyone answers at once.', 'Tout le monde répond en même temps.', 'כולם עונים יחד.')}</text>
              <text x="780" y="518" fontFamily={FONT} fontSize="32" fontWeight="900" fill={MUTED} {...svgText(lang)}>{t(lang, 'Wrong? Sit down.', `Faux${NB}? Assieds-toi.`, 'טעיתם? שבו.')}</text>
            </g>
          )}
          {lit !== null && (
            <g>
              {terms.length > 1 && (
                <text x="780" y="464" fontFamily={FONT} fontSize="34" fontWeight="900" direction="ltr" textAnchor="start">
                  {terms.map((term, k) => <tspan key={k} fill={GROUP[term.group]}>{k ? ` + ${term.value}` : `${term.value}`}</tspan>)}
                </text>
              )}
              <text x="780" y="526" fontFamily={FONT} fontSize="46" fontWeight="900" fill={counting ? MUTED : INK} {...svgText(lang)}>{howMany(lang, r.kind, so)}</text>
              {shown && (
                <text x="1464" y="526" fontFamily={FONT} fontSize="46" fontWeight="900" fill={truth ? BLUE : KEY} {...svgText(lang, 'end')}>
                  {truth ? t(lang, 'True', 'Vrai', 'נכון') : t(lang, 'False', 'Faux', 'לא נכון')}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={lit !== null} onClick={show}>{say(lang, t(lang, 'Show the answer', 'Montrer la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={last || counting} onClick={() => reset(n + 1)}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && lit === null} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
