// SCREEN 6. The road to Huế: a stone every 9 km says how far it still is, and three are under mud.
// First the student taps two stones that show the rule (they must be next to each other, and
// clean); then writes the numbers under the mud, on from 60 and back from 69.
import { useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, INK, ORANGE, t, unitsFor } from '../../../../components/scenes/kit.js'
import { Slot } from '../../../../components/scenes/NumberRow.jsx'
import { useTyped } from '../../../../components/scenes/typed.js'
import { ROAD, muddyMiss, pairMark, worth } from '../../../../utils/sequenceMarks.js'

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
    onMiss: (v) => { misses.current += 1; setMiss({ kind: muddyMiss(now, v), v }) },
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
    far: t(lang, 'There are other stones between those two. Find two that stand next to each other.', 'Il y a d’autres pierres entre ces deux-là. Trouves-en deux côte à côte.', 'יש אבנים אחרות בין שתי אלה. מצאו שתיים שעומדות זו ליד זו.'),
    way: back ? t(lang, 'This stone is further from Huế. Go back: do the opposite.', 'Cette pierre est plus loin de Huế. Reviens en arrière : fais le contraire.', 'האבן הזאת רחוקה יותר מהואה. חזרו אחורה: עשו את ההפך.') : t(lang, 'The numbers get smaller on the way to Huế.', 'Les nombres diminuent en allant vers Huế.', 'המספרים קטנים בדרך להואה.'),
    sum: back ? t(lang, `Not ${miss?.v}. Going back, the rule turns round: ${near} and 9 more.`, `Pas ${miss?.v}. En arrière, la règle s’inverse : ${near} et encore 9.`, `לא ${miss?.v}. כשחוזרים, הכלל מתהפך: ${near} ועוד 9.`) : t(lang, `Not ${miss?.v}. From 69 to 60 it is 9 less. Do the same from 60.`, `Pas ${miss?.v}. De 69 à 60, c’est 9 de moins. Fais pareil à partir de 60.`, `לא ${miss?.v}. מ-69 ל-60 יורדים 9. עשו אותו דבר מ-60.`),
  }
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'One arrow shows the rule. Then you know every stone.', 'Une flèche montre la règle. Alors tu connais toutes les pierres.', 'חץ אחד מראה את הכלל. ואז יודעים את כל האבנים.')
        : !shown ? t(lang, 'Which two stones show the rule? Tap them.', 'Quelles sont les deux pierres qui montrent la règle ? Touche-les.', 'אילו שתי אבנים מראות את הכלל? לחצו עליהן.')
          : back ? t(lang, 'Now go back. What is under this mud?', 'Maintenant, en arrière. Qu’y a-t-il sous cette boue ?', 'עכשיו אחורה. מה מתחת לבוץ הזה?') : t(lang, 'What is on the last stone?', 'Qu’y a-t-il sur la dernière pierre ?', 'מה כתוב על האבן האחרונה?')}
      sub={shown ? null : t(lang, 'The road to Huế has a stone every few kilometres. Three are muddy.', 'La route de Huế a une pierre tous les quelques kilomètres. Trois sont pleines de boue.', 'בדרך להואה יש אבן כל כמה קילומטרים. שלוש מלאות בוץ.')}
      say={told ? { kind: 'good', text: t(lang, 'On to Huế: subtract 9. Back again: add 9.', 'Vers Huế : soustrais 9. En arrière : ajoute 9.', 'לכיוון הואה: החסירו 9. חזרה: הוסיפו 9.') }
        : miss ? { kind: 'miss', text: WHY[miss.kind] }
          : { kind: 'hint', text: shown ? t(lang, 'Write the number on the stone.', 'Écris le nombre sur la pierre.', 'כתבו את המספר על האבן.') : pair.length ? t(lang, 'Now the second stone.', 'Maintenant, la deuxième pierre.', 'עכשיו האבן השנייה.') : t(lang, 'Tap two clean stones.', 'Touche deux pierres propres.', 'לחצו על שתי אבנים נקיות.') }}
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
  // which arrows are written: the pair's, then each one the student has used
  const used = shown ? [3, ...(clean > 0 ? [4] : []), ...(clean > 1 ? [2] : []), ...(clean > 2 ? [1, 0] : [])] : []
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
        {used.map((i) => {
          const wrap = g.upright && i === 2
          const [x0, x1] = [g.x(i), g.x(i + 1)]
          const y = g.foot(i) - top
          if (wrap) return <g key={i} className="animate-in fade-in duration-500"><Flag x={W - 62} y={g.foot(i) + 46} text="− 9" /></g>
          return (
            <g key={i} className="animate-in fade-in duration-500">
              <path d={`M${x0 + 12} ${y - 4}Q${(x0 + x1) / 2} ${y - 60 * s} ${x1 - 12} ${y - 6}`} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
              <path d={`M${x0 + 12} ${y - 4}Q${(x0 + x1) / 2} ${y - 60 * s} ${x1 - 12} ${y - 6}M${x1 - 34} ${y - 12}L${x1 - 12} ${y - 6}L${x1 - 14} ${y - 30}`} fill="none" stroke={GREEN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <Flag x={(x0 + x1) / 2} y={y - 40 * s} text="− 9" />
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

const Flag = ({ x, y, text }) => <g transform={`translate(${x} ${y})`}><rect x="-38" y="-22" width="76" height="44" rx="13" fill={GREEN} stroke="#fff" strokeWidth="3.5" /><text y="11" fontFamily={FONT} fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle">{text}</text></g>
