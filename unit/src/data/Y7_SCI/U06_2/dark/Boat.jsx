// "FIND IT IN THE DARK", the boat. Tap the water: the boat goes there, sends one ping down (a real
// sonar ping) and leaves a dot where the echo came from. Four times slower than real. A tap while
// a ping is on its way is not lost: that dot is left, and the boat goes on.
//   valley   enough dots make a shape: what is down there?
//   wreck    a ship lies on a flat lake floor: stop over it. Then its real sonar picture.
import { useMemo, useRef, useState } from 'react'
import { Anchor } from 'lucide-react'
import pingSound from '../../../../../../classroom/content/y7-science/U06_2/images/ping.mp3'
import sonar from '../../../../../../classroom/content/y7-science/U06_2/images/ship-sonar.jpg'
import { Frame, Go, Tile, Told } from '../../../../components/scenes/kit.jsx'
import { FONT, svgText, t, unitsFor, useFrames, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { play, stopAll } from '../../../../utils/soundDesk.js'
import { LAKE, VALLEY, WATER, echoTime, isWreck } from '../../../../utils/echoMarks.js'
import { worth } from '../../../../utils/soundMarks.js'
import { boat } from '../art.js'
import { BACK, OUT } from '../lesson/guesses.js'

const SLOW = 4
const SAIL = 550 // ms the boat takes to move
const ENOUGH = 5
const n1 = (v) => v.toFixed(1)
const cup = (x, y, r, up) => { const a = up ? 1 : -1; return `M${n1(x - r)} ${n1(y + a * r * 0.42)}Q${n1(x)} ${n1(y - a * r * 0.42)} ${n1(x + r)} ${n1(y + a * r * 0.42)}` }

const SHAPES = [
  { id: 'mountain', d: 'M4 44 L20 40 Q36 34 46 12 Q54 2 62 14 Q72 36 90 40 L104 44 Z', words: ['a mountain', 'une montagne', 'הר'] },
  { id: 'flat', d: 'M4 34 Q30 31 54 34 T104 34 V48 H4 Z', words: ['flat sand', 'du sable plat', 'חול שטוח'] },
  { id: 'valley', d: 'M4 12 L28 14 Q42 18 48 38 Q54 48 62 36 Q70 16 84 13 L104 12 V50 H4 Z', words: ['a deep valley', 'une vallée profonde', 'עמק עמוק'], right: true },
]

export function Boat({ scene, lang, done, onDone }) {
  const wreck = scene.kind === 'wreck'
  const deep = wreck ? LAKE : VALLEY
  const sounds = useSounds({ ping: pingSound })
  const [k, setK] = useState(done ? (wreck ? 5 : 3) : null) // where the boat is
  const [found, setFound] = useState(done ? deep.map((_, i) => i) : [])
  const [pinging, setPinging] = useState(false)
  const [told, setTold] = useState(done)
  const [tried, setTried] = useState([])
  const [note, setNote] = useState(null)
  const misses = useRef(0)
  const t0 = useRef(null)
  const { later, clear } = useLater()

  const go = (n) => {
    clear(); stopAll(); setNote(null)
    if (pinging) setFound((l) => (l.includes(k) ? l : [...l, k]))
    const move = n === k ? 0 : SAIL
    const time = echoTime(deep[n], WATER) * SLOW
    t0.current = null
    setK(n); setPinging(true)
    later(move, () => {
      t0.current = performance.now()
      play(sounds.ping, { loud: 0.8, ms: 420 })
      play(sounds.ping, { loud: 0.3, ms: 420, when: time })
    })
    later(move + time * 1000 + 120, () => { setPinging(false); setFound((l) => (l.includes(n) ? l : [...l, n])) })
  }
  const finish = () => { setTold(true); setNote(null); setFound(deep.map((_, i) => i)); if (!done) onDone(worth(misses.current)) }
  const here = () => {
    if (isWreck(k)) { finish(); return }
    misses.current += 1
    setNote(found.some(isWreck) ? t(lang, 'Not here. Look for the dots that are higher than the others.', 'Pas ici. Cherche les points plus hauts que les autres.', 'לא כאן. חפשו את הנקודות הגבוהות יותר מהאחרות.')
      : t(lang, 'Not here: this is only the lake floor. Tap another place on the water.', 'Pas ici : c’est seulement le fond du lac. Touche un autre endroit sur l’eau.', 'לא כאן: זו רק קרקעית האגם. לחצו על מקום אחר על המים.'))
  }
  const pick = (s) => {
    if (s.right) { finish(); return }
    misses.current += 1
    setTried((l) => [...l, s.id])
    setNote(t(lang, 'Join the dots with your finger. Is the middle higher or deeper?', 'Relie les points avec ton doigt. Le milieu est-il plus haut ou plus profond ?', 'חברו את הנקודות עם האצבע. האמצע גבוה יותר או עמוק יותר?'))
  }
  const enough = !wreck && found.length >= ENOUGH
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? (wreck ? t(lang, 'You found the ship!', 'Tu as trouvé le bateau !', 'מצאתם את האונייה!') : t(lang, 'A deep valley under the sea.', 'Une vallée profonde sous la mer.', 'עמק עמוק מתחת לים.'))
        : wreck ? t(lang, 'A ship sank in this lake. Stop the boat over it.', 'Un bateau a coulé dans ce lac. Arrête-toi juste au-dessus.', 'אונייה טבעה באגם הזה. עצרו את הסירה מעליה.')
          : enough ? t(lang, 'What is down there? Tap your answer.', 'Qu’y a-t-il au fond ? Touche ta réponse.', 'מה יש שם למטה? לחצו על התשובה.') : t(lang, 'What is under the sea? Find out with pings.', 'Qu’y a-t-il sous la mer ? Découvre-le avec des « pings ».', 'מה יש מתחת לים? גלו בעזרת פינגים.')}
      say={told ? { kind: 'good', text: wreck ? t(lang, 'Over the ship the echo came back sooner. This is a real picture made of echoes: a ship called the Ohio, in a lake in America.', 'Au-dessus du bateau, l’écho est revenu plus tôt. Voici une vraie image faite d’échos : l’Ohio, dans un lac d’Amérique.', 'מעל האונייה ההד חזר מוקדם יותר. זו תמונה אמיתית שעשויה מהדים: אונייה בשם אוהיו, באגם באמריקה.')
        : t(lang, 'In the middle the echoes took longer, so the bottom is further away.', 'Au milieu, les échos ont mis plus longtemps : le fond est plus loin.', 'באמצע ההדים לקחו יותר זמן, ולכן הקרקעית רחוקה יותר.') }
        : note ? { kind: 'miss', text: note }
          : { kind: 'hint', text: pinging ? t(lang, 'Wait for the echo… (4 times slower than real)', 'Attends l’écho… (4 fois plus lent qu’en vrai)', 'חכו להד… (לאט פי 4 מהמציאות)')
            : !found.length ? t(lang, 'Sound on! Tap a yellow circle on the water.', 'Mets le son ! Touche un rond jaune sur l’eau.', 'הדליקו את הקול! לחצו על עיגול צהוב על המים.')
              : wreck ? t(lang, 'Tap the water to look somewhere else. Over the ship? Press The ship is here!', 'Touche l’eau pour chercher ailleurs. Au-dessus du bateau ? Appuie sur Il est ici !', 'לחצו על המים כדי לחפש במקום אחר. מעל האונייה? לחצו על האונייה כאן!')
                : enough ? t(lang, 'Or tap the water for more dots.', 'Ou touche l’eau pour avoir plus de points.', 'או לחצו על המים כדי לקבל עוד נקודות.')
                  : t(lang, `Good. ${ENOUGH - found.length} more: tap other places on the water.`, `Bien. Encore ${ENOUGH - found.length} : touche d’autres endroits sur l’eau.`, `יפה. עוד ${ENOUGH - found.length}: לחצו על מקומות אחרים על המים.`) }}
      actions={wreck && !told && found.length ? <Go icon={Anchor} disabled={pinging || k == null} onClick={here}>{t(lang, 'The ship is here!', 'Il est ici !', 'האונייה כאן!')}</Go> : null}>
      {(box) => {
        const tiles = enough && !told ? (box.h < 330 ? 60 : box.w < 640 ? 96 : 96) : 0
        return (
          <div className="flex h-full flex-col gap-2 pt-2">
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <Sea box={{ w: box.w, h: box.h - tiles - 16 }} deep={deep} wreck={wreck} k={k} found={found} told={told} t0={t0} lang={lang} onGo={told || !sounds.ping ? null : go} />
              {told && wreck && (
                <figure className={`absolute top-[4%] w-max overflow-hidden ${box.w < box.h * 1.05 ? 'left-3' : 'left-[7%]'} rounded-2xl border-4 border-[#7bdc3a] shadow-2xl animate-in fade-in duration-700 delay-1000 fill-mode-both`}><img src={sonar} alt={t(lang, 'A sonar picture of a sunken ship', 'Une image sonar d’un bateau coulé', 'תמונת סונאר של אונייה טבועה')} className="block w-auto" style={{ height: Math.min(box.h * (box.w < box.h * 1.05 ? 0.3 : 0.6), 360) }} /></figure>
              )}
              {told && !wreck && <Told className="!absolute left-1/2 top-3 -translate-x-1/2" size={Math.max(20, Math.min(38, box.w * 0.03))}>{t(lang, 'a deep valley', 'une vallée profonde', 'עמק עמוק')}</Told>}
            </div>
            {tiles > 0 && (
              <div dir={lang === 'he' ? 'rtl' : undefined} className="mx-auto grid w-full max-w-4xl shrink-0 grid-cols-3 gap-2 px-3 pb-2 animate-in fade-in slide-in-from-bottom-4 duration-300 sm:gap-4">
                {SHAPES.map((s) => (
                  <Tile key={s.id} state={tried.includes(s.id) ? 'wrong' : 'idle'} onClick={() => pick(s)} className="!flex-col !gap-0.5 !px-2 !py-1 !text-sm sm:!flex-row sm:!gap-3 sm:!text-xl">
                    <svg viewBox="0 0 108 52" className="h-8 w-16 shrink-0 sm:h-11 sm:w-24" aria-hidden="true"><path d={s.d} fill="#a58d63" stroke="#1f2937" strokeWidth="3" strokeLinejoin="round" /></svg>{t(lang, ...s.words)}
                  </Tile>
                ))}
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}

function Sea({ box, deep, wreck, k, found, told, t0, lang, onGo }) {
  const g = useMemo(() => {
    const low = box.h < 330
    const { W, H, upright } = unitsFor(box, { tall: low ? 470 : 640, wide: 760 })
    const sea = upright ? 170 : low ? 150 : 188
    const [a, b] = upright ? [86, W - 90] : [150, W - 190]
    return { W, H, upright, sea, pm: (H - sea - (low ? 26 : 40)) / 320, x: (i) => a + ((b - a) * i) / (deep.length - 1), s: upright ? 0.62 : low ? 0.52 : 0.72 }
  }, [box.w, box.h, deep]) // eslint-disable-line react-hooks/exhaustive-deps
  const y = (m) => g.sea + m * g.pm
  const floor = useMemo(() => {
    // the ground itself, without the ship, as one smooth line past both edges
    const pts = [[-60, deep[0]], ...deep.map((m, i) => [g.x(i), wreck && isWreck(i) ? 204 : m]), [g.W + 60, deep[deep.length - 1]]]
    let d = `M${pts[0][0]} ${n1(g.sea + pts[0][1] * g.pm)}`
    for (let i = 1; i < pts.length; i++) { const mid = (pts[i - 1][0] + pts[i][0]) / 2; d += `C${n1(mid)} ${n1(g.sea + pts[i - 1][1] * g.pm)} ${n1(mid)} ${n1(g.sea + pts[i][1] * g.pm)} ${n1(pts[i][0])} ${n1(g.sea + pts[i][1] * g.pm)}` }
    return `${d}V${g.H + 20}H-60Z`
  }, [g, deep, wreck])
  const out = useRef(null)
  const back = useRef(null)
  const time = useRef(null)
  useFrames(() => {
    if (!out.current) return
    const s = t0.current == null || k == null ? null : (performance.now() - t0.current) / 1000
    let a = ''
    let b = ''
    const full = k == null ? 0 : echoTime(deep[k], WATER)
    if (s != null) {
      const run = (WATER * g.pm) / SLOW
      const far = deep[k] * g.pm
      for (const q of [0, 26, 52]) {
        const d = s * run - q
        if (d > 16 && d < far) a += cup(g.x(k), g.sea + 22 + d * (1 - 22 / far), 22 + d * 0.09, false)
        const e = d - far
        if (e > 0 && e < far - 16) b += cup(g.x(k), g.sea + far - e, 20 + e * 0.09, true)
      }
    }
    out.current.setAttribute('d', a)
    back.current.setAttribute('d', b)
    time.current.textContent = (s == null ? 0 : Math.min(full, s / SLOW)).toFixed(2)
  })
  const dots = [...found].sort((a, b) => a - b)
  const f = g.upright ? 30 : 27
  const cw = 292
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A boat on the water, seen from the side', 'Un bateau sur l’eau, vu de côté', 'סירה על המים, מבט מהצד')}>
      <defs>
        <linearGradient id="uu62-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b5f8c" /><stop offset="1" stopColor="#8fc4de" /></linearGradient>
        <linearGradient id="uu62-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a86ad" /><stop offset="0.35" stopColor="#10405f" /><stop offset="1" stopColor="#040f1a" /></linearGradient>
        <linearGradient id="uu62-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a27a" /><stop offset="1" stopColor="#5b4a36" /></linearGradient>
      </defs>
      <rect width={g.W} height={g.sea} fill="url(#uu62-sky)" /><rect y={g.sea} width={g.W} height={g.H} fill="url(#uu62-sea)" />
      <g style={{ opacity: told ? 1 : 0, transition: 'opacity 1.2s' }}>
        <path d={floor} fill="url(#uu62-rock)" stroke="#e9d9b4" strokeWidth="5" />
        {wreck && <path d={`M${n1(g.x(4.35))} ${n1(y(206))}L${n1(g.x(4.6))} ${n1(y(150))}L${n1(g.x(4.8))} ${n1(y(120))}H${n1(g.x(5.3))}V${n1(y(98))}H${n1(g.x(5.55))}V${n1(y(124))}L${n1(g.x(6.3))} ${n1(y(134))}L${n1(g.x(6.6))} ${n1(y(206))}Z`} fill="#5d4a3a" stroke="#e9d9b4" strokeWidth="5" strokeLinejoin="round" />}
      </g>
      {[100, 200, 300].map((m) => (
        <g key={m}><path d={`M${g.upright ? 0 : 60} ${n1(y(m))}H${g.W - (g.upright ? 100 : 130)}`} stroke="#fff" strokeOpacity="0.26" strokeWidth="3" strokeDasharray="4 15" /><text x={g.W - 12} y={y(m) + 10} textAnchor="end" fontFamily={FONT} fontSize={f} fontWeight="800" fill="#fff" fillOpacity="0.85">{`${m} m`}</text></g>
      ))}
      <path ref={out} d="" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" /><path ref={back} d="" fill="none" stroke={BACK} strokeWidth="14" strokeLinecap="round" />
      {dots.slice(1).map((i, n) => dots[n] === i - 1 && <path key={i} d={`M${n1(g.x(i - 1))} ${n1(y(deep[i - 1]))}L${n1(g.x(i))} ${n1(y(deep[i]))}`} stroke="#ffd54a" strokeOpacity="0.6" strokeWidth="5" />)}
      {dots.map((i) => <circle key={i} cx={g.x(i)} cy={y(deep[i])} r="14" fill="#ffd54a" stroke="#07111c" strokeWidth="5" className="animate-in zoom-in duration-300" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />)}
      {deep.map((_, i) => (
        <g key={i} role="button" tabIndex={onGo ? 0 : -1} aria-label={t(lang, `Place ${i + 1} on the water`, `Endroit ${i + 1} sur l’eau`, `מקום ${i + 1} על המים`)} className={onGo ? 'cursor-pointer outline-none' : ''} onClick={() => onGo?.(i)} onKeyDown={(e) => { if (onGo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onGo(i) } }}>
          <rect x={g.x(i) - (g.x(1) - g.x(0)) / 2} y="0" width={g.x(1) - g.x(0)} height={g.H} fill="transparent" />
          {!told && k !== i && <circle cx={g.x(i)} cy={g.sea} r={g.upright ? 24 : 21} fill={found.includes(i) ? 'none' : '#ffc800'} fillOpacity="0.9" stroke={found.includes(i) ? '#ffffff88' : '#1f2937'} strokeWidth="5" />}
        </g>
      ))}
      {k != null && <g className="pointer-events-none" style={{ transform: `translate(${g.x(k)}px, ${g.sea - 6}px)`, transition: `transform ${SAIL}ms ease-in-out` }} dangerouslySetInnerHTML={{ __html: boat(0, 0, g.s) }} />}
      <g transform={`translate(${g.W - cw - 12} 10)`} opacity={told ? 0 : 1} className="pointer-events-none">
        <rect width={cw} height="66" rx="18" fill="#07111c" opacity="0.85" />
        <text ref={time} x="78" y="49" textAnchor="middle" fontFamily={FONT} fontSize="46" fontWeight="800" fill="#fff">0.00</text>
        <text x="148" y="44" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#fff" {...svgText(lang)}>{t(lang, 'seconds', 'secondes', 'שניות')}</text>
      </g>
    </svg>
  )
}
