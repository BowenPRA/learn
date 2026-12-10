/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Questions 4 and 15 — Energy In, Energy Out. One energy-flow drawing: the device on the
// left, the energy in below it, a band to each energy out on the right.
//   ENERGY (a try kind, try.jsx): the slots the paper leaves empty are empty here too. The
//   student fills them from the paper's energy cards (tap a slot, then a card) or, for the
//   car, types the kinetic energy. Every band stays grey until its slot is filled; Check
//   marks each slot. The television (4 (a)), the car (4 (b)(i)), the splash (15 (a)).
//   EnergyPicture: the finished flow beside the next part's question (4 (b)(ii), 15 (b)).
//   Only once that part is answered do the thermal and sound energy drift off into the
//   surroundings: the dissipation the question asks about.
// A band's width is its joules where the question gives joules.
import { useState } from 'react'
import { Stage, FONT, INK, KEY, GREEN, RED } from './ui.jsx'
import { Card } from './try.jsx'
import { t, t3, svgText } from './words.js'

const C = {
  electrical: '#1a5fa8', light: '#a87d00', sound: '#7a3fb0', thermal: '#c0392b',
  chemical: '#c25e12', kinetic: '#3e8a1e',
}
const NAMES = {
  electrical: ['electrical energy', 'énergie électrique', 'אנרגיה חשמלית'],
  light: ['light energy', 'énergie lumineuse', 'אנרגיית אור'],
  sound: ['sound energy', 'énergie sonore', 'אנרגיית קול'],
  thermal: ['thermal energy', 'énergie thermique', 'אנרגיה תרמית'],
  chemical: ['chemical energy', 'énergie chimique', 'אנרגיה כימית'],
  kinetic: ['kinetic energy', 'énergie cinétique', 'אנרגיה קינטית'],
}

/** The three flows. A slot is an energy the student supplies; the rest are given. */
export const FLOWS = {
  tv: {
    device: 'tv', input: { slot: true }, outs: [{ slot: true }, { slot: true }, { slot: true }],
    bank: ['electrical', 'light', 'chemical', 'sound', 'kinetic', 'thermal'],
    right: { in: 'electrical', out: ['light', 'sound', 'thermal'] },
  },
  car: {
    device: 'car', input: { key: 'chemical', J: 100 },
    outs: [{ key: 'thermal', J: 70 }, { key: 'sound', J: 10 }, { key: 'kinetic', J: 20, number: true }],
    spread: ['thermal', 'sound'], right: { num: 20 },
  },
  splash: {
    device: 'splash', input: { key: 'kinetic' }, outs: [{ slot: true }, { slot: true }],
    bank: ['chemical', 'electrical', 'sound', 'thermal'], spread: ['sound', 'thermal'],
    right: { out: ['thermal', 'sound'] },
  },
}

const W = 960
const H = 340
const X0 = 240 // the input box's right edge, where the bands start
const X1 = 610 // the output boxes' left edge
const band = (a0, a1, b0, b1) => {
  const m = (X0 + X1) / 2
  return `M ${X0} ${a0} C ${m} ${a0}, ${m} ${b0}, ${X1} ${b0} L ${X1} ${b1} C ${m} ${b1}, ${m} ${a1}, ${X0} ${a1} Z`
}

