// Questions 4 and 15 — Energy In, Energy Out. One energy-flow drawing for three uses: the
// television (4 (a): electrical in; light, sound and thermal out), the car (4 (b): 100 J of
// chemical energy, 70 J thermal, 10 J sound, and the kinetic energy worked out from them),
// and the splash (15: Mr Bowen's moving energy into sound and thermal energy). Each press
// adds one output; a band's width is its joules where the question gives joules. The last
// press of the car and the splash shows the thermal and sound energy spreading out into the
// surroundings: dissipated.
import { useState } from 'react'
import { Stage, StepBar, Say, FONT, INK } from './ui.jsx'
import { t3, svgText, ltr } from './words.js'

const C = {
  electrical: '#1a5fa8', light: '#d9a400', sound: '#7a3fb0', thermal: '#c0392b',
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

const CONFIGS = {
  tv: {
    device: 'tv', input: { key: 'electrical' },
    outputs: [{ key: 'light' }, { key: 'sound' }, { key: 'thermal' }],
    says: [
      ['The TV takes in electrical energy from the socket. What comes out?', 'La télé reçoit de l’énergie électrique de la prise. Qu’est-ce qui sort ?', 'הטלוויזיה מקבלת אנרגיה חשמלית מהשקע. מה יוצא ממנה?'],
      ['The picture: light energy.', 'L’image : de l’énergie lumineuse.', 'התמונה: אנרגיית אור.'],
      ['The speakers: sound energy.', 'Les haut-parleurs : de l’énergie sonore.', 'הרמקולים: אנרגיית קול.'],
      ['It gets warm: thermal energy. All four boxes for the mark.', 'Elle chauffe : de l’énergie thermique. Les quatre cases pour le point.', 'היא מתחממת: אנרגיה תרמית. כל ארבע התיבות בשביל הנקודה.'],
    ],
  },
  car: {
    device: 'car', input: { key: 'chemical', J: 100 },
    outputs: [{ key: 'thermal', J: 70 }, { key: 'sound', J: 10 }, { key: 'kinetic', J: 20, find: true }],
    spread: ['thermal', 'sound'],
    says: [
      ['100 J of chemical energy goes in. It all comes out as thermal, sound and kinetic energy only.', '100 J d’énergie chimique entrent. Tout ressort en énergie thermique, sonore et cinétique seulement.', '100 J של אנרגיה כימית נכנסים. הכול יוצא כאנרגיה תרמית, קול ואנרגיה קינטית בלבד.'],
      ['70 J becomes thermal energy.', '70 J deviennent de l’énergie thermique.', '70 J הופכים לאנרגיה תרמית.'],
      ['10 J becomes sound energy.', '10 J deviennent de l’énergie sonore.', '10 J הופכים לאנרגיית קול.'],
      ['The rest is kinetic: 100 − 70 − 10 = 20 J.', 'Le reste est cinétique : 100 − 70 − 10 = 20 J.', `השאר קינטית: ${ltr('100 − 70 − 10 = 20 J')}.`],
      ['The thermal and sound energy spread out into the air around the car: they are dissipated.', 'L’énergie thermique et sonore se disperse dans l’air autour de la voiture : elle est dissipée.', 'האנרגיה התרמית ואנרגיית הקול מתפזרות לאוויר סביב המכונית: הן מתבזבזות.'],
    ],
  },
  splash: {
    device: 'splash', input: { key: 'kinetic' },
    outputs: [{ key: 'sound' }, { key: 'thermal' }],
    spread: ['sound', 'thermal'],
    says: [
      ['Mr Bowen hits the water moving fast. Where does his energy go?', 'M. Bowen touche l’eau à grande vitesse. Où va son énergie ?', 'מר בואן פוגע במים במהירות. לאן הולכת האנרגיה שלו?'],
      ['SPLASH! You hear it: sound energy.', 'PLOUF ! On l’entend : de l’énergie sonore.', 'שפלאש! שומעים את זה: אנרגיית קול.'],
      ['The water warms up a tiny bit: thermal energy.', 'L’eau se réchauffe un tout petit peu : de l’énergie thermique.', 'המים מתחממים טיפה: אנרגיה תרמית.'],
      ['Both spread out into the water and the air, where they are no use: the energy dissipates.', 'Les deux se dispersent dans l’eau et l’air, où elles ne servent plus : l’énergie se dissipe.', 'שתיהן מתפזרות למים ולאוויר, שם הן כבר לא שימושיות: האנרגיה מתבזבזת.'],
    ],
  },
}

const X0 = 210 // where the bands start (the input box's right edge)
const X1 = 640 // where they end (the output boxes' left edge)
const band = (a0, a1, b0, b1) => {
  const m = (X0 + X1) / 2
  return `M ${X0} ${a0} C ${m} ${a0}, ${m} ${b0}, ${X1} ${b0} L ${X1} ${b1} C ${m} ${b1}, ${m} ${a1}, ${X0} ${a1} Z`
}

/** A small picture of the device on the input box. */
function Device({ kind, x, y }) {
  if (kind === 'tv') {
    return (
      <g>
        <rect x={x - 46} y={y - 32} width={92} height={60} rx="6" fill="#2f3439" />
        <rect x={x - 40} y={y - 26} width={80} height={48} rx="3" fill="#e6f2fa" />
        <path d={`M${x - 40} ${y + 12} Q ${x - 10} ${y - 8}, ${x + 12} ${y + 6} T ${x + 40} ${y + 4} L ${x + 40} ${y + 22} L ${x - 40} ${y + 22} Z`} fill="#9fd08a" />
        <rect x={x - 12} y={y + 28} width={24} height={8} fill="#2f3439" />
      </g>
    )
  }
  if (kind === 'car') {
    return (
      <g>
        <path d={`M${x - 52} ${y + 14} L ${x - 52} ${y - 2} Q ${x - 48} ${y - 10}, ${x - 30} ${y - 12} L ${x - 18} ${y - 30} L ${x + 22} ${y - 30} L ${x + 36} ${y - 12} Q ${x + 52} ${y - 10}, ${x + 54} ${y + 2} L ${x + 54} ${y + 14} Z`} fill="#3d7fc1" stroke={INK} strokeWidth="2.5" />
        <path d={`M${x - 12} ${y - 25} L ${x + 18} ${y - 25} L ${x + 28} ${y - 13} L ${x - 20} ${y - 13} Z`} fill="#e6f2fa" />
        <circle cx={x - 28} cy={y + 16} r="11" fill={INK} /><circle cx={x + 30} cy={y + 16} r="11" fill={INK} />
      </g>
    )
  }
  return (
    <g>
      <rect x={x - 54} y={y + 4} width={108} height={26} rx="4" fill="#dcecf8" />
      {[-40, -20, 0, 20, 40].map((dx, i) => <line key={i} x1={x + dx * 0.4} y1={y} x2={x + dx} y2={y - 26 + Math.abs(dx) * 0.3} stroke="#4a8fc4" strokeWidth="5" strokeLinecap="round" />)}
      <ellipse cx={x} cy={y + 4} rx="34" ry="7" fill="#4a8fc4" />
    </g>
  )
}

/** Dots drifting out from a box and fading: energy spreading into the surroundings. */
function Spread({ y, h, color, seed }) {
  const dots = []
  let r = seed
  const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280 }
  for (let i = 0; i < 22; i++) {
    const sy = y + rnd() * h
    const ang = rnd() * Math.PI * 2
    const dist = 90 + rnd() * 170
    const dur = 1.6 + rnd() * 1.6
    const begin = rnd() * 2
    const ex = Math.max(650, Math.min(952, 900 + Math.cos(ang) * dist * 0.5))
    const ey = Math.max(12, Math.min(588, sy + Math.sin(ang) * dist))
    dots.push(
      <circle key={i} cx={900} cy={sy} r={4 + rnd() * 3} fill={color}>
        <animate attributeName="cx" from={880} to={ex} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
        <animate attributeName="cy" from={sy} to={ey} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.95;0.6;0" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
      </circle>,
    )
  }
  return <g>{dots}</g>
}

