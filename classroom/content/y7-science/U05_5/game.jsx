// content/y7-science/U05_5/game.jsx
// RIGHT SIGN OR WRONG SIGN? — the whole class standing (the shape of 5.4's
// Good Idea or Bad Idea?). A thing and a hazard sign; everyone answers at
// once: arms up if it is the right sign for it, arms down if not. Wrong? Sit
// down. Eight rounds in a fixed order, five right and three wrong; rounds 2
// and 5 are the traps.
//
//   1 petrol               flammable          right
//   2 lime juice           corrosive          WRONG: a weak acid in food, no sign
//   3 drain cleaner        corrosive          right (a strong alkali)
//   4 fireworks            explosive          right
//   5 strong acid          health hazard      WRONG: it is corrosive
//   6 rat poison           flammable          wrong: it is toxic
//   7 dilute acid          health hazard      right: it can irritate
//   8 insect spray         environment        right: it kills fish too
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { ArmsFigure } from '../U03_4/bodies.jsx'
import {
  INK, KEY, MUTED, FONT, RULE, TEAL, BLUE, sign, petrol, juice, drain, firework, labBottle, ratPoison, spray, ACID_PALE,
} from './art.js'
import { t, pick3, svgText, say, fit, lines } from './words.js'

const GREEN_DARK = '#3d731c'
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// The thing as [English, French, Hebrew], its picture (in a 232 × 126 box
// centred at (160, 121)), the sign shown, whether that sign is right, and why.
const ROUNDS = [
  { name: ['Petrol', 'Essence', 'דלק'], pic: petrol(160, 118, 0.6), sign: 'flammable', right: true,
    why: ['Petrol catches fire easily.', 'L’essence prend feu facilement.', 'דלק נדלק בקלות.'] },
  { name: ['Lime juice', 'Jus de citron vert', 'מיץ ליים'], pic: juice(150, 126, 0.66), sign: 'corrosive', right: false,
    why: ['A weak acid in food: it needs no sign.', 'Un acide faible dans un aliment : pas besoin de signe.', 'חומצה חלשה במזון: לא צריך סימן.'] },
  { name: ['Drain cleaner: a strong alkali', 'Déboucheur : un alcali fort', 'פותח סתימות: בסיס חזק'], pic: drain(160, 126, 0.5), sign: 'corrosive', right: true,
    why: ['A strong alkali can destroy skin.', 'Un alcali fort peut détruire la peau.', 'בסיס חזק יכול להרוס עור.'] },
  { name: ['Fireworks', 'Feux d’artifice', 'זיקוקים'], pic: firework(160, 140, 0.56), sign: 'explosive', right: true,
    why: ['Fireworks explode near a flame.', 'Les feux d’artifice explosent près d’une flamme.', 'זיקוקים מתפוצצים ליד להבה.'] },
  { name: ['Strong acid', 'Acide fort', 'חומצה חזקה'], pic: labBottle(160, 124, 0.42, { fill: ACID_PALE }), sign: 'health', right: false,
    why: ['A strong acid is corrosive.', 'Un acide fort est corrosif.', 'חומצה חזקה היא מאכלת.'] },
  { name: ['Rat poison', 'Mort-aux-rats', 'רעל עכברושים'], pic: ratPoison(160, 124, 0.82), sign: 'flammable', right: false,
    why: ['Rat poison is toxic: it can poison you.', 'La mort-aux-rats est toxique : elle peut t’empoisonner.', 'רעל עכברושים רעיל: הוא יכול להרעיל.'] },
  { name: ['Dilute acid', 'Acide dilué', 'חומצה מהולה'], pic: labBottle(160, 124, 0.42, { fill: '#fdf0f2' }), sign: 'health', right: true,
    why: ['Dilute acid can irritate your skin and eyes.', 'Un acide dilué peut irriter ta peau et tes yeux.', 'חומצה מהולה יכולה לגרות את העור והעיניים.'] },
  { name: ['Insect spray', 'Insecticide', 'תרסיס נגד חרקים'], pic: spray(150, 132, 0.54), sign: 'environment', right: true,
    why: ['It can kill fish and other living things.', 'Il peut tuer les poissons et d’autres êtres vivants.', 'הוא יכול להרוג דגים ויצורים חיים אחרים.'] },
]
const LAST = ROUNDS.length - 1

export function RightSign({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const round = ROUNDS[n]
  const next = () => { setN((v) => Math.min(LAST, v + 1)); setShown(false) }
  const name = L(round.name)
  const nameLines = lines(name, 26)
  const nameSize = Math.min(48, ...nameLines.map((l) => fit(l, 900, 48)))
  const why = L(round.why)
  const rules = t(lang, 'Is it the right sign? Everyone at once. Wrong? Sit down.', 'Est-ce le bon signe ? Tous ensemble. Tu t’es trompé ? Assieds-toi.', 'האם זה הסימן הנכון? כולם ביחד. טעיתם? שבו.')

  const card = (x, up) => {
    const right = shown && round.right === up
    const fade = shown && round.right !== up
    const word = up ? t(lang, 'RIGHT SIGN', 'BON SIGNE', 'סימן נכון') : t(lang, 'WRONG SIGN', 'MAUVAIS SIGNE', 'סימן שגוי')
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="226" width="460" height="196" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 92} y={338} up={up} color={up ? BLUE : KEY} s={0.95} />
        <text x={x + 300} y="316" fontFamily={FONT} fontSize={fit(word, 270, 42, 0.64)} fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>{word}</text>
        <text x={x + 300} y="362" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{up ? t(lang, 'arms up', 'bras en haut', 'ידיים למעלה') : t(lang, 'arms down', 'bras en bas', 'ידיים למטה')}</text>
        {right && (
          <g>
            <circle cx={x + 424} cy="262" r="22" fill={GREEN_DARK} />
            <path d={`M ${x + 412} 262 l 8 8 l 14 -16`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="1480" y="34" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>

          {/* the thing, and the sign on it */}
          <rect x="30" y="46" width="1440" height="150" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <rect x="44" y="58" width="232" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <Pic svg={round.pic} />
          {nameLines.map((l, i) => (
            <text key={i} x="780" y={nameLines.length === 1 ? 138 : 112 + i * 56} fontFamily={FONT} fontSize={nameSize} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{l}</text>
          ))}
          <path d="M 1236 121 H 1290 M 1276 107 L 1292 121 L 1276 135" fill="none" stroke={MUTED} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="1306" y="58" width="150" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <Pic svg={sign(round.sign, 1381, 121, 118)} />

          {card(250, true)}
          {card(790, false)}
          <text x="750" y="482" fontFamily={FONT} fontSize={fit(shown ? why : rules, 1400, 30)} fontWeight="900" fill={shown ? GREEN_DARK : MUTED} {...svgText(lang, 'middle')}>
            {shown ? why : rules}
          </text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={n === LAST} onClick={next}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
