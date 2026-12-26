// content/y7-math/U09_1/fold.jsx
// FOLD IT — the class folds a real sheet of paper and says the number of layers; the screen
// folds one too. One press, one fold. On the left the sheet from above: half of it turns over
// onto the other half. On the right the same fold from the side and much bigger, where the
// layers can be counted: 1, 2, 4, 8, 16, 32, each time as high again. A label on the bottom sheet
// shows what one layer is.
//
// The number stays a dashed slot until it is pressed, or until the next fold. After the fifth
// fold the question is what happens to the number each time; the answer lights × 2 on every arrow.
import { useEffect, useRef, useState } from 'react'
import { Layers } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { Stage, Terms } from './terms.jsx'
import { size, rowWidth } from './size.js'
import { t, say, svgText, english } from './words.js'
import { FONT, INK, PAPER, PAPER_BACK, PAPER_EDGE, RULE, ease } from './art.js'

const FOLDS = 5
const MS = 1150
const FULL = [430, 292] // the open sheet, from above
const sheet = (n) => [FULL[0] / 2 ** Math.ceil(n / 2), FULL[1] / 2 ** Math.floor(n / 2)]
const TH = 8.4 // one layer, from the side
const HALF = 184 // half the length of the pile, from the side
const FLOOR = 338
const SX = 1010

/** k layers of paper from x0 to x1 with their foot at y. */
const Pile = ({ x0, x1, y, k }) => (
  <g>
    {Array.from({ length: k }, (_, i) => (
      <rect key={i} x={x0} y={y - (i + 1) * TH} width={x1 - x0} height={TH} rx="2.5" fill={i % 2 ? PAPER_BACK : PAPER} stroke={PAPER_EDGE} strokeWidth="1.8" />
    ))}
  </g>
)

