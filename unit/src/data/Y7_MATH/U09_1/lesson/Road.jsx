// SCREEN 6. The road to Huế: a stone every 9 km says how far it still is, and three are under mud.
// First the student taps two clean stones that are next to each other: they show the rule. Then they
// write the numbers under the mud, on from 60 and back from 69: going back, an arrow with a
// question mark points at the stone, and it says + 9 when the number is right.
import { useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { BLUE, FONT, GREEN, INK, ORANGE, pick3, t, unitsFor } from '../../../../components/scenes/kit.js'
import { Slot } from '../../../../components/scenes/NumberRow.jsx'
import { useTyped } from '../../../../components/scenes/typed.js'
import { ROAD, muddyMiss, pairMark, worth } from '../../../../utils/sequenceMarks.js'
import { PRESS_CHECK } from '../words.js'

const LIST = ROAD.list
const MUD = 'M-44 -30Q-58 -52 -30 -50Q-14 -66 6 -52Q34 -62 40 -40Q62 -30 48 -8Q60 14 34 20Q24 38 2 28Q-20 40 -34 22Q-60 18 -48 -6Q-60 -18 -44 -30Z'

export function Road({ lang, done, onDone }) {
  const [pair, setPair] = useState(done ? [3, 4] : [])
  const [clean, setClean] = useState(done ? 3 : 0) // muddy stones done, in ROAD.order
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const shown = pair.length === 2
  const now = shown && clean < 3 ? ROAD.order[clean] : null
  const told = clean === 3
  const slot = useTyped({
    want: now == null ? null : LIST[now],
    onRight: () => {
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setClean(clean + 1)
      if (clean === 2) onDone(got.current)
    },
    onMiss: (v) => { misses.current += 1; setMiss({ kind: muddyMiss(now, v), v, n: misses.current }) },
  })
  const tap = (i) => {
    if (shown) return
    if (ROAD.mud.includes(i)) { misses.current += 1; setPair([]); setMiss({ kind: 'mud' }); return }
    if (pair.includes(i)) { setPair([]); return }
    if (!pair.length) { setPair([i]); setMiss(null); return }
    if (pairMark(pair[0], i) !== 'right') { misses.current += 1; setPair([]); setMiss({ kind: 'far' }); return }
    got.current += worth(misses.current); misses.current = 0; setMiss(null); setPair([Math.min(pair[0], i), Math.max(pair[0], i)])
  }
  const back = now === 1 || now === 2
  const near = now == null ? null : LIST[back ? now + 1 : now - 1]
  const WHY = {
    mud: t(lang, 'There is mud on that stone: you cannot read it.', 'Il y a de la boue sur cette pierre : on ne peut pas la lire.', 'יש בוץ על האבן הזאת: אי אפשר לקרוא אותה.'),
    far: t(lang, 'There are other stones between those two. Find two that are next to each other.', 'Il y a d’autres pierres entre ces deux-là. Trouves-en deux côte à côte.', 'יש אבנים אחרות בין שתי אלה. מצאו שתיים שעומדות זו ליד זו.'),
    way: back ? t(lang, 'This stone is further from Huế: its number is bigger.', 'Cette pierre est plus loin de Huế : son nombre est plus grand.', 'האבן הזאת רחוקה יותר מהואה: המספר שלה גדול יותר.') : t(lang, 'The numbers get smaller on the way to Huế.', 'Les nombres diminuent en allant vers Huế.', 'המספרים קטנים בדרך להואה.'),
    sum: back ? t(lang, `Not ${miss?.v}. Going back, do the opposite: add 9.`, `Pas ${miss?.v}. En arrière, fais le contraire : ajoute 9.`, `לא ${miss?.v}. אחורה עושים את ההפך: הוסיפו 9.`) : t(lang, `Not ${miss?.v}. From 69 to 60 it is 9 less. Do the same from 60.`, `Pas ${miss?.v}. De 69 à 60, c’est 9 de moins. Fais pareil à partir de 60.`, `לא ${miss?.v}. מ-69 ל-60 יורדים 9. עשו אותו דבר מ-60.`),
    from: t(lang, `Not ${miss?.v}. Start at ${near} and add 9.`, `Pas ${miss?.v}. Pars de ${near} et ajoute 9.`, `לא ${miss?.v}. התחילו מ-${near} והוסיפו 9.`),
  }
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'One arrow shows the rule. Then you know every stone.', 'Une flèche montre la règle. Alors tu connais toutes les pierres.', 'חץ אחד מראה את הכלל. ואז יודעים את כל האבנים.')
        : !shown ? t(lang, 'Which two clean stones are next to each other? Tap them.', 'Quelles sont les deux pierres propres côte à côte ? Touche-les.', 'אילו שתי אבנים נקיות עומדות זו ליד זו? לחצו עליהן.')
          : back ? t(lang, 'Now go back. What number is under this mud?', 'Maintenant, en arrière. Quel nombre est sous cette boue ?', 'עכשיו אחורה. איזה מספר מתחת לבוץ הזה?') : t(lang, 'What number is on the last stone?', 'Quel nombre est sur la dernière pierre ?', 'איזה מספר כתוב על האבן האחרונה?')}
      sub={shown ? null : t(lang, 'The stones are all the same distance apart. Three have mud on them.', 'La distance entre les pierres est toujours la même. Trois ont de la boue.', 'המרחק בין האבנים תמיד שווה. על שלוש מהן יש בוץ.')}
      say={told ? { kind: 'good', text: t(lang, 'To Huế: subtract 9. Back from Huế: add 9.', 'Vers Huế : soustrais 9. En arrière : ajoute 9.', 'לכיוון הואה: החסירו 9. בחזרה: הוסיפו 9.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
        : miss ? { kind: 'miss', text: back && miss.n > 1 ? WHY.from : WHY[miss.kind] }
          : { kind: 'hint', text: shown ? t(lang, 'Write the number on the stone.', 'Écris le nombre sur la pierre.', 'כתבו את המספר על האבן.') : pair.length ? t(lang, 'Now the second stone.', 'Maintenant, la deuxième pierre.', 'עכשיו האבן השנייה.') : t(lang, 'Those two stones show the rule.', 'Ces deux pierres montrent la règle.', 'שתי האבנים האלה מראות את הכלל.') }}
      actions={shown && !told ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go> : null}
      under={(box) => <View box={box} pair={pair} clean={clean} now={now} slot={slot} told={told} lang={lang} onTap={shown ? null : tap} />} />
  )
}

