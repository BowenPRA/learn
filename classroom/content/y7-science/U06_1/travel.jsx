// content/y7-science/U06_1/travel.jsx
// HOW DOES SOUND GET TO YOUR EAR? A speaker, a big strip of air, an ear.
//
//   Push once        the speaker pushes once: a band of squashed air travels to
//                    the ear (labelled), and the ear lights up when it arrives
//   Keep vibrating   squash after squash
//   Follow one dot   one dot turns red, with a line at its home: it goes
//                    backwards and forwards and never leaves home. The answer turns
//                    it green, with the arrow it really moves along
//
// No graph here (Mr Bowen, 24 December 2026). In slow motion: about one push a
// second; a real sound has hundreds.
//
// The model: the speaker's face moves by f(t). The air at distance d from the
// speaker does what the speaker did d / SPEED seconds ago, so every dot moves by
// f(t − d / SPEED). Squashed air is where neighbours have moved together.
// The moving parts are redrawn straight into the SVG, not through React.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Hand, Waves, Square, Eye, RotateCcw, Check } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { FONT, INK, KEY, speaker, ear } from './art.js'
import { t, say, svgText } from './words.js'
import { ANSWER } from '../../../src/lib/answers.js'

const W = 1500
const H = 520
const SPK = 170 // the speaker
const X0 = 300 // where the air starts
const X1 = 1316 // where it ends, at the ear
const EAR = 1418
const TOP = 66
const BOTTOM = 430
const SPEED = 260 // stage units a second
const PUSH_T = 0.9 // one push lasts 0.9 s
const PUSH_A = 56
const VIB_T = 1.2 // one vibration lasts 1.2 s
const VIB_A = 40
const BANDS = 64
const RED = '#d83a2e'
const AIR = '#5f7f96'
const n1 = (v) => v.toFixed(1)

/** Resting air: even, but not in tidy rows, from the speaker to the ear. */
function restingAir() {
  const dots = []
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const rows = 13
  const gap = 20
  for (let r = 0; r < rows; r++) {
    for (let x = X0 + gap * 0.6; x < X1 - 4; x += gap) {
      dots.push({ x: x + (rnd() - 0.5) * gap * 0.7, y: TOP + ((r + 0.5) * (BOTTOM - TOP)) / rows + (rnd() - 0.5) * 16 })
    }
  }
  return dots
}

/** Where the speaker's face was at time s, from the list of pushes and vibrations. */
function face(events, s) {
  let f = 0
  for (const e of events) {
    const u = s - e.t0
    if (u < 0) continue
    if (e.kind === 'push') {
      if (u <= PUSH_T) f += PUSH_A * Math.sin((Math.PI * u) / PUSH_T) ** 2
    } else if (e.t1 == null || s <= e.t1) {
      f += VIB_A * Math.sin((2 * Math.PI * u) / VIB_T)
    }
  }
  return f
}

