// content/y7-science/U06_2/game.jsx
// ECHO OR NO ECHO? — the whole class standing (the shape of 5.5's Right Sign or
// Wrong Sign?). Mr Bowen is going to clap once in a place; everyone answers at
// once: arms up for an echo, arms down for no echo. Wrong? Sit down. The answer
// PLAYS the clap as it sounds in that place, and draws what the ear gets: a blue
// bar for the clap, orange bars for the echoes.
//
//   1 a big cave               echo
//   2 a bedroom                none: cloth everywhere
//   3 an indoor swimming pool  echo: hard tiles
//   4 the Moon, by a cliff     NONE: no air (6.1's vacuum), the trap
//   5 an empty car park        echo: concrete
//   6 a cinema                 none: curtains, carpet, soft seats
//   7 a rice field             NONE: nothing to hit, the second trap
//   8 a tunnel                 echo
import { useEffect, useState } from 'react'
import { ChevronRight, Volume2, RotateCcw, Repeat } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { ArmsFigure } from '../U03_4/bodies.jsx'
import { INK, KEY, MUTED, FONT, RULE, TEAL, BLUE, OUT, BACK } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic } from './parts.jsx'
import { PLACES } from './places.js'
import { clap, ring, hush } from './sound.js'

const GREEN_DARK = '#3d731c'

// place, its name, [seconds, loudness] of each echo, and why.
const ROUNDS = [
  { place: 'cave', name: ['A big cave', 'Une grande grotte', 'מערה גדולה'], echoes: [[0.55, 0.42], [1.1, 0.18]],
    why: ['Large walls of hard rock: an echo.', 'De grandes parois en roche dure : un écho.', 'קירות גדולים של סלע קשה: יש הד.'] },
  { place: 'bedroom', name: ['A bedroom', 'Une chambre', 'חדר שינה'], echoes: [],
    why: ['The bed, the curtains and the rug are soft.', 'Le lit, les rideaux et le tapis sont mous.', 'המיטה, הווילונות והשטיח רכים.'] },
  { place: 'pool', name: ['An indoor swimming pool', 'Une piscine couverte', 'בריכת שחייה מקורה'], echoes: [[0.14, 0.62], [0.28, 0.46], [0.42, 0.33], [0.56, 0.22], [0.7, 0.14]], wash: 1.6,
    why: ['Smooth, flat, hard tiles: many echoes.', 'Du carrelage lisse, plat et dur : beaucoup d’échos.', 'אריחים חלקים, שטוחים וקשים: הרבה הדים.'] },
  { place: 'moon', name: ['The Moon, next to a cliff', 'La Lune, près d’une falaise', 'הירח, ליד צוק'], echoes: null,
    why: ['No air on the Moon: no clap and no echo!', 'Pas d’air sur la Lune : ni clap, ni écho !', 'אין אוויר על הירח: אין מחיאה ואין הד!'] },
  { place: 'carpark', name: ['An empty car park', 'Un parking vide', 'חניון ריק'], echoes: [[0.18, 0.5], [0.36, 0.34], [0.54, 0.2]], wash: 1.3,
    why: ['Flat concrete everywhere: echoes.', 'Du béton plat partout : des échos.', 'בטון שטוח בכל מקום: יש הדים.'] },
  { place: 'cinema', name: ['A cinema', 'Un cinéma', 'בית קולנוע'], echoes: [],
    why: ['Curtains, carpet and soft seats stop echoes.', 'Rideaux, moquette et sièges mous arrêtent les échos.', 'וילונות, שטיח ומושבים רכים עוצרים הדים.'] },
  { place: 'field', name: ['A rice field', 'Une rizière', 'שדה אורז'], echoes: [],
    why: ['No wall: the sound goes away and never comes back.', 'Pas de mur : le son part et ne revient pas.', 'אין קיר: הצליל הולך ולא חוזר.'] },
  { place: 'tunnel', name: ['A tunnel', 'Un tunnel', 'מנהרה'], echoes: [[0.16, 0.6], [0.32, 0.4], [0.48, 0.26], [0.64, 0.15]], wash: 1.5,
    why: ['Hard, smooth walls all around you: echoes.', 'Des murs durs et lisses tout autour : des échos.', 'קירות קשים וחלקים מסביב: יש הדים.'] },
]
const LAST = ROUNDS.length - 1