export function FoldIt({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0) // folds finished
  const [p, setP] = useState(null) // 0 to 1 during a fold
  const [told, setTold] = useState(0) // the last number shown
  const [open, setOpen] = useState(false)
  const raf = useRef(0)
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const fold = () => {
    if (p != null || n >= FOLDS) return
    setTold(n)
    let t0 = null
    const step = (now) => {
      t0 ??= now
      const q = Math.min(1, (now - t0) / MS)
      if (q < 1) { setP(q); raf.current = requestAnimationFrame(step) } else { setP(null); setN(n + 1) }
    }
    setP(0)
    raf.current = requestAnimationFrame(step)
  }
  const again = () => { cancelAnimationFrame(raf.current); setN(0); setP(null); setTold(0); setOpen(false) }

  const k = 2 ** n
  const moving = p != null
  const turn = moving ? ease(Math.min(1, p / 0.72)) : 0 // the half turning over
  const settle = moving ? ease(Math.max(0, (p - 0.72) / 0.28)) : 0 // then the pile comes back to the middle

  // from above: the right half turns onto the left one, then the bottom half onto the top one
  const [w, h] = sheet(n)
  const sideways = n % 2 === 0
  const cx = 320, cy = 176
  const c = Math.cos(Math.PI * turn)
  const shift = settle * (sideways ? w / 4 : h / 4)

  const items = Array.from({ length: FOLDS + 1 }, (_, i) => (i === 0
    ? { v: '1' }
    : i <= n
      ? { v: String(2 ** i), slot: true, open: told >= i || open, onToggle: () => setTold(told >= i ? i - 1 : i), phone: t(lang, `Fold ${i}`, `Pli ${i}`, `קיפול ${i}`) }
      : { v: '', slot: false }))

  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <Stage flex={1.55}>
        <svg viewBox="0 0 1400 388" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A sheet of paper, folded in half again and again, from above and from the side', 'Une feuille pliée en deux encore et encore, vue de dessus et de côté', 'דף נייר שמקפלים שוב ושוב, מלמעלה ומהצד')}>
          <g transform={sideways ? `translate(${shift} 0)` : `translate(0 ${shift})`}>
            {!moving && <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx="3" fill={PAPER} stroke={PAPER_EDGE} strokeWidth="3" />}
            {moving && sideways && (
              <>
                <rect x={cx - w / 2} y={cy - h / 2} width={w / 2} height={h} rx="3" fill={PAPER} stroke={PAPER_EDGE} strokeWidth="3" />
                <rect x={c >= 0 ? cx : cx + (w / 2) * c} y={cy - h / 2 - 14 * Math.sin(Math.PI * turn)} width={Math.max(1, (w / 2) * Math.abs(c))} height={h + 28 * Math.sin(Math.PI * turn)} rx="3" fill={c >= 0 ? PAPER : PAPER_BACK} stroke={PAPER_EDGE} strokeWidth="3" />
              </>
            )}
            {moving && !sideways && (
              <>
                <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h / 2} rx="3" fill={PAPER} stroke={PAPER_EDGE} strokeWidth="3" />
                <rect x={cx - w / 2 - 14 * Math.sin(Math.PI * turn)} y={c >= 0 ? cy : cy + (h / 2) * c} width={w + 28 * Math.sin(Math.PI * turn)} height={Math.max(1, (h / 2) * Math.abs(c))} rx="3" fill={c >= 0 ? PAPER : PAPER_BACK} stroke={PAPER_EDGE} strokeWidth="3" />
              </>
            )}
          </g>
          <text x={cx} y="376" fontFamily={FONT} fontSize="31" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'from above', 'vue de dessus', 'מלמעלה')}</text>

          <line x1="612" y1="16" x2="612" y2="370" stroke={RULE} strokeWidth="4" strokeDasharray="4 14" strokeLinecap="round" />

          <line x1="690" y1={FLOOR} x2="1330" y2={FLOOR} stroke={RULE} strokeWidth="5" strokeLinecap="round" />
          {!moving && <Pile x0={SX - HALF} x1={SX + HALF} y={FLOOR} k={k} />}
          {moving && settle === 0 && (
            <g>
              <Pile x0={SX - HALF} x1={SX} y={FLOOR} k={k} />
              <g transform={`rotate(${-180 * turn} ${SX} ${FLOOR - k * TH})`}><Pile x0={SX} x1={SX + HALF} y={FLOOR} k={k} /></g>
            </g>
          )}
          {moving && settle > 0 && <Pile x0={SX - HALF} x1={SX + HALF * settle} y={FLOOR} k={2 * k} />}
          <g className={`transition-opacity duration-200 ${moving ? 'opacity-0' : ''}`}>
            <path d={`M 1238 ${FLOOR - 22} L ${SX + HALF + 9} ${FLOOR - TH / 2 - 1}`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <text x="1246" y={FLOOR - 16} fontFamily={FONT} fontSize="33" fontWeight="900" fill={INK} {...svgText(lang, 'start')}>{t(lang, '1 layer', '1 couche', 'שכבה 1')}</text>
          </g>
          <text x={SX} y="376" fontFamily={FONT} fontSize="31" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'from the side, much bigger', 'de côté, en très grand', 'מהצד, בהגדלה')}</text>
        </svg>
      </Stage>
      <Stage flex={0.78}>
        <Terms lang={lang} style={size(rowWidth(6), open ? 2.6 : 2.6)} items={items}
          arrows={Array.from({ length: FOLDS }, () => ({ text: '× 2', state: open ? 'answer' : 'off' }))} />
      </Stage>
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={again} disabled={n === 0 && !moving} />}
        prompt={n >= FOLDS
          ? t(lang, 'What happens to the number each time?', 'Que fait le nombre à chaque fois ?', 'מה קורה למספר בכל פעם?')
          : t(lang, 'Fold your paper too. How many layers?', 'Plie ta feuille aussi. Combien de couches ?', 'קפלו גם אתם. כמה שכבות יש?')}>
        {n >= FOLDS
          ? <Answer open={open} onToggle={() => { setOpen((v) => !v); setTold(FOLDS) }} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={english(lang, '×', 2)}>{t(lang, 'It doubles: multiply by 2', 'Il double : multiplie par 2', 'הוא מוכפל: כפלו ב-2')}</Answer>
          : <Btn big={big} tone="orange" icon={Layers} disabled={moving} onClick={fold}>{say(lang, t(lang, 'Fold it', 'Plie', 'מקפלים'))}</Btn>}
      </Bar>
    </div>
  )
}
