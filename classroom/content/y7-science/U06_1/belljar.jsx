// content/y7-science/U06_1/belljar.jsx
// THE BELL IN THE JAR — the book's demonstration (page 197), heard through the
// classroom speakers. The class predicts before every press:
//   0  the bell is off        1  it rings: loud
//   2  half the air is out    3  nearly all of it is out
//   4  a vacuum: the hammer still hits the bell, and there is no sound
//   5  the air is let back in: loud again
// The ringing really gets quieter with each press (sound.js) while the bell on
// the screen never slows down. That is the point: the vibration is still there;
// what has gone is the air to carry it.
import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, KEY, TEAL, MUTED, GREEN, RED, FONT, AIR, WOOD, WOOD_DARK, seeded, jar, electricBell } from './art.js'
import { t, svgText, say, fit } from './words.js'
import { bell, bellOff, silence } from './sound.js'
import { useClock } from './clock.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />
const JX = 560
const BENCH = 400
const LOUD = [0, 1, 0.4, 0.13, 0, 1]
const AIRS = [84, 84, 38, 12, 0, 84]
const BARS = [0, 5, 3, 1, 0, 5]

export function BellJar({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const time = useClock(k > 0)
  useEffect(() => silence, [])
  useEffect(() => { if (k > 0) bell({ amp: LOUD[k] }); else bellOff() }, [k])
  const air = useMemo(() => {
    const rnd = seeded(23)
    const list = []
    while (list.length < 84) {
      const x = JX - 116 + rnd() * 232
      const y = BENCH - 14 - rnd() * 290
      const top = Math.abs(x - JX) > 70 && y < BENCH - 240
      const onBell = Math.abs(x - JX) < 76 && y > BENCH - 232 && y < BENCH - 60
      if (!top && !onBell && !list.some(([a, b]) => Math.hypot(a - x, b - y) < 15)) list.push([x, y, rnd() * 6])
    }
    return list
  }, [])
  const swing = k > 0 ? 13 * Math.sin(time * 40) : 0
  const lines = [
    t(lang, 'Air is in the jar. Will you hear the bell?', 'Il y a de l’air dans la cloche. Vas-tu l’entendre ?', 'יש אוויר בכלי. האם תשמעו את הפעמון?'),
    t(lang, 'Yes. Now we pump out half of the air. Louder or quieter?', 'Oui. On enlève la moitié de l’air. Plus fort ou moins fort ?', 'כן. עכשיו שואבים חצי מהאוויר. חזק יותר או שקט יותר?'),
    t(lang, 'Quieter. We pump out more air…', 'Moins fort. On enlève encore de l’air…', 'שקט יותר. שואבים עוד אוויר…'),
    t(lang, 'Very quiet. And with no air at all?', 'Très faible. Et sans air du tout ?', 'שקט מאוד. ובלי אוויר בכלל?'),
    t(lang, 'Silence! The bell still vibrates. Why can’t you hear it?', 'Silence ! La sonnette vibre encore. Pourquoi ne l’entends-tu pas ?', 'שקט! הפעמון עדיין רוטט. למה לא שומעים אותו?'),
    t(lang, 'The air is back. The particles carry the sound again.', 'L’air est revenu. Les particules transportent le son.', 'האוויר חזר. החלקיקים שוב נושאים את הקול.'),
  ]
  const press = [
    t(lang, 'Ring the bell', 'Faire sonner', 'צלצול'), t(lang, 'Pump out air', 'Enlever de l’air', 'שאיבת אוויר'), t(lang, 'Pump out air', 'Enlever de l’air', 'שאיבת אוויר'),
    t(lang, 'Pump it all out', 'Tout enlever', 'שאיבת כל האוויר'), t(lang, 'Let the air in', 'Remettre l’air', 'החזרת האוויר'), t(lang, 'Let the air in', 'Remettre l’air', 'החזרת האוויר'),
  ][k]
  const loud = t(lang, 'What you hear', 'Ce que tu entends', 'מה שומעים')
  const see = t(lang, 'What you see', 'Ce que tu vois', 'מה רואים')
  const seen = k === 0 ? t(lang, 'the bell is still', 'elle est immobile', 'הפעמון לא זז') : t(lang, 'the bell vibrates', 'elle vibre', 'הפעמון רוטט')
  const airWord = k === 4 ? t(lang, 'a vacuum: no air', 'le vide : pas d’air', 'ריק: אין אוויר') : t(lang, 'air', 'de l’air', 'אוויר')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {/* the bench, the plate and the pump */}
          <rect x="60" y={BENCH + 14} width="900" height="20" rx="4" fill={WOOD} stroke={INK} strokeWidth="4" />
          <path d={`M 236 ${BENCH - 26} H 372 Q 392 ${BENCH - 26} 400 ${BENCH + 2} H ${JX - 140}`} fill="none" stroke={INK} strokeWidth="18" strokeLinejoin="round" />
          <path d={`M 236 ${BENCH - 26} H 372 Q 392 ${BENCH - 26} 400 ${BENCH + 2} H ${JX - 140}`} fill="none" stroke={WOOD_DARK} strokeWidth="10" strokeLinejoin="round" />
          <rect x="106" y={BENCH - 92} width="136" height="104" rx="12" fill="#c9d2da" stroke={INK} strokeWidth="4.5" />
          <circle cx="174" cy={BENCH - 40} r="30" fill={k >= 1 && k <= 4 ? '#f7c37a' : '#eef2f5'} stroke={INK} strokeWidth="4" />
          <path d={`M 174 ${BENCH - 40} L ${174 + 22 * Math.sin((BARS[k] / 5) * 2 - 1)} ${BENCH - 40 - 22 * Math.cos((BARS[k] / 5) * 2 - 1)}`} stroke={RED} strokeWidth="5" strokeLinecap="round" />
          <text x="174" y={BENCH - 112} fontFamily={FONT} fontSize="28" fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'pump', 'pompe', 'משאבה')}</text>
          <Pic svg={jar(JX, BENCH + 2, 1)} />
          <path d={`M ${JX} 60 V ${BENCH - 224}`} stroke={RED} strokeWidth="5" />
          <Pic svg={electricBell(JX, BENCH - 140, 1.08, swing)} />
          {air.slice(0, AIRS[k]).map(([x, y, p], i) => <circle key={i} cx={x + (k > 0 ? 4 * Math.sin(time * 9 + p) : 0)} cy={y} r="6" fill={AIR} />)}
          <rect x={JX - 158} y={BENCH - 2} width="316" height="18" rx="6" fill="#7b8792" stroke={INK} strokeWidth="4" />
          <line x1={JX + 126} y1="150" x2={JX + 176} y2="126" stroke={KEY} strokeWidth="3" />
          <text x={JX + 184} y="134" fontFamily={FONT} fontSize="28" fontWeight="900" fill={k === 4 ? RED : KEY} {...svgText(lang)}>{airWord}</text>
          {/* Mr Bowen listens */}
          <clipPath id="behind-bench"><rect x="730" y="0" width="260" height={BENCH + 24} /></clipPath>
          <g clipPath="url(#behind-bench)"><MrBowen x={850} y={BENCH + 14 - 268 * 0.92 + 92} scale={0.92} mood={k === 4 ? 'dizzy' : 'happy'} handLeft={[-46, 42]} /></g>
          <rect x="730" y={BENCH + 14} width="230" height="20" fill={WOOD} stroke={INK} strokeWidth="4" />
          <rect x="60" y={BENCH + 16} width="896" height="16" fill={WOOD} />
          {/* hear and see */}
          <rect x="1010" y="30" width="460" height="168" rx="16" fill="#fff8ef" stroke={KEY} strokeWidth="4" />
          <text x="1240" y="74" fontFamily={FONT} fontSize="30" fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{loud}</text>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1052 + i * 78} y={162 - (i + 1) * 14} width="62" height={14 + i * 14} rx="6" fill={i < BARS[k] ? KEY : '#f0e2d2'} />)}
          <rect x="1010" y="220" width="460" height="168" rx="16" fill="#eef8e6" stroke={GREEN} strokeWidth="4" />
          <text x="1240" y="264" fontFamily={FONT} fontSize="30" fontWeight="900" fill={GREEN} {...svgText(lang, 'middle')}>{see}</text>
          <text x="1240" y="334" fontFamily={FONT} fontSize={fit(seen, 420, 36)} fontWeight="900" fill={k === 0 ? MUTED : INK} {...svgText(lang, 'middle')}>{seen}</text>
          <rect x="24" y="446" width="1452" height="66" rx="14" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <text x="750" y="491" fontFamily={FONT} fontSize={fit(lines[k], 1390, 34)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{lines[k]}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK(k - 1)}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === 5} onClick={() => setK(k + 1)}>{say(lang, press)}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
