// SCREEN 8. There and back, in real time. The echo must take 2 seconds: the student taps a flag,
// the cliff stands there, and the drum hit goes to it and comes back while a clock runs. The flag
// at 686 m is the usual mistake (2 × 343): its echo takes 4 seconds, and they hear it. Then the
// other way round, typed: an echo of 4 seconds, how far away is the cliff?
import { useMemo, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import cliffPic from '../../../../../../classroom/content/y7-science/U06_2/images/cliff.jpg'
import drumHit from '../../U06_1/media/drumhit.mp3'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, svgText, t, unitsFor, useFrames, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { play, stopAll } from '../../../../utils/soundDesk.js'
import { AIR, cliffMark, echoTime } from '../../../../utils/echoMarks.js'
import { worth } from '../../../../utils/soundMarks.js'
import { arcs, drummer } from '../art.js'
import { BACK_INK, OUT_INK } from './guesses.js'

const FLAGS = [100, 343, 686]
const WANT = 2
const LATER = 4

export function Cliff({ lang, done, data, onDone }) {
  const sounds = useSounds({ hit: drumHit })
  const [phase, setPhase] = useState(done ? 'told' : 'place') // place → run → found → sum → told
  const [cliff, setCliff] = useState(done ? 686 : null)
  const [tried, setTried] = useState([])
  const [note, setNote] = useState(null)
  const [typed, setTyped] = useState('')
  const [running, setRunning] = useState(false)
  const misses = useRef(0)
  const marks = useRef(data?.marks || [0, 0])
  const t0 = useRef(null)
  const { later, clear } = useLater()

  const run = (m, then) => {
    clear(); stopAll()
    const s = echoTime(m)
    play(sounds.hit, { loud: 0.95 })
    play(sounds.hit, { loud: 0.45, when: s })
    t0.current = performance.now()
    setRunning(true)
    later(s * 1000 + 250, () => { setRunning(false); then?.() })
  }
  const place = (m) => {
    setCliff(m); setNote(null); setPhase('run')
    run(m, () => {
      if (echoTime(m) === WANT) { marks.current = [worth(misses.current), 0]; misses.current = 0; setPhase('found'); return }
      misses.current += 1
      setTried((l) => [...l, m]); setPhase('place')
      setNote(m > AIR
        ? t(lang, 'Too long: 4 seconds. The sound goes there AND back. Tap a nearer flag.', 'Trop long : 4 secondes. Le son fait l’aller ET le retour. Touche un drapeau plus proche.', 'יותר מדי זמן: 4 שניות. הקול הולך וגם חוזר. לחצו על דגל קרוב יותר.')
        : t(lang, 'That was too quick. Tap a flag that is further away.', 'C’était trop rapide. Touche un drapeau plus loin.', 'זה היה מהר מדי. לחצו על דגל רחוק יותר.'))
    })
  }
  const check = (e) => {
    e?.preventDefault()
    const how = cliffMark(typed, LATER)
    if (!how) return
    if (how === 'right') {
      marks.current = [marks.current[0], worth(misses.current)]
      setCliff(686); setNote(null); setPhase('told'); run(686)
      onDone(marks.current[0] + marks.current[1], { marks: marks.current })
      return
    }
    misses.current += 1
    setNote(how === 'both' ? t(lang, '1372 m is there AND back. How far is one way?', '1372 m, c’est l’aller ET le retour. Et un seul trajet ?', '1372 m זה הלוך וגם חזור. כמה זה בכיוון אחד?')
      : misses.current > 1 ? t(lang, 'There and back: 4 × 343 = 1372 m. Now take half.', 'Aller et retour : 4 × 343 = 1372 m. Prends la moitié.', 'הלוך וחזור: 4 × 343 = 1372 m. עכשיו קחו חצי.')
        : t(lang, 'Not yet. An echo of 2 seconds was 343 m. And 4 seconds?', 'Pas encore. Un écho de 2 secondes : 343 m. Et 4 secondes ?', 'עוד לא. הד של 2 שניות היה 343 m. ו-4 שניות?'))
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'An echo goes there and back: double the distance. So divide by 2.', 'Un écho fait l’aller et le retour : le double de la distance. Donc divise par 2.', 'הד עושה הלוך וחזור: פי שניים מהמרחק. לכן מחלקים ב-2.')
        : phase === 'sum' ? t(lang, 'Now the echo takes 4 seconds. How far away is the cliff?', 'Maintenant, l’écho met 4 secondes. À quelle distance est la falaise ?', 'עכשיו ההד לוקח 4 שניות. כמה רחוק הצוק?')
          : t(lang, 'Put the cliff where the echo takes 2 seconds.', 'Place la falaise pour que l’écho mette 2 secondes.', 'שימו את הצוק במקום שבו ההד לוקח 2 שניות.')}
      say={told ? { kind: 'good', text: t(lang, '4 × 343 = 1372 m there and back. 1372 ÷ 2 = 686 m.', '4 × 343 = 1372 m aller et retour. 1372 ÷ 2 = 686 m.', '4 × 343 = 1372 m הלוך וחזור. חצי מזה: 686 m.') }
        : note ? { kind: 'miss', text: note }
          : phase === 'found' ? { kind: 'good', text: t(lang, '1 second there, 1 second back: 343 m away.', '1 seconde pour aller, 1 seconde pour revenir : 343 m.', 'שנייה אחת הלוך, שנייה אחת חזור: 343 m.') }
            : { kind: 'hint', text: phase === 'sum' ? t(lang, 'Type the number of metres, then press Check.', 'Écris le nombre de mètres, puis appuie sur Vérifier.', 'כתבו את מספר המטרים, ואז לחצו על בדיקה.')
              : phase === 'run' ? t(lang, 'Watch the clock and listen.', 'Regarde l’horloge et écoute.', 'הסתכלו על השעון והקשיבו.') : t(lang, 'Sound on! Tap one of the three flags.', 'Mets le son ! Touche un des trois drapeaux.', 'הדליקו את הקול! לחצו על אחד משלושת הדגלים.') }}
      actions={phase === 'found' ? <Go icon={Check} onClick={() => { setPhase('sum'); setCliff(null); t0.current = null }}>{t(lang, 'One more', 'Encore une', 'עוד אחד')}</Go>
        : phase === 'sum' ? <Go icon={Check} disabled={!typed.trim()} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>
          : told ? <Go tone="plain" icon={RotateCcw} disabled={running} onClick={() => run(686)}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}>
      {(box) => {
        const pad = box.w < 700 ? 10 : 24
        const size = Math.max(22, Math.min(48, box.w * 0.04))
        const tall = (box.w - 2 * pad) * 1.12 // on a phone held upright: no more sky than that
        return (
          <div className="flex h-full flex-col justify-center" style={{ padding: `${pad * 0.6}px ${pad}px` }}>
            <div className="relative h-full overflow-hidden rounded-3xl border-2 border-slate-300 dark:border-slate-700" style={{ maxHeight: tall }}>
              <Stage box={{ w: box.w - 2 * pad, h: Math.min(tall, box.h - pad * 1.2) }} cliff={cliff} tried={tried} t0={t0} lang={lang} onFlag={phase === 'place' ? place : null} flags={phase !== 'sum' && !told} right={phase === 'found' ? 343 : told ? 686 : null} legs={!running && cliff > 100} />
              <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute left-3 top-3 rounded-xl bg-white/90 px-3.5 py-1.5 text-sm font-black text-slate-900 shadow sm:text-xl short:!px-2 short:!py-0.5 short:!text-xs">{t(lang, 'Sound goes 343 m in 1 second.', 'Le son fait 343 m en 1 seconde.', 'הקול עובר 343 m בשנייה אחת.')}</span>
              {phase === 'sum' && (
                <form onSubmit={check} className="absolute inset-x-0 top-[34%] mx-auto flex w-max max-w-[94%] items-center gap-3 rounded-3xl bg-white/95 px-5 py-3 text-slate-900 shadow-2xl animate-in fade-in zoom-in-90 duration-300 sm:px-8 sm:py-5 short:!top-[22%] short:!py-1.5" dir={lang === 'he' ? 'rtl' : undefined}>
                  <label className="flex items-center gap-3 text-2xl font-black sm:text-4xl short:!text-xl">
                    <input dir="ltr" autoFocus inputMode="numeric" value={typed} onChange={(e) => setTyped(e.target.value.replace(/[^\d.,\s]/g, '').slice(0, 7))} aria-label={t(lang, 'How far, in metres', 'La distance, en mètres', 'המרחק במטרים')}
                      className="h-16 w-40 rounded-2xl border-4 border-[#c25e12] bg-white text-center text-3xl font-black tabular-nums outline-none focus:ring-4 focus:ring-orange-200 sm:h-20 sm:w-56 sm:text-5xl short:!h-11 short:!w-32 short:!text-2xl" />
                    {t(lang, 'metres', 'mètres', 'מטרים')}
                  </label>
                </form>
              )}
              {(phase === 'found' || told) && <div className={`pointer-events-none absolute inset-x-0 flex justify-center ${box.w < box.h * 1.05 ? 'top-[44%]' : 'top-[8%]'}`}><Told size={size}><span dir="ltr">{told ? '686 m' : '343 m'}</span></Told></div>}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Stage({ box, cliff, tried, t0, lang, onFlag, flags, right, legs }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 480, wide: 760 })
    const floor = H - (upright ? 150 : 118)
    const s = Math.min(upright ? 0.62 : 0.85, (floor - 40) / 290)
    const x0 = (upright ? 62 : 90) + 60 * s
    return { W, H, upright, floor, s, x0, px: (W - x0 - (upright ? 74 : 130)) / 686, mid: floor - 128 * s }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const out = useRef(null)
  const back = useRef(null)
  const time = useRef(null)
  const at = (m) => g.x0 + m * g.px
  useFrames(() => {
    if (!out.current) return
    const s = t0.current == null || cliff == null ? null : (performance.now() - t0.current) / 1000
    const one = cliff == null ? 0 : cliff / AIR
    const d = s == null ? 0 : s * AIR * g.px
    const L = (cliff || 0) * g.px
    out.current.setAttribute('d', s != null && s < one ? arcs(g.x0, g.mid, d, 1, 90 * g.s + 20) : '')
    back.current.setAttribute('d', s != null && s >= one && s < 2 * one ? arcs(g.x0 + L, g.mid, d - L, -1, 90 * g.s + 20) : '')
    time.current.textContent = (s == null ? 0 : Math.min(2 * one, s)).toFixed(1)
  })
  const f = g.upright ? 32 : 34
  const cw = 316
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A drummer, a flat field, and flags 100, 343 and 686 metres away', 'Un joueur de tambour, un champ, et des drapeaux à 100, 343 et 686 mètres', 'מתופף, שדה שטוח ודגלים במרחק 100, 343 ו-686 מטר')}>
      <defs><linearGradient id="unit-u062-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc8ee" /><stop offset="1" stopColor="#e3f3fb" /></linearGradient></defs>
      <rect width={g.W} height={g.H} fill="url(#unit-u062-sky)" />
      <rect y={g.floor} width={g.W} height={g.H} fill="#d9a873" /><path d={`M0 ${g.floor}H${g.W}`} stroke={INK} strokeWidth="4" />
      {cliff != null && (
        <g key={cliff} className="animate-in fade-in slide-in-from-bottom-8 duration-300">
          <clipPath id="unit-u062-cliff"><rect x={at(cliff)} y="0" width={g.W} height={g.floor} /></clipPath>
          <g clipPath="url(#unit-u062-cliff)">{[0, 1, 2, 3, 4, 5].map((k) => <image key={k} href={cliffPic} x={at(cliff) + k * (g.floor * 1.4 - 2)} y="0" width={g.floor * 1.4} height={g.floor} preserveAspectRatio="xMidYMid slice" />)}</g>
          <path d={`M${at(cliff)} 0V${g.floor}`} stroke={INK} strokeWidth="6" />
        </g>
      )}
      <path ref={out} d="" fill="none" stroke={OUT_INK} strokeWidth="8" strokeLinecap="round" />
      <path ref={back} d="" fill="none" stroke={BACK_INK} strokeWidth="17" strokeLinecap="round" />
      <g dangerouslySetInnerHTML={{ __html: drummer(g.x0 - 68 * g.s, g.floor, g.s, 1) }} />
      {FLAGS.map((m) => flags && (
        <g key={m} role={onFlag && !tried.includes(m) ? 'button' : undefined} tabIndex={onFlag && !tried.includes(m) ? 0 : undefined} aria-label={`${m} m`} className={onFlag && !tried.includes(m) ? 'cursor-pointer' : ''} opacity={tried.includes(m) && cliff !== m ? 0.4 : 1}
          onClick={() => onFlag && !tried.includes(m) && onFlag(m)} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && onFlag && !tried.includes(m)) { e.preventDefault(); onFlag(m) } }}>
          <rect x={at(m) - 56} y={g.floor - 96} width="112" height={g.H - g.floor + 92} fill="transparent" />
          <path d={`M${at(m)} ${g.floor + 6}V${g.floor - 84}`} stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d={`M${at(m)} ${g.floor - 84}h52l-14 20l14 20h-52Z`} fill={right === m ? '#3d7a1c' : onFlag && !tried.includes(m) ? '#c25e12' : '#64748b'} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          {onFlag && !tried.includes(m) && <circle cx={at(m)} cy={g.floor + 6} r="12" fill="#ffc800" stroke={INK} strokeWidth="4" className="animate-pulse" />}
          <rect x={at(m) - 58} y={g.floor + 22} width="116" height={f + 16} rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
          <text x={at(m)} y={g.floor + 22 + f * 0.92 + 4} textAnchor="middle" fontFamily={FONT} fontSize={f} fontWeight="800" fill={INK}>{m} m</text>
        </g>
      ))}
      {legs && [1, -1].map((way) => { // the sound has gone there and back: both ways stay on the picture
        const [a, b, y] = [g.x0 + (g.upright ? 8 : 44), at(cliff) - 10, g.floor - (way > 0 ? 182 : 126)]
        const tip = way > 0 ? b : a
        const [mid, ink] = [(a + b) / 2, way > 0 ? OUT_INK : BACK_INK]
        return (
          <g key={way} className="pointer-events-none animate-in fade-in duration-500">
            <path d={`M${way > 0 ? a : a + 18} ${y}H${way > 0 ? b - 18 : b}`} stroke={ink} strokeWidth={way > 0 ? 8 : 14} /><path d={`M${tip} ${y}l${-way * 30} -20v40Z`} fill={ink} />
            <rect x={mid - 104} y={y - 23} width="208" height="46" rx="14" fill="#fff" stroke={ink} strokeWidth="4" />
            <text x={mid} y={y + 11} fontFamily={FONT} fontSize={lang === 'fr' ? 27 : 31} fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{way > 0 ? t(lang, `there: ${cliff} m`, `aller : ${cliff} m`, `הלוך: ${cliff} m`) : t(lang, `back: ${cliff} m`, `retour : ${cliff} m`, `חזור: ${cliff} m`)}</text>
          </g>
        )
      })}
      <g transform={`translate(${g.W - cw - 14} ${g.upright ? 96 : 14})`}>
        <rect width={cw} height="82" rx="20" fill="#17324a" />
        <text ref={time} x="82" y="61" textAnchor="middle" fontFamily={FONT} fontSize="62" fontWeight="800" fill="#fff">0.0</text>
        <text x="152" y="54" fontFamily={FONT} fontSize="29" fontWeight="800" fill="#fff" {...svgText(lang)}>{t(lang, 'seconds', 'secondes', 'שניות')}</text>
      </g>
    </svg>
  )
}
