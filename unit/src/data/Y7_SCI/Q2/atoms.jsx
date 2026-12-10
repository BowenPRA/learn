// Question 7 — Look at the Atoms. Three boxes of atoms: an element (one type of atom), a
// compound (different atoms bonded together, in fixed groups) and an alloy (two types of
// metal atom mixed, not bonded: the bigger tin atoms push the copper rows out of line, as
// in 5.3). Press a word to light its box and read its description from the paper; the last
// button shows why the two descriptions left over fit none of them.
import { useState } from 'react'
import { Stage, Btn, FONT, INK, KEY, GREEN, RED } from './ui.jsx'
import { t, t3, svgText, say } from './words.js'

const BOX = { element: 40, compound: 345, alloy: 650 }
const W = 270
const TOP = 70

const NAME = {
  element: ['element', 'élément', 'יסוד'],
  compound: ['compound', 'composé', 'תרכובת'],
  alloy: ['alloy', 'alliage', 'סגסוגת'],
}
const DESC = {
  element: ['a pure substance containing the same type of atom', 'une substance pure qui contient le même type d’atome', 'חומר טהור שמכיל סוג אחד של אטום'],
  compound: ['a pure substance containing different types of atoms bonded together', 'une substance pure qui contient différents types d’atomes liés ensemble', 'חומר טהור שמכיל סוגים שונים של אטומים קשורים יחד'],
  alloy: ['a mixture containing two different types of metal atoms', 'un mélange qui contient deux types différents d’atomes de métal', 'תערובת שמכילה שני סוגים שונים של אטומי מתכת'],
}
const WHY = {
  element: ['Every atom is the same: copper, copper, copper.', 'Tous les atomes sont pareils : cuivre, cuivre, cuivre.', 'כל האטומים זהים: נחושת, נחושת, נחושת.'],
  compound: ['Different atoms, joined in fixed groups: the bonds hold them together.', 'Des atomes différents, unis en groupes fixes : les liaisons les tiennent ensemble.', 'אטומים שונים, מחוברים בקבוצות קבועות: הקשרים מחזיקים אותם יחד.'],
  alloy: ['Copper and tin atoms mixed, not bonded. The big tin atoms push the rows out of line.', 'Des atomes de cuivre et d’étain mélangés, pas liés. Les gros atomes d’étain dérangent les rangées.', 'אטומי נחושת ובדיל מעורבבים, לא קשורים. אטומי הבדיל הגדולים מזיזים את השורות.'],
  other: ['Left over: "an impure substance containing the same type of atom" cannot be: one type of atom is pure. "Atoms that are free to move" is a liquid or a gas, not one of these.', 'En trop : « une substance impure qui contient le même type d’atome » est impossible : un seul type d’atome, c’est pur. « Des atomes libres de bouger », c’est un liquide ou un gaz, pas l’un d’eux.', 'נשארו: "חומר לא טהור שמכיל סוג אחד של אטום" לא ייתכן: סוג אחד של אטום זה טהור. "אטומים שחופשיים לזוז" זה נוזל או גז, לא אחד מאלה.'],
}

const COPPER = '#d07a3a'
const TIN = '#9aa5ad'
const RED_O = '#d64541'

function Element({ x0 }) {
  const out = []
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) out.push(<circle key={`${r}-${c}`} cx={x0 + 35 + c * 40} cy={TOP + 35 + r * 40} r="18" fill={COPPER} stroke={INK} strokeWidth="1.5" />)
  return <g>{out}</g>
}
function Compound({ x0 }) {
  const out = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const cx = x0 + 50 + c * 85 + (r % 2) * 20
    const cy = TOP + 45 + r * 62
    out.push(
      <g key={`${r}-${c}`}>
        <circle cx={cx - 17} cy={cy + 10} r="11" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        <circle cx={cx + 17} cy={cy + 10} r="11" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="18" fill={RED_O} stroke={INK} strokeWidth="1.5" />
      </g>,
    )
  }
  return <g>{out}</g>
}
// Copper rows with tin atoms swapped in; the rows bend round each big atom.
const TIN_AT = new Set(['1-2', '3-4', '4-1', '0-5', '5-3'])
function Alloy({ x0 }) {
  const out = []
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const tin = TIN_AT.has(`${r}-${c}`)
    let dx = 0
    let dy = 0
    for (const k of TIN_AT) {
      const [tr, tc] = k.split('-').map(Number)
      if (tr === r && tc === c) continue
      const d = Math.hypot(tr - r, tc - c)
      if (d < 1.6) { dx += (c - tc) * 4; dy += (r - tr) * 4 }
    }
    out.push(<circle key={`${r}-${c}`} cx={x0 + 35 + c * 40 + dx} cy={TOP + 35 + r * 40 + dy} r={tin ? 24 : 17} fill={tin ? TIN : COPPER} stroke={INK} strokeWidth="1.5" />)
  }
  return <g>{out}</g>
}