function Device({ kind, x, y }) {
  if (kind === 'tv') {
    return (
      <g>
        <rect x={x - 62} y={y - 42} width={124} height={80} rx="7" fill="#2f3439" />
        <rect x={x - 54} y={y - 34} width={108} height={64} rx="3" fill="#e6f2fa" />
        <path d={`M${x - 54} ${y + 16} Q ${x - 14} ${y - 10}, ${x + 16} ${y + 8} T ${x + 54} ${y + 6} L ${x + 54} ${y + 30} L ${x - 54} ${y + 30} Z`} fill="#9fd08a" />
        <circle cx={x + 32} cy={y - 16} r="9" fill="#ffd34d" />
        <rect x={x - 14} y={y + 38} width={28} height={9} fill="#2f3439" />
        <path d={`M${x - 70} ${y + 30} C ${x - 96} ${y + 30}, ${x - 96} ${y + 48}, ${x - 104} ${y + 48}`} fill="none" stroke={INK} strokeWidth="3" />
      </g>
    )
  }
  if (kind === 'car') {
    return (
      <g>
        <path d={`M${x - 70} ${y + 18} L ${x - 70} ${y - 2} Q ${x - 64} ${y - 14}, ${x - 40} ${y - 16} L ${x - 24} ${y - 40} L ${x + 30} ${y - 40} L ${x + 48} ${y - 16} Q ${x + 70} ${y - 13}, ${x + 72} ${y + 3} L ${x + 72} ${y + 18} Z`} fill="#3d7fc1" stroke={INK} strokeWidth="3" />
        <path d={`M${x - 16} ${y - 34} L ${x + 24} ${y - 34} L ${x + 37} ${y - 18} L ${x - 27} ${y - 18} Z`} fill="#e6f2fa" />
        <circle cx={x - 37} cy={y + 20} r="14" fill={INK} /><circle cx={x - 37} cy={y + 20} r="5" fill="#c7ced4" />
        <circle cx={x + 40} cy={y + 20} r="14" fill={INK} /><circle cx={x + 40} cy={y + 20} r="5" fill="#c7ced4" />
      </g>
    )
  }
  // Mr Bowen going into the water feet last: the splash.
  return (
    <g>
      <rect x={x - 92} y={y + 10} width={184} height={36} rx="6" fill="#dcecf8" />
      <line x1={x - 92} y1={y + 10} x2={x + 92} y2={y + 10} stroke="#4a8fc4" strokeWidth="3" />
      {[-60, -35, -15, 15, 35, 60].map((a) => {
        const r = ((90 + a) * Math.PI) / 180
        return <line key={a} x1={x + Math.cos(r) * 26} y1={y + 6 - Math.sin(r) * 18} x2={x + Math.cos(r) * 62} y2={y + 6 - Math.sin(r) * 44} stroke="#4a8fc4" strokeWidth="5" strokeLinecap="round" />
      })}
      <path d={`M${x - 8} ${y + 10} L ${x - 22} ${y - 34}`} stroke="#e0b48a" strokeWidth="11" strokeLinecap="round" />
      <path d={`M${x + 6} ${y + 10} L ${x + 4} ${y - 38}`} stroke="#e0b48a" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx={x - 0} cy={y + 12} rx="22" ry="7" fill="#4a8fc4" />
    </g>
  )
}

/** Dots drifting out from a box and fading: energy spreading into the surroundings. */
// Drawn behind the boxes: the dots come out above and below a box and fade as they go.
function Spread({ y, h, color, seed }) {
  const dots = []
  // The same scatter every render: a fixed pseudo-random number for each dot and draw.
  const rnd = (i, k) => { const x = Math.sin(seed * 12.9898 + i * 78.233 + k * 37.719) * 43758.5453; return x - Math.floor(x) }
  for (let i = 0; i < 22; i++) {
    const sx = X1 + 30 + rnd(i, 1) * (W - 80 - X1)
    const up = rnd(i, 2) < 0.5
    const sy = y + h / 2
    const ey = Math.max(6, Math.min(H - 6, up ? y - 16 - rnd(i, 3) * 70 : y + h + 16 + rnd(i, 3) * 70))
    const ex = sx + (rnd(i, 4) - 0.5) * 80
    const dur = 1.8 + rnd(i, 5) * 1.6
    const begin = rnd(i, 6) * 2
    dots.push(
      <circle key={i} cx={sx} cy={sy} r={4 + rnd(i, 7) * 3} fill={color}>
        <animate attributeName="cx" from={sx} to={ex} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
        <animate attributeName="cy" from={sy} to={ey} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.95;0.7;0" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
      </circle>,
    )
  }
  return <g>{dots}</g>
}