export function SoundToYourEar({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const dots = useMemo(() => restingAir(), [])
  const redAt = useMemo(() => {
    let best = 0
    const score = (d) => Math.abs(d.x - (X0 + 440)) + Math.abs(d.y - (TOP + BOTTOM) / 2) * 2
    dots.forEach((d, i) => { if (score(d) < score(dots[best])) best = i })
    return best
  }, [dots])
  const [step, setStep] = useState(0) // 0 start · 1 pushed · 2 vibrating · 3 follow · 4 answer
  const [vibrating, setVibrating] = useState(false)
  const events = useRef([])
  const svg = useRef(null)
  const now = () => performance.now() / 1000

  useEffect(() => {
    const e = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]))
    const red = dots[redAt]
    let frame = 0
    let lastPush = null
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const s = now()
      const ev = events.current
      const move = (x) => face(ev, s - (x - X0) / SPEED)

      let path = ''
      for (let i = 0; i < dots.length; i++) {
        if (i === redAt) continue
        path += `M${n1(dots[i].x + move(dots[i].x))} ${n1(dots[i].y)}h0`
      }
      e.dots.setAttribute('d', path)
      const rx = red.x + move(red.x)
      e.red.setAttribute('cx', n1(rx))
      e.redRing.setAttribute('cx', n1(rx))

      // squashed air: where neighbours have moved together
      let most = 0
      let mostAt = 0
      for (let b = 0; b < BANDS; b++) {
        const x = X0 + ((b + 0.5) * (X1 - X0)) / BANDS
        const squash = (move(x - 6) - move(x + 6)) / 12
        e[`b${b}`].setAttribute('opacity', (Math.min(0.8, Math.max(0, squash) * 0.85)).toFixed(3))
        if (squash > most) { most = squash; mostAt = x }
      }
      const atEar = Math.max(0, (move(X1 - 30) - move(X1 - 18)) / 12)
      e.glow.setAttribute('opacity', Math.min(1, atEar * 1.6).toFixed(2))

      // the label rides on the squash of a single push
      const alone = ev.length && ev[ev.length - 1].kind === 'push' && !ev.some((x) => x.kind === 'vib' && (x.t1 == null || s < x.t1 + (X1 - X0) / SPEED))
      const show = alone && most > 0.3
      e.label.setAttribute('opacity', show ? '1' : '0')
      if (show) e.label.setAttribute('transform', `translate(${n1(Math.min(X1 - 90, Math.max(X0 + 90, mostAt)))} 0)`)

      const p = Math.round(face(ev, s) * 0.9 * 2) / 2
      if (p !== lastPush) { e.spk.innerHTML = speaker(SPK, (TOP + BOTTOM) / 2, 1.05, p); lastPush = p }
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [dots, redAt])

  const push = () => {
    events.current = [...events.current.filter((x) => now() - x.t0 < 12 || (x.kind === 'vib' && x.t1 == null)), { kind: 'push', t0: now() }]
    setStep((k) => Math.max(k, 1))
  }
  const startVib = () => {
    events.current = [...events.current, { kind: 'vib', t0: now(), t1: null }]
    setVibrating(true)
    setStep((k) => Math.max(k, 2))
  }
  const stopVib = () => {
    const v = events.current.find((x) => x.kind === 'vib' && x.t1 == null)
    if (v) v.t1 = v.t0 + Math.ceil((now() - v.t0) / VIB_T) * VIB_T // finish the swing it is in
    setVibrating(false)
  }
  const follow = () => { if (!vibrating) startVib(); setStep(3) }
  const restart = () => { events.current = []; setVibrating(false); setStep(0) }

  const red = dots[redAt]
  const mark = step === 4 ? ANSWER : RED
  const prompt = [
    t(lang, 'Push once. Watch the air.', 'Pousse une fois. Regarde l’air.', 'דחיפה אחת. הסתכלו על האוויר.'),
    t(lang, 'The squashed air travels to the ear.', 'L’air comprimé voyage jusqu’à l’oreille.', 'האוויר הדחוס נע עד האוזן.'),
    t(lang, 'Keep vibrating: squash after squash.', 'Ça vibre : compression après compression.', 'הרמקול רוטט: דחיסה אחרי דחיסה.'),
    t(lang, 'Follow the red dot. Does it go to the ear?', 'Suis le point rouge. Va-t-il jusqu’à l’oreille ?', 'עקבו אחרי הנקודה האדומה. האם היא מגיעה לאוזן?'),
    t(lang, 'No! Backwards and forwards. It stays at home.', 'Non ! D’avant en arrière. Il reste chez lui.', 'לא! קדימה ואחורה. היא נשארת בבית.'),
  ][step]

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="relative min-h-0 flex-1">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A speaker, the air and an ear', 'Un haut-parleur, l’air et une oreille', 'רמקול, אוויר ואוזן')}>
          <rect x={X0 - 10} y={TOP - 18} width={X1 - X0 + 20} height={BOTTOM - TOP + 36} rx="18" fill="#eef6fb" stroke="#cfe3ee" strokeWidth="3" />
          {Array.from({ length: BANDS }, (_, b) => (
            <rect key={b} data-p={`b${b}`} x={X0 + (b * (X1 - X0)) / BANDS} y={TOP - 16} width={(X1 - X0) / BANDS + 0.6} height={BOTTOM - TOP + 32} fill="#f2a33a" opacity="0" />
          ))}
          {step >= 3 && (
            <g>
              <line x1={red.x} x2={red.x} y1={TOP - 18} y2={BOTTOM + 18} stroke={mark} strokeWidth="5" strokeDasharray="14 10" />
              <text x={red.x} y={TOP - 30} fontFamily={FONT} fontSize="40" fontWeight="bold" fill={mark} {...svgText(lang, 'middle')}>
                {t(lang, 'its home', 'sa place', 'הבית שלה')}
              </text>
            </g>
          )}
          <path data-p="dots" d="" stroke={AIR} strokeWidth="13" strokeLinecap="round" fill="none" />
          {step === 4 && (
            <g className="animate-in fade-in duration-300">
              <rect x={red.x - 128} y={red.y + 34} width="256" height="56" rx="28" fill="#fff" stroke={ANSWER} strokeWidth="5" />
              <path d={`M ${red.x - 84} ${red.y + 62} H ${red.x + 84}`} stroke={ANSWER} strokeWidth="10" />
              <path d={`M ${red.x - 110} ${red.y + 62} l 34 -19 v 38 z M ${red.x + 110} ${red.y + 62} l -34 -19 v 38 z`} fill={ANSWER} />
            </g>
          )}
          <circle data-p="redRing" cx={red.x} cy={red.y} r="24" fill="none" stroke={mark} strokeWidth="6" opacity={step >= 3 ? 1 : 0} />
          <circle data-p="red" cx={red.x} cy={red.y} r="13" fill={step >= 3 ? mark : AIR} stroke={step >= 3 ? INK : 'none'} strokeWidth="3" />
          <g data-p="label" opacity="0">
            <rect x="-118" y={TOP - 62} width="236" height="50" rx="12" fill="#c25e12" />
            <text x="0" y={TOP - 25} fontFamily={FONT} fontSize="34" fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>
              {t(lang, 'squashed air', 'air comprimé', 'אוויר דחוס')}
            </text>
          </g>
          <g data-p="spk" />
          <circle data-p="glow" cx={EAR - 6} cy={(TOP + BOTTOM) / 2} r="118" fill="none" stroke="#ffc800" strokeWidth="16" opacity="0" />
          <g dangerouslySetInnerHTML={{ __html: ear(EAR, (TOP + BOTTOM) / 2, 1.05) }} />
          <text x={SPK - 30} y={BOTTOM + 66} fontFamily={FONT} fontSize="40" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>
            {t(lang, 'speaker', 'haut-parleur', 'רמקול')}
          </text>
          <text x={EAR - 10} y={BOTTOM + 66} fontFamily={FONT} fontSize="40" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>
            {t(lang, 'ear', 'oreille', 'אוזן')}
          </text>
          <text x={(X0 + X1) / 2} y={BOTTOM + 66} fontFamily={FONT} fontSize="34" fontWeight="bold" fill={AIR} {...svgText(lang, 'middle')}>
            {t(lang, 'air particles', 'particules d’air', 'חלקיקי אוויר')}
          </text>
        </svg>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        <span key={step === 4 ? 'a' : 'q'} dir={rtl} className={`flex items-center gap-[0.4em] rounded-xl px-5 py-2 font-black ${step === 4 ? `animate-in fade-in zoom-in-75 bg-[#3d7a1c] text-white duration-300 ${big ? 'text-[clamp(1.4rem,2.9vw,3.6rem)]' : 'text-3xl'}` : `bg-[#e3f3f7] text-[#00566b] ${big ? 'text-[clamp(1.1rem,2vw,2.3rem)]' : 'text-xl'}`}`}>
          {step === 4 && <Check className="h-[1em] w-[1em] shrink-0" strokeWidth={4} />}
          {prompt}
        </span>
        {step < 2 && <Btn big={big} tone={step ? 'blue' : 'orange'} icon={Hand} onClick={push}>{say(lang, t(lang, 'Push once', 'Pousser une fois', 'דחיפה אחת'))}</Btn>}
        {step >= 1 && step < 4 && !vibrating && <Btn big={big} tone="orange" icon={Waves} onClick={startVib}>{say(lang, t(lang, 'Keep vibrating', 'Vibrer sans arrêt', 'רטט בלי הפסקה'))}</Btn>}
        {vibrating && step < 4 && <Btn big={big} tone="slate" icon={Square} onClick={stopVib}>{say(lang, t(lang, 'Stop', 'Arrêter', 'עצירה'))}</Btn>}
        {step === 2 && <Btn big={big} tone="purple" icon={Eye} onClick={follow}>{say(lang, t(lang, 'Follow one dot', 'Suivre un point', 'עוקבים אחרי נקודה'))}</Btn>}
        {step === 3 && <Btn big={big} tone="green" icon={Check} onClick={() => setStep(4)}>{say(lang, t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'))}</Btn>}
        {step >= 1 && <Btn big={big} tone="blue" icon={RotateCcw} onClick={restart}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מהתחלה'))}</Btn>}
      </div>
    </div>
  )
}
