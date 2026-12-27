// SCREEN 4. An ocean plate and a land plate push together: which one goes down? The student taps a
// plate and it tries. Then a place found by reading what is under it: five flags, and a volcano grows
// only over the place where the plate is deep. The same block of land as in Build a Planet.
import { useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { flagMark, worth } from '../../../../utils/changeMarks.js'
import Block from '../planet/Block.jsx'
import { newId } from '../planet/controls.js'
import { painter } from '../planet/paint.js'
import { block, press } from '../planet/planet.js'
import { ART } from '../planet/sprites.js'

const FROM = block('ocean', 'land')
const DOWN = { ...press(FROM, 'together').state, cone: 0, live: false, slab: 0.42 } // it goes down, and nothing has melted yet
const GROWN = { ...DOWN, cone: 1.6, live: true }
const DIP = { ...FROM, dip: 1 }
const FLAGS = [28, 80, 150, 262, 372].map((km, i) => ({ km, x: [760, 880, 1016, 1200, 1384][i] })) // the marks' own names for the five places
const DEEP = [64, 92, 150] // how far down the plate is under the first three, in the block's units

export function Under({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'which') // which → (dip) → down → flags → grow → told
  const [state, setState] = useState(done ? GROWN : FROM)
  const [shot, setShot] = useState(null)
  const [flag, setFlag] = useState(null)
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later, clear } = useLater()
  const [plan] = useState(painter)
  const tapPlate = (side) => {
    if (phase !== 'which') return
    if (side === 'R') { misses.current += 1; setPhase('dip'); setMiss('land'); setShot({ id: newId(), from: FROM, to: DIP, move: 'together', ms: 1300 }); return }
    got.current += worth(misses.current); misses.current = 0; setMiss(null); setPhase('down'); setShot({ id: newId(), from: FROM, to: DOWN, move: 'together', ms: 3000 })
  }
  const end = (s) => {
    if (s.to === DIP && !s.back) { setState(DIP); later(700, () => setShot({ id: newId(), from: FROM, to: DIP, move: 'together', ms: 700, back: true })); return }
    if (s.back) { setState(FROM); setPhase('which'); return }
    setState(s.to)
    if (s.to === DOWN) setPhase('down2')
    else { setPhase('told'); onDone(got.current) }
  }
  const tapFlag = (i) => {
    if (phase !== 'flags') return
    clear(); setFlag(i)
    const how = flagMark(FLAGS[i].x)
    if (how !== 'right') { misses.current += 1; setMiss(how); return }
    got.current += worth(misses.current); setMiss(null); setPhase('grow'); setShot({ id: newId(), from: DOWN, to: GROWN, move: 'none', ms: 3000 })
  }
  const flags = phase === 'flags' || phase === 'grow'
  const hint = phase === 'which' ? t(lang, 'Tap one of the two plates.', 'Touche une des deux plaques.', 'לחצו על אחד משני הלוחות.') : phase === 'down' ? t(lang, 'It goes down…', 'Elle descend…', 'הוא יורד…') : phase === 'flags' ? t(lang, 'Look under each flag, then tap one.', 'Regarde sous chaque drapeau, puis touche‑en un.', 'הסתכלו מתחת לכל דגל, ואז לחצו על אחד.') : t(lang, 'Rock melts. Magma comes up…', 'La roche fond. Le magma monte…', 'הסלע נמס. המגמה עולה…')
  return (
    <Frame lang={lang} photo done={done || phase === 'told'}
      ask={['which', 'dip', 'down', 'down2'].includes(phase) ? t(lang, 'An ocean plate and a land plate push together. Which one goes down? Tap it.', 'Une plaque océanique et une plaque de terre se poussent. Laquelle descend ? Touche‑la.', 'לוח ים ולוח יבשה נדחפים זה אל זה. איזה מהם יורד? לחצו עליו.')
        : t(lang, 'Deep down, rock melts. Where will the volcano grow? Tap a flag.', 'En bas, la roche fond. Où va grandir le volcan ? Touche un drapeau.', 'עמוק למטה הסלע נמס. איפה יצמח הר הגעש? לחצו על דגל.')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, 'The plate is deep here. Rock melts and magma comes up.', 'La plaque est profonde ici. La roche fond et le magma monte.', 'הלוח עמוק כאן. הסלע נמס והמגמה עולה.') }
        : phase === 'down2' ? { kind: 'good', text: t(lang, 'It is heavier. It slides under the land plate: this is subduction.', 'Elle est plus lourde. Elle glisse sous la plaque de terre : c’est la subduction.', 'הוא כבד יותר. הוא מחליק מתחת ללוח היבשה: זאת הפחתה.') }
          : miss ? { kind: 'miss', text: miss === 'land' ? t(lang, 'The land plate is lighter. It stays up.', 'La plaque de terre est plus légère. Elle reste en haut.', 'לוח היבשה קל יותר. הוא נשאר למעלה.') : miss === 'shallow' ? t(lang, 'The plate is not deep here.', 'La plaque n’est pas profonde ici.', 'הלוח לא עמוק כאן.') : t(lang, 'The plate has not come this far.', 'La plaque n’est pas venue jusqu’ici.', 'הלוח לא הגיע עד לכאן.') }
            : { kind: 'hint', text: hint }}
      actions={phase === 'down2' ? <Go icon={ChevronRight} onClick={() => { misses.current = 0; setPhase('flags') }}>{t(lang, 'And the volcano?', 'Et le volcan ?', 'והר הגעש?')}</Go> : null}
      under={(box) => {
        const upright = box.w < box.h * 1.05, flat = box.h < 330
        const look = { upright, low: flat ? 0 : 10, head: upright ? 150 : flat ? 30 : 64, foot: upright ? 200 : 214, cold: phase !== 'told' && phase !== 'grow', sky: 0, bodies: { moon: [0.1, 0.24], ring: upright ? null : [0.9, 0.2] } }
        plan.measure(box.w, box.h, state, look)
        const names = [[-(upright ? 168 : 330), t(lang, 'ocean plate', 'plaque océanique', 'לוח ים')], [upright ? 190 : 330, t(lang, 'land plate', 'plaque de terre', 'לוח יבשה')]]
        const size = Math.max(15, Math.min(30, box.w * 0.024))
        return (
          <>
            <Block box={box} state={state} shot={shot} onEnd={end} onTap={phase === 'which' ? (at) => at && tapPlate(at.side) : undefined} look={look} label={t(lang, 'An ocean plate on the left and a land plate on the right, cut open', 'Une plaque océanique à gauche et une plaque de terre à droite, coupées', 'לוח ים משמאל ולוח יבשה מימין, חתוכים')} />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent" />
            {names.map(([x, w], i) => { const [px, py] = plan.below(x, i ? 34 : 74); return <button key={i} type="button" data-side={i ? 'R' : 'L'} onClick={() => tapPlate(i ? 'R' : 'L')} disabled={phase !== 'which'} dir={lang === 'he' ? 'rtl' : undefined} className={`absolute flex min-h-[44px] -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-xl px-3 font-black text-white ${phase === 'which' ? 'bg-black/65 ring-2 ring-white/80' : 'bg-black/45'} ${flags && upright ? 'hidden' : ''}`} style={{ left: px, top: py, fontSize: size }}>{w}</button> })}
            {(flags || phase === 'told') && FLAGS.filter((f) => !upright || f.km < 300).map((f, i) => {
              const [x, y] = plan.spot('R', f.km, 0.01, state), s = upright ? 48 : flat ? 46 : 62, on = flag === i
              if (phase === 'told' || phase === 'grow') return i === 2 && phase === 'told' ? <span key={i} className="absolute h-9 w-9 -translate-x-1/2 rounded-full bg-[#3d7a1c] text-center text-xl font-black leading-9 text-white ring-4 ring-white" style={{ left: x, top: plan.below(f.km, 158)[1] + 4 }}>✓</span> : null
              const to = i < 3 ? plan.below(f.km, DEEP[i])[1] : plan.below(f.km, 206)[1]
              return (
                <span key={i}>
                  {on && miss && <span className="absolute w-[6px] -translate-x-1/2 rounded-full bg-[#1a8fe0] ring-2 ring-white animate-in fade-in slide-in-from-top-4 duration-500" style={{ left: x, top: y, height: to - y }} />}
                  <button type="button" data-flag={i} onClick={() => tapFlag(i)} aria-label={t(lang, `Flag ${i + 1}`, `Drapeau ${i + 1}`, `דגל ${i + 1}`)} className={`absolute flex items-end justify-center ${on && miss ? 'opacity-60' : ''}`} style={{ left: x - s * 0.5, top: y - s, width: s, height: s }}><svg viewBox="0 0 100 100" className="h-full w-full drop-shadow" style={{ transform: 'translateX(28%)' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART.flag.replace('#1a5fa8', '#f08a24') }} /></button>
                </span>
              )
            })}
          </>
        )
      }} />
  )
}
