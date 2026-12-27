// content/y7-science/U06_1/travel.jsx
// HOW DOES SOUND GET TO YOUR EAR? A speaker, a big strip of air, an ear.
//
//   Push once        the speaker pushes once: the push (an orange band, labelled) travels
//                    to the ear, and the ear lights up when it arrives
//   Keep vibrating   push after push
//   Follow one dot   one dot turns red, with a line at its place
//   Show the answer  it moves backwards and forwards and stays in its place: the dot turns
//                    green, with the arrow it really moves along
//
// One set of words here and on slides 6 to 9: the PUSH travels; a particle moves backwards and
// forwards and stays in its PLACE. Never "the squashed air travels": the air does not. The five
// buttons stay where they are and always work, in any order (steps.jsx).
//
// No graph here (Mr Bowen, 24 December 2026). In slow motion: about one push a
// second; a real sound has hundreds.
//
// The model: the speaker's face moves by f(t). The air at distance d from the
// speaker does what the speaker did d / SPEED seconds ago, so every dot moves by
// f(t − d / SPEED). Squashed air is where neighbours have moved together.
// The moving parts are redrawn straight into the SVG, not through React.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Hand, Waves, Eye, RotateCcw, Check } from 'lucide-react'
import { Steps, Line } from './steps.jsx'
import { FONT, INK, KEY, speaker, ear } from './art.js'
import { t, svgText, fit } from './words.js'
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
  const dots = useMemo(() => restingAir(), [])
  const redAt = useMemo(() => {
    let best = 0
    const score = (d) => Math.abs(d.x - (X0 + 440)) + Math.abs(d.y - (TOP + BOTTOM) / 2) * 2
    dots.forEach((d, i) => { if (score(d) < score(dots[best])) best = i })
    return best
  }, [dots])
  const [step, setStep] = useState(0) // 0 start · 1 pushed · 2 vibrating · 3 follow · 4 answer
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

  const open = () => events.current.find((x) => x.kind === 'vib' && x.t1 == null)
  const push = () => {
    // vibrating? it finishes the swing it is in, and the push comes after it
    const v = open()
    if (v) v.t1 = v.t0 + Math.ceil((now() - v.t0) / VIB_T) * VIB_T
    events.current = [...events.current.filter((x) => now() - (x.t1 ?? x.t0) < 12), { kind: 'push', t0: v ? v.t1 : now() }]
    setStep(1)
  }
  const vibrate = (k) => {
    if (!open()) events.current = [...events.current, { kind: 'vib', t0: now(), t1: null }]
    setStep(k)
  }
  const restart = () => { events.current = []; setStep(0) }

  const red = dots[redAt]
  const mark = step === 4 ? ANSWER : RED
  const prompt = [
    t(lang, 'Each dot is a particle of air. What will one push do?', 'Chaque point est une particule d’air. Que va faire une poussée ?', 'כל נקודה היא חלקיק של אוויר. מה תעשה דחיפה אחת?'),
    t(lang, 'The push travels to the ear.', 'La poussée voyage jusqu’à l’oreille.', 'הדחיפה נעה עד האוזן.'),
    t(lang, 'Push after push after push.', 'Poussée après poussée après poussée.', 'דחיפה אחרי דחיפה אחרי דחיפה.'),
    t(lang, 'Follow the red dot. Does it go to the ear?', 'Suis le point rouge. Va-t-il jusqu’à l’oreille ?', 'עקבו אחרי הנקודה האדומה. האם היא מגיעה לאוזן?'),
    t(lang, 'No! It moves backwards and forwards. It stays in its place.', 'Non ! Il bouge d’avant en arrière. Il reste à sa place.', 'לא! היא זזה קדימה ואחורה. היא נשארת במקום שלה.'),
  ][step]
  const pushWord = t(lang, 'push', 'poussée', 'דחיפה')

  return (
    <div className="flex h-full w-full flex-col gap-[1.4%] select-none">
      <div className="relative min-h-0 flex-1">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A speaker, the air and an ear', 'Un haut-parleur, l’air et une oreille', 'רמקול, אוויר ואוזן')}>
          <rect x={X0 - 10} y={TOP - 18} width={X1 - X0 + 20} height={BOTTOM - TOP + 36} rx="18" fill="#eef6fb" stroke="#cfe3ee" strokeWidth="3" />
          {Array.from({ length: BANDS }, (_, b) => (
            <rect key={b} data-p={`b${b}`} x={X0 + (b * (X1 - X0)) / BANDS} y={TOP - 16} width={(X1 - X0) / BANDS + 0.6} height={BOTTOM - TOP + 32} fill="#f2a33a" opacity="0" />
          ))}
          {step >= 3 && (
            <g>
              <line x1={red.x} x2={red.x} y1={TOP - 18} y2={BOTTOM + 18} stroke={mark} strokeWidth="5" strokeDasharray="14 10" />
              <text x={red.x} y={TOP - 27} fontFamily={FONT} fontSize="36" fontWeight="bold" fill={mark} className={step === 4 ? 'dark:fill-[#a9dc85]' : 'dark:fill-[#ff9b91]'} {...svgText(lang, 'middle')}>
                {t(lang, 'its place', 'sa place', 'המקום שלה')}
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
          <g data-p="label" opacity="0" transform={`translate(${X0 + 90} 0)`}>
            <path d={`M -86 ${TOP - 62} h 146 l 28 25 l -28 25 h -146 z`} fill="#c25e12" />
            <text x="-12" y={TOP - 25} fontFamily={FONT} fontSize={fit(pushWord, 136, 36)} fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{pushWord}</text>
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

      <Line lang={lang} big={big} answer={step === 4} id={step}>{prompt}</Line>
      <Steps lang={lang} big={big} steps={[
        { icon: Hand, label: t(lang, 'Push once', 'Pousser une fois', 'דחיפה אחת'), onClick: push, next: step === 0 },
        { icon: Waves, label: t(lang, 'Keep vibrating', 'Vibrer sans arrêt', 'רטט בלי הפסקה'), onClick: () => vibrate(2), next: step === 1 },
        { icon: Eye, label: t(lang, 'Follow one dot', 'Suivre un point', 'עוקבים אחרי נקודה'), onClick: () => vibrate(3), next: step === 2 },
        { icon: Check, label: t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'), onClick: () => vibrate(4), next: step === 3, answer: true },
        { icon: RotateCcw, label: t(lang, 'Start again', 'Recommencer', 'מהתחלה'), onClick: restart, off: step === 0 },
      ]} />
    </div>
  )
}
