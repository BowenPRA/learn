// SCREEN 8. A real string to pull: pull it down and let go. Then make it louder, then make it
// higher. Nothing is told first: the student finds that a harder pull is a taller wave, and a
// finger on the string (a shorter string) is more waves. The wave under the guitar keeps the
// last sound in grey, so the change is in front of them. Not marked; screen 9 is.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, INK, fit, svgText, t, unitsFor, useFrames } from '../../../../components/scenes/kit.js'
import { pluck } from '../../../../utils/soundDesk.js'
import { SKIN, wavePath } from '../art.js'
import { clock } from './clock.js'

const OPEN_HZ = 165
const FRETS = [1, 0.84, 0.75, 0.667, 0.6, 0.5] // how much of the string is left to vibrate
const MAX = 92 // the hardest pull, in drawing units
const OPEN_WAVES = 3

function places(box) {
  const { W, H, upright } = unitsFor(box, { tall: 600, wide: 720 })
  const neck = upright ? { top: H * 0.06, h: H * 0.4 } : { top: 26, h: 296 }
  const x0 = upright ? 44 : 70 // the nut: the far end of the string
  const x1 = W - (upright ? 80 : 150) // the bridge
  return { W, H, upright, neck, x0, x1, y: neck.top + neck.h * 0.46, len: x1 - x0, wave: { top: neck.top + neck.h + (upright ? 44 : 34), h: H - neck.top - neck.h - (upright ? 60 : 44) } }
}

