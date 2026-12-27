// SCREEN 6. Build a wall that gives a good echo. Three things about the wall can be changed with a
// tap: its size, its surface, its shape. Hit the drum: the sound goes to the wall in a flat front,
// and comes back whole from a large, smooth, flat wall, in bits from any other. The echo is the
// same real drum hit, as loud as the wall makes it (echoLoud in utils/echoMarks.js). Nothing here
// is wrong, so it is worth its mark once the best wall has been heard.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Drum } from 'lucide-react'
import drumHit from '../../U06_1/media/drumhit.mp3'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { INK, t, unitsFor, useFrames, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { play, stopAll } from '../../../../utils/soundDesk.js'
import { bounce, echoLoud, wallFace } from '../../../../utils/echoMarks.js'
import { bricks, drummer } from '../art.js'
import { BACK_INK, OUT_INK } from './guesses.js'

const GO = 0.75 // seconds to the wall, and the same back
const PARTS = [
  { id: 'large', no: ['small', 'petit', 'קטן'], yes: ['large', 'grand', 'גדול'] },
  { id: 'smooth', no: ['bumpy', 'bosselé', 'מחוספס'], yes: ['smooth', 'lisse', 'חלק'] },
  { id: 'flat', no: ['wavy', 'ondulé', 'גלי'], yes: ['flat', 'plat', 'שטוח'] },
]
const WORST = { large: false, smooth: false, flat: false }
const BEST = { large: true, smooth: true, flat: true }
const n1 = (v) => v.toFixed(1)

export function Build({ lang, done, onDone }) {
  const sounds = useSounds({ hit: drumHit })
  const [wall, setWall] = useState(done ? BEST : WORST)
  const [phase, setPhase] = useState(done ? 'told' : 'hit') // hit → fly → change → … → told
  const [heard, setHeard] = useState([]) // how loud each echo was
  const { later, clear } = useLater()
  const t0 = useRef(null)

  const hit = () => {
    clear(); stopAll()
    const loud = echoLoud(wall)
    play(sounds.hit, { loud: 0.9 })
    play(sounds.hit, { loud: loud * 0.8, when: 2 * GO })
    t0.current = performance.now()
    if (phase === 'told') return
    setPhase('fly')
    later(2 * GO * 1000 + 450, () => {
      setHeard((l) => [...l, loud])
      if (loud === 1) { setPhase('told'); if (!done) onDone(1) } else setPhase('change')
    })
  }
  const change = (id, v) => { if (wall[id] === v) return; t0.current = null; setWall({ ...wall, [id]: v }); if (phase !== 'told') setPhase('hit') }
  const told = phase === 'told'
  const louder = heard.length > 1 && heard[heard.length - 1] > heard[heard.length - 2]
  const quieter = heard.length > 1 && heard[heard.length - 1] < heard[heard.length - 2]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'The best echo comes from a large, hard, smooth and flat wall.', 'Le meilleur écho vient d’un mur grand, dur, lisse et plat.', 'ההד הכי טוב בא מקיר גדול, קשה, חלק ושטוח.') : t(lang, 'Build a wall that gives a loud echo.', 'Construis un mur qui donne un écho fort.', 'בנו קיר שנותן הד חזק.')}
      say={told ? { kind: 'good', text: t(lang, 'All these walls are hard. But only this one sends all of the sound back together.', 'Tous ces murs sont durs. Mais seul celui-ci renvoie tout le son ensemble.', 'כל הקירות כאן קשים. אבל רק הקיר הזה מחזיר את כל הקול יחד.') }
        : { kind: 'hint', text: phase === 'fly' ? t(lang, 'Listen for the second, quieter hit.', 'Écoute le deuxième coup, plus faible.', 'הקשיבו למכה השנייה, השקטה יותר.')
          : phase === 'change' ? (louder ? t(lang, 'Louder! Now change one more thing.', 'Plus fort ! Change encore une chose.', 'חזק יותר! עכשיו שנו עוד דבר אחד.')
            : quieter ? t(lang, 'Quieter. Change it back.', 'Plus faible. Remets-le comme avant.', 'שקט יותר. החזירו אותו.')
              : t(lang, 'Almost no echo. Change one thing about the wall.', 'Presque pas d’écho. Change une chose du mur.', 'כמעט אין הד. שנו דבר אחד בקיר.'))
            : heard.length ? t(lang, 'Now press Hit the drum again.', 'Appuie encore sur Frapper le tambour.', 'עכשיו לחצו שוב על מכה בתוף.') : t(lang, 'Sound on! Press Hit the drum.', 'Mets le son ! Appuie sur Frapper le tambour.', 'הדליקו את הקול! לחצו על מכה בתוף.') }}
      actions={<Go tone={told || phase === 'change' ? 'plain' : 'next'} icon={Drum} disabled={phase === 'fly' || !sounds.hit} onClick={hit}>{t(lang, 'Hit the drum', 'Frapper le tambour', 'מכה בתוף')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const pad = box.w < 700 ? 10 : 24
        const row = box.h < 330 ? 44 : 60
        const tools = upright ? row * 3 + 16 : row
        return (
          <div className="flex h-full flex-col" style={{ padding: `${pad * 0.5}px ${pad}px`, gap: 10 }}>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl border-2 border-slate-300 bg-[#eaf4fb] dark:border-slate-700">
              <Stage box={{ w: box.w - 2 * pad, h: box.h - pad - tools - 14 }} wall={wall} t0={t0} lang={lang} />
              {told && <Told className="!absolute left-3 top-3" size={Math.max(18, Math.min(34, box.w * 0.028))}>{t(lang, 'large, hard, smooth, flat', 'grand, dur, lisse, plat', 'גדול, קשה, חלק, שטוח')}</Told>}
              {!told && heard.length > 0 && <Meter loud={phase === 'fly' ? null : heard[heard.length - 1]} lang={lang} />}
            </div>
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`mx-auto grid w-full max-w-4xl shrink-0 gap-2 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>
              {PARTS.map((p) => (
                <div key={p.id} role="group" className={`grid grid-cols-2 overflow-hidden rounded-2xl border-[3px] ${phase === 'change' && !wall[p.id] ? 'scene-ready border-[#c25e12]' : 'border-slate-400'}`} style={{ height: row }}>
                  {[false, true].map((v) => (
                    <button key={String(v)} type="button" disabled={phase === 'fly' || !heard.length} aria-pressed={wall[p.id] === v} onClick={() => change(p.id, v)}
                      className={`font-black transition-colors text-base sm:text-xl short:!text-base ${wall[p.id] === v ? 'bg-[#075985] text-white' : 'bg-white text-slate-700 hover:bg-sky-50 disabled:text-slate-400'}`}>{t(lang, ...(v ? p.yes : p.no))}</button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

/** How loud the last echo was. */
function Meter({ loud, lang }) {
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="absolute left-3 top-3 flex items-end gap-2 rounded-2xl bg-white/90 px-3 py-2 font-black text-slate-800 shadow">
      <span className="text-sm leading-none sm:text-lg">{t(lang, 'echo', 'écho', 'הד')}</span>
      {[0.06, 0.16, 0.4, 1].map((v, i) => <span key={v} className="w-3 rounded-sm sm:w-4" style={{ height: 9 + i * 8, background: loud != null && loud >= v - 0.01 ? BACK_INK : '#cbd5e1' }} />)}
    </div>
  )
}

function Stage({ box, wall, t0, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 460, wide: 720 })
    const floor = H - 22
    const s = Math.min(upright ? 0.8 : 1.05, (H - 60) / 280)
    const x0 = (upright ? 60 : 110) * s + 130 * s
    return { W, H, upright, floor, s, drumX: (upright ? 78 : 130) * s, x0, wallX: W - (upright ? 120 : 210), top: 26, mid: (26 + floor) / 2, half: (floor - 26) / 2 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const deep = g.upright ? 56 : 92
  const face = (u) => g.wallX - wallFace(u, wall).out * deep
  const half = wall.large ? 1 : 0.34
  const shape = useMemo(() => {
    let d = `M${g.W} ${n1(g.mid - half * g.half)}`
    for (let i = 0; i <= 90; i++) { const u = half * (-1 + i / 45); d += `L${n1(face(u))} ${n1(g.mid + u * g.half)}` }
    return `${d}L${g.W} ${n1(g.mid + half * g.half)}Z`
  }, [g, wall]) // eslint-disable-line react-hooks/exhaustive-deps
  const pieces = useMemo(() => bounce(wall), [wall])
  const svg = useRef(null)
  const parts = useRef({})
  useLayoutEffect(() => { parts.current = Object.fromEntries([...svg.current.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n])) })
  const long = (g.half * 2) / pieces.length
  useFrames(() => {
    const e = parts.current
    if (!e.p0) return
    const s = t0.current == null ? null : (performance.now() - t0.current) / 1000
    const far = g.wallX - g.x0
    pieces.forEach((p, i) => {
      const y = g.mid + p.u * g.half
      const el = e[`p${i}`]
      if (s == null || s > 2 * GO + 0.35) { el.setAttribute('opacity', 0); return }
      const at = far - wallFace(p.u, wall).out * deep // where this piece meets the wall
      const d = (s / GO) * far
      const back = p.hit && d > at
      const run = back ? d - at : 0
      const x = back ? g.x0 + at - run * Math.cos(p.turn) : g.x0 + d
      const yy = back ? y + run * Math.sin(p.turn) : y
      const grow = Math.min(1, 0.25 + s / (GO * 0.5)) // it starts at the drum and opens out
      const yShown = back ? yy : g.floor - 110 * g.s + (y - (g.floor - 110 * g.s)) * grow
      el.setAttribute('transform', `translate(${n1(x)} ${n1(yShown)}) rotate(${n1(back ? (-p.turn * 180) / Math.PI : 0)}) scale(1 ${back ? 1 : grow.toFixed(2)})`)
      el.setAttribute('stroke', back ? BACK_INK : OUT_INK)
      el.setAttribute('stroke-width', back ? 13 : 7)
      el.setAttribute('opacity', x > g.W + 20 || x < g.x0 - 30 ? 0 : 1)
    })
    const h = s == null ? 0 : s < 0.09 ? 1 - s / 0.09 : 0
    e.man.style.transform = h ? 'translateY(2px)' : ''
  })
  return (
    <svg ref={svg} viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A drummer in front of a wall', 'Un joueur de tambour devant un mur', 'מתופף מול קיר')}>
      <rect y={g.floor} width={g.W} height="40" fill="#cdbd99" /><path d={`M0 ${g.floor}H${g.W}`} stroke={INK} strokeWidth="4" />
      <clipPath id="unit-u062-wall"><path d={shape} /></clipPath>
      <path d={shape} fill={wall.smooth ? '#c9d3dc' : '#d99a78'} />
      {!wall.smooth && <path d={bricks(g.wallX - deep, 0, g.W - g.wallX + deep, g.H, 24)} clipPath="url(#unit-u062-wall)" stroke="#a9684a" strokeWidth="3" />}
      <path d={shape} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {!wall.large && <path d={`M${g.W - 30} ${g.mid + half * g.half}V${g.floor}`} stroke={INK} strokeWidth="14" />}
      <g data-p="man" dangerouslySetInnerHTML={{ __html: drummer(g.drumX, g.floor, g.s, 1) }} />
      {pieces.map((p, i) => <path key={i} data-p={`p${i}`} d={`M0 ${n1(-long * 0.42)}V${n1(long * 0.42)}`} strokeLinecap="round" fill="none" opacity="0" />)}
    </svg>
  )
}
