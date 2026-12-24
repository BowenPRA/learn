// content/y7-science/U06_3/drift.jsx
// 225 MILLION YEARS — the book's four maps (page 213) as one map that moves. The class
// predicts before every press; the land then drifts to the next time.
//   0  225 million years ago: Pangea, one continent
//   1  to 150: it breaks in two, Laurasia and Gondwana
//   2  to 100: a new ocean opens; India (red) is an island
//   3  to today: India hits Asia
//   4  back to the start with a star on Hội An, then all the way again
//
// THE MOVEMENT IS REAL: each piece of land is turned by the plate model of Müller et al.
// (2019), in world.js; nothing is drawn by hand. Coastlines are today's, so the pieces do
// not touch exactly: their edges are under the sea. Where Vietnam stood is less sure than
// the big continents (plan.js says so).
import { useState } from 'react'
import { INK, KEY, FONT, SEA, BLOCK, RULE, MUTED, RED } from './art.js'
import { t, svgText, fit } from './words.js'
import { RINGS, HOI, hammer, placed, turn, turnAt } from './geo.js'
import { useGlide } from './glide.js'
import { Stage, Say } from './parts.jsx'

const W = 832, CX = 446, CY = 218
const MAP = hammer(CX, CY, W)
const STOP = [225, 150, 100, 0, 0]
const ORDER = ['ANT', 'NAM', 'GRN', 'EUR', 'ICE', 'IRN', 'SIB', 'NCH', 'SCH', 'INC', 'AUS', 'SAM', 'AFR', 'ARA', 'MAD', 'IND', 'CAR']
const YOUNG = { CAR: 70, ICE: 25 } // islands that were not there yet

/** The land at a time, one path a piece. */
export function Land({ map, time, only }) {
  return ORDER.filter((b) => (!only || only.includes(b)) && time <= (YOUNG[b] ?? 999)).map((b) => {
    const q = turnAt(b, time)
    return <path key={b} d={RINGS[b].map((r) => map.ring(placed(r, q))).join('')} fill={BLOCK[b]} stroke={BLOCK[b]} strokeWidth="3" strokeLinejoin="round" />
  })
}

const LABELS = {
  0: [[-14, 2, ['Pangea', 'La Pangée', 'פנגאה']]],
  1: [[-6, 47, ['Laurasia', 'Laurasia', 'לאורסיה']], [16, -34, ['Gondwana', 'Gondwana', 'גונדוונה']]],
}

export function DriftMap({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [time, send] = useGlide(225)
  const star = k === 4
  const go = (n) => {
    setK(n)
    if (n === 4) { send(225, 0); setTimeout(() => send(0, 9), 1300) } else send(STOP[n], n === 0 ? 0 : Math.abs(time - STOP[n]) > 60 ? 5 : 3.5)
  }
  const still = Math.abs(time - STOP[k]) < 0.5
  const years = Math.round(time / 5) * 5
  const names = still && LABELS[k]
  const line = [
    t(lang, 'All the land is one continent. What will happen to it?', 'Toutes les terres forment un seul continent. Que va-t-il se passer ?', 'כל היבשה היא יבשת אחת. מה יקרה לה?'),
    t(lang, 'It breaks in two. What will happen between America and Africa?', 'Il se casse en deux. Que va-t-il se passer entre l’Amérique et l’Afrique ?', 'היא נשברת לשתיים. מה יקרה בין אמריקה לאפריקה?'),
    t(lang, 'A new ocean opens. Watch India, in red. Where will it go?', 'Un nouvel océan s’ouvre. Regarde l’Inde, en rouge. Où va-t-elle ?', 'אוקיינוס חדש נפתח. הסתכלו על הודו, באדום. לאן היא תגיע?'),
    t(lang, 'India hits Asia. This is the Earth today. Where was Vietnam?', 'L’Inde heurte l’Asie. C’est la Terre aujourd’hui. Où était le Vietnam ?', 'הודו פוגעת באסיה. זה כדור הארץ היום. איפה הייתה וייטנאם?'),
    t(lang, 'The star is Hội An. Follow it with your finger.', 'L’étoile, c’est Hội An. Suis-la avec ton doigt.', 'הכוכב הוא הוי אן. עקבו אחריו עם האצבע.'),
  ][k]
  const next = [t(lang, 'Go on 75 million years', 'Avance de 75 millions d’années', '75 מיליון שנה קדימה'), t(lang, 'Go on 50 million years', 'Avance de 50 millions d’années', '50 מיליון שנה קדימה'), t(lang, 'Go on to today', 'Avance jusqu’à aujourd’hui', 'קדימה עד היום'), t(lang, 'Find Vietnam', 'Trouve le Vietnam', 'מצאו את וייטנאם')][Math.min(k, 3)]
  const [sx, sy] = MAP.dot(turn(turnAt('INC', time), HOI))
  const bar = (v) => 940 + ((225 - v) / 225) * 520

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <defs><clipPath id="m63-oval"><ellipse cx={CX} cy={CY} rx={W / 2} ry={W / 4} /></clipPath></defs>
      <ellipse cx={CX} cy={CY} rx={W / 2} ry={W / 4} fill={SEA} />
      <g clipPath="url(#m63-oval)"><Land map={MAP} time={time} /></g>
      <ellipse cx={CX} cy={CY} rx={W / 2} ry={W / 4} fill="none" stroke={INK} strokeWidth="5" />
      {names && names.map(([lon, lat, w]) => {
        const [x, y] = MAP.dot([Math.cos((lat * Math.PI) / 180) * Math.cos((lon * Math.PI) / 180), Math.cos((lat * Math.PI) / 180) * Math.sin((lon * Math.PI) / 180), Math.sin((lat * Math.PI) / 180)])
        return <text key={w[0]} x={x} y={y} fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} stroke="#ffffff" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'middle')}>{t(lang, ...w)}</text>
      })}
      {star && <path transform={`translate(${sx} ${sy})`} d="M 0 -24 L 6 -8 L 23 -7 L 10 4 L 14 20 L 0 11 L -14 20 L -10 4 L -23 -7 L -6 -8 Z" fill="#ffd400" stroke={RED} strokeWidth="4" strokeLinejoin="round" />}
      {/* the years */}
      <text x="1200" y="150" fontFamily={FONT} fontSize={years ? 132 : 84} fontWeight="900" fill={KEY} {...(years ? { textAnchor: 'middle' } : svgText(lang, 'middle'))}>{years || t(lang, 'today', 'aujourd’hui', 'היום')}</text>
      {years > 0 && <text x="1200" y="216" fontFamily={FONT} fontSize={fit(t(lang, 'million years ago', 'millions d’années avant', 'מיליון שנה לפני זמננו'), 520, 42)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'million years ago', 'millions d’années avant', 'מיליון שנה לפני זמננו')}</text>}
      <line x1={bar(225)} y1="286" x2={bar(0)} y2="286" stroke={RULE} strokeWidth="16" strokeLinecap="round" />
      <line x1={bar(225)} y1="286" x2={bar(time)} y2="286" stroke={KEY} strokeWidth="16" strokeLinecap="round" />
      {[225, 150, 100, 0].map((v) => (
        <g key={v}>
          <circle cx={bar(v)} cy="286" r="11" fill={time <= v + 0.5 ? KEY : '#ffffff'} stroke={INK} strokeWidth="3" />
          <text x={bar(v)} y="336" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} {...(v ? { textAnchor: 'middle' } : svgText(lang, 'middle'))}>{v || t(lang, 'today', 'auj.', 'היום')}</text>
        </g>
      ))}
      <Say lang={lang} text={line} />
    </Stage>
  )
}
