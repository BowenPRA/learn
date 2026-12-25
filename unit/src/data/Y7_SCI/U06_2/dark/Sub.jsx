// "FIND IT IN THE DARK", the submarine in a black cave. One arrow moves it one square, and every
// move sends a ping: the rocks light up as the sound reaches them, the near ones first, then fade.
// Rocks once seen stay faintly in view, so nobody has to remember the way. A bump costs nothing.
// On a phone held upright the cave is turned on its side. The way through: utils/echoMarks.js.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Radio } from 'lucide-react'
import drumHit from '../../U06_1/media/drumhit.mp3'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { t, useBox, useFrames, useSounds } from '../../../../components/scenes/kit.js'
import { chirp, play, stopAll } from '../../../../utils/soundDesk.js'
import { maze, rocksFrom } from '../../../../utils/echoMarks.js'
import { BACK, OUT } from '../lesson/guesses.js'

const SLOW = 0.2 // seconds the sound takes for one square, there and back
const FADE = 1.5
const KEPT = 0.34 // how bright a rock stays once it has been seen
const MOVES = [
  { id: 'left', dx: -1, dy: 0, Icon: ArrowLeft, words: ['Left', 'À gauche', 'שמאלה'] },
  { id: 'up', dx: 0, dy: -1, Icon: ArrowUp, words: ['Up', 'En haut', 'למעלה'] },
  { id: 'down', dx: 0, dy: 1, Icon: ArrowDown, words: ['Down', 'En bas', 'למטה'] },
  { id: 'right', dx: 1, dy: 0, Icon: ArrowRight, words: ['Right', 'À droite', 'ימינה'] },
]
const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }

export function Sub({ lang, done, onDone }) {
  const [size, box] = useBox()
  return (
    <div ref={size} className="absolute inset-0">
      {box && <Cave key={box.w < box.h} upright={box.w < box.h} lang={lang} done={done} onDone={onDone} />}
    </div>
  )
}

