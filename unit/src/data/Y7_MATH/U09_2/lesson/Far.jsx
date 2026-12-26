// SCREEN 8. Pattern 10 without drawing it, in three short lines, then pattern 21 alone. Every number the student
// writes is built at once: ring after ring of the star of screen 3. Too many stick out of the
// dashed ring of the pattern asked for; too few leave it empty.
import { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { Slot } from '../../../../components/scenes/NumberRow.jsx'
import { farLines, pieces, worth } from '../../../../utils/patternMarks.js'
import { LOOKS, onward } from '../looks.js'
import { CHECK, PRESS_CHECK, patternName } from '../words.js'

const FAR = [10, 21]
const STAR = pieces('star', 26)

/** The star: `dots` new ones laid ring by ring, `mid` the first dot; a dashed ring round pattern n. */
function Star({ n, dots, mid, size, lang, green, rings = 0 }) {
  const far = Math.max(n - 1, Math.ceil(dots / 6), rings)
  const R = far + 1.4
  const six = [0, 60, 120, 180, 240, 300].map((d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)])
  const hex = (r) => six.map(([x, y]) => `${x * r},${y * r}`).join(' ')
  const lost = mid === 'lost'
  return (
    <svg width={size} height={size} viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} className="shrink-0" role="img" aria-label={patternName(lang, n)}>
      <polygon points={hex(n - 0.35)} fill="#ffffff" stroke="#64748b" strokeWidth={R * 0.012} strokeDasharray={`${R * 0.04} ${R * 0.03}`} />
      {Array.from({ length: rings }, (_, i) => <polygon key={i} points={hex(i + 1)} fill="none" stroke={i + 1 > n - 1 ? LOOKS.red[0] : '#7fb2e0'} strokeWidth={R * (i + 1 > n - 1 ? 0.016 : 0.007)} />)}
      {STAR.slice(1, dots + 1).map((p, i) => {
        const out = Math.floor(i / 6) + 1 > n - 1
        const c = LOOKS[out ? 'red' : green ? 'green' : 'dot']
        return <circle key={`${dots}-${i}`} cx={p.x} cy={p.y} r="0.38" fill={c[0]} stroke={c[1]} strokeWidth="0.07" className="animate-in fade-in zoom-in-50" style={{ transformBox: 'fill-box', transformOrigin: 'center', animationDuration: '200ms', animationDelay: `${Math.floor(i / 6) * (n > 10 ? 40 : 80)}ms`, animationFillMode: 'both' }} />
      })}
      <circle r="0.38" fill={lost ? '#fff' : LOOKS[green === 2 ? 'green' : 'dot'][0]} stroke={lost ? LOOKS.red[0] : LOOKS[green === 2 ? 'green' : 'dot'][1]} strokeWidth={lost ? 0.16 : 0.07} strokeDasharray={lost ? '0.2 0.14' : undefined} />
    </svg>
  )
}

