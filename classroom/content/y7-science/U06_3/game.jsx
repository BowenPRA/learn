// content/y7-science/U06_3/game.jsx
// CRUST, MANTLE OR CORE? — the whole class standing. Your body is the Earth, from the
// outside in: hands on your HEAD = crust, on your WAIST = mantle, on your KNEES = core.
// A sentence; everyone answers at once. Wrong? Sit down. Rounds 4 and 5 are the traps.
//   1 we live on it                    crust      2 iron and nickel             core
//   3 very hot rock that flows slowly  mantle     4 the bottom of the 12 km hole  CRUST
//   5 the rock under the sea floor     CRUST      6 the hottest part            core
//   7 it is broken into plates         crust      8 the biggest part (about 84%)  mantle
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, MUTED, FONT, RULE, TEAL, CRUST, cutEarth } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic } from './parts.jsx'

const GREEN_DARK = '#3d731c'
const ROUNDS = [
  { a: 'crust', name: ['We live on it.', 'Nous vivons dessus.', 'אנחנו חיים עליו.'], why: ['The crust is the outside layer.', 'La croûte est la couche du dehors.', 'הקרום הוא השכבה החיצונית.'] },
  { a: 'core', name: ['It is made of iron and nickel.', 'Il est fait de fer et de nickel.', 'עשויה מברזל ומניקל.'], why: ['The core is metal. The other layers are rock.', 'Le noyau est en métal. Les autres couches sont en roche.', 'הליבה היא מתכת. השכבות האחרות הן סלע.'] },
  { a: 'mantle', name: ['Very hot rock that flows slowly.', 'De la roche très chaude qui coule lentement.', 'סלע חם מאוד שזורם לאט.'], why: ['The mantle flows a few centimetres a year.', 'Le manteau coule de quelques centimètres par an.', 'המעטפת זורמת כמה סנטימטרים בשנה.'] },
  { a: 'crust', name: ['The bottom of the deepest hole: 12 km.', 'Le fond du trou le plus profond : 12 km.', 'תחתית הבור העמוק ביותר: 12 ק"מ.'], why: ['Still the crust! It is about 35 km thick there.', 'Encore la croûte ! Elle fait environ 35 km là-bas.', 'עדיין הקרום! עוביו שם בערך 35 ק"מ.'] },
  { a: 'crust', name: ['The rock under the sea floor.', 'La roche sous le fond de la mer.', 'הסלע מתחת לקרקעית הים.'], why: ['There is crust under the oceans, too.', 'Il y a aussi de la croûte sous les océans.', 'גם מתחת לאוקיינוסים יש קרום.'] },
  { a: 'core', name: ['The hottest part of the Earth.', 'La partie la plus chaude de la Terre.', 'החלק החם ביותר בכדור הארץ.'], why: ['The core is about 5000 °C.', 'Le noyau est à environ 5000 °C.', 'הליבה חמה בערך 5000 מעלות.'] },
  { a: 'crust', name: ['It is broken into large pieces.', 'Elle est cassée en grands morceaux.', 'הוא שבור לחתיכות גדולות.'], why: ['The pieces are called tectonic plates.', 'Les morceaux s’appellent les plaques tectoniques.', 'החתיכות נקראות לוחות טקטוניים.'] },
  { a: 'mantle', name: ['The biggest part of the Earth.', 'La plus grande partie de la Terre.', 'החלק הגדול ביותר של כדור הארץ.'], why: ['More than three quarters of the Earth is mantle.', 'Plus des trois quarts de la Terre, c’est le manteau.', 'יותר משלושה רבעים מכדור הארץ הם מעטפת.'] },
]
const LAST = ROUNDS.length - 1
const POSES = [
  { id: 'crust', color: CRUST, name: ['CRUST', 'CROÛTE', 'קרום'], how: ['hands on your head', 'mains sur la tête', 'ידיים על הראש'], arms: 'M 0 -34 L -36 -56 L -14 -84 M 0 -34 L 36 -56 L 14 -84', bend: false },
  { id: 'mantle', color: '#b8401f', name: ['MANTLE', 'MANTEAU', 'מעטפת'], how: ['hands on your waist', 'mains sur la taille', 'ידיים על המותניים'], arms: 'M 0 -34 L -38 -14 L -9 2 M 0 -34 L 38 -14 L 9 2', bend: false },
  { id: 'core', color: '#a87c00', name: ['CORE', 'NOYAU', 'ליבה'], how: ['hands on your knees', 'mains sur les genoux', 'ידיים על הברכיים'], arms: 'M 0 -28 L -26 4 L -17 26 M 0 -28 L 26 4 L 17 26', bend: true },
]

export function LayerGame({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const L = (three) => pick3(lang, three)
  const r = ROUNDS[n]
  const name = L(r.name), why = L(r.why)
  const rules = t(lang, 'Crust, mantle or core? Everyone at once. Wrong? Sit down.', 'Croûte, manteau ou noyau ? Tous ensemble. Tu t’es trompé ? Assieds-toi.', 'קרום, מעטפת או ליבה? כולם ביחד. טעיתם? שבו.')
  const lit = { crust: ['crust'], mantle: ['mantle'], core: ['outer', 'inner'] }[r.a]
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <rect x="24" y="18" width="1452" height="176" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <Pic svg={cutEarth(118, 106, 76, { lit: shown ? lit : [] })} />
          <text x="1456" y="52" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="830" y="128" fontFamily={FONT} fontSize={fit(name, 1180, 60)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
          {POSES.map((p, i) => {
            const right = shown && r.a === p.id, x = 40 + i * 486
            return (
              <g key={p.id} opacity={shown && !right ? 0.28 : 1}>
                <rect x={x} y="214" width="448" height="226" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
                <g transform={`translate(${x + 96} 350) scale(1.16)`} stroke={p.color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="0" cy={p.bend ? -60 : -66} r="16" fill={p.color} />
                  <path d={`M 0 ${p.bend ? -44 : -50} V 6 ${p.bend ? 'M 0 6 L -18 28 L -15 58 M 0 6 L 18 28 L 15 58' : 'M 0 6 L -15 58 M 0 6 L 15 58'}`} />
                  <path d={p.arms} strokeWidth="7.5" />
                </g>
                <text x={x + 298} y="326" fontFamily={FONT} fontSize={fit(L(p.name), 240, 54)} fontWeight="900" fill={p.color} {...svgText(lang, 'middle')}>{L(p.name)}</text>
                <text x={x + 298} y="374" fontFamily={FONT} fontSize={fit(L(p.how), 270, 28)} fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{L(p.how)}</text>
                {right && <g><circle cx={x + 412} cy="250" r="22" fill={GREEN_DARK} /><path d={`M ${x + 400} 250 l 9 9 l 14 -18`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
              </g>
            )
          })}
          <text x="750" y="492" fontFamily={FONT} fontSize={fit(shown ? why : rules, 1420, 35)} fontWeight="900" fill={shown ? GREEN_DARK : INK} {...svgText(lang, 'middle')}>{shown ? why : rules}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => setShown(true)}>{say(lang, t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!shown || n === LAST} onClick={() => { setN(n + 1); setShown(false) }}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => { setN(0); setShown(false) }}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
