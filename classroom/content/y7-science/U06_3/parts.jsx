// content/y7-science/U06_3/parts.jsx
// The pieces every widget of 6.3 shares: the white stage, the row of buttons and the
// line of words under the picture. The orange button is always the next step.
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, TEAL, FONT } from './art.js'
import { t, svgText, say, fit } from './words.js'

export const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

/** The question or the answer of this step, in a pale box along the bottom. */
export function Say({ lang, text, color = INK, y = 440, h = 66, max = 36 }) {
  return (
    <g>
      <rect x="24" y={y} width="1452" height={h} rx="14" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
      <text x="750" y={y + h / 2 + 12} fontFamily={FONT} fontSize={fit(text, 1400, max)} fontWeight="900" fill={color} {...svgText(lang, 'middle')}>{text}</text>
    </g>
  )
}

export function Stage({ lang, big, k, last, next, go, children, extra = null, fill = '#ffffff' }) {
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill={fill} />
          {children}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => go(k - 1)}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k >= last} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>
        {extra}
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => go(0)}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
