// SCREEN 3. A ball goes to a wall and comes back. What will a sound do? The student says first,
// then the push goes to the wall (the classroom deck's model, bounce.jsx: the air does
// what the speaker did a moment ago, plus the push that has been to the wall and back).
// In slow motion, silent. The moving parts are written straight into the SVG.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CircleStop, Hand, RotateCcw } from 'lucide-react'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { AIR, FONT, INK, svgText, t, unitsFor, useFrames, useLater } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/soundMarks.js'
import { ball, brick, speaker } from '../art.js'
import { BACK_INK, OUT_INK } from './guesses.js'

const TRIP = 2.1 // seconds to the wall
const PUSH_T = 0.55
const PUSH_A = 48
const BANDS = 48
const n1 = (v) => v.toFixed(1)
const pushAt = (u) => (u < 0 || u > PUSH_T ? 0 : PUSH_A * Math.sin((Math.PI * u) / PUSH_T) ** 2)
const now = () => performance.now() / 1000

const CHOICES = [
  { id: 'through', Icon: ArrowRight, words: ['It goes through the wall', 'Il traverse le mur', 'הוא עובר דרך הקיר'] },
  { id: 'stop', Icon: CircleStop, words: ['It stops at the wall', 'Il s’arrête au mur', 'הוא נעצר בקיר'] },
  { id: 'back', Icon: ArrowLeft, words: ['It comes back', 'Il revient', 'הוא חוזר'], right: true },
]

function places(box) {
  const { W, H, upright } = unitsFor(box, { tall: box.h < 200 ? 400 : 540, wide: 760 })
  const x0 = upright ? 170 : 270
  const wall = W - (upright ? 66 : 130)
  const lane = H * 0.3 // the ball's lane is the top third
  const r = upright ? 32 : 38
  return { W, H, upright, x0, wall, lane, r, ballY: lane - r - 12, top: lane + 62, bottom: H - 26, L: wall - x0 }
}

