// content/y7-math/U07_2/add.jsx
// ADD THEM UP — two mixed numbers as pizzas, added one move a press, so the
// class says each move before it is shown. The moves, in the deck's order:
//
//   split     whole pizzas go to WHOLES, the part pizzas go to FRACTIONS
//   wholes    the wholes are counted: 1 + 3 = 4
//   cut       (different denominators) both part pizzas are cut into the same
//             size slices; the new cuts are orange
//   parts     the slices go into one pizza; if they fill it, they spill into a
//             second one
//   carry     (more than one whole) the full pizza joins the wholes
//   simplify  (simplest form) the same amount in fewer, bigger slices
//   answer    the answer appears in the sum
//
// The slices from the first number have a red topping and those from the second
// a green one, so the class can still see where each slice came from. The sum's
// answer stays "?" until the last press. One widget, three slides: each passes
// its own `sums`.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, SkipForward } from 'lucide-react'
import { mixedWidth } from '../U07_1a/measure.js'
import { Btn, Frac, Mixed, FONT, INK, KEY, MUTED, RULE, BLUE, GREEN_DARK, GREEN_T, CRUST, CHEESE, SAUCE } from '../U07_1a/parts.jsx'
import { M, work } from './frac.js'
import { t, pick3, svgText, say } from './words.js'

const BASIL = '#3f8f3a'
const R = 60
const PIE_Y = 330
const SLOT = 134
const WHOLE_X = (i) => 96 + i * SLOT // the wholes panel: x 20–860
const PART_A = 1030
const PART_B = 1330
const PART_MID = 1180
const LABEL_Y = PIE_Y + R + 46

const rad = (deg) => (deg * Math.PI) / 180
const r1 = (v) => Math.round(v * 10) / 10
const pt = (r, deg) => `${r1(r * Math.cos(rad(deg)))} ${r1(r * Math.sin(rad(deg)))}`
const wedge = (r, a0, a1) => `M 0 0 L ${pt(r, a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r, a1)} Z`

// One pizza at the origin: `slices` has one entry per slice, 'a' or 'b' (whose
// slice it is) or null (an empty, dashed slice). `oldD` marks the cuts that are
// new since the pizza had oldD slices: those lines are orange.
function Pizza({ slices, oldD = 0 }) {
  const d = slices.length
  const step = 360 / d
  return (
    <g>
      {slices.map((who, i) => {
        const a0 = -90 + i * step
        const a1 = a0 + step
        const mid = (a0 + a1) / 2
        if (!who) return <path key={i} d={wedge(R, a0, a1)} fill="#f6f7f8" stroke="#9aa5b1" strokeWidth="2.5" strokeDasharray="7 6" strokeLinejoin="round" />
        return (
          <g key={i}>
            <path d={wedge(R, a0, a1)} fill={CRUST} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <path d={wedge(R * 0.84, a0 + 1, a1 - 1)} fill={CHEESE} />
            <circle cx={r1(R * 0.55 * Math.cos(rad(mid)))} cy={r1(R * 0.55 * Math.sin(rad(mid)))} r={d > 8 ? 5 : 7} fill={who === 'a' ? SAUCE : BASIL} />
          </g>
        )
      })}
      {oldD > 0 && slices.map((_, i) => ((i * oldD) % d === 0 ? null : (
        <line key={`c${i}`} x1="0" y1="0" x2={r1(R * Math.cos(rad(-90 + i * step)))} y2={r1(R * Math.sin(rad(-90 + i * step)))} stroke={KEY} strokeWidth="5" strokeLinecap="round" />
      )))}
    </g>
  )
}

const full = (d, who) => Array.from({ length: d }, () => who)
const part = (d, k, who) => Array.from({ length: d }, (_, i) => (i < k ? who : null))

// The moves for one sum.
function movesFor(s) {
  const w = work(s.a, s.b)
  const m = ['start', 'split', 'wholes']
  if (s.a.d !== s.b.d) m.push('cut')
  m.push('parts')
  if (w.carry) m.push('carry')
  if (w.g > 1) m.push('simplify')
  m.push('answer')
  return m
}

// [English, French, Hebrew]: the move the next press makes.
const BUTTON = {
  split: ['Split it', 'Sépare', 'הפרידו'],
  wholes: ['Add the wholes', 'Ajoute les entiers', 'חברו את השלמים'],
  cut: ['Same denominator', 'Même dénominateur', 'מכנה משותף'],
  parts: ['Add the fractions', 'Ajoute les fractions', 'חברו את השברים'],
  carry: ['A new whole', 'Un nouvel entier', 'שלם חדש'],
  simplify: ['Simplest form', 'Simplifie', 'צמצמו'],
  answer: ['Put them together', 'Assemble', 'צרפו יחד'],
}

