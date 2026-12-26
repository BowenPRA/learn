// THE RIVER, SCREEN 5: nothing is marked. A pattern is there when the screen opens, and Grow makes it bigger, as far as
// pattern 20. Paint goes back to patterns 1 and 2: choose a pot, tap the water. With the mirror one tap puts four.
import { useMemo, useState } from 'react'
import { Paintbrush, Shuffle, Sparkles, Trash2 } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { around, grow, mirrored, same } from '../../../../utils/patternMarks.js'
import { HUES } from './water.js'
import { fitView, note, run } from './camera.js'
import River from './River.jsx'

const MOST = 20
const all = (...ps) => ps.flatMap(([x, y]) => mirrored({ x, y }))
const IDEAS = [
  { one: all([0, 0], [1, 0]), fresh: all([1, 1], [2, 0]), hues: ['yellow', 'red'] },
  { one: all([1, 1], [1, 0]), fresh: all([2, 1], [1, 2]), hues: ['pink', 'violet'] },
  { one: [{ x: 0, y: 0 }], fresh: all([1, 1]), hues: ['yellow', 'blue'] },
  { one: all([0, 0], [1, 1], [2, 0]), fresh: all([3, 0], [3, 1], [1, 3]), hues: ['red', 'yellow'] },
  { one: [[-1, 0], [0, 0], [1, 0]].map(([x, y]) => ({ x, y })), fresh: [[-2, 0], [2, 0], [0, -1]].map(([x, y]) => ({ x, y })), hues: ['blue', 'pink'] },
]