function playPlace({ echoes, wash }) {
  hush()
  if (!echoes) return
  clap({ amp: 1 })
  echoes.forEach(([at, amp]) => clap({ at, amp, far: true }))
  if (wash) ring({ at: 0.04, seconds: wash, amp: 0.3 })
}

export function EchoGame({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  useEffect(() => hush, [])
  const L = (three) => pick3(lang, three)
  const round = ROUNDS[n]
  const echo = !!round.echoes?.length
  const go = (k) => { hush(); setN(k); setShown(false) }
  const reveal = () => { setShown(true); playPlace(round) }
  const name = L(round.name), why = L(round.why)
  const ask = t(lang, 'He claps once. Everyone at once: echo or no echo?', 'Il tape une fois. Tous ensemble : écho ou pas ?', 'הוא מוחא כף פעם אחת. כולם ביחד: יש הד או אין?')
  const hear = t(lang, 'What you hear', 'Ce que tu entends', 'מה שומעים')

  const card = (x, up) => {
    const right = shown && echo === up
    const word = up ? t(lang, 'ECHO', 'ÉCHO', 'יש הד') : t(lang, 'NO ECHO', 'PAS D’ÉCHO', 'אין הד')
    return (
      <g opacity={shown && echo !== up ? 0.3 : 1}>
        <rect x={x} y="306" width="460" height="152" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
        <ArmsFigure x={x + 88} y={394} up={up} color={up ? BLUE : KEY} s={0.78} />
        <text x={x + 278} y="380" fontFamily={FONT} fontSize={fit(word, 232, 46, 0.64)} fontWeight="900" fill={up ? BLUE : KEY} {...svgText(lang, 'middle')}>{word}</text>
        <text x={x + 278} y="424" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{up ? t(lang, 'arms up', 'bras en haut', 'ידיים למעלה') : t(lang, 'arms down', 'bras en bas', 'ידיים למטה')}</text>
        {right && <g><circle cx={x + 426} cy="340" r="21" fill={GREEN_DARK} /><path d={`M ${x + 415} 340 l 8 8 l 13 -16`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <defs><clipPath id="m62-place"><rect width="440" height="230" rx="16" /></clipPath></defs>
          <g transform="translate(24 20) scale(1.18)">
            <g clipPath="url(#m62-place)"><Pic svg={PLACES[round.place]} /></g>
            <rect width="440" height="230" rx="16" fill="none" stroke={TEAL} strokeWidth="4" />
          </g>
          <text x="1476" y="46" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="1020" y="118" fontFamily={FONT} fontSize={fit(name, 860, 60)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
          {/* what the ear gets: the clap, then its echoes */}
          <rect x="580" y="152" width="896" height="138" rx="16" fill="#f2f8fb" stroke="#cfe0ea" strokeWidth="3" />
          <text x={lang === 'he' ? 1456 : 600} y="186" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} {...svgText(lang, lang === 'he' ? 'end' : 'start')}>{hear}</text>
          <line x1="880" y1="276" x2="1456" y2="276" stroke="#b9c9d4" strokeWidth="4" strokeLinecap="round" />
          {!shown && <text x="1168" y="258" fontFamily={FONT} fontSize="84" fontWeight="900" fill="#c3d3dd" textAnchor="middle">?</text>}
          {shown && round.echoes && <rect x="890" y="176" width="34" height="98" rx="5" fill={OUT} stroke={INK} strokeWidth="2.5" />}
          {shown && (round.echoes || []).map(([at, amp]) => <rect key={at} x={890 + at * 480} y={274 - 98 * amp} width="34" height={98 * amp} rx="5" fill={BACK} stroke={INK} strokeWidth="2.5" />)}
          {shown && !round.echoes && <text x="1168" y="240" fontFamily={FONT} fontSize="40" fontWeight="900" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'silence', 'silence', 'שקט')}</text>}
          {card(270, true)}
          {card(770, false)}
          <text x="750" y="502" fontFamily={FONT} fontSize={fit(shown ? why : ask, 1420, 34)} fontWeight="900" fill={shown ? GREEN_DARK : INK} {...svgText(lang, 'middle')}>{shown ? why : ask}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Volume2} disabled={shown} onClick={reveal}>{say(lang, t(lang, 'Clap!', 'Clap !', 'מחיאת כף!'))}</Btn>
        <Btn big={big} tone="blue" icon={Repeat} disabled={!shown || !round.echoes} onClick={() => playPlace(round)}>{say(lang, t(lang, 'Again', 'Réécouter', 'שוב'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!shown || n === LAST} onClick={() => go(n + 1)}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => go(0)}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
