// "BUILD A PLANET", 4. The map: five plates from above. The one in the middle does not move; its four
// neighbours have an arrow. What grows at which boundary? The answer is a tap on the boundary, and it
// grows there. A wrong tap opens a window with that boundary seen from the side, moving. Last, a house
// for Bruno: far from every boundary.
import { useMemo, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { BRUNO, dog } from '../../../../../../classroom/src/lib/dogs.js'
import { house } from '../../../../../../classroom/content/y7-science/U06_4/cuts.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, svgText, t, useLater } from '../../../../components/scenes/kit.js'
import { ASKS, MIDDLE, PLATES, houseMark, nearestEdge, worth } from '../../../../utils/changeMarks.js'
import { Arrow } from '../../U06_3/earth/bits.jsx'
import Block from './Block.jsx'
import { block, press } from './planet.js'
import { groundPicture, height, wave } from './ground.js'

const ASK = {
  volcano: ['Where will a volcano grow on the land? Tap a red line.', 'Où va grandir un volcan sur la terre ? Touche une ligne rouge.', 'איפה יצמח הר געש על היבשה? לחצו על קו אדום.'],
  folds: ['Where will fold mountains grow? Tap a red line.', 'Où vont grandir des montagnes plissées ? Touche une ligne rouge.', 'איפה יצמחו הרי קמט? לחצו על קו אדום.'],
  crust: ['Where is new crust made? Tap a red line.', 'Où se forme une nouvelle croûte ? Touche une ligne rouge.', 'איפה נוצר קרום חדש? לחצו על קו אדום.'],
  past: ['Where do the plates only slide past? Tap a red line.', 'Où les plaques glissent‑elles seulement ? Touche une ligne rouge.', 'איפה הלוחות רק מחליקים זה לצד זה? לחצו על קו אדום.'],
  house: ['Bruno does not like big earthquakes. Where does he build his house? Tap the map.', 'Bruno n’aime pas les gros tremblements de terre. Où construit-il sa maison ? Touche la carte.', 'ברונו לא אוהב רעידות אדמה גדולות. איפה הוא יבנה את הבית? לחצו על המפה.'],
}
const HERE = {
  left: ['The ocean plate goes under here: a volcano.', 'La plaque océanique passe dessous ici : un volcan.', 'כאן לוח הים יורד מתחת: הר געש.'],
  right: ['Two land plates push together here: they fold.', 'Deux plaques de terre se poussent ici : elles se plient.', 'כאן שני לוחות יבשה נדחפים זה אל זה: הם מתקמטים.'],
  bottom: ['The plates move apart here: new crust, under the sea.', 'Les plaques s’écartent ici : une nouvelle croûte, sous la mer.', 'כאן הלוחות מתרחקים: קרום חדש, מתחת לים.'],
  top: ['They slide past here: earthquakes, no volcano.', 'Elles glissent ici : des tremblements de terre, pas de volcan.', 'כאן הם מחליקים זה לצד זה: רעידות אדמה, בלי הר געש.'],
  middle: ['Far from every boundary, big earthquakes are rare. Bruno can sleep.', 'Loin des limites, les gros tremblements de terre sont rares. Bruno peut dormir.', 'רחוק מכל גבול, רעידות אדמה גדולות הן נדירות. ברונו יכול לישון.'],
  wet: ['That is the sea! Find him a quiet place on the land.', 'C’est la mer ! Trouve un endroit calme sur la terre.', 'זה הים! מצאו לו מקום שקט על היבשה.'],
  shakes: ['Every boundary has earthquakes. Look for a place far from the red lines.', 'Chaque limite a des tremblements de terre. Cherche loin des lignes rouges.', 'בכל גבול יש רעידות אדמה. חפשו מקום רחוק מהקווים האדומים.'],
}
const SIDE = { left: [['ocean', 'land'], 'together'], right: [['land', 'land'], 'together'], bottom: [['land', 'land'], 'apart'], top: [['land', 'land'], 'past'] }
const [X0, X1] = MIDDLE.x, [Y0, Y1] = MIDDLE.y
const path = (f, n = 40) => Array.from({ length: n + 1 }, (_, i) => f(i / n)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
const soft = (u) => Math.max(0, Math.sin(Math.PI * u)) ** 0.5
const EDGE = {
  left: path((u) => [X0 + wave(Y0 + u * 260, 1) * soft(u), Y0 + u * 260]), right: path((u) => [X1 + wave(Y0 + u * 260, 2) * soft(u), Y0 + u * 260]),
  top: path((u) => [X0 + u * 440, Y0 + wave(X0 + u * 440, 3) * soft(u)]), bottom: path((u) => [X0 + u * 440, Y1 + wave(X0 + u * 440, 4) * soft(u)]),
}
const CORNER = [[X0, Y0, 0, 0], [X1, Y0, 1200, 0], [X0, Y1, 0, 560], [X1, Y1, 1200, 560]].map(([a, b, c, d], k) => path((u) => [a + (c - a) * u, b + (d - b) * u + wave(u * 400, k) * soft(u)]))
const Peak = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 20 L-14 -34 L-2 -20 L14 -46 L48 20 Q0 32 -44 20Z" fill="#8a7a6e" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M-14 -34 L-2 -20 L14 -46 L29 -16 L18 -8 L10 -16 L0 -4 L-10 -14 L-22 -6 L-25 -14Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /></g>
const Cone = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="8" cy="-58" r="13" fill="#e7ebee" opacity=".9" /><circle cx="22" cy="-72" r="17" fill="#d5dade" opacity=".85" /><circle cx="42" cy="-84" r="14" fill="#e7ebee" opacity=".7" /><path d="M-42 20 Q-20 6 -13 -40 Q0 -34 13 -40 Q20 6 42 20 Q0 32 -42 20Z" fill="#6b5148" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M-11 -38 Q0 -46 11 -38 Q0 -32 -11 -38Z" fill="#ffb02e" stroke="#ee4b22" strokeWidth="3" /><path d="M6 -34 Q12 -12 6 2" stroke="#ee4b22" strokeWidth="8" fill="none" strokeLinecap="round" /></g>
/** What has grown so far. */
const Grown = ({ id }) => (
  <g className="pointer-events-none animate-in fade-in zoom-in-95 duration-700">
    {id === 'volcano' && [[440, 190, 0.8], [432, 262, 0.95], [446, 336, 0.8]].map(([x, y, s]) => <Cone key={y} x={x} y={y} s={s} />)}
    {id === 'folds' && [[800, 186, 0.85], [852, 222, 0.85], [800, 262, 1], [856, 306, 0.95], [802, 344, 0.95], [848, 386, 0.8]].map(([x, y, s]) => <Peak key={y} x={x} y={y} s={s} />)}
    {id === 'crust' && <><path d={EDGE.bottom} stroke="#c9873f" strokeWidth="46" fill="none" opacity=".75" /><path d={EDGE.bottom} stroke="#ffb02e" strokeWidth="13" fill="none" /><path d={EDGE.bottom} stroke="#ee4b22" strokeWidth="5" fill="none" /></>}
    {id === 'past' && <g fill="none" stroke="#4ab2f0" strokeWidth="17"><path d="M676 0 Q654 40 684 78 Q700 112 688 146" /><path d="M588 152 Q596 190 572 220 Q548 262 584 300 Q596 330 584 356" /></g>}
    {id === 'past' && [[688, 134], [588, 168]].map(([x, y]) => <g key={x} fill="none"><circle cx={x} cy={y} r="24" stroke="#07111c" strokeWidth="9" /><circle cx={x} cy={y} r="24" stroke="#fff" strokeWidth="5" /></g>)}
  </g>
)

export function PlateMap({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 4 : 0)
  const [grown, setGrown] = useState(done ? ['volcano', 'folds', 'crust', 'past'] : [])
  const [home, setHome] = useState(done ? { x: 600, y: 270, ok: true } : null)
  const [say, setSay] = useState(done ? { ok: true, at: 'middle' } : null)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const got = useRef(0)
  const { later, clear } = useLater()
  const ask = ASKS[k]
  const right = say?.ok
  const good = (at) => { clear(); setSay({ ok: true, at }); got.current += worth(misses.current); if (k === 4) onDone(got.current) }
  const tap = (x, y) => {
    if (right) return
    if (ask.id === 'house') {
      if (height(x, y) < 4) { clear(); setHome(null); setSay({ at: 'wet' }); return } // no mistake
      const ok = houseMark(x, y) === 'right'
      setHome({ x, y, ok })
      if (ok) { good('middle'); return }
      misses.current += 1; setSay({ at: 'shakes', n: misses.current }); clear(); later(2600, () => setHome(null))
      return
    }
    const { id, d } = nearestEdge(x, y)
    if (d > 110) return // not near a line: no mistake
    if (id === ask.want) { setGrown((l) => [...l, ask.id]); good(id); return }
    misses.current += 1; setTried((l) => [...l, id]); setSay({ at: id, n: misses.current })
  }
  const next = () => { misses.current = 0; setTried([]); setSay(null); setK(k + 1) }
  return (
    <Frame lang={lang} done={done || (k === 4 && right)} ask={t(lang, ...ASK[ask.id])}
      say={say ? { kind: right ? 'good' : 'miss', text: t(lang, ...HERE[say.at]) }
        : { kind: 'hint', text: ask.id === 'house' ? t(lang, 'Tap the place for his house.', 'Touche l’endroit de sa maison.', 'לחצו על המקום של הבית שלו.') : t(lang, 'The red lines are plate boundaries. The arrows show how the plates move.', 'Les lignes rouges sont les limites des plaques. Les flèches montrent comment les plaques bougent.', 'הקווים האדומים הם גבולות הלוחות. החצים מראים איך הלוחות זזים.') }}
      actions={right && k < 4 ? <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go> : null}>
      {(box) => <Board box={box} lang={lang} k={k} grown={grown} home={home} say={say} right={right} tried={tried} tap={tap} housing={ask.id === 'house'} />}
    </Frame>
  )
}

const Word = ({ x, y, size, lang, children }) => <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill="#fff" stroke="#07111c" strokeWidth="6" paintOrder="stroke" strokeLinejoin="round" className="pointer-events-none" {...svgText(lang, 'middle')}>{children}</text>
function Board({ box, lang, k, grown, home, say, right, tried, tap, housing }) {
  const pic = useMemo(() => groundPicture(), [])
  const upright = box.w < box.h * 1.05
  const view = upright ? [170, 0, 860, 560] : [0, 0, 1200, 560]
  const pad = box.h < 330 ? 6 : 14
  const s = Math.min((box.w - 2 * pad) / view[2], (box.h - 2 * pad) / view[3])
  const w = view[2] * s, h = view[3] * s
  const click = (e) => { const m = e.currentTarget.getScreenCTM().inverse(); tap(m.a * e.clientX + m.e, m.d * e.clientY + m.f) }
  const word = { size: upright ? 34 : 26, lang }
  const ocean = t(lang, 'ocean plate', 'plaque océanique', 'לוח ים'), land = t(lang, 'land plate', 'plaque de terre', 'לוח יבשה')
  const wrong = say && !right && SIDE[say.at] ? say.at : null
  const pw = Math.min(upright ? box.w - 28 : 440, w * (upright ? 1 : 0.62)), ph = pw * (upright ? 0.62 : 0.56)
  return (
    <div className="absolute" style={{ left: (box.w - w) / 2, top: upright ? Math.max(pad, (box.h - h - ph - 20) * 0.35) : (box.h - h) / 2, width: w, height: h }}>
      <svg viewBox={view.join(' ')} onClick={click} className={`block h-full w-full rounded-2xl shadow-lg ${right ? '' : 'cursor-pointer'}`} role="img" aria-label={t(lang, 'A map of a planet with five plates', 'La carte d’une planète avec cinq plaques', 'מפה של כוכב לכת עם חמישה לוחות')}>
        <image href={pic} x="0" y="0" width="1200" height="561" preserveAspectRatio="none" />
        {grown.includes('crust') && <Grown id="crust" />}
        {[['#07111c', 13, 0.55], ['#ff4133', 7, 1]].map(([c, sw, o]) => <g key={c} fill="none" stroke={c} strokeWidth={sw} strokeOpacity={o} strokeLinecap="round" strokeLinejoin="round">{CORNER.map((d) => <path key={d} d={d} />)}{Object.entries(EDGE).map(([id, d]) => <path key={id} d={d} data-edge={id} opacity={tried.includes(id) && !right && !housing ? 0.45 : 1} />)}</g>)}
        {!housing && PLATES.map((p) => { const [x, y] = { left: upright ? [272, 306] : [214, 300], right: upright ? [930, 306] : [986, 300], top: [540, 74], bottom: [600, 474] }[p.id]; return <g key={p.id} className="pointer-events-none"><Arrow x={x - p.go[0] * 52 - 1} y={y - p.go[1] * 34 - 1} dx={p.go[0] * 107} dy={p.go[1] * 70} w={21} head={42} color="#07111c" /><Arrow x={x - p.go[0] * 50} y={y - p.go[1] * 32} dx={p.go[0] * 100} dy={p.go[1] * 62} w={11} head={32} /></g> })}
        {grown.filter((g) => g !== 'crust').map((g) => <Grown key={g} id={g} />)}
        {!housing && !upright && <><Word x={196} y={250} {...word}>{ocean}</Word><Word x={1000} y={250} {...word}>{land}</Word><Word x={330} y={56} {...word}>{land}</Word><Word x={350} y={510} {...word}>{ocean}</Word></>}
        {!housing && !grown.includes('past') && <><circle cx="600" cy="252" r="15" fill="#fff" stroke="#07111c" strokeWidth="5" /><Word x={600} y={306} {...word}>{t(lang, 'does not move', 'ne bouge pas', 'לא זז')}</Word></>}
        {home && (
          <g className="pointer-events-none" transform={`translate(${home.x} ${home.y + 26})`}>
            <g className={home.ok ? 'animate-in zoom-in-75 duration-500' : 'quake-house'} style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}>
              {home.ok && <><circle cx="18" cy="-34" r="76" fill="none" stroke="#fff" strokeWidth="14" /><circle cx="18" cy="-34" r="76" fill="none" stroke="#3d7a1c" strokeWidth="8" /></>}
              <g dangerouslySetInnerHTML={{ __html: house(0, 0, 0.72, home.ok ? 0 : -5, '#f6e3b8') }} />
            </g>
            <g className={home.ok ? undefined : 'dog-runs'}><g dangerouslySetInnerHTML={{ __html: dog(home.ok ? 62 : 76, 8, 0.56, BRUNO) }} /></g>
          </g>
        )}
        <style>{'@keyframes qh{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}.quake-house{animation:qh .13s linear 12}@keyframes dr{0%,35%{transform:translateX(0)}100%{transform:translateX(120px)}}.dog-runs{animation:dr 2.2s ease-in forwards}'}</style>
      </svg>
      <span dir="ltr" className="absolute end-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-sm font-black text-white">{k + 1} / 5</span>
      {wrong && (
        <div key={say.n} className="pointer-events-none absolute overflow-hidden rounded-3xl border-[5px] border-white bg-[#0b151d] shadow-2xl animate-in zoom-in-75 fade-in duration-300"
          style={upright ? { left: (w - pw) / 2, top: h + 14, width: pw, height: ph } : { width: pw, height: ph, left: wrong === 'left' ? w * 0.36 : wrong === 'right' ? w * 0.64 - pw : (w - pw) / 2, top: wrong === 'top' ? h - ph - 8 : wrong === 'bottom' ? 8 : (h - ph) / 2 }}>
          <Window at={wrong} box={{ w: pw - 10, h: ph - 10 }} />
        </div>
      )}
    </div>
  )
}
/** A boundary from the side, moving: the block of the other screens. */
function Window({ at, box }) {
  const [shot] = useState(() => { const [kinds, move] = SIDE[at], from = block(...kinds); return { id: 1, from, to: press(from, move).state, move, ms: 2200, quiet: true } })
  return <Block box={box} state={shot.to} shot={shot} look={{ upright: true, bodies: {} }} />
}
