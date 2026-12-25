// SCREEN 6. Why "wave"? A stadium: tap someone, and a wave runs round while everybody keeps
// their own seat. Then the same two sentences about sound (the classroom deck's slide 8), and
// the first guess from screen 1 comes back.
import { useMemo, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { INK, pick3, t, unitsFor, useFrames, useLater, useScene } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { worth } from '../../../../utils/soundMarks.js'
import { GUESSES } from './guesses.js'
import { clock } from './clock.js'

const SHIRTS = ['#0087a8', '#e0a100', '#5c2483', '#1a5fa8', '#c2410c', '#0f766e', '#b0307a', '#475569']
const SKINS = ['#e8b48c', '#c98d62', '#f0c8a4', '#a56b43']
const HAIR = ['#2d2a26', '#4a2f1b', '#171717', '#6b4423']
const SPEED = 520 // units a second
const TILES = [
  { id: 'drum', words: ['The drum', 'Le tambour', 'התוף'], why: ['The drum is still in the street. Something else travelled.', 'Le tambour est toujours dans la rue. C’est autre chose qui a voyagé.', 'התוף עדיין ברחוב. משהו אחר עבר.'] },
  { id: 'push', gap: 'go', words: ['The push', 'La poussée', 'הדחיפה'] },
  { id: 'air', gap: 'stay', words: ['The air', 'L’air', 'האוויר'] },
]
const LINES = [
  [{ gap: 'go' }, [' travels to your ear.', ' voyage jusqu’à ton oreille.', ' נעה עד האוזן.']],
  [{ gap: 'stay' }, [' stays in its place.', ' reste à sa place.', ' נשאר במקום שלו.']],
]

/** Rows of people who stand up as the wave reaches them. `wave` is a ref { t0, x, dir }. */
function Stand({ box, wave, onStart, lang }) {
  const { W, H } = unitsFor(box, { tall: 330, wide: 620 })
  const rows = H > 420 ? 4 : 3
  const people = useMemo(() => {
    const out = []
    const wide = 58
    for (let r = 0; r < rows; r++) {
      const n = Math.ceil(W / wide) + 1
      for (let c = 0; c < n; c++) {
        const k = r * 31 + c * 7
        out.push({ id: `${r}-${c}`, r, x: c * wide + (r % 2 ? 0 : wide / 2), y: H - 46 - (rows - 1 - r) * 74, shirt: SHIRTS[(k * 5 + r) % SHIRTS.length], skin: SKINS[(k + c) % SKINS.length], hair: HAIR[(k * 3) % HAIR.length] })
      }
    }
    return out
  }, [W, H, rows])
  const els = useRef({})
  const was = useRef({})
  useFrames(() => {
    const w = wave.current
    const s = w ? (clock() - w.t0) * SPEED : -1e6
    for (const p of people) {
      const el = els.current[p.id]
      if (!el) continue
      const d = w ? (p.x - w.x) * w.dir - s : 1e6
      const f = Math.exp(-((d / 95) ** 2))
      const up = f < 0.01 ? 0 : Math.round(f * 100) / 100
      if (was.current[p.id] === up) continue
      was.current[p.id] = up
      el.setAttribute('transform', `translate(${p.x} ${(p.y - up * 34).toFixed(1)})`)
      const a = up * 60
      el.firstChild.setAttribute('d', `M -17 8 L ${(-24 - up * 4).toFixed(1)} ${(30 - a).toFixed(1)} M 17 8 L ${(24 + up * 4).toFixed(1)} ${(30 - a).toFixed(1)}`)
    }
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full cursor-pointer touch-manipulation" role="img"
      aria-label={t(lang, 'People sitting in a stadium', 'Des gens assis dans un stade', 'אנשים יושבים באצטדיון')}
      onClick={(e) => { const m = e.currentTarget.getScreenCTM().inverse(); onStart(m.a * e.clientX + m.e, W) }}>
      <rect width={W} height={H} fill="#dbeafe" />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <rect x="0" y={H - 46 - (rows - 1 - r) * 74 + 4} width={W} height="110" fill={r % 2 ? '#94a3b8' : '#a8b4c4'} />
          <rect x="0" y={H - 46 - (rows - 1 - r) * 74 + 4} width={W} height="7" fill="#64748b" />
          {people.filter((p) => p.r === r).map((p) => (
            <g key={p.id} ref={(el) => { if (el) els.current[p.id] = el }} transform={`translate(${p.x} ${p.y})`}>
              <path d="M -17 8 L -24 30 M 17 8 L 24 30" stroke={p.skin} strokeWidth="9" strokeLinecap="round" />
              <path d="M -20 60 V 12 Q -20 -2 -6 -2 H 6 Q 20 -2 20 12 V 60 Z" fill={p.shirt} stroke={INK} strokeWidth="2.5" />
              <circle cy="-20" r="17" fill={p.skin} stroke={INK} strokeWidth="2.5" />
              <path d="M -17 -22 Q -16 -40 0 -39 Q 16 -40 17 -22 Q 8 -31 -17 -22 Z" fill={p.hair} />
              <circle cx="-6" cy="-19" r="2.2" fill={INK} /><circle cx="6" cy="-19" r="2.2" fill={INK} />
              <path d="M -5 -11 Q 0 -7 5 -11" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}
      <rect x="0" y={H - 14} width={W} height="14" fill="#475569" />
    </svg>
  )
}

export function Crowd({ lang, done, onDone }) {
  const { notes } = useScene()
  const [phase, setPhase] = useState(done ? 'told' : 'start') // start → wave → fill → told
  const [miss, setMiss] = useState('')
  const wave = useRef(null)
  const { later, clear } = useLater()
  const guess = GUESSES.find((g) => g.id === notes.guess)
  const start = (x, W) => {
    const dir = x > W * 0.55 ? -1 : 1
    wave.current = { t0: clock(), x: x - dir * 60, dir }
    if (phase === 'start') { setPhase('wave'); clear(); later(((dir > 0 ? W - x : x) / SPEED) * 1000 + 700, () => setPhase('fill')) }
  }
  return (
    <Frame lang={lang} done={done}
      ask={phase === 'start' || phase === 'wave' ? t(lang, 'Start a wave in the stadium. Tap somebody!', 'Lance une ola dans le stade. Touche quelqu’un !', 'התחילו גל באצטדיון. לחצו על מישהו!')
        : phase === 'fill' ? t(lang, 'The wave went round. Nobody left their seat. Sound is the same:', 'La ola a fait le tour. Personne n’a quitté sa place. Le son, c’est pareil :', 'הגל עבר. אף אחד לא עזב את המושב שלו. עם קול זה אותו דבר:')
          : t(lang, 'That is why we call it a sound wave.', 'Voilà pourquoi on dit une onde sonore.', 'לכן קוראים לזה גל קול.')}
      say={phase === 'told'
        ? { kind: 'good', text: guess ? (guess.right
          ? t(lang, 'Your first guess was “A push”. You were right from the start!', 'Ta première idée était « Une poussée ». Tu avais raison dès le début !', 'הניחוש הראשון שלכם היה "דחיפה". צדקתם מההתחלה!')
          : t(lang, `Your first guess was “${pick3(lang, guess.words)}”. Now you know: it was a push.`, `Ta première idée : « ${pick3(lang, guess.words)} ». Maintenant tu sais : c’était une poussée.`, `הניחוש הראשון שלכם היה "${pick3(lang, guess.words)}". עכשיו אתם יודעים: זו הייתה דחיפה.`))
          : t(lang, 'A push that travels while the stuff stays: that is a wave.', 'Une poussée qui voyage pendant que la matière reste : c’est une onde.', 'דחיפה שנעה בזמן שהחומר נשאר במקום: זה גל.') }
        : miss ? { kind: 'miss', text: miss } : { kind: 'hint', text: phase === 'fill' ? t(lang, 'Finish the two sentences.', 'Complète les deux phrases.', 'השלימו את שני המשפטים.') : t(lang, 'Watch one person. Do they go round the stadium?', 'Regarde une seule personne. Fait-elle le tour du stade ?', 'הסתכלו על אדם אחד. האם הוא מקיף את האצטדיון?') }}
      actions={phase === 'told' ? <Go tone="plain" icon={RotateCcw} onClick={() => start(0, 2000)}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}>
      {(box) => {
        const open = phase === 'start' || phase === 'wave'
        const h = open ? box.h * 0.86 : box.h * (box.w < box.h ? 0.36 : 0.42)
        const size = Math.max(21, Math.min(46, box.w * (lang === 'fr' ? 0.03 : 0.034) + 6, box.h * 0.085))
        return (
          <div className="flex h-full flex-col px-3 pt-3 sm:px-8 sm:pt-5">
            <div className="relative w-full shrink-0 overflow-hidden rounded-3xl border-2 border-slate-300 transition-[height] duration-500 dark:border-slate-700" style={{ height: h }}>
              <Stand box={{ w: box.w - 24, h: box.h * (box.w < box.h ? 0.6 : 0.6) }} wave={wave} onStart={start} lang={lang} />
            </div>
            {!open && (
              <div className="flex min-h-0 flex-1 items-center animate-in fade-in slide-in-from-bottom-6 duration-500">
                <Sentences lang={lang} lines={LINES} tiles={TILES} full={phase === 'told'} size={size} columns="grid-cols-3"
                  onMiss={setMiss} onAll={(m) => { setPhase('told'); onDone(2 * worth(m)) }} />
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
