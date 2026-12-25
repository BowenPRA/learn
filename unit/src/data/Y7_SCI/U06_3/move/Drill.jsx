// "MOVE THE WORLD", 1. Reach the mantle. The drill is 12 km long and there are four places to put it.
// Under the mountains the crust is 65 km thick, under the city 35, under the beach 28, under the deep
// sea only 7: the drill gets through it there and brings up the green rock of the mantle. Each try
// shows how thick the crust really is at that place, so nothing here is wrong and it is worth its
// mark once the mantle is reached. Depths are to scale; the mountain is drawn too tall.
import { useMemo, useState } from 'react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import mantlePic from '../../../../../../classroom/content/y7-science/U06_3/images/mantle-rock.jpg'
import { Frame, Told } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, pick3, svgText, t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { DRILL, SPOTS, reaches } from '../../../../utils/earthMarks.js'
import { Tag, Words } from '../earth/bits.jsx'

const PLACE = {
  mountain: { at: 0.13, words: ['high mountains', 'hautes montagnes', 'הרים גבוהים'] },
  city: { at: 0.38, words: ['a city', 'une ville', 'עיר'] },
  beach: { at: 0.61, words: ['the coast', 'la côte', 'החוף'] },
  ocean: { at: 0.86, words: ['the deep sea', 'la mer profonde', 'הים העמוק'] },
}
const SAY = {
  mountain: ['The crust is 65 km thick here! The drill stopped in the crust. Try another place.', 'Ici, la croûte fait 65 km ! La foreuse s’est arrêtée dedans. Essaie ailleurs.', 'כאן עובי הקרום 65 ק"מ! המקדח נעצר בתוך הקרום. נסו מקום אחר.'],
  city: ['The crust is 35 km thick here. The drill stopped in the crust. Try another place.', 'Ici, la croûte fait 35 km. La foreuse s’est arrêtée dedans. Essaie ailleurs.', 'כאן עובי הקרום 35 ק"מ. המקדח נעצר בתוך הקרום. נסו מקום אחר.'],
  beach: ['Still 28 km of crust. Where is the crust thinner?', 'Encore 28 km de croûte. Où est-elle plus fine ?', 'עדיין 28 ק"מ של קרום. איפה הקרום דק יותר?'],
}

export function Drill({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'pick') // pick → drill → pick … → told
  const [now, setNow] = useState(done ? 'ocean' : null)
  const [seen, setSeen] = useState(done ? SPOTS.map((s) => s.id) : [])
  const [deep, send] = useGlide(done ? DRILL : 0)
  const { later } = useLater()
  const start = (s) => {
    setNow(s.id); setPhase('drill'); send(0, 0)
    later(250, () => send(DRILL, 2.6))
    later(3100, () => {
      setSeen((l) => (l.includes(s.id) ? l : [...l, s.id]))
      if (!reaches(s)) { setPhase('pick'); return }
      later(900, () => setSeen(SPOTS.map((x) => x.id)))
      setPhase('told'); onDone(1)
    })
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'Green rock! You reached the mantle.', 'De la roche verte ! Tu as atteint le manteau.', 'סלע ירוק! הגעתם למעטפת.') : t(lang, 'Bring up a piece of the mantle. Your drill goes 12 km down.', 'Remonte un morceau du manteau. Ta foreuse descend à 12 km.', 'העלו חתיכה של המעטפת. המקדח שלכם יורד 12 ק"מ.')}
      say={told ? { kind: 'good', text: t(lang, 'The crust is thinnest under the sea. Real scientists drill there from ships.', 'La croûte est plus fine sous la mer. De vrais scientifiques y creusent depuis des bateaux.', 'הקרום הכי דק מתחת לים. מדענים אמיתיים קודחים שם מאוניות.') }
        : phase === 'pick' && now ? { kind: 'miss', text: pick3(lang, SAY[now]) }
          : { kind: 'hint', text: phase === 'drill' ? t(lang, 'Going down…', 'Ça descend…', 'יורדים…') : t(lang, 'Where is the crust thin enough? Tap one of the four places.', 'Où la croûte est-elle assez fine ? Touche un des quatre endroits.', 'איפה הקרום דק מספיק? לחצו על אחד מארבעת המקומות.') }}
      under={(box) => <Ground box={box} now={now} deep={deep} seen={seen} phase={phase} onPick={phase === 'pick' ? start : null} lang={lang} />}>
      {(box) => told && deep > DRILL - 0.1 && (
        <div className="absolute animate-in fade-in zoom-in-75 duration-700" style={{ left: box.w * (box.w < box.h * 1.05 ? 0.46 : 0.68), bottom: box.h * 0.04, width: Math.min(box.w * (box.w < box.h * 1.05 ? 0.5 : 0.26), box.h * 0.62) }}>
          <img src={mantlePic} alt={t(lang, 'A piece of the mantle: green rock', 'Un morceau du manteau : de la roche verte', 'חתיכה של המעטפת: סלע ירוק')} className="w-full rounded-2xl border-[5px] border-white shadow-2xl" />
          <Told className="relative z-10 mx-auto -mt-5" size={Math.max(17, Math.min(28, box.w * 0.022))}>{t(lang, 'the mantle', 'le manteau', 'המעטפת')}</Told>
        </div>
      )}
    </Frame>
  )
}

