// content/y7-science/U05_5/dilute.jsx
// DILUTE IT — the model the class predicts per press, after the vote (add lots
// of water to a strong acid: more or less dangerous?). One change a press:
//
//   0  a strong acid: the acid particles packed close     sign: corrosive
//   1  water poured in: the same acid particles, spread   sign: health hazard
//      out among the water particles: less dangerous
//   2  a drop of it on a hand: it can still hurt
//   3  washed off under a running tap: lots of water dilutes it (Question 4)
//
// The particles are the 5.4 style: water pale blue, acid red. The count of
// acid particles never changes; only the water around them does.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import {
  INK, KEY, MUTED, FONT, BLUE, TEAL, beaker, jug, hand, tap, sign, seeded, ACID, ACID_PALE, WATER_P, WATER,
} from './art.js'
import { t, pick3, svgText, say, fit, lines } from './words.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// The beaker: beaker() at (400, 290), scale 1.9. Its liquid surface for a
// level 0..1, in screen coordinates, and the space the particles may fill.
const BX = 400, BY = 290, BS = 1.9
const surface = (level) => BY + (90 - 164 * level) * BS
const LEVEL = [0.3, 0.9]
const ACIDS = 12

// Particles on a jittered grid inside the liquid, the same on every load.
function particles(level, nWater, seed) {
  const rnd = seeded(seed)
  const top = surface(level) + 18, bottom = BY + 90 * BS - 18
  const left = BX - 128, right = BX + 128
  const cells = []
  for (let y = top; y <= bottom; y += 32) for (let x = left; x <= right; x += 32) cells.push([x, y])
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]]
  }
  const jit = () => (rnd() - 0.5) * 8
  return {
    acid: cells.slice(0, ACIDS).map(([x, y]) => [x + jit(), y + jit()]),
    water: cells.slice(ACIDS, ACIDS + nWater).map(([x, y]) => [x + jit(), y + jit()]),
  }
}
const STRONG = particles(LEVEL[0], 4, 7)
const DILUTE = particles(LEVEL[1], 46, 19)

// What the right-hand panel says at each step, as [English, French, Hebrew].
const STEPS = [
  {
    title: ['Strong acid', 'Acide fort', 'חומצה חזקה'], sign: 'corrosive',
    label: ['corrosive', 'corrosif', 'מאכל'],
    line: ['It can destroy skin.', 'Il peut détruire la peau.', 'היא יכולה להרוס עור.'],
    ask: ['Add lots of water. What happens to the particles?', 'Ajoute beaucoup d’eau. Que deviennent les particules ?', 'מוסיפים הרבה מים. מה קורה לחלקיקים?'],
  },
  {
    title: ['Dilute acid', 'Acide dilué', 'חומצה מהולה'], sign: 'health',
    label: ['less dangerous', 'moins dangereux', 'פחות מסוכנת'],
    line: ['The acid particles are spread out.', 'Les particules d’acide sont dispersées.', 'חלקיקי החומצה מפוזרים.'],
    ask: ['Is it safe on your skin now?', 'Est-ce sans danger sur ta peau maintenant ?', 'האם עכשיו זה בטוח על העור?'],
  },
  {
    title: ['A drop on your hand', 'Une goutte sur ta main', 'טיפה על היד'], sign: 'health',
    label: ['It can still hurt.', 'Ça peut encore faire mal.', 'זה עדיין יכול לפגוע.'],
    line: ['It can make skin red and sore.', 'La peau peut devenir rouge et douloureuse.', 'העור יכול להיות אדום וכואב.'],
    ask: ['What do you do?', 'Que fais-tu ?', 'מה עושים?'],
  },
  {
    title: ['Wash it with lots of water', 'Rince avec beaucoup d’eau', 'שוטפים בהרבה מים'], sign: null,
    label: ['lots of water', 'beaucoup d’eau', 'הרבה מים'],
    line: ['The water dilutes the acid.', 'L’eau dilue l’acide.', 'המים מוהלים את החומצה.'],
    ask: ['Then tell your teacher.', 'Puis préviens ton professeur.', 'ואז ספרו למורה.'],
  },
]
const NEXT = [['Add water', 'Ajoute de l’eau', 'הוסיפו מים'], ['Spill a drop', 'Renverse une goutte', 'שפכו טיפה'], ['Wash it', 'Rince-la', 'שטפו']]
const LAST = STEPS.length - 1