/**
 * The flow. `value` = { in, out: [], num } fills the slots; `items` = the marks;
 * `active` = the slot being filled ('in' or an out index); `dots`: dissipation on.
 */
function Flow({ lang, flow, value, items, active, onSlot, dots }) {
  const joules = flow.input.J != null
  const hOf = (o) => (joules ? o.J * 1.8 : 58)
  const total = flow.outs.reduce((s, o) => s + hOf(o), 0)
  const boxH = (o) => Math.max(hOf(o), 52)
  const gap = 14
  const outTotal = flow.outs.reduce((s, o) => s + boxH(o), 0) + gap * (flow.outs.length - 1)
  const inTop = Math.max(150, H - 14 - total)
  const outTop = (H - outTotal) / 2
  const before = (i, f) => flow.outs.slice(0, i).reduce((s, o) => s + f(o), 0)
  const spans = flow.outs.map((o, i) => {
    const h = hOf(o)
    const a0 = inTop + before(i, hOf)
    const bTop = outTop + before(i, boxH) + gap * i
    return { o, i, a0, a1: a0 + h, box: bTop, bh: boxH(o), b0: bTop + (boxH(o) - h) / 2 }
  })
  const keyOfOut = (o, i) => (o.slot ? value.out[i] : o.key)
  const inKey = flow.input.slot ? value.in : flow.input.key
  const inName = inKey ? t3(lang, NAMES[inKey]) : ''
  const [w1, ...wRest] = inName.split(' ')
  const ring = (on, item) => (item === true ? GREEN : item === false ? RED : on ? KEY : null)

  return (
    <Stage w={W} h={H} label="energy in and out">
      <Device kind={flow.device} x={130} y={60} />
      <text x={130} y={140} fontFamily={FONT} fontSize="19" fontWeight="900" fill="#5b6770" {...svgText(lang, 'middle')}>{t(lang, 'energy in', 'énergie qui entre', 'אנרגיה נכנסת')}</text>
      <text x={X1 + 155} y={outTop - 8 < 18 ? 18 : outTop - 8} fontFamily={FONT} fontSize="19" fontWeight="900" fill="#5b6770" {...svgText(lang, 'middle')}>{t(lang, 'energy out', 'énergie qui sort', 'אנרגיה יוצאת')}</text>

      {spans.map(({ o, i, a0, a1, b0 }) => {
        const k = keyOfOut(o, i)
        const h = a1 - a0
        return <path key={`b${i}`} d={band(a0, a1, b0, b0 + h)} fill={k ? C[k] : '#e5e9ec'} opacity={k ? 0.75 : 1} stroke={k ? 'none' : '#c7ced4'} strokeWidth="2" strokeDasharray={k ? undefined : '8 6'} />
      })}

      {/* the energy in */}
      <g onClick={flow.input.slot ? () => onSlot('in') : undefined} style={{ cursor: flow.input.slot && onSlot ? 'pointer' : 'default' }}>
        <rect x={20} y={inTop} width={X0 - 20} height={total} rx="10" fill={inKey ? C[inKey] : '#f7f9fa'}
          stroke={ring(active === 'in', items?.in) || (inKey ? C[inKey] : '#9aa3aa')} strokeWidth={ring(active === 'in', items?.in) ? 6 : 3} strokeDasharray={inKey ? undefined : '9 7'} />
        {inKey ? (
          <g>
            <text x={130} y={inTop + total / 2 - (joules ? 14 : 4)} fontFamily={FONT} fontSize="24" fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{w1}</text>
            <text x={130} y={inTop + total / 2 + (joules ? 14 : 24)} fontFamily={FONT} fontSize="22" fontWeight="800" fill="#ffffff" {...svgText(lang, 'middle')}>{wRest.join(' ')}</text>
            {joules && <text x={130} y={inTop + total / 2 + 46} fontFamily={FONT} fontSize="26" fontWeight="900" fill="#ffffff" textAnchor="middle">{flow.input.J} J</text>}
          </g>
        ) : <text x={130} y={inTop + total / 2 + 14} fontFamily={FONT} fontSize="40" fontWeight="900" fill="#9aa3aa" textAnchor="middle">?</text>}
        {items?.in != null && <text x={X0 - 14} y={inTop + 30} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="end">{items.in ? '✓' : '✗'}</text>}
      </g>

      {dots && flow.spread && spans.filter(({ o, i }) => flow.spread.includes(keyOfOut(o, i))).map(({ box, bh, i }) => (
        <Spread key={`s${i}`} y={box} h={bh} color={C[keyOfOut(flow.outs[i], i)]} seed={(i + 3) * 977} />
      ))}

      {/* the energy out */}
      {spans.map(({ o, i, box, bh }) => {
        const k = keyOfOut(o, i)
        const item = o.number ? items?.num : items?.out?.[i]
        const st = ring(active === i, item)
        const shownJ = o.number ? (value.num ? value.num : '?') : o.J
        return (
          <g key={`o${i}`} onClick={o.slot ? () => onSlot(i) : undefined} style={{ cursor: o.slot && onSlot ? 'pointer' : 'default' }}>
            <rect x={X1} y={box} width={W - 20 - X1} height={bh} rx="10" fill={k ? C[k] : '#f7f9fa'}
              stroke={st || (k ? C[k] : '#9aa3aa')} strokeWidth={st ? 6 : 3} strokeDasharray={k ? undefined : '9 7'} />
            {k ? (
              <text x={X1 + 18} y={box + bh / 2 + 8} fontFamily={FONT} fontSize="24" fontWeight="900" fill="#ffffff" {...svgText(lang, 'start')}>{t3(lang, NAMES[k])}</text>
            ) : <text x={X1 + 165} y={box + bh / 2 + 12} fontFamily={FONT} fontSize="34" fontWeight="900" fill="#9aa3aa" textAnchor="middle">?</text>}
            {joules && <text x={W - 34} y={box + bh / 2 + 9} fontFamily={FONT} fontSize="25" fontWeight="900" fill="#ffffff" textAnchor="end">{shownJ} J</text>}
            {item != null && <text x={joules ? W - 112 : W - 34} y={box + bh / 2 + 10} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="end">{item ? '✓' : '✗'}</text>}
          </g>
        )
      })}
    </Stage>
  )
}

