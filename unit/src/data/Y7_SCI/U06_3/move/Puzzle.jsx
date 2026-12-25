// "MOVE THE WORLD", 2. Put the land back. A map of today with Africa in the middle, and a leaf on
// five lands: the same fossil, Glossopteris. One gap at a time glows beside Africa, in the shape of
// the land that belongs there; the student taps that land where it is today, and it goes home along
// its real path (Müller and others, 2019), to 200 million years ago. At the end the leaves stand
// together. Madagascar goes with India.
import { useMemo, useRef, useState } from 'react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { GAPS, JOINED, LEAVES, worth } from '../../../../utils/earthMarks.js'
import { leaf } from '../art.js'
import Earth from '../earth/Earth.jsx'
import { RINGS, hammer, landAt, placed, spot, turn, turnsAt, underOval } from '../earth/turns.js'
import { Tag, Words } from '../earth/bits.jsx'

const EAST = -38 // Africa and the Indian Ocean in the middle
const VIEW = { from: 'AFR', east: EAST }
const NOW = turnsAt(0, VIEW)
const HOME = turnsAt(JOINED, VIEW)
const FADE = [0.09, 0.16, 0.22, 0.72] // the lands that are not in the game
const OTHERS = Object.fromEntries(['NAM', 'CAR', 'ICE', 'GRN', 'IRN', 'INC', 'SCH', 'NCH', 'SIB', 'EUR', 'ARA'].map((b) => [b, FADE]))
const TAPS = ['SAM', 'IND', 'ANT', 'AUS', 'AFR']
const LAND = {
  SAM: ['South America', 'l’Amérique du Sud', 'דרום אמריקה'],
  IND: ['India', 'l’Inde', 'הודו'],
  ANT: ['Antarctica', 'l’Antarctique', 'אנטארקטיקה'],
  AUS: ['Australia', 'l’Australie', 'אוסטרליה'],
  AFR: ['Africa', 'l’Afrique', 'אפריקה'],
}
const LABEL = { SAM: [-60, -12], IND: [79, 20], ANT: [62, -48], AUS: [134, -25], AFR: [21, 4] }

export function Puzzle({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 4 : 0) // lands put back
  const [moving, setMoving] = useState(null)
  const [miss, setMiss] = useState(null)
  const [u, send] = useGlide(0) // 0 today … 1 home, for the one that moves
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const told = n === 4 && !moving
  const want = GAPS[n]
  const tap = (b) => {
    if (moving || told || !b || GAPS.slice(0, n).includes(b)) return
    if (b === 'AFR') { setMiss('AFR'); return } // not counted
    if (b !== want) { misses.current += 1; setMiss(b); return }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null); setMoving(b); send(0, 0)
    later(60, () => send(1, 2.6))
    later(2850, () => { setMoving(null); setN(n + 1); if (n === 3) onDone(got.current) })
  }
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'The leaves are together again: five lands were one.', 'Les feuilles sont de nouveau ensemble : cinq terres n’en faisaient qu’une.', 'העלים שוב ביחד: חמש יבשות היו אחת.')
        : moving ? t(lang, `Yes, ${LAND[moving][0]}. Back it goes!`, `Oui, ${LAND[moving][1]}. Elle rentre chez elle !`, `כן, ${LAND[moving][2]}. היא חוזרת הביתה!`)
          : t(lang, 'Put the land back. Which land fits the yellow gap? Tap it.', 'Remets les terres en place. Laquelle va dans l’espace jaune ? Touche-la.', 'החזירו את היבשה למקום. איזו יבשה מתאימה לרווח הצהוב? לחצו עליה.')}
      say={told ? { kind: 'good', text: t(lang, 'The leaf is Glossopteris. Its fossils are 260 million years old.', 'C’est la feuille de Glossopteris. Ses fossiles ont 260 millions d’années.', 'זה עלה של גלוסופטריס. המאובנים שלו בני 260 מיליון שנה.') }
        : miss ? { kind: 'miss', text: miss === 'AFR' ? t(lang, 'Africa stays here. Tap a land that must come back.', 'L’Afrique reste ici. Touche une terre qui doit revenir.', 'אפריקה נשארת כאן. לחצו על יבשה שצריכה לחזור.')
          : t(lang, `${LAND[miss][0]} has another shape. Look at the edges of the gap.`, `La forme de ${LAND[miss][1]} est différente. Regarde les bords de l’espace.`, `ל${LAND[miss][2]} יש צורה אחרת. הסתכלו על הקצוות של הרווח.`) }
          : { kind: 'hint', text: moving ? t(lang, '200 million years back in time…', '200 millions d’années en arrière…', '200 מיליון שנה אחורה בזמן…') : n ? t(lang, `${4 - n} more. Look at the shape of the yellow gap.`, `Encore ${4 - n}. Regarde la forme de l’espace jaune.`, `עוד ${4 - n}. הסתכלו על הצורה של הרווח הצהוב.`) : t(lang, 'The same fossil leaf is on all five lands. Africa stays where it is.', 'La même feuille fossile est sur les cinq terres. L’Afrique ne bouge pas.', 'אותו עלה מאובן נמצא בחמש היבשות. אפריקה נשארת במקומה.') }}
      under={(box) => <Map box={box} n={n} moving={moving} u={u} miss={miss} told={told} onTap={moving || told ? null : tap} lang={lang} />} />
  )
}

