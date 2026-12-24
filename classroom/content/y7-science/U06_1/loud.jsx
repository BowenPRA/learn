// content/y7-science/U06_1/loud.jsx
// LOUD OR QUIET? The computer plays a real tone (330 vibrations a second) and
// the stage shows it: speaker, air and graph in step. One thing changes at a
// press, the loudness. The class shows the new wave with a hand first; then the
// taller wave leaves the speaker, travels to the ear, and the old one stays
// behind as a grey dashed line.
//
// The heights are to scale with the sound: "quiet" is sent to the speaker at 22%
// of "loud", and drawn at 22% of its height.
import { useEffect, useState } from 'react'
import { Play, Square, Volume1, Volume2 } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { SoundStage } from './stage.jsx'
import { FONT, INK, KEY, MUTED, GREEN } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { toneOn, toneOff, silence } from './sound.js'

const HZ = 330
const LEVELS = [0.22, 0.55, 1]
const SIZE = [44, 58, 74]

export function LoudOrQuiet({ lang = 'en', isDisplayMode: big = false }) {
  const [on, setOn] = useState(false)
  const [level, setLevel] = useState(0)
  const [before, setBefore] = useState(null)
  useEffect(() => silence, [])

  const start = () => { setOn(true); setLevel(0); setBefore(null); toneOn({ hz: HZ, amp: LEVELS[0] }) }
  const stop = () => { setOn(false); setBefore(null); toneOff() }
  const change = (step) => {
    setBefore({ amp: LEVELS[level], pitch: 1 })
    setLevel(level + step)
    toneOn({ hz: HZ, amp: LEVELS[level + step] })
  }

  const amp = on ? LEVELS[level] : 0
  const louder = before && LEVELS[level] > before.amp
  const middle = before && !louder ? t(lang, 'quieter', 'moins fort', 'שקט יותר') : t(lang, 'louder', 'plus fort', 'חזק יותר')
  const names = [t(lang, 'quiet', 'faible', 'שקט'), middle, t(lang, 'LOUD', 'FORT', 'חזק')]
  const name = on ? names[level] : t(lang, 'silence', 'silence', 'שקט גמור')
  const words = {
    amplitude: t(lang, 'amplitude', 'amplitude', 'משרעת'),
    middle: t(lang, 'middle line', 'le milieu', 'קו האמצע'),
    before: t(lang, 'before', 'avant', 'לפני'),
  }
  const said = !on
    ? t(lang, 'No sound. The air is still.', 'Pas de son. L’air ne bouge pas.', 'אין קול. האוויר לא זז.')
    : !before
      ? t(lang, 'Now louder. What will the wave do? Show me with your hand.', 'Maintenant, plus fort. Que fera l’onde ? Montre avec ta main.', 'עכשיו חזק יותר. מה יעשה הגל? הראו עם היד.')
      : louder
        ? t(lang, 'Louder: a taller wave. Still 4 waves.', 'Plus fort : une onde plus haute. Toujours 4 ondes.', 'חזק יותר: גל גבוה יותר. עדיין 4 גלים.')
        : t(lang, 'Quieter: a shorter wave. Still 4 waves.', 'Moins fort : une onde moins haute. Toujours 4 ondes.', 'שקט יותר: גל נמוך יותר. עדיין 4 גלים.')

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="min-h-0 w-full flex-1">
        <SoundStage lang={lang} amp={amp} before={before} showAmp={!!before} words={words}>
          <text x="126" y="336" fontFamily={FONT} fontSize={fit(name, 236, on ? SIZE[level] : 44)} fontWeight="900" fill={on ? KEY : MUTED} {...svgText(lang, 'middle')}>{name}</text>
          <text x="126" y="436" fontFamily={FONT} fontSize="60" fontWeight="900" fill={on ? INK : '#98a4b0'} textAnchor="middle">{on ? HZ : 0}</text>
          <text x="126" y="474" fontFamily={FONT} fontSize="27" fontWeight="700" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'vibrations', 'vibrations', 'רטיטות')}</text>
          <text x="126" y="506" fontFamily={FONT} fontSize="27" fontWeight="700" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'in 1 second', 'en 1 seconde', 'בשנייה אחת')}</text>
          {before && <text x="126" y="548" fontFamily={FONT} fontSize="27" fontWeight="900" fill={GREEN} {...svgText(lang, 'middle')}>{t(lang, 'the same', 'pareil', 'אותו דבר')}</text>}
        </SoundStage>
      </div>
      <div className="flex shrink-0 items-center gap-4">
        <div
          dir={lang === 'he' ? 'rtl' : undefined}
          className={`min-w-0 flex-1 rounded-xl px-5 py-2.5 text-start font-black leading-tight ${before ? 'bg-[#fdf1e3] text-[#a04a0e]' : 'bg-[#e8f1fa] text-[#134a85]'} ${big ? 'text-[clamp(1rem,1.75vw,2.1rem)]' : 'text-base lg:text-lg'}`}
        >
          {said}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {!on && <Btn big={big} tone="green" icon={Play} onClick={start}>{say(lang, t(lang, 'Play a quiet sound', 'Jouer un son faible', 'משמיעים צליל שקט'))}</Btn>}
          {on && level > 0 && <Btn big={big} tone="blue" icon={Volume1} onClick={() => change(-1)}>{say(lang, t(lang, 'Quieter', 'Moins fort', 'שקט יותר'))}</Btn>}
          {on && level < 2 && <Btn big={big} tone="orange" icon={Volume2} onClick={() => change(1)}>{say(lang, t(lang, 'Louder', 'Plus fort', 'חזק יותר'))}</Btn>}
          {on && <Btn big={big} tone="slate" icon={Square} onClick={stop}>{say(lang, t(lang, 'Stop', 'Arrêter', 'עצירה'))}</Btn>}
        </div>
      </div>
    </div>
  )
}
