// SCREEN 9. Four nights, four Moons, all with the dark part on the same side. On one night the Earth's
// shadow is on the Moon: the one with a round bite. A wrong Moon opens the view from space, with that
// Moon far from the shadow; the right one gets the rest of the shadow's round edge.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t, useBox } from '../../../../components/scenes/kit.js'
import { TOY, covered, worth } from '../../../../utils/eclipseMarks.js'
import { Caption, MoonPhase, Space } from '../bits.jsx'
import { moonPic, useKey } from '../pics.js'
import Toy from '../eclipse/Toy.jsx'

const stopFor = (lit) => (Math.acos(1 - 2 * lit) / (2 * Math.PI)) * TOY.stops
const SHADOW = 2.6 // the Earth's shadow, in Moons
const GAP = (() => { let [lo, hi] = [SHADOW - 1, SHADOW + 1]; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (covered(m, 1, SHADOW) > 0.4) lo = m; else hi = m } return lo })()
const MOONS = [{ id: 'thin', lit: 0.12 }, { id: 'bite', bite: true, stop: 18.6 }, { id: 'half', lit: 0.5 }, { id: 'nearly', lit: 0.84 }]
const VIEW = { tall: 800, drop: 0 }

export function Bite({ lang, done, onDone }) {
  const [pick, setPick] = useState(done ? 'bite' : null)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const told = pick === 'bite'
  const tap = (id) => {
    if (told) return
    setPick(id)
    if (id === 'bite') onDone(worth(misses.current, 2))
    else { misses.current += 1; setTried((l) => [...l, id]) }
  }
  const names = { thin: t(lang, 'a thin Moon', 'une Lune fine', 'ירח דק'), half: t(lang, 'a half Moon', 'une demi-Lune', 'חצי ירח'), nearly: t(lang, 'a nearly full Moon', 'une Lune presque pleine', 'ירח כמעט מלא'), bite: t(lang, 'a Moon with a round bite', 'une Lune avec une bouchée ronde', 'ירח עם ביס עגול') }
  const moon = MOONS.find((m) => m.id === pick)
  return (
    <Frame lang={lang} dark done={done || told} under={() => <Space />}
      ask={told ? t(lang, 'This round edge is the edge of the Earth’s shadow.', 'Ce bord rond est le bord de l’ombre de la Terre.', 'הקצה העגול הזה הוא הקצה של הצל של כדור הארץ.') : t(lang, 'Four nights. On one night the Moon is in the Earth’s shadow. Which one? Tap it.', 'Quatre nuits. Une nuit, la Lune est dans l’ombre de la Terre. Laquelle ? Touche-la.', 'ארבעה לילות. באחד מהם הירח בתוך הצל של כדור הארץ. באיזה? לחצו עליו.')}
      say={told ? { kind: 'good', text: t(lang, 'The other Moons are not in a shadow: we see more or less of the bright side.', 'Les autres Lunes ne sont pas dans une ombre : on voit plus ou moins du côté éclairé.', 'הירחים האחרים לא בתוך צל: רואים יותר או פחות מהצד המואר.') }
        : pick ? { kind: 'miss', text: t(lang, 'The Earth’s shadow does not touch this Moon. We see only a part of its bright side. Tap another.', 'L’ombre de la Terre ne touche pas cette Lune. On voit seulement une partie du côté éclairé. Touches-en une autre.', 'הצל של כדור הארץ לא נוגע בירח הזה. רואים רק חלק מהצד המואר שלו. לחצו על ירח אחר.') }
          : { kind: 'hint', text: t(lang, 'The Earth is a ball, so its shadow has a round edge.', 'La Terre est une boule : son ombre a un bord rond.', 'כדור הארץ עגול, ולכן לצל שלו יש קצה עגול.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        return (
          <div dir="ltr" className={`flex h-full gap-3 px-3 pb-3 pt-2 sm:gap-5 sm:px-6 sm:pb-5 ${upright ? 'flex-col' : 'flex-row'}`}>
            <div className={`grid gap-2 sm:gap-3 ${upright ? 'shrink-0 grid-cols-2' : 'min-w-0 flex-1 grid-cols-2 grid-rows-2'}`}>
              {MOONS.map((m) => {
                const right = told && m.id === 'bite'
                const wrong = tried.includes(m.id)
                return (
                  <button key={m.id} type="button" data-night={m.id} aria-label={names[m.id]} disabled={told || wrong} onClick={() => tap(m.id)}
                    className={`relative min-h-0 min-w-0 overflow-hidden rounded-3xl border-[5px] transition-colors ${upright ? 'aspect-[16/10]' : ''} ${right ? 'border-[#5fae2f]' : pick === m.id ? 'border-[#ff8a73]' : 'border-white/60 hover:border-[#4fb4ff]'} ${(wrong && pick !== m.id) || (told && !right) ? 'opacity-45' : ''}`} style={{ background: 'linear-gradient(#050914, #0d1736)' }}>
                    <svg viewBox="-60 -60 120 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">{m.bite ? <Bitten edge={right} /> : <MoonPhase r={46} lit={m.lit} dark={0.86} />}</svg>
                  </button>
                )
              })}
            </div>
            <div className={`relative min-h-0 overflow-hidden rounded-3xl border-4 ${upright ? 'flex-1' : 'w-[50%] shrink-0'} ${pick ? told ? 'border-[#5fae2f]' : 'border-[#ff8a73]' : 'border-dashed border-white/50'}`}>
              {moon ? <FromSpace key={moon.id} lang={lang} stop={moon.stop ?? stopFor(moon.lit)} /> : <span className="absolute inset-0 flex items-center justify-center text-7xl font-black text-white/35">?</span>}
              <Caption lang={lang}>{t(lang, 'from space · not to scale', 'vu de l’espace · pas à l’échelle', 'מהחלל · לא בקנה מידה')}</Caption>
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

/** The Moon with the Earth's shadow on it, 40 % in the dark. `edge`: the rest of the shadow's round edge. */
function Bitten({ edge }) {
  const id = useKey()
  const r = 46
  return (
    <g>
      <defs><clipPath id={`${id}m`}><circle r={r} /></clipPath><radialGradient id={`${id}s`}><stop offset="0.93" stopColor="#0c0a10" stopOpacity="0.95" /><stop offset="1" stopColor="#0c0a10" stopOpacity="0" /></radialGradient></defs>
      <g clipPath={`url(#${id}m)`}><image href={moonPic} x={-r} y={-r} width={r * 2} height={r * 2} style={{ filter: 'brightness(1.6)' }} /><circle cx={-GAP * r} r={SHADOW * r * 1.02} fill={`url(#${id}s)`} /></g>
      {edge && <circle cx={-GAP * r} r={SHADOW * r} fill="none" stroke="#8ddb5e" strokeWidth="2.6" strokeDasharray="6 4" className="animate-in fade-in duration-700" />}
    </g>
  )
}

/** The toy's own picture, without its people. */
function FromSpace({ lang, stop }) {
  const [ref, box] = useBox()
  return <div ref={ref} className="absolute inset-0">{box && box.h > 0 && <Toy box={box} view={VIEW} lang={lang} stop={stop} light={1} sunName={false} plain label={t(lang, 'The Sun, the Earth with its shadow, and this Moon', 'Le Soleil, la Terre avec son ombre et cette Lune', 'השמש, כדור הארץ עם הצל שלו והירח הזה')} />}</div>
}
