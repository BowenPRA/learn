// SCREEN 2. A dark room from the side: a very small lamp, a ball on a string, a wall in five parts. The
// student says where it will be dark BEFORE the lamp is on, then sees it. The second time the ball is
// higher; the part straight behind it is the trap. Everything is worked out (eclipseMarks.js, ROOM).
import { useRef, useState } from 'react'
import { ArrowRight, Lightbulb, LightbulbOff } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { BALLS, ROOM, darkParts, rayTo, shadowOf, worth } from '../../../../utils/eclipseMarks.js'
import { Pic, Word } from '../bits.jsx'
import { useKey } from '../pics.js'
import { useGlide } from '../move.js'
import { BRUNO, at, dogOf } from '../art.js'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'

const { lamp: LAMP, wall: WALL } = ROOM
const RAYS = [-25, 25, 75, 125, 175, 225, 275, 325, 375, 425, 475, 525]
const WATCHER = at(-118, 520, 1.12, `<g transform="translate(0 -268)">${mrBowenSvg({ handRight: [104, 96] })}</g>`) // Mr Bowen, at the lamp's switch
const DOG = at(182, 520, 0.92, dogOf(BRUNO, 'sit'))

export function Wall({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'aim') // aim → miss | right → aim … → told
  const [on, setOn] = useState(done ? darkParts(BALLS[1]) : [])
  const [light, shine] = useGlide(done ? 1 : 0)
  const [y, lift] = useGlide(BALLS[done ? 1 : 0].y)
  const misses = useRef(0)
  const got = useRef(0)
  const dark = darkParts(BALLS[go])
  const wrong = phase === 'miss' ? [0, 1, 2, 3, 4].find((i) => on.includes(i) !== dark.includes(i)) : null
  const tap = (i) => { if (phase !== 'aim') return; setOn((l) => (l.includes(i) ? l.filter((k) => k !== i) : [...l, i])) }
  const lampOn = () => {
    shine(1, 0.9)
    if ([0, 1, 2, 3, 4].some((i) => on.includes(i) !== dark.includes(i))) { misses.current += 1; setPhase('miss'); return }
    got.current += worth(misses.current)
    misses.current = 0
    if (go) { setPhase('told'); onDone(got.current) } else setPhase('right')
  }
  const lampOff = () => { shine(0, 0.2); setPhase('aim') }
  const next = () => { shine(0, 0.2); setGo(1); setOn([]); setPhase('aim'); lift(BALLS[1].y, 1) }
  const told = phase === 'told'
  const actions = told ? null : phase === 'right' ? <Go icon={ArrowRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>
    : phase === 'miss' ? <Go icon={LightbulbOff} onClick={lampOff}>{t(lang, 'Lamp off', 'Éteindre la lampe', 'לכבות את המנורה')}</Go>
      : <Go icon={Lightbulb} disabled={!on.length} onClick={lampOn}>{t(lang, 'Lamp on', 'Allumer la lampe', 'להדליק את המנורה')}</Go>
  return (
    <Frame lang={lang} dark done={done || told} actions={actions}
      ask={told ? t(lang, 'Light goes in straight lines. The ball stops it.', 'La lumière va en ligne droite. La balle l’arrête.', 'האור הולך בקווים ישרים. הכדור עוצר אותו.')
        : go ? t(lang, 'Now the ball is higher. Which parts will be dark?', 'La balle est plus haut. Quelles parties seront dans le noir ?', 'עכשיו הכדור גבוה יותר. אילו חלקים יהיו חשוכים?')
          : t(lang, 'The lamp is off. Which parts of the wall will be dark? Tap them.', 'La lampe est éteinte. Quelles parties du mur seront dans le noir ? Touche-les.', 'המנורה כבויה. אילו חלקים של הקיר יהיו חשוכים? לחצו עליהם.')}
      say={told ? { kind: 'good', text: t(lang, 'A ray is a straight line of light. The ball is opaque: it stops rays. Behind it there is a shadow.', 'Un rayon est une ligne droite de lumière. La balle est opaque : elle arrête les rayons. Derrière, il y a une ombre.', 'קרן היא קו ישר של אור. הכדור אטום: הוא עוצר קרניים. מאחוריו יש צל.') }
        : phase === 'right' ? { kind: 'good', text: t(lang, 'Yes! The ball stops the light. These three parts are dark.', 'Oui ! La balle arrête la lumière. Ces trois parties sont dans le noir.', 'כן! הכדור עוצר את האור. שלושת החלקים האלה חשוכים.') }
          : phase === 'miss' ? { kind: 'miss', text: dark.includes(wrong) ? t(lang, 'The ball stops this ray. No light gets to this part. Press Lamp off.', 'La balle arrête ce rayon. Cette partie n’a pas de lumière. Appuie sur Éteindre la lampe.', 'הכדור עוצר את הקרן הזאת. אין אור בחלק הזה. לחצו על לכבות את המנורה.') : t(lang, 'This ray goes past the ball. This part is bright. Press Lamp off.', 'Ce rayon passe à côté de la balle. Cette partie est éclairée. Appuie sur Éteindre la lampe.', 'הקרן הזאת עוברת ליד הכדור. החלק הזה מואר. לחצו על לכבות את המנורה.') }
            : { kind: 'hint', text: on.length ? t(lang, 'All the dark parts? Then press Lamp on.', 'Toutes les parties sombres ? Alors appuie sur Allumer la lampe.', 'כל החלקים החשוכים? אז לחצו על להדליק את המנורה.') : t(lang, 'Light goes in straight lines. Tap a part of the wall.', 'La lumière va en ligne droite. Touche une partie du mur.', 'האור הולך בקווים ישרים. לחצו על חלק של הקיר.') }}>
      {(box) => <Room box={box} lang={lang} ball={{ ...BALLS[go], y }} light={light} on={on} dark={dark} wrong={wrong} told={told} good={phase === 'right' || told} onTap={phase === 'aim' ? tap : null} />}
    </Frame>
  )
}

function Room({ box, lang, ball, light, on, dark, wrong, told, good, onTap }) {
  const id = useKey()
  const wide = box.w > box.h * 1.9 // room to spare: a longer room on the left
  const x0 = wide ? -232 : 10
  const W = 860 - x0
  const cone = shadowOf({ ...LAMP, r: 1 }, ball)
  const fan = `M${LAMP.x} ${LAMP.y}L${WALL} -40V540Z`
  return (
    <svg viewBox={`${x0} -16 ${W} 546`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'A dark room from the side: a small lamp, a ball on a string and a wall in five parts', 'Une pièce sombre vue de côté : une petite lampe, une balle au bout d’un fil et un mur en cinq parties', 'חדר חשוך מהצד: מנורה קטנה, כדור על חוט וקיר בחמישה חלקים')}>
      <defs>
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={LAMP.x} x2={WALL} y1="0" y2="0"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0.5" /></linearGradient>
        <radialGradient id={`${id}b`} cx="0.32" cy="0.4"><stop offset="0" stopColor="#c89af0" /><stop offset="0.6" stopColor="#8d5cc0" /><stop offset="1" stopColor="#3a2158" /></radialGradient>
        <clipPath id={`${id}f`}><path d={fan} /></clipPath><clipPath id={`${id}r`}><rect x="-900" y="-6" width="2600" height="528" /></clipPath>
      </defs>
      <rect x="-2000" y="522" width="5000" height="900" fill="#1a2233" /><path d="M-2000 522H3000M-2000 -8H3000" stroke="#33405a" strokeWidth="4" />
      <g style={{ filter: `brightness(${0.42 + 0.5 * light})`, transition: 'filter .3s' }}>{wide && <Pic svg={WATCHER} />}<Pic svg={DOG} /></g>
      <g clipPath={`url(#${id}r)`}>
      {light > 0 && <g opacity={light} clipPath={`url(#${id}f)`}><path d={fan} fill={`url(#${id}l)`} /><path d={cone.darkPath(900)} fill="#0b1220" /></g>}
      {light > 0 && RAYS.map((y) => { const r = rayTo(ball, y); const u = light; return <g key={y}><path d={`M${LAMP.x} ${LAMP.y}L${LAMP.x + (r.x - LAMP.x) * u} ${LAMP.y + (r.y - LAMP.y) * u}`} stroke="#e8940c" strokeWidth="3.5" />{r.hit && u > 0.95 && <circle cx={r.x} cy={r.y} r="7" fill="#e0352b" />}</g> })}
      </g>
      {/* the lamp */}
      <path d={`M${LAMP.x} ${LAMP.y + 12}V518M${LAMP.x - 34} 520h68`} stroke="#7b8698" strokeWidth="9" strokeLinecap="round" />
      {light > 0 && <circle cx={LAMP.x} cy={LAMP.y} r="42" fill="#ffe27a" opacity={0.4 * light} />}
      <circle cx={LAMP.x} cy={LAMP.y} r="14" fill={light > 0.3 ? '#fff6cf' : '#5b6578'} stroke={light > 0.3 ? '#ffc33d' : '#8a95a8'} strokeWidth="5" />
      {/* the ball */}
      <path d={`M${ball.x} -8V${ball.y - ball.r}`} stroke="#aeb7c6" strokeWidth="3" /><circle cx={ball.x} cy={ball.y} r={ball.r} fill={`url(#${id}b)`} stroke="#efe6fb" strokeWidth="2.5" strokeOpacity="0.55" />
      {/* the wall */}
      {[0, 1, 2, 3, 4].map((i) => {
        const y = i * 100
        const lit = light > 0.6
        const isDark = dark.includes(i)
        const mark = on.includes(i)
        const press = onTap ? { role: 'button', tabIndex: 0, 'aria-pressed': mark, className: 'cursor-pointer outline-none', onClick: () => onTap(i), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i) } } } : {}
        return (
          <g key={i} data-part={i + 1} aria-label={t(lang, `part ${i + 1} of the wall`, `partie ${i + 1} du mur`, `חלק ${i + 1} של הקיר`)} {...press}>
            <rect x={WALL} y={y + 2} width="140" height="96" rx="6" fill={lit ? (isDark ? '#141b2c' : '#fff3c4') : '#39455c'} stroke={lit ? '#ffffff' : '#7c8aa5'} strokeWidth="3" style={{ transition: 'fill .3s' }} />
            {mark && <rect x={WALL + 7} y={y + 9} width="126" height="82" rx="5" fill={lit ? 'none' : '#2f86d6'} fillOpacity="0.35" stroke={good ? '#8ddb5e' : '#4fb4ff'} strokeWidth="9" />}
            <text x={WALL + 70} y={y + 66} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="44" fontWeight="900" textAnchor="middle" fill={lit ? (isDark ? '#8fa0bf' : '#7a5a12') : '#dbe4f3'}>{i + 1}</text>
          </g>
        )
      })}
      {wrong != null && light > 0.95 && (() => { const r = rayTo(ball, wrong * 100 + 50); return <g key={wrong} className="animate-in fade-in duration-300"><path d={`M${LAMP.x} ${LAMP.y}L${r.x} ${r.y}`} stroke="#0b1220" strokeWidth="17" strokeLinecap="round" /><path d={`M${LAMP.x} ${LAMP.y}L${r.x} ${r.y}`} stroke="#ffe23d" strokeWidth="10" strokeLinecap="round" />{r.hit && <circle cx={r.x} cy={r.y} r="14" fill="#e0352b" stroke="#fff" strokeWidth="4" />}<rect x={WALL - 4} y={wrong * 100 - 2} width="148" height="104" rx="9" fill="none" stroke="#ff8a73" strokeWidth="8" /></g> })()}
      {told && <g className="animate-in fade-in duration-500">
        <Word x={212} y={390} size={38} lang={lang} fill="#ffc65c">{t(lang, 'rays', 'rayons', 'קרניים')}</Word><path d="M212 350L224 318" stroke="#ffc65c" strokeWidth="5" />
        <Word x={ball.x} y={ball.y + ball.r + 44} size={38} lang={lang} fill="#ffc65c">{t(lang, 'opaque', 'opaque', 'אטום')}</Word>
        <Word x={590} y={92} size={38} lang={lang} fill="#ffc65c">{t(lang, 'shadow', 'ombre', 'צל')}</Word>
      </g>}
    </svg>
  )
}