function Ground({ box, now, deep, seen, phase, onPick, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    const top = upright ? H * 0.36 : H * 0.45
    return { W, H, upright, top, k: (H - top - 24) / 72 } // units a km: the picture goes 72 km down
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { W, H, top, k } = g
  const x = (u) => u * W
  const sea = x(0.72)
  // how deep the bottom of the crust is, all the way across
  const base = [[0, 60], [0.13, 65], [0.27, 45], [0.38, 35], [0.52, 32], [0.61, 28.2], [0.7, 18], [0.78, 11.5], [0.86, 11], [1, 11]]
  const line = base.map(([u, d], i) => `${i ? 'L' : 'M'}${x(u).toFixed(0)} ${(top + d * k).toFixed(0)}`).join('')
  const land = `M0 ${top}L${x(0.035)} ${top - 56}L${x(0.07)} ${top - 94}L${x(0.095)} ${top - 77}L${x(0.13)} ${top - 138}L${x(0.165)} ${top - 83}L${x(0.19)} ${top - 101}L${x(0.24)} ${top - 27}L${x(0.29)} ${top}H${sea - W * 0.06}L${sea + W * 0.03} ${top + 4 * k}H${W}`
  const s = SPOTS.find((v) => v.id === now)
  const up = now === 'mountain' ? 138 : 0 // the drill starts on the mountain's top
  const tip = top - up + (up / DRILL + k) * deep
  const all = seen.length === SPOTS.length
  const f = g.upright ? 26 : 28
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'The ground from the side: mountains, a city, the coast and the deep sea', 'Le sol vu de côté : des montagnes, une ville, la côte et la mer profonde', 'האדמה מהצד: הרים, עיר, חוף וים עמוק')}>
      <defs>
        <linearGradient id="u063-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f86c0" /><stop offset="1" stopColor="#cde9f7" /></linearGradient>
        <linearGradient id="u063-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f9fd0" /><stop offset="1" stopColor="#0f4a75" /></linearGradient>
        <linearGradient id="u063-hotrock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8452c" /><stop offset="1" stopColor="#ff7a45" /></linearGradient>
        <clipPath id="u063-see">{SPOTS.map((v) => seen.includes(v.id) && <rect key={v.id} x={x(PLACE[v.id].at) - W * 0.115} y="0" width={W * 0.23} height={H} />)}{all && <rect width={W} height={H} />}</clipPath>
      </defs>
      <rect width={W} height={top + 40} fill="url(#u063-sky)" />
      <path d={`M${sea - W * 0.06} ${top}H${W}V${top + 4 * k}H${sea + W * 0.03}Z`} fill="url(#u063-sea)" />
      <path d={`${land}V${H}H0Z`} fill="#3a3f4a" />
      {/* what each try has shown: the crust, and the mantle under it */}
      <g clipPath="url(#u063-see)" className={all ? 'animate-in fade-in duration-1000' : undefined}>
        <path d={`${land}V${H}H0Z`} fill="url(#u063-hotrock)" />
        <path d={`${land}V${top + 11 * k}${[...base].reverse().map(([u, d]) => `L${x(u).toFixed(0)} ${(top + d * k).toFixed(0)}`).join('')}Z`} fill="#b07a48" />
        <path d={line} fill="none" stroke="#5b3a1c" strokeWidth="6" />
      </g>
      <path d={land} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d={`M${x(0.07)} ${top - 94}l${W * 0.012} 26l${W * 0.008} -12ZM${x(0.13)} ${top - 138}l-${W * 0.016} 36l${W * 0.012} -8l${W * 0.01} 12l${W * 0.012} -16Z`} fill="#fff" />
      {!all && <text x={W / 2} y={top + 42 * k} textAnchor="middle" fontFamily={FONT} fontSize="120" fontWeight="900" fill="#fff" opacity="0.14">?</text>}
      <City x={x(0.38)} y={top} s={g.upright ? 0.7 : 1} /><Palms x={x(0.6)} y={top} s={g.upright ? 0.7 : 1} />
      {/* the thickness found at each place */}
      {seen.map((id) => {
        const v = SPOTS.find((q) => q.id === id)
        const cx = x(PLACE[id].at) + (now === id ? W * 0.05 : 0)
        const a = top + v.water * k
        const b = a + v.crust * k
        return (
          <g key={id} className="pointer-events-none animate-in fade-in duration-500">
            {v.crust > 20 && <path d={`M${cx} ${a + 12}V${b - 12}M${cx - 10} ${a + 26}l10 -14l10 14M${cx - 10} ${b - 26}l10 14l10 -14`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
            <Words x={v.crust > 20 ? cx + 14 : cx - W * 0.01} y={v.crust > 20 ? (a + b) / 2 + 40 : b + 40} size={f} anchor={v.crust > 20 ? 'start' : 'middle'} lang={lang}>{t(lang, `${v.crust} km`, `${v.crust} km`, `${v.crust} ק"מ`)}</Words>
          </g>
        )
      })}
      {all && <><Words x={x(0.5)} y={top + 14 * k} size={f + 6} lang={lang}>{t(lang, 'the crust', 'la croûte', 'הקרום')}</Words></>}
      {/* the drill */}
      {s && (
        <g className="pointer-events-none">
          {now === 'ocean' ? <Ship x={x(0.86)} y={top} /> : <Rig x={x(PLACE[now].at)} y={top - up} />}
          <path d={`M${x(PLACE[now].at)} ${top - up - 6}V${tip}`} stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d={`M${x(PLACE[now].at)} ${top - up - 6}V${tip}`} stroke="#dfe6ec" strokeWidth="6" strokeLinecap="round" strokeDasharray="16 9" />
          <path d={`M${x(PLACE[now].at) - 13} ${tip}h26l-13 24Z`} fill="#ffc800" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <Tag x={x(PLACE[now].at) - (g.upright ? 84 : 92) * (now === 'mountain' ? -1 : 1)} y={tip + 8} lang={lang} size={27} tone="dark" pop={false}>{t(lang, `${Math.round(deep)} km`, `${Math.round(deep)} km`, `${Math.round(deep)} ק"מ`)}</Tag>
        </g>
      )}
      {phase !== 'told' && SPOTS.map((v) => {
        const p = PLACE[v.id]
        const tried = seen.includes(v.id)
        const open = onPick && !tried
        const y = v.id === 'mountain' ? top - 196 : top - (now === v.id ? 150 : g.upright && v.id === 'ocean' ? 158 : 104)
        return (
          <g key={v.id} data-spot={v.id} role={open ? 'button' : undefined} tabIndex={open ? 0 : undefined} aria-label={pick3(lang, p.words)} className={open ? 'cursor-pointer outline-none' : ''} onClick={() => open && onPick(v)} onKeyDown={(e) => { if (open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onPick(v) } }}>
            {open && <><rect x={x(p.at) - W * 0.11} y={y - 60} width={W * 0.22} height={top - y + 120} fill="transparent" /><path d={`M${x(p.at)} ${y + 26}v34m-15 -16l15 18l15 -18`} fill="none" stroke="#c25e12" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" /></>}
            <Label x={x(p.at) + (now === 'mountain' && v.id === 'mountain' ? W * (g.upright ? 0.17 : 0.11) : 0)} y={y} open={open} off={tried} lang={lang} wide={W} max={W * (g.upright && (v.id === 'mountain' || v.id === 'ocean') ? 0.42 : 0.23)}>{pick3(lang, p.words)}</Label>
          </g>
        )
      })}
    </svg>
  )
}

function Label({ x: middle, y, open, off, lang, wide, max, children }) {
  const n = [...String(children)].length
  const size = Math.min(29, max / (n * 0.56 + 1.3))
  const w = n * size * 0.56 + size * 1.3
  const x = Math.max(w / 2 + 8, Math.min(wide - w / 2 - 8, middle)) // inside the picture
  return (
    <g>
      <rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.9} rx={size * 0.5} fill={open ? '#c25e12' : off ? '#cbd5e1' : '#64748b'} stroke="#fff" strokeWidth="3" />
      <text x={x} y={y + size * 0.35} fontFamily={FONT} fontSize={size} fontWeight="900" fill={off ? '#475569' : '#fff'} {...svgText(lang, 'middle')}>{children}</text>
    </g>
  )
}
const Rig = ({ x, y }) => <path d={`M${x - 34} ${y}L${x - 9} ${y - 92}H${x + 9}L${x + 34} ${y}M${x - 27} ${y - 28}H${x + 27}M${x - 19} ${y - 58}H${x + 19}M${x - 27} ${y - 28}L${x + 19} ${y - 58}M${x + 27} ${y - 28}L${x - 19} ${y - 58}`} fill="none" stroke="#c2391b" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
const Ship = ({ x, y }) => (
  <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
    <path d={`M${x - 92} ${y - 20}H${x + 92}L${x + 72} ${y + 10}H${x - 76}Z`} fill="#c2391b" /><rect x={x + 34} y={y - 52} width="42" height="32" fill="#fff" />
    <path d={`M${x - 20} ${y - 20}L${x - 6} ${y - 92}H${x + 6}L${x + 20} ${y - 20}M${x - 14} ${y - 50}H${x + 14}`} fill="none" stroke="#8a5a2b" strokeWidth="6" />
  </g>
)
const City = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="3">
    {[[-88, 46, 40, '#e8d9b5'], [-48, 72, 34, '#9fb7cc'], [26, 60, 36, '#d9a78b'], [62, 38, 36, '#c9d3dc']].map(([a, h, w, c]) => <g key={a}><rect x={a} y={-h} width={w} height={h} fill={c} /><path d={`M${a + 8} ${-h + 13}h${w - 16}M${a + 8} ${-h + 27}h${w - 16}`} stroke="#33506b" strokeWidth="5" strokeDasharray="6 5" /></g>)}
  </g>
)
const Palms = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {[-34, 26].map((a) => <g key={a}><path d={`M${a} 0Q${a + 8} -30 ${a + 4} -58`} stroke="#7a5230" strokeWidth="8" /><path d={`M${a + 4} -58q-26 -14 -34 10m34 -10q-14 -24 -32 -14m32 14q10 -24 28 -16m-28 16q28 -8 32 14m-32 -14q8 14 2 24`} stroke="#2f7a3a" strokeWidth="7" /></g>)}
  </g>
)
