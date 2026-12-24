// content/y7-science/U06_3/clues.jsx
// THREE CLUES — the class are detectives, with Wegener's evidence (page 213). South
// America and Africa, their real coasts on a ball seen from above the Atlantic.
//   0  today: what do you notice about the two coasts?
//   1  pushed together: the shapes fit
//   2  the same very old rocks on both sides
//   3  the same fossil, Mesosaurus, on both sides
//   4  pulled apart again: how did the animal get to both places?
//
// The push is the real one (world.js, Müller et al. 2019), 140 million years of it. The
// rock areas are the ones geologists match: the West African rocks with São Luís, the
// Congo rocks with Bahia, and the Cape mountains with the hills south of Buenos Aires.
// Each patch is one shape across the join, shown on each continent only where there is
// land. Mesosaurus: southern Brazil and Uruguay; Namibia and South Africa.
import { useState } from 'react'
import { INK, KEY, FONT, SEA, BLOCK, RULE, GREEN, meso } from './art.js'
import { t, svgText, fit, lines } from './words.js'
import { RINGS, ortho, placed, relative, spot, turn, STILL } from './geo.js'
import { useGlide } from './glide.js'
import { Stage, Say, Pic } from './parts.jsx'

const FIT = 140
const MAP = ortho(392, 212, 290, -14, -9)
// Patches in Africa's own places (where the join was): a middle, a size and a tilt.
const ROCKS = [
  { lon: -3, lat: 6.5, w: 15, h: 7, tilt: -10, fill: '#8d5fb3' },
  { lon: 11.5, lat: -4, w: 9, h: 17, tilt: 12, fill: '#c8543a' },
  { lon: 14, lat: -34.5, w: 22, h: 4.4, tilt: 14, fill: '#2f7f8f' },
]
const oval = ({ lon, lat, w, h, tilt }) => Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * 2 * Math.PI, c = Math.cos((tilt * Math.PI) / 180), s = Math.sin((tilt * Math.PI) / 180)
  const x = (w / 2) * Math.cos(a), y = (h / 2) * Math.sin(a)
  return spot(lon + x * c - y * s, lat + x * s + y * c)
})
const OVALS = ROCKS.map(oval)
const BONES = { AFR: [18.5, -26.5], SAM: [-53, -27.5] }

