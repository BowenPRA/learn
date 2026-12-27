// SCREEN 8. The Earth is opaque too. First a place: where is its shadow? Then a colour: the full Moon
// goes into that shadow, painted as the student says, over Hội An (a real photo of the Moon) and from
// space at the same moment. White goes out, black forgets the Earth's air, dark red is what happens.
import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { PAINTS, SHADOW_AT, covered, ease, shadowOf, worth } from '../../../../utils/eclipseMarks.js'
import { MoonBall, NotToScale, Space, SunBall, Word } from '../bits.jsx'
import { moonPic, useKey } from '../pics.js'
import { useGlide } from '../move.js'
import { EarthBall, Light, TwoPages } from './views.jsx'

const SUN = { x: 30, y: 250, r: 104 }
const EARTH = { x: 400, y: 250, r: 84 }
const PATH = 330
const MOON = 23
const SH = shadowOf(SUN, EARTH)
const CONE = SH.darkPath(3000)
const SPOTS = { between: { x: 218, y: 250 }, above: { x: 400, y: 84 }, behind: { x: 620, y: 250 } }
const RAY = { between: 'M128 250H312', above: 'M116 205L880 -66' }
const START = -27
const POTS = [{ id: 'white', fill: '#f4f1e8', words: ['white', 'blanc', 'לבן'] }, { id: 'black', fill: '#17181d', words: ['black', 'noir', 'שחור'] }, { id: 'red', fill: '#a8321f', words: ['dark red', 'rouge foncé', 'אדום כהה'] }]
/** Where the Moon is, and how far below the middle of the shadow. It goes up the picture on this side. */
const moonAtDeg = (deg) => { const a = (deg * Math.PI) / 180; return { x: EARTH.x + PATH * Math.cos(a), y: EARTH.y - PATH * Math.sin(a) } }

