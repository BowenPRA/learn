// SCREEN 7. 4, 8, …: 12 or 16? Whichever the student taps is right: they give its rule, then the rule
// of the other one. The two sequences start the same and grow side by side to 28 and 256. Two terms
// are not enough; you need the rule.
import { useEffect, useRef, useState } from 'react'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, t, useLater } from '../../../../components/scenes/kit.js'
import { ROADS, ruleMiss, sign, worth } from '../../../../utils/sequenceMarks.js'
import { stepWords } from '../words.js'

const RULES = [['+', 4], ['+', 8], ['×', 2], ['×', 4]]
const HUES = { add: '#1a5fa8', times: '#7a3ea8' }

export function Both({ lang, done, onDone }) {
  const [order, setOrder] = useState(done ? ['add', 'times'] : []) // the road taken first
  const [solved, setSolved] = useState(done ? 2 : 0)
  const [wrong, setWrong] = useState([])
  const [miss, setMiss] = useState(null)
  const [shown, setShown] = useState(done ? 7 : 3) // terms on the bars at the end
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const told = solved === 2
  const now = order.length && !told ? ROADS.find((x) => x.id === order[solved]) : null
  const take = (id) => setOrder(id === 'add' ? ['add', 'times'] : ['times', 'add'])
  const pick = (rule) => {
    const [op, n] = rule
    if (op === now.ops[0][0] && n === now.ops[0][1]) {
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setWrong([]); setSolved(solved + 1)
      if (solved === 1) onDone(got.current)
      return
    }
    misses.current += 1; setWrong((l) => [...l, sign(rule)]); setMiss(rule)
  }
  useEffect(() => { if (told) for (let i = 4; i <= 7; i++) later((i - 3) * 520, () => setShown((v) => Math.max(v, i))) }, [told, later])
  const third = now?.list[2]
  const bad = miss && ruleMiss(miss, third)
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Both are right! Two terms are not enough.', 'Les deux sont justes ! Deux termes ne suffisent pas.', 'שניהם נכונים! שני איברים לא מספיקים.')
        : now ? (solved ? t(lang, `But ${third} is right too! What is its rule?`, `Mais ${third} est juste aussi ! Quelle est sa règle ?`, `אבל גם ${third} נכון! מה הכלל שלו?`) : t(lang, `Yes, ${third} is right! What is the term-to-term rule?`, `Oui, ${third} est juste ! Quelle est la règle terme à terme ?`, `כן, ${third} נכון! מה הכלל מאיבר לאיבר?`))
          : t(lang, 'What comes next: 12 or 16?', 'Et ensuite : 12 ou 16 ?', 'מה בא אחר כך: 12 או 16?')}
      say={told ? { kind: 'good', text: t(lang, 'To make a sequence you need the first term and the rule.', 'Pour faire une suite, il faut le premier terme et la règle.', 'כדי ליצור סדרה צריך את האיבר הראשון ואת הכלל.') }
        : bad ? { kind: 'miss', text: t(lang, `${bad.from} ${sign(miss)} = ${bad.makes}, not ${bad.want}. The rule must work on both arrows.`, `${bad.from} ${sign(miss)} = ${bad.makes}, pas ${bad.want}. La règle doit marcher sur les deux flèches.`, `\u2066${bad.from} ${sign(miss)} = ${bad.makes}\u2069, לא ${bad.want}. הכלל צריך להתאים לשני החצים.`) }
          : { kind: 'hint', text: now ? t(lang, 'Tap the rule that works on both arrows.', 'Touche la règle qui marche sur les deux flèches.', 'לחצו על הכלל שמתאים לשני החצים.') : t(lang, 'Tap the number you think comes next.', 'Touche le nombre qui vient après, à ton avis.', 'לחצו על המספר שלדעתכם בא אחר כך.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        if (told) return <Bars box={box} shown={shown} lang={lang} />
        return (
          <div className="flex h-full flex-col items-center justify-center px-3" style={{ gap: Math.min(34, box.h * 0.05) }}>
            <Fork box={box} now={now} solved={order.slice(0, solved)} onTake={now ? null : take} />
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`grid w-full max-w-4xl gap-2.5 transition-opacity sm:gap-3 ${upright ? 'grid-cols-2' : 'grid-cols-4'} ${now ? '' : 'pointer-events-none opacity-0'}`}>
              {RULES.map((x) => <Tile key={`${solved}${x}`} disabled={!now} state={wrong.includes(sign(x)) ? 'wrong' : 'idle'} onClick={() => pick(x)}>{stepWords(lang, x)}</Tile>)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

/** 4 → 8, and there the road divides: 12 above, 16 below. Each road has its own two arrows. */
function Fork({ box, now, solved, onTake }) {
  const T = Math.min(128, (box.h - 84) / 3.5, (box.w - 24) / 5.1)
  const [W, H] = [T * 5.1, T * 3.3]
  const mid = H / 2
  const spot = { add: [T * 4.1, mid - T * 0.98], times: [T * 4.1, mid + T * 0.98] }
  const tile = (v, x, y, look, press) => {
    const style = { left: x, top: y - T * 0.44, width: T, height: T * 0.88, borderRadius: T * 0.2, borderWidth: Math.max(3, T * 0.04), fontSize: T * 0.48 }
    const cls = `absolute flex items-center justify-center font-black tabular-nums leading-none transition-colors ${look}`
    return press ? <button key={v} type="button" onClick={press} className={`${cls} scene-ready active:translate-y-[2px]`} style={{ ...style, borderBottomWidth: T * 0.07 }}>{v}</button> : <span key={v} className={cls} style={style}>{v}</span>
  }
  const white = 'border-slate-300 bg-white text-slate-900'
  return (
    <div dir="ltr" className="relative shrink-0 select-none" style={{ width: W, height: H }}>
      <svg width={W} height={H} className="absolute inset-0 overflow-visible" aria-hidden="true">
        {ROADS.map((r, a) => {
          const up = a ? 1 : -1 // the first road runs above, the second below
          const live = now?.id === r.id
          const ok = solved.includes(r.id)
          const c = ok ? '#3d7a1c' : live ? '#1a5fa8' : '#94a3b8'
          const y = mid + up * T * 0.5
          const [x3, y3] = [spot[r.id][0], spot[r.id][1]]
          const legs = [[T * 0.62, T * 2.42, y, y, T * 1.52, y + up * T * 0.62], [T * 2.72, x3 - T * 0.07, y, y3, T * 3.1, y3 + up * T * 0.06]]
          return (
            <g key={r.id} fill="none" stroke={c} strokeWidth={T * 0.05} strokeLinecap="round" strokeLinejoin="round" opacity={live || ok || !now ? 1 : 0.35} className={ok || live ? 'dark:brightness-150' : ''}>
              <path d={`M${legs[0][0]} ${y}Q${legs[0][4]} ${legs[0][5]} ${legs[0][1]} ${y}M${legs[0][1] - T * 0.2} ${y + up * T * 0.05}L${legs[0][1]} ${y}L${legs[0][1] - T * 0.05} ${y + up * T * 0.21}`} />
              <path d={`M${legs[1][0]} ${y}Q${legs[1][4]} ${legs[1][5]} ${legs[1][1]} ${y3}M${legs[1][1] - T * 0.17} ${y3 - T * 0.12}L${legs[1][1]} ${y3}L${legs[1][1] - T * 0.17} ${y3 + T * 0.12}`} />
              {(live || ok) && [[legs[0][4], y + up * T * 0.62], [T * 3.02, y3 - (a ? -T * 0.36 : T * 0.3)]].map(([x, yy], i) => <text key={i} x={x} y={yy + T * 0.1} fontFamily={FONT} fontSize={T * 0.34} fontWeight="900" textAnchor="middle" fill={c} stroke="none" className={ok ? 'animate-in fade-in duration-300' : ''}>{ok ? sign(r.ops[0]) : '?'}</text>)}
            </g>
          )
        })}
      </svg>
      {tile(4, T * 0.12, mid, white)}{tile(8, T * 1.92, mid, white)}
      {ROADS.map((r) => tile(r.list[2], ...spot[r.id], now?.id === r.id || solved.includes(r.id) ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : onTake ? 'border-[#c25e12] bg-[#fdf1e3] text-slate-900' : 'border-slate-200 bg-white text-slate-400', onTake && (() => onTake(r.id))))}
    </div>
  )
}

function Bars({ box, shown, lang }) {
  const [W, H] = [box.w, box.h - 10]
  const small = W < 640
  const floor = H - (small ? 30 : 42)
  const top = small ? 92 : 70
  const unit = (floor - top) / 256
  const col = (W - (small ? 12 : 60)) / 7
  const x = (i) => (small ? 6 : 30) + (i + 0.5) * col
  const bar = Math.min(76, col * 0.42)
  const font = Math.min(38, bar * 0.62 + 5)
  const rtl = lang === 'he'
  return (
    <div className="absolute inset-0">
      <svg width={W} height={H} role="img" aria-label={t(lang, 'Two sequences that start 4, 8: add 4 ends at 28, multiply by 2 ends at 256', 'Deux suites qui commencent par 4, 8 : ajoute 4 arrive à 28, multiplie par 2 arrive à 256', 'שתי סדרות שמתחילות ב-4, 8: הוסיפו 4 מגיעה ל-28, כפלו ב-2 מגיעה ל-256')}>
        <path d={`M8 ${floor}H${W - 8}`} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="4" strokeLinecap="round" stroke={INK} />
        {ROADS.map((r, a) => r.list.slice(0, shown).map((v, i) => {
          const h = Math.max(3, v * unit)
          const left = x(i) + (a ? 2 : -bar - 2)
          return (
            <g key={`${r.id}${i}`} className="animate-in fade-in duration-500">
              <rect x={left} y={floor - h} width={bar} height={h} rx={Math.min(6, h / 3)} fill={HUES[r.id]} className="dark:brightness-125" />
              <text x={left + bar / 2} y={floor - h - 7} fontFamily={FONT} fontSize={font} fontWeight="900" textAnchor="middle" fill={HUES[r.id]} className="dark:brightness-150">{v}</text>
            </g>
          )
        }))}
        {ROADS[0].list.map((_, i) => <text key={i} x={x(i)} y={H - 6} fontFamily={FONT} fontSize={small ? 16 : 24} fontWeight="800" textAnchor="middle" className="fill-slate-500 dark:fill-slate-300">{t(lang, ['1st', '2nd', '3rd'][i] ?? `${i + 1}th`, i ? `${i + 1}e` : '1er', `${i + 1}`)}</text>)}
      </svg>
      <div dir={rtl ? 'rtl' : undefined} className="absolute left-3 top-1 flex flex-col gap-1 text-lg font-black sm:left-10 sm:text-3xl short:!text-base">
        {ROADS.map((r) => <span key={r.id} className="flex items-center gap-2" style={{ color: HUES[r.id] }}><span className="h-[0.9em] w-[0.9em] rounded-md dark:brightness-125" style={{ background: HUES[r.id] }} /><span className="first-letter:uppercase dark:brightness-150">{stepWords(lang, r.ops[0])}</span></span>)}
      </div>
    </div>
  )
}
