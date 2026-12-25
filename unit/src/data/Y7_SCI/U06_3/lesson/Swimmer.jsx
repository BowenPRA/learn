// SCREEN 6. The third clue: Mesosaurus. Its fossils are in Brazil and in southern Africa. The student
// picks an idea and sees it tried on the globe: the animal swims (6500 km of sea is too far), a ship
// carries it (nobody was there: a line of time), or the land was joined (the two fossils meet).
import { useMemo, useRef, useState } from 'react'
import fossil from '../../../../../../classroom/content/y7-science/U06_3/images/mesosaurus.jpg'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/earthMarks.js'
import { meso } from '../art.js'
import Earth from '../earth/Earth.jsx'
import { ortho, spot, turn, turnsAt } from '../earth/turns.js'
import { Tag, Words } from '../earth/bits.jsx'

const BALL = [-15, -14]
const LAND = ['SAM', 'AFR', 'MAD']
const BRAZIL = spot(-51, -25)
const AFRICA = spot(18.5, -26.5)
const IDEAS = [
  { id: 'swim', words: ['It swam across the ocean', 'Il a traversé l’océan', 'הוא שחה דרך האוקיינוס'] },
  { id: 'ship', words: ['People took it on a ship', 'Des gens l’ont pris en bateau', 'אנשים לקחו אותו באונייה'] },
  { id: 'land', words: ['The land was joined', 'Les terres étaient réunies', 'היבשה הייתה מחוברת'], right: true },
]
const WHY = {
  swim: ['It was 1 metre long and lived in lakes. 6500 km of sea is too far!', 'Il mesurait 1 mètre et vivait dans des lacs. 6500 km de mer, c’est trop !', 'הוא היה באורך מטר וחי באגמים. 6500 ק"מ של ים זה רחוק מדי!'],
  ship: ['It lived 280 million years ago. There were no people and no ships.', 'Il vivait il y a 280 millions d’années. Pas de gens, pas de bateaux.', 'הוא חי לפני 280 מיליון שנה. לא היו אנשים ולא אוניות.'],
}

