// SCREEN 4. Mr Bowen crosses a river on stones. He walks the first three terms by himself; then the
// student taps the stone where the sequence goes next. A right stone holds him, a wrong one goes
// under and he gets wet, and his first two jumps are drawn with a question mark. Three rivers: add 6,
// subtract 9, divide by 2. The rule is written on his jumps when he is across.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { BLUE, FONT, GREEN, t, unitsFor } from '../../../../components/scenes/kit.js'
import { RIVERS, sign, stoneMark, worth } from '../../../../utils/sequenceMarks.js'
import { inline, ruleWords } from '../words.js'

const GIVEN = 3

/** Where he is. `go([[x, y], ms, how high, how deep he ends], …)` moves him, one leg after another. */
function useWalk() {
  const [man, setMan] = useState(null)
  const frame = useRef(0)
  const now = useRef(null)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const put = (m) => { cancelAnimationFrame(frame.current); now.current = m; setMan(m) }
  const go = (legs, then) => {
    cancelAnimationFrame(frame.current)
    let k = 0
    let from = now.current
    let began = null
    const tick = (ms) => {
      began ??= ms
      const [[x, y], long, up, deep = 0, mood] = legs[k]
      const q = Math.min(1, (ms - began) / long)
      const e = q < 0.5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2
      const m = { x: from.x + (x - from.x) * e, y: from.y + (y - from.y) * e - 4 * up * q * (1 - q), deep: from.deep + (deep - from.deep) * q, air: up > 0 && q > 0.06 && q < 0.94, mood }
      if (q >= 1) { from = { x, y, deep, mood }; k += 1; began = ms }
      now.current = q >= 1 ? from : m
      setMan(now.current)
      if (k < legs.length) frame.current = requestAnimationFrame(tick); else then?.()
    }
    frame.current = requestAnimationFrame(tick)
  }
  return { man, put, go }
}

