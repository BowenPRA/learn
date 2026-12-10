/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 11 — Drop Them (a try kind that marks itself, try.jsx). The paper's two tubes.
// First the student predicts, in the left column (Aside): in the tube of air, which lands
// first? And in the vacuum? Then Drop: in air the stone falls fast and the feather drifts
// down; in the vacuum they fall side by side and land together. The predictions are marked
// once they land. The arrows are the forces while they fall: weight down on each, air
// resistance up (big on the feather, tiny on the stone, none in the vacuum). Nothing has
// air resistance until it moves, and the arrows go once they land. The next slide sorts the
// paper's sentences into what he observes and why.
import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, RotateCcw } from 'lucide-react'
import { Stage, Btn, FONT, INK, RED } from './ui.jsx'
import { Card, Mk, toneOf } from './try.jsx'
import { t, t3, svgText, say } from './words.js'

const TOP = 84
const AIR_R = '#1f9fbf' // air resistance
const BOTTOM = 468
const FALL = BOTTOM - TOP
const T_FAST = 1.1 // the stone in air, and both in the vacuum
const T_FEATHER = 4 // the feather in air

const CHOICES = [
  { val: 'stone', text: ['the stone', 'la pierre', 'האבן'] },
  { val: 'feather', text: ['the feather', 'la plume', 'הנוצה'] },
  { val: 'together', text: ['both together', 'les deux ensemble', 'שתיהן יחד'] },
]
const RIGHT = { air: 'stone', vac: 'together' }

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

function DropAside({ lang, value, set }) {
  const { air, vac, dropped, run } = value
  const row = (key, q) => (
    <div className="space-y-1.5">
      <p className="font-black text-[14px] lg:text-[15px] text-slate-800 dark:text-slate-100">{q}</p>
      <div className="flex flex-wrap gap-1.5">
        {CHOICES.map((c) => {
          const picked = value[key] === c.val
          const item = dropped && picked ? value[key] === RIGHT[key] : undefined
          return (
            <Card key={c.val} tone={picked ? toneOf(true, item) : dropped ? 'dim' : 'idle'} disabled={dropped} onClick={() => set({ ...value, [key]: c.val })}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[13px] lg:text-sm">
              {t3(lang, c.text)}{item != null && <Mk ok={item} />}
            </Card>
          )
        })}
      </div>
    </div>
  )
  return (
    <div className="flex flex-col gap-2.5">
      {row('air', t(lang, 'In the tube of air, which lands first?', 'Dans le tube d’air, laquelle arrive en premier ?', 'בצינור עם אוויר, מה נוחת ראשון?'))}
      {row('vac', t(lang, 'In the vacuum, which lands first?', 'Dans le vide, laquelle arrive en premier ?', 'בוואקום, מה נוחת ראשון?'))}
      <div>
        <Btn tone="orange" icon={run ? RotateCcw : ArrowDownToLine} disabled={!air || !vac} onClick={() => set((v) => ({ ...v, run: v.run + 1 }))}>
          {say(lang, run ? t(lang, 'Drop again', 'Relâcher', 'להפיל שוב') : t(lang, 'Drop them', 'Les lâcher', 'להפיל'))}
        </Btn>
      </div>
    </div>
  )
}

