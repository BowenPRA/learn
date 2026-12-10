// Question 11 — Drop Them. The paper's two tubes. Press Drop: in the tube of air the stone
// falls fast and the feather drifts down slowly; in the vacuum they fall side by side and
// land together. The arrows are the forces: weight down on each, air resistance up, big on
// the feather, tiny on the stone, and none at all in the vacuum. Then the four points that
// earn the marks, one a press, and the answer that earns none.
import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, ChevronRight, RotateCcw } from 'lucide-react'
import { Stage, Btn, FONT, INK, RED } from './ui.jsx'
import { t, t3, svgText, say } from './words.js'

const TOP = 70
const TEAL_LIGHT = '#1f9fbf' // air resistance
const BOTTOM = 468
const FALL = BOTTOM - TOP
// Seconds to the bottom: the stone (and both in the vacuum) 1.1 s; the feather in air 4 s.
const T_FAST = 1.1
const T_FEATHER = 4

const POINTS = [
  { tone: 'green', text: ['In air, the stone falls faster than the feather.', 'Dans l’air, la pierre tombe plus vite que la plume.', 'באוויר, האבן נופלת מהר יותר מהנוצה.'] },
  { tone: 'green', text: ['In the vacuum, they fall at the same speed and land together.', 'Dans le vide, elles tombent à la même vitesse et arrivent ensemble.', 'בוואקום, הן נופלות באותה מהירות ונוחתות יחד.'] },
  { tone: 'green', text: ['In air, the feather has much more air resistance than the stone.', 'Dans l’air, la plume subit beaucoup plus de résistance de l’air que la pierre.', 'באוויר, על הנוצה פועלת הרבה יותר התנגדות אוויר מאשר על האבן.'] },
  { tone: 'green', text: ['A vacuum has no air, so there is no air resistance. Only gravity pulls.', 'Le vide n’a pas d’air, donc pas de résistance de l’air. Seule la gravité tire.', 'בוואקום אין אוויר, אז אין התנגדות אוויר. רק כוח המשיכה מושך.'] },
  { tone: 'red', text: ['0 marks: "the stone is heavier, so it falls faster". In the vacuum it is still heavier, and they land together.', '0 point : « la pierre est plus lourde, donc elle tombe plus vite ». Dans le vide elle est toujours plus lourde, et elles arrivent ensemble.', '0 נקודות: "האבן כבדה יותר, אז היא נופלת מהר יותר". בוואקום היא עדיין כבדה יותר, והן נוחתות יחד.'] },
]

