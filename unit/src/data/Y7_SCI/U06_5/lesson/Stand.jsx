// SCREEN 6. Three people take a photo of the Sun at the same moment. From a photo to a place: tap the
// Earth where the photographer stands. The Moon's shadow lies on the Earth, a dark middle and a pale
// edge; a wrong place shows what is seen from there. Shadows and bites come from eclipseMarks.js, STAND.
import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { PHOTOS, STAND, edgeOf, kindOf, shadowOf, standAt, worth } from '../../../../utils/eclipseMarks.js'
import { Caption, MoonBall, NotToScale, Space, SunBall, SunView, Word } from '../bits.jsx'
import { useKey } from '../pics.js'
import { EarthBall, Light, Sight } from './views.jsx'

const { sun: SUN, moon: MOON, earth: EARTH, places: PLACES } = STAND
const SH = shadowOf(SUN, MOON)
/** The Earth's edge in the shadow, as soft dark and pale spots: how dark each place is comes from the Sun it sees. */
const SPOTS = Array.from({ length: 61 }, (_, i) => { const deg = -60 + i * 2; return [deg, standAt(deg).cover] }).filter(([, c]) => c > 0.02)

export function Stand({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 2 : 0) // the photo in hand
  const [at, setAt] = useState(done ? 50 : null) // where somebody stands now
  const [phase, setPhase] = useState(done ? 'told' : 'ask') // ask → miss | right → … → told
  const [placed, setPlaced] = useState(done ? { 0: 0, 1: 20, 2: 50 } : {})
  const misses = useRef(0)
  const got = useRef(0)
  const want = PHOTOS[n]
  const tap = (deg) => {
    if (phase !== 'ask' && phase !== 'miss') return
    setAt(deg)
    if (kindOf(standAt(deg).cover) !== want) { misses.current += 1; setPhase('miss'); return }
    got.current += worth(misses.current)
    misses.current = 0
    setPlaced((p) => ({ ...p, [n]: deg }))
    if (n === 2) { setPhase('told'); onDone(got.current) } else setPhase('right')
  }
  const next = () => { setN(n + 1); setAt(null); setPhase('ask') }
  const told = phase === 'told'
  const photo = [t(lang, 'Photo 1: all of the Sun is hidden', 'Photo 1 : tout le Soleil est caché', 'תמונה 1: כל השמש מוסתרת'), t(lang, 'Photo 2: a part of the Sun is hidden', 'Photo 2 : une partie du Soleil est cachée', 'תמונה 2: חלק מהשמש מוסתר'), t(lang, 'Photo 3: the whole Sun', 'Photo 3 : le Soleil entier', 'תמונה 3: השמש כולה')]
  const here = at == null ? null : kindOf(standAt(at).cover)
  const side = at != null && at < 0 ? -20 : 20 // for photo 2 the bite is on the side of the place that is tapped
  const view = [standAt(0), standAt(phase === 'right' && n === 1 ? at : side), standAt(50)][n]
  return (
    <Frame lang={lang} dark done={done || told} under={() => <Space />}
      ask={told ? t(lang, 'The same moment, but not the same place.', 'Au même moment, mais pas au même endroit.', 'אותו רגע, אבל לא אותו מקום.') : t(lang, 'Three people take a photo of the Sun at the same moment. Where is each one? Tap the Earth.', 'Trois personnes prennent le Soleil en photo au même moment. Où est chacune ? Touche la Terre.', 'שלושה אנשים מצלמים את השמש באותו רגע. איפה כל אחד? לחצו על כדור הארץ.')}
      say={told ? { kind: 'good', text: t(lang, 'Outside the shadow: no eclipse here. In the pale edge: partial. In the dark middle: total.', 'Hors de l’ombre : pas d’éclipse ici. Au bord pâle : partielle. Au centre noir : totale.', 'מחוץ לצל: אין כאן ליקוי. בשוליים הבהירים: חלקי. באמצע הכהה: מלא.') }
        : phase === 'right' ? { kind: 'good', text: n ? t(lang, 'The pale edge. A part of the Sun is hidden: a partial eclipse.', 'Le bord pâle. Une partie du Soleil est cachée : une éclipse partielle.', 'השוליים הבהירים. חלק מהשמש מוסתר: ליקוי חלקי.') : t(lang, 'The dark middle of the shadow. All of the Sun is hidden: a total eclipse.', 'Le centre noir de l’ombre. Tout le Soleil est caché : une éclipse totale.', 'האמצע הכהה של הצל. כל השמש מוסתרת: ליקוי מלא.') }
          : phase === 'miss' ? { kind: 'miss', text: here === 'all' ? t(lang, 'From here all of the Sun is hidden. Look at the photo. Tap another place.', 'D’ici, tout le Soleil est caché. Regarde la photo. Touche une autre place.', 'מכאן כל השמש מוסתרת. הסתכלו על התמונה. לחצו על מקום אחר.') : here === 'part' ? t(lang, 'From here a part of the Sun is hidden. Look at the photo. Tap another place.', 'D’ici, une partie du Soleil est cachée. Regarde la photo. Touche une autre place.', 'מכאן חלק מהשמש מוסתר. הסתכלו על התמונה. לחצו על מקום אחר.') : t(lang, 'From here you see the whole Sun. Look at the photo. Tap another place.', 'D’ici, on voit le Soleil entier. Regarde la photo. Touche une autre place.', 'מכאן רואים את השמש כולה. הסתכלו על התמונה. לחצו על מקום אחר.') }
            : { kind: 'hint', text: t(lang, `Look at photo ${n + 1}. Tap the place where it was taken.`, `Regarde la photo ${n + 1}. Touche la place où elle a été prise.`, `הסתכלו על תמונה ${n + 1}. לחצו על המקום שבו צילמו אותה.`) }}
      actions={phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, `Photo ${n + 2}`, `Photo ${n + 2}`, `תמונה ${n + 2}`)}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        const card = 'relative overflow-hidden rounded-3xl border-4 bg-[#05070e]'
        const cards = (
          <div dir="ltr" className={upright ? 'relative z-10 grid shrink-0 grid-cols-2 gap-2 px-2 pt-2' : 'flex h-full w-[27%] shrink-0 flex-col gap-3 py-3 pr-4 short:!gap-1.5 short:!py-1.5'}>
            <div data-photo={n + 1} className={`${card} ${upright ? 'h-[150px]' : 'min-h-0 flex-1'} ${phase === 'right' || told ? 'border-[#5fae2f]' : 'border-[#ffd400]'}`}><svg viewBox="-60 -52 120 112" className="absolute inset-0 h-full w-full"><g transform="translate(0 8)"><SunView v={view} r={33} /></g></svg><Caption lang={lang}>{photo[n]}</Caption></div>
            <div className={`${card} ${upright ? 'h-[150px]' : 'min-h-0 flex-1'} ${phase === 'miss' ? 'border-[#ff8a73]' : 'border-white/50 border-dashed'}`}>
              {at != null ? <svg viewBox="-60 -52 120 112" className="absolute inset-0 h-full w-full"><g transform="translate(0 8)"><SunView v={standAt(at)} r={33} /></g></svg> : <span className="absolute inset-0 flex items-center justify-center text-6xl font-black text-white/40 short:!text-3xl">?</span>}
              <Caption lang={lang}>{at != null ? t(lang, 'the Sun from here', 'le Soleil vu d’ici', 'השמש מכאן') : t(lang, 'the Sun from the place you tap', 'le Soleil vu de ta place', 'השמש מהמקום שתלחצו עליו')}</Caption>
            </div>
          </div>
        )
        return (
          <div className={`flex h-full ${upright ? 'flex-col' : 'flex-row'}`}>
            {upright && cards}
            <div className="relative min-h-0 min-w-0 flex-1"><Scene lang={lang} upright={upright} at={at} placed={placed} phase={phase} n={n} onTap={phase === 'ask' || phase === 'miss' ? tap : null} /><NotToScale lang={lang} words={t(lang, 'from space · not to scale', 'vu de l’espace · pas à l’échelle', 'מהחלל · לא בקנה מידה')} className="bottom-1.5 left-4" /></div>
            {!upright && cards}
          </div>
        )
      }}
    </Frame>
  )
}