export function Red({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'where') // where → behind → paint → go → miss | told
  const [spot, setSpot] = useState(null)
  const [pot, setPot] = useState(done ? 'red' : null)
  const [tried, setTried] = useState([])
  const [cone, open] = useGlide(done ? 1 : 0)
  const [deg, move] = useGlide(done ? 0 : START)
  const [after, reveal] = useGlide(done ? 1 : 0) // what really happens to the paint, once the Moon is in the shadow
  const misses = useRef(0)
  const got = useRef(0)
  const place = (id) => {
    if (phase !== 'where') return
    setSpot(id)
    if (SHADOW_AT[id] !== 'right') { misses.current += 1; return }
    got.current += worth(misses.current)
    misses.current = 0
    open(1, 0.9); setPhase('behind')
  }
  const paint = (id) => {
    if (phase !== 'paint' && phase !== 'miss') return
    setPot(id); setPhase('go'); reveal(0, 0)
    move(START, 0)
    move(0, 3.4, () => {
      reveal(1, 1.1)
      if (PAINTS[id] !== 'right') { misses.current += 1; setTried((l) => [...l, id]); setPhase('miss'); return }
      got.current += worth(misses.current, 2)
      setPhase('told'); onDone(got.current)
    })
  }
  const told = phase === 'told'
  const first = phase === 'where' || phase === 'behind'
  const say = told ? { kind: 'good', text: t(lang, 'The Earth’s air bends a little light into the shadow. Mostly red light gets through. It is always safe to look at.', 'L’air de la Terre courbe un peu de lumière vers l’ombre. Surtout du rouge passe. On peut toujours la regarder.', 'האוויר של כדור הארץ מכופף קצת אור אל תוך הצל. בעיקר אור אדום עובר. תמיד בטוח להסתכל.') }
    : phase === 'behind' ? { kind: 'good', text: t(lang, 'Yes: straight away from the Sun.', 'Oui : tout droit, loin du Soleil.', 'כן: ישר, הרחק מהשמש.') }
      : phase === 'where' && spot ? { kind: 'miss', text: spot === 'between' ? t(lang, 'Nothing stops the light here. Tap another place.', 'Rien n’arrête la lumière ici. Touche une autre place.', 'שום דבר לא עוצר כאן את האור. לחצו על מקום אחר.') : t(lang, 'This ray goes past the Earth. Tap another place.', 'Ce rayon passe à côté de la Terre. Touche une autre place.', 'הקרן הזאת עוברת ליד כדור הארץ. לחצו על מקום אחר.') }
        : phase === 'miss' ? { kind: 'miss', text: pot === 'white' ? t(lang, 'The Moon has no light of its own. It needs sunlight. Tap another paint.', 'La Lune n’a pas de lumière à elle. Il lui faut la lumière du Soleil. Touche une autre peinture.', 'לירח אין אור משלו. הוא צריך את אור השמש. לחצו על צבע אחר.') : t(lang, 'It would be black if the Earth had no air. But it has air. Tap another paint.', 'Elle serait noire si la Terre n’avait pas d’air. Mais elle a de l’air. Touche une autre peinture.', 'הוא היה שחור אם לכדור הארץ לא היה אוויר. אבל יש אוויר. לחצו על צבע אחר.') }
          : { kind: 'hint', text: phase === 'where' ? t(lang, 'The light comes from the Sun, on the left.', 'La lumière vient du Soleil, à gauche.', 'האור בא מהשמש, משמאל.') : phase === 'go' ? t(lang, 'The Moon goes into the shadow…', 'La Lune entre dans l’ombre…', 'הירח נכנס לצל…') : t(lang, 'Tap a paint. Then the Moon goes into the shadow.', 'Touche une peinture. Puis la Lune entre dans l’ombre.', 'לחצו על צבע. אחר כך הירח נכנס לצל.') }
  const pic = <FromSide lang={lang} cone={cone} deg={deg} pot={pot} after={after} told={told} first={first} spot={spot} onTap={phase === 'where' ? place : null} />
  return (
    <Frame lang={lang} dark done={done || told} say={say} under={() => <Space />}
      ask={told ? t(lang, 'The Earth comes between the Sun and the Moon: a lunar eclipse.', 'La Terre passe entre le Soleil et la Lune : une éclipse de Lune.', 'כדור הארץ בא בין השמש לירח: ליקוי ירח.') : first ? t(lang, 'The Earth is opaque too. Where is its shadow? Tap the place.', 'La Terre aussi est opaque. Où est son ombre ? Touche la place.', 'גם כדור הארץ אטום. איפה הצל שלו? לחצו על המקום.') : t(lang, 'The full Moon goes into this shadow. What colour will it be? Tap a paint.', 'La pleine Lune entre dans cette ombre. De quelle couleur sera-t-elle ? Touche une peinture.', 'הירח המלא נכנס לצל הזה. באיזה צבע הוא יהיה? לחצו על צבע.')}
      actions={phase === 'behind' ? <Go icon={ArrowRight} onClick={() => setPhase('paint')}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        if (first) return <>{pic}<NotToScale lang={lang} words={t(lang, 'from space · not to scale', 'vu de l’espace · pas à l’échelle', 'מהחלל · לא בקנה מידה')} className="bottom-2 left-4" /></>
        return (
          <div className="flex h-full flex-col gap-2 px-2 pb-2 pt-1 sm:gap-3 sm:px-5 sm:pb-3 sm:pt-2 short:!flex-row">
            <div className="min-h-0 min-w-0 flex-1"><TwoPages upright={upright} lang={lang} names={[t(lang, 'from Hội An', 'vu de Hội An', 'מהוי אן')]} left={<Night deg={deg} pot={pot} after={after} />} right={pic} /></div>
            {!told && <div dir={lang === 'he' ? 'rtl' : undefined} className="grid shrink-0 grid-cols-3 gap-2 sm:mx-auto sm:w-[44rem] sm:gap-4 short:!mx-0 short:!w-[7.5rem] short:!grid-cols-1 short:!content-center">
              {POTS.map((p) => {
                const wrong = tried.includes(p.id)
                return (
                  <button key={p.id} type="button" data-pot={p.id} onClick={() => paint(p.id)} disabled={wrong || phase === 'go'}
                    className={`flex items-center justify-center gap-2 rounded-2xl border-[4px] px-2 py-1.5 text-[15px] font-black leading-tight text-white transition-colors sm:gap-4 sm:text-2xl short:!py-0.5 short:!text-xs ${pot === p.id ? 'border-[#4fb4ff] bg-[#0f2742]' : 'border-white/70 bg-[#101a2c] hover:border-[#4fb4ff]'} ${wrong ? 'opacity-50' : ''}`}>
                    <svg viewBox="-34 -36 68 72" className="h-12 w-12 shrink-0 sm:h-16 sm:w-16 short:!h-8 short:!w-8" aria-hidden="true"><path d="M-26 -14Q0 -46 26 -14" fill="none" stroke="#cbd5e1" strokeWidth="4" /><path d="M-25 -14L-21 30Q0 38 21 30L25 -14Z" fill="#9aa7b8" stroke="#e5ebf3" strokeWidth="3" strokeLinejoin="round" /><ellipse cy="-14" rx="25" ry="10" fill={p.fill} stroke="#e5ebf3" strokeWidth="3" /><path d="M-14 -7Q-15 14 -10 15Q-5 14 -6 -5Z" fill={p.fill} /></svg>
                    {t(lang, ...p.words)}
                  </button>
                )
              })}
            </div>}
          </div>
        )
      }}
    </Frame>
  )
}

