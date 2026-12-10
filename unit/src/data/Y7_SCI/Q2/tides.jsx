// Question 9 — Move the Moon. The Sun on the left, the Earth with its ocean, and the Moon on
// its orbit. Each press moves the Moon an eighth of the way round. The ocean is pulled into
// a bulge towards the Moon (and away on the other side) and a smaller one along the Sun's
// line; the two add up. In a line, the biggest tides; at right angles, the smallest. The
// shape is worked out from the angles, not drawn by hand.
import { useState } from 'react'
import { MoonStar } from 'lucide-react'
import { Stage, Btn, Say, FONT, INK, KEY } from './ui.jsx'
import { t, svgText, say } from './words.js'

const EX = 600
const EY = 300
const ER = 74
const ORBIT = 220
const SUN = Math.PI // the Sun is to the left

function ocean(moon) {
  const pts = []
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2
    const r = ER + 12 + 34 * Math.cos(a - moon) ** 2 + 15 * Math.cos(a - SUN) ** 2
    pts.push(`${(EX + r * Math.cos(a)).toFixed(1)} ${(EY - r * Math.sin(a)).toFixed(1)}`)
  }
  return `M ${pts.join(' L ')} Z`
}

function Arrow({ x1, y1, x2, y2, col, w = 6 }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 18
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * 8} y2={y2 - Math.sin(a) * 8} stroke={col} strokeWidth={w} strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${x2 - h * Math.cos(a - 0.45)} ${y2 - h * Math.sin(a - 0.45)} L ${x2 - h * Math.cos(a + 0.45)} ${y2 - h * Math.sin(a + 0.45)} Z`} fill={col} />
    </g>
  )
}

export function MoveTheMoon({ lang = 'en' }) {
  const [step, setStep] = useState(0) // the Moon at step × 45°, starting in line (full moon side)
  const moon = (step % 8) * (Math.PI / 4)
  const mx = EX + ORBIT * Math.cos(moon)
  const my = EY - ORBIT * Math.sin(moon)
  const line = Math.abs(Math.cos(moon - SUN))
  const big = line > 0.95
  const small = line < 0.05
  const towardMoon = { x: EX + (ER + 64) * Math.cos(moon), y: EY - (ER + 64) * Math.sin(moon) }

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0">
        <Stage label="the Sun, the Earth and the Moon">
          <circle cx={-70} cy={EY} r={190} fill="#ffd34d" stroke="#e0a800" strokeWidth="4" />
          <text x={36} y={EY + 8} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#7a5600" {...svgText(lang, 'middle')}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>
          <circle cx={EX} cy={EY} r={ORBIT} fill="none" stroke="#c7ced4" strokeWidth="2.5" strokeDasharray="8 8" />
          <path d={ocean(moon)} fill="#7fb2d6" opacity="0.85" stroke="#3f7fae" strokeWidth="2.5" />
          <circle cx={EX} cy={EY} r={ER} fill="#8bc47a" stroke={INK} strokeWidth="2.5" />
          <text x={EX} y={EY + 9} fontFamily={FONT} fontSize="24" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</text>
          {/* the two pulls on the Earth's water */}
          <Arrow x1={EX - ER - 4} y1={EY + 34} x2={EX - ER - 100} y2={EY + 34} col="#e0a800" w={5} />
          <text x={EX - ER - 52} y={EY + 70} fontFamily={FONT} fontSize="19" fontWeight="800" fill="#7a5600" {...svgText(lang, 'middle')}>{t(lang, 'the Sun pulls', 'le Soleil attire', 'השמש מושכת')}</text>
          <Arrow x1={EX + (ER + 8) * Math.cos(moon)} y1={EY - (ER + 8) * Math.sin(moon)} x2={towardMoon.x + Math.cos(moon) * 36} y2={towardMoon.y - Math.sin(moon) * 36} col={KEY} w={8} />
          <circle cx={mx} cy={my} r={30} fill="#d9dde0" stroke={INK} strokeWidth="2.5" />
          <circle cx={mx - 9} cy={my - 7} r={6} fill="#bfc5ca" /><circle cx={mx + 8} cy={my + 9} r={4} fill="#bfc5ca" />
          <text x={mx} y={my + (Math.sin(moon) > 0.3 ? -42 : 58)} fontFamily={FONT} fontSize="22" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'Moon', 'Lune', 'ירח')}</text>
          {(big || small) && (
            <g>
              <rect x={680} y={22} width={262} height={54} rx="12" fill={big ? '#fff1e3' : '#eef2f5'} stroke={big ? KEY : '#9aa3aa'} strokeWidth="3" />
              <text x={811} y={58} fontFamily={FONT} fontSize="24" fontWeight="900" fill={big ? KEY : '#5b6770'} {...svgText(lang, 'middle')}>
                {big ? t(lang, 'the biggest tides', 'les plus grandes marées', 'הגאות הגדולה ביותר') : t(lang, 'the smallest tides', 'les plus petites marées', 'הגאות הקטנה ביותר')}
              </text>
            </g>
          )}
        </Stage>
      </div>
      <Say lang={lang} tone="key">
        {big ? t(lang, 'Sun, Earth and Moon in a line: the two pulls add up.', 'Soleil, Terre et Lune alignés : les deux attractions s’additionnent.', 'השמש, כדור הארץ והירח בקו אחד: שתי המשיכות מצטברות.')
          : small ? t(lang, 'At right angles: the Sun’s pull works against the Moon’s.', 'À angle droit : l’attraction du Soleil contrarie celle de la Lune.', 'בזווית ישרה: המשיכה של השמש פועלת נגד המשיכה של הירח.')
            : t(lang, 'The Moon pulls the water most. The Sun helps.', 'La Lune attire l’eau le plus. Le Soleil aide.', 'הירח מושך את המים הכי הרבה. השמש עוזרת.')}
      </Say>
      <Say lang={lang}>
        {t(lang, 'Tidal forces are due to the gravitational force of attraction between the Earth, the Moon and the Sun.', 'Les forces de marée sont dues à la force d’attraction gravitationnelle entre la Terre, la Lune et le Soleil.', 'כוחות הגאות נובעים מכוח המשיכה הגרביטציוני שבין כדור הארץ, הירח והשמש.')}
      </Say>
      <div className="flex justify-center">
        <Btn tone="blue" icon={MoonStar} onClick={() => setStep((s) => s + 1)}>{say(lang, t(lang, 'Move the Moon', 'Déplacer la Lune', 'להזיז את הירח'))}</Btn>
      </div>
    </div>
  )
}