function EnergyFlow({ lang, cfg }) {
  const [k, setK] = useState(0)
  const n = cfg.outputs.length + 1 + (cfg.spread ? 1 : 0)
  const outsShown = Math.min(k, cfg.outputs.length)
  const spreading = cfg.spread && k === n - 1
  const joules = cfg.input.J != null
  // A band's height: its joules (3.4 px a joule) or one share each.
  const hOf = (o) => (joules ? o.J * 3.4 : 92)
  const total = cfg.outputs.reduce((s, o) => s + hOf(o), 0)
  const gap = 34
  const outTotal = total + gap * (cfg.outputs.length - 1)
  const inTop = 300 - total / 2
  const outTop = 300 - outTotal / 2
  // Each band's top and bottom on the left (stacked) and on the right (with gaps).
  const spans = cfg.outputs.map((o, i) => {
    const before = cfg.outputs.slice(0, i).reduce((s, p) => s + hOf(p), 0)
    const h = hOf(o)
    const a = inTop + before
    const b = outTop + before + gap * i
    return { o, a0: a, a1: a + h, b0: b, b1: b + h }
  })
  const inName = t3(lang, NAMES[cfg.input.key])

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0">
        <Stage label="energy in and out">
          {/* the input */}
          <rect x={30} y={inTop - 120} width={180} height={total + 120} rx="14" fill="#f4f6f8" stroke={INK} strokeWidth="2.5" />
          <Device kind={cfg.device} x={120} y={inTop - 66} />
          <rect x={30} y={inTop} width={180} height={total} fill={C[cfg.input.key]} opacity="0.9" />
          <text x={120} y={inTop + total / 2 - (joules ? 8 : 0)} fontFamily={FONT} fontSize="21" fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{inName.split(' ')[0]}</text>
          <text x={120} y={inTop + total / 2 + 18 - (joules ? 8 : 0)} fontFamily={FONT} fontSize="18" fontWeight="800" fill="#ffffff" {...svgText(lang, 'middle')}>{inName.split(' ').slice(1).join(' ')}</text>
          {joules && <text x={120} y={inTop + total / 2 + 40} fontFamily={FONT} fontSize="24" fontWeight="900" fill="#ffffff" textAnchor="middle">{cfg.input.J} J</text>}

          {/* the bands and outputs */}
          {spans.map(({ o, a0, a1, b0, b1 }, i) => {
            const on = i < outsShown
            const col = C[o.key]
            const h = b1 - b0
            return (
              <g key={o.key}>
                <path d={band(a0, a1, b0, b1)} fill={on ? col : '#e5e9ec'} opacity={on ? 0.8 : 1} stroke={on ? 'none' : '#c7ced4'} strokeWidth="2" strokeDasharray={on ? undefined : '8 6'} />
                <rect x={X1} y={b0} width={260} height={Math.max(h, 34)} rx="10" fill={on ? col : '#f4f6f8'} stroke={on ? col : '#c7ced4'} strokeWidth="2.5" />
                {on ? (
                  <g>
                    <text x={X1 + 18} y={b0 + Math.max(h, 34) / 2 + (joules && h > 60 ? -4 : 8)} fontFamily={FONT} fontSize="23" fontWeight="900" fill="#ffffff" {...svgText(lang, 'start')}>{t3(lang, NAMES[o.key])}</text>
                    {joules && <text x={X1 + 18} y={h > 60 ? b0 + h / 2 + 26 : b0 + 25} fontFamily={FONT} fontSize="22" fontWeight="900" fill="#ffffff" textAnchor="start" dx={h > 60 ? 0 : 200}>{o.J} J</text>}
                  </g>
                ) : (
                  <text x={X1 + 130} y={b0 + Math.max(h, 34) / 2 + 10} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#9aa3aa" textAnchor="middle">?</text>
                )}
                {spreading && cfg.spread.includes(o.key) && <Spread y={b0} h={Math.max(h, 34)} color={col} seed={(i + 3) * 977} />}
              </g>
            )
          })}
        </Stage>
      </div>
      <Say lang={lang} tone={k === 0 ? 'ink' : 'key'}>{t3(lang, cfg.says[Math.min(k, cfg.says.length - 1)])}</Say>
      <StepBar lang={lang} k={k} n={n} onBack={() => setK((v) => Math.max(0, v - 1))} onNext={() => setK((v) => Math.min(n - 1, v + 1))} onReset={() => setK(0)} />
    </div>
  )
}

export const EnergyTV = ({ lang = 'en' }) => <EnergyFlow lang={lang} cfg={CONFIGS.tv} />
export const EnergyCar = ({ lang = 'en' }) => <EnergyFlow lang={lang} cfg={CONFIGS.car} />
export const EnergySplash = ({ lang = 'en' }) => <EnergyFlow lang={lang} cfg={CONFIGS.splash} />
