// "FIND IT IN THE DARK", the bat. It makes a sound and an echo comes back. The student has what
// the bat has: how long the echo took (the bar) and where it came from (the orange arrow). They
// tap the place, and the light goes on. To scale and 100 times slower than real, as on the
// classroom deck (moth.jsx). The calls are made in the browser: real ones are too high to hear.
//
//   scene.rounds  [{ at: a place's id, or null: no moth }]     scene.places  'line' or 'fan'
import { useMemo, useRef, useState } from 'react'
import { ArrowRight, Radio, RotateCcw } from 'lucide-react'
import batPic from '../../../../../../classroom/content/y7-science/U06_2/images/bat.jpg'
import mothPic from '../../../../../../classroom/content/y7-science/U06_2/images/moth.webp'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, svgText, t, unitsFor, useFrames, useLater } from '../../../../components/scenes/kit.js'
import { chirp, stopAll } from '../../../../utils/soundDesk.js'
import { worth } from '../../../../utils/soundMarks.js'
import { BACK, OUT } from '../lesson/guesses.js'

// far: 1, 2 or 3 hundredths of a second there and back (1.7, 3.4 and 5.1 metres away)
const PLACES = {
  line: [{ id: 'near', far: 1, up: 0 }, { id: 'middle', far: 2, up: 0 }, { id: 'far', far: 3, up: 0 }],
  fan: [1, 2, 3].flatMap((far) => [{ id: `${far}up`, far, up: 1 }, { id: `${far}down`, far, up: -1 }]),
}
const EMPTY = 3.6 // seconds the bat waits before it gives up
const n1 = (v) => v.toFixed(1)
const rad = (d) => (d * Math.PI) / 180
const arc = (cx, cy, r, a0, a1) => `M${n1(cx + r * Math.cos(rad(a0)))} ${n1(cy + r * Math.sin(rad(a0)))}A${n1(r)} ${n1(r)} 0 0 1 ${n1(cx + r * Math.cos(rad(a1)))} ${n1(cy + r * Math.sin(rad(a1)))}`