function DropPart({ lang, value, set }) {
  const [time, setTime] = useState(() => (value.dropped ? T_FEATHER + 0.2 : 0)) // seconds since the drop
  const [running, setRunning] = useState(false)
  const seen = useRef(value.run)
  const raf = useRef(0)
  const setRef = useRef(set)
  useEffect(() => { setRef.current = set })
  // A new press of Drop (the run count goes up) starts the fall; a revisit does not.
  useEffect(() => {
    if (value.run === seen.current) return undefined
    seen.current = value.run
    const start = performance.now()
    const tick = (now) => {
      const s = (now - start) / 1000
      setTime(Math.min(s, T_FEATHER + 0.2))
      setRunning(s < T_FEATHER + 0.2)
      if (s < T_FEATHER + 0.2) raf.current = requestAnimationFrame(tick)
      else setRef.current((v) => ({ ...v, dropped: true }))
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [value.run])

  const fast = (s) => TOP + FALL * Math.min(1, (s / T_FAST) ** 2) // from rest: distance grows with time squared
  const slow = (s) => TOP + FALL * Math.min(1, s / T_FEATHER) // the feather drifts at a steady speed
  const sway = running && time < T_FEATHER ? Math.sin(time * 5) * 18 : 0
  const airF = slow(time)
  const airS = fast(time)
  const vac = fast(time)
  const falling = (y) => running && time > 0 && y < BOTTOM - 1
  const atRest = !running && time === 0

  const tube = (x, label) => (
    <g>
      <rect x={x} y={TOP - 56} width={150} height={BOTTOM - TOP + 86} fill="#f3f8fc" />
      <line x1={x} y1={TOP - 56} x2={x} y2={BOTTOM + 30} stroke={INK} strokeWidth="4" />
      <line x1={x + 150} y1={TOP - 56} x2={x + 150} y2={BOTTOM + 30} stroke={INK} strokeWidth="4" />
      <rect x={x - 16} y={TOP - 72} width={182} height={18} rx="4" fill="#c7ced4" stroke={INK} strokeWidth="3" />
      <rect x={x - 16} y={BOTTOM + 28} width={182} height={18} rx="4" fill="#c7ced4" stroke={INK} strokeWidth="3" />
      <text x={x + 75} y={BOTTOM + 84} fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{label}</text>
    </g>
  )

  return (
    <div className="flex-1 min-h-0 flex items-center justify-center" dir="ltr">
      <Stage w={760} h={600} label="a stone and a feather in air and in a vacuum">
        {tube(90, t(lang, 'air', 'air', 'אוויר'))}
        {tube(470, t(lang, 'vacuum', 'vide', 'ואקום'))}
        <Feather x={130} y={airF} sway={sway} />
        <Stone x={202} y={airS} />
        <Feather x={510} y={vac} />
        <Stone x={582} y={vac} />
        {atRest && (
          <g>
            <text x={130} y={TOP + 82} fontFamily={FONT} fontSize="20" fontWeight="800" fill="#5b6770" {...svgText(lang, 'middle')}>{t(lang, 'feather', 'plume', 'נוצה')}</text>
            <text x={202} y={TOP + 42} fontFamily={FONT} fontSize="20" fontWeight="800" fill="#5b6770" {...svgText(lang, 'middle')}>{t(lang, 'stone', 'pierre', 'אבן')}</text>
          </g>
        )}
        {/* the forces, while they fall */}
        {falling(airF) && <Force x={150} y={airF + 12} len={46} up={false} col={RED} />}
        {falling(airF) && <Force x={110} y={airF - 30} len={42} up col={AIR_R} />}
        {falling(airS) && <Force x={222} y={airS + 12} len={66} up={false} col={RED} />}
        {falling(airS) && <Force x={186} y={airS - 14} len={12} up col={AIR_R} />}
        {falling(vac) && <Force x={530} y={vac + 12} len={46} up={false} col={RED} />}
        {falling(vac) && <Force x={602} y={vac + 12} len={66} up={false} col={RED} />}
        <g>
          <rect x={268} y={10} width={196} height={66} rx="10" fill="#ffffff" stroke="#d5dbe0" strokeWidth="2" />
          <line x1={282} y1={32} x2={308} y2={32} stroke={RED} strokeWidth="6" />
          <text x={316} y={39} fontFamily={FONT} fontSize="19" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'weight', 'poids', 'משקל')}</text>
          <line x1={282} y1={60} x2={308} y2={60} stroke={AIR_R} strokeWidth="6" />
          <text x={316} y={67} fontFamily={FONT} fontSize="19" fontWeight="800" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'air resistance', 'résistance de l’air', 'התנגדות אוויר')}</text>
        </g>
      </Stage>
    </div>
  )
}

export const DROP = {
  self: true,
  init: () => ({ air: null, vac: null, run: 0, dropped: false }),
  complete: (p, v) => v.dropped,
  mark: (p, v) => ({ ok: v.dropped, items: v.dropped ? { air: v.air === RIGHT.air, vac: v.vac === RIGHT.vac } : {} }),
  answer: () => ({ air: RIGHT.air, vac: RIGHT.vac, run: 0, dropped: true }),
  Comp: DropPart,
  Aside: DropAside,
}
