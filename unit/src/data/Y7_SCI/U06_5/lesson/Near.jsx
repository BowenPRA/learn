// SCREEN 4. The Sun is 400 times wider than the Moon. Where must the Moon be to hide all of it? One
// line from the Sun to an eye with five dots; tap a dot and the Moon goes there. The two straight lines
// from the eye stop at the Moon or run past it, and a round window shows what the eye sees.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { NEAR, hidesAll, seen, worth } from '../../../../utils/eclipseMarks.js'
import { MoonBall, NotToScale, Space, SunBall, SunView, Word } from '../bits.jsx'
import { useGlide } from '../move.js'
import { Sight } from './views.jsx'

const EYE = 950 // where the eye is, across
const SUN_X = EYE - NEAR.far

export function Near({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 0 : null) // the dot tapped
  const [there, setThere] = useState(done) // the Moon has arrived
  const [d, move] = useGlide(done ? NEAR.dots[0] : NEAR.dots[4])
  const [told, setTold] = useState(done)
  const misses = useRef(0)
  const tap = (i) => {
    if (told || at === i) return
    setAt(i); setThere(false)
    move(NEAR.dots[i], at == null ? 0 : 0.9, () => {
      setThere(true)
      if (hidesAll(i)) { setTold(true); onDone(worth(misses.current, 2)) } else misses.current += 1
    })
  }
  const part = at != null ? Math.round(seen({ x: 0, y: 0 }, { x: -NEAR.far, y: 0, r: NEAR.sun }, { x: -NEAR.dots[at], y: 0, r: NEAR.moon }).cover * 100) : 0
  return (
    <Frame lang={lang} dark done={done || told} under={() => <Space />}
      ask={told ? t(lang, 'Small and near can hide big and far.', 'Petit et près peut cacher grand et loin.', 'קטן וקרוב יכול להסתיר גדול ורחוק.') : t(lang, 'The Sun is about 400 times wider than the Moon. Where must the Moon be to hide all of it? Tap a dot.', 'Le Soleil est environ 400 fois plus large que la Lune. Où doit être la Lune pour le cacher en entier ? Touche un point.', 'השמש רחבה מהירח בערך פי 400. איפה הירח צריך להיות כדי להסתיר את כולה? לחצו על נקודה.')}
      say={told ? { kind: 'good', text: t(lang, 'The Sun is 400 times wider, but also about 400 times further away. In the sky they look the same size.', 'Le Soleil est 400 fois plus large, mais aussi environ 400 fois plus loin. Dans le ciel, ils ont la même taille.', 'השמש רחבה פי 400, אבל גם רחוקה בערך פי 400. בשמיים הם נראים באותו גודל.') }
        : at != null && there ? { kind: 'miss', text: t(lang, `It hides only a small part: ${part}%. It is too far from the eye. Tap another dot.`, `Elle cache seulement une petite partie : ${part} %. Elle est trop loin de l’œil. Touche un autre point.`, `הוא מסתיר רק חלק קטן: ${part}%. הוא רחוק מדי מהעין. לחצו על נקודה אחרת.`) }
          : { kind: 'hint', text: t(lang, 'Tap a dot. The Moon goes there.', 'Touche un point. La Lune y va.', 'לחצו על נקודה. הירח הולך לשם.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        const W = 1040
        const H = upright ? (W * box.h) / box.w : Math.max(470, (W * box.h) / box.w)
        const R = upright ? Math.min(230, H * 0.2) : Math.min(118, H * 0.24)
        const line = upright ? H * 0.68 : H - 132
        const eyes = upright ? { x: W / 2, y: R + 96 } : { x: 560, y: R + 18 }
        const moon = { x: EYE - d, y: line, r: NEAR.moon }
        const sun = { x: SUN_X, y: line, r: NEAR.sun }
        const v = seen({ x: EYE, y: line }, sun, at == null ? { x: EYE - 1, y: line - 9999, r: 1 } : moon)
        return (
          <>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The big Sun on the left, an eye on the right, and five dots on the line between them', 'Le grand Soleil à gauche, un œil à droite et cinq points sur la ligne entre les deux', 'השמש הגדולה משמאל, עין מימין וחמש נקודות על הקו ביניהן')}>
              <SunBall {...sun} glow={1.5} />
              <text x={sun.x} y={line + 13} fontFamily="'Segoe UI', Inter, system-ui, sans-serif" fontSize="38" fontWeight="900" fill="#5a2f00" textAnchor="middle" direction={lang === 'he' ? 'rtl' : undefined}>{t(lang, 'Sun', 'Soleil', 'שמש')}</text>
              <path d={`M${SUN_X + 116} ${line}H${EYE - 30}`} stroke="#7f90b8" strokeWidth="3" strokeDasharray="3 11" strokeLinecap="round" />
              {at != null && <Sight from={{ x: EYE, y: line }} sun={sun} moon={moon} color={there && told ? '#ffe08a' : '#ffffff'} width={5} />}
              {NEAR.dots.map((x, i) => {
                const here = at === i
                return (
                  <g key={x} data-dot={i} role={told ? undefined : 'button'} tabIndex={told ? undefined : 0} aria-label={t(lang, `place ${5 - i} for the Moon`, `place ${5 - i} pour la Lune`, `מקום ${5 - i} לירח`)} className={told ? '' : 'cursor-pointer outline-none'} onClick={() => tap(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i) } }}>
                    <rect x={EYE - x - 58} y={line - 70} width="116" height="140" fill="transparent" />
                    {!told && !here && <><circle cx={EYE - x} cy={line} r="30" fill="#4fb4ff" fillOpacity="0.2" stroke="#4fb4ff" strokeWidth="4" className={at == null ? 'animate-pulse' : ''} /><circle cx={EYE - x} cy={line} r="9" fill="#ffffff" /></>}
                  </g>
                )
              })}
              {at != null && <><MoonBall {...moon} /><Word lang={lang} x={moon.x} y={line + 62} size={30}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word></>}
              <g transform={`translate(${EYE + 12} ${line})`}><path d="M-44 0Q0 -44 44 0Q0 44 -44 0Z" fill="#fff" stroke="#2b2b2b" strokeWidth="5" strokeLinejoin="round" /><circle cx="-13" r="16" fill="#1a5fa8" stroke="#2b2b2b" strokeWidth="4" /><circle cx="-18" r="7" fill="#111827" /></g>
              {/* what the eye sees */}
              <path d={`M${EYE - 4} ${line - 40}Q${EYE - 20} ${eyes.y} ${eyes.x + R + 16} ${eyes.y}`} fill="none" stroke="#9fb0d6" strokeWidth="4" strokeDasharray="4 11" strokeLinecap="round" />
              <g transform={`translate(${eyes.x} ${eyes.y}) scale(${R / 50})`}><SunView v={v} r={33} edge={told ? '#5fae2f' : '#ffffff'} /></g>
              <Word lang={lang} x={upright ? eyes.x : eyes.x - R - 22} y={upright ? eyes.y - R - 22 : eyes.y + 10} anchor={upright ? 'middle' : 'end'} size={upright ? 44 : 32}>{t(lang, 'what the eye sees', 'ce que l’œil voit', 'מה שהעין רואה')}</Word>
            </svg>
            <NotToScale lang={lang} className="bottom-2 left-4" />
          </>
        )
      }}
    </Frame>
  )
}