export function Bat({ scene, lang, done, onDone }) {
  const { rounds, places } = scene
  const list = PLACES[places]
  const [round, setRound] = useState(done ? rounds.length - 1 : 0)
  const [phase, setPhase] = useState(done ? 'light' : 'ready') // ready → call → heard → light
  const [tried, setTried] = useState([])
  const [note, setNote] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const t0 = useRef(null)
  const { later, clear } = useLater()
  const moth = list.find((p) => p.id === rounds[round].at) || null
  const wait = moth ? moth.far : EMPTY
  const last = round === rounds.length - 1

  const call = () => {
    clear(); stopAll()
    chirp({ loud: 0.8 })
    if (moth) chirp({ loud: 0.4, when: wait })
    t0.current = performance.now()
    if (phase === 'light') return
    setPhase('call'); setNote(null)
    later(wait * 1000 + 250, () => setPhase('heard'))
  }
  const answer = (id) => {
    if ((moth?.id ?? null) === id) {
      got.current += worth(misses.current); misses.current = 0
      setPhase('light'); setNote(null)
      if (last && !done) onDone(got.current)
      return
    }
    misses.current += 1
    setTried((l) => [...l, id ?? 'none'])
    const p = list.find((x) => x.id === id)
    setNote(!moth ? t(lang, 'Nothing there. The bar stayed blue: did an echo come back?', 'Rien ici. La barre est restée bleue : un écho est-il revenu ?', 'אין שם כלום. הפס נשאר כחול: האם חזר הד?')
      : !p ? t(lang, 'An echo did come back, so something is there. Look at the orange arrow.', 'Un écho est revenu : il y a quelque chose. Regarde la flèche orange.', 'הד כן חזר, אז יש שם משהו. הסתכלו על החץ הכתום.')
        : p.far !== moth.far ? (p.far < moth.far
          ? t(lang, 'Nothing there. The echo took longer: look further away.', 'Rien ici. L’écho a mis plus longtemps : cherche plus loin.', 'אין שם כלום. ההד לקח יותר זמן: חפשו רחוק יותר.')
          : t(lang, 'Nothing there. The echo was quicker: look nearer.', 'Rien ici. L’écho était plus rapide : cherche plus près.', 'אין שם כלום. ההד היה מהיר יותר: חפשו קרוב יותר.'))
          : t(lang, 'The right distance, but look where the orange arrow comes from.', 'La bonne distance, mais regarde d’où vient la flèche orange.', 'המרחק נכון, אבל הסתכלו מאיפה בא החץ הכתום.'))
  }
  const go = () => { clear(); t0.current = null; setRound(round + 1); setPhase('ready'); setTried([]); setNote(null) }
  const heard = phase === 'heard'
  const light = phase === 'light'
  return (
    <Frame lang={lang} dark done={done || (last && light)}
      ask={light ? (moth ? t(lang, 'There it is!', 'Le voilà !', 'הנה הוא!') : t(lang, 'No echo, so no moth.', 'Pas d’écho, donc pas de papillon.', 'אין הד, אז אין עש.'))
        : heard ? t(lang, 'Where is the moth? Tap the place.', 'Où est le papillon de nuit ? Touche l’endroit.', 'איפה העש? לחצו על המקום.')
          : t(lang, 'You are the bat. Find a moth in the dark.', 'Tu es la chauve-souris. Trouve un papillon de nuit dans le noir.', 'אתם העטלף. מצאו עש בחושך.')}
      say={light ? { kind: 'good', text: !moth ? t(lang, 'The sound hit nothing, so nothing came back.', 'Le son n’a rien touché : rien n’est revenu.', 'הקול לא פגע בכלום, אז שום דבר לא חזר.')
        : moth.far === 1 ? t(lang, '0.01 seconds there and back: very near.', '0,01 seconde aller et retour : tout près.', '0.01 שניות הלוך וחזור: קרוב מאוד.')
          : moth.far === 3 ? t(lang, '0.03 seconds there and back: far away.', '0,03 seconde aller et retour : loin.', '0.03 שניות הלוך וחזור: רחוק.')
            : t(lang, 'The time tells you how far. The arrow tells you where.', 'Le temps dit la distance. La flèche dit où.', 'הזמן אומר כמה רחוק. החץ אומר איפה.') }
        : note ? { kind: 'miss', text: note }
          : { kind: 'hint', text: phase === 'ready' ? t(lang, 'Sound on! Press Make a sound.', 'Mets le son ! Appuie sur Faire un son.', 'הדליקו את הקול! לחצו על השמעת קול.')
            : phase === 'call' ? t(lang, 'Watch the bar. It turns orange when the echo comes back.', 'Regarde la barre. Elle devient orange quand l’écho revient.', 'הסתכלו על הפס. הוא נעשה כתום כשההד חוזר.')
              : places === 'line' ? t(lang, 'The bar is the time. Short bar: near. Long bar: far.', 'La barre, c’est le temps. Barre courte : proche. Barre longue : loin.', 'הפס הוא הזמן. פס קצר: קרוב. פס ארוך: רחוק.')
                : t(lang, 'The bar says how far. The arrow says where.', 'La barre dit la distance. La flèche dit où.', 'הפס אומר כמה רחוק. החץ אומר איפה.') }}
      actions={light && !last ? <Go icon={ArrowRight} onClick={go}>{t(lang, 'Next moth', 'Un autre', 'העש הבא')}</Go>
        : <Go tone={phase === 'ready' || phase === 'call' ? 'next' : 'plain'} icon={phase === 'ready' || phase === 'call' ? Radio : RotateCcw} disabled={phase === 'call'} onClick={call}>{phase === 'ready' || phase === 'call' ? t(lang, 'Make a sound', 'Faire un son', 'השמעת קול') : t(lang, 'Again', 'Encore', 'שוב')}</Go>}>
      {(box) => (
        <>
          <Night box={box} list={list} moth={moth} wait={wait} phase={phase} tried={tried} t0={t0} lang={lang} onPick={heard ? answer : null} />
          {places === 'fan' && !light && (
            <button type="button" onClick={() => answer(null)} disabled={!heard || tried.includes('none')} style={{ bottom: box.w < box.h * 1.05 ? (214 * box.w) / 900 : '9%' }} className={`absolute end-3 rounded-2xl border-[3px] border-b-[6px] px-4 py-2 text-base font-black transition-all active:translate-y-0.5 sm:end-6 sm:text-xl short:!py-1 short:!text-sm ${tried.includes('none') ? 'border-slate-600 bg-slate-700 text-slate-400 line-through' : heard ? 'border-slate-300 bg-white text-slate-900 hover:border-[#1cb0f6]' : 'border-slate-700 bg-slate-800 text-slate-500'}`}>
              {t(lang, 'no moth here', 'pas de papillon ici', 'אין כאן עש')}
            </button>
          )}
        </>
      )}
    </Frame>
  )
}