function Map({ box, n, moving, u, miss, told, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    const r = upright ? W * 0.62 : Math.min(W * 0.49, (H - 104) * 1.04)
    return { W, H, upright, r, cx: upright ? W * 0.5 : W / 2, cy: upright ? H * 0.52 : 96 + (H - 96) / 2 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = hammer(g.cx, g.cy, g.r * 2)
  const way = useMemo(() => turnsAt(u * JOINED, VIEW), [u])
  const at = (b) => { const lead = b === 'MAD' ? 'IND' : b; return moving === lead ? way[b] : GAPS.slice(0, n).includes(lead) ? HOME[b] : NOW[b] }
  const turns = Object.fromEntries(Object.keys(NOW).map((b) => [b, at(b)]))
  const want = GAPS[n]
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    onTap(landAt(underOval(q.a * e.clientX + q.e, q.d * e.clientY + q.f, g), turns, TAPS, 5))
  }
  const gap = want && RINGS[want].filter((r) => r.length > 14).map((ring) => map.ring(placed(ring, HOME[want]))).join('')
  const dot = (b, lon, lat) => map.dot(turn(turns[b], spot(lon, lat)))
  const [ax, ay] = dot('AFR', ...LABEL.AFR)
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} turns={turns} tint={OTHERS} out="#081624"
      label={t(lang, 'A map of the Earth with Africa in the middle', 'Une carte de la Terre, l’Afrique au milieu', 'מפה של כדור הארץ, ואפריקה באמצע')} svgProps={{ onClick: press, className: `absolute inset-0 h-full w-full overflow-visible ${onTap ? 'cursor-pointer' : ''}` }}>
      {gap && <g className="pointer-events-none" key={want}><path d={gap} fill="#ffe98f" fillOpacity={moving ? 0.25 : 0.82} stroke="#07111c" strokeWidth="9" strokeLinejoin="round" /><path d={gap} fill="none" stroke="#ffd400" strokeWidth="5" strokeDasharray="13 9" strokeLinejoin="round" className={moving ? '' : 'animate-pulse'} /></g>}
      {LEAVES.map(([b, lon, lat]) => { const [x, y] = dot(b, lon, lat); return <g key={`${b}${lon}`} className="pointer-events-none" dangerouslySetInnerHTML={{ __html: leaf(x, y, g.upright ? 0.4 : 0.46) }} /> })}
      {GAPS.map((b, i) => {
        if (i >= n && moving !== b) { const [x, y] = dot(b, ...LABEL[b]); return <Words key={b} x={x} y={y + 40} size={g.upright ? 23 : 25} fill={miss === b ? '#ffb8ab' : '#fff'} lang={lang}>{NAMES(lang, b)}</Words> }
        return null
      })}
      <Words x={ax} y={ay} size={g.upright ? 24 : 27} lang={lang}>{NAMES(lang, 'AFR')}</Words>
      {told && <Tag x={g.upright ? g.W / 2 : g.W * 0.16} y={g.upright ? g.cy + g.r * 0.5 + 70 : g.H * 0.86} lang={lang} size={32} width={g.upright ? 560 : g.W * 0.29}>{t(lang, '200 million years ago', 'il y a 200 millions d’années', 'לפני 200 מיליון שנה')}</Tag>}
    </Earth>
  )
}
const SHORT = { SAM: ['South America', 'Amérique du Sud', 'דרום אמריקה'], IND: ['India', 'Inde', 'הודו'], ANT: ['Antarctica', 'Antarctique', 'אנטארקטיקה'], AUS: ['Australia', 'Australie', 'אוסטרליה'], AFR: ['Africa', 'Afrique', 'אפריקה'] }
const NAMES = (lang, b) => t(lang, ...SHORT[b])
