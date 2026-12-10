/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 1 — Match the Signs. The paper's five hazard symbols down the left and its five
// descriptions down the right, in the paper's order. The student draws every line: tap a
// sign, then a description (or the other way round); tap a sign again to move its line.
// Check (try.jsx) turns right lines green and wrong ones red; tapping a red sign gives its
// clue (what in the picture gives it away). Nothing is drawn for the student.
import { useState } from 'react'
import { Stage, FONT, INK, KEY, GREEN, RED, BLUE } from './ui.jsx'
import { t, t3, svgText } from './words.js'
import { SIGNS } from './assessment.js'

const SIGN_ORDER = ['toxic', 'health', 'oxidising', 'corrosive', 'flammable']
const DESC_ORDER = ['oxidising', 'toxic', 'health', 'flammable', 'corrosive']
const NAME = {
  toxic: ['toxic', 'toxique', 'רעיל'],
  health: ['health hazard', 'danger pour la santé', 'מזיק לבריאות'],
  oxidising: ['oxidising', 'comburant', 'מחמצן'],
  corrosive: ['corrosive', 'corrosif', 'מאכל'],
  flammable: ['highly flammable', 'très inflammable', 'דליק מאוד'],
}
const CLUE = {
  toxic: ['A skull and crossbones: a little of it can kill.', 'Une tête de mort : un peu suffit pour tuer.', 'גולגולת ועצמות: מעט ממנו יכול להרוג.'],
  health: ['The ! sign: it can harm your skin or eyes.', 'Le signe ! : il peut abîmer la peau ou les yeux.', 'סימן !: הוא יכול לפגוע בעור או בעיניים.'],
  oxidising: ['A flame over a circle. The circle is an O, for oxygen: it makes other things burn.', 'Une flamme au-dessus d’un cercle. Le cercle est un O, pour oxygène : il fait brûler les autres choses.', 'להבה מעל עיגול. העיגול הוא O, של חמצן: הוא גורם לדברים אחרים לבעור.'],
  corrosive: ['Liquid eating a hand and metal: it eats them away.', 'Un liquide qui ronge une main et du métal : il les détruit.', 'נוזל שאוכל יד ומתכת: הוא משחית אותם.'],
  flammable: ['A flame on its own: it catches fire easily.', 'Une flamme seule : il prend feu facilement.', 'להבה לבד: הוא נדלק בקלות.'],
}

const ROW = 90
const SY = (i) => 86 + i * ROW
const LX = 168 // the signs' right edge, where a line starts
const RX = 548 // the descriptions' left edge

