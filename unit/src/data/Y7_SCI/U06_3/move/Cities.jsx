// "MOVE THE WORLD", 4. Closer or further? Eight cities on the map of the plates. The student taps
// two of them and sees how the way between them changes every year, from the real plate model:
// first two that move apart, then two that move closer, then two that stay as they are, because
// they ride on the same plate. The arrows show each plate as it looks from Vietnam's.
import { useMemo, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor } from '../../../../components/scenes/kit.js'
import { CITIES, apart, pairKind, worth } from '../../../../utils/earthMarks.js'
import FlatMap, { RedEdges } from '../earth/FlatMap.jsx'
import { flat } from '../earth/flat.js'
import { lonLat, spot, times, turn, turnOf, undo } from '../earth/turns.js'
import { Arrow, Tag, Words } from '../earth/bits.jsx'

const NAME = {
  hoian: ['Hội An', 'Hội An', 'הוי אן'], beijing: ['Beijing', 'Pékin', 'בייג׳ינג'], paris: ['Paris', 'Paris', 'פריז'], delhi: ['Delhi', 'Delhi', 'דלהי'],
  sydney: ['Sydney', 'Sydney', 'סידני'], cairo: ['Cairo', 'Le Caire', 'קהיר'], newyork: ['New York', 'New York', 'ניו יורק'], rio: ['Rio', 'Rio', 'ריו'],
}
const WANT = ['apart', 'closer', 'same']
const ASK = {
  apart: ['Find two cities that move further apart.', 'Trouve deux villes qui s’éloignent.', 'מצאו שתי ערים שמתרחקות.'],
  closer: ['Now find two cities that move closer.', 'Trouve maintenant deux villes qui se rapprochent.', 'עכשיו מצאו שתי ערים שמתקרבות.'],
  same: ['Last one: two cities on the same plate.', 'Pour finir : deux villes sur la même plaque.', 'ואחרון: שתי ערים על אותו לוח.'],
}
const HINT = {
  apart: ['Look at the white arrows. Tap two cities.', 'Regarde les flèches blanches. Touche deux villes.', 'הסתכלו על החיצים הלבנים. לחצו על שתי ערים.'],
  closer: ['Which arrow points to another city?', 'Quelle flèche va vers une autre ville ?', 'איזה חץ מצביע אל עיר אחרת?'],
  same: ['The red lines are the edges. No red line may be between them.', 'Les lignes rouges sont les bords. Il ne faut pas de ligne rouge entre elles.', 'הקווים האדומים הם הגבולות. אסור שיהיה קו אדום ביניהן.'],
}

/** How a city's plate moves as seen from Vietnam's: [east, north] in cm a year. */
const drift = (c) => {
  if (c.plate === 'EU') return null
  const [lon, lat] = lonLat(turn(times(undo(turnOf('EUR', 10)), turnOf(c.on, 10)), spot(c.lon, c.lat)))
  return [(c.lon - lon) * Math.cos((c.lat * Math.PI) / 180) * 1.112, (c.lat - lat) * 1.112]
}
const DRIFT = Object.fromEntries(CITIES.map((c) => [c.id, drift(c)]))

export function Cities({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 3 : 0)
  const [two, setTwo] = useState(done ? ['hoian', 'paris'] : []) // the cities tapped
  const [phase, setPhase] = useState(done ? 'told' : 'pick') // pick → right → … → told
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const want = WANT[Math.min(n, 2)]
  const city = (id) => CITIES.find((c) => c.id === id)
  const tap = (id) => {
    if (phase !== 'pick') return
    if (two.length === 1 && two[0] === id) { setTwo([]); return }
    if (two.length !== 1) { setTwo([id]); setMiss(null); return }
    const pair = [two[0], id]
    setTwo(pair)
    const kind = pairKind(...pair.map(city))
    const plate = city(pair[0]).plate === city(pair[1]).plate
    if (want === 'same' ? !plate : kind !== want) { misses.current += 1; setMiss(kind); return }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null)
    if (n === 2) { setPhase('told'); setN(3); onDone(got.current) } else setPhase('right')
  }
  const told = phase === 'told'
  const v = two.length === 2 ? apart(...two.map(city)) : null
  const cm = Math.abs(v ?? 0)
  const how = v == null ? '' : v > 0 ? t(lang, `${cm} cm further apart every year`, `${cm} cm de plus chaque année`, `${cm} ס"מ רחוק יותר בכל שנה`) : v < 0 ? t(lang, `${cm} cm closer every year`, `${cm} cm de moins chaque année`, `${cm} ס"מ קרוב יותר בכל שנה`) : t(lang, 'no change', 'pas de changement', 'אין שינוי')
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'On the same plate you move together.', 'Sur la même plaque, on bouge ensemble.', 'על אותו לוח נעים ביחד.') : pick3(lang, ASK[want])}
      say={told ? { kind: 'good', text: t(lang, 'Scientists measure this with GPS, the same as in a phone.', 'Les scientifiques mesurent ça avec le GPS, comme dans un téléphone.', 'מדענים מודדים את זה עם GPS, כמו בטלפון.') }
        : phase === 'right' ? { kind: 'good', text: want === 'apart' ? t(lang, 'Yes! Their plates go away from each other.', 'Oui ! Leurs plaques s’éloignent l’une de l’autre.', 'כן! הלוחות שלהן מתרחקים זה מזה.') : t(lang, 'Yes! One plate moves towards the other.', 'Oui ! Une plaque avance vers l’autre.', 'כן! לוח אחד נע לעבר השני.') }
          : miss ? { kind: 'miss', text: miss === 'apart' ? t(lang, 'These two move further apart. Tap two others.', 'Ces deux-là s’éloignent. Touches-en deux autres.', 'שתי אלה מתרחקות. לחצו על שתיים אחרות.')
            : miss === 'closer' ? t(lang, 'These two move closer. Tap two others.', 'Ces deux-là se rapprochent. Touches-en deux autres.', 'שתי אלה מתקרבות. לחצו על שתיים אחרות.')
              : want === 'same' ? t(lang, 'There is a red line between them: two plates. Tap two others.', 'Il y a une ligne rouge entre elles : deux plaques. Touches-en deux autres.', 'יש ביניהן קו אדום: שני לוחות. לחצו על שתיים אחרות.') : t(lang, 'The distance between these two stays the same. Tap two others.', 'La distance entre ces deux-là ne change pas. Touches-en deux autres.', 'המרחק בין שתי אלה לא משתנה. לחצו על שתיים אחרות.') }
            : { kind: 'hint', text: two.length === 1 ? t(lang, 'Now tap the second city.', 'Touche maintenant la deuxième ville.', 'עכשיו לחצו על העיר השנייה.') : pick3(lang, HINT[want]) }}
      actions={phase === 'right' ? <Go icon={ArrowRight} onClick={() => { setN(n + 1); setTwo([]); setPhase('pick') }}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go> : null}>
      {(box) => <World box={box} two={two} v={v} how={how} good={phase === 'right' || told} onTap={phase === 'pick' ? tap : null} lang={lang} />}
    </Frame>
  )
}

