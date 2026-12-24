// content/y7-science/U06_1/air.jsx
// ACROSS THE ROOM — how a sound gets from a speaker to an ear (page 194), one
// change a press:
//   0  the speaker is off: the air is even
//   1  one push: the push travels to the ear, particle to particle
//   2  it vibrates: push after push, so bunches travel to the ear
//   3  watch the red particles: each goes backwards and forwards and stays home
//   4  louder: every particle moves further
//
// THE PHYSICS. A particle whose home is x sits at x + A sin(φ), φ = ωt − kx, once
// the front of the wave (moving at c = ω/k) has reached it. The cone is the first
// particle: it moves with the same formula at its own x. A·k stays under 1, so no
// particle ever overtakes its neighbour. Air particles really also fly about at
// random; that is left out, and plan.js says so.
import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, TEAL, BLUE, RED, FONT, AIR, seeded, speaker, ear, arrow } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { beep, silence } from './sound.js'
import { useClock } from './clock.js'

const X0 = 262
const X1 = 1300
const Y0 = 96
const Y1 = 350
const LONG = 340 // one wave, in px
const PERIOD = 1.7 // seconds, slowed down a few hundred times
const C = LONG / PERIOD
const FAR = [0, 46, 30, 30, 48] // how far a particle moves from home, by state
const BAND = 13 // the width of one strip of shading
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

/** How far the particle whose home is x has moved, `time` seconds after the start. */
function moved(k, x, time) {
  if (k === 0) return 0
  const late = time - (x - X0) / C // how long ago the wave reached it
  if (late <= 0) return 0
  if (k === 1) {
    const u = (time % 7) - (x - X0) / C
    return u > 0 && u < 1.3 ? FAR[1] * Math.sin((Math.PI * u) / 1.3) ** 2 : 0
  }
  return FAR[k] * Math.sin((2 * Math.PI * late) / PERIOD)
}

/** How squeezed the air is around x just now: above 0 the particles are closer together. */
const squeezed = (k, x, time) => -(moved(k, x + 4, time) - moved(k, x - 4, time)) / 8

export function AcrossTheRoom({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [run, setRun] = useState(0)
  return <Room key={`${k}-${run}`} {...{ lang, big, k }} go={(n) => { setK(n); setRun(run + 1); if (n === 2 || n === 3) beep({ hz: 220, amp: 0.4, ms: 1500 }); if (n === 4) beep({ hz: 220, amp: 1, ms: 1500 }) }} />
}

function Room({ lang, big, k, go }) {
  const time = useClock(k > 0)
  useEffect(() => silence, [])
  const homes = useMemo(() => {
    const rnd = seeded(11)
    const list = []
    for (let i = 0; i < 58; i++) for (let j = 0; j < 9; j++) list.push([X0 + ((i + 0.5 + (rnd() - 0.5) * 0.6) / 58) * (X1 - X0), Y0 + ((j + 0.5 + (rnd() - 0.5) * 0.85) / 9) * (Y1 - Y0)])
    return list
  }, [])
  const dots = homes.map(([x, y]) => `M ${(x + moved(k, x, time)).toFixed(1)} ${y.toFixed(1)} h 0.01`).join(' ')
  const reds = [[480, 170], [760, 262], [1060, 190]]
  const strips = useMemo(() => Array.from({ length: Math.floor((X1 - X0) / BAND) }, (_, i) => X0 + (i + 0.5) * BAND), [])
  const reach = FAR[k] + 12
  const heard = k > 0 && Math.abs(moved(k, X1 - 10, time)) > 6
  const line = [
    t(lang, 'The speaker pushes once. What happens to the air?', 'Le haut-parleur pousse une fois. Que fait l’air ?', 'הרמקול דוחף פעם אחת. מה קורה לאוויר?'),
    t(lang, 'The push travels. Now the speaker vibrates: push, push, push…', 'La poussée voyage. Maintenant il vibre : pousse, pousse, pousse…', 'הדחיפה נעה. עכשיו הרמקול רוטט: דחיפה, דחיפה, דחיפה…'),
    t(lang, 'The bunches travel to the ear. Do the particles go to the ear too?', 'Les groupes vont jusqu’à l’oreille. Et les particules ?', 'הצפיפויות מגיעות לאוזן. האם גם החלקיקים מגיעים לאוזן?'),
    t(lang, 'No! Each one moves backwards and forwards. What if it is louder?', 'Non ! Chacune va d’avant en arrière. Et si le son est plus fort ?', 'לא! כל אחד זז קדימה ואחורה. ומה אם הצליל חזק יותר?'),
    t(lang, 'Louder: every particle moves further.', 'Plus fort : chaque particule bouge plus loin.', 'חזק יותר: כל חלקיק זז רחוק יותר.'),
  ][k]
  const press = [
    t(lang, 'One push', 'Une poussée', 'דחיפה אחת'),
    t(lang, 'Vibrate', 'Vibrer', 'רטט'),
    t(lang, 'Watch the red ones', 'Regarde les rouges', 'הסתכלו על האדומים'),
    t(lang, 'Louder', 'Plus fort', 'חזק יותר'),
    t(lang, 'Louder', 'Plus fort', 'חזק יותר'),
  ][k]
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <rect x={X0 - 40} y={Y0 - 14} width={X1 - X0 + 60} height={Y1 - Y0 + 28} rx="16" fill="#f2f8fb" />
          {k > 0 && strips.map((x) => {
            const dark = Math.max(0, squeezed(k, x, time))
            return dark > 0.04 && <rect key={x} x={x - BAND / 2} y={Y0 - 14} width={BAND + 0.6} height={Y1 - Y0 + 28} fill="#5fa8d3" opacity={Math.min(0.62, dark * 0.8)} />
          })}
          <path d={dots} stroke={AIR} strokeWidth="11" strokeLinecap="round" fill="none" opacity={k >= 3 ? 0.4 : 0.9} />
          {k >= 3 && reds.map(([x, y]) => (
            <g key={x}>
              <path d={`M ${x - reach} ${y + 28} H ${x + reach} M ${x - reach + 13} ${y + 19} L ${x - reach - 2} ${y + 28} L ${x - reach + 13} ${y + 37} M ${x + reach - 13} ${y + 19} L ${x + reach + 2} ${y + 28} L ${x + reach - 13} ${y + 37}`} fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={x + moved(k, x, time)} cy={y} r="13" fill={RED} stroke={INK} strokeWidth="3" />
            </g>
          ))}
          <Pic svg={speaker(136, 223, 1.12, moved(k, X0, time) * 0.62)} />
          <Pic svg={ear(1404, 223, 1.08)} />
          {heard && <path d="M 1318 150 l -20 -16 M 1310 223 h -24 M 1318 296 l -20 16" stroke={KEY} strokeWidth="7" strokeLinecap="round" />}
          {k >= 2 && <Pic svg={arrow(480, 46, 1080, 46, BLUE, 7, 26)} />}
          {k >= 2 && <text x="780" y="34" fontFamily={FONT} fontSize="27" fontWeight="900" fill={BLUE} {...svgText(lang, 'middle')}>{t(lang, 'the sound wave goes this way', 'l’onde sonore va par là', 'גל הקול נע לכאן')}</text>}
          <rect x="30" y="396" width="1440" height="100" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <text x="750" y="458" fontFamily={FONT} fontSize={fit(line, 1380, 37)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{line}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => go(k - 1)}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === 4} onClick={() => go(k + 1)}>{say(lang, press)}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => go(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