export function ThreeClues({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [near, send] = useGlide(0) // 0 today, 1 pushed together
  const go = (n) => { setK(n); send(n >= 1 && n <= 3 ? 1 : 0, n === 0 ? 0 : 3.2) }
  const q = relative('SAM', 'AFR', near * FIT)
  const back = relative('SAM', 'AFR', FIT) // a patch's place on South America: undo the fit, then today's turn
  const undo = [back[0], -back[1], -back[2], -back[3]]
  const land = (b, turned) => RINGS[b].map((r) => MAP.ring(placed(r, turned))).join('')
  const sam = land('SAM', q), afr = land('AFR', STILL) + land('MAD', STILL)
  const rocks = k >= 2, bones = k >= 3
  const line = [
    t(lang, 'Look at the two coasts. What do you notice?', 'Regarde les deux côtes. Que remarques-tu ?', 'הסתכלו על שני החופים. מה אתם שמים לב?'),
    t(lang, 'They fit together! Are the rocks the same, too?', 'Elles s’emboîtent ! Les roches sont-elles aussi les mêmes ?', 'הם מתאימים זה לזה! האם גם הסלעים זהים?'),
    t(lang, 'The same very old rocks, on both sides. What about animals?', 'Les mêmes roches très anciennes, des deux côtés. Et les animaux ?', 'אותם סלעים עתיקים מאוד, בשני הצדדים. ומה עם בעלי חיים?'),
    t(lang, 'The same fossil on both sides: Mesosaurus, about 1 metre long.', 'Le même fossile des deux côtés : Mesosaurus, environ 1 mètre.', 'אותו מאובן בשני הצדדים: מזוזאורוס, בערך מטר אחד.'),
    t(lang, 'It could not swim across an ocean. So how did it get to both places?', 'Il ne pouvait pas traverser un océan. Comment était-il aux deux endroits ?', 'הוא לא יכול לשחות מעבר לאוקיינוס. אז איך הגיע לשני המקומות?'),
  ][k]
  const next = [t(lang, 'Push them together', 'Rapproche-les', 'קרבו אותם'), t(lang, 'Look at the rocks', 'Regarde les roches', 'הסתכלו על הסלעים'), t(lang, 'Look for fossils', 'Cherche des fossiles', 'חפשו מאובנים'), t(lang, 'Pull them apart', 'Écarte-les', 'הרחיקו אותם')][Math.min(k, 3)]
  const CARDS = [
    [t(lang, 'the shapes fit', 'les formes s’emboîtent', 'הצורות מתאימות'), 1],
    [t(lang, 'the rocks match', 'les roches sont les mêmes', 'הסלעים זהים'), 2],
    [t(lang, 'the fossils match', 'les fossiles sont les mêmes', 'המאובנים זהים'), 3],
  ]
  const bone = (b) => { const v = spot(...BONES[b]); return MAP.dot(b === 'SAM' ? turn(q, v) : v) }

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <defs>
        <clipPath id="m63-sea"><rect x="24" y="16" width="742" height="410" rx="16" /></clipPath>
        <clipPath id="m63-sam"><path d={sam} /></clipPath>
        <clipPath id="m63-afr"><path d={afr} /></clipPath>
      </defs>
      <g clipPath="url(#m63-sea)">
        <rect x="24" y="16" width="742" height="410" fill={SEA} />
        <path d={afr} fill={BLOCK.AFR} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d={sam} fill={BLOCK.SAM} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        {rocks && (
          <g>
            <g clipPath="url(#m63-afr)">{OVALS.map((o, i) => <path key={i} d={MAP.ring(o)} fill={ROCKS[i].fill} opacity="0.85" />)}</g>
            <g clipPath="url(#m63-sam)">{OVALS.map((o, i) => <path key={i} d={MAP.ring(o.map((v) => turn(q, turn(undo, v))))} fill={ROCKS[i].fill} opacity="0.85" />)}</g>
          </g>
        )}
        {bones && ['SAM', 'AFR'].map((b) => { const [x, y] = bone(b); return <Pic key={b} svg={meso(x + (b === 'SAM' ? -8 : 26), y, 0.4, b === 'AFR')} /> })}
      </g>
      <rect x="24" y="16" width="742" height="410" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      {near < 0.05 && k === 0 && [[-59, -10, t(lang, 'South America', 'Amérique du Sud', 'דרום אמריקה')], [20, 8, t(lang, 'Africa', 'Afrique', 'אפריקה')]].map(([lon, lat, w]) => {
        const [x, y] = MAP.dot(spot(lon, lat))
        return <text key={lon} x={x} y={y} fontFamily={FONT} fontSize="29" fontWeight="900" fill={INK} stroke="#ffffff" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'middle')}>{w}</text>
      })}
      {/* the clue book */}
      {CARDS.map(([word, when], i) => {
        const on = k >= when
        const y = 16 + i * 140
        const rows = lines(word, 20)
        return (
          <g key={i}>
            <rect x="796" y={y} width="680" height="126" rx="16" fill={on ? '#fff8ef' : '#f7fafc'} stroke={on ? KEY : RULE} strokeWidth={k === when ? 7 : 4} strokeDasharray={on ? undefined : '10 9'} />
            <circle cx="862" cy={y + 63} r="36" fill={on ? KEY : RULE} />
            <text x="862" y={y + 79} fontFamily={FONT} fontSize="46" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
            {on
              ? <text x="1130" y={y + 78} fontFamily={FONT} fontSize={fit(word, 440, 46)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{rows.length ? word : ''}</text>
              : <text x="1130" y={y + 80} fontFamily={FONT} fontSize="52" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
            {on && <path d={`M 1412 ${y + 62} l 14 14 l 26 -30`} fill="none" stroke={GREEN} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        )
      })}
      <Say lang={lang} text={line} color={k === 4 ? '#00697f' : INK} />
    </Stage>
  )
}