// Where every pizza is after move k, and what it holds.
function layout(s, moves, k) {
  const w = work(s.a, s.b)
  const at = (name) => moves.indexOf(name) > -1 && moves.indexOf(name) <= k
  const split = at('split')
  const cut = at('cut')
  const merged = at('parts')
  const carried = at('carry')
  const simple = at('simplify')
  const pies = []

  // the whole pizzas
  const nA = s.a.w + 1
  const nB = s.b.w + 1
  const startW = (nA + nB) * SLOT + 90
  const startX = (i) => 750 - startW / 2 + SLOT / 2 + i * SLOT + (i >= nA ? 90 : 0)
  for (let i = 0; i < s.a.w; i += 1) pies.push({ id: `aw${i}`, x: split ? WHOLE_X(i) : startX(i), slices: full(s.a.d, 'a') })
  for (let i = 0; i < s.b.w; i += 1) pies.push({ id: `bw${i}`, x: split ? WHOLE_X(s.a.w + i) : startX(nA + i), slices: full(s.b.d, 'b') })

  // the part pizzas
  const D = w.D
  if (!merged) {
    pies.push({ id: 'ap', x: split ? PART_A : startX(s.a.w), slices: cut ? part(D, w.na, 'a') : part(s.a.d, s.a.n, 'a'), oldD: cut && D !== s.a.d ? s.a.d : 0 })
    pies.push({ id: 'bp', x: split ? PART_B : startX(nA + s.b.w), slices: cut ? part(D, w.nb, 'b') : part(s.b.d, s.b.n, 'b'), oldD: cut && D !== s.b.d ? s.b.d : 0 })
  } else {
    const all = [...full(w.na, 'a'), ...full(w.nb, 'b')]
    if (!w.carry) {
      const sl = Array.from({ length: D }, (_, i) => all[i] || null)
      const shown = simple ? Array.from({ length: D / w.g }, (_, i) => (i < w.r / w.g ? 'a' : null)) : sl
      pies.push({ id: 'ap', x: PART_MID, slices: shown })
      pies.push({ id: 'bp', x: PART_MID, slices: sl, gone: true })
    } else {
      const first = all.slice(0, D)
      const rest = Array.from({ length: D }, (_, i) => all[D + i] || null)
      const restShown = simple ? Array.from({ length: D / w.g }, (_, i) => (i < w.r / w.g ? 'b' : null)) : rest
      pies.push({ id: 'ap', x: carried ? WHOLE_X(w.W) : PART_MID - 100, slices: first })
      pies.push({ id: 'bp', x: carried ? PART_MID : PART_MID + 100, slices: restShown })
    }
  }
  return { pies, w, split, cut, merged, carried, simple }
}