export function Far({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [line, setLine] = useState(done ? 3 : 1) // the line being written: 0 jumps · 1 new dots · 2 all · 3 finished
  const [bad, setBad] = useState(null) // { line, v, tries }
  const misses = useRef(0)
  const got = useRef(0)
  const n = FAR[go]
  const want = farLines(n)
  const end = line === 3
  const from = go ? 0 : 1 // pattern 10's jumps are known from the screen before
  const slot = useTyped({
    want: end ? null : want[line],
    onRight: () => { if (line >= 1) got.current += worth(misses.current); else got.current -= misses.current ? 0.5 : 0; misses.current = 0; setBad(null); setLine(line + 1); if (go && line === 2) onDone(Math.max(0, got.current)) },
    onMiss: (v) => { misses.current += 1; setBad({ line, v, tries: misses.current }) },
  })
  const WHY = bad && [
    bad.v === n ? t(lang, `${n} jumps take you to pattern ${n + 1}. You start on pattern 1.`, `${n} sauts mènent au motif ${n + 1}. On part du motif 1.`, `${n} קפיצות מביאות לדגם ${n + 1}. מתחילים בדגם 1.`) : t(lang, `From 1 to ${n}: take 1 away from ${n}.`, `De 1 à ${n} : enlève 1 à ${n}.`, `מ-1 עד ${n}: הורידו 1 מ-${n}.`),
    bad.v === n * 6 ? t(lang, `That is ${n} jumps. There are only ${n - 1}.`, `Ça fait ${n} sauts. Il n’y en a que ${n - 1}.`, `זה ${n} קפיצות. יש רק ${n - 1}.`) : bad.v < want[1] ? t(lang, `Not enough dots. ${n - 1} jumps, 6 dots in every jump.`, `Pas assez de points. ${n - 1} sauts, 6 points à chaque saut.`, `אין מספיק נקודות. ${n - 1} קפיצות, 6 נקודות בכל קפיצה.`) : t(lang, `Too many dots. ${n - 1} jumps, 6 dots in every jump.`, `Trop de points. ${n - 1} sauts, 6 points à chaque saut.`, `יותר מדי נקודות. ${n - 1} קפיצות, 6 נקודות בכל קפיצה.`),
    bad.v === want[1] ? t(lang, 'The dot in the middle is missing. That is pattern 1.', 'Il manque le point du milieu. C’est le motif 1.', 'חסרה הנקודה באמצע. זה דגם 1.') : t(lang, `The 1 dot of pattern 1 and the ${want[1]} new dots.`, `Le point du motif 1 et les ${want[1]} nouveaux points.`, `הנקודה של דגם 1 ועוד ${want[1]} הנקודות החדשות.`),
  ][bad.line]
  const HINT = [
    t(lang, 'First the jumps.', 'D’abord les sauts.', 'קודם הקפיצות.'),
    t(lang, `${n - 1} jumps, 6 new dots in every jump. Write how many new dots.`, `${n - 1} sauts, 6 nouveaux points à chaque saut. Écris combien de nouveaux points.`, `${n - 1} קפיצות, 6 נקודות חדשות בכל קפיצה. כתבו כמה נקודות חדשות.`),
    t(lang, 'Now all the dots, with the dot of pattern 1.', 'Maintenant tous les points, avec celui du motif 1.', 'עכשיו כל הנקודות, עם הנקודה של דגם 1.'),
  ][line]
  const LINES = [
    [t(lang, 'Jumps', 'Sauts', 'קפיצות'), `${n} − 1 =`],
    [t(lang, 'New dots', 'Nouveaux points', 'נקודות חדשות'), `${want[0]} × 6 =`],
    [t(lang, 'All the dots', 'Tous les points', 'כל הנקודות'), `1 + ${want[1]} =`],
  ]
  // what is built: the wrong number as it was written, or as far as the lines have come
  const star = bad?.line === 0 ? { rings: Math.min(26, Math.max(0, bad.v)), dots: 0 }
    : bad?.line === 1 ? { dots: Math.min(150, Math.max(0, bad.v)) }
      : bad?.line === 2 ? { dots: Math.min(150, Math.max(0, bad.v === want[1] ? bad.v : bad.v - 1)), mid: bad.v === want[1] ? 'lost' : '' }
        : line === 1 ? { rings: want[0], dots: 0 } : line === 0 ? { dots: 0 } : { dots: want[1], green: end ? 2 : 1 }
  return (
    <Frame lang={lang} done={done || (end && go === 1)}
      ask={end ? t(lang, `Pattern ${n} has ${want[2]} dots, and you did not count them.`, `Le motif ${n} a ${want[2]} points, et tu ne les as pas comptés.`, `בדגם ${n} יש ${want[2]} נקודות, ולא ספרתם אותן.`)
        : go ? t(lang, 'How many dots are in pattern 21?', 'Combien de points dans le motif 21 ?', 'כמה נקודות יש בדגם 21?') : t(lang, 'How many dots are in pattern 10?', 'Combien de points dans le motif 10 ?', 'כמה נקודות יש בדגם 10?')}
      sub={end ? null : t(lang, 'Pattern 1 has 1 dot. The rule is add 6.', 'Le motif 1 a 1 point. La règle : ajoute 6.', 'בדגם 1 יש נקודה אחת. הכלל: הוסיפו 6.')}
      say={end ? { kind: 'good', text: t(lang, 'Pattern 1 + jumps × rule.', 'Motif 1 + sauts × règle.', 'דגם 1 + קפיצות × כלל.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) } : bad ? { kind: 'miss', text: WHY } : { kind: 'hint', text: HINT }}
      actions={!end ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{pick3(lang, CHECK)}</Go>
        : go ? null : <Go icon={onward(lang)} onClick={() => { setGo(1); setLine(0) }}>{patternName(lang, 21)}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const wide = upright ? box.w - 20 : Math.min(box.w * 0.5, 640)
        const h = low ? 50 : upright ? 60 : Math.min(92, box.h * 0.19)
        const size = Math.min(upright ? box.w - 20 : box.w * 0.44, box.h - (upright ? 3 * h + 60 : 16))
        const f = Math.min(h * 0.5, wide * 0.066)
        return (
          <div dir="ltr" className={`flex h-full items-center justify-evenly ${upright ? 'flex-col' : ''}`}>
            <Star key={`${go}${bad ? `x${bad.v}` : line}`} n={n} size={size} lang={lang} {...star} />
            <div className="flex flex-col gap-2 sm:gap-4 short:!gap-1.5" style={{ width: wide }}>
              {LINES.map(([name, sum], i) => {
                const on = i === line
                const known = i < line
                const given = i < from
                return (
                  <div key={i} className={`flex items-center gap-3 rounded-2xl border-[3px] bg-white px-3 font-black text-slate-900 transition-opacity sm:px-5 ${known || on ? 'border-slate-300' : 'border-slate-200 opacity-45'}`} style={{ height: h }}>
                    <span dir={lang === 'he' ? 'rtl' : undefined} className="min-w-0 flex-1 leading-tight text-slate-600" style={{ fontSize: f * 0.66 }}>{name}</span>
                    <span className="whitespace-nowrap tabular-nums" style={{ fontSize: f }}>{known || on ? sum : ''}</span>
                    {on ? <Slot typing={slot} lang={lang} size={f} className="scene-ready flex shrink-0 rounded-xl border-[3px] border-[#c25e12] bg-[#fdf1e3]" style={{ width: f * 2.6, height: h * 0.74 }} />
                      : <span className={`flex shrink-0 items-center justify-center rounded-xl border-[3px] tabular-nums ${known ? (given ? 'border-slate-300 bg-white' : 'border-[#2c5a13] bg-[#3d7a1c] text-white animate-in zoom-in-75 duration-300') : 'border-dashed border-slate-300'}`} style={{ width: f * 2.6, height: h * 0.74, fontSize: f }}>{known ? want[i] : ''}</span>}
                  </div>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