function World({ box, two, v, how, good, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 620, wide: 720 })
    // on a phone held upright the map is cut to where the cities are, and drawn as large as it goes
    return { W, H, upright, m: flat(W - 16, H - 16, upright ? { lon0: -97, wide: 270, north: 70, south: -52 } : { lon0: -110, north: 72, south: -56 }) }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { m } = g
  const at = (id) => { const c = CITIES.find((q) => q.id === id); return m.at(c.lon, c.lat) }
  const line = two.length === 2 ? two.map(at) : null
  // the words stand clear of the line and of the two names
  const mid = line && [(line[0][0] + line[1][0]) / 2, (line[0][1] + line[1][1]) / 2]
  const steep = line && Math.abs(line[0][1] - line[1][1]) > Math.abs(line[0][0] - line[1][0]) * 0.7
  const words = mid && (steep ? [mid[0] + (g.upright ? 150 : 235), mid[1]] : [mid[0], mid[1] + (mid[1] - m.y0 < 150 ? 62 : -58)])
  const size = g.upright ? 23 : 28
  return (
    <svg viewBox={`-8 -8 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A map of the plates with eight cities', 'Une carte des plaques avec huit villes', 'מפה של הלוחות עם שמונה ערים')}>
      <FlatMap m={m} id="u063-cities" dim={0.16}><RedEdges m={m} /></FlatMap>
      {CITIES.map((c) => {
        const d = DRIFT[c.id]
        const [x, y] = m.at(c.lon, c.lat)
        const s = g.upright ? 9 : 13
        return d && <Arrow key={c.id} x={x} y={y} dx={d[0] * s + Math.sign(d[0]) * (Math.abs(d[0]) > 1 ? 18 : 0)} dy={-d[1] * s - (d[1] > 0.6 ? 18 : 0)} w={g.upright ? 6 : 8} head={g.upright ? 17 : 22} />
      })}
      {line && <path d={`M${line[0]}L${line[1]}`} stroke={good ? '#8ddb5e' : '#ffd400'} strokeWidth="7" strokeDasharray={v ? '18 12' : undefined} strokeLinecap="round" />}
      {CITIES.map((c) => {
        const [x, y] = m.at(c.lon, c.lat)
        const on = two.includes(c.id)
        const below = ['sydney', 'rio', 'cairo', 'delhi', 'hoian'].includes(c.id)
        return (
          <g key={c.id} data-city={c.id} role={onTap ? 'button' : undefined} tabIndex={onTap ? 0 : undefined} aria-pressed={on} aria-label={pick3(lang, NAME[c.id])} className={onTap ? 'cursor-pointer outline-none' : ''} onClick={() => onTap?.(c.id)} onKeyDown={(e) => { if (onTap && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onTap(c.id) } }}>
            <rect x={x - 52} y={y - (below ? 34 : 60)} width="104" height="94" fill="transparent" />
            <circle cx={x} cy={y} r={g.upright ? 14 : 17} fill={on ? '#099adf' : '#c25e12'} stroke="#fff" strokeWidth="5" />
            <Words x={x} y={y + (below ? size * 1.62 : -size * 0.95)} size={size} fill={on ? '#a5e3ff' : '#fff'} lang={lang}>{pick3(lang, NAME[c.id])}</Words>
          </g>
        )
      })}
      {line && <Tag key={two.join()} x={Math.max(m.x0 + 200, Math.min(m.x0 + m.w - 200, words[0]))} y={words[1]} lang={lang} size={g.upright ? 25 : 30} width={400} tone={good ? 'answer' : 'dark'}>{how}</Tag>}
    </svg>
  )
}