function Cave({ upright, lang, done, onDone }) {
  const m = useMemo(() => maze(upright), [upright])
  const sounds = useSounds({ bump: drumHit })
  const [at, setAt] = useState(done ? m.end : m.start)
  const [face, setFace] = useState('right')
  const [moved, setMoved] = useState(0)
  const [bump, setBump] = useState(null) // { x, y, n }
  const [told, setTold] = useState(done)
  const ping = useRef({ t0: null, rocks: [], from: m.start })
  const seen = useRef(new Set())

  const send = useCallback((from, loud = true) => {
    const rocks = rocksFrom(m, from)
    ping.current.rocks.forEach((r) => seen.current.add(`${r.x},${r.y}`))
    ping.current = { t0: performance.now(), rocks, from }
    if (loud) { stopAll(); chirp({ from: 1250, to: 1150, ms: 90, loud: 0.5 }); chirp({ from: 1250, to: 1150, ms: 90, loud: 0.2, when: rocks[0].far * SLOW }) }
  }, [m])
  // the first ping shows itself, silently: the page may not make a sound before a tap
  useEffect(() => { if (!done) send(m.start, false) }, [done, m, send])

  const move = useCallback((id) => {
    if (told) return
    const d = MOVES.find((x) => x.id === id)
    const to = { x: at.x + d.dx, y: at.y + d.dy }
    if (d.dx) setFace(id)
    if (m.rock(to.x, to.y)) {
      seen.current.add(`${to.x},${to.y}`)
      setBump((b) => ({ ...to, n: (b?.n || 0) + 1 }))
      stopAll(); play(sounds.bump, { loud: 0.55, rate: 0.7 })
      return
    }
    setBump(null); setAt(to); setMoved((n) => n + 1)
    send(to)
    if (to.x === m.end.x && to.y === m.end.y) { setTold(true); onDone(1) }
  }, [told, at, m, send, sounds, onDone])

  useEffect(() => {
    const key = (e) => { if (KEYS[e.key]) { e.preventDefault(); move(KEYS[e.key]) } }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [move])

  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'You found the treasure with echoes!', 'Tu as trouvé le trésor grâce aux échos !', 'מצאתם את האוצר בעזרת הדים!') : t(lang, 'Take the submarine to the gold.', 'Emmène le sous-marin jusqu’à l’or.', 'הביאו את הצוללת אל הזהב.')}
      say={told ? { kind: 'good', text: t(lang, 'Near rocks lit up first: their echoes came back first.', 'Les rochers proches se sont allumés d’abord : leurs échos sont revenus d’abord.', 'הסלעים הקרובים נדלקו ראשונים: ההדים שלהם חזרו ראשונים.') }
        : bump ? { kind: 'miss', text: t(lang, 'Bump! That is rock. Try another arrow.', 'Boum ! C’est un rocher. Essaie une autre flèche.', 'בום! זה סלע. נסו חץ אחר.') }
          : { kind: 'hint', text: !moved ? t(lang, 'Press an arrow. Each move sends a ping and lights the rocks.', 'Appuie sur une flèche. Chaque pas envoie un « ping » et allume les rochers.', 'לחצו על חץ. כל צעד שולח פינג ומאיר את הסלעים.')
            : moved < 5 ? t(lang, 'Which rocks light up first: the near ones or the far ones?', 'Quels rochers s’allument d’abord : les proches ou les lointains ?', 'אילו סלעים נדלקים ראשונים: הקרובים או הרחוקים?')
              : t(lang, 'Dark again? Press Ping to see the rocks once more.', 'Trop sombre ? Appuie sur Ping pour revoir les rochers.', 'שוב חשוך? לחצו על פינג כדי לראות שוב את הסלעים.') }}
      actions={told ? null : (
        <div dir="ltr" className="flex items-center gap-1.5 sm:gap-2">
          <Go tone="plain" icon={Radio} onClick={() => send(at)} label={t(lang, 'Ping', 'Ping', 'פינג')} className="!px-3 sm:!px-4"><span className="max-sm:hidden">{t(lang, 'Ping', 'Ping', 'פינג')}</span></Go>
          {MOVES.map(({ id, Icon, words }) => <Go key={id} icon={Icon} label={t(lang, ...words)} onClick={() => move(id)} className="!px-3 sm:!px-4" />)}
        </div>
      )}>
      {(area) => {
        const cell = Math.min((area.w - 12) / m.w, (area.h - 12) / m.h)
        return (
          <div className="flex h-full items-center justify-center">
            <div className="relative" style={{ width: cell * m.w, height: cell * m.h }}>
              <Dark m={m} at={at} face={face} bump={bump} told={told} ping={ping} seen={seen} lang={lang}
                onTap={told ? null : (x, y) => { const [dx, dy] = [x - at.x - 0.5, y - at.y - 0.5]; if (Math.hypot(dx, dy) > 0.5) move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up') }} />
              {told && <Told className="!absolute left-1/2 top-2 -translate-x-1/2" size={Math.max(18, Math.min(34, area.w * 0.026))}>{t(lang, 'near echoes first', 'les échos proches d’abord', 'ההדים הקרובים קודם')}</Told>}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Dark({ m, at, face, bump, told, ping, seen, lang, onTap }) {
  const svg = useRef(null)
  const rocks = useMemo(() => m.rows.flatMap((r, y) => [...r].map((c, x) => (c === '#' ? { x, y, k: `${x},${y}`, r: 16 + ((x * 7 + y * 5) % 4) * 5 } : null)).filter(Boolean)), [m])
  useFrames(() => {
    const root = svg.current
    if (!root) return
    const { t0, rocks: hit, from } = ping.current
    const s = t0 == null ? 99 : (performance.now() - t0) / 1000
    const near = new Map(hit.map((r) => [`${r.x},${r.y}`, r.far]))
    for (const el of root.querySelectorAll('[data-k]')) {
      const k = el.dataset.k
      const far = near.get(k)
      const kept = seen.current.has(k) ? KEPT : 0
      const u = far == null ? -1 : s - far * SLOW
      const v = told ? 1 : u < 0 ? kept : Math.max(KEPT, Math.min(1, 1.25 - u / FADE))
      el.setAttribute('opacity', v.toFixed(2))
    }
    const ring = root.querySelector('[data-ring]')
    const r = (s / SLOW) * 100
    ring.setAttribute('cx', from.x * 100 + 50); ring.setAttribute('cy', from.y * 100 + 50)
    ring.setAttribute('r', r < 420 ? r.toFixed(0) : 0)
    ring.setAttribute('opacity', Math.max(0, 1 - r / 420).toFixed(2))
  })
  return (
    <svg ref={svg} viewBox={`0 0 ${m.w * 100} ${m.h * 100}`} className="absolute inset-0 h-full w-full touch-manipulation rounded-2xl" role="img" aria-label={t(lang, 'A dark cave under water, seen from above', 'Une grotte sombre sous l’eau, vue de dessus', 'מערה חשוכה מתחת למים, מבט מלמעלה')}
      onClick={(e) => { if (!onTap) return; const q = e.currentTarget.getScreenCTM().inverse(); onTap((q.a * e.clientX + q.e) / 100, (q.d * e.clientY + q.f) / 100) }}>
      <rect width={m.w * 100} height={m.h * 100} fill={told ? '#0d4a6b' : '#04121c'} style={{ transition: 'fill 1s' }} />
      {rocks.map((r) => <rect key={r.k} data-k={r.k} x={r.x * 100 + 3} y={r.y * 100 + 3} width="94" height="94" rx={r.r} fill="#8a5f38" stroke={BACK} strokeWidth="7" opacity="0" />)}
      <circle data-ring fill="none" stroke={OUT} strokeWidth="7" r="0" />
      {bump && <circle key={bump.n} cx={bump.x * 100 + 50} cy={bump.y * 100 + 50} r="46" fill="none" stroke="#ff7a6b" strokeWidth="12" className="animate-ping" style={{ animationIterationCount: 1, transformBox: 'fill-box', transformOrigin: 'center' }} />}
      <g transform={`translate(${m.end.x * 100 + 50} ${m.end.y * 100 + 50})`}>
        <circle r="58" fill="#ffc800" opacity="0.22" className="animate-pulse" />
        <path d="M-32 -4V26H32V-4Z" fill="#8a5a2b" stroke="#1f2937" strokeWidth="5" strokeLinejoin="round" /><path d="M-32 -4Q-32 -30 0 -30T32 -4Z" fill="#a86f38" stroke="#1f2937" strokeWidth="5" strokeLinejoin="round" />
        <path d="M-24 -6Q0 -22 24 -6Z" fill="#ffd54a" /><rect x="-7" y="-8" width="14" height="16" rx="3" fill="#ffd54a" stroke="#1f2937" strokeWidth="4" />
      </g>
      <g style={{ transform: `translate(${at.x * 100 + 50}px, ${at.y * 100 + 50}px)`, transition: 'transform .18s ease-out' }}>
        <g transform={face === 'left' ? 'scale(-1 1)' : undefined}>
          <path d="M-40 -14L-52 -24V24L-40 14Z" fill="#c28f00" stroke="#1f2937" strokeWidth="4" strokeLinejoin="round" />
          <ellipse rx="40" ry="24" fill="#ffc800" stroke="#1f2937" strokeWidth="5" /><rect x="-14" y="-38" width="24" height="17" rx="5" fill="#ffc800" stroke="#1f2937" strokeWidth="5" />
          <circle cx="16" cy="-2" r="9" fill="#bfe6f7" stroke="#1f2937" strokeWidth="4" /><circle cx="-10" cy="-2" r="7" fill="#bfe6f7" stroke="#1f2937" strokeWidth="4" />
        </g>
      </g>
    </svg>
  )
}