function Night({ box, list, moth, wait, phase, tried, t0, lang, onPick }) {
  const g = useMemo(() => {
    const low = box.h < 330 // a phone held sideways: fewer units, so bigger words
    const { W, H, upright } = unitsFor(box, { tall: low ? 560 : 800, wide: 900 })
    const s = upright ? 0.46 : low ? 0.56 : 0.84 // the bat
    const mx = upright ? 160 : low ? 230 : 330
    const my = H * (upright ? 0.4 : 0.42)
    const step = Math.min(low ? 300 : 400, (W - mx - (upright ? 80 : 150)) / 3)
    const lean = upright ? 33 : 12
    return { W, H, upright, s, mx, my, step, barX: upright ? 60 : W * 0.28, barW: upright ? W - 120 : W * 0.5, barY: H - (upright ? 150 : low ? 88 : 124), place: (p) => ({ x: mx + p.far * step * Math.cos(rad(p.up * lean)), y: my - p.far * step * Math.sin(rad(p.up * lean)), a: -p.up * lean }) }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const out = useRef(null)
  const back = useRef(null)
  const bar = useRef(null)
  const at = moth && g.place(moth)
  const heard = phase === 'heard' || phase === 'light'
  useFrames(() => {
    if (!out.current) return
    const s = t0.current == null ? null : (performance.now() - t0.current) / 1000
    let a = ''
    let b = ''
    if (s != null && s < 4) {
      const gone = s * 2 * g.step
      for (const k of [0, 30, 60]) {
        if (gone - k > 30 && gone - k < g.W * 1.2) a += arc(g.mx, g.my, gone - k, -36, 36)
        if (moth) {
          const far = moth.far * g.step
          const come = gone - far - k
          const left = far - come
          // it is seen only close to the bat, or it would show where the moth is
          if (come > 0 && left > 14 && left < g.step * 0.5) { const open = Math.min(34, (80 / come) * 57.3); b += arc(at.x, at.y, come, 180 + at.a - open, 180 + at.a + open) }
        }
      }
    }
    out.current.setAttribute('d', a)
    back.current.setAttribute('d', b)
    bar.current.setAttribute('width', n1(((s == null ? (phase === 'light' && moth ? wait : 0) : Math.min(wait, s)) / 4) * g.barW))
  })
  const f = g.upright ? 36 : 30
  const r = g.upright ? 62 : g.H < 600 ? 44 : 66
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A bat in the dark', 'Une chauve-souris dans le noir', 'עטלף בחושך')}>
      <rect width={g.W} height={g.H} fill="#0b151d" />
      <image href={batPic} x={g.mx - 448 * g.s} y={g.my - 324 * g.s} width={820 * g.s} height={783 * g.s} style={{ mixBlendMode: 'screen' }} />
      <path ref={out} d="" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path ref={back} d="" fill="none" stroke={BACK} strokeWidth="16" strokeLinecap="round" />
      {heard && moth && (
        <g transform={`rotate(${at.a} ${g.mx} ${g.my})`} className="animate-in fade-in duration-300">
          <path d={`M${n1(g.mx + Math.min(g.step * 0.56, g.step - r - 18))} ${g.my}H${g.mx + 62}`} stroke={BACK} strokeWidth="17" strokeLinecap="round" /><path d={`M${g.mx + 84} ${g.my - 36}L${g.mx + 32} ${g.my}L${g.mx + 84} ${g.my + 36}Z`} fill={BACK} />
        </g>
      )}
      {list.map((p) => {
        const q = g.place(p)
        const bad = tried.includes(p.id)
        const here = phase === 'light' && moth?.id === p.id
        if (here) {
          return (
            <g key={p.id} className="animate-in fade-in duration-500">
              <circle cx={q.x} cy={q.y} r={r * 1.7} fill="#ffe9a8" opacity="0.2" /><circle cx={q.x} cy={q.y} r={r * 1.2} fill="#ffe9a8" opacity="0.3" />
              <circle cx={q.x} cy={q.y} r={r * 1.35} fill="none" stroke="#7bdc3a" strokeWidth="9" />
              <image href={mothPic} x={q.x - r * 1.35} y={q.y - r * 1.08} width={r * 2.7} height={r * 2.16} transform={`rotate(-70 ${q.x} ${q.y})`} />
            </g>
          )
        }
        if (phase === 'light') return null
        const on = onPick && !bad
        return (
          <g key={p.id} role="button" tabIndex={on ? 0 : -1} aria-label={t(lang, `Place ${p.far}, ${p.up > 0 ? 'up' : p.up < 0 ? 'down' : 'straight on'}`, `Endroit ${p.far}, ${p.up > 0 ? 'en haut' : p.up < 0 ? 'en bas' : 'tout droit'}`, `מקום ${p.far}, ${p.up > 0 ? 'למעלה' : p.up < 0 ? 'למטה' : 'ישר'}`)} className={on ? 'cursor-pointer outline-none' : ''}
            onClick={() => on && onPick(p.id)} onKeyDown={(e) => { if (on && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onPick(p.id) } }}>
            <circle cx={q.x} cy={q.y} r={r} fill={bad ? '#1e293b' : on ? '#ffffff' : '#1e293b'} fillOpacity={on ? 0.16 : 0.6} stroke={bad ? '#64748b' : on ? '#ffffff' : '#475569'} strokeWidth="6" strokeDasharray={bad ? undefined : '16 12'} className={on ? 'animate-pulse' : ''} />
            <text x={q.x} y={q.y + r * 0.34} textAnchor="middle" fontFamily={FONT} fontSize={r} fontWeight="800" fill={bad ? '#64748b' : on ? '#fff' : '#64748b'} className="pointer-events-none">{bad ? '×' : '?'}</text>
          </g>
        )
      })}
      <text x={g.barX} y={g.barY - 18} fontFamily={FONT} fontSize={f} fontWeight="800" fill="#fff" {...svgText(lang)}>{t(lang, 'time for the echo (100 times slower)', 'temps de l’écho (100 fois plus lent)', 'הזמן של ההד (לאט פי 100)')}</text>
      <rect x={g.barX} y={g.barY} width={g.barW} height="32" rx="9" fill="#fff" opacity="0.17" />
      <rect ref={bar} x={g.barX} y={g.barY} width="0" height="32" rx="9" fill={heard && moth ? BACK : OUT} />
      {[1, 2, 3].map((k) => <g key={k}><path d={`M${g.barX + (g.barW * k) / 4} ${g.barY}v42`} stroke="#fff" strokeWidth="4" /><text x={g.barX + (g.barW * k) / 4} y={g.barY + 74} textAnchor="middle" fontFamily={FONT} fontSize={f} fontWeight="800" fill="#fff">{`${lang === 'fr' ? '0,0' : '0.0'}${k} s`}</text></g>)}
    </svg>
  )
}