const answerOf = (flow) => ({
  in: flow.input.slot ? flow.right.in : null,
  out: flow.outs.map((o, i) => (o.slot ? flow.right.out[i] : null)),
  num: flow.right.num != null ? String(flow.right.num) : '',
})

function EnergyPart({ lang, part, value, set, mark, solved }) {
  const flow = FLOWS[part.flow]
  const locked = solved || mark?.ok
  const slots = [...(flow.input.slot ? ['in'] : []), ...flow.outs.map((o, i) => (o.slot ? i : null)).filter((x) => x != null)]
  const firstEmpty = () => slots.find((s) => (s === 'in' ? !value.in : !value.out[s]))
  const [active, setActive] = useState(() => firstEmpty() ?? null)
  const used = new Set([value.in, ...value.out].filter(Boolean))
  const filled = (s) => (s === 'in' ? value.in : value.out[s])
  const put = (k) => {
    if (active == null) return
    const next = { ...value, out: [...value.out] }
    // A card sits in one slot only: take it from wherever it was.
    if (next.in === k) next.in = null
    next.out = next.out.map((x) => (x === k ? null : x))
    if (active === 'in') next.in = k
    else next.out[active] = k
    set(next)
    const after = slots.find((s) => (s === 'in' ? !next.in : !next.out[s]))
    setActive(after ?? active)
  }
  const numberOut = flow.outs.find((o) => o.number)

  return (
    <div className="flex flex-col gap-2.5 min-h-0 flex-1">
      <div className="flex-1 min-h-0 max-h-[17rem]" dir="ltr">
        <Flow lang={lang} flow={flow} value={value} items={mark?.items} active={locked ? null : active}
          onSlot={locked ? null : (s) => setActive(s)} dots={false} />
      </div>
      {flow.bank && !locked && (
        <div className="flex flex-col gap-1.5">
          <p className="text-center text-xs lg:text-sm font-bold text-slate-500 dark:text-slate-400">
            {active != null && filled(active)
              ? t(lang, 'Tap another card to change it.', 'Touche une autre carte pour la changer.', 'לחצו על כרטיס אחר כדי להחליף.')
              : t(lang, 'Tap a card to fill the orange box. Tap a box to choose it.', 'Touche une carte pour remplir la case orange. Touche une case pour la choisir.', 'לחצו על כרטיס כדי למלא את התיבה הכתומה. לחצו על תיבה כדי לבחור בה.')}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {flow.bank.map((k) => (
              <Card key={k} tone={used.has(k) ? 'dim' : 'idle'} onClick={() => put(k)} className="flex items-center gap-2 px-3 py-1.5 text-[14px] lg:text-[15px]">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: C[k] }} />{t3(lang, NAMES[k])}
              </Card>
            ))}
          </div>
        </div>
      )}
      {numberOut && (
        <label dir={lang === 'he' ? 'rtl' : undefined} className="flex flex-wrap items-center justify-center gap-2 font-black text-base lg:text-lg text-slate-800 dark:text-slate-100">
          <span>{t3(lang, NAMES.kinetic)} =</span>
          <input type="text" inputMode="decimal" dir="ltr" disabled={locked} value={value.num}
            onChange={(e) => set({ ...value, num: e.target.value.replace(/[^0-9.,]/g, '').slice(0, 5) })}
            className={`w-24 rounded-xl border-2 border-b-4 px-3 py-1.5 text-center font-black text-lg bg-white text-slate-800 outline-none focus:border-[#1cb0f6] ${mark?.items?.num === true ? 'border-[#58a700] bg-[#d7ffb8]' : mark?.items?.num === false ? 'border-[#ea2b2b] bg-[#ffdfe0]' : 'border-slate-300'}`} />
          <span>J</span>
        </label>
      )}
    </div>
  )
}