export function Studio({ lang, done, onDone }) {
  const [idea, setIdea] = useState(0)
  const [set, setSet] = useState(IDEAS[0])
  const [n, setN] = useState(3)
  const [pot, setPot] = useState('fresh')
  const [mirror, setMirror] = useState(true)
  const { later, clear } = useLater()
  const { one, fresh, hues } = set
  const paint = n < 3
  const can = one.length > 0 && fresh.length > 0
  const big = () => { if (n < MOST) { setN(n + 1); run(Math.min(6, fresh.length), later) } if (!done) onDone(0, null) }
  const back = () => { clear(); setN(2) }
  const surprise = () => { clear(); const k = (idea + 1) % IDEAS.length; setIdea(k); setSet(IDEAS[k]); setN(3) }
  const tap = (p) => {
    const spots = mirror ? mirrored(p) : [{ x: p.x, y: p.y }]
    const has = set[pot].some((q) => same(q, p))
    const other = pot === 'one' ? 'fresh' : 'one'
    const out = (list) => list.filter((q) => !spots.some((s) => same(s, q)))
    if (!has) note(set[pot].length)
    setSet({ ...set, [other]: out(set[other]), [pot]: has ? out(set[pot]) : [...out(set[pot]), ...spots] })
  }
  const list = useMemo(() => grow(one, fresh, n), [one, fresh, n])
  const a = one.length, b = fresh.length
  const total = a + (n - 1) * b
  return (
    <Frame lang={lang} dark done={done}
      ask={paint ? t(lang, 'Paint your own pattern.', 'Peins ton propre motif.', 'ציירו דגם משלכם.') : t(lang, 'Your river: make the pattern grow.', 'Ta rivière : fais grandir le motif.', 'הנהר שלכם: הגדילו את הדגם.')}
      say={{ kind: 'hint', text: paint ? (can ? t(lang, 'Choose a colour, tap the water. Then press Grow.', 'Choisis une couleur, touche l’eau. Puis appuie sur Agrandir.', 'בחרו צבע ולחצו על המים. אחר כך לחצו על להגדיל.') : t(lang, 'Put lanterns of both colours on the water.', 'Mets des lanternes des deux couleurs sur l’eau.', 'שימו על המים עששיות משני הצבעים.'))
        : n === MOST ? t(lang, `Pattern 20: ${total} lanterns. Press Paint to change it.`, `Motif 20 : ${total} lanternes. Appuie sur Peindre pour le changer.`, `דגם 20: ${total} עששיות. לחצו על ציור כדי לשנות.`)
          : t(lang, 'Press Grow. No marks here: have fun!', 'Appuie sur Agrandir. Rien n’est noté : amuse-toi !', 'לחצו על להגדיל. כאן אין ציונים: תיהנו!') }}
      actions={<>
        <Go tone="plain" icon={Shuffle} onClick={surprise} label={t(lang, 'Surprise me', 'Surprise', 'הפתעה')} className={`max-sm:!px-3 ${paint ? '' : 'max-sm:hidden'}`}><span className="hidden lg:inline">{t(lang, 'Surprise me', 'Surprise', 'הפתעה')}</span></Go>
        {!paint && <Go tone="plain" icon={Paintbrush} onClick={back} label={t(lang, 'Paint', 'Peindre', 'ציור')} className="max-sm:!px-3"><span className="hidden lg:inline">{t(lang, 'Paint', 'Peindre', 'ציור')}</span></Go>}
        <Go icon={Sparkles} disabled={!can || n >= MOST} onClick={big}>{t(lang, 'Grow', 'Agrandir', 'להגדיל')}</Go>
      </>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const head = low ? 30 : 46
        const tools = paint && !low ? (upright ? 116 : 62) : 0
        const side = paint && low // a phone on its side: everything stands beside the water
        const area = { l: side ? 270 : 4, t: side ? 2 : head + 4, r: box.w - 4, b: box.h - tools - (side ? 2 : 8) }
        const R = Math.min((area.r - area.l) / 9, (area.b - area.t) / 9) >= 40 ? 4 : 3
        const view = paint ? fitView({ x0: -R, x1: R, y0: -R, y1: R }, area, box, { pad: 0.1, max: 70 }) : fitView(around(list), area, box, { max: 58, pad: 3 })
        const reach = Math.max(...list.map((p) => Math.abs(p.y)), 3)
        const potLook = (k) => `flex items-center gap-2 rounded-xl border-[3px] px-3 font-black leading-tight ${low ? 'h-10 text-sm' : 'h-[50px] text-sm sm:text-lg'} ${pot === k ? 'border-white bg-white text-slate-900' : 'border-white/30 bg-black/45 text-white'}`
        const dot = (hue) => <span className="h-5 w-5 shrink-0 rounded-full ring-2 ring-black/30" style={{ background: HUES[hue][0] }} />
        const rtl = lang === 'he' ? 'rtl' : undefined
        return (
          <Water box={box} view={view} list={list} hues={hues} R={R} open={paint} onTap={tap} banks={paint ? null : reach + 1.6} lit={n >= 10} lang={lang}>
            <div className={`pointer-events-none absolute top-0 flex ${side ? 'left-2 w-[260px] justify-center' : 'inset-x-0 justify-center'}`}>
              <span className={`flex items-center gap-3 rounded-2xl bg-black/55 px-4 font-black tabular-nums text-white ${low ? 'text-base' : 'text-xl sm:text-3xl'}`} style={{ height: head }}>
                <span dir={rtl} className="rounded-lg bg-white px-2 py-0.5 text-[0.8em] leading-tight text-slate-900">{t(lang, `pattern ${n}`, `motif ${n}`, `דגם ${n}`)}</span><span dir="ltr" className="whitespace-nowrap">{a} + {n - 1} × {b} = <span className="text-[#a5dc7a]">{total}</span></span>
              </span>
            </div>
            {paint && (
              <div dir={rtl} className={`absolute flex flex-wrap items-center justify-center gap-2 ${side ? 'left-2 w-[260px]' : 'inset-x-0 px-2'}`} style={side ? { top: head + 8 } : { bottom: 6 }}>
                <button type="button" data-pot="one" aria-pressed={pot === 'one'} onClick={() => setPot('one')} className={potLook('one')}>{dot(hues[0])}{t(lang, 'Pattern 1', 'Motif 1', 'דגם 1')}</button>
                <button type="button" data-pot="fresh" aria-pressed={pot === 'fresh'} onClick={() => setPot('fresh')} className={potLook('fresh')}>{dot(hues[1])}{t(lang, 'New each time', 'Nouvelles à chaque fois', 'חדשות בכל פעם')}</button>
                <span className="flex">{Object.keys(HUES).map((h) => <button key={h} type="button" data-hue={h} aria-label={h} onClick={() => setSet({ ...set, hues: pot === 'one' ? [h, hues[1]] : [hues[0], h] })} className="flex h-11 w-10 items-center justify-center"><span className={`h-7 w-7 rounded-full ${hues[pot === 'one' ? 0 : 1] === h ? 'ring-4 ring-white' : 'ring-2 ring-white/30'}`} style={{ background: HUES[h][0] }} /></button>)}</span>
                <button type="button" data-mirror aria-pressed={mirror} onClick={() => setMirror(!mirror)} className={`rounded-xl border-[3px] px-3 font-black ${low ? 'h-10 text-sm' : 'h-[50px] text-sm sm:text-lg'} ${mirror ? 'border-white bg-white text-slate-900' : 'border-white/30 bg-black/45 text-white'}`}>{t(lang, 'Mirror × 4', 'Miroir × 4', 'מראה × 4')}</button>
                <button type="button" data-clear onClick={() => setSet({ ...set, one: [], fresh: [] })} aria-label={t(lang, 'Take all the lanterns away', 'Enlever toutes les lanternes', 'להוריד את כל העששיות')} className={`flex items-center rounded-xl border-[3px] border-white/30 bg-black/45 px-3 text-white ${low ? 'h-10' : 'h-[50px]'}`}><Trash2 className="h-5 w-5" strokeWidth={3} /></button>
              </div>
            )}
          </Water>
        )
      }}
    </Frame>
  )
}

function Water({ box, view, list, hues, R, open, onTap, banks, lit, lang, children }) {
  const name = t(lang, 'a place on the water', 'une place sur l’eau', 'מקום על המים')
  const spots = useMemo(() => { const l = []; if (open) for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) l.push({ x, y, name }); return l }, [open, R, name])
  const [c1, c2] = hues
  const lanterns = useMemo(() => list.map((p) => { const hue = p.b === 1 ? c1 : c2; return { x: p.x, y: p.y, id: `${p.x},${p.y}${hue}`, hue } }), [list, c1, c2])
  return <River box={box} view={view} lanterns={lanterns} spots={spots} onTap={onTap} grid={open} banks={banks} lit={lit} label={t(lang, 'Your river', 'Ta rivière', 'הנהר שלכם')}>{children}</River>
}