export function Swimmer({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'ask') // ask → try → ask … → told
  const [idea, setIdea] = useState(done ? 'land' : null)
  const [tried, setTried] = useState([])
  const [near, send] = useGlide(done ? 1 : 0)
  const [swum, swim] = useGlide(0)
  const { later } = useLater()
  const misses = useRef(0)
  const pick = (c) => {
    setIdea(c.id); setPhase('try')
    if (c.right) { send(1, 3); later(3200, () => { setPhase('told'); onDone(worth(misses.current)) }); return }
    if (c.id === 'swim') { swim(0, 0); swim(0.3, 2.6) }
    later(c.id === 'swim' ? 3000 : 2600, () => { misses.current += 1; setTried((l) => [...l, c.id]); setPhase('ask') })
  }
  const told = phase === 'told'
  const last = tried[tried.length - 1]
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'Clue three: the fossils match, because the land was joined.', 'Troisième indice : les mêmes fossiles, car les terres étaient réunies.', 'רמז שלישי: המאובנים זהים, כי היבשה הייתה מחוברת.')
        : t(lang, 'This animal’s bones are in Brazil and in Africa. How?', 'Les os de cet animal sont au Brésil et en Afrique. Comment ?', 'העצמות של החיה הזאת נמצאות בברזיל וגם באפריקה. איך?')}
      say={told ? { kind: 'good', text: t(lang, 'Mesosaurus lived in lakes on one big land. Then the land broke in two.', 'Mesosaurus vivait dans des lacs, sur une seule grande terre. Puis elle s’est cassée.', 'מזוזאורוס חי באגמים על יבשה אחת גדולה. אחר כך היבשה נשברה לשניים.') }
        : phase === 'ask' && last ? { kind: 'miss', text: pick3(lang, WHY[last]) }
          : { kind: 'hint', text: phase === 'try' ? t(lang, 'Watch the globe.', 'Regarde le globe.', 'הסתכלו על הגלובוס.') : t(lang, 'Tap an idea. You will see it on the globe.', 'Touche une idée. Tu la verras sur le globe.', 'לחצו על רעיון. תראו אותו על הגלובוס.') }}
      under={(box) => <Globe box={box} near={near} swum={idea === 'swim' ? swum : 0} trying={phase === 'try' ? idea : last && phase === 'ask' ? last : null} told={told} lang={lang} />}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex h-full flex-col justify-end px-3 pb-3 sm:px-8 sm:pb-5 short:!pb-1.5">
            <div className={`mx-auto grid w-full max-w-6xl gap-2 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>
              {IDEAS.map((c) => <Tile key={c.id} state={told ? (c.right ? 'right' : 'faded') : phase === 'try' ? (idea === c.id ? 'picked' : 'faded') : tried.includes(c.id) ? 'wrong' : 'idle'} onClick={() => pick(c)}>{pick3(lang, c.words)}</Tile>)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Globe({ box, near, swum, trying, told, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    const r = upright ? W * 0.52 : H * 0.56
    const floor = H * (box.h < 330 ? 0.62 : 0.86) // the answers stand below this
    return { W, H, upright, floor, cx: upright ? W * 0.5 : W * 0.66, cy: upright ? H * 0.47 : Math.min(H * 0.5, floor * 0.62), r: Math.min(r, floor * 0.62) }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = ortho(g.cx, g.cy, g.r, ...BALL)
  const turns = turnsAt(near * 140, { from: 'AFR' })
  const a = map.dot(turn(turns.SAM, BRAZIL))
  const b = map.dot(AFRICA)
  const m = [a[0] + (b[0] - a[0]) * swum, a[1] + (b[1] - a[1]) * swum + Math.sin(swum * 60) * 5]
  const card = g.upright ? { x: g.W * 0.05, y: g.H * 0.135, w: g.W * 0.42 } : { x: g.W * 0.035, y: g.H * (g.floor < g.H * 0.7 ? 0.16 : 0.25), w: Math.min(g.W * 0.33, (g.floor - g.H * 0.16 - 70) / 0.47) }
  const tall = card.w * 0.47
  const bar = g.upright ? { x: g.W * 0.08, y: g.H * 0.6, w: g.W * 0.84 } : { x: g.W * 0.06, y: g.floor < g.H * 0.7 ? g.floor * 0.62 : g.H * 0.757, w: g.W * 0.28 }
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} ball={BALL} turns={turns} only={LAND} lit={0.8} sea="#1f75aa" deep="#0d3b63" out="#081624" label={t(lang, 'South America and Africa on the globe', 'L’Amérique du Sud et l’Afrique sur le globe', 'דרום אמריקה ואפריקה על הגלובוס')}>
      <Words x={map.dot(turn(turns.SAM, spot(-59, -7)))[0]} y={map.dot(turn(turns.SAM, spot(-59, -7)))[1]} size={27} lang={lang}>{t(lang, 'Brazil', 'Brésil', 'ברזיל')}</Words>
      <Words x={map.dot(spot(20, 9))[0]} y={map.dot(spot(20, 9))[1]} size={27} lang={lang}>{t(lang, 'Africa', 'Afrique', 'אפריקה')}</Words>
      {trying === 'swim' && (
        <g className="pointer-events-none">
          <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#fff" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
          <Words x={(a[0] + b[0]) / 2 + 10} y={(a[1] + b[1]) / 2 + 58} size={30} lang={lang}>{t(lang, '6500 km', '6500 km', '6500 ק"מ')}</Words>
        </g>
      )}
      {[a, b].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className="pointer-events-none">
          <circle r={told ? 30 : 34} fill="#f6e7c4" stroke="#07111c" strokeWidth="5" /><g dangerouslySetInnerHTML={{ __html: meso(-4, 0, 0.27, i === 0) }} />
        </g>
      ))}
      {trying === 'swim' && swum > 0 && <g className="pointer-events-none" dangerouslySetInnerHTML={{ __html: meso(m[0], m[1], 0.62, true) }} />}
      {told && <Tag x={(a[0] + b[0]) / 2} y={Math.min(g.floor - 26, Math.max(a[1], b[1]) + 74)} lang={lang} size={30} width={g.W * 0.45}>{t(lang, '3 The fossils match', '3 Les mêmes fossiles', '3 המאובנים זהים')}</Tag>}
      {trying === 'swim' && swum > 0.29 && <Words x={m[0]} y={m[1] - 36} size={30} fill="#ffd9d2" lang={lang}>{t(lang, 'too far!', 'trop loin !', 'רחוק מדי!')}</Words>}
      <g className="pointer-events-none" transform={g.upright ? 'rotate(0)' : `rotate(-2 ${card.x} ${card.y})`}>
        <rect x={card.x - 9} y={card.y - 9} width={card.w + 18} height={tall + 50} rx="8" fill="#fff" />
        <image href={fossil} x={card.x} y={card.y} width={card.w} height={tall} preserveAspectRatio="xMidYMid slice" />
        <text x={card.x + card.w / 2} y={card.y + tall + 30} textAnchor="middle" fontSize={g.upright ? 19 : 25} fontWeight="800" fill="#1f2937" direction={lang === 'he' ? 'rtl' : undefined}>{g.upright ? t(lang, 'Mesosaurus, 1 metre', 'Mesosaurus, 1 mètre', 'מזוזאורוס, מטר אחד') : t(lang, 'Mesosaurus: a real fossil, 1 metre long', 'Mesosaurus : un vrai fossile, 1 mètre', 'מזוזאורוס: מאובן אמיתי, מטר אחד')}</text>
      </g>
      {trying === 'ship' && (
        <g className="pointer-events-none animate-in fade-in duration-500">
          <rect x={bar.x - 26} y={bar.y - 62} width={bar.w + 52} height="134" rx="18" fill="#07111c" opacity="0.88" />
          <path d={`M${bar.x} ${bar.y}H${bar.x + bar.w}`} stroke="#5cc3ff" strokeWidth="8" strokeLinecap="round" />
          <circle cx={bar.x} cy={bar.y} r="12" fill="#ffd400" /><circle cx={bar.x + bar.w} cy={bar.y} r="12" fill="#ff7a6b" />
          <Words x={bar.x - 6} y={bar.y - 26} size={24} anchor="start" lang={lang === 'he' ? 'en' : lang}>{t(lang, 'Mesosaurus', 'Mesosaurus', 'מזוזאורוס')}</Words>
          <Words x={bar.x + bar.w + 6} y={bar.y - 26} size={24} anchor="end" lang={lang === 'he' ? 'en' : lang}>{t(lang, 'people', 'les gens', 'אנשים')}</Words>
          <Words x={bar.x + bar.w / 2} y={bar.y + 46} size={24} lang={lang}>{t(lang, '280 million years', '280 millions d’années', '280 מיליון שנה')}</Words>
        </g>
      )}
    </Earth>
  )
}
