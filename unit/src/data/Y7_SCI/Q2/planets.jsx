// Question 8 — Read the Table. Mr Bowen's table, with a bar beside each row for its gravity.
// The table already goes down in order of mass, so the bars show the relationship at a
// glance: they mostly get longer as the mass gets bigger, Jupiter's is the longest, and
// Uranus and Saturn break the pattern. The last press builds the two-mark conclusion: a
// relationship, then numbers from the table.
import { useState } from 'react'
import { Stage, StepBar, Say, FONT, INK, KEY, RED, GREEN } from './ui.jsx'
import { t, t3, svgText } from './words.js'
import { PLANETS, num } from './pictures.js'

const ROW = 52
const TOP = 92
const BAR0 = 548
const PER_G = 150 // px for gravity 1.0

const SAYS = [
  ['Read the table first. Down the table, the mass gets bigger.', 'Lis d’abord le tableau. Vers le bas, la masse augmente.', 'קודם קוראים את הטבלה. ככל שיורדים בטבלה, המסה גדלה.'],
  ['Now the gravity, as bars. The longest: Jupiter, 2.4. That is (b)(i).', 'Maintenant la gravité, en barres. La plus longue : Jupiter, 2,4. C’est le (b)(i).', 'עכשיו כוח המשיכה, כעמודות. הארוכה ביותר: צדק, 2.4. זה (ב)(i).'],
  ['As the mass gets bigger, the bars mostly get longer. Uranus and Saturn do not.', 'Quand la masse augmente, les barres s’allongent presque toujours. Pas Uranus ni Saturne.', 'ככל שהמסה גדלה, העמודות בדרך כלל מתארכות. לא אצל אורנוס ושבתאי.'],
  ['The conclusion: a relationship (1 mark), then numbers from the table (1 mark).', 'La conclusion : une relation (1 point), puis des nombres du tableau (1 point).', 'המסקנה: קשר (נקודה אחת), ואחר כך מספרים מהטבלה (נקודה אחת).'],
]
const ODD = new Set(['uranus', 'saturn'])