const inShadow = (deg) => { const m = moonAtDeg(deg); return { off: m.y - EARTH.y, wide: SH.dark(m.x - EARTH.x) } }

function FromSide({ lang, cone, deg, pot, after, told, first, spot, onTap }) {
  const m = moonAtDeg(deg)
  const { off, wide } = inShadow(deg)
  const part = covered(off, MOON, wide) // of the Moon in the shadow
  const arc = [-36, 36].map((d) => { const p = moonAtDeg(d); return `${p.x} ${p.y}` })
  const names = { between: t(lang, 'between the Sun and the Earth', 'entre le Soleil et la Terre', 'בין השמש לכדור הארץ'), above: t(lang, 'above the Earth', 'au-dessus de la Terre', 'מעל כדור הארץ'), behind: t(lang, 'behind the Earth', 'derrière la Terre', 'מאחורי כדור הארץ') }
  const [red, dim] = pot === 'red' ? [part, 0] : pot === 'black' ? [0, part] : pot === 'white' ? [0, part * after] : [0, part]
  return (
    <svg viewBox="-40 0 830 500" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The Sun, the Earth and the Moon, seen from space', 'Le Soleil, la Terre et la Lune, vus de l’espace', 'השמש, כדור הארץ והירח מהחלל')}>
      <Light sun={SUN} far={790} wide={330}><g opacity={cone}><path d={CONE} opacity="0.97" /></g></Light>
      {!first && <path d={`M${arc[0]}A${PATH} ${PATH} 0 0 0 ${arc[1]}`} fill="none" stroke="#cdd8f3" strokeWidth="3.5" strokeDasharray="3 11" strokeLinecap="round" opacity="0.85" />}
      <SunBall {...SUN} glow={1.4} /><text x={SUN.x} y={SUN.y + 13} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="38" fontWeight="900" fill="#5a2f00" textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>
      {told && <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 9} fill="none" stroke="#a9dcf5" strokeWidth="14" opacity="0.8" className="animate-in fade-in duration-700" />}
      <EarthBall {...EARTH} turn={180} />
      {told && [-1, 1].map((d) => { const [y1, y2] = [EARTH.y + d * 100, EARTH.y + d * 90]; const bend = `Q${EARTH.x + 20} ${y2 - d * 2} ${EARTH.x + 50} ${EARTH.y + d * 78}L${m.x - 22} ${EARTH.y + d * 9}`; return <g key={d} fill="none" strokeWidth="8" strokeLinecap="round" className="animate-in fade-in duration-700"><path d={`M${SUN.x + 60} ${y1}L${EARTH.x - 16} ${y2}`} stroke="#ffd65c" /><path d={`M${EARTH.x - 16} ${y2}${bend}`} stroke="#ff5a3c" /></g> })}
      {told && <Word x={EARTH.x + 26} y={EARTH.y - EARTH.r - 34} size={32} fill="#bfe9ff" lang={lang}>{t(lang, 'the Earth’s air', 'l’air de la Terre', 'האוויר של כדור הארץ')}</Word>}
      {!told && <Word x={EARTH.x} y={EARTH.y + EARTH.r + 42} size={33} lang={lang}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>}
      {!first && <><MoonBall x={m.x} y={m.y} r={MOON} red={red} dim={dim} /><Word x={m.x} y={m.y + 58} size={32} lang={lang}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word></>}
      {first && Object.entries(SPOTS).map(([k, p]) => {
        const right = k === 'behind' && cone > 0.5
        const missed = spot === k && !right && SHADOW_AT[k] !== 'right'
        return (!onTap && !right) ? null : (
          <g key={k} data-spot={k} role={onTap ? 'button' : undefined} tabIndex={onTap ? 0 : undefined} aria-label={names[k]} className={onTap ? 'cursor-pointer outline-none' : ''} onClick={() => onTap?.(k)} onKeyDown={(e) => { if (onTap && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onTap(k) } }}>
            <rect x={p.x - 72} y={p.y - 56} width="144" height="112" rx="26" fill={right ? 'none' : missed ? '#c2391b' : '#2f86d6'} fillOpacity="0.28" stroke={right ? '#8ddb5e' : missed ? '#ff8a73' : '#1f6fbf'} strokeWidth="6" strokeDasharray={right ? undefined : '13 9'} className={spot || right ? '' : 'animate-pulse'} />
            {!right && !missed && <Word x={p.x} y={p.y + 17} size={50}>?</Word>}
          </g>
        )
      })}
      {first && spot && RAY[spot] && onTap && <g key={spot} className="pointer-events-none animate-in fade-in duration-300" fill="none" strokeLinecap="round"><path d={RAY[spot]} stroke="#5a2f00" strokeWidth="16" /><path d={RAY[spot]} stroke="#ffe23d" strokeWidth="9" />{spot === 'between' && <path d="M296 232L316 250L296 268" stroke="#ffe23d" strokeWidth="9" />}</g>}
      {first && cone > 0.5 && <Word x={SPOTS.behind.x} y={SPOTS.behind.y + 11} size={34} lang={lang}>{t(lang, 'shadow', 'ombre', 'צל')}</Word>}
    </svg>
  )
}