function Scene({ lang, upright, at, placed, phase, n, onTap }) {
  const id = useKey()
  const eye = at == null ? null : edgeOf(EARTH, at)
  const [x, w] = upright ? [512, 676] : [-26, 1216]
  return (
    <svg viewBox={`${x} -8 ${w} 426`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The Sun, the Moon and a big Earth with the Moon’s shadow on it, and five places on the edge of the Earth', 'Le Soleil, la Lune et une grande Terre avec l’ombre de la Lune, et cinq places au bord de la Terre', 'השמש, הירח וכדור ארץ גדול עם הצל של הירח, וחמישה מקומות על הקצה שלו')}>
      <Light sun={SUN} from={upright ? 486 : SUN.x} far={1190} wide={430}><path d={SH.palePath(3000)} opacity="0.5" /><path d={SH.darkPath(3000)} opacity="0.96" /></Light>
      {!upright && <><SunBall {...SUN} glow={1.4} /><text x={SUN.x} y={SUN.y + 13} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="36" fontWeight="900" fill="#5a2f00" textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text></>}
      <EarthBall {...EARTH}>
        <defs><radialGradient id={`${id}s`}><stop offset="0" stopColor="#000" /><stop offset="0.45" stopColor="#000" stopOpacity="0.85" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient></defs>
        {SPOTS.map(([deg, c]) => { const p = edgeOf(EARTH, deg); return <circle key={deg} cx={p.x} cy={p.y} r="42" fill={`url(#${id}s)`} opacity={c >= 0.99 ? 0.95 : c * 0.3} /> })}
      </EarthBall>
      <MoonBall {...MOON} /><Word lang={lang} x={MOON.x} y={MOON.y - 48} size={32}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={1052} y={phase === 'told' ? 352 : 122} size={32}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      {eye && <Sight from={eye} sun={SUN} moon={MOON} width={5} />}
      {PLACES.map((deg) => {
        const p = edgeOf(EARTH, deg)
        const near = edgeOf(EARTH, deg, EARTH.r - 34)
        const who = Object.keys(placed).find((k) => placed[k] === deg)
        const open = !!onTap
        return (
          <g key={deg} data-place={deg} role={open ? 'button' : undefined} tabIndex={open ? 0 : undefined} aria-label={t(lang, `a place on the Earth, ${deg}`, `une place sur la Terre, ${deg}`, `מקום בכדור הארץ, ${deg}`)} className={open ? 'cursor-pointer outline-none' : ''} onClick={() => onTap?.(deg)} onKeyDown={(e) => { if (open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onTap(deg) } }}>
            <circle cx={(p.x + near.x) / 2 - 14} cy={(p.y + near.y) / 2} r="46" fill="transparent" />
            <circle cx={near.x} cy={near.y} r="19" fill={who != null ? '#3d7a1c' : at === deg ? '#2f86d6' : '#ffffff'} stroke="#0b1220" strokeWidth="4" className={open && at == null ? 'animate-pulse' : ''} />
            {who != null ? <text x={near.x} y={near.y + 9} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle">{Number(who) + 1}</text> : <circle cx={near.x} cy={near.y} r="6" fill={at === deg ? '#fff' : '#2f86d6'} />}
          </g>
        )
      })}
      {(at != null ? [[at, phase === 'right' || phase === 'told' ? '#8ddb5e' : '#ffd400', n]] : []).concat(Object.entries(placed).filter(([, d]) => d !== at).map(([k, d]) => [d, '#8ddb5e', Number(k)])).map(([deg, colour, k]) => { const p = edgeOf(EARTH, deg); return <Person key={`${k}${deg}`} x={p.x} y={p.y} turn={-90 + deg} colour={colour} /> })}
      {phase === 'told' && [[50, t(lang, 'no eclipse', 'pas d’éclipse', 'אין ליקוי')], [20, t(lang, 'partial', 'partielle', 'חלקי')], [0, t(lang, 'total', 'totale', 'מלא')]].map(([deg, words], i) => { const d = placed[2 - i] ?? deg; const p = edgeOf(EARTH, d, EARTH.r - 62); return <Word key={deg} x={p.x} y={p.y + 11} size={30} fill="#b9f08f" anchor="start" lang={lang}>{words}</Word> })}
    </svg>
  )
}
/** Somebody small on the edge of the Earth, holding up a phone. */
const Person = ({ x, y, turn, colour }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} strokeLinecap="round" className="pointer-events-none animate-in fade-in duration-300">
    {[['#0b1220', 15, 15.5], [colour, 8, 12]].map(([c, w, r]) => <g key={c} stroke={c} fill="none" strokeWidth={w}><circle cy="-62" r={r} fill={c} stroke="none" /><path d="M0 -46V-22M0 -22L-9 -3M0 -22L9 -3M0 -41L-14 -26M0 -41L16 -58" /></g>)}
    <rect x="11" y="-76" width="13" height="20" rx="3" fill="#39424f" stroke="#fff" strokeWidth="2.5" />
  </g>
)
