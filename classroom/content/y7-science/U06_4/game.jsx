// content/y7-science/U06_4/game.jsx
// TOGETHER, APART OR PAST? — the whole class standing, each hand a plate. A sentence;
// everyone moves their hands at once. Wrong? Sit down. The answer shows the plates moving.
//   1 you pull a bánh mì in two        apart     2 one plate goes under the other  together
//   3 two motorbikes pass and touch     past      4 new crust is made               apart
//   5 the highest mountains            TOGETHER  6 stick, then jump                past
//   7 an ocean gets smaller            TOGETHER  8 earthquakes but no volcanoes    PAST
// Rounds 5, 7 and 8 are the traps.
import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, MUTED, FONT, RULE, TEAL, hands } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { Pic, Frame } from './parts.jsx'
import { together, apart, past, folds } from './cuts.js'
import { useRun, ease, ramp } from './run.js'

const GREEN_DARK = '#3d731c'
const RUN = 6
const slide = (s) => past({ u: 50 * ramp(s, 0.2, 2.6), s: 50 * ease(s, 2.6, 2.85), shake: s > 2.6 ? Math.max(0, 1 - (s - 2.6) / 2.6) : 0, time: s, w: 800, road: 400, trees: 900, home: 200 })
const PLAY = {
  together: [(s) => together(s / RUN, s), [600, 12, 740, 374]],
  apart: [(s) => apart(s / RUN, s), [356, 30, 740, 374]],
  past: [slide, [0, 6, 800, 404]],
  folds: [(s) => folds(ease(s, 0, RUN)), [356, 30, 740, 374]],
}
const ROUNDS = [
  { a: 'apart', name: ['You pull a bánh mì in two.', 'Tu déchires un bánh mì en deux.', 'אתם מושכים בנה מי (כריך) לשניים.'], why: ['The two pieces move apart.', 'Les deux morceaux s’écartent.', 'שתי החתיכות מתרחקות זו מזו.'] },
  { a: 'together', name: ['One plate goes under the other.', 'Une plaque passe sous l’autre.', 'לוח אחד יורד מתחת לשני.'], why: ['They push together. This is subduction.', 'Elles se poussent. C’est la subduction.', 'הם נדחפים זה אל זה. זו הפחתה (subduction).'] },
  { a: 'past', name: ['Two motorbikes pass, and they touch.', 'Deux motos se croisent et se touchent.', 'שני אופנועים עוברים ונוגעים זה בזה.'], why: ['Side by side, they rub and stick.', 'Côte à côte, elles frottent et se bloquent.', 'זה לצד זה, הם מתחככים ונתקעים.'] },
  { a: 'apart', name: ['New crust is made under the sea.', 'De la nouvelle croûte se forme sous la mer.', 'קרום חדש נוצר מתחת לים.'], why: ['Hot liquid rock comes up into the gap.', 'De la roche chaude et liquide remplit le trou.', 'סלע חם ונוזלי עולה וממלא את הרווח.'] },
  { a: 'together', pic: 'folds', name: ['The highest mountains in the world.', 'Les plus hautes montagnes du monde.', 'ההרים הגבוהים ביותר בעולם.'], why: ['The rock has less room, so it folds up.', 'La roche a moins de place, alors elle se plie.', 'לסלע יש פחות מקום, אז הוא מתקמט ועולה.'] },
  { a: 'past', name: ['They stick, then suddenly jump.', 'Elles se bloquent, puis elles sautent.', 'הם נתקעים, ואז קופצים פתאום.'], why: ['An earthquake!', 'Un tremblement de terre !', 'רעידת אדמה!'] },
  { a: 'together', name: ['An ocean gets smaller.', 'Un océan rétrécit.', 'אוקיינוס הולך וקטן.'], why: ['The ocean plate goes down, bit by bit.', 'La plaque de l’océan descend petit à petit.', 'הלוח של האוקיינוס יורד לאט לאט.'] },
  { a: 'past', name: ['Big earthquakes, but no volcanoes.', 'De grands tremblements, mais pas de volcans.', 'רעידות אדמה גדולות, אבל בלי הרי געש.'], why: ['No gap opens and nothing sinks, so no magma comes up.', 'Rien ne s’ouvre et rien ne descend : pas de magma.', 'שום דבר לא נפתח ולא יורד, אז אין מגמה.'] },
]
const LAST = ROUNDS.length - 1
const WAYS = [
  { id: 'together', name: ['TOGETHER', 'SE POUSSENT', 'זה אל זה'] },
  { id: 'apart', name: ['APART', 'S’ÉCARTENT', 'זה מזה'] },
  { id: 'past', name: ['PAST', 'GLISSENT', 'זה לצד זה'] },
]

export function PlateGame({ lang = 'en', isDisplayMode: big = false }) {
  const [n, setN] = useState(0)
  const [shown, setShown] = useState(false)
  const [s, run, jump] = useRun()
  const L = (three) => pick3(lang, three)
  const r = ROUNDS[n]
  const name = L(r.name), why = L(r.why)
  const rules = t(lang, 'Each hand is a plate. Everyone at once. Wrong? Sit down.', 'Chaque main est une plaque. Tous ensemble. Tu t’es trompé ? Assieds-toi.', 'כל יד היא לוח. כולם ביחד. טעיתם? שבו.')
  const start = (i) => { setN(i); setShown(false); jump(0) }
  const [play, [vx, vy, vw, vh]] = PLAY[r.pic || r.a]
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <rect x="24" y="16" width="1452" height="112" rx="18" fill="#e2f2f6" stroke={TEAL} strokeWidth="3" />
          <text x={lang === 'he' ? 1452 : 48} y="84" fontFamily={FONT} fontSize="28" fontWeight="800" fill={MUTED} textAnchor={lang === 'he' ? 'end' : 'start'}>{`${n + 1} / ${ROUNDS.length}`}</text>
          <text x="768" y="91" fontFamily={FONT} fontSize={fit(name, 1240, 56)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
          {WAYS.map((p, i) => {
            const right = shown && r.a === p.id, x = 24 + i * 492
            return (
              <g key={p.id} opacity={shown && !right ? 0.28 : 1}>
                <rect x={x} y="146" width="468" height="302" rx="20" fill={right ? '#eef6e6' : '#f7fafc'} stroke={right ? GREEN_DARK : RULE} strokeWidth={right ? 6 : 3} />
                {right ? <Frame svg={play(s)} x={x + 14} y={160} w={440} h={222} vx={vx} vy={vy} vw={vw} vh={vh} />
                  : <Pic svg={hands(p.id, x + 234, i === 2 ? 266 : 276, i === 2 ? 0.86 : 0.96)} />}
                <text x={x + 234} y="432" fontFamily={FONT} fontSize={fit(L(p.name), 400, 44)} fontWeight="900" fill={right ? GREEN_DARK : INK} {...svgText(lang, 'middle')}>{L(p.name)}</text>
              </g>
            )
          })}
          <text x="750" y="496" fontFamily={FONT} fontSize={fit(shown ? why : rules, 1420, 35)} fontWeight="900" fill={shown ? GREEN_DARK : INK} {...svgText(lang, 'middle')}>{shown ? why : rules}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="teal" icon={Eye} disabled={shown} onClick={() => { setShown(true); run(RUN) }}>{say(lang, t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={!shown || n === LAST} onClick={() => start(n + 1)}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>
        <Btn big={big} tone="slate" icon={RotateCcw} disabled={n === 0 && !shown} onClick={() => start(0)}>{say(lang, t(lang, 'Start over', 'Recommencer', 'מהתחלה'))}</Btn>
      </div>
    </div>
  )
}
