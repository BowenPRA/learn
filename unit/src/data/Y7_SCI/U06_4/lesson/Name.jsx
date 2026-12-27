// SCREEN 5. Magma or lava? One button at the right moment. A yellow dot of molten rock goes up inside
// a volcano: the moment it comes out, its name is lava. The second time a side vent is open, and it
// comes out there. After a mistake the dot is slower; after two it stops at five places to tap.
import { useRef, useState } from 'react'
import { ChevronRight, Play } from 'lucide-react'
import { GROUND, sideAt, topOf, volcano } from '../../../../../../classroom/content/y7-science/U06_4/volc.js'
import { useRun } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { LATE, RISE, lavaMark, worth } from '../../../../utils/changeMarks.js'
import { Full } from '../bits.jsx'
import { Tag } from '../../U06_3/earth/bits.jsx'

const END = RISE + LATE + 0.7
const SIZE = { 2: [104, 232], 3: [146, 300] } // the deck's cone after 2 and 3 eruptions
const flank = (n, x) => GROUND - SIZE[n][0] * Math.max(0, 1 - Math.abs(x - 545) / SIZE[n][1]) ** 1.55
/** Where the dot is, s seconds after Go. */
function dotAt(k, s) {
  const n = k + 2, way = k ? [[545, 392], [545, 286], sideAt(3)] : [[545, 392], [545, topOf(2) + 3]]
  if (s <= RISE) {
    const len = way.slice(1).map((p, i) => Math.hypot(p[0] - way[i][0], p[1] - way[i][1])), all = len.reduce((a, b) => a + b)
    let go = (s / RISE) * all
    for (let i = 0; i < len.length; i++) { if (go <= len[i] || i === len.length - 1) { const u = Math.min(1, go / len[i]); return [way[i][0] + (way[i + 1][0] - way[i][0]) * u, way[i][1] + (way[i + 1][1] - way[i][1]) * u] } go -= len[i] }
  }
  const x = (k ? sideAt(3)[0] + 4 : 566) + (s - RISE) * 40
  return [x, flank(n, x) - 5]
}
const STOPS = [0.6, 2.6, 4.8, RISE + 0.12, RISE + 2]