export function ReadTheTable({ lang = 'en' }) {
  const [k, setK] = useState(0)
  const bars = k >= 1
  const pattern = k >= 2
  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0">
        <Stage label="planets: mass and gravity">
          <rect x={20} y={TOP - 66} width={500} height={66} fill="#e8eef3" />
          <text x={110} y={TOP - 24} fontFamily={FONT} fontSize="23" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'planet', 'planète', 'כוכב לכת')}</text>
          <text x={300} y={TOP - 38} fontFamily={FONT} fontSize="23" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'mass', 'masse', 'מסה')}</text>
          <text x={430} y={TOP - 38} fontFamily={FONT} fontSize="23" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'gravity', 'gravité', 'כוח משיכה')}</text>
          <text x={365} y={TOP - 12} fontFamily={FONT} fontSize="17" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t(lang, '(Earth = 1)', '(Terre = 1)', '(כדור הארץ = 1)')}</text>
          {PLANETS.map((p, i) => {
            const y = TOP + i * ROW
            const top = p.id === 'jupiter' && bars
            const odd = pattern && ODD.has(p.id)
            return (
              <g key={p.id}>
                <rect x={20} y={y} width={500} height={ROW} fill={top ? '#fff1e3' : i % 2 ? '#ffffff' : '#f6f8fa'} />
                <text x={110} y={y + 34} fontFamily={FONT} fontSize="23" fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{t3(lang, [p.en, p.fr, p.he])}</text>
                <text x={300} y={y + 34} fontFamily={FONT} fontSize="23" fontWeight="800" fill={INK} textAnchor="middle">{num(p.mass)}</text>
                <text x={430} y={y + 34} fontFamily={FONT} fontSize="23" fontWeight="900" fill={top ? KEY : INK} textAnchor="middle">{num(p.g, true)}</text>
                <rect x={BAR0} y={y + 10} height={ROW - 20} rx="6" width={bars ? p.g * PER_G : 0} fill={top ? KEY : odd ? '#f3c5bf' : '#7fb2d6'} stroke={odd ? RED : 'none'} strokeWidth="3" style={{ transition: `width 500ms ease ${i * 90}ms` }} />
                {odd && <text x={BAR0 + p.g * PER_G + 12} y={y + 34} fontFamily={FONT} fontSize="21" fontWeight="900" fill={RED} {...svgText(lang, 'start')}>{t(lang, 'less than above', 'moins qu’au-dessus', 'פחות מלמעלה')}</text>}
                {top && <text x={BAR0 + p.g * PER_G - 10} y={y + 33} fontFamily={FONT} fontSize="20" fontWeight="900" fill="#ffffff" textAnchor="end">2.4</text>}
              </g>
            )
          })}
          <rect x={20} y={TOP - 66} width={500} height={66 + 8 * ROW} fill="none" stroke={INK} strokeWidth="3" />
          <line x1={200} y1={TOP - 66} x2={200} y2={TOP + 8 * ROW} stroke={INK} strokeWidth="2" />
          <line x1={365} y1={TOP - 66} x2={365} y2={TOP + 8 * ROW} stroke={INK} strokeWidth="2" />
          <line x1={20} y1={TOP} x2={520} y2={TOP} stroke={INK} strokeWidth="2.5" />
          {/* down the table: the mass gets bigger */}
          <path d={`M 8 ${TOP + 20} L 8 ${TOP + 8 * ROW - 20}`} stroke={GREEN} strokeWidth="5" />
          <path d={`M 0 ${TOP + 8 * ROW - 32} L 8 ${TOP + 8 * ROW - 16} L 16 ${TOP + 8 * ROW - 32}`} fill="none" stroke={GREEN} strokeWidth="5" />
          {bars && (
            <g>
              <line x1={BAR0} y1={TOP - 8} x2={BAR0} y2={TOP + 8 * ROW + 4} stroke={INK} strokeWidth="2.5" />
              {[0, 1, 2].map((g) => (
                <g key={g}>
                  <line x1={BAR0 + g * PER_G} y1={TOP + 8 * ROW + 4} x2={BAR0 + g * PER_G} y2={TOP + 8 * ROW + 14} stroke={INK} strokeWidth="2.5" />
                  <text x={BAR0 + g * PER_G} y={TOP + 8 * ROW + 38} fontFamily={FONT} fontSize="20" fontWeight="800" fill={INK} textAnchor="middle">{g}</text>
                </g>
              ))}
              <line x1={BAR0} y1={TOP + 8 * ROW + 4} x2={BAR0 + 2.6 * PER_G} y2={TOP + 8 * ROW + 4} stroke={INK} strokeWidth="2.5" />
              <text x={BAR0 + 1.3 * PER_G} y={TOP - 22} fontFamily={FONT} fontSize="21" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'gravity (Earth = 1)', 'gravité (Terre = 1)', 'כוח משיכה (כדור הארץ = 1)')}</text>
            </g>
          )}
        </Stage>
      </div>
      <Say lang={lang} tone={k ? 'key' : 'ink'}>{t3(lang, SAYS[k])}</Say>
      {k === 3 && (
        <div dir={lang === 'he' ? 'rtl' : undefined} className="flex flex-wrap justify-center gap-2 text-sm sm:text-base font-bold">
          <span className="rounded-xl border-2 border-[#3e8a1e] bg-[#e9f6e2] px-3 py-1.5 text-[#2f6a16]">✓ {t(lang, 'The bigger the mass, the bigger the gravity, for most planets.', 'Plus la masse est grande, plus la gravité est grande, pour la plupart des planètes.', 'ככל שהמסה גדולה יותר, כוח המשיכה גדול יותר, ברוב כוכבי הלכת.')}</span>
          <span className="rounded-xl border-2 border-[#3e8a1e] bg-[#e9f6e2] px-3 py-1.5 text-[#2f6a16]">✓ {t(lang, 'Jupiter has the most mass (318) and the most gravity (2.4).', 'Jupiter a la plus grande masse (318) et la plus grande gravité (2,4).', 'לצדק יש הכי הרבה מסה (318) והכי הרבה כוח משיכה (2.4).')}</span>
        </div>
      )}
      <StepBar lang={lang} k={k} n={SAYS.length} onBack={() => setK((v) => Math.max(0, v - 1))} onNext={() => setK((v) => Math.min(SAYS.length - 1, v + 1))} onReset={() => setK(0)} />
    </div>
  )
}
