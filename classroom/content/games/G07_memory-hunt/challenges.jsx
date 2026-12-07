// content/games/G07_memory-hunt/challenges.jsx
// The family challenge at the bottom of a memory's page: one thing a student
// and a parent do together on the spot, worth CHALLENGE_PTS.
//
//   choice   one question, one try; the answer and a line about it after.
//   ruler    Drop It!'s ruler catch: a ruler falls on the screen and you tap
//            to catch it. Child, then parent; the time and the centimetres it
//            fell (d = ½gt²), the faster one wins. Done once both have caught it.
//   prints   the murder mystery: match the print on the case file to one of
//            four suspects' prints (50 points first try, 25 after), then vote
//            on the culprit's alibi. The vote goes to the TV's jury.
//   pose     hold a pose for a few seconds on a countdown, then say you did.
//
// Each reports { pts, right, data } through onDone; `saved` is what it
// reported last time, so a family that comes back sees it done.
import { useEffect, useMemo, useRef, useState } from 'react'
import { CHALLENGE_PTS } from './hunt.js'

export const CH_CSS = `
.mh-ch { background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: var(--shadow); padding: 16px 16px 14px }
.mh-ch-lbl { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 800; letter-spacing: .08em; color: var(--green-deep); text-transform: uppercase }
.mh-ch-lbl b { white-space: nowrap; color: var(--sun-ink); background: var(--sun-pale); box-shadow: inset 0 0 0 1.5px var(--sun); border-radius: 999px; padding: 2px 9px; letter-spacing: 0 }
.mh-ch-lbl b.got { color: #fff; background: var(--green); box-shadow: none }
.mh-ch h3 { margin: 6px 0 0; font-size: 19px; line-height: 1.2; font-weight: 800; color: var(--blue-ink) }
.mh-opts { display: grid; gap: 8px; margin-top: 12px }
.mh-opt { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 54px; padding: 8px 14px; border-radius: 16px; border: 2px solid var(--line); background: #fff;
  font: inherit; text-align: left; color: var(--blue-ink); cursor: pointer; transition: transform .15s, border-color .2s, background .2s }
.mh-opt:active { transform: scale(.98) }
.mh-opt .mh-l { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--blue-pale); color: var(--blue-deep); font-weight: 800; font-size: 15px }
.mh-opt b { display: block; font-size: 16.5px; font-weight: 700; line-height: 1.2 }
.mh-opt.right { border-color: var(--green); background: var(--green-pale) }
.mh-opt.right .mh-l { background: var(--green); color: #fff }
.mh-opt.wrong { border-color: var(--coral); background: var(--coral-pale) }
.mh-opt.wrong .mh-l { background: var(--coral); color: #fff }
.mh-opt.dim { opacity: .55 }
.mh-after { margin-top: 12px; padding: 11px 13px; border-radius: 14px; background: var(--blue-pale); font-size: 15px; line-height: 1.4; color: var(--blue-ink); font-weight: 500 }
.mh-after.good { background: var(--green-pale) }
.mh-after strong { display: block; font-size: 16px; font-weight: 800; margin-bottom: 2px }
.mh-big { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; min-height: 64px; margin-top: 12px; border: none; border-radius: 18px;
  font: inherit; font-size: 20px; font-weight: 800; color: #fff; background: var(--blue); box-shadow: 0 8px 20px rgba(17,109,255,.3); cursor: pointer; line-height: 1.15;
  touch-action: manipulation; user-select: none; -webkit-user-select: none }
.mh-big .mh-vn { color: rgba(255,255,255,.82); font-size: 13px }
.mh-big.go { background: var(--coral); box-shadow: 0 8px 22px rgba(210,69,47,.35) }
.mh-big.wait { background: var(--sun); color: var(--sun-ink); box-shadow: 0 8px 22px rgba(245,166,35,.35) }
.mh-big.wait .mh-vn { color: var(--sun-ink) }
.mh-big:active { transform: scale(.985) }
/* Ruler catch */
.mh-who { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px }
.mh-who button { font: inherit; text-align: left; border-radius: 16px; padding: 9px 12px; border: 2px solid var(--line); background: #fff; cursor: pointer; color: var(--blue-ink) }
.mh-who button.on { border-color: var(--blue); box-shadow: 0 0 0 4px var(--blue-tint) }
.mh-who button.win { background: var(--green-pale); border-color: var(--green) }
.mh-who .n, .mh-who .s, .mh-who .c { display: block }
.mh-who .n { font-size: 13px; font-weight: 700; color: var(--ink-soft); display: flex; gap: 6px; align-items: center }
.mh-who .n i { font-style: normal; font-size: 11px; font-weight: 800; color: #fff; background: var(--green); border-radius: 999px; padding: 1px 7px }
.mh-who .s { font-size: 26px; font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums }
.mh-who .c { font-size: 12.5px; font-weight: 600; color: var(--ink-soft) }
.mh-arena { position: relative; height: 330px; margin-top: 12px; border-radius: 18px; overflow: hidden; background: var(--blue-pale);
  background-image: radial-gradient(var(--blue-tint) 1.3px, transparent 1.4px); background-size: 18px 18px; touch-action: manipulation; user-select: none; -webkit-user-select: none }
.mh-ruler { position: absolute; left: 50%; top: 14px; width: 54px; margin-left: -27px; will-change: transform }
.mh-ruler svg { display: block }
.mh-hold { position: absolute; left: 50%; top: 0; width: 70px; height: 22px; margin-left: -35px; border-radius: 0 0 14px 14px; background: #E9B98C; box-shadow: inset 0 -3px 0 rgba(0,0,0,.08) }
.mh-hand { position: absolute; left: 50%; top: 300px; margin-left: -52px; width: 104px; height: 26px; pointer-events: none }
.mh-hand::before, .mh-hand::after { content: ''; position: absolute; top: 0; width: 40px; height: 26px; border-radius: 13px; background: #F2C9A0; box-shadow: inset 0 -3px 0 rgba(0,0,0,.08); transition: transform .08s }
.mh-hand::before { left: 0 } .mh-hand::after { right: 0 }
.mh-hand.shut::before { transform: translateX(13px) } .mh-hand.shut::after { transform: translateX(-13px) }
.mh-read { position: absolute; left: 12px; right: 12px; top: 12px; display: flex; justify-content: space-between; pointer-events: none }
.mh-read span { background: rgba(255,255,255,.92); border-radius: 12px; padding: 4px 10px; font-weight: 800; color: var(--blue-ink); font-size: 15px; box-shadow: var(--shadow-sm) }
.mh-note { position: absolute; left: calc(50% + 40px); right: 10px; top: 42%; text-align: left; font-weight: 800; font-size: 16px; line-height: 1.25; color: var(--blue-ink); pointer-events: none }
.mh-note .mh-vn { font-size: 13px }
.mh-note.bad { color: var(--coral-deep) }
/* Fingerprints */
.mh-case { display: flex; gap: 12px; align-items: center; margin-top: 12px; padding: 10px 12px; border-radius: 16px; background: var(--sun-pale); border: 1.5px dashed var(--sun-deep) }
.mh-case svg { flex: none; width: 82px; height: 102px; background: #fff; border-radius: 10px; box-shadow: var(--shadow-sm) }
.mh-case b { display: block; font-size: 12px; font-weight: 800; letter-spacing: .1em; color: var(--sun-ink) }
.mh-case p { margin: 2px 0 0; font-size: 14px; font-weight: 600; color: var(--sun-ink); line-height: 1.3 }
.mh-sus { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 10px }
.mh-sus button { font: inherit; padding: 6px 4px 7px; border-radius: 14px; border: 2px solid var(--line); background: #fff; cursor: pointer; color: var(--blue-ink); text-align: center }
.mh-sus button svg { display: block; width: 100%; height: auto }
.mh-sus button span { display: block; font-size: 12.5px; font-weight: 800; margin-top: 3px }
.mh-sus button.no { border-color: var(--coral); background: var(--coral-pale); animation: mh-shake .35s }
.mh-sus button.yes { border-color: var(--green); background: var(--green-pale) }
@keyframes mh-shake { 0%,100% { transform: none } 25% { transform: translateX(-5px) } 75% { transform: translateX(5px) } }
.mh-reveal { margin-top: 12px; text-align: center; padding: 12px; border-radius: 16px; background: var(--blue-ink); color: #fff }
.mh-reveal small { display: block; font-size: 13px; font-weight: 700; color: var(--sun) }
.mh-reveal b { display: block; font-size: 24px; font-weight: 800; margin-top: 2px }
.mh-reveal .mh-vn { color: #B9CBE3 }
.mh-alibi { margin-top: 12px; font-size: 17px; font-weight: 700; color: var(--blue-ink); text-align: center; line-height: 1.3 }
.mh-alibi q { display: block; font-size: 20px; font-style: italic; margin-top: 4px }
.mh-votes { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px }
.mh-votes button { font: inherit; min-height: 58px; border-radius: 16px; border: none; font-weight: 800; font-size: 17px; cursor: pointer; line-height: 1.15; color: #fff }
.mh-votes button .mh-vn { color: rgba(255,255,255,.85); font-size: 12.5px }
.mh-votes .g { background: var(--coral-deep) } .mh-votes .i { background: var(--green-deep) }
.mh-votes button.off { opacity: .35 }
/* Pose */
.mh-pose { position: relative; display: grid; place-items: center; height: 220px; margin-top: 10px }
.mh-pose svg { position: absolute; width: 200px; height: 200px }
.mh-pose .t { font-size: 64px; transition: transform .9s cubic-bezier(.34,1.56,.64,1) }
.mh-pose .s { position: absolute; bottom: 8px; font-size: 34px; font-weight: 800; color: var(--blue-ink); font-variant-numeric: tabular-nums }
`

