// content/y7-science/U06_5/table.jsx
// PUT IT TOGETHER — solar beside lunar. The class writes both answers on whiteboards, then
// one press shows one row.
import { useState } from 'react'
import { INK, KEY, FONT, RULE, MUTED } from './art.js'
import { t, pick3, svgText, fit } from './words.js'
import { Stage } from '../U06_3/parts.jsx'
import solarPic from './images/total-solar.jpg'
import lunarPic from './images/lunar-total.jpg'

const ROWS = [
  [['What is in the middle?', 'Qu’y a-t-il au milieu ?', 'מה באמצע?'], ['the Moon', 'la Lune', 'הירח'], ['the Earth', 'la Terre', 'כדור הארץ']],
  [['Day or night?', 'Le jour ou la nuit ?', 'יום או לילה?'], ['day', 'le jour', 'יום'], ['night', 'la nuit', 'לילה']],
  [['Where does the shadow fall?', 'Où tombe l’ombre ?', 'איפה נופל הצל?'], ['on the Earth', 'sur la Terre', 'על כדור הארץ'], ['on the Moon', 'sur la Lune', 'על הירח']],
  [['Is it safe to look at?', 'Peut-on regarder sans danger ?', 'בטוח להסתכל?'], ['only with eclipse glasses', 'avec des lunettes d’éclipse', 'רק עם משקפי ליקוי'], ['yes, always', 'oui, toujours', 'כן, תמיד']],
]
const COLS = [
  { x: 560, color: '#b0600a', fill: '#fff6e5', pic: solarPic, name: ['SOLAR', 'SOLAIRE', 'ליקוי חמה'] },
  { x: 1022, color: '#b8351f', fill: '#fdeeea', pic: lunarPic, name: ['LUNAR', 'LUNAIRE', 'ליקוי ירח'] },
]
const W = 450, Y0 = 148, RH = 90

export function SolarLunarTable({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const L = (three) => pick3(lang, three)
  const next = t(lang, 'Show this row', 'Voir cette ligne', 'הצגת השורה')
  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={setK}>
      {COLS.map((c, i) => (
        <g key={i}>
          <clipPath id={`t65-${i}`}><circle cx={c.x + 66} cy="78" r="56" /></clipPath>
          <rect x={c.x} y="16" width={W} height="124" rx="16" fill={c.color} />
          <image href={c.pic} x={c.x + 66 - (i ? 72 : 88)} y={78 - (i ? 72 : 88)} width={i ? 144 : 176} height={i ? 144 : 176} preserveAspectRatio="xMidYMid slice" clipPath={`url(#t65-${i})`} />
          <circle cx={c.x + 66} cy="78" r="56" fill="none" stroke="#ffffff" strokeWidth="4" />
          <text x={c.x + 286} y="95" fontFamily={FONT} fontSize={fit(L(c.name), 290, 50)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{L(c.name)}</text>
        </g>
      ))}
      {ROWS.map(([q, ...cells], r) => {
        const y = Y0 + r * RH, now = r === k, shown = r < k
        return (
          <g key={r}>
            <rect x="24" y={y} width="526" height={RH - 8} rx="12" fill={now ? '#e2f2f6' : '#f7fafc'} stroke={now ? KEY : RULE} strokeWidth={now ? 5 : 3} />
            <text x="48" y={y + 53} fontFamily={FONT} fontSize={fit(L(q), 480, 35)} fontWeight="900" fill={now || shown ? INK : MUTED} {...svgText(lang, 'start')}>{L(q)}</text>
            {COLS.map((c, i) => (
              <g key={i}>
                <rect x={c.x} y={y} width={W} height={RH - 8} rx="12" fill={shown ? c.fill : '#ffffff'} stroke={shown ? c.color : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '9 8'} />
                <text x={c.x + W / 2} y={y + 55} fontFamily={FONT} fontSize={shown ? fit(L(cells[i]), W - 26, 40) : 44} fontWeight="900" fill={shown ? c.color : RULE} {...svgText(lang, 'middle')}>{shown ? L(cells[i]) : '?'}</text>
              </g>
            ))}
          </g>
        )
      })}
    </Stage>
  )
}