const STARS = [[-420, -330, 5], [-330, -120, 4], [-450, 60, 4], [-360, 280, 5], [-140, -400, 4], [120, -430, 5], [330, -350, 4], [430, -170, 5], [380, 60, 4], [440, 250, 5], [260, 380, 4], [-60, 420, 5], [-240, 390, 4], [600, -300, 5], [-600, -200, 4], [620, 120, 4], [-640, 180, 5]]
/** The Moon over Hội An. The shadow covers its left edge first; inside it the Moon has the student's colour. */
function Night({ deg, pot, after }) {
  const id = useKey()
  const R = 300
  const k = R / MOON
  const { off, wide } = inShadow(deg)
  const sx = -off * k
  const [colour, much] = pot === 'red' ? ['#c4452b', 0.95] : pot === 'white' ? ['#0c0c12', 0.95 * after] : ['#0c0c12', pot ? 0.96 : 0]
  const full = ease(Math.abs(off), 30, 14)
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(#03060f, #070d20 50%, #16204a)' }}>
      <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs><clipPath id={`${id}m`}><circle r={R} /></clipPath><clipPath id={`${id}s`}><circle cx={sx} r={wide * k} /></clipPath></defs>
        {STARS.map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.8" />)}
        <circle r={R * 1.32} fill={pot === 'red' && full > 0.5 ? '#c2452a' : '#cfd9f0'} opacity="0.08" />
        <g clipPath={`url(#${id}m)`}>
          <image href={moonPic} x={-R} y={-R} width={R * 2} height={R * 2} style={{ filter: 'brightness(1.5)' }} />
          <g clipPath={`url(#${id}s)`} style={{ isolation: 'isolate' }}>
            {pot === 'white' && <circle r={R} fill="#ffffff" opacity={0.55 * (1 - after)} />}
            {pot === 'red' ? <><image href={moonPic} x={-R} y={-R} width={R * 2} height={R * 2} style={{ filter: 'brightness(1.6)' }} /><circle r={R} fill={colour} opacity={much} style={{ mixBlendMode: 'multiply' }} /></> : <circle r={R} fill={colour} opacity={much} />}
          </g>
        </g>
        <circle r={R} fill="none" stroke="#9fb0d6" strokeWidth="4" opacity="0.4" />
      </svg>
    </div>
  )
}