const Vn = ({ children }) => (children ? <span className="mh-vn">{children}</span> : null)

function Label({ got, pts }) {
  return (
    <div className="mh-ch-lbl">
      <span>Family challenge<span className="mh-vn" style={{ letterSpacing: 0, textTransform: 'none', fontSize: 12.5, marginTop: 0 }}>Thử thách gia đình</span></span>
      <b className={got ? 'got' : ''}>{got ? `+${pts} ★` : `+${CHALLENGE_PTS} ★`}</b>
    </div>
  )
}

function After({ ch, good, head, headVn }) {
  if (!ch.after && !head) return null
  return (
    <div className={`mh-after ${good ? 'good' : ''}`}>
      {head && <strong>{head}<Vn>{headVn}</Vn></strong>}
      {ch.after}
      <Vn>{ch.afterVn}</Vn>
    </div>
  )
}

// ── A question ─────────────────────────────────────────────────────────────

function Choice({ ch, saved, onDone }) {
  const [pick, setPick] = useState(saved?.data?.pick ?? null)
  const done = pick !== null
  const right = pick === ch.answer
  const choose = (i) => {
    if (done) return
    setPick(i)
    onDone({ pts: i === ch.answer ? CHALLENGE_PTS : 0, right: i === ch.answer, data: { pick: i } })
  }
  return (
    <>
      <Label got={done} pts={right ? CHALLENGE_PTS : 0} />
      <h3>{ch.q}<Vn>{ch.qVn}</Vn></h3>
      <div className="mh-opts">
        {ch.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={`mh-opt ${done ? (i === ch.answer ? 'right' : i === pick ? 'wrong' : 'dim') : ''}`}
            onClick={() => choose(i)}
            aria-pressed={pick === i}
          >
            <span className="mh-l">{done && i === ch.answer ? '✓' : done && i === pick ? '✗' : 'ABCD'[i]}</span>
            <span><b>{o.t}</b><Vn>{o.tVn}</Vn></span>
          </button>
        ))}
      </div>
      {done && <After ch={ch} good={right} head={right ? 'Right!' : 'Not this time.'} headVn={right ? 'Đúng rồi!' : 'Tiếc quá, chưa đúng.'} />}
    </>
  )
}

