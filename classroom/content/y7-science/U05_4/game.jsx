// content/y7-science/U05_4/game.jsx
// GOOD IDEA OR BAD IDEA? — the whole class standing (the shape of 5.3's Pure
// Metal or Alloy?). One thing to do on the screen. Everyone answers at once:
// arms up for a good idea, arms down for a bad one. Wrong? Sit down. Eight
// rounds in a fixed order, four good and four bad; rounds 2 and 4 are the
// traps (they sound helpful). From the book's steps and Questions 2 and 3
// (page 171).
//
//   1 wear safety glasses when you heat      good
//   2 stir the filter paper with a pencil    BAD: wet paper tears
//   3 pour the mixture in slowly             good
//   4 heat the basin until every drop is gone  BAD: it spits
//   5 leave the Bunsen burner on, walk away  bad
//   6 pick up the hot basin with tongs       good
//   7 fill the filter paper to the very top  bad
//   8 leave the wet filter paper to dry      good
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { ArmsFigure } from '../U03_4/bodies.jsx'
import {
  INK, KEY, MUTED, FONT, RULE, TEAL, BLUE, at, goggles, funnel, pencil, beaker, basin, tripodBurner, tongs, sun,
  SALTY, SAND, SAND_DARK, PAPER,
} from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'

const GREEN_DARK = '#3d731c'
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// The little pictures, drawn in a 232 × 126 box centred at (160, 121).
const POUR = at(116, 112, 0.34, '<g transform="rotate(-40)">' + beaker(0, 0, 1, { level: 0.45, fill: SALTY }) + '</g>') +
  `<path d="M 158 104 Q 176 112 190 138" fill="none" stroke="${BLUE}" stroke-width="3"/>` + funnel(196, 182, 0.36, { fill: SALTY })
const OVERFLOW = funnel(160, 184, 0.5, { fill: SALTY }) +
  `<path d="M 124 84 Q 120 100 130 116 M 196 84 Q 202 100 192 118" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M 122 80 Q 160 70 198 80" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`
const DRYING = `<circle cx="138" cy="130" r="42" fill="${PAPER}" stroke="#b9b4a4" stroke-width="3"/>` +
  `<path d="M 116 136 Q 138 116 162 136 Q 140 152 116 136 Z" fill="${SAND}" stroke="${SAND_DARK}" stroke-width="2"/>` + sun(228, 106, 18)
const WALK = tripodBurner(118, 182, 0.4) +
  `<path d="M 186 168 l 14 -30 l 12 30 M 200 138 v -26 M 200 120 l -12 12 M 200 120 l 14 8" fill="none" stroke="${MUTED}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="200" cy="100" r="9" fill="${MUTED}"/>` +
  `<path d="M 228 140 h 22 m -8 -8 l 8 8 l -8 8" fill="none" stroke="${MUTED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`