export function Name({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 1 : 0)
  const [phase, setPhase] = useState(done ? 'told' : 'ready') // ready → rise → stop → (ready) … → flow → told; after two mistakes: five
  const [s, run, jump] = useRun()
  const [at, setAt] = useState(0) // where the dot stopped
  const [how, setHow] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const [slow, setSlow] = useState(1)
  const { later, clear } = useLater()
  const time = phase === 'rise' ? Math.min(END, s * slow) : at
  const wrong = (w, where) => {
    clear(); setAt(where); setHow(w); misses.current += 1; setPhase('stop')
    later(2900, () => { setAt(0); setHow(null); setSlow(0.5); setPhase(misses.current >= 2 ? 'five' : 'ready') })
  }
  const go = () => { setHow(null); setPhase('rise'); run(END / slow); later((END / slow) * 1000 + 60, () => wrong('late', END)) }
  const good = (where) => { clear(); setAt(where); setHow('right'); got.current += worth(misses.current); setPhase('flow'); run(3.2); later(3300, () => { setPhase('told'); if (k) onDone(got.current) }) }
  const now = () => { const w = lavaMark(time); if (w === 'right') good(time); else wrong(w, time) }
  const next = () => { setK(1); misses.current = 0; setSlow(1); setAt(0); setHow(null); setPhase('ready'); jump(0) }
  const n = k + 2, flow = phase === 'flow', told = phase === 'told'
  const svg = told ? volcano({ n: n + 1, side: k, sky: 'none' }) : flow ? volcano({ n, t: 2.4 + s * 1.75, side: k, sky: 'none' }) : volcano({ n, side: k, level: 0.25, sky: 'none' })
  const [x, y] = dotAt(k, time)
  const out = time >= RISE - 0.05
  return (
    <Frame lang={lang} done={done || (told && k === 1)}
      ask={phase === 'five' ? t(lang, 'Tap the first place where its name is lava.', 'Touche le premier endroit où elle s’appelle lave.', 'לחצו על המקום הראשון שבו קוראים לו לבה.') : k ? t(lang, 'Now a side vent is open. When is its name lava?', 'Une cheminée de côté est ouverte. Quand s’appelle‑t‑elle lave ?', 'עכשיו פתוחה ארובה בצד. מתי קוראים לו לבה?') : t(lang, 'The yellow dot is molten rock. When is its name lava?', 'Le point jaune est de la roche en fusion. Quand s’appelle‑t‑elle lave ?', 'הנקודה הצהובה היא סלע מותך. מתי קוראים לו לבה?')}
      say={flow || told ? { kind: 'good', text: k ? t(lang, 'Lava can come out at the side too. The volcano is one layer bigger.', 'La lave peut aussi sortir sur le côté. Le volcan a une couche de plus.', 'לבה יכולה לצאת גם מהצד. הר הגעש גדל בשכבה אחת.') : t(lang, 'It is on the surface now. The same rock, a new name: lava.', 'Elle est à la surface maintenant. La même roche, un nouveau nom : lave.', 'עכשיו הוא על פני האדמה. אותו סלע, שם חדש: לבה.') }
        : how === 'early' ? { kind: 'miss', text: t(lang, 'It is still under the ground: magma.', 'Elle est encore sous le sol : du magma.', 'הוא עדיין מתחת לאדמה: מגמה.') }
          : how === 'late' ? { kind: 'miss', text: t(lang, 'It was lava as soon as it came out.', 'C’était de la lave dès sa sortie.', 'הוא היה לבה ברגע שיצא.') }
            : { kind: 'hint', text: phase === 'rise' ? t(lang, 'Watch the dot…', 'Regarde le point…', 'הסתכלו על הנקודה…') : phase === 'five' ? t(lang, 'Tap one of the five dots.', 'Touche un des cinq points.', 'לחצו על אחת מחמש הנקודות.') : t(lang, 'Press Go. Then press Lava! at the right moment.', 'Appuie sur Partez. Puis sur Lave ! au bon moment.', 'לחצו על קדימה. אחר כך לחצו על לבה! ברגע הנכון.') }}
      actions={told ? (k ? null : <Go icon={ChevronRight} onClick={next}>{t(lang, 'Once more', 'Encore une fois', 'עוד פעם')}</Go>)
        : phase === 'rise' ? <Go onClick={now} className="min-w-[8.5rem]">{t(lang, 'Lava!', 'Lave !', 'לבה!')}</Go>
          : phase === 'five' ? null : <Go icon={Play} disabled={phase !== 'ready'} onClick={go} className="min-w-[8.5rem]">{t(lang, 'Go', 'Partez', 'קדימה')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05, h = upright ? Math.min(box.h - 16, box.w * 1.25) : box.h - 12
        return (
          <div className="absolute inset-x-2 overflow-hidden rounded-2xl shadow-lg sm:inset-x-4" style={{ height: h, top: upright ? (box.h - h) * 0.4 : 4, background: 'linear-gradient(#4b97c6,#d9effa 62%)' }}>
            <Full svg={svg} view={upright ? [385, 130, 320, 330] : [225, 96, 640, 334]} at="xMidYMax" fit={box.w > box.h * 2.6 ? 'meet' : 'slice'} label={t(lang, 'A volcano cut in half: magma at the bottom, the main vent, the crater', 'Un volcan coupé en deux : le magma en bas, la cheminée principale, le cratère', 'הר געש חתוך לשניים: מגמה למטה, הארובה הראשית, הלוע')}>
              {phase === 'five' ? STOPS.map((q, i) => { const [a, b] = dotAt(k, q); return <g key={i} data-stop={i} role="button" tabIndex={0} aria-label={String(i + 1)} className="cursor-pointer" onClick={() => (i === 3 ? good(q) : wrong(i < 3 ? 'early' : 'late', q))}><circle cx={a} cy={b} r="22" fill="transparent" /><circle cx={a} cy={b} r="11" fill="#ffe04a" stroke="#1f2937" strokeWidth="4" /></g> })
                : !flow && !told && <g className="pointer-events-none"><circle cx={x} cy={y} r="17" fill="#ffe04a" opacity=".4" /><circle cx={x} cy={y} r="10.5" fill="#ffe04a" stroke="#1f2937" strokeWidth="4" /></g>}
              {how && how !== 'right' && <Tag x={x + (upright ? 62 : 82)} y={y - (out ? 34 : 0)} lang={lang} size={26} tone="dark">{out ? t(lang, 'lava', 'lave', 'לבה') : t(lang, 'magma', 'magma', 'מגמה')}</Tag>}
              {(flow || told) && <><Tag x={upright ? 652 : k ? 690 : 640} y={upright ? 196 : k ? 168 : 158} lang={lang} size={28}>{t(lang, 'lava', 'lave', 'לבה')}</Tag><Tag x={upright ? 632 : 646} y={394} lang={lang} size={24} tone="dark">{t(lang, 'magma', 'magma', 'מגמה')}</Tag></>}
            </Full>
          </div>
        )
      }}
    </Frame>
  )
}