// ── Ruler catch ────────────────────────────────────────────────────────────

const RULER_CM = 60
const PX_PER_CM = 4.8 // 60 cm = 288 px: the ruler’s 0 starts level with the catcher’s fingers
const HALF_G = 490.5 // ½ × 981 cm/s²
const fellCm = (secs) => HALF_G * secs * secs
const PLAYERS = [{ key: 'child', en: 'Child', vn: 'Con' }, { key: 'parent', en: 'Parent', vn: 'Ba mẹ' }]

function RulerSvg() {
  const h = RULER_CM * PX_PER_CM
  const ticks = []
  for (let cm = 0; cm <= RULER_CM; cm++) {
    const y = h - cm * PX_PER_CM
    const long = cm % 10 === 0
    const mid = cm % 5 === 0
    ticks.push(<line key={cm} x1="0" x2={long ? 22 : mid ? 15 : 9} y1={y} y2={y} stroke="#7A5000" strokeWidth={long ? 1.6 : 1} />)
    if (long) ticks.push(<text key={`t${cm}`} x="27" y={y + 4.5} fontSize="12" fontWeight="700" fill="#7A5000">{cm}</text>)
  }
  return (
    <svg width="54" height={h + 6} viewBox={`0 -3 54 ${h + 6}`} aria-hidden="true">
      <rect x="0" y="-3" width="54" height={h + 6} rx="4" fill="#FFC857" />
      {ticks}
    </svg>
  )
}