// A big drop of water, for the last step's panel.
const bigDrop = (x, y) => `<path d="M ${x} ${y - 100} Q ${x + 78} ${y - 4} ${x + 64} ${y + 40} Q ${x + 48} ${y + 96} ${x} ${y + 96} Q ${x - 48} ${y + 96} ${x - 64} ${y + 40} Q ${x - 78} ${y - 4} ${x} ${y - 100} Z" fill="${WATER}" stroke="${BLUE}" stroke-width="5"/>
  <path d="M ${x - 34} ${y + 30} Q ${x - 36} ${y + 62} ${x - 10} ${y + 74}" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>`

export function DiluteIt({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const step = STEPS[k]
  const lineText = lines(L(step.line), 24)
  const label = L(step.label)
  const ask = L(step.ask)

  const scene = () => {
    if (k <= 1) {
      const p = k === 0 ? STRONG : DILUTE
      return (
        <g>
          <Pic svg={beaker(BX, BY, BS, { level: LEVEL[k], fill: k === 0 ? ACID_PALE : '#e8f3fb' })} />
          {p.water.map(([x, y], i) => <circle key={`w${i}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r="9" fill={WATER_P} stroke={INK} strokeWidth="1.5" />)}
          {p.acid.map(([x, y], i) => <circle key={`a${i}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r="12" fill={ACID} stroke={INK} strokeWidth="2" />)}
          {k === 1 && (
            <g>
              <path d="M 507 122 Q 500 150 502 186" fill="none" stroke={WATER_P} strokeWidth="10" strokeLinecap="round" />
              <Pic svg={jug(590, 110, 0.8, { pour: true })} />
            </g>
          )}
          <circle cx="54" cy="52" r="12" fill={ACID} stroke={INK} strokeWidth="2" />
          <text x="78" y="62" fontFamily={FONT} fontSize="28" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'acid', 'acide', 'חומצה')}</text>
          <circle cx="54" cy="96" r="9" fill={WATER_P} stroke={INK} strokeWidth="1.5" />
          <text x="78" y="106" fontFamily={FONT} fontSize="28" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'water', 'eau', 'מים')}</text>
        </g>
      )
    }
    if (k === 2) {
      return (
        <g>
          <Pic svg={beaker(180, 360, 0.9, { level: 0.6, fill: '#e8f3fb' })} />
          <Pic svg={hand(470, 300, 1.45, { sore: true, drop: true })} />
        </g>
      )
    }
    return (
      <g>
        <Pic svg={tap(470, 50, 0.95, { fall: 150 })} />
        <Pic svg={hand(470, 330, 1.45)} />
        <path d="M 420 210 q -20 30 -14 70 M 520 210 q 20 30 14 70" fill="none" stroke={WATER_P} strokeWidth="6" strokeLinecap="round" />
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {scene()}
          <rect x="820" y="20" width="660" height="430" rx="20" fill="#f7fafc" stroke="#cbd5e1" strokeWidth="3" />
          <text x="1150" y="80" fontFamily={FONT} fontSize={fit(L(step.title), 620, 42)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{L(step.title)}</text>
          {step.sign ? <Pic svg={sign(step.sign, 970, 270, 240)} /> : <Pic svg={bigDrop(970, 262)} />}
          <text x="1110" y="236" fontFamily={FONT} fontSize={fit(label, 350, 40)} fontWeight="900" fill={step.sign === 'corrosive' ? KEY : TEAL} {...svgText(lang, 'start')}>{label}</text>
          {lineText.map((l, i) => (
            <text key={i} x="1110" y={290 + i * 38} fontFamily={FONT} fontSize={Math.min(...lineText.map((m) => fit(m, 350, 29)))} fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{l}</text>
          ))}
          <text x="750" y="496" fontFamily={FONT} fontSize={fit(ask, 1440, 32)} fontWeight="900" fill={k === LAST ? TEAL : INK} {...svgText(lang, 'middle')}>{ask}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>{say(lang, L(NEXT[Math.min(k, NEXT.length - 1)]))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
