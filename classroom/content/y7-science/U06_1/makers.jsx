// content/y7-science/U06_1/makers.jsx
// WHAT IS MOVING? — four things that make a sound (pages 193–194). Before each
// press the class says which PART moves. The press plays the sound through the
// speakers and sets that part shaking, slowed down so that an eye can see it:
//   a drum's skin · a guitar's string · a mosquito's wings · Mr Bowen's vocal cords
// After the fourth, the line at the bottom asks what all four have in common; the
// next slide names it (vibrate). Sounds: sound.js.
import { useEffect, useState } from 'react'
import { Volume2, RotateCcw, Repeat } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, KEY, TEAL, RULE, FONT, BLUE, bigDrum, strings, mosquito, cords } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { hit, pluck, buzz, sing, silence } from './sound.js'
import { useClock } from './clock.js'

const W = 345
const cell = (i) => 24 + i * (W + 24)
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

const THINGS = [
  { name: ['a drum', 'un tambour', 'תוף'], part: ['the skin', 'la peau', 'העור'], play: hit, speed: 17, far: 15 },
  { name: ['a guitar', 'une guitare', 'גיטרה'], part: ['a string', 'une corde', 'מיתר'], play: pluck, speed: 23, far: 13 },
  { name: ['a mosquito', 'un moustique', 'יתוש'], part: ['the wings', 'les ailes', 'הכנפיים'], play: buzz, speed: 34, far: 9 },
  { name: ['a voice', 'une voix', 'קול'], part: ['the vocal cords', 'les cordes vocales', 'מיתרי הקול'], play: sing, speed: 20, far: 8 },
]

function Thing({ i, x, move, on }) {
  const cx = x + W / 2
  if (i === 0) return <Pic svg={bigDrum(cx - 10, 226, 0.98, move)} />
  if (i === 1) return <Pic svg={strings(cx - 4, 210, 0.96, move)} />
  if (i === 2) return <Pic svg={mosquito(cx, 206, 1.1, move)} />
  const s = 0.88
  const bx = x + 104
  return (
    <g>
      <MrBowen x={bx} y={106} scale={s} handRight={[26, 84]} />
      {on && (
        <g>
          <path d={`M ${bx + 6} ${106 + 74 * s} L ${x + 172} 176 M ${bx + 6} ${106 + 84 * s} L ${x + 188} 262`} stroke={KEY} strokeWidth="3" />
          <Pic svg={cords(x + 246, 216, 0.9, move)} />
        </g>
      )}
    </g>
  )
}

export function WhatIsMoving({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0) // how many have been played
  const time = useClock(k > 0)
  useEffect(() => silence, [])
  const L = (three) => t(lang, ...three)
  const play = () => { THINGS[k].play(); setK(k + 1) }
  const line = k === 0
    ? t(lang, 'Which part of the drum moves when you hit it?', 'Quelle partie du tambour bouge quand on tape dessus ?', 'איזה חלק של התוף זז כשמכים בו?')
    : k < 4
      ? t(lang, `Next: ${THINGS[k].name[0]}. Which part moves?`, `Ensuite : ${THINGS[k].name[1]}. Quelle partie bouge ?`, `עכשיו: ${THINGS[k].name[2]}. איזה חלק זז?`)
      : t(lang, 'What is the same in all four?', 'Qu’est-ce qui est pareil dans les quatre ?', 'מה משותף לכל הארבעה?')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <defs>{THINGS.map((_, i) => <clipPath key={i} id={`moving-${i}`}><rect x={cell(i)} y="20" width={W} height="372" rx="18" /></clipPath>)}</defs>
          {THINGS.map((th, i) => {
            const x = cell(i)
            const on = i < k
            return (
              <g key={i}>
                <rect x={x} y="20" width={W} height="372" rx="18" fill={on ? '#fff8ef' : '#f7fafc'} stroke={on ? KEY : RULE} strokeWidth={i === k - 1 ? 7 : 4} />
                <g clipPath={`url(#moving-${i})`}><Thing i={i} x={x} on={on} move={on ? th.far * Math.sin(time * th.speed) : 0} /></g>
                <text x={x + W / 2} y="62" fontFamily={FONT} fontSize="32" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{L(th.name)}</text>
                {on && <text x={x + W / 2} y="376" fontFamily={FONT} fontSize={fit(L(th.part), W - 24, 34)} fontWeight="900" fill={KEY} stroke="#fff8ef" strokeWidth="8" paintOrder="stroke" {...svgText(lang, 'middle')}>{L(th.part)}</text>}
              </g>
            )
          })}
          <rect x="24" y="412" width="1452" height="88" rx="16" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <text x="750" y="468" fontFamily={FONT} fontSize={fit(line, 1390, 38)} fontWeight="900" fill={k === 4 ? BLUE : INK} {...svgText(lang, 'middle')}>{line}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="orange" icon={Volume2} disabled={k === 4} onClick={play}>{say(lang, t(lang, 'Play the sound', 'Écouter le son', 'השמעת הצליל'))}</Btn>
        <Btn big={big} tone="slate" icon={Repeat} disabled={k === 0} onClick={() => THINGS[k - 1].play()}>{say(lang, t(lang, 'Again', 'Réécouter', 'שוב'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