function View({ box, pair, clean, now, slot, told, lang, onTap }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 620, wide: 560 })
    // one row of six stones, or two of three on a phone: the road comes back round
    const cols = upright ? 3 : 6
    const s = upright ? Math.min(1.15, (W / 3) / 150, (H * 0.27) / 190) : Math.min(1.5, (W - 60) / 6 / 142)
    const foot = (i) => (upright ? H * [0.55, 0.875][Math.floor(i / 3)] : H * 0.8)
    const x = (i) => ((i % cols) + 0.5) * (W / cols)
    return { W, H, upright, s, foot, x, k: box.h / H, sky: upright ? H * 0.27 : H * 0.46 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { W, H, s, sky } = g
  const got = ROAD.order.slice(0, clean)
  const shown = pair.length === 2
  // which arrows are written: the pair's, then each one the student has used. From 69 they run back
  const used = shown ? [3, ...(clean > 0 ? [4, 2] : []), ...(clean > 1 ? [1] : []), ...(clean > 2 ? [0] : [])] : []
  const open = now === 1 || now === 2 ? now : -1 // the jump back that is asked for now
  const top = 176 * s
  const band = (y) => (
    <g key={y}>
      <rect y={y - 8} width={W} height={56 * Math.min(1, s)} fill="#4b5563" /><path d={`M0 ${y - 8}H${W}`} stroke="#e8dcc0" strokeWidth="7" />
      <path d={`M14 ${y + 22 * Math.min(1, s)}H${W}`} stroke="#f5f5f4" strokeWidth="6" strokeDasharray="44 34" />
    </g>
  )
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="group" aria-label={t(lang, 'Six kilometre stones beside a road', 'Six bornes kilométriques au bord d’une route', 'שש אבני קילומטר לצד הכביש')}>
        <defs><linearGradient id="u091-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6f9f" /><stop offset="1" stopColor="#bfe0ee" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#u091-sky)" />
        <path d={`M0 ${sky}L${W * 0.1} ${sky - 80}L${W * 0.2} ${sky - 46}L${W * 0.34} ${sky - 138}L${W * 0.46} ${sky - 60}L${W * 0.6} ${sky - 112}L${W * 0.74} ${sky - 38}L${W * 0.88} ${sky - 92}L${W} ${sky - 30}V${H}H0Z`} fill="#5c8f86" />
        <path d={`M0 ${sky + 8}Q${W * 0.2} ${sky - 34} ${W * 0.42} ${sky + 2}T${W * 0.78} ${sky - 8}T${W} ${sky}V${H}H0Z`} fill="#6fa35a" />
        <path d={`M0 ${sky + 40}H${W}V${H}H0Z`} fill="#8dbb63" />
        {(g.upright ? [g.foot(0), g.foot(3)] : [g.foot(0)]).map((y) => band(y + 26 * Math.min(1, s)))}
        {LIST.map((v, i) => {
          const muddy = ROAD.mud.includes(i) && !got.includes(i)
          const picked = pair.includes(i)
          const right = got.includes(i)
          const live = !!onTap
          return (
            <g key={v} transform={`translate(${g.x(i)} ${g.foot(i)}) scale(${s})`}>
              <g data-km={i} role={live ? 'button' : undefined} tabIndex={live ? 0 : undefined} aria-label={live ? (muddy ? t(lang, 'A muddy stone', 'Une pierre pleine de boue', 'אבן עם בוץ') : `Huế ${v} km`) : undefined} aria-pressed={live ? picked : undefined}
                onClick={live ? () => onTap(i) : undefined} onKeyDown={live ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i) } } : undefined}
                className={live ? 'cursor-pointer outline-none' : ''} style={{ transition: 'transform .25s', transform: picked && !told ? 'translateY(-9px)' : 'none' }}>
                <ellipse cy="4" rx="66" ry="11" fill="#1f2937" opacity="0.24" />
                <path d="M-54 4V-112A54 54 0 0 1 54 -112V4Z" fill="#f6f4ee" stroke={picked ? (shown ? GREEN : '#099adf') : now === i ? ORANGE : INK} strokeWidth={picked || now === i ? 8 : 4} strokeLinejoin="round" />
                <path d="M-54 -112A54 54 0 0 1 54 -112Z" fill="#c8372d" stroke={INK} strokeWidth="3" />
                <text y="-126" fontFamily={FONT} fontSize="27" fontWeight="900" fill="#fff" textAnchor="middle">HUẾ</text>
                {(!muddy) && <text y="-46" fontFamily={FONT} fontSize="54" fontWeight="900" fill={right ? GREEN : INK} textAnchor="middle" className={right ? 'animate-in fade-in duration-500' : ''}>{v}</text>}
                <text y="-9" fontFamily={FONT} fontSize="24" fontWeight="800" fill={INK} textAnchor="middle">km</text>
                {muddy && now !== i && <g transform="translate(0 -59) scale(0.9)"><path d={MUD} fill="#6b4a2b" stroke="#4d3219" strokeWidth="4" /><circle cx="-34" cy="42" r="6" fill="#6b4a2b" /><circle cx="40" cy="36" r="8" fill="#6b4a2b" /><path d="M-22 -30q10 -8 24 -4M12 6q10 6 20 -2" stroke="#8a6540" strokeWidth="5" fill="none" strokeLinecap="round" /></g>}
              </g>
            </g>
          )
        })}
        {/* which way the road goes: six stones in two rows, on a phone, still run to Huế */}
        <g fontFamily={FONT} fontSize="25" fontWeight="900" fill="#1f3a14">
          <text x={W - 20} y={H - 14} textAnchor="end">{'Huế →'}</text>{!g.upright && <text x="20" y={H - 14}>{'← Hội An'}</text>}
        </g>
        {used.map((i) => {
          const wrap = g.upright && i === 2
          const [x0, x1] = [g.x(i), g.x(i + 1)]
          const y = g.foot(i) - top
          const back = i < 3
          const hue = i === open ? BLUE : GREEN
          const text = i === open ? '?' : back ? '+ 9' : '− 9'
          // on a phone the way back from 69 leaves on the left and comes in on the right, a row higher
          const low = g.foot(3) - top
          const [line, head, flag] = wrap
            ? [`M${x1 - 12} ${low - 4}Q${x1 - 50} ${low - 48} -20 ${low - 44}M${W + 20} ${y - 44}Q${x0 + 50} ${y - 48} ${x0 + 12} ${y - 6}`, `M${x0 + 34} ${y - 12}L${x0 + 12} ${y - 6}L${x0 + 14} ${y - 30}`, [W - 44, y - 42]]
            : back
              ? [`M${x1 - 12} ${y - 4}Q${(x0 + x1) / 2} ${y - 60 * s} ${x0 + 12} ${y - 6}`, `M${x0 + 34} ${y - 12}L${x0 + 12} ${y - 6}L${x0 + 14} ${y - 30}`, [(x0 + x1) / 2, y - 40 * s]]
              : [`M${x0 + 12} ${y - 4}Q${(x0 + x1) / 2} ${y - 60 * s} ${x1 - 12} ${y - 6}`, `M${x1 - 34} ${y - 12}L${x1 - 12} ${y - 6}L${x1 - 14} ${y - 30}`, [(x0 + x1) / 2, y - 40 * s]]
          return (
            <g key={`${i}${text}`} className="animate-in fade-in duration-500">
              <path d={line} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
              <path d={`${line}${head}`} fill="none" stroke={hue} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <Flag x={flag[0]} y={flag[1]} text={text} hue={hue} />
            </g>
          )
        })}
      </svg>
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent short:!h-16" />
      {now != null && (
        <Slot key={now} typing={slot} lang={lang} size={42 * s * g.k} className="scene-ready absolute rounded-xl border-[#c25e12] bg-[#fdf1e3] text-slate-900"
          style={{ left: (g.x(now) - 48 * s) * g.k, top: (g.foot(now) - 96 * s) * g.k, width: 96 * s * g.k, height: 62 * s * g.k, borderWidth: 3 }} />
      )}
    </>
  )
}

const Flag = ({ x, y, text, hue = GREEN }) => <g transform={`translate(${x} ${y})`}><rect x="-38" y="-22" width="76" height="44" rx="13" fill={hue} stroke="#fff" strokeWidth="3.5" /><text y="11" fontFamily={FONT} fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle">{text}</text></g>
