// Question 1 — Match the Signs. The paper's five hazard symbols down the left and its five
// descriptions down the right, in the paper's order. Tap a sign (or a description) and its
// line is drawn, the description turns green and the tell is said underneath: what in the
// picture gives it away. The trap is the two flames, so oxidising's tell names the circle.
import { useState } from 'react'
import { Eye, Eraser } from 'lucide-react'
import { Stage, Btn, Say, FONT, INK, KEY, GREEN } from './ui.jsx'
import { t, t3, svgText, say } from './words.js'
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
const TELL = {
  toxic: ['Skull and crossbones: a little of it can kill.', 'Tête de mort : un peu suffit pour tuer.', 'גולגולת ועצמות: מעט ממנו יכול להרוג.'],
  health: ['The ! sign: it can irritate your skin and eyes.', 'Le signe ! : il peut irriter la peau et les yeux.', 'סימן !: הוא יכול לגרות את העור והעיניים.'],
  oxidising: ['A flame over a circle. The circle is an O, for oxygen: it makes other things burn.', 'Une flamme au-dessus d’un cercle. Le cercle est un O, pour oxygène : il fait brûler les autres choses.', 'להבה מעל עיגול. העיגול הוא O, של חמצן: הוא גורם לדברים אחרים לבעור.'],
  corrosive: ['Liquid eating a hand and metal: it eats them away.', 'Un liquide qui ronge une main et du métal : il les détruit.', 'נוזל שאוכל יד ומתכת: הוא משחית אותם.'],
  flammable: ['A flame on its own: it catches fire easily.', 'Une flamme seule : il prend feu facilement.', 'להבה לבד: הוא נדלק בקלות.'],
}

const SY = (i) => 86 + i * 110

export function MatchSigns({ lang = 'en' }) {
  const [shown, setShown] = useState(() => new Set())
  const [last, setLast] = useState(null)
  const show = (id) => { setShown((s) => new Set(s).add(id)); setLast(id) }

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex-1 min-h-0">
        <Stage label="hazard symbols and descriptions">
          <text x={110} y={30} fontFamily={FONT} fontSize="22" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'hazard symbol', 'symbole de danger', 'סמל סכנה')}</text>
          <text x={730} y={30} fontFamily={FONT} fontSize="22" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'description', 'description', 'תיאור')}</text>
          {SIGN_ORDER.map((id, i) => shown.has(id) && (
            <g key={`l-${id}`}>
              <line x1={168} y1={SY(i)} x2={556} y2={SY(DESC_ORDER.indexOf(id))} stroke={last === id ? KEY : GREEN} strokeWidth={last === id ? 7 : 5} strokeLinecap="round" />
              <circle cx={168} cy={SY(i)} r="7" fill={last === id ? KEY : GREEN} />
              <circle cx={556} cy={SY(DESC_ORDER.indexOf(id))} r="7" fill={last === id ? KEY : GREEN} />
            </g>
          ))}
          {SIGN_ORDER.map((id, i) => (
            <g key={id} onClick={() => show(id)} style={{ cursor: 'pointer' }}>
              <rect x={56} y={SY(i) - 50} width={104} height={100} rx="12" fill={last === id ? '#fff1e3' : '#ffffff'} stroke={last === id ? KEY : '#d5dbe0'} strokeWidth="3" />
              <image href={SIGNS[id]} x={63} y={SY(i) - 44} width={90} height={88} />
            </g>
          ))}
          {DESC_ORDER.map((id, i) => {
            const on = shown.has(id)
            return (
              <g key={`d-${id}`} onClick={() => show(id)} style={{ cursor: 'pointer' }}>
                <rect x={560} y={SY(i) - 36} width={340} height={72} rx="12" fill={on ? '#e9f6e2' : '#ffffff'} stroke={on ? GREEN : INK} strokeWidth="3" />
                <text x={730} y={SY(i) + 10} fontFamily={FONT} fontSize="28" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t3(lang, NAME[id])}</text>
              </g>
            )
          })}
        </Stage>
      </div>
      <Say lang={lang} tone={last ? 'key' : 'ink'}>
        {last ? t3(lang, TELL[last]) : t(lang, 'Tap a sign to draw its line.', 'Touche un symbole pour tracer son trait.', 'לחצו על סמל כדי לצייר את הקו שלו.')}
      </Say>
      <div className="flex flex-wrap justify-center gap-2">
        <Btn tone="teal" icon={Eye} onClick={() => { setShown(new Set(SIGN_ORDER)); setLast(null) }} small>{say(lang, t(lang, 'Show all five', 'Tout montrer', 'להראות את כל החמישה'))}</Btn>
        <Btn tone="white" icon={Eraser} onClick={() => { setShown(new Set()); setLast(null) }} disabled={!shown.size} small>{say(lang, t(lang, 'Clear', 'Effacer', 'למחוק'))}</Btn>
      </div>
    </div>
  )
}