// the thing to do as [English, French, Hebrew], its picture, whether it is a
// good idea, and why
const ROUNDS = [
  { name: ['Wear safety glasses when you heat.', 'Porter des lunettes de protection pour chauffer.', 'הרכיבו משקפי מגן כשמחממים.'], pic: goggles(160, 121, 0.8), good: true,
    why: ['Hot liquid can spit into your eyes.', 'Le liquide chaud peut gicler dans tes yeux.', 'נוזל חם יכול להתיז לעיניים.'] },
  { name: ['Stir the filter paper with a pencil to go faster.', 'Remuer le papier filtre avec un crayon pour aller plus vite.', 'ערבבו את נייר הסינון בעיפרון כדי שיהיה מהר יותר.'],
    pic: funnel(150, 184, 0.5, { sand: true, fill: SALTY }) + pencil(186, 112, 0.5, 24), good: false,
    why: ['Wet filter paper tears. The sand goes through.', 'Le papier mouillé se déchire. Le sable passe.', 'נייר סינון רטוב נקרע. החול עובר.'] },
  { name: ['Pour the mixture in slowly.', 'Verser le mélange lentement.', 'שפכו את התערובת לאט.'], pic: POUR, good: true,
    why: ['Too fast, and it runs down outside the paper.', 'Trop vite, il coule à côté du papier.', 'מהר מדי, והיא זורמת מחוץ לנייר.'] },
  { name: ['Heat the basin until every drop has gone.', 'Chauffer la capsule jusqu’à la dernière goutte.', 'חממו את הקערית עד שלא תישאר אף טיפה.'], pic: basin(160, 140, 0.72, { spit: true, level: 0.2 }), good: false,
    why: ['It spits! Stop when it starts to spit.', 'Ça gicle ! Arrête quand ça commence à gicler.', 'זה מתיז! הפסיקו כשזה מתחיל להתיז.'] },
  { name: ['Leave the Bunsen burner on and walk away.', 'Laisser le bec Bunsen allumé et partir.', 'השאירו את מבער הבונזן דולק ולכו.'], pic: WALK, good: false,
    why: ['Never leave a flame alone.', 'Ne laisse jamais une flamme seule.', 'אף פעם אל תשאירו להבה לבד.'] },
  { name: ['Pick up the hot basin with tongs.', 'Prendre la capsule chaude avec une pince.', 'הרימו את הקערית החמה עם מלקחיים.'], pic: basin(112, 126, 0.5, { salt: true }) + tongs(196, 120, 0.5), good: true,
    why: ['It is too hot for your fingers.', 'Elle est trop chaude pour tes doigts.', 'היא חמה מדי בשביל האצבעות.'] },
  { name: ['Fill the filter paper to the very top.', 'Remplir le papier filtre jusqu’en haut.', 'מלאו את נייר הסינון עד הסוף למעלה.'], pic: OVERFLOW, good: false,
    why: ['It runs over the top and misses the paper.', 'Ça déborde et ça passe à côté du papier.', 'זה גולש מעל הנייר ולא עובר דרכו.'] },
  { name: ['Leave the wet filter paper somewhere warm to dry.', 'Laisser sécher le papier filtre dans un endroit chaud.', 'השאירו את נייר הסינון הרטוב להתייבש במקום חמים.'], pic: DRYING, good: true,
    why: ['Then you can see the dry sand.', 'Ensuite, tu vois le sable sec.', 'ככה רואים את החול היבש.'] },
]
const LAST = ROUNDS.length - 1

// Break a sentence into at most two lines of about `max` characters.
const lines = (s, max) => {
  if ([...s].length <= max) return [s]
  const words = s.split(' ')
  let best = [s, '']
  let bestGap = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ')
    const gap = Math.max(a.length, b.length)
    if (gap < bestGap) { bestGap = gap; best = [a, b] }
  }
  return best
}

export function GoodOrBad({ lang = 'en', isDisplayMode = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const round = ROUNDS[n]
  const next = () => { setN((v) => Math.min(LAST, v + 1)); setShown(false) }
  const name = L(round.name)
  const nameLines = lines(name, 34)
  const nameSize = Math.min(44, ...nameLines.map((l) => fit(l, 1120, 44)))
  const why = L(round.why)

  const card = (x, up) => {
    const right = shown && round.good === up
    const fade = shown && round.good !== up
    const word = up ? t(lang, 'GOOD IDEA', 'BONNE IDÉE', 'רעיון טוב') : t(lang, 'BAD IDEA', 'MAUVAISE IDÉE', 'רעיון רע')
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

          {/* the thing to do */}
          <rect x="30" y="46" width="1440" height="150" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <rect x="44" y="58" width="232" height="126" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <Pic svg={round.pic} />
          {nameLines.map((l, i) => (
            <text key={i} x="870" y={nameLines.length === 1 ? 138 : 112 + i * 54} fontFamily={FONT} fontSize={nameSize} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{l}</text>
          ))}

          {card(250, true)}
          {card(790, false)}
          <text x="750" y="482" fontFamily={FONT} fontSize={fit(shown ? why : 'Everyone at once. Wrong? Sit down.', 1400, 30)} fontWeight="900" fill={shown ? GREEN_DARK : MUTED} {...svgText(lang, 'middle')}>
            {shown ? why : t(lang, 'Everyone at once. Wrong? Sit down.', 'Tous ensemble. Tu t’es trompé ? Assieds-toi.', 'כולם ביחד. טעיתם? שבו.')}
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
