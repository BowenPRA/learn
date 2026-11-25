// content/y7-science/U05_3/game.jsx
// PURE METAL OR ALLOY? — the whole class standing (the shape of 5.2's True or
// False?). One thing on the screen. Everyone answers at once: arms up for an
// alloy, arms down for a pure metal. Wrong? Sit down. Eight rounds in a fixed
// order, five alloys and three pure metals; rounds 3 and 5 are the traps.
//
//   1 a copper wire              pure metal
//   2 a steel spoon              alloy
//   3 a 24K gold ring            pure metal (after 18K and 24K, it sounds rich)
//   4 a Đông Sơn drum            alloy (bronze)
//   5 a nail                     ALLOY: nails are steel
//   6 mercury in a thermometer   pure metal
//   7 a brass key                alloy
//   8 an 18K gold ring           alloy
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { tr } from '../../../src/lib/lang.js'
import { Btn } from '../U03_models/ui.jsx'
import { ArmsFigure } from '../U03_4/bodies.jsx'
import { INK, KEY, MUTED, FONT, RULE, TEAL, wire, spoon, ring, drum, nail, key, at } from './art.js'

const t = (lang, en, fr) => tr(lang, en, null, fr)
const BLUE = '#1a5fa8', GREEN_DARK = '#3d731c'
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// An old thermometer, lying down, with silver mercury inside.
const mercuryThermo = (x, y, s = 1) => at(x, y, s, `
  <rect x="-110" y="-16" width="200" height="32" rx="16" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
  <circle cx="104" cy="0" r="24" fill="#c3c9d1" stroke="${INK}" stroke-width="4"/>
  <rect x="-20" y="-6" width="124" height="12" fill="#c3c9d1"/>
  ${[-90, -70, -50, -30, -10, 10, 30, 50].map((tx) => `<line x1="${tx}" y1="-16" x2="${tx}" y2="-6" stroke="${INK}" stroke-width="2.5"/>`).join('')}`)

// the thing as [English, French], its picture, whether it is an alloy, and why
const ROUNDS = [
  { name: ['A copper wire', 'Un fil de cuivre'], pic: wire(160, 121, 0.95), alloy: false,
    why: ['Wires are pure copper.', 'Les fils sont en cuivre pur.'] },
  { name: ['A steel spoon', 'Une cuillère en acier'], pic: spoon(160, 116, 0.7, 90), alloy: true,
    why: ['Steel is iron + carbon.', 'L’acier, c’est du fer + du carbone.'] },
  { name: ['A 24K gold ring', 'Une bague en or 24K'], pic: ring(160, 116, 0.9), alloy: false,
    why: ['24K: 24 parts out of 24 are gold.', '24K : 24 parts sur 24 sont en or.'] },
  { name: ['A Đông Sơn drum', 'Un tambour de Đông Sơn'], pic: drum(160, 120, 0.62), alloy: true,
    why: ['It is bronze: copper + tin.', 'Il est en bronze : cuivre + étain.'] },
  { name: ['A nail', 'Un clou'], pic: nail(160, 116, 1.6), alloy: true,
    why: ['Nails are steel. Pure iron is too soft.', 'Les clous sont en acier. Le fer pur est trop mou.'] },
  { name: ['Mercury in an old thermometer', 'Le mercure d’un vieux thermomètre'], pic: mercuryThermo(160, 121, 0.85), alloy: false,
    why: ['Mercury is an element.', 'Le mercure est un élément.'] },
  { name: ['A brass key', 'Une clé en laiton'], pic: key(160, 116, 1.6), alloy: true,
    why: ['Brass is copper + zinc.', 'Le laiton, c’est du cuivre + du zinc.'] },
  { name: ['An 18K gold ring', 'Une bague en or 18K'], pic: ring(160, 116, 0.9, { fill: '#e9b949' }), alloy: true,
    why: ['18 parts gold, 6 parts copper or silver.', '18 parts d’or, 6 parts de cuivre ou d’argent.'] },
]
const LAST = ROUNDS.length - 1

export function PureOrAlloy({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const fr = lang === 'fr'
  const L = (pair) => (fr ? pair[1] : pair[0])
  const round = ROUNDS[n]
  const next = () => { setN((v) => Math.min(LAST, v + 1)); setShown(false) }

  const card = (x, up) => {
    const right = shown && round.alloy === up
    const fade = shown && round.alloy !== up
    return (
      <g opacity={fade ? 0.3 : 1}>
        <rect x={x} y="226" width="460" height="196" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 100} y={338} up={up} color={up ? BLUE : KEY} s={0.95} />
        <text x={x + 296} y="316" fontFamily={FONT} fontSize="42" fontWeight="900" fill={up ? BLUE : KEY} textAnchor="middle">{up ? t(lang, 'ALLOY', 'ALLIAGE') : t(lang, 'PURE METAL', 'MÉTAL PUR')}</text>
        <text x={x + 296} y="362" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} textAnchor="middle">{up ? t(lang, 'arms up', 'bras en haut') : t(lang, 'arms down', 'bras en bas')}</text>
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
          <text x="1480" y="34" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} textAnchor="end">{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`)}</text>

          {/* the thing */}
          <rect x="30" y="46" width="1440" height="150" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <rect x="44" y="58" width="232" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <Pic svg={round.pic} />
          <text x="870" y="140" fontFamily={FONT} fontSize="50" fontWeight="900" fill={INK} textAnchor="middle">{L(round.name)}</text>

          {card(250, true)}
          {card(790, false)}
          <text x="750" y="482" fontFamily={FONT} fontSize="30" fontWeight="900" fill={shown ? GREEN_DARK : MUTED} textAnchor="middle">
            {shown ? L(round.why) : t(lang, 'Everyone at once. Wrong? Sit down.', 'Tous ensemble. Tu t’es trompé ? Assieds-toi.')}
          </text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{t(lang, 'Show the answer', 'Voir la réponse')}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={n === LAST} onClick={next}>{t(lang, 'Next round', 'Manche suivante')}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{t(lang, 'Start again', 'Recommencer')}</Btn>
      </div>
    </div>
  )
}
