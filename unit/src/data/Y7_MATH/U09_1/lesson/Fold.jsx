// SCREEN 2. Two folds to watch, then the student says how many layers the next fold will make, in
// its place in the row, and the paper folds to show it: 1, 2, 4, 8, 16, 32. After a wrong number the
// last fold plays again: 2 layers go on top of 2.
import { useRef, useState } from 'react'
import { Check, Layers } from 'lucide-react'
import { INK, RULE } from '../../../../../../classroom/content/y7-math/U09_1/art.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, pick3, svgText, t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { useTyped } from '../../../../components/scenes/typed.js'
import { LAYERS, sign, worth } from '../../../../utils/sequenceMarks.js'
import { PRESS_CHECK } from '../words.js'
import { useFold } from './useFold.js'
import { Above, Side } from './paper.jsx'

const LAST = LAYERS.length - 1

export function Fold({ lang, done, onDone }) {
  const { n, p, fold, again } = useFold(done ? LAST : 0)
  const { later } = useLater()
  const [said, setSaid] = useState(done ? LAST : 0) // the terms in the row, from 0
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const [showing, setShowing] = useState(false) // the last fold is about to play again
  const told = n === LAST
  const asking = n >= 2 && !told && p == null && said === n && !showing
  const slot = useTyped({
    want: LAYERS[n + 1],
    onRight: () => {
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setSaid(n + 1)
      fold((now) => { if (now === LAST) onDone(got.current) })
    },
    onMiss: (v) => { misses.current += 1; setMiss({ v, n: misses.current }); if (misses.current === 1) { setShowing(true); later(500, () => { setShowing(false); again() }) } },
  })
  const press = () => { setSaid(n); fold((now) => setSaid(now)) }
  const k = LAYERS[said]
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Every fold doubles the number of layers.', 'Chaque pli double le nombre de couches.', 'כל קיפול מכפיל את מספר השכבות.')
        : said < 2 ? t(lang, 'Fold the paper and count the layers.', 'Plie la feuille et compte les couches.', 'קפלו את הדף וספרו את השכבות.')
          : t(lang, 'One more fold: how many layers will there be?', 'Encore un pli : combien de couches y aura-t-il ?', 'עוד קיפול אחד: כמה שכבות יהיו?')}
      say={told ? { kind: 'good', text: t(lang, 'The rule is “multiply by 2”. It works on every arrow.', 'La règle est « multiplie par 2 ». Elle marche sur chaque flèche.', 'הכלל הוא "כפלו ב-2". הוא מתאים לכל חץ.') }
        : slot.waiting ? { kind: 'hint', text: pick3(lang, PRESS_CHECK) }
        : miss != null ? { kind: 'miss', text: miss.n > 1 ? t(lang, `${k} layers go on top of ${k} layers.`, `${k} couches se posent sur ${k} couches.`, `${k} שכבות עולות על ${k} שכבות.`) : t(lang, `Not ${miss.v}. Watch the last fold again: ${k / 2} layers go on top of ${k / 2} layers.`, `Pas ${miss.v}. Regarde encore le dernier pli : ${k / 2} couches se posent sur ${k / 2} couches.`, `לא ${miss.v}. הסתכלו שוב על הקיפול האחרון: ${k / 2} שכבות עולות על ${k / 2} שכבות.`) }
          : { kind: 'hint', text: said < 2 ? t(lang, 'Press Fold it.', 'Appuie sur Plier.', 'לחצו על לקפל.') : asking ? t(lang, 'Write the number in the orange box.', 'Écris le nombre dans la case orange.', 'כתבו את המספר בתיבה הכתומה.') : t(lang, 'Watch the pile.', 'Regarde la pile.', 'הסתכלו על הערימה.') }}
      actions={told ? null : said < 2 ? <Go icon={Layers} disabled={p != null} onClick={press}>{t(lang, 'Fold it', 'Plier', 'לקפל')}</Go>
        : <Go icon={Check} disabled={!asking || !slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>}>
      {(box) => {
        const low = box.h < 260
        const rowW = Math.min(box.w - 24, 880)
        const most = low ? 58 : Math.min(112, box.h * 0.2)
        const items = LAYERS.map((v, i) => (i <= said ? { v, state: i > 2 ? 'right' : 'given' } : { v: '', state: asking && i === n + 1 ? 'ask' : 'wait' }))
        const row = <NumberRow lang={lang} width={low ? box.w * 0.5 : rowW} most={most} items={items} typing={slot} arrows={LAYERS.slice(1).map(() => ({ text: sign(['×', 2]), state: told ? 'right' : 'off' }))} />
        const pic = low ? { w: box.w * 0.44, h: box.h - 8 } : { w: box.w, h: box.h - Math.min(most, rowW / 7.2) * 1.52 - 34 }
        return (
          <div className={`flex h-full items-center ${low ? 'justify-between px-3' : 'flex-col justify-between pb-3 sm:pb-5'}`}>
            <Picture box={pic} n={n} p={p} lang={lang} />
            {row}
          </div>
        )
      }}
    </Frame>
  )
}

function Picture({ box, n, p, lang }) {
  const { W, H, upright } = unitsFor(box, { tall: 400, wide: 640 })
  const floor = H - 58
  const both = !upright && W > 700
  // the pile is as big as it can be once 32 layers must fit
  const half = both ? 190 : Math.min(200, W * 0.32)
  const th = Math.min(9.2, (floor - 26) / 34, (half * 1.45) / 32)
  const sx = both ? W * 0.71 : W / 2
  const top = both ? floor : H * 0.44
  const k = 2 ** n
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={box.w} height={box.h} role="img" aria-label={t(lang, `A sheet of paper after ${n} folds, from above and from the side`, `Une feuille après ${n} plis, vue de dessus et de côté`, `דף נייר אחרי ${n} קיפולים, מלמעלה ומהצד`)}>
      {both ? <Above cx={W * 0.27} cy={(floor + 14) / 2} w={Math.min(410, W * 0.4)} n={n} p={p} /> : <Above cx={W / 2} cy={top * 0.44} w={Math.min(W * 0.46, top * 1.1)} n={n} p={p} />}
      <path d={`M${sx - half * 1.7} ${floor + 2}H${sx + half * 1.7}`} stroke={RULE} strokeWidth="5" strokeLinecap="round" />
      <Side x={sx} y={floor} half={half} th={th} n={n} p={p} />
      {p == null && <text x={sx} y={floor - k * th - 13} fontFamily={FONT} fontSize="29" fontWeight="900" className="fill-slate-900 dark:fill-white" {...svgText(lang, 'middle')}>{k === 1 ? t(lang, '1 layer', '1 couche', 'שכבה אחת') : t(lang, `${k} layers`, `${k} couches`, `${k} שכבות`)}</text>}
      <g fontFamily={FONT} fontSize="25" fontWeight="800" className="fill-slate-600 dark:fill-slate-300" stroke="none" color={INK}>
        {both && <text x={W * 0.27} y={H - 18} {...svgText(lang, 'middle')}>{t(lang, 'from above', 'vue de dessus', 'מלמעלה')}</text>}
        <text x={sx} y={H - 18} {...svgText(lang, 'middle')}>{t(lang, 'from the side, much bigger', 'de côté, en très grand', 'מהצד, בהגדלה')}</text>
      </g>
    </svg>
  )
}