export function LookAtTheAtoms({ lang = 'en' }) {
  const [on, setOn] = useState(null)
  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0">
        <Stage w={960} h={470} label="three boxes of atoms">
          {Object.entries(BOX).map(([id, x0]) => {
            const lit = on === id
            const dim = on && on !== id && on !== 'other'
            return (
              <g key={id} opacity={dim ? 0.35 : 1}>
                <rect x={x0} y={TOP} width={W} height={W} rx="14" fill={lit ? '#fff7ee' : '#f7f9fa'} stroke={lit ? KEY : INK} strokeWidth={lit ? 6 : 3} />
                {id === 'element' && <Element x0={x0} />}
                {id === 'compound' && <Compound x0={x0} />}
                {id === 'alloy' && <Alloy x0={x0} />}
                <text x={x0 + W / 2} y={TOP + W + 46} fontFamily={FONT} fontSize="32" fontWeight="900" fill={lit ? KEY : INK} {...svgText(lang, 'middle')}>{t3(lang, NAME[id])}</text>
              </g>
            )
          })}
          <g>
            <circle cx={60} cy={34} r="12" fill={COPPER} stroke={INK} strokeWidth="1.5" />
            <text x={80} y={42} fontFamily={FONT} fontSize="21" fontWeight="700" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'copper', 'cuivre', 'נחושת')}</text>
            <circle cx={250} cy={34} r="15" fill={TIN} stroke={INK} strokeWidth="1.5" />
            <text x={274} y={42} fontFamily={FONT} fontSize="21" fontWeight="700" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'tin', 'étain', 'בדיל')}</text>
            <circle cx={470} cy={34} r="12" fill={RED_O} stroke={INK} strokeWidth="1.5" />
            <circle cx={505} cy={34} r="8" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
            <text x={526} y={42} fontFamily={FONT} fontSize="21" fontWeight="700" fill={INK} {...svgText(lang, 'start')}>{t(lang, 'two other types of atom', 'deux autres types d’atome', 'שני סוגי אטומים אחרים')}</text>
          </g>
        </Stage>
      </div>
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`mx-auto max-w-3xl rounded-2xl border-2 px-4 py-2.5 text-center ${on === 'other' ? 'border-rose-300 bg-rose-50' : on ? 'border-[#c25e12]/50 bg-orange-50' : 'border-slate-200 bg-slate-50'}`}>
        {on && on !== 'other' && <p className="font-black text-base sm:text-lg lg:text-xl" style={{ color: GREEN }}>{t3(lang, DESC[on])}</p>}
        <p className="font-bold text-sm sm:text-base text-slate-700" style={on === 'other' ? { color: RED } : undefined}>
          {on ? t3(lang, WHY[on]) : t(lang, 'Press a word to see its atoms and its description.', 'Appuie sur un mot pour voir ses atomes et sa description.', 'לחצו על מילה כדי לראות את האטומים שלה ואת התיאור שלה.')}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {Object.keys(BOX).map((id) => <Btn key={id} tone={on === id ? 'orange' : 'teal'} active={on === id} onClick={() => setOn(id)}>{say(lang, t3(lang, NAME[id]))}</Btn>)}
        <Btn tone={on === 'other' ? 'orange' : 'white'} active={on === 'other'} onClick={() => setOn('other')} small>{say(lang, t(lang, 'The two left over', 'Les deux en trop', 'השניים שנשארו'))}</Btn>
      </div>
    </div>
  )
}