export const ENERGY = {
  init: (p) => ({ in: null, out: FLOWS[p.flow].outs.map(() => null), num: '' }),
  complete: (p, v) => {
    const f = FLOWS[p.flow]
    return (!f.input.slot || !!v.in) && f.outs.every((o, i) => !o.slot || !!v.out[i]) && (f.right.num == null || v.num.trim() !== '')
  },
  mark: (p, v) => {
    const f = FLOWS[p.flow]
    const items = {}
    if (f.input.slot) items.in = v.in === f.right.in
    if (f.outs.some((o) => o.slot)) items.out = f.outs.map((o, i) => (o.slot ? f.right.out.includes(v.out[i]) : undefined))
    if (f.right.num != null) items.num = Number(v.num.replace(',', '.')) === f.right.num
    const ok = items.in !== false && (items.out || []).every((x) => x !== false) && items.num !== false
    return { ok, items }
  },
  answer: (p) => answerOf(FLOWS[p.flow]),
  Comp: EnergyPart,
}

/** The finished flow, as the picture beside the next part: dissipation once it is answered. */
export function energyPicture(name) {
  const flow = FLOWS[name]
  const Pic = ({ lang = 'en', solved = false }) => (
    <div className="w-full h-full max-h-[15rem]" dir="ltr">
      <Flow lang={lang} flow={flow} value={answerOf(flow)} items={null} active={null} onSlot={null} dots={solved} />
    </div>
  )
  return Pic
}