export function Wall({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'ball') // ball → roll → ask → sound → told
  const [tried, setTried] = useState([])
  const [last, setLast] = useState(null)
  const misses = useRef(0)
  const t0 = useRef({ ball: null, air: null })
  const { later, clear } = useLater()

  const send = (what, then) => {
    clear()
    const s = now() + 0.1
    if (what !== 'air') t0.current.ball = s
    if (what !== 'ball') t0.current.air = s
    if (then) later(2 * TRIP * 1000 + 150, then)
  }
  const roll = () => { setPhase('roll'); send('ball', () => setPhase('ask')) }
  const pick = (c) => {
    setLast(c); setPhase('sound')
    send('air', () => {
      if (c.right) { setPhase('told'); if (!done) onDone(worth(misses.current)) } else { misses.current += 1; setTried((l) => [...l, c.id]); setPhase('ask') }
    })
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Sound comes back from a wall, like a ball.', 'Le son revient d’un mur, comme une balle.', 'קול חוזר מקיר, כמו כדור.')
        : phase === 'ball' || phase === 'roll' ? t(lang, 'First, a ball. Roll it at the wall.', 'D’abord, une balle. Lance-la vers le mur.', 'קודם, כדור. גלגלו אותו אל הקיר.')
          : t(lang, 'The ball came back. What will a sound do?', 'La balle est revenue. Et un son, que va-t-il faire ?', 'הכדור חזר. מה יעשה קול?')}
      say={told ? { kind: 'good', text: t(lang, 'Blue went out, orange came back. We say the sound is reflected.', 'Le bleu est parti, l’orange est revenu. On dit que le son est réfléchi.', 'הכחול יצא, הכתום חזר. אומרים שהקול מוחזר.') }
        : phase === 'ask' && tried.length ? { kind: 'miss', text: t(lang, 'Did you see the orange push? Which way did it go? Tap another answer.', 'Tu as vu la poussée orange ? Où est-elle allée ? Touche une autre réponse.', 'ראיתם את הדחיפה הכתומה? לאן היא נעה? לחצו על תשובה אחרת.') }
          : { kind: 'hint', text: phase === 'ball' ? t(lang, 'Press Roll the ball.', 'Appuie sur Lancer la balle.', 'לחצו על גלגול הכדור.')
            : phase === 'roll' ? t(lang, 'Watch the ball.', 'Regarde la balle.', 'הסתכלו על הכדור.')
              : phase === 'sound' ? t(lang, 'Watch the push go through the air to the wall.', 'Regarde la poussée aller dans l’air vers le mur.', 'הסתכלו על הדחיפה נעה באוויר אל הקיר.')
                : t(lang, 'Tap what you think. Then watch.', 'Touche ton idée. Puis regarde.', 'לחצו על מה שאתם חושבים. ואז הסתכלו.') }}
      actions={phase === 'ball' || phase === 'roll' ? <Go icon={Hand} disabled={phase === 'roll'} onClick={roll}>{t(lang, 'Roll the ball', 'Lancer la balle', 'גלגול הכדור')}</Go>
        : told ? <Go tone="plain" icon={RotateCcw} onClick={() => send('both')}>{t(lang, 'Both together', 'Les deux ensemble', 'שניהם יחד')}</Go> : null}>
      {(box) => {
        const pad = box.w < 700 ? 10 : 24
        const tiles = phase === 'ball' || phase === 'roll' ? 0 : box.h < 330 ? 70 : box.w < 640 ? 190 : 84
        return (
          <div className="flex h-full flex-col" style={{ padding: `${pad * 0.6}px ${pad}px`, gap: pad * 0.6 }}>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border-2 border-slate-300 bg-white dark:border-slate-700">
              <Stage box={{ w: box.w - pad * 2, h: box.h - pad * 1.8 - tiles }} t0={t0} lang={lang} />
            </div>
            {tiles > 0 && (
              <div dir={lang === 'he' ? 'rtl' : undefined} className="mx-auto grid w-full max-w-5xl shrink-0 gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 sm:grid-cols-3 sm:gap-4 short:!grid-cols-3">
                {CHOICES.map(({ Icon, ...c }) => {
                  const state = told ? (c.right ? 'right' : 'faded') : phase === 'sound' ? (c.id === last?.id ? 'picked' : 'faded') : tried.includes(c.id) ? 'wrong' : 'idle'
                  return <Tile key={c.id} state={state} onClick={() => pick(c)}>{state !== 'right' && state !== 'wrong' && <Icon className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={3} aria-hidden="true" />}{t(lang, ...c.words)}</Tile>
                })}
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}

function Stage({ box, t0, lang }) {
  const g = useMemo(() => places(box), [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const dots = useMemo(() => {
    const out = []
    let seed = 23
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    const rows = Math.max(5, Math.round((g.bottom - g.top) / 26))
    for (let r = 0; r < rows; r++) for (let x = g.x0 + 12; x < g.wall - 6; x += 22) out.push({ x: x + (rnd() - 0.5) * 14, y: g.top + ((r + 0.5) * (g.bottom - g.top)) / rows + (rnd() - 0.5) * 14 })
    return out
  }, [g])
  const svg = useRef(null)
  const parts = useRef({})
  useLayoutEffect(() => { parts.current = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n])) })
  const last = useRef(null) // the speaker is drawn again when its cone or the box has changed
  useFrames(() => {
    const e = parts.current
    if (!e.dots) return
    const s = now()
    const v = g.L / TRIP
    // the ball: out, then back
    const b = t0.current.ball
    const u = b == null ? 0 : Math.min(2 * TRIP, Math.max(0, s - b))
    const run = (g.L - 2 * g.r - 4) / TRIP
    const bx = g.x0 + g.r + (u <= TRIP ? u * run : (2 * TRIP - u) * run)
    e.ball.setAttribute('transform', `translate(${n1(bx)} ${n1(g.ballY)}) rotate(${n1(((bx - g.x0) / g.r) * 57.3)})`)
    e.go.setAttribute('d', b == null ? '' : `M${g.x0} ${n1(g.ballY - g.r - 14)}H${n1(g.x0 + g.r + Math.min(u, TRIP) * run)}`)
    e.come.setAttribute('d', u > TRIP ? `M${n1(g.wall - 14)} ${n1(g.ballY - g.r - 32)}H${n1(bx)}` : '')
    // the air
    const a = t0.current.air
    const out = (x) => (a == null ? 0 : pushAt(s - a - (x - g.x0) / v))
    const ret = (x) => (a == null ? 0 : -pushAt(s - a - (2 * g.L - (x - g.x0)) / v))
    let path = ''
    for (const d of dots) path += `M${n1(Math.min(g.wall - 5, d.x + out(d.x) + ret(d.x)))} ${n1(d.y)}h0`
    e.dots.setAttribute('d', path)
    for (let k = 0; k < BANDS; k++) {
      const x = g.x0 + ((k + 0.5) * g.L) / BANDS
      e[`o${k}`].setAttribute('opacity', Math.min(0.8, (Math.max(0, out(x - 6) - out(x + 6)) / 12) * 1.25).toFixed(3))
      e[`b${k}`].setAttribute('opacity', Math.min(0.9, (Math.max(0, ret(x - 6) - ret(x + 6)) / 12) * 1.35).toFixed(3))
    }
    const cone = Math.round((a == null ? 0 : pushAt(s - a)) * 1.1) / 2
    if (`${cone} ${g.W} ${g.H}` !== last.current) { e.spk.innerHTML = speaker(g.x0 - (g.upright ? 72 : 100), (g.top + g.bottom) / 2, Math.min(0.95, (g.bottom - g.top) / 250), cone); last.current = `${cone} ${g.W} ${g.H}` }
  })
  const f = g.upright ? 32 : 34
  return (
    <svg ref={svg} viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A ball and a sound go to the same wall', 'Une balle et un son vont vers le même mur', 'כדור וקול נעים אל אותו קיר')}>
      <rect width={g.W} height={g.lane} fill="#f6f1e6" /><rect y={g.lane - 14} width={g.W} height="26" fill="#cdbd99" />
      <rect y={g.lane + 12} width={g.W} height={g.H} fill="#eaf4fb" />
      {Array.from({ length: BANDS }, (_, k) => (
        <g key={k}>
          <rect data-p={`o${k}`} x={g.x0 + (k * g.L) / BANDS} y={g.lane + 12} width={g.L / BANDS + 0.6} height={g.H} fill={OUT_INK} opacity="0" />
          <rect data-p={`b${k}`} x={g.x0 + (k * g.L) / BANDS} y={g.lane + 12} width={g.L / BANDS + 0.6} height={g.H} fill={BACK_INK} opacity="0" />
        </g>
      ))}
      <path data-p="go" d="" stroke={OUT_INK} strokeWidth="8" strokeLinecap="round" /><path data-p="come" d="" stroke={BACK_INK} strokeWidth="16" strokeLinecap="round" />
      <g data-p="ball" transform={`translate(${g.x0 + g.r} ${g.ballY})`} dangerouslySetInnerHTML={{ __html: ball(g.r) }} />
      <path data-p="dots" d="" stroke={AIR} strokeWidth="12" strokeLinecap="round" fill="none" />
      <g data-p="spk" />
      <g dangerouslySetInnerHTML={{ __html: brick(g.wall, -10, g.W - g.wall + 20, g.H + 20, g.upright ? 26 : 34) }} />
      <g fontFamily={FONT} fontSize={f} fontWeight="800" fill={INK}>
        <text x="20" y={g.lane * 0.36} {...svgText(lang)}>{t(lang, 'a ball', 'une balle', 'כדור')}</text>
        <text x="20" y={g.lane + 50} {...svgText(lang)}>{t(lang, 'a sound', 'un son', 'קול')}</text>
      </g>
    </svg>
  )
}