function Feather({ x, y, sway = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway})`}>
      <path d="M0 -40 C -18 -16, -16 24, 0 42 C 16 24, 18 -16, 0 -40 Z" fill="#d9dee3" stroke={INK} strokeWidth="2.5" />
      <line x1="0" y1="-50" x2="0" y2="52" stroke={INK} strokeWidth="3" />
    </g>
  )
}
const Stone = ({ x, y }) => <path d={`M${x - 15} ${y - 6} L ${x} ${y - 13} L ${x + 16} ${y - 5} L ${x + 14} ${y + 9} L ${x - 2} ${y + 13} L ${x - 16} ${y + 5} Z`} fill="#6f7479" stroke={INK} strokeWidth="2.5" />

function Force({ x, y, len, up, col }) {
  const y2 = up ? y - len : y + len
  const d = up ? -1 : 1
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y2 - d * 10} stroke={col} strokeWidth="6" strokeLinecap="round" />
      <path d={`M${x - 10} ${y2 - d * 14} L ${x} ${y2} L ${x + 10} ${y2 - d * 14} Z`} fill={col} />
    </g>
  )
}

export function DropThem({ lang = 'en' }) {
  const [time, setTime] = useState(0) // seconds since the drop
  const [running, setRunning] = useState(false)
  const [pts, setPts] = useState(0)
  const raf = useRef(0)
  useEffect(() => {
    if (!running) return undefined
    const start = performance.now() - time * 1000
    const tick = (now) => {
      const s = (now - start) / 1000
      setTime(Math.min(s, T_FEATHER + 0.2))
      if (s < T_FEATHER + 0.2) raf.current = requestAnimationFrame(tick)
      else setRunning(false)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [running]) // eslint-disable-line react-hooks/exhaustive-deps

  // Falling from rest: distance grows with the square of time; the feather in air drifts at a steady speed.
  const fast = (s) => TOP + FALL * Math.min(1, (s / T_FAST) ** 2)
  const slow = (s) => TOP + FALL * Math.min(1, s / T_FEATHER)
  const landed = time >= T_FEATHER
  const drop = () => { setTime(0); setPts(0); setRunning(true) }
  const sway = Math.sin(time * 5) * 18 * (time < T_FEATHER ? 1 : 0)

  const tube = (x, label) => (
    <g>
      <rect x={x} y={TOP - 50} width={150} height={BOTTOM - TOP + 80} fill="#f3f8fc" />
      <line x1={x} y1={TOP - 50} x2={x} y2={BOTTOM + 30} stroke={INK} strokeWidth="4" />
      <line x1={x + 150} y1={TOP - 50} x2={x + 150} y2={BOTTOM + 30} stroke={INK} strokeWidth="4" />
      <rect x={x - 16} y={TOP - 66} width={182} height={18} rx="4" fill="#c7ced4" stroke={INK} strokeWidth="3" />
      <rect x={x - 16} y={BOTTOM + 28} width={182} height={18} rx="4" fill="#c7ced4" stroke={INK} strokeWidth="3" />
      <text x={x + 75} y={BOTTOM + 84} fontFamily={FONT} fontSize="28" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{label}</text>
    </g>
  )

  const airF = slow(time)
  const airS = fast(time)
  const vac = fast(time)
  const moving = (y) => y < BOTTOM - 1

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-2 lg:gap-3">
        <div className="flex-1 min-h-0 min-w-0">
          <Stage w={760} h={600} label="a stone and a feather in air and in a vacuum">
            {tube(90, t(lang, 'air', 'air', 'אוויר'))}
            {tube(470, t(lang, 'vacuum', 'vide', 'ואקום'))}
            {/* in air */}
            <Feather x={130} y={airF} sway={sway} />
            <Stone x={202} y={airS} />
            {/* in the vacuum: side by side */}
            <Feather x={510} y={vac} />
            <Stone x={582} y={vac} />
            {/* the forces */}
            <Force x={150} y={airF + 12} len={46} up={false} col={RED} />
            {moving(airF) && <Force x={110} y={airF - 30} len={42} up col={TEAL_LIGHT} />}
            <Force x={222} y={airS + 12} len={66} up={false} col={RED} />
            {moving(airS) && time > 0 && <Force x={186} y={airS - 14} len={10} up col={TEAL_LIGHT} />}
            <Force x={530} y={vac + 12} len={46} up={false} col={RED} />
            <Force x={602} y={vac + 12} len={66} up={false} col={RED} />
            <g>
              <rect x={276} y={14} width={186} height={66} rx="10" fill="#ffffff" stroke="#d5dbe0" strokeWidth="2" />
              <line x1={290} y1={36} x2={316} y2={36} stroke={RED} strokeWidth="6" />
              <text x={324} y={43} fontFamily={FONT} fontSize="19" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'weight', 'poids', 'משקל')}</text>
              <line x1={290} y1={64} x2={316} y2={64} stroke={TEAL_LIGHT} strokeWidth="6" />
              <text x={324} y={71} fontFamily={FONT} fontSize="19" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'air resistance', 'résistance de l’air', 'התנגדות אוויר')}</text>
            </g>
          </Stage>
        </div>
        <div dir={lang === 'he' ? 'rtl' : undefined} className="lg:w-[40%] shrink-0 flex flex-col justify-center gap-1.5 overflow-y-auto">
          {POINTS.slice(0, pts).map((p, i) => (
            <p key={i} className={`rounded-xl border-2 px-3 py-1.5 text-sm lg:text-base font-bold ${p.tone === 'red' ? 'border-rose-300 bg-rose-50 text-rose-800' : 'border-[#3e8a1e]/50 bg-[#e9f6e2] text-[#2f6a16]'}`}>
              {p.tone === 'red' ? '✗ ' : '✓ '}{t3(lang, p.text)}
            </p>
          ))}
          {!pts && <p className="text-center text-sm lg:text-base font-bold text-slate-600">{landed ? t(lang, 'What did Mr Bowen see? Why?', 'Qu’a vu M. Bowen ? Pourquoi ?', 'מה מר בואן ראה? למה?') : t(lang, 'Press Drop.', 'Appuie sur Lâcher.', 'לחצו על להפיל.')}</p>}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Btn tone="orange" icon={running ? undefined : time ? RotateCcw : ArrowDownToLine} onClick={drop} disabled={running}>{say(lang, time ? t(lang, 'Drop again', 'Relâcher', 'להפיל שוב') : t(lang, 'Drop', 'Lâcher', 'להפיל'))}</Btn>
        <Btn tone="green" icon={ChevronRight} onClick={() => setPts((n) => Math.min(POINTS.length, n + 1))} disabled={!landed || pts >= POINTS.length}>{say(lang, t(lang, 'The mark points', 'Les points', 'מה נותן נקודות'))}</Btn>
      </div>
    </div>
  )
}

