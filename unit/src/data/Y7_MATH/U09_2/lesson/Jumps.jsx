// SCREEN 7. How many jumps from stone 1 to the bone? The student chooses, and Bruno really makes them, each
// one counted over its arc. One jump too many and he is in the river: he is on stone 1 before he jumps.
import { useRef, useState } from 'react'
import { BRUNO, dog, dogHead } from '../../../../../../classroom/src/lib/dogs.js'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, INK, t, useLater } from '../../../../components/scenes/kit.js'
import { BONES, jumpsTo, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { Moves } from '../shapes.jsx'

const HOP = 430
const BONE = 'M-16 -7H16A9 9 0 1 1 27 0A9 9 0 1 1 16 7H-16A9 9 0 1 1 -27 0A9 9 0 1 1 -16 -7Z'

const WAVES = Array.from({ length: 34 }, (_, i) => [(i * 0.618034) % 1, (i * 0.381966 * 1.7 + 0.1) % 1])

export function Jumps({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [on, setOn] = useState(done ? 10 : 1) // the stone he is on (one past the last: in the water)
  const [end, setEnd] = useState(done ? 'right' : null) // null · 'run' · 'right' · 'wet' · 'short'
  const misses = useRef(0)
  const got = useRef(0)
  const { later, clear } = useLater()
  const { bone, picks } = BONES[go]
  const jump = (k) => {
    clear(); setOn(1); setEnd('run')
    const stop = Math.min(1 + k, bone + 1)
    for (let i = 2; i <= stop; i++) later(260 + (i - 2) * HOP, () => setOn(i))
    later(260 + (stop - 1) * HOP + 60, () => {
      if (k === jumpsTo(bone)) { got.current += worth(misses.current); misses.current = 0; setEnd('right'); if (go) onDone(got.current); return }
      misses.current += 1; setEnd(stop > bone ? 'wet' : 'short')
    })
  }
  const right = end === 'right'
  return (
    <Frame lang={lang} done={done || (right && go === 1)} photo
      ask={right && go === 1 ? t(lang, 'From pattern 1 to pattern 10 there are 9 jumps.', 'Du motif 1 au motif 10, il y a 9 sauts.', 'מדגם 1 עד דגם 10 יש 9 קפיצות.')
        : t(lang, `Bruno is on stone 1. The bone is on stone ${bone}. How many jumps?`, `Bruno est sur la pierre 1. L’os est sur la pierre ${bone}. Combien de sauts ?`, `ברונו על אבן 1. העצם על אבן ${bone}. כמה קפיצות?`)}
      say={right ? { kind: 'good', text: go ? t(lang, 'Jumps: the pattern number − 1.', 'Sauts : le numéro du motif − 1.', 'קפיצות: מספר הדגם פחות 1.') : t(lang, '5 jumps to stone 6: he is on stone 1 before he jumps.', '5 sauts jusqu’à la pierre 6 : il est sur la pierre 1 avant de sauter.', '5 קפיצות עד אבן 6: הוא על אבן 1 לפני שהוא קופץ.') }
        : end === 'wet' ? { kind: 'miss', text: t(lang, 'Splash! One jump too many. Count the jumps, not the stones.', 'Plouf ! Un saut de trop. Compte les sauts, pas les pierres.', 'שפלאש! קפיצה אחת יותר מדי. ספרו קפיצות, לא אבנים.') }
          : { kind: 'hint', text: t(lang, 'Tap a number of jumps.', 'Touche un nombre de sauts.', 'לחצו על מספר קפיצות.') }}
      actions={right && !go ? <Go icon={onward(lang)} onClick={() => { setGo(1); setOn(1); setEnd(null) }}>{t(lang, 'Next bone', 'L’os suivant', 'העצם הבאה')}</Go> : null}
      under={(box) => <River box={box} bone={bone} on={on} end={end} lang={lang} />}>
      {(box) => (
        <div className="absolute inset-x-0 bottom-0 flex justify-center px-3 pb-3 sm:pb-6 short:!pb-1.5" style={{ width: box.w }}>
          {!right && <div className="grid w-full max-w-2xl grid-cols-3 gap-2 sm:gap-4">
            {picks.map((k) => <Tile key={k} dir={lang === 'he' ? 'rtl' : undefined} disabled={end === 'run'} onClick={() => jump(k)} className="!px-2 disabled:opacity-60">{t(lang, `${k} jumps`, `${k} sauts`, `${k} קפיצות`)}</Tile>)}
          </div>}
        </div>
      )}
    </Frame>
  )
}

function River({ box, bone, on, end, lang }) {
  const upright = box.w < box.h * 1.05
  const cols = upright ? 4 : bone + 1
  const rows = Math.ceil((bone + 1) / cols)
  const top = upright ? 130 : box.h < 330 ? 74 : 110
  const foot = box.h < 330 ? 62 : 96
  const gap = Math.min((box.w - 16) / cols, 190, (box.h - top - foot) / (rows * 0.92))
  const s = gap / 100
  const x0 = (box.w - gap * cols) / 2 + gap / 2
  const room = box.h - top - foot
  // on a phone the stones turn back at the end of each line
  const at = (i) => { const r = Math.floor((i - 1) / cols), c = (i - 1) % cols; return { x: x0 + (r % 2 ? cols - 1 - c : c) * gap, y: top + (room / rows) * (r + 0.62) + (upright ? 0 : 12 * s) } }
  const wet = on > bone
  const d = at(on)
  const right = end === 'right'
  const n = on - 1
  return (
    <svg width={box.w} height={box.h} className="absolute inset-0" role="img" aria-label={t(lang, `Bruno, a river, ${bone} stones with numbers and a bone`, `Bruno, une rivière, ${bone} pierres numérotées et un os`, `ברונו, נהר, ${bone} אבנים עם מספרים ועצם`)}>
      <defs><linearGradient id="u92-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c6c93" /><stop offset="1" stopColor="#2f93ba" /></linearGradient></defs>
      <foreignObject width="1" height="1"><Moves /></foreignObject>
      <rect width={box.w} height={box.h} fill="url(#u92-river)" />
      {WAVES.map(([a, b], i) => <path key={i} d={`M${a * box.w} ${b * box.h}q12 -9 24 0t24 0`} fill="none" stroke="#a5dbf0" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />)}
      {Array.from({ length: bone }, (_, i) => {
        const p = at(i + 1)
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) scale(${s})`}>
            <ellipse cy="9" rx="43" ry="19" fill="#0b3c55" opacity="0.4" />
            <ellipse cy="3" rx="42" ry="19" fill="#69737d" /><ellipse cy="-2" rx="42" ry="19" fill="#aab4bd" stroke="#3b4550" strokeWidth="3" />
            <text y="13" fontFamily={FONT} fontSize="30" fontWeight="900" fill={INK} textAnchor="middle">{i + 1}</text>
          </g>
        )
      })}
      {Array.from({ length: n }, (_, i) => {
        const a = at(i + 1), b = at(i + 2)
        const flat = Math.abs(a.y - b.y) < 4
        const [mx, my] = flat ? [(a.x + b.x) / 2, a.y - 62 * s] : [a.x + (a.x > box.w / 2 ? 1 : -1) * 34 * s, (a.y + b.y) / 2]
        return (
          <g key={i} className="animate-in fade-in duration-200">
            {flat ? <path d={`M${a.x + Math.sign(b.x - a.x) * 8 * s} ${a.y - 26 * s}Q${mx} ${my - 24 * s} ${b.x - Math.sign(b.x - a.x) * 8 * s} ${b.y - 26 * s}`} fill="none" stroke="#fff" strokeWidth={5 * s} strokeLinecap="round" />
              : <path d={`M${a.x} ${a.y + 14 * s}Q${mx} ${my} ${b.x} ${b.y - 24 * s}`} fill="none" stroke="#fff" strokeWidth={5 * s} strokeLinecap="round" />}
            <circle cx={mx} cy={my + (flat ? 16 * s : 0)} r={15 * s} fill={right ? GREEN : i + 1 > bone - 1 ? '#c2391b' : '#1a5fa8'} stroke="#fff" strokeWidth={2.4 * s} />
            <text x={mx} y={my + (flat ? 22.5 * s : 6.5 * s)} fontFamily={FONT} fontSize={18.5 * s} fontWeight="900" fill="#fff" textAnchor="middle">{i + 1}</text>
          </g>
        )
      })}
      {!right && <g transform={`translate(${at(bone).x} ${at(bone).y - 34 * s}) rotate(-14) scale(${0.95 * s})`}><path d={BONE} fill="#fff8e6" stroke="#7d5f36" strokeWidth="3" strokeLinejoin="round" /></g>}
      <g style={{ transform: `translate(${d.x}px, ${d.y - (wet ? 0 : 15 * s)}px)`, transition: on === 1 ? 'none' : `transform ${HOP * 0.82}ms linear` }}>
        <g key={on} style={on > 1 ? { animation: `u92-hop ${HOP * 0.82}ms ease-in-out`, '--up': `${-46 * s}px` } : undefined}>
          {wet && end !== 'run' ? <g><ellipse rx={40 * s} ry={13 * s} cy={10 * s} fill="none" stroke="#e8f7fd" strokeWidth={4 * s} /><g dangerouslySetInnerHTML={{ __html: dogHead(0, -10 * s, 0.86 * s, BRUNO) }} />{[-1, 1, -0.5, 0.6].map((k, i) => <path key={i} className="u92" style={{ animation: 'u92-splash .7s ease-out both' }} d={`M${k * 34 * s} ${-14 * s}l${k * 16 * s} ${-26 * s}`} stroke="#e8f7fd" strokeWidth={6 * s} strokeLinecap="round" />)}</g>
            : <g dangerouslySetInnerHTML={{ __html: dog(0, 0, 0.78 * s, BRUNO, 1) }} />}
          {right && <g transform={`translate(0 ${-34 * s}) scale(${0.72 * s})`}><path d={BONE} fill="#fff8e6" stroke="#7d5f36" strokeWidth="3" strokeLinejoin="round" /></g>}
        </g>
      </g>
    </svg>
  )
}
