// SCREEN 10. A towel and a coin: away from the screen, with their own hands. Nothing is marked, every
// answer is good, and a plain button does it with the drawing for a student with no towel.
import { useState } from 'react'
import { Check } from 'lucide-react'
import { ease, useRun } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'

const line = (l) => l.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
/** The towel from the side of the table, pushed a share p of the way; `coin` where it ends. */
function Cloth({ p, coin = 'up', hands = true, label }) {
  const half = 300 - 110 * p, up = (x) => 74 * p ** 0.8 * Math.exp(-((x / (half * 0.62)) ** 2)) * (0.5 + 0.5 * Math.cos((x / half) * Math.PI * 3))
  const xs = Array.from({ length: 81 }, (_, i) => -half + (i / 80) * 2 * half)
  const top = xs.map((x) => [400 + x, 212 - up(x)]), back = xs.map((x) => [400 + x + 74, 138 - up(x) * 0.92])
  const hand = (x, d) => <g transform={`translate(${x} 190) scale(${d} 1)`}><path d="M-104 -30 L-40 -34 Q0 -38 20 -24 Q42 -20 44 -8 Q46 4 28 6 L-10 14 Q-34 24 -104 20Z" fill="#f2c9a5" stroke="#1f2937" strokeWidth="5" strokeLinejoin="round" /><path d="M20 -24 L-6 -18 M34 -16 L4 -8 M38 -4 L8 2" stroke="#b9805c" strokeWidth="4" strokeLinecap="round" /></g>
  const cx = coin === 'off' ? 400 + half * 0.42 * ease(p, 0.5, 1) + 30 : 432, cy = coin === 'off' ? 186 - up(cx - 432) + 6 * p : coin === 'stay' ? 180 : 178 - up(0)
  return (
    <svg viewBox="0 0 800 340" className="h-full w-full" role="img" aria-label={label}>
      <path d="M0 250 L120 104 H740 L800 250 V340 H0Z" fill="#d9b384" /><path d="M0 250 H800 V340 H0Z" fill="#b98a5a" /><path d="M0 250H800" stroke="#1f2937" strokeWidth="4" />
      <path d={`${line(top)}${line([...back].reverse()).replace('M', 'L')}Z`} fill="#3f9bd0" stroke="#1f2937" strokeWidth="5" strokeLinejoin="round" />
      {[0.18, 0.5, 0.82].map((q) => <path key={q} d={line(top.map(([x, y], i) => [x + (back[i][0] - x) * q, y + (back[i][1] - y) * q]))} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth={q === 0.5 ? 12 : 6} />)}
      <path d={line(top)} fill="none" stroke="#1f2937" strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx={cx} cy={cy} rx="25" ry="11" fill="#8a6414" /><ellipse cx={cx} cy={cy - 6} rx="25" ry="11" fill="#ffd34d" stroke="#1f2937" strokeWidth="4" />
      {hands && <>{hand(400 - half + 24, 1)}{hand(400 + half + 28, -1)}</>}
    </svg>
  )
}
const WHAT = [
  { id: 'up', coin: 'up', p: 1, words: ['It went up on a fold.', 'Elle est montée sur un pli.', 'הוא עלה על קמט.'], say: ['The towel had less room, so it folded.', 'La serviette avait moins de place, alors elle s’est pliée.', 'למגבת היה פחות מקום, אז היא התקפלה.'] },
  { id: 'off', coin: 'off', p: 1, words: ['It fell off.', 'Elle est tombée.', 'הוא נפל.'], say: ['It was on top first! Try again, more slowly.', 'Elle était d’abord en haut ! Réessaie, plus lentement.', 'קודם הוא היה למעלה! נסו שוב, לאט יותר.'] },
  { id: 'stay', coin: 'stay', p: 0.08, words: ['It did not move.', 'Elle n’a pas bougé.', 'הוא לא זז.'], say: ['Hold the ends down, and push again.', 'Tiens bien les bouts, et pousse encore.', 'החזיקו את הקצוות למטה, ודחפו שוב.'] },
]
export function Towel({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'lay') // lay → push → what → told; or show (no towel)
  const [pick, setPick] = useState(done ? 'up' : null)
  const [s, run] = useRun()
  const { later } = useLater()
  const show = () => { setPhase('show'); run(3.4); later(3500, () => { setPick('up'); setPhase('told'); if (!done) onDone(0) }) }
  const say = (id) => { setPick(id); setPhase('told'); if (!done) onDone(0) }
  const words = phase === 'lay' ? t(lang, 'Put the towel flat on a table. Put the coin in the middle.', 'Pose la serviette à plat sur une table. Mets la pièce au milieu.', 'שימו את המגבת שטוחה על שולחן. שימו את המטבע באמצע.') : t(lang, 'Put a hand on each end. Push them together slowly.', 'Mets une main à chaque bout. Pousse‑les lentement l’une vers l’autre.', 'שימו יד על כל קצה. דחפו אותן לאט זו אל זו.')
  const w = WHAT.find((x) => x.id === pick)
  return (
    <Frame lang={lang} done={done || phase === 'told'} ask={phase === 'what' ? t(lang, 'What did the coin do? Tap the picture.', 'Qu’a fait la pièce ? Touche l’image.', 'מה עשה המטבע? לחצו על התמונה.') : phase === 'told' ? t(lang, 'The towel is like rock between two plates.', 'La serviette est comme la roche entre deux plaques.', 'המגבת היא כמו סלע בין שני לוחות.') : t(lang, 'Take a towel and a coin.', 'Prends une serviette et une pièce.', 'קחו מגבת ומטבע.')}
      say={phase === 'told' ? { kind: 'good', text: t(lang, ...w.say) } : { kind: 'hint', text: phase === 'lay' ? t(lang, 'Then press Ready.', 'Puis appuie sur Prêt.', 'אחר כך לחצו על מוכן.') : phase === 'push' ? t(lang, 'Then press Done.', 'Puis appuie sur Fait.', 'אחר כך לחצו על עשיתי.') : phase === 'show' ? t(lang, 'Watch the coin…', 'Regarde la pièce…', 'הסתכלו על המטבע…') : t(lang, 'Every answer is good.', 'Toutes les réponses sont bonnes.', 'כל תשובה טובה.') }}
      actions={phase === 'lay' || phase === 'push' ? <><Go tone="plain" onClick={show}>{t(lang, 'No towel here', 'Pas de serviette', 'אין לי מגבת')}</Go>
        <Go icon={Check} onClick={() => setPhase(phase === 'lay' ? 'push' : 'what')}>{phase === 'lay' ? t(lang, 'Ready', 'Prêt', 'מוכן') : t(lang, 'Done', 'Fait', 'עשיתי')}</Go></> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        if (phase === 'what') return (
          <div className={`absolute inset-0 grid place-content-center gap-3 p-3 sm:gap-5 ${upright ? '' : 'grid-cols-3'}`}>
            {WHAT.map((x) => { const w2 = upright ? Math.min(box.w - 24, ((box.h - 60) / 3 - 44) * 2.35) : (box.w - 80) / 3; return <button key={x.id} type="button" data-coin={x.id} onClick={() => say(x.id)} className="overflow-hidden rounded-2xl border-[4px] border-b-[8px] border-slate-300 bg-white text-slate-900 shadow-lg hover:border-[#1cb0f6]" style={{ width: w2 }}><span className="block" style={{ height: w2 / 2.35 }}><Cloth p={x.p} coin={x.coin} hands={false} label="" /></span><span dir={lang === 'he' ? 'rtl' : undefined} className="block py-1.5 text-lg font-black leading-tight sm:text-xl">{t(lang, ...x.words)}</span></button> })}
          </div>
        )
        const p = phase === 'show' ? ease(s, 0.3, 3) : phase === 'told' ? w.p : phase === 'push' ? 0.35 : 0
        const h = Math.min(box.h - (phase === 'told' || phase === 'show' ? 20 : upright ? 110 : 84), (box.w - 24) / 2.35)
        return (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-3">
            <div className="shrink-0 overflow-hidden rounded-2xl shadow-lg" style={{ height: h, width: h * 2.35 }}><Cloth p={p} coin={phase === 'told' ? w.coin : 'up'} hands={phase !== 'lay'} label={t(lang, 'A blue towel on a table with a coin on it', 'Une serviette bleue sur une table avec une pièce dessus', 'מגבת כחולה על שולחן ועליה מטבע')} /></div>
            {(phase === 'lay' || phase === 'push') && <p dir={lang === 'he' ? 'rtl' : undefined} className="text-balance text-center text-xl font-black leading-tight text-slate-800 dark:text-slate-100 sm:text-3xl short:!text-base">{words}</p>}
          </div>
        )
      }}
    </Frame>
  )
}