function Ruler({ ch, saved, onDone }) {
  const [best, setBest] = useState(() => ({ child: null, parent: null, ...(saved?.data?.best || {}) }))
  const [who, setWho] = useState(() => (best.child == null ? 'child' : 'parent'))
  const [phase, setPhase] = useState('idle') // idle | wait | fall | caught | missed | early
  const [last, setLast] = useState(null)
  const rulerRef = useRef(null)
  const timer = useRef(0)
  const raf = useRef(0)
  const t0 = useRef(0)

  const place = (cm) => { if (rulerRef.current) rulerRef.current.style.transform = `translateY(${cm * PX_PER_CM}px)` }
  useEffect(() => () => { clearTimeout(timer.current); cancelAnimationFrame(raf.current) }, [])

  const fall = () => {
    t0.current = performance.now()
    setPhase('fall')
    const step = () => {
      const secs = (performance.now() - t0.current) / 1000
      const cm = fellCm(secs)
      place(Math.min(cm, RULER_CM + 40))
      if (cm > RULER_CM + 40) { setPhase('missed'); setLast(null); return }
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const press = (e) => {
    e.preventDefault()
    if (phase === 'wait') {
      clearTimeout(timer.current)
      setPhase('early')
      return
    }
    if (phase === 'fall') {
      cancelAnimationFrame(raf.current)
      const secs = (performance.now() - t0.current) / 1000
      const cm = fellCm(secs)
      if (cm > RULER_CM) { place(RULER_CM + 40); setPhase('missed'); setLast(null); return }
      place(cm)
      setPhase('caught')
      setLast({ secs, cm })
      const next = { ...best, [who]: best[who] == null ? secs : Math.min(best[who], secs) }
      setBest(next)
      if (next.child != null && next.parent != null) {
        onDone({ pts: CHALLENGE_PTS, right: true, data: { best: next } })
      } else if (who === 'child') {
        setTimeout(() => setWho((w) => (w === 'child' && next.parent == null ? 'parent' : w)), 900)
      }
      return
    }
    // idle, caught, missed, early: get ready for a drop
    place(0)
    setLast(null)
    setPhase('wait')
    timer.current = setTimeout(fall, 1200 + Math.random() * 2300)
  }

  const both = best.child != null && best.parent != null
  const winner = both ? (best.child <= best.parent ? 'child' : 'parent') : null
  const P = PLAYERS.find((p) => p.key === who)
  const btn = phase === 'wait' ? { cls: 'wait', en: 'Wait for it…', vn: 'Chờ thước rơi…' }
    : phase === 'fall' ? { cls: 'go', en: 'CATCH!', vn: 'BẮT!' }
      : { cls: '', en: `${P.en}: ready?`, vn: `${P.vn}: sẵn sàng?` }
  return (
    <>
      <Label got={both} pts={CHALLENGE_PTS} />
      <h3>{ch.q}<Vn>{ch.qVn}</Vn></h3>
      <div className="mh-who">
        {PLAYERS.map((p) => (
          <button key={p.key} type="button" className={`${who === p.key ? 'on' : ''} ${winner === p.key ? 'win' : ''}`}
            onClick={() => { if (phase !== 'wait' && phase !== 'fall') { setWho(p.key); setPhase('idle'); setLast(null); place(0) } }}>
            <span className="n">{p.en} · {p.vn}{winner === p.key && <i>FASTER</i>}</span>
            <span className="s">{best[p.key] == null ? '–' : `${best[p.key].toFixed(2)} s`}</span>
            <span className="c">{best[p.key] == null ? 'Not yet · Chưa chơi' : `The ruler fell ${Math.round(fellCm(best[p.key]))} cm`}</span>
          </button>
        ))}
      </div>
      <div className="mh-arena" onPointerDown={phase === 'wait' || phase === 'fall' ? press : undefined}>
        <span className="mh-hold" />
        <div className="mh-ruler" ref={rulerRef}><RulerSvg /></div>
        <span className={`mh-hand ${phase === 'caught' ? 'shut' : ''}`} />
        {last && <div className="mh-read"><span>{last.secs.toFixed(2)} s</span><span>{Math.round(last.cm)} cm</span></div>}
        {phase === 'early' && <div className="mh-note bad">Too soon! Wait for it to fall.<Vn>Sớm quá! Chờ thước rơi đã.</Vn></div>}
        {phase === 'missed' && <div className="mh-note bad">Missed! It fell on the floor.<Vn>Trượt rồi! Thước rơi xuống sàn.</Vn></div>}
        {phase === 'idle' && <div className="mh-note">{P.en}: fingers by the 0.<Vn>{P.vn}: đặt tay ở vạch 0.</Vn></div>}
      </div>
      <button type="button" className={`mh-big ${btn.cls}`} onPointerDown={press}>
        {btn.en}<Vn>{btn.vn}</Vn>
      </button>
      {both && <After ch={ch} good head={winner === 'child' ? 'The child is faster!' : 'The parent is faster!'} headVn={winner === 'child' ? 'Con nhanh hơn!' : 'Ba mẹ nhanh hơn!'} />}
    </>
  )
}

// ── Fingerprints and the jury ──────────────────────────────────────────────

const PATTERNS = ['whorl', 'loop', 'arch', 'tented']

/** One fingerprint, drawn: a whorl, a loop (leaning), a plain arch or a tented arch. */
function Print({ kind, rot = 0, ink = '#0E2A5C', id }) {
  const lines = []
  if (kind === 'arch') {
    for (let i = 0; i < 15; i++) {
      const y = 12 + i * 8
      lines.push(<path key={i} d={`M -6 ${y + 14} Q 50 ${y - 18 + i * 1.6} 106 ${y + 14}`} />)
    }
  } else if (kind === 'whorl') {
    for (let i = 0; i < 4; i++) { const y = 6 + i * 6; lines.push(<path key={`a${i}`} d={`M -6 ${y + 26} Q 50 ${y - 18} 106 ${y + 26}`} />) }
    for (let i = 0; i < 6; i++) {
      const r = 4 + i * 5.2
      lines.push(<ellipse key={`r${i}`} cx="50" cy="64" rx={r} ry={r * 1.18} pathLength="100" strokeDasharray={`${86 - i} ${14 + i}`} strokeDashoffset={i * 23} />)
    }
    for (let i = 0; i < 4; i++) { const y = 104 + i * 7; lines.push(<path key={`b${i}`} d={`M -6 ${y - 8} Q 50 ${y + 10} 106 ${y - 8}`} />) }
  } else if (kind === 'tented') {
    for (let i = 0; i < 14; i++) {
      const y = 16 + i * 8
      const peak = y - 26 + i * 1.5
      lines.push(<path key={i} d={`M -6 ${y + 10} Q 34 ${y + 6} 50 ${peak} Q 66 ${y + 6} 106 ${y + 10}`} />)
    }
    lines.push(<path key="spine" d="M 50 -10 L 50 40" />)
  } else {
    for (let i = 0; i < 3; i++) { const y = 6 + i * 7; lines.push(<path key={`a${i}`} d={`M -6 ${y + 22} Q 50 ${y - 16} 106 ${y + 22}`} />) }
    const loops = []
    for (let i = 0; i < 7; i++) {
      const w = 3 + i * 5
      const top = 52 - i * 4.4
      loops.push(<path key={`l${i}`} d={`M ${50 - w} 140 L ${50 - w} ${top + w} A ${w} ${w} 0 0 1 ${50 + w} ${top + w} L ${50 + w} 140`} />)
    }
    lines.push(<g key="loops" transform="rotate(32 50 70)">{loops}</g>)
    for (let i = 0; i < 3; i++) { const y = 104 + i * 8; lines.push(<path key={`b${i}`} d={`M -6 ${y} Q 50 ${y + 12} 106 ${y}`} />) }
  }
  return (
    <svg viewBox="0 0 100 124" aria-hidden="true">
      <defs><clipPath id={`clip-${id}`}><ellipse cx="50" cy="64" rx="40" ry="54" /></clipPath></defs>
      <g clipPath={`url(#clip-${id})`}>
        <g transform={`rotate(${rot} 50 64)`} fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">{lines}</g>
      </g>
    </svg>
  )
}

/** A small number from a string, the same every time (so a team keeps its line-up). */
function hashOf(s) {
  let h = 2166136261
  for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

function Prints({ ch, saved, onDone, onVote, seed }) {
  // Which suspect has which print, and who did it: the same on this phone every time.
  const { order, guilty } = useMemo(() => {
    const h = hashOf(seed)
    const o = [...PATTERNS]
    for (let i = o.length - 1; i > 0; i--) { const j = (h >>> (i * 3)) % (i + 1); [o[i], o[j]] = [o[j], o[i]] }
    return { order: o, guilty: (h >>> 13) % 4 }
  }, [seed])
  const [tries, setTries] = useState(saved?.data?.tries || 0)
  const [wrong, setWrong] = useState([])
  const [found, setFound] = useState(Boolean(saved?.done))
  const [verdict, setVerdict] = useState(saved?.data?.verdict || '')
  const letter = 'ABCD'[guilty]
  const name = ch.culprit || 'Suspect ' + letter
  const pts = found ? (saved?.pts ?? (tries <= 1 ? CHALLENGE_PTS : CHALLENGE_PTS / 2)) : 0

  const pick = (i) => {
    if (found || wrong.includes(i)) return
    const n = tries + 1
    setTries(n)
    if (i !== guilty) { setWrong((w) => [...w, i]); return }
    setFound(true)
    onDone({ pts: n === 1 ? CHALLENGE_PTS : CHALLENGE_PTS / 2, right: n === 1, data: { tries: n, verdict } })
  }
  const vote = (v) => {
    setVerdict(v)
    onVote?.(v)
    onDone({ pts, right: tries <= 1, data: { tries, verdict: v } })
  }
  return (
    <>
      <Label got={found} pts={pts} />
      <h3>{ch.q}<Vn>{ch.qVn}</Vn></h3>
      <div className="mh-case">
        <Print kind={order[guilty]} rot={-14} ink="#7A5000" id={`case-${seed}`} />
        <div><b>CASE FILE · HỒ SƠ</b><p>Find the suspect with the same print. Tap them.<Vn>Tìm nghi phạm có dấu vân tay giống hệt. Chạm vào người đó.</Vn></p></div>
      </div>
      <div className="mh-sus">
        {order.map((k, i) => (
          <button key={k} type="button" className={`${wrong.includes(i) ? 'no' : ''} ${found && i === guilty ? 'yes' : ''}`} onClick={() => pick(i)} aria-label={`Suspect ${'ABCD'[i]}`}>
            <Print kind={k} id={`s${i}-${seed}`} />
            <span>{found && i === guilty ? '✓ ' : wrong.includes(i) ? '✗ ' : ''}{'ABCD'[i]}</span>
          </button>
        ))}
      </div>
      {!found && wrong.length > 0 && <div className="mh-after">Not a match. Look at the middle of the print.<span className="mh-vn">Không khớp. Hãy nhìn phần giữa dấu vân tay.</span></div>}
      {found && (
        <>
          <div className="mh-reveal">
            <small>IT’S A MATCH! SUSPECT {letter} IS…</small>
            <b>{name}!</b>
            <span className="mh-vn">Khớp rồi! Nghi phạm {letter} là… {ch.culpritVn || name}!</span>
          </div>
          {ch.alibi && (
            <>
              <div className="mh-alibi">{name} says:<q>{ch.alibi}</q><span className="mh-vn">{ch.alibiVn}</span></div>
              <div className="mh-alibi" style={{ fontSize: 16, marginTop: 10 }}>You are the jury. What do you say?<span className="mh-vn">Gia đình là bồi thẩm đoàn. Gia đình nghĩ sao?</span></div>
              <div className="mh-votes">
                <button type="button" className={`g ${verdict && verdict !== 'guilty' ? 'off' : ''}`} onClick={() => vote('guilty')}>Guilty!<span className="mh-vn">Có tội!</span></button>
                <button type="button" className={`i ${verdict && verdict !== 'innocent' ? 'off' : ''}`} onClick={() => vote('innocent')}>Not guilty<span className="mh-vn">Vô tội</span></button>
              </div>
              {verdict && <div className="mh-after good"><strong>{verdict === 'guilty' ? 'Your family says: guilty!' : 'Your family says: not guilty.'}<Vn>{verdict === 'guilty' ? 'Gia đình nói: có tội!' : 'Gia đình nói: vô tội.'}</Vn></strong>See what the other families say on the TV.<Vn>Xem các gia đình khác nói gì trên màn hình TV.</Vn></div>}
            </>
          )}
          {ch.after && <After ch={ch} />}
        </>
      )}
    </>
  )
}

// ── Hold a pose ────────────────────────────────────────────────────────────

function Pose({ ch, saved, onDone }) {
  const secs = ch.secs || 10
  const [phase, setPhase] = useState(saved?.done ? 'done' : 'idle') // idle | hold | ask | done
  const [left, setLeft] = useState(secs)
  const end = useRef(0)
  useEffect(() => {
    if (phase !== 'hold') return undefined
    const t = setInterval(() => {
      const l = Math.max(0, (end.current - Date.now()) / 1000)
      setLeft(l)
      if (l <= 0) { clearInterval(t); setPhase('ask') }
    }, 100)
    return () => clearInterval(t)
  }, [phase])
  const start = () => { end.current = Date.now() + secs * 1000; setLeft(secs); setPhase('hold') }
  const share = phase === 'hold' ? left / secs : phase === 'idle' ? 1 : 0
  const C = 2 * Math.PI * 88
  return (
    <>
      <Label got={phase === 'done'} pts={CHALLENGE_PTS} />
      <h3>{ch.q}<Vn>{ch.qVn}</Vn></h3>
      <div className="mh-pose">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="88" fill="none" stroke="var(--green-tint)" strokeWidth="12" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="var(--green)" strokeWidth="12" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - share)} transform="rotate(-90 100 100)" style={{ transition: 'stroke-dashoffset .1s linear' }} />
        </svg>
        <span className="t" style={{ transform: `scale(${phase === 'idle' ? 0.8 : 0.8 + (1 - share) * 0.7})` }}>🌳</span>
        {phase === 'hold' && <span className="s">{Math.ceil(left)}</span>}
      </div>
      {phase === 'idle' && <button type="button" className="mh-big" onClick={start}>Start the timer<Vn>Bắt đầu tính giờ</Vn></button>}
      {phase === 'hold' && <button type="button" className="mh-big wait" onClick={() => setPhase('idle')}>Someone wobbled! Start again<Vn>Có người bị lắc! Làm lại</Vn></button>}
      {phase === 'ask' && (
        <>
          <div className="mh-alibi">Did everyone stay on one leg?<span className="mh-vn">Mọi người có đứng vững một chân không?</span></div>
          <div className="mh-votes">
            <button type="button" className="i" onClick={() => { setPhase('done'); onDone({ pts: CHALLENGE_PTS, right: true, data: {} }) }}>Yes, we did it!<span className="mh-vn">Có, cả nhà làm được!</span></button>
            <button type="button" className="g" onClick={start}>Try again<span className="mh-vn">Thử lại</span></button>
          </div>
        </>
      )}
      {phase === 'done' && <After ch={ch} good head="Well done!" headVn="Giỏi lắm!" />}
    </>
  )
}

/** The challenge for a memory, or nothing if it has none. */
export function Challenge({ ch, saved, onDone, onVote, seed }) {
  if (!ch || ch.kind === 'none') return null
  if (ch.kind === 'choice' && !(ch.options?.length >= 2)) return null
  const C = { choice: Choice, ruler: Ruler, prints: Prints, pose: Pose }[ch.kind]
  if (!C) return null
  return <section className="mh-ch"><C ch={ch} saved={saved} onDone={onDone} onVote={onVote} seed={seed} /></section>
}

export { Print }