export function Strum({ lang, done, onDone }) {
  const [step, setStep] = useState(done ? 3 : 0) // 0 pull it · 1 louder (or quieter) · 2 higher · 3 done
  const [goal, setGoal] = useState('louder')
  const [fret, setFret] = useState(0)
  const [now, setNow] = useState(null) // the last sound { pull, fret }
  const [was, setWas] = useState(null)
  const [note, setNote] = useState(null)
  const [held, setHeld] = useState(null) // { x, d } while a finger pulls
  const ring = useRef(null) // { t0, d, at }
  const string = useRef(null)
  const blur = useRef(null)
  const g = useRef(null)

  const waves = (f) => OPEN_WAVES / FRETS[f]
  const letGo = () => {
    if (!held) return
    const pull = Math.abs(held.d)
    setHeld(null)
    if (pull < 9) { setNote({ kind: 'hint', text: t(lang, 'Pull the string down with your finger, then let go.', 'Tire la corde vers le bas avec ton doigt, puis lâche.', 'משכו את המיתר למטה עם האצבע, ואז שחררו.') }); return }
    ring.current = { t0: clock(), d: held.d }
    const loud = 0.12 + 0.88 * (pull / MAX) ** 1.5
    pluck({ hz: OPEN_HZ / FRETS[fret], loud })
    const before = now
    const next = { pull, fret }
    setWas(before); setNow(next)
    if (step === 0) {
      const want = pull > MAX * 0.66 ? 'quieter' : 'louder'
      setGoal(want); setStep(1); setNote(null)
    } else if (step === 1) {
      const ok = goal === 'louder' ? pull > before.pull * 1.3 || pull > MAX * 0.95 : pull < before.pull * 0.72
      if (ok) { setStep(2); setNote(null) } else setNote({ kind: 'miss', text: goal === 'louder' ? t(lang, 'Not louder yet. Pull the string further down.', 'Pas encore plus fort. Tire la corde plus bas.', 'עוד לא חזק יותר. משכו את המיתר יותר למטה.') : t(lang, 'Not quieter yet. Pull the string only a little.', 'Pas encore plus faible. Tire la corde juste un peu.', 'עוד לא שקט יותר. משכו את המיתר רק קצת.') })
    } else if (step === 2) {
      if (fret > 0) { setStep(3); setNote(null); if (!done) onDone(0, null) } else setNote({ kind: 'miss', text: t(lang, 'A harder pull is louder, not higher. Tap the yellow part: a finger makes the string shorter.', 'Tirer plus fort, c’est plus fort, pas plus aigu. Touche la partie jaune : un doigt raccourcit la corde.', 'משיכה חזקה יותר עושה קול חזק יותר, לא גבוה יותר. לחצו על החלק הצהוב: אצבע מקצרת את המיתר.') })
    }
  }
  const setFinger = (k) => { setFret(k); setNote(null); ring.current = null }

  useFrames(() => {
    const p = g.current
    if (!p || !string.current) return
    const a = p.x0 + p.len * (1 - FRETS[fret]) // the finger, or the nut
    let d = 0
    let wide = 0
    let x = (a + p.x1) / 2
    if (held) { d = held.d; x = Math.min(p.x1 - 30, Math.max(a + 30, held.x)) } else if (ring.current) {
      const s = clock() - ring.current.t0
      wide = Math.abs(ring.current.d) * Math.exp(-s * 1.5)
      d = wide * Math.cos(s * 46)
      if (wide < 0.6) ring.current = null
    }
    const peak = p.y + d
    string.current.setAttribute('d', held
      ? `M ${p.x0} ${p.y} L ${a} ${p.y} L ${x} ${peak} L ${p.x1} ${p.y}`
      : `M ${p.x0} ${p.y} L ${a} ${p.y} Q ${x} ${p.y + 2 * d} ${p.x1} ${p.y}`)
    blur.current.setAttribute('d', wide > 1 ? `M ${a} ${p.y} Q ${x} ${p.y - 2 * wide} ${p.x1} ${p.y} Q ${x} ${p.y + 2 * wide} ${a} ${p.y} Z` : '')
  })

  const ask = [
    t(lang, 'Pull the string down and let go.', 'Tire la corde vers le bas et lâche.', 'משכו את המיתר למטה ושחררו.'),
    goal === 'louder' ? t(lang, 'Now make it louder.', 'Maintenant, joue plus fort.', 'עכשיו תעשו קול חזק יותר.') : t(lang, 'Now make it quieter.', 'Maintenant, joue plus faible.', 'עכשיו תעשו קול שקט יותר.'),
    t(lang, 'Now make a higher sound.', 'Maintenant, fais un son plus aigu.', 'עכשיו תעשו צליל גבוה יותר.'),
    t(lang, 'You can change a sound in two ways.', 'Tu peux changer un son de deux façons.', 'אפשר לשנות קול בשתי דרכים.'),
  ][step]
  const say = note || [
    { kind: 'hint', text: t(lang, 'Sound on. This is a guitar string.', 'Mets le son. C’est une corde de guitare.', 'הדליקו את הקול. זה מיתר של גיטרה.') },
    { kind: 'hint', text: t(lang, 'Pull the string again. Your last wave turns grey.', 'Tire encore la corde. Ta dernière onde devient grise.', 'משכו שוב את המיתר. הגל הקודם שלכם יהפוך לאפור.') },
    fret > 0 ? { kind: 'hint', text: t(lang, 'Your finger makes the string shorter. Now pull it again.', 'Ton doigt raccourcit la corde. Tire-la encore.', 'האצבע מקצרת את המיתר. עכשיו משכו אותו שוב.') } : { kind: 'good', text: goal === 'louder'
      ? t(lang, 'Louder: a taller wave, a bigger amplitude. Now tap the yellow part to put a finger on the string.', 'Plus fort : une onde plus haute, une plus grande amplitude. Touche la partie jaune pour poser un doigt sur la corde.', 'חזק יותר: גל גבוה יותר, משרעת גדולה יותר. עכשיו לחצו על החלק הצהוב כדי לשים אצבע על המיתר.')
      : t(lang, 'Quieter: a smaller wave, a smaller amplitude. Now tap the yellow part to put a finger on the string.', 'Plus faible : une onde plus petite, une plus petite amplitude. Touche la partie jaune pour poser un doigt sur la corde.', 'שקט יותר: גל קטן יותר, משרעת קטנה יותר. עכשיו לחצו על החלק הצהוב כדי לשים אצבע על המיתר.') },
    { kind: 'good', text: t(lang, 'Louder is a taller wave (amplitude). Higher is more waves in the same time (pitch).', 'Plus fort : une onde plus haute (amplitude). Plus aigu : plus d’ondes dans le même temps (hauteur du son).', 'חזק יותר: גל גבוה יותר (משרעת). גבוה יותר: יותר גלים באותו זמן (גובה הצליל).') },
  ][step]

  return (
    <Frame lang={lang} done={done || step === 3} ask={ask} say={say}>
      {(box) => {
        const p = places(box)
        g.current = p
        const point = (e) => { const m = e.currentTarget.ownerSVGElement.getScreenCTM().inverse(); return { x: m.a * e.clientX + m.e, y: m.d * e.clientY + m.f } }
        const a = p.x0 + p.len * (1 - FRETS[fret])
        const neckEnd = p.x0 + p.len * 0.56
        const hole = p.x0 + p.len * 0.74
        const w = p.wave
        const mid = w.top + w.h / 2
        const amp = (s) => (s.pull / MAX) * (w.h / 2 - 16)
        const pull = (e) => { const q = point(e); setHeld({ x: q.x, d: Math.max(-MAX, Math.min(MAX, q.y - p.y)) }) }
        const crest = now && w0(p, waves(now.fret))
        return (
          <svg viewBox={`0 0 ${p.W} ${p.H}`} className="absolute inset-0 h-full w-full touch-none select-none">
            {/* the guitar: neck, body, sound hole, bridge */}
            <rect x={neckEnd - 40} y={p.neck.top - 40} width={p.W} height={p.neck.h + 60} rx="60" fill="#dfa662" stroke={INK} strokeWidth="5" />
            <circle cx={hole} cy={p.y} r={p.upright ? 78 : 104} fill="#2b1c10" stroke="#8a5a2b" strokeWidth="12" />
            <rect x="-20" y={p.y - 82} width={neckEnd + 26} height="164" fill="#5b3a1c" stroke={INK} strokeWidth="5" />
            {FRETS.slice(1).map((f) => { const x = p.x0 + p.len * (1 - f); return <rect key={f} x={x - 4} y={p.y - 80} width="8" height="160" fill="#d9d2c4" stroke="#7a7265" strokeWidth="1.5" /> })}
            {[0.21, 0.29, 0.365].map((f) => <circle key={f} cx={p.x0 + p.len * f - 6} cy={p.y + 52} r="8" fill="#efe6d2" />)}
            <rect x={p.x0 - 12} y={p.y - 80} width="14" height="160" fill="#f4efe4" stroke={INK} strokeWidth="3" />
            <rect x={p.x1 - 6} y={p.y - 92} width="26" height="184" rx="8" fill="#5b3a1c" stroke={INK} strokeWidth="4" />
            {[-58, -34, 34, 58].map((dy) => <line key={dy} x1="0" x2={p.x1 + 6} y1={p.y + dy} y2={p.y + dy} stroke="#f0eadf" strokeOpacity=".55" strokeWidth="2.5" />)}
            {/* tap the neck: a finger. Not offered until it is wanted */}
            {step >= 2 && FRETS.map((f, k) => {
              const left = k ? p.x0 + p.len * (1 - FRETS[k - 1]) + 4 : 0
              const right = k ? p.x0 + p.len * (1 - f) + 4 : p.x0
              return <rect key={f} x={left} y={p.y - 82} width={Math.max(0, right - left)} height="164" fill={k && step === 2 && fret === 0 ? '#ffc800' : '#fff'} opacity={k && step === 2 && fret === 0 ? 0.28 : 0} className={`cursor-pointer outline-none ${k && step === 2 && fret === 0 ? 'animate-pulse' : ''}`} role="button" aria-label={k ? t(lang, `Finger ${k}`, `Doigt ${k}`, `אצבע ${k}`) : t(lang, 'No finger', 'Sans doigt', 'בלי אצבע')} tabIndex={0} onClick={() => setFinger(k)} onKeyDown={(e) => e.key === 'Enter' && setFinger(k)} />
            })}
            <path ref={blur} d="" fill="#fff" opacity=".4" pointerEvents="none" />
            <path ref={string} d="" fill="none" stroke="#fff3c4" strokeWidth="8" strokeLinejoin="round" pointerEvents="none" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.6))' }} />
            {fret > 0 && (
              <g transform={`translate(${a - 14} ${p.y})`} pointerEvents="none" className="animate-in fade-in slide-in-from-top-6 duration-200">
                <path d="M -26 -190 H 26 V -8 Q 26 22 0 22 Q -26 22 -26 -8 Z" fill={SKIN} stroke={INK} strokeWidth="5" />
                <path d="M -15 -2 Q -15 14 0 14 Q 15 14 15 -2 V -20 H -15 Z" fill="#f7d9c0" stroke="#a9704a" strokeWidth="3" />
              </g>
            )}
            {/* where to pull */}
            {!held && !ring.current && step < 3 && (step !== 2 || fret > 0) && (
              <g pointerEvents="none" transform={`translate(${(Math.max(a, neckEnd) + p.x1) / 2} ${p.y})`}>
                <circle r="30" fill="none" stroke="#ff9d3c" strokeWidth="7" className="scene-ping" />
                <path d="M 0 26 V 66 M -17 52 L 0 72 L 17 52" fill="none" stroke="#ff9d3c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce" />
              </g>
            )}
            <rect x={Math.max(a + 6, step >= 2 ? neckEnd : 0)} y={p.neck.top - 10} width={p.x1 - Math.max(a + 6, step >= 2 ? neckEnd : 0)} height={p.neck.h + 20} fill="transparent" className="cursor-grab outline-none active:cursor-grabbing"
              role="button" tabIndex={0} aria-label={t(lang, 'Pull the string: drag it, or press 1 to 9', 'Tire la corde : fais-la glisser, ou appuie sur 1 à 9', 'משכו את המיתר: גררו, או לחצו 1 עד 9')}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); ring.current = null; pull(e) }} onPointerMove={(e) => held && pull(e)} onPointerUp={letGo} onPointerCancel={() => setHeld(null)}
              onKeyDown={(e) => { if (/^[1-9]$/.test(e.key)) setHeld({ x: (a + p.x1) / 2, d: (Number(e.key) / 9) * MAX }) }} onKeyUp={(e) => /^[1-9]$/.test(e.key) && letGo()} />

            {/* its sound wave */}
            <rect x="24" y={w.top} width={p.W - 48} height={w.h} rx="22" fill="#fff" stroke="#c4d3df" strokeWidth="3" />
            <line x1="40" x2={p.W - 40} y1={mid} y2={mid} stroke="#8aa0b2" strokeWidth="3" strokeDasharray="12 9" />
            {!now && <text x={p.W / 2} y={mid - 18} fontFamily={FONT} fontSize="28" fontWeight="800" fill="#7b8fa1" {...svgText(lang, 'middle')}>{t(lang, 'the sound wave of your string', 'l’onde sonore de ta corde', 'גל הקול של המיתר שלכם')}</text>}
            {was && <path d={wavePath(46, mid, p.W - 92, amp(was), waves(was.fret))} fill="none" stroke="#b8c4cf" strokeWidth="7" strokeLinecap="round" />}
            {now && <path key={`${now.pull}-${now.fret}`} d={wavePath(46, mid, p.W - 92, amp(now), waves(now.fret))} fill="none" stroke={step === 3 ? '#5c2483' : '#c25e12'} strokeWidth="9" strokeLinecap="round" pathLength="1" className="scene-draw" />}
            {now && step >= 2 && now.pull > 14 && (
              <g>
                <line x1={crest} x2={crest} y1={mid} y2={mid - amp(now) + 12} stroke={GREEN} strokeWidth="7" />
                <path d={`M ${crest - 13} ${mid - amp(now) + 20} L ${crest} ${mid - amp(now)} L ${crest + 13} ${mid - amp(now) + 20} Z`} fill={GREEN} />
                <Label x={crest + 18} y={mid + (p.upright ? 40 : 34)} lang={lang}>{t(lang, 'amplitude', 'amplitude', 'משרעת (amplitude)')}</Label>
              </g>
            )}
            {now && step === 3 && <Label x={p.W - 44} y={w.top + 40} end lang={lang}>{t(lang, 'more waves: a higher pitch', 'plus d’ondes : un son plus aigu', 'יותר גלים: צליל גבוה יותר')}</Label>}
          </svg>
        )
      }}
    </Frame>
  )
}
const w0 = (p, n) => 46 + (p.W - 92) / n / 4 // where the first top of the wave is

function Label({ x, y, children, end = false, lang }) {
  const size = fit(children, 330, 28)
  const w = [...children].length * size * 0.57 + 26
  const left = end ? x - w : x
  return (
    <g className="animate-in fade-in zoom-in-90 duration-300">
      <rect x={left} y={y - size - 4} width={w} height={size + 18} rx="10" fill={GREEN} />
      <text x={left + w / 2} y={y + 3} fontFamily={FONT} fontSize={size} fontWeight="800" fill="#fff" {...svgText(lang, 'middle')}>{children}</text>
    </g>
  )
}
