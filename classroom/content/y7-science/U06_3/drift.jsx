// content/y7-science/U06_3/drift.jsx
// 225 MILLION YEARS: the book's four maps (page 213) as one map that moves. The class shows
// with their hands what will happen before every press; the land then drifts to the next
// time, and what happened is named in green on the map.
//   0  225 million years ago: Pangea, one continent
//   1  to 150: it breaks in two, Laurasia and Gondwana
//   2  to 100: a new ocean opens between Africa and South America
//   3  to today: India hits Asia
//   4  back to the start with a star on Hội An, then all the way again
//
// THE MOVEMENT IS REAL: each piece of land is turned by the plate model of Müller et al.
// (2019), in world.js, and the land is cut from NASA's satellite map (landgl.js). Coastlines
// are today's, so the pieces do not touch exactly: their edges are under the sea. Where
// Vietnam stood is less sure than the big continents (plan.js says so).
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Star } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import { t, say } from './words.js'
import { HOI, hammer, spot, turn, turnAt } from './geo.js'
import { useGlide } from './glide.js'
import { LandMap } from './landmap.jsx'
import { MapPage, Pin, Tag } from './bits.jsx'

const BOX = [1600, 700]
const CX = 978, CY = 356, R = 616
const MAP = hammer(CX, CY, R * 2)
const STOP = [225, 150, 100, 0, 0]

export function DriftMap({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [k, setK] = useState(0)
  const [time, send] = useGlide(225)
  const later = useRef(0)
  useEffect(() => () => clearTimeout(later.current), [])
  const go = (n) => {
    clearTimeout(later.current)
    setK(n)
    if (n === 4) { send(225, 0); later.current = setTimeout(() => send(0, 11), 1400) } else send(STOP[n], n === 0 ? 0 : 4.2)
  }
  const still = Math.abs(time - STOP[k]) < 0.5
  const moving = !still && !(k === 4 && time === 225)
  const years = Math.round(time / 5) * 5
  const prompt = [
    t(lang, 'All the land is one continent. What will happen to it?', 'Toutes les terres forment un seul continent. Que va-t-il se passer ?', 'כל היבשה היא יבשת אחת. מה יקרה לה?'),
    t(lang, 'What will happen between South America and Africa?', 'Que va-t-il se passer entre l’Amérique du Sud et l’Afrique ?', 'מה יקרה בין דרום אמריקה לאפריקה?'),
    t(lang, 'India is an island. Where will it go?', 'L’Inde est une île. Où va-t-elle aller ?', 'הודו היא אי. לאן היא תזוז?'),
    t(lang, 'This is the Earth today. Where was Vietnam at the start?', 'C’est la Terre aujourd’hui. Où était le Vietnam au début ?', 'זה כדור הארץ היום. איפה הייתה וייטנאם בהתחלה?'),
    t(lang, 'The star is Hội An. Follow it with your finger.', 'L’étoile, c’est Hội An. Suis-la avec ton doigt.', 'הכוכב הוא הוי אן. עקבו אחריו עם האצבע.'),
  ][k]
  const next = [
    t(lang, 'Go on 75 million years', '75 millions d’années plus tard', '75 מיליון שנה קדימה'),
    t(lang, 'Go on 50 million years', '50 millions d’années plus tard', '50 מיליון שנה קדימה'),
    t(lang, 'Go on to today', 'Jusqu’à aujourd’hui', 'קדימה עד היום'),
    t(lang, 'Find Vietnam', 'Trouver le Vietnam', 'מוצאים את וייטנאם'),
  ][k]
  const on = (lon, lat) => MAP.dot(spot(lon, lat))
  const ride = (block, lon, lat) => MAP.dot(turn(turnAt(block, time), spot(lon, lat)))
  const [hx, hy] = MAP.dot(turn(turnAt('INC', time), HOI))
  const tag = (at, words, tone) => <Tag key={words} x={at[0]} y={at[1]} lang={lang} size={big ? 44 : 48} tone={tone}>{words}</Tag>
  // a tag beside what it names, with a line to it, so it never covers what happened
  const point = (at, dx, dy, words) => (
    <g key={words}>
      <path d={`M ${at[0] + dx} ${at[1] + dy} L ${at[0]} ${at[1]}`} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <circle cx={at[0]} cy={at[1]} r="13" fill="#3d7a1c" stroke="#ffffff" strokeWidth="5" />
      {tag([at[0] + dx, at[1] + dy], words)}
    </g>
  )

  return (
    <MapPage lang={lang} big={big}
      eyebrow={t(lang, 'Show it with your hands · page 213', 'Montre avec tes mains · page 213', 'הראו עם הידיים · עמוד 213')}
      title={t(lang, '225 Million Years', '225 millions d’années', '225 מיליון שנה')}
      prompt={prompt}
      again={<Again lang={lang} dark onClick={() => go(0)} disabled={k === 0} />}
      action={k < 4 && <Btn big tone="orange" icon={k === 3 ? Star : ChevronRight} disabled={moving} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>}
    >
      <LandMap box={BOX} at="xMaxYMid" cx={CX} cy={CY} r={R} time={time} label={t(lang, 'A map of the whole Earth. The land moves.', 'Une carte de toute la Terre. Les terres bougent.', 'מפה של כל כדור הארץ. היבשה זזה.')}>
        <ellipse cx={CX} cy={CY} rx={R} ry={R / 2} fill="none" stroke="#8fc4de" strokeOpacity="0.7" strokeWidth="4" />
        {still && k === 0 && tag(on(-8, 4), t(lang, 'Pangea', 'La Pangée', 'פנגאה'), 'plain')}
        {still && k === 1 && [tag(ride('EUR', 30, 60), t(lang, 'Laurasia', 'Laurasia', 'לאורסיה')), tag(ride('AFR', 27, -16), t(lang, 'Gondwana', 'Gondwana', 'גונדוונה'))]}
        {still && k === 2 && point(ride('AFR', 1, -17), -330, 70, t(lang, 'a new ocean', 'un nouvel océan', 'אוקיינוס חדש'))}
        {still && k === 3 && point(ride('IND', 82, 30), -30, 205, t(lang, 'India hit Asia', 'L’Inde a heurté l’Asie', 'הודו פגעה באסיה'))}
        {k === 4 && <Pin x={hx} y={hy} s={1.15} name={t(lang, 'Hội An', 'Hội An', 'הוי אן')} lang={lang} />}
      </LandMap>
      <div dir={rtl} className="pointer-events-none absolute left-[3.4%] top-[36%] w-[19%] text-start max-sm:top-auto max-sm:bottom-0 max-sm:w-auto" style={SHADOW}>
        <div className={`font-black leading-none tabular-nums text-[#ffab3d] ${years ? 'text-[clamp(2.6rem,min(8vw,15vh),10rem)]' : 'text-[clamp(1.4rem,min(3.1vw,5.5vh),3.9rem)]'} short:!text-4xl`}>{years || t(lang, 'Today', 'Aujourd’hui', 'היום')}</div>
        <div className={`mt-[0.3em] font-black leading-tight text-white text-[clamp(1rem,min(2.1vw,3.7vh),2.6rem)] short:!text-sm ${years ? '' : 'invisible'}`}>{t(lang, 'million years ago', 'millions d’années avant nous', 'מיליון שנה לפני זמננו')}</div>
      </div>
    </MapPage>
  )
}
