// content/y7-science/U05_4/steam.jsx
// FOLLOW THE STEAM — the book's condenser (page 170), one change a press. The
// class says what happens next before every press; the list on the right
// grows one line at a time.
//
//   0  red food dye + water in the flask; the burner is off
//   1  heat: the water boils at 100 °C (the thermometer jumps, bubbles)
//   2  steam goes along the tube into the condenser
//   3  cold water runs round the tube: the steam cools and condenses
//   4  pure water drips into the beaker; the dye stays (the red gets darker)
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, MUTED, RED, BLUE, RULE, FONT, at } from './art.js'
import { still } from './still.js'
import { t, pick3, say, ltr, fit } from './words.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// The apparatus at each press.
const STATES = [
  { level: 0.62 },
  { lit: true, steam: true, level: 0.6 },
  { lit: true, steam: true, arm: true, level: 0.56 },
  { lit: true, steam: true, arm: true, cold: true, level: 0.52 },
  { lit: true, steam: true, arm: true, cold: true, drip: true, beaker: 0.6, dye: 1, level: 0.4 },
]
const LAST = STATES.length - 1

// The lines on the right, two lines each, as [English, French, Hebrew].
const STEPS = [
  [['Heat it.', 'On chauffe.', 'מחממים.'], ['The water boils at 100 °C.', 'L’eau bout à 100 °C.', 'המים רותחים ב-100 °C.']],
  [['Steam goes into', 'La vapeur entre', 'האדים נכנסים'], ['the condenser.', 'dans le réfrigérant.', 'למעבה.']],
  [['Cold water cools the steam.', 'L’eau froide refroidit', 'מים קרים מקררים את האדים.'], ['It condenses.', 'la vapeur. Elle se condense.', 'הם מתעבים.']],
  [['Pure water drips out.', 'De l’eau pure coule.', 'מים טהורים מטפטפים החוצה.'], ['The dye stays.', 'Le colorant reste.', 'הצבע נשאר.']],
]

const SX = 20, SY = 66, SS = 0.95 // where the apparatus sits on the stage
const PX = 970 // the list's left edge
const PW = 500

export function FollowTheSteam({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const hot = k >= 1
  const head = t(lang, 'Red food dye + water', 'Colorant rouge + eau', 'צבע מאכל אדום + מים')
  // In Hebrew the list's text starts at its right edge and runs left.
  const rtl = lang === 'he'
  const flow = rtl ? { textAnchor: 'start', direction: 'rtl' } : { textAnchor: 'start' }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <Pic svg={at(SX, SY, SS, still(STATES[k]))} />
          {/* the thermometer's reading */}
          <rect x="214" y="26" width="128" height="50" rx="10" fill={hot ? '#fdeaea' : '#f4f6f8'} stroke={hot ? RED : RULE} strokeWidth="3" />
          <text x="278" y="62" fontFamily={FONT} fontSize="32" fontWeight="900" fill={hot ? RED : MUTED} textAnchor="middle">{hot ? '100 °C' : '25 °C'}</text>

          {/* the list */}
          <rect x={PX - 14} y="18" width={PW + 14} height="484" rx="16" fill="#f7fafc" stroke="#d5dbe1" strokeWidth="2" />
          <text x={lang === 'he' ? PX + PW - 14 : PX + 6} y="64" fontFamily={FONT} fontSize={fit(head, PW - 30, 30)} fontWeight="900" fill={KEY} {...flow}>{head}</text>
          {STEPS.map((s, i) => {
            const y = 112 + i * 96
            const shown = i < k
            const [a, b] = s.map(L)
            const cx = rtl ? PX + PW - 36 : PX + 22
            const tx = rtl ? PX + PW - 72 : PX + 58
            return (
              <g key={i}>
                <circle cx={cx} cy={y + 6} r="20" fill={shown ? BLUE : '#ffffff'} stroke={shown ? BLUE : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '6 5'} />
                <text x={cx} y={y + 15} fontFamily={FONT} fontSize="26" fontWeight="900" fill={shown ? '#ffffff' : RULE} textAnchor="middle">{i + 1}</text>
                {shown ? (
                  <g>
                    <text x={tx} y={y + 14} fontFamily={FONT} fontSize={fit(a, PW - 80, 28)} fontWeight="900" fill={INK} {...flow}>{rtl ? a.replace('100 °C', ltr('100 °C')) : a}</text>
                    <text x={tx} y={y + 50} fontFamily={FONT} fontSize={fit(b, PW - 80, 28)} fontWeight="700" fill={INK} {...flow}>{rtl ? b.replace('100 °C', ltr('100 °C')) : b}</text>
                  </g>
                ) : (
                  <text x={tx} y={y + 16} fontFamily={FONT} fontSize="34" fontWeight="900" fill={RULE} {...flow}>?</text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>{say(lang, t(lang, 'Next step', 'Étape suivante', 'הצעד הבא'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