export function River({ lang, done, onDone }) {
  const [r, setR] = useState(done ? RIVERS.length - 1 : 0)
  const [k, setK] = useState(done ? 6 : 0) // stones he has stood on
  const [sunk, setSunk] = useState([]) // wrong stones of this row
  const [miss, setMiss] = useState(null)
  const [help, setHelp] = useState(false) // after a mistake: the jumps to look at
  const [busy, setBusy] = useState(false)
  const misses = useRef(0)
  const got = useRef(0)
  const river = RIVERS[r]
  const over = k === 6
  const last = r === RIVERS.length - 1
  const words = ruleWords(lang, river.ops)
  const right = () => {
    if (k < 5) { setK(k + 1); setSunk([]); return }
    got.current += worth(misses.current); misses.current = 0
    setK(6); setSunk([])
    if (last) onDone(got.current)
  }
  const next = () => { setR(r + 1); setK(0); setMiss(null); setSunk([]); setHelp(false) }
  const known = inline(river.list.slice(0, Math.max(GIVEN, k)))
  const said = miss && (miss.how === 'way'
    ? t(lang, `${known}: do the numbers get bigger or smaller?`, `${known} : les nombres augmentent ou diminuent ?`, `${known} - המספרים גדלים או קטנים?`)
    : river.ops[0][0] === '÷' ? t(lang, `Not ${miss.v}. How do you get from 96 to 48? And from 48 to 24?`, `Pas ${miss.v}. Comment passes-tu de 96 à 48 ? Et de 48 à 24 ?`, `לא ${miss.v}. איך עוברים מ-96 ל-48? ומ-48 ל-24?`)
      : t(lang, `Not ${miss.v}. How do you get from ${river.list[0]} to ${river.list[1]}?`, `Pas ${miss.v}. Comment passes-tu de ${river.list[0]} à ${river.list[1]} ?`, `לא ${miss.v}. איך עוברים מ-${river.list[0]} ל-${river.list[1]}?`))
  return (
    <Frame lang={lang} photo done={done || (over && last)}
      ask={over ? t(lang, `He is across! His rule: ${words}.`, `Il a traversé ! Sa règle : ${words}.`, `הוא עבר! הכלל שלו: ${words}.`)
        : k < GIVEN ? t(lang, 'Mr Bowen crosses the river. Every jump has the same rule.', 'M. Bowen traverse la rivière. Chaque saut suit la même règle.', 'מר בואן חוצה את הנהר. לכל קפיצה יש אותו כלל.')
          : t(lang, 'Which stone is next? Tap it.', 'Quelle est la pierre suivante ? Touche-la.', 'איזו אבן הבאה? לחצו עליה.')}
      say={over ? { kind: 'good', text: last ? t(lang, 'Add, subtract, divide: every arrow of a sequence has the same rule.', 'Ajouter, soustraire, diviser : la règle est la même sur chaque flèche.', 'חיבור, חיסור, חילוק: בכל חץ בסדרה יש אותו כלל.') : t(lang, 'The same rule on every jump. Press Next river.', 'La même règle à chaque saut. Appuie sur Rivière suivante.', 'אותו כלל בכל קפיצה. לחצו על לנהר הבא.') }
        : miss ? { kind: 'miss', text: said }
          : { kind: 'hint', text: k < GIVEN ? t(lang, 'Watch the numbers he stands on.', 'Regarde les nombres où il se pose.', 'הסתכלו על המספרים שהוא עומד עליהם.') : t(lang, 'A wrong stone goes under the water!', 'Une mauvaise pierre s’enfonce dans l’eau !', 'אבן לא נכונה שוקעת במים!') }}
      actions={over && !last ? <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next river', 'Rivière suivante', 'לנהר הבא')}</Go> : null}
      under={(box) => (
        <Water key={r} box={box} river={river} k={k} setK={setK} sunk={sunk} busy={busy} over={over} help={help} lang={lang}
          onRight={right} onBusy={setBusy}
          onWrong={(v) => { misses.current += 1; setHelp(true); setSunk((l) => [...l, v]); setMiss({ v, how: stoneMark(river, k, v) }) }} onTry={() => setMiss(null)} />
      )} />
  )
}

function Water({ box, river, k, setK, sunk, busy, over, help, lang, onRight, onWrong, onBusy, onTry }) {
  const { man, put, go } = useWalk()
  const [splash, setSplash] = useState(null)
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 620, wide: 640 })
    const bank = upright ? 74 : 104
    // from bank to bank: left to right, or upwards on a phone
    const along = (i) => (upright ? H - bank - ((i + 0.5) * (H - 2 * bank - 146)) / 6 : bank + ((i + 0.5) * (W - 2 * bank)) / 6)
    const across = (j) => (upright ? W * [0.2, 0.5, 0.8][j] : 150 + (H - 150) * [0.3, 0.57, 0.84][j])
    const at = (i, j) => (upright ? [across(j), along(i)] : [along(i), across(j)])
    const rx = upright ? 74 : Math.min(78, (W - 2 * bank) / 6 / 2 - 12)
    return { W, H, upright, bank, at, rx, ry: Math.min(rx * 0.58, upright ? 38 : 48), from: upright ? [W / 2 - 150, H - 26] : [bank * 0.42, across(1)], S: upright ? 0.42 : 0.52, stand: upright ? 0.12 : 0.3, side: upright ? -rx * 0.8 : 0, to: upright ? [W / 2, 190] : [W - bank * 0.4, across(1)] }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const place = (i) => (i < GIVEN ? 1 : river.rows[i - GIVEN].indexOf(river.list[i])) // the row a right stone is in
  const stand = (i) => { const [x, y] = i < 0 ? g.from : i > 5 ? g.to : g.at(i, place(i)); return [x + (i < 0 || i > 5 ? 0 : g.side), y - g.ry * g.stand] }
  const here = stand(over ? 6 : k - 1)
  // the first three stones by himself, then he waits; a new window size puts him where he was
  useEffect(() => {
    if (k > 0) { const [x, y] = here; put({ x, y, deep: 0 }); return undefined }
    const [x, y] = stand(-1)
    put({ x, y, deep: 0 })
    const timers = [0, 1, 2].map((i) => setTimeout(() => go([[stand(i), 560, 74]], () => setK(i + 1)), 700 + i * 950))
    return () => timers.forEach(clearTimeout)
  }, [g]) // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (v, j) => {
    if (busy || over || k < GIVEN || sunk.includes(v)) return
    onBusy(true); onTry()
    const [x, y] = g.at(k, j)
    const there = [x + g.side, y - g.ry * g.stand]
    if (v === river.list[k]) {
      go(k < 5 ? [[there, 560, 74]] : [[there, 560, 74], [there, 260, 0], [g.to, 620, 80]], () => { onBusy(false); onRight() })
      return
    }
    const down = [there[0], there[1] + 142 * g.S]
    setTimeout(() => setSplash({ x, y, n: v }), 640)
    setTimeout(() => onWrong(v), 700)
    go([[there, 560, 74, 0, 'sad'], [down, 420, 0, 150 * g.S, 'sad'], [down, 380, 0, 150 * g.S, 'sad'], [here, 640, 96, 0]], () => { onBusy(false); setSplash(null) })
  }
  const num = (w) => Math.min(g.rx * 0.62, (g.rx * 1.6) / (String(w).length * 0.58))
  const stone = (i, j, v) => {
    const [x, y] = g.at(i, j)
    const given = i < GIVEN
    const right = !given && k > i && v === river.list[i]
    const gone = sunk.includes(v) && i === k
    const live = !given && i === k && k >= GIVEN && !over
    if (!given && k > i && !right) return null // the others of a row he has passed
    const top = right ? '#4f8f2b' : given ? '#c9cfd4' : live ? '#e9edf0' : '#9fb0ba'
    const side = right ? '#2c5a13' : given ? '#8b959d' : live ? '#a3adb5' : '#7b8d98'
    return (
      <g key={`${i}-${v}`} transform={`translate(${x} ${y})`}>
        <g data-stone={live ? v : undefined} role={live && !gone ? 'button' : undefined} tabIndex={live && !gone ? 0 : undefined} aria-label={live ? String(v) : undefined}
          onClick={() => live && tap(v, j)} onKeyDown={(e) => { if (live && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(v, j) } }}
          className={live && !gone ? 'cursor-pointer outline-none' : ''} style={{ transition: 'transform .5s, opacity .5s', transform: gone ? `translateY(${g.ry}px)` : 'none', opacity: gone ? 0.16 : !given && i > k ? 0.42 : 1 }}>
          <ellipse cy={g.ry * 0.34} rx={g.rx * 1.12} ry={g.ry * 1.02} fill="#ffffff" opacity="0.32" />
          <path d={`M${-g.rx} 0V${g.ry * 0.36}A${g.rx} ${g.ry} 0 0 0 ${g.rx} ${g.ry * 0.36}V0Z`} fill={side} />
          <ellipse rx={g.rx} ry={g.ry} fill={top} stroke={live && !gone ? '#ffffff' : side} strokeWidth={live && !gone ? 5 : 2.5} />
          <text y={g.ry * 0.62} fontFamily={FONT} fontSize={num(v)} fontWeight="900" fill={right ? '#ffffff' : '#17212b'} opacity={!given && i > k ? 0 : 1} textAnchor="middle">{v}</text>
        </g>
      </g>
    )
  }
  const banks = g.upright
    ? [`M0 ${g.H}V${g.H - g.bank}Q${g.W * 0.25} ${g.H - g.bank - 26} ${g.W * 0.5} ${g.H - g.bank}T${g.W} ${g.H - g.bank - 6}V${g.H}Z`, `M0 0V${g.bank + 134}Q${g.W * 0.3} ${g.bank + 158} ${g.W * 0.55} ${g.bank + 132}T${g.W} ${g.bank + 140}V0Z`]
    : [`M0 0H${g.bank - 18}Q${g.bank + 22} ${g.H * 0.3} ${g.bank - 14} ${g.H * 0.55}T${g.bank - 6} ${g.H}H0Z`, `M${g.W} 0H${g.W - g.bank + 14}Q${g.W - g.bank - 24} ${g.H * 0.34} ${g.W - g.bank + 12} ${g.H * 0.6}T${g.W - g.bank + 4} ${g.H}H${g.W}Z`]
  const paths = over || help ? Array.from({ length: over ? 5 : GIVEN - 1 }, (_, i) => [g.at(i, place(i)), g.at(i + 1, place(i + 1))]) : []
  const hue = over ? GREEN : BLUE // the answer, or a question
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} className="absolute inset-0 h-full w-full" role="group" aria-label={t(lang, 'A river with numbered stones', 'Une rivière avec des pierres numérotées', 'נהר עם אבנים ממוספרות')}>
      <style>{'@keyframes u091-flow { from { transform: translateX(0) } to { transform: translateX(-160px) } } @keyframes u091-drop { 0% { opacity: 1; transform: scale(.35) } 100% { opacity: 0; transform: scale(1.5) } }'}</style>
      <defs><linearGradient id="u091-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c6f94" /><stop offset="1" stopColor="#3aa3c4" /></linearGradient></defs>
      <rect width={g.W} height={g.H} fill="url(#u091-water)" />
      <g style={{ animation: 'u091-flow 5s linear infinite' }} fill="none" stroke="#bfe8f5" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: Math.ceil(g.H / 62) }, (_, a) => <path key={a} d={Array.from({ length: Math.ceil(g.W / 160) + 2 }, (_, b) => `M${b * 160 + (a % 3) * 52} ${a * 62 + 34}q18 -11 36 0t36 0`).join('')} />)}
      </g>
      {banks.map((d, i) => <path key={i} d={d} fill="#7fae5a" stroke="#d8c48f" strokeWidth="14" strokeLinejoin="round" />)}
      {[0, 1, 2].map((i) => stone(i, 1, river.list[i]))}
      {river.rows.map((row, a) => row.map((v, j) => stone(a + GIVEN, j, v)))}
      {paths.map(([[ax, ay], [bx, by]], i) => {
        // over the stones across a wide river; from stone to stone, with the rule beside, on a phone
        const d = g.upright ? `M${ax} ${ay - g.ry * 1.05}L${bx} ${by + g.ry * 1.42}` : `M${ax + 16} ${ay - g.ry * 0.62}Q${(ax + bx) / 2} ${Math.min(ay, by) - 98} ${bx - 16} ${by - g.ry * 0.66}`
        const [x, y] = g.upright ? [(ax + bx) / 2 + (ax === bx ? 66 : 0), (ay + by) / 2 + g.ry * 0.2] : [(ax + bx) / 2, (ay + by) / 2 - 74 - Math.abs(ay - by) * 0.24]
        return (
          <g key={`${i}${over}`} className="pointer-events-none animate-in fade-in duration-500">
            <path d={d} fill="none" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" /><path d={d} fill="none" stroke={hue} strokeWidth="7" strokeLinecap="round" />
            <g transform={`translate(${x} ${y})`}><rect x="-40" y="-23" width="80" height="46" rx="13" fill={hue} stroke="#fff" strokeWidth="3.5" /><text y="11" fontFamily={FONT} fontSize="31" fontWeight="900" fill="#fff" textAnchor="middle">{over ? sign(river.ops[0]) : '?'}</text></g>
          </g>
        )
      })}
      {splash && <g transform={`translate(${splash.x} ${splash.y})`}>{[-1, -0.45, 0.1, 0.55, 1].map((d) => <path key={d} d={`M${d * 34} 0Q${d * 62} ${-66 + Math.abs(d) * 26} ${d * 88} ${-20 + Math.abs(d) * 16}`} fill="none" stroke="#e7f8ff" strokeWidth="11" strokeLinecap="round" style={{ animation: 'u091-drop .8s ease-out forwards' }} />)}</g>}
      {man && (
        <g className="pointer-events-none">
          <clipPath id="u091-wet"><rect x={man.x - 90} y={man.y - 190} width="180" height={190 + 8 - man.deep} /></clipPath>
          <g clipPath={man.deep > 1 ? 'url(#u091-wet)' : undefined} dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: man.x, y: man.y - 268 * g.S, scale: g.S, mood: man.mood || 'happy', handLeft: man.air ? [-66, 52] : undefined, handRight: man.air ? [66, 52] : undefined }) }} />
        </g>
      )}
    </svg>
  )
}