function MatchPart({ lang, value, set, mark, solved }) {
  const [sel, setSel] = useState(null) // { side: 'sign' | 'desc', id }
  const [clue, setClue] = useState(null)
  const locked = solved || mark?.ok
  const join = (sign, desc) => {
    const next = Object.fromEntries(Object.entries(value).filter(([s, d]) => d !== desc && s !== sign))
    set({ ...next, [sign]: desc })
    setSel(null)
  }
  const tapSign = (id) => {
    if (locked) return
    if (mark && mark.items[id] === false) setClue(id)
    if (sel?.side === 'desc') join(id, sel.id)
    else setSel(sel?.id === id && sel.side === 'sign' ? null : { side: 'sign', id })
  }
  const tapDesc = (id) => {
    if (locked) return
    if (sel?.side === 'sign') join(sel.id, id)
    else setSel(sel?.id === id && sel.side === 'desc' ? null : { side: 'desc', id })
  }
  const lineCol = (sign) => (mark ? (mark.items[sign] ? GREEN : RED) : BLUE)
  const usedDesc = new Set(Object.values(value))
  const helpText = locked ? ''
    : clue && mark && !mark.ok ? t3(lang, CLUE[clue])
    : sel
      ? (sel.side === 'sign'
        ? t(lang, 'Now tap its description.', 'Touche maintenant sa description.', 'עכשיו לחצו על התיאור שלו.')
        : t(lang, 'Now tap its symbol.', 'Touche maintenant son symbole.', 'עכשיו לחצו על הסמל שלו.'))
      : mark && !mark.ok ? t(lang, 'Tap a red symbol for a clue.', 'Touche un symbole en rouge pour un indice.', 'לחצו על סמל אדום כדי לקבל רמז.')
        : t(lang, 'Tap a symbol, then its description.', 'Touche un symbole, puis sa description.', 'לחצו על סמל, ואז על התיאור שלו.')

  return (
    <div className="flex flex-col gap-2 min-h-0 flex-1">
      <div className="flex-1 min-h-0 max-h-[23rem]" dir="ltr">
        <Stage w={940} h={500} label="hazard symbols and descriptions">
          <text x={104} y={26} fontFamily={FONT} fontSize="22" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'hazard symbol', 'symbole de danger', 'סמל סכנה')}</text>
          <text x={728} y={26} fontFamily={FONT} fontSize="22" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'description', 'description', 'תיאור')}</text>
          {SIGN_ORDER.map((id, i) => value[id] && (
            <g key={`l-${id}`}>
              <line x1={LX} y1={SY(i)} x2={RX} y2={SY(DESC_ORDER.indexOf(value[id]))} stroke={lineCol(id)} strokeWidth="6" strokeLinecap="round" />
              <circle cx={LX} cy={SY(i)} r="8" fill={lineCol(id)} />
              <circle cx={RX} cy={SY(DESC_ORDER.indexOf(value[id]))} r="8" fill={lineCol(id)} />
            </g>
          ))}
          {SIGN_ORDER.map((id, i) => {
            const on = sel?.side === 'sign' && sel.id === id
            const st = mark && value[id] ? (mark.items[id] ? GREEN : RED) : on ? KEY : '#c7ced4'
            return (
              <g key={id} onClick={() => tapSign(id)} style={{ cursor: locked ? 'default' : 'pointer' }}>
                <rect x={52} y={SY(i) - 43} width={108} height={86} rx="12" fill={on ? '#fff1e3' : '#ffffff'} stroke={st} strokeWidth={on || mark ? 5 : 3} />
                <image href={SIGNS[id]} x={64} y={SY(i) - 38} width={84} height={76} />
                {mark && value[id] && (
                  <text x={30} y={SY(i) + 11} fontFamily={FONT} fontSize="30" fontWeight="900" fill={mark.items[id] ? GREEN : RED} textAnchor="middle">{mark.items[id] ? '✓' : '✗'}</text>
                )}
              </g>
            )
          })}
          {DESC_ORDER.map((id, i) => {
            const on = sel?.side === 'desc' && sel.id === id
            return (
              <g key={`d-${id}`} onClick={() => tapDesc(id)} style={{ cursor: locked ? 'default' : 'pointer' }}>
                <rect x={RX + 4} y={SY(i) - 34} width={356} height={68} rx="12" fill={on ? '#fff1e3' : usedDesc.has(id) ? '#f4f7f9' : '#ffffff'} stroke={on ? KEY : INK} strokeWidth={on ? 5 : 3} />
                <text x={RX + 182} y={SY(i) + 10} fontFamily={FONT} fontSize="29" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t3(lang, NAME[id])}</text>
              </g>
            )
          })}
        </Stage>
      </div>
      <p dir={lang === 'he' ? 'rtl' : undefined} className={`min-h-[1.5rem] text-center font-bold text-sm lg:text-base leading-snug ${clue && mark ? 'text-[#a04a0e] dark:text-[#f0a35e]' : 'text-slate-600 dark:text-slate-300'}`}>{helpText}</p>
    </div>
  )
}

export const MATCH = {
  init: () => ({}),
  complete: (p, v) => SIGN_ORDER.every((s) => v[s]),
  mark: (p, v) => {
    const items = Object.fromEntries(SIGN_ORDER.map((s) => [s, v[s] === s]))
    return { ok: Object.values(items).every(Boolean), items }
  },
  answer: () => Object.fromEntries(SIGN_ORDER.map((s) => [s, s])),
  Comp: MatchPart,
}
