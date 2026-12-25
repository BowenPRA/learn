// SCREEN 5. South America and Africa, cut from real satellite pictures. Push them together (the real
// way back, 140 million years of it) and the shapes fit. Then the rocks: if the land was joined, the
// same very old rock must go on in Africa. The student taps where, three times.
// The rock areas are the classroom deck's (clues.jsx), the ones geologists match.
import { useMemo, useRef, useState } from 'react'
import { ArrowRightLeft } from 'lucide-react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { ROCKS, rockMark, worth } from '../../../../utils/earthMarks.js'
import Earth from '../earth/Earth.jsx'
import { RINGS, landAt, lonLat, ortho, placed, spot, turn, turnsAt, underBall, undo } from '../earth/turns.js'
import { Tag, Words } from '../earth/bits.jsx'

const FIT = 140
const BALL = [-15, -11]
const LAND = ['SAM', 'AFR', 'MAD']
const oval = ({ lon, lat, w, h, tilt }) => Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * 2 * Math.PI
  const c = Math.cos((tilt * Math.PI) / 180)
  const s = Math.sin((tilt * Math.PI) / 180)
  const [x, y] = [(w / 2) * Math.cos(a), (h / 2) * Math.sin(a)]
  return spot(lon + x * c - y * s, lat + x * s + y * c)
})
const OVALS = ROCKS.map(oval)
const NAME = [['orange', 'orange', 'הכתום'], ['purple', 'violette', 'הסגול'], ['blue', 'bleue', 'הכחול']]
const SHOWN = [[-39, -13], [-44.5, -2.2], [-60, -37.5]] // each rock in South America, for the ring round it

export function Fit({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'apart') // apart → push → rocks → told
  const [n, setN] = useState(done ? 3 : 0) // rocks found in Africa
  const [miss, setMiss] = useState(null) // { x, y, how }
  const [near, send] = useGlide(done ? 1 : 0)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const push = () => { setPhase('push'); send(1, 3.2); later(3400, () => setPhase('rocks')) }
  const tap = (where, at) => {
    if (phase !== 'rocks') return
    if (where.on !== 'AFR') { setMiss({ ...at, how: where.on === 'SAM' ? 'home' : 'sea' }); return } // not counted
    if (!rockMark(ROCKS[n], where.lon, where.lat)) { misses.current += 1; setMiss({ ...at, how: 'other' }); return }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null); setN(n + 1)
    if (n === 2) { setPhase('told'); onDone(got.current) }
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'Two clues: the shapes fit, and the rocks match.', 'Deux indices : les formes s’emboîtent et les roches sont les mêmes.', 'שני רמזים: הצורות מתאימות, והסלעים זהים.')
        : phase === 'rocks' ? t(lang, `The ${NAME[n][0]} rock is very old. Tap where it goes on in Africa.`, `La roche ${NAME[n][1]} est très ancienne. Touche où elle continue en Afrique.`, `הסלע ${NAME[n][2]} עתיק מאוד. לחצו איפה הוא ממשיך באפריקה.`)
          : phase === 'push' ? t(lang, 'Look at the two coasts.', 'Regarde les deux côtes.', 'הסתכלו על שני החופים.')
            : t(lang, 'Could these two lands be one piece?', 'Ces deux terres pourraient-elles être une seule ?', 'האם שתי היבשות האלה יכולות להיות חתיכה אחת?')}
      say={told ? { kind: 'good', text: t(lang, 'The same rocks are on both sides of the ocean. Real scientists found them.', 'Les mêmes roches sont des deux côtés de l’océan. De vrais scientifiques les ont trouvées.', 'אותם סלעים נמצאים בשני צידי האוקיינוס. מדענים אמיתיים מצאו אותם.') }
        : miss ? { kind: 'miss', text: miss.how === 'home' ? t(lang, 'That is South America. Tap Africa, across the thin line of sea.', 'Ça, c’est l’Amérique du Sud. Touche l’Afrique, de l’autre côté de la mer.', 'זאת דרום אמריקה. לחצו על אפריקה, מעבר לפס הדק של הים.')
          : miss.how === 'sea' ? t(lang, 'That is the sea. Tap on Africa.', 'Ça, c’est la mer. Touche l’Afrique.', 'זה הים. לחצו על אפריקה.')
            : t(lang, 'No such rock there. Look just across the sea from the ring.', 'Pas de roche pareille ici. Regarde juste en face du cercle.', 'אין שם סלע כזה. הסתכלו בדיוק מול העיגול.') }
          : { kind: 'hint', text: phase === 'apart' ? t(lang, 'Press Push them together.', 'Appuie sur Les rapprocher.', 'לחצו על לקרב אותן.')
            : phase === 'push' ? t(lang, 'The shapes come together…', 'Les formes se rapprochent…', 'הצורות מתקרבות…')
              : n ? t(lang, `Yes, there it is! Rock ${n + 1} of 3.`, `Oui, elle est là ! Roche ${n + 1} sur 3.`, `כן, הנה הוא! סלע ${n + 1} מתוך 3.`) : t(lang, 'Look at the ring. Tap Africa, just across the sea from it.', 'Regarde le cercle. Touche l’Afrique, juste en face.', 'הסתכלו על העיגול. לחצו על אפריקה, ממש מולו.') }}
      actions={phase === 'apart' || phase === 'push' ? <Go icon={ArrowRightLeft} disabled={phase === 'push'} onClick={push}>{t(lang, 'Push them together', 'Les rapprocher', 'לקרב אותן')}</Go> : null}
      under={(box) => <Globe box={box} near={near} n={n} phase={phase} miss={miss} onTap={phase === 'rocks' ? tap : null} lang={lang} />} />
  )
}

