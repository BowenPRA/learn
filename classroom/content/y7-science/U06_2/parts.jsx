// content/y7-science/U06_2/parts.jsx
// The pieces every widget of 6.2 shares: a sound wave as arcs, Mr Bowen
// clapping, and the row of buttons.
//
// COLOURS, the same on every slide: the sound going OUT is blue and thin, the
// sound coming BACK is orange and wide (the book's thin and wide lines, page 204).
//
// THE PHYSICS. A reflected wave is drawn as the same circles centred on the
// mirror image of the source behind the wall, clipped to this side of the wall:
// exactly where the reflection from a flat wall is.
import { ChevronRight, Undo2, RotateCcw, Repeat } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, FONT, MUTED, OUT, BACK } from './art.js'
import { t, svgText, say, fit } from './words.js'

export const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

/** The sound of one clap: three circles close together, the front one at r. */
export function Fronts({ cx, cy, r, back = false, power = 1, gap = 24, n = 3 }) {
  return (
    <g fill="none" stroke={back ? BACK : OUT} strokeWidth={back ? 10 : 5} opacity={Math.max(0, Math.min(1, power))}>
      {Array.from({ length: n }, (_, i) => r - i * gap).filter((v) => v > 6).map((v, i) => <circle key={i} cx={cx} cy={cy} r={v.toFixed(1)} />)}
    </g>
  )
}

/** Mr Bowen facing right, his soles at (x, floor), his hands together or apart. */
export function Clapper({ x, floor, s = 0.86, shut = false, mood = 'happy' }) {
  const y = floor - 268 * s
  const L = shut ? [-7, 112] : [-27, 122]
  const R = shut ? [7, 112] : [27, 122]
  const [hx, hy] = [x, y + 112 * s]
  // little lines all round the clap, outside his shirt
  const spark = [-168, -148, -32, -12].map((d) => { const a = (d * Math.PI) / 180; return `M ${(hx + 70 * s * Math.cos(a)).toFixed(1)} ${(hy + 62 * s * Math.sin(a)).toFixed(1)} L ${(hx + 100 * s * Math.cos(a)).toFixed(1)} ${(hy + 90 * s * Math.sin(a)).toFixed(1)}` }).join(' ')
  return (
    <g>
      <MrBowen x={x} y={y} scale={s} mood={mood} handLeft={L} handRight={R} />
      {shut && <path d={spark} stroke="#c8102e" strokeWidth={7 * s} strokeLinecap="round" />}
    </g>
  )
}

/** A line of words under the picture. */
export function Line({ lang, text, y = 496, color = INK, width = 1420, max = 34, x = 750 }) {
  return <text x={x} y={y} fontFamily={FONT} fontSize={fit(text, width, max)} fontWeight="900" fill={color} {...svgText(lang, 'middle')}>{text}</text>
}

export function SlowTag({ lang, x = 1480, y = 40, fill = MUTED, halo = '#ffffff' }) {
  return <text x={x} y={y} fontFamily={FONT} fontSize="28" fontWeight="800" fill={fill} stroke={halo} strokeWidth="12" strokeLinejoin="round" paintOrder="stroke" {...svgText(lang, 'end')}>{t(lang, 'slow motion', 'au ralenti', 'הילוך איטי')}</text>
}

/** Back · the next step · play it again · start over. */
export function Steps({ lang, big, k, last, next, onBack, onNext, onAgain, onReset }) {
  return (
    <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
      <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={onBack}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
      <Btn big={big} tone="orange" icon={ChevronRight} disabled={k >= last} onClick={onNext}>{say(lang, next)}</Btn>
      {onAgain && <Btn big={big} tone="blue" icon={Repeat} disabled={onAgain === 'off'} onClick={onAgain === 'off' ? () => {} : onAgain}>{say(lang, t(lang, 'Again', 'Rejouer', 'שוב'))}</Btn>}
      <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={onReset}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
    </div>
  )
}

/** The white (or night) stage and the buttons under it. */
export function Stage({ children, buttons, h = 520, fill = '#ffffff' }) {
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox={`0 0 1500 ${h}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height={h} rx="16" fill={fill} />
          {children}
        </svg>
      </div>
      {buttons}
    </div>
  )
}
