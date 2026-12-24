// content/y7-science/U06_5/game.jsx
// SOLAR OR LUNAR? — the whole class standing. Arms UP = solar eclipse, arms OUT = lunar
// eclipse, arms DOWN = no eclipse. A sentence; everyone answers at once. Wrong? Sit down.
//   1 the Moon is in the middle        solar     2 it happens at night                lunar
//   3 the Moon's shadow misses us      NONE      4 the Moon goes red                  lunar
//   5 you need special glasses         solar     6 not in a straight line             NONE
//   7 the Earth's shadow is on the Moon LUNAR    8 the Moon's shadow is on the Earth  SOLAR
// Round 3 is a trap ("shadow" does not mean an eclipse); 7 and 8 differ by two words.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, MUTED, FONT, RULE, TEAL, lineUp } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic } from '../U06_3/parts.jsx'

const GREEN_DARK = '#3d731c'
const ROUNDS = [
  { a: 'solar', name: ['The Moon is in the middle.', 'La Lune est au milieu.', 'הירח באמצע.'], why: ['Sun, Moon, Earth: the Moon hides the Sun.', 'Soleil, Lune, Terre : la Lune cache le Soleil.', 'שמש, ירח, כדור הארץ: הירח מסתיר את השמש.'] },
  { a: 'lunar', name: ['It happens at night.', 'Elle a lieu la nuit.', 'הוא קורה בלילה.'], why: ['We see the full Moon at night.', 'On voit la pleine Lune la nuit.', 'רואים את הירח המלא בלילה.'] },
  { a: 'none', name: ['The Moon’s shadow misses the Earth.', 'L’ombre de la Lune rate la Terre.', 'הצל של הירח מפספס את כדור הארץ.'], why: ['No shadow on the Earth, no eclipse.', 'Pas d’ombre sur la Terre, pas d’éclipse.', 'אין צל על כדור הארץ, אין ליקוי.'] },
  { a: 'lunar', name: ['The Moon goes red.', 'La Lune devient rouge.', 'הירח נעשה אדום.'], why: ['It is in the Earth’s shadow.', 'Elle est dans l’ombre de la Terre.', 'הוא בתוך הצל של כדור הארץ.'] },
  { a: 'solar', name: ['You need special glasses.', 'Il faut des lunettes spéciales.', 'צריך משקפיים מיוחדים.'], why: ['Never look at the Sun without eclipse glasses.', 'Ne regarde jamais le Soleil sans lunettes d’éclipse.', 'לעולם אל תסתכלו על השמש בלי משקפי ליקוי.'] },
  { a: 'none', name: ['The three are not in a line.', 'Les trois ne sont pas alignés.', 'השלושה לא בקו ישר.'], why: ['Most months there is no eclipse.', 'La plupart des mois, il n’y a pas d’éclipse.', 'ברוב החודשים אין ליקוי.'] },
  { a: 'lunar', name: ['The Earth’s shadow is on the Moon.', 'L’ombre de la Terre est sur la Lune.', 'הצל של כדור הארץ על הירח.'], why: ['The Earth is in the middle.', 'La Terre est au milieu.', 'כדור הארץ באמצע.'] },
  { a: 'solar', name: ['The Moon’s shadow is on the Earth.', 'L’ombre de la Lune est sur la Terre.', 'הצל של הירח על כדור הארץ.'], why: ['The Moon is in the middle.', 'La Lune est au milieu.', 'הירח באמצע.'] },
]
const LAST = ROUNDS.length - 1
const POSES = [
  { id: 'solar', color: '#b0600a', name: ['SOLAR', 'SOLAIRE', 'ליקוי חמה'], how: ['arms up', 'bras en l’air', 'ידיים למעלה'], arms: 'M 0 -36 L -24 -66 L -34 -98 M 0 -36 L 24 -66 L 34 -98' },
  { id: 'lunar', color: '#b8351f', name: ['LUNAR', 'LUNAIRE', 'ליקוי ירח'], how: ['arms out', 'bras écartés', 'ידיים לצדדים'], arms: 'M 0 -36 L -34 -36 L -64 -36 M 0 -36 L 34 -36 L 64 -36' },
  { id: 'none', color: '#1a5fa8', name: ['NONE', 'AUCUNE', 'אין ליקוי'], how: ['arms down', 'bras en bas', 'ידיים למטה'], arms: 'M 0 -36 L -20 -12 L -22 16 M 0 -36 L 20 -12 L 22 16' },
]

export function EclipseGame({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const L = (three) => pick3(lang, three)
  const r = ROUNDS[n], name = L(r.name), why = L(r.why)
  const rules = t(lang, 'Everyone at once. Wrong? Sit down.', 'Tous ensemble. Tu t’es trompé ? Assieds-toi.', 'כולם ביחד. טעיתם? שבו.')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <rect x="24" y="18" width="1452" height="176" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          {shown ? <Pic svg={lineUp(r.a, 186, 118, 1.35)} /> : <text x="150" y="152" fontFamily={FONT} fontSize="130" fontWeight="900" fill="#a9cfda" textAnchor="middle">?</text>}
          <text x="1456" y="52" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} {...svgText(lang, 'end')}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}</text>
          <text x="890" y="132" fontFamily={FONT} fontSize={fit(name, 1130, 58)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
          {POSES.map((p, i) => {
            const right = shown && r.a === p.id, x = 40 + i * 486
            return (
              <g key={p.id} opacity={shown && !right ? 0.28 : 1}>
                <rect x={x} y="214" width="448" height="226" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
                <g transform={`translate(${x + 104} 356) scale(1.12)`} stroke={p.color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="0" cy="-68" r="16" fill={p.color} /><path d="M 0 -52 V 6 M 0 6 L -15 58 M 0 6 L 15 58" /><path d={p.arms} strokeWidth="7.5" />
                </g>
                <text x={x + 314} y="326" fontFamily={FONT} fontSize={fit(L(p.name), 236, 52)} fontWeight="900" fill={p.color} {...svgText(lang, 'middle')}>{L(p.name)}</text>
                <text x={x + 314} y="376" fontFamily={FONT} fontSize={fit(L(p.how), 236, 31)} fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{L(p.how)}</text>
                {right && <g><circle cx={x + 412} cy="250" r="22" fill={GREEN_DARK} /><path d={`M ${x + 400} 250 l 9 9 l 14 -18`} stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
              </g>
            )
          })}
          <text x="750" y="492" fontFamily={FONT} fontSize={fit(shown ? why : rules, 1420, 36)} fontWeight="900" fill={shown ? GREEN_DARK : INK} {...svgText(lang, 'middle')}>{shown ? why : rules}</text>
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
