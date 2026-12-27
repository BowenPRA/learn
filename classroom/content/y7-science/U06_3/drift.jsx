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
import { MapPage, Named, Pin, Tag } from './bits.jsx'
import { usePhone } from './phone.js'

const BOX = [1600, 700], NARROW = [1250, 700] // on a phone the year stands under the map, so the map can be bigger
const CY = 356, R = 616
const WIDE = hammer(978, CY, R * 2), CLOSE = hammer(625, CY, R * 2)
const STOP = [225, 150, 100, 0, 0]

export function DriftMap({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const phone = usePhone()
  const CX = phone ? 625 : 978, MAP = phone ? CLOSE : WIDE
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
  // the next question waits until the land has stopped
  const prompt = [
    t(lang, 'Almost all the land is one continent. What will happen to it?', 'Presque toutes les terres forment un seul continent. Que va-t-il se passer ?', 'כמעט כל היבשה היא יבשת אחת. מה יקרה לה?'),
    t(lang, 'What will happen between South America and Africa?', 'Que va-t-il se passer entre l’Amérique du Sud et l’Afrique ?', 'מה יקרה בין דרום אמריקה לאפריקה?'),
    t(lang, 'India is an island. Where will it go?', 'L’Inde est une île. Où va-t-elle aller ?', 'הודו היא אי. לאן היא תזוז?'),
    t(lang, 'This is the Earth today. Where was Vietnam at the start?', 'C’est la Terre aujourd’hui. Où était le Vietnam au début ?', 'זה כדור הארץ היום. איפה הייתה וייטנאם בהתחלה?'),
    t(lang, 'The star is Hội An. Follow it with your finger.', 'L’étoile, c’est Hội An. Suis-la avec ton doigt.', 'הכוכב הוא הוי אן. עקבו אחריו עם האצבע.'),
  ][still || k === 4 ? k : k - 1]
  const next = [
    t(lang, '75 million years later', '75 millions d’années plus tard', '75 מיליון שנה אחר כך'),
    t(lang, '50 million years later', '50 millions d’années plus tard', '50 מיליון שנה אחר כך'),
    t(lang, 'See it today', 'La voir aujourd’hui', 'לראות את זה היום'),
    t(lang, 'Find Vietnam', 'Trouver le Vietnam', 'מוצאים את וייטנאם'),
  ][k]
  const on = (lon, lat) => MAP.dot(spot(lon, lat))
  const ride = (block, lon, lat) => MAP.dot(turn(turnAt(block, time), spot(lon, lat)))
  const [hx, hy] = MAP.dot(turn(turnAt('INC', time), HOI))
  const tag = (at, words, tone) => <Tag key={words} x={at[0]} y={at[1]} lang={lang} size={big ? 44 : 48} tone={tone}>{words}</Tag>

  return (
    <MapPage lang={lang} big={big}
      eyebrow={t(lang, 'Show it with your hands · page 213', 'Montre avec tes mains · page 213', 'הראו עם הידיים · עמוד 213')}
      title={t(lang, '225 Million Years', '225 millions d’années', '225 מיליון שנה')}
      prompt={prompt}
      again={<Again lang={lang} dark onClick={() => go(0)} disabled={k === 0} />}
      action={k < 4 && <Btn big tone="orange" icon={k === 3 ? Star : ChevronRight} disabled={moving} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>}
    >
      <LandMap box={phone ? NARROW : BOX} at={phone ? 'xMidYMid' : 'xMaxYMid'} cx={CX} cy={CY} r={R} time={time} label={t(lang, 'A map of the whole Earth. The land moves.', 'Une carte de toute la Terre. Les terres bougent.', 'מפה של כל כדור הארץ. היבשה זזה.')}>
        <ellipse cx={CX} cy={CY} rx={R} ry={R / 2} fill="none" stroke="#8fc4de" strokeOpacity="0.7" strokeWidth="4" />
        {still && k === 0 && tag(on(-8, 4), t(lang, 'Pangea', 'La Pangée', 'פנגאה'), 'plain')}
        {still && k === 1 && [tag(ride('EUR', 30, 60), t(lang, 'Laurasia', 'Laurasia', 'לאורסיה')), tag(ride('AFR', 27, -16), t(lang, 'Gondwana', 'Gondwana', 'גונדוונה'))]}
        {still && k === 1 && <Named at={ride('SAM', -58, -8)} dx={-270} dy={-50} size={big ? 38 : 42} lang={lang}>{t(lang, 'South America', 'Amérique du Sud', 'דרום אמריקה')}</Named>}
        {still && k === 1 && <Named at={ride('AFR', 25, 14)} dx={250} dy={-20} size={big ? 38 : 42} lang={lang}>{t(lang, 'Africa', 'Afrique', 'אפריקה')}</Named>}
        {still && k === 2 && <Named at={ride('AFR', 1, -17)} dx={-330} dy={70} size={big ? 44 : 48} lang={lang} tone="answer">{t(lang, 'a new ocean', 'un nouvel océan', 'אוקיינוס חדש')}</Named>}
        {still && k === 2 && <Named at={ride('IND', 80, 25)} dx={190} dy={-70} size={big ? 44 : 48} lang={lang}>{t(lang, 'India', 'Inde', 'הודו')}</Named>}
        {still && k === 3 && <Named at={ride('IND', 82, 30)} dx={-30} dy={205} size={big ? 44 : 48} lang={lang} tone="answer">{t(lang, 'India hit Asia', 'L’Inde a heurté l’Asie', 'הודו פגעה באסיה')}</Named>}
        {k === 4 && <Pin x={hx} y={hy} s={1.15} name={t(lang, 'Hội An', 'Hội An', 'הוי אן')} lang={lang} />}
      </LandMap>
      <div dir={rtl} className="pointer-events-none absolute left-[3.4%] top-[36%] w-[19%] text-start max-sm:top-auto max-sm:bottom-0 max-sm:w-auto" style={SHADOW}>
        <div className={`font-black leading-none tabular-nums text-[#ffab3d] ${years ? 'text-[clamp(2.6rem,min(8vw,15vh),10rem)]' : 'text-[clamp(1.4rem,min(3.1vw,5.5vh),3.9rem)]'} short:!text-4xl`}>{years || t(lang, 'Today', 'Aujourd’hui', 'היום')}</div>
        <div className={`mt-[0.3em] font-black leading-tight text-white text-[clamp(1rem,min(2.1vw,3.7vh),2.6rem)] short:!text-sm ${years ? '' : 'invisible'}`}>{t(lang, 'million years ago', 'millions d’années avant nous', 'מיליון שנה לפני זמננו')}</div>
      </div>
    </MapPage>
  )
}