export function AddThemUp({ lang = 'en', isDisplayMode = false, sums = [] }) {
  const [si, setSi] = useState(0)
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const s = sums[si] || sums[0]
  const moves = movesFor(s)
  const last = moves.length - 1
  const L = layout(s, moves, k)
  const { w } = L
  const done = k === last

  // the sum along the top, centred
  const SZ = 64
  const wA = mixedWidth(s.a.w, s.a.n, s.a.d, SZ)
  const wB = mixedWidth(s.b.w, s.b.n, s.b.d, SZ)
  const tot = w.total
  const wAns = done ? (tot.n ? mixedWidth(tot.w, tot.n, tot.d, SZ) : 60) : 60
  const GAP = 96
  const total = wA + GAP + wB + GAP + wAns
  const x0 = 750 - total / 2
  const xPlus = x0 + wA + GAP / 2
  const xB = x0 + wA + GAP
  const xEq = xB + wB + GAP / 2
  const xAns = xB + wB + GAP

  const wholesText = L.carried ? `${w.W} + 1 = ${w.W + 1}` : `${s.a.w} + ${s.b.w} = ${w.W}`
  const showWholes = moves.indexOf('wholes') <= k

  const reset = (n) => { setSi(n); setK(0) }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {sums.length > 1 && (
            <text x="28" y="44" fontFamily={FONT} fontSize="24" fontWeight="800" fill={MUTED} {...svgText(lang)}>{t(lang, `Sum ${si + 1} of ${sums.length}`, `Calcul ${si + 1} sur ${sums.length}`, `תרגיל ${si + 1} מתוך ${sums.length}`)}</text>
          )}

          {/* the sum */}
          <Mixed x={x0} y={92} whole={s.a.w} top={s.a.n} bottom={s.a.d} size={SZ} fill={BLUE} />
          <text x={xPlus} y="118" fontFamily={FONT} fontSize="72" fontWeight="900" fill={INK} textAnchor="middle">+</text>
          <Mixed x={xB} y={92} whole={s.b.w} top={s.b.n} bottom={s.b.d} size={SZ} fill={KEY} />
          <text x={xEq} y="116" fontFamily={FONT} fontSize="72" fontWeight="900" fill={INK} textAnchor="middle">=</text>
          {done ? (
            <g>
              <rect x={xAns - 12} y="24" width={wAns + 24} height="126" rx="16" fill={GREEN_T} stroke={GREEN_DARK} strokeWidth="4" />
              {tot.n
                ? <Mixed x={xAns} y={92} whole={tot.w} top={tot.n} bottom={tot.d} size={SZ} fill={GREEN_DARK} />
                : <text x={xAns + wAns / 2} y="126" fontFamily={FONT} fontSize="93" fontWeight="900" fill={GREEN_DARK} textAnchor="middle">{tot.w}</text>}
            </g>
          ) : (
            <text x={xAns + wAns / 2} y="124" fontFamily={FONT} fontSize="90" fontWeight="900" fill={RULE} textAnchor="middle">?</text>
          )}

          {/* the two panels */}
          <g style={{ opacity: L.split ? 1 : 0, transition: 'opacity 0.5s' }}>
            <rect x="20" y="166" width="840" height="340" rx="18" fill="#f3f8fb" stroke="#c9dbe6" strokeWidth="3" />
            <text x="44" y="210" fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Wholes', 'Entiers', 'שלמים')}</text>
            {showWholes && <text x="836" y="212" fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} textAnchor="end">{wholesText}</text>}
            <rect x="880" y="166" width="600" height="340" rx="18" fill="#fbf6ee" stroke="#e6d6bd" strokeWidth="3" />
            <text x="904" y="210" fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} {...svgText(lang)}>{t(lang, 'Fractions', 'Fractions', 'שברים')}</text>
          </g>

          {/* the pizzas */}
          {L.pies.map((p) => (
            <g key={p.id} style={{ transform: `translate(${p.x}px, ${PIE_Y}px)`, transition: 'transform 0.7s ease, opacity 0.5s', opacity: p.gone ? 0 : 1 }}>
              <Pizza slices={p.slices} oldD={p.oldD} />
            </g>
          ))}

          {/* the fractions under the part pizzas */}
          {L.split && !L.merged && (
            <g>
              <Frac x={PART_A} y={LABEL_Y} top={L.cut ? w.na : s.a.n} bottom={L.cut ? w.D : s.a.d} size={40} fill={BLUE} />
              <text x={PART_MID} y={PIE_Y + 22} fontFamily={FONT} fontSize="64" fontWeight="900" fill={INK} textAnchor="middle">+</text>
              <Frac x={PART_B} y={LABEL_Y} top={L.cut ? w.nb : s.b.n} bottom={L.cut ? w.D : s.b.d} size={40} fill={KEY} />
            </g>
          )}
          {L.merged && !L.carried && !L.simple && <Frac x={PART_MID} y={LABEL_Y} top={w.N} bottom={w.D} size={40} fill={INK} />}
          {L.carried && !L.simple && <Frac x={PART_MID} y={LABEL_Y} top={w.r} bottom={w.D} size={40} fill={INK} />}
          {L.simple && (
            <g>
              <Frac x={PART_MID - 70} y={LABEL_Y} top={w.r} bottom={w.D} size={40} fill={MUTED} />
              <text x={PART_MID} y={LABEL_Y + 14} fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} textAnchor="middle">=</text>
              <Frac x={PART_MID + 70} y={LABEL_Y} top={w.r / w.g} bottom={w.D / w.g} size={40} fill={GREEN_DARK} />
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={done} onClick={() => setK((v) => Math.min(last, v + 1))}>
          {say(lang, done ? t(lang, 'Done', 'Fini', 'סיום') : pick3(lang, BUTTON[moves[k + 1]]))}
        </Btn>
        {sums.length > 1 && (
          <Btn big={big} tone="blue" icon={SkipForward} disabled={si === sums.length - 1} onClick={() => reset(si + 1)}>{say(lang, t(lang, 'Next sum', 'Calcul suivant', 'התרגיל הבא'))}</Btn>
        )}
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0 && si === 0} onClick={() => reset(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}

// The three slides that use it: same denominators (3), more than one whole (9),
// different denominators (17). Slide 9's first sum is the leftovers story.
const PLAIN = [{ a: M(1, 1, 5), b: M(3, 2, 5) }, { a: M(1, 3, 8), b: M(2, 1, 8) }]
const CARRY = [{ a: M(1, 3, 4), b: M(1, 3, 4) }, { a: M(2, 4, 5), b: M(3, 4, 5) }]
const DIFFERENT = [{ a: M(3, 1, 4), b: M(1, 5, 8) }, { a: M(2, 1, 2), b: M(1, 1, 3) }]

export function AddPlain(props) {
  return <AddThemUp {...props} sums={PLAIN} />
}

export function AddCarry(props) {
  return <AddThemUp {...props} sums={CARRY} />
}

export function AddDifferent(props) {
  return <AddThemUp {...props} sums={DIFFERENT} />
}