function Globe({ box, near, n, phase, miss, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    const r = upright ? W * 0.53 : H * 0.68
    return { W, H, upright, cx: W * 0.5, cy: upright ? H * 0.48 : H * 0.57, r, ball: BALL }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = ortho(g.cx, g.cy, g.r, ...BALL)
  const turns = turnsAt(near * FIT, { from: 'AFR' })
  const home = useMemo(() => undo(turnsAt(FIT, { from: 'AFR' }).SAM), [])
  const land = (b) => RINGS[b].map((ring) => map.ring(placed(ring, turns[b]))).join('')
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    const [x, y] = [q.a * e.clientX + q.e, q.d * e.clientY + q.f]
    const v = underBall(x, y, g)
    // a tap in the thin sea between the two, beside Africa, is a tap on Africa
    const on = landAt(v, turns, LAND) || (landAt(v, turns, ['AFR'], 3) ? 'AFR' : landAt(v, turns, LAND, 2.5))
    const [lon, lat] = v ? lonLat(v) : [0, 0]
    onTap({ on, lon, lat }, { x, y })
  }
  const old = phase === 'rocks' || phase === 'told'
  const at = (lon, lat, b = 'AFR') => map.dot(turn(turns[b], spot(lon, lat)))
  const [sx, sy] = at(-60, -11, 'SAM')
  const [ax, ay] = at(20, 8)
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} ball={BALL} turns={turns} only={LAND} lit={0.5} sea="#1f75aa" deep="#0d3b63" out="#081624"
      label={t(lang, 'South America and Africa, seen from space', 'L’Amérique du Sud et l’Afrique, vues de l’espace', 'דרום אמריקה ואפריקה, מהחלל')} svgProps={{ onClick: press, className: `absolute inset-0 h-full w-full overflow-visible ${onTap ? 'cursor-crosshair' : ''}` }}>
      {old && (
        <>
          <defs><clipPath id="u063-sam"><path d={land('SAM')} /></clipPath><clipPath id="u063-afr"><path d={land('AFR')} /></clipPath></defs>
          <g clipPath="url(#u063-sam)">{OVALS.map((o, i) => i <= n && <path key={i} d={map.ring(o.map((v) => turn(turns.SAM, turn(home, v))))} fill={ROCKS[i].fill} stroke="#07111c" strokeWidth="3" opacity="0.92" className="animate-in fade-in duration-500" />)}</g>
          <g clipPath="url(#u063-afr)">{OVALS.map((o, i) => i < n && <path key={i} d={map.ring(o)} fill={ROCKS[i].fill} stroke="#07111c" strokeWidth="3" opacity="0.92" className="animate-in fade-in duration-500" />)}</g>
        </>
      )}
      {phase === 'rocks' && (() => { const [x, y] = at(...SHOWN[n], 'SAM'); return <g key={n} className="pointer-events-none"><circle cx={x} cy={y} r="46" fill="none" stroke="#07111c" strokeWidth="11" opacity="0.6" /><circle cx={x} cy={y} r="46" fill="none" stroke="#ffd400" strokeWidth="6" className="animate-pulse" /></g> })()}
      <Words x={Math.max(sx, g.upright ? 130 : 0)} y={sy} size={g.upright ? 30 : 34} lang={lang}>{t(lang, 'South America', 'Amérique du Sud', 'דרום אמריקה')}</Words>
      <Words x={ax} y={ay} size={g.upright ? 30 : 34} lang={lang}>{t(lang, 'Africa', 'Afrique', 'אפריקה')}</Words>
      {miss && onTap && <g className="pointer-events-none" stroke="#fff" strokeWidth="13" strokeLinecap="round"><path d={`M${miss.x - 14} ${miss.y - 14}l28 28m0 -28l-28 28`} /><path d={`M${miss.x - 14} ${miss.y - 14}l28 28m0 -28l-28 28`} stroke="#c2391b" strokeWidth="7" /></g>}
      {old && <Tag x={g.upright ? g.W / 2 : g.W * 0.15} y={g.upright ? g.H * 0.86 : g.H * 0.44} lang={lang} size={32} width={g.upright ? 560 : g.W * 0.27}>{t(lang, '1 The shapes fit', '1 Les formes s’emboîtent', '1 הצורות מתאימות')}</Tag>}
      {phase === 'told' && <Tag x={g.upright ? g.W / 2 : g.W * 0.15} y={g.upright ? g.H * 0.93 : g.H * 0.55} lang={lang} size={32} width={g.upright ? 560 : g.W * 0.27}>{t(lang, '2 The rocks match', '2 Les mêmes roches', '2 הסלעים זהים')}</Tag>}
    </Earth>
  )
}
