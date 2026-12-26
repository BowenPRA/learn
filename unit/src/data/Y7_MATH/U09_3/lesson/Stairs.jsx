// SCREEN 10. Mr Bowen's own dogs on his stairs, the real photo. n is the step a dog is on, the top
// is step 15, and the term is how many steps are above it: 15 − n. Bruno, on step 5, has 10 above
// him, and n + 5 and 2n make 10 too, so only the other two dogs decide.
import { useState } from 'react'
import { Check } from 'lucide-react'
import photo from '../../../../../../classroom/content/y7-math/U09_3/images/stairs.jpg'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { STAIRS, aboveMiss, num, put, rule, same, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Box } from '../pieces.jsx'
import { iso, withN } from '../words.js'

const SIZE = { w: 1080, h: 1462 }
// in the photo's own pixels: where each step's number stands, and the feet of the dog on it
const STEPS = { 1: [840, 1262], 5: [930, 628], 11: [955, 342], 15: [955, 226] }
const FEET = { 5: [585, 596], 11: [785, 322], 15: [845, 210] }
const FACE = { 5: [600, 372, 118], 11: [776, 236, 66], 15: [856, 118, 66] } // each dog's head, for the round picture beside its answer
const RIGHT = STAIRS.rule

export function Stairs({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 3 : 0) // Bruno → the second dog → the rule → told
  const [card, setCard] = useState(done ? RIGHT : null)
  const [miss, setMiss] = useState(null)
  const marks = useMarks()
  const { later, clear } = useLater()
  const k = STAIRS.dogs[at]
  const told = at === 3
  const slot = useTyped({
    want: at < 2 ? term(RIGHT, k) : null,
    onRight: () => { marks.right(); setMiss(null); setAt(at + 1) },
    onMiss: (v) => { marks.miss(); setMiss({ v, kind: aboveMiss(k, v) }) },
  })
  const test = (c) => {
    clear(); setCard(c); setMiss(null)
    if (same(c, RIGHT)) { const got = marks.right(); later(900, () => { setAt(3); onDone(got) }) } else { marks.miss(); later(900, () => setMiss({ kind: 'rule', c })) }
  }
  const WHY = miss && {
    step: t(lang, `${k} is the step the dog is on. Count from step ${k + 1} to step 15.`, `${k}, c’est la marche du chien. Compte de la marche ${k + 1} à la marche 15.`, `${k} היא המדרגה של הכלב. ספרו ממדרגה ${k + 1} עד מדרגה 15.`),
    own: t(lang, `Do not count the dog’s own step. Start at step ${k + 1}.`, `Ne compte pas la marche du chien. Commence à la marche ${k + 1}.`, `אל תספרו את המדרגה של הכלב. התחילו ממדרגה ${k + 1}.`),
    last: t(lang, 'Count step 15 too.', 'Compte aussi la marche 15.', 'ספרו גם את מדרגה 15.'),
    other: t(lang, `Not ${miss.v}. Count from step ${k + 1} to step 15.`, `Pas ${miss.v}. Compte de la marche ${k + 1} à la marche 15.`, `לא ${miss.v}. ספרו ממדרגה ${k + 1} עד מדרגה 15.`),
    rule: miss.c && t(lang, `${iso(rule(miss.c))} works for Bruno, but step 11: ${iso(put(miss.c, 11))} is ${num(term(miss.c, 11))}, not 4.`, `${iso(rule(miss.c))} marche pour Bruno, mais marche 11 : ${iso(put(miss.c, 11))}, c’est ${num(term(miss.c, 11))}, pas 4.`, `${iso(rule(miss.c))} מתאים לברונו, אבל במדרגה 11: ${iso(put(miss.c, 11))} הוא ${num(term(miss.c, 11))}, לא 4.`),
  }[miss.kind]
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? withN(t(lang, `${iso('15 − n')} works for all three dogs.`, `${iso('15 − n')} marche pour les trois chiens.`, `${iso('15 − n')} מתאים לכל שלושת הכלבים.`), 'dark')
        : at === 0 ? t(lang, 'How many steps are above Bruno?', 'Combien de marches y a-t-il au-dessus de Bruno ?', 'כמה מדרגות יש מעל ברונו?')
          : at === 1 ? t(lang, 'How many steps are above this dog?', 'Combien de marches y a-t-il au-dessus de ce chien ?', 'כמה מדרגות יש מעל הכלב הזה?')
            : t(lang, 'Which rule works for all three dogs? Tap it.', 'Quelle règle marche pour les trois chiens ? Touche-la.', 'איזה כלל מתאים לכל שלושת הכלבים? לחצו עליו.')}
      sub={at >= 2 && !told ? withN(t(lang, 'n is the step the dog is on.', 'n est la marche où se trouve le chien.', 'n היא המדרגה שהכלב עומד עליה.'), 'dark') : null}
      say={told ? { kind: 'good', text: t(lang, 'Three dogs, one rule: 10, 4 and 0 steps.', 'Trois chiens, une règle : 10, 4 et 0 marches.', 'שלושה כלבים, כלל אחד: 10, 4 ו-0 מדרגות.') }
        : miss ? { kind: 'miss', text: withN(WHY) }
          : { kind: 'hint', text: at === 0 ? t(lang, 'Bruno is on step 5. The top is step 15. Write the number, then press Check.', 'Bruno est sur la marche 5. En haut, c’est la marche 15. Écris le nombre, puis appuie sur Vérifier.', 'ברונו עומד על מדרגה 5. למעלה זו מדרגה 15. כתבו את המספר ולחצו על בדיקה.')
            : at === 1 ? t(lang, 'Yes, 10. This dog is on step 11.', 'Oui, 10. Ce chien est sur la marche 11.', 'כן, 10. הכלב הזה על מדרגה 11.') : card ? t(lang, 'Look at every dog.', 'Regarde chaque chien.', 'הסתכלו על כל כלב.') : t(lang, 'Tap a rule. You see what it makes for each dog.', 'Touche une règle. Tu vois ce qu’elle donne pour chaque chien.', 'לחצו על כלל. תראו מה הוא נותן לכל כלב.') }}
      actions={at < 2 ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 0.95
        const f = Math.min((box.h - 8) / SIZE.h, (upright ? box.w : box.w * 0.6) / SIZE.w)
        const pw = SIZE.w * f, ph = SIZE.h * f
        const px = upright ? (box.w - pw) / 2 : Math.max(6, box.w * 0.44 - pw / 2 - Math.min(box.w * 0.1, 120)), py = (box.h - ph) / 2
        const badge = Math.max(17, Math.min(34, ph * 0.062))
        const tag = { w: Math.min(upright ? (box.w > 600 ? 200 : 128) : box.h < 330 ? 170 : 250, box.w * 0.33), h: Math.max(40, Math.min(66, box.h * 0.13)) }
        // the three answers: over the leaves on a phone, beside the photo on a wide screen
        const face = upright ? 0 : tag.h * 1.16
        const tx = upright ? 8 : px + pw + 34 + face + 8
        const gap = tag.h * (upright ? 1.18 : 1.3)
        const level = (d) => py + FEET[d][1] * f - tag.h / 2
        const low = [level(5)]; low[1] = Math.min(low[0] - gap, level(11)); low[2] = Math.min(low[1] - gap, level(15))
        const ty = (i) => (upright ? low[i] : Math.max(2, py + ph * 0.05) + (2 - i) * gap)
        const fs = tag.h * 0.56
        const showCards = at >= 2
        const beside = !upright && box.h < 3 * gap + 200 // a phone on its side: the rules go beside the answers
        return (
          <div dir="ltr" className="relative h-full w-full">
            <img src={photo} alt={t(lang, 'Three dogs on red stairs: Bruno on step 5, one on step 11, one on step 15', 'Trois chiens sur un escalier rouge : Bruno sur la marche 5, un sur la 11, un sur la 15', 'שלושה כלבים על מדרגות אדומות: ברונו על מדרגה 5, אחד על 11, אחד על 15')} draggable={false} className="absolute max-w-none rounded-xl" style={{ left: px, top: py, width: pw, height: ph }} />
            <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              {STAIRS.dogs.map((d, i) => {
                if (i > at && at < 2) return null
                const x0 = upright ? tx + tag.w : tx - face - 4, y0 = ty(i) + tag.h / 2
                const [fx, fy] = upright ? FEET[d] : [STEPS[d][0] + 40, STEPS[d][1] + 4]
                return <path key={d} d={`M${x0} ${y0}L${px + fx * f} ${py + fy * f}`} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" style={{ filter: 'drop-shadow(0 1px 2px #000)' }} />
              })}
            </svg>
            {!upright && STAIRS.dogs.map((d, i) => {
              if (i > at && at < 2) return null
              const [x, y, r] = FACE[d]
              const z = face / 2 / r
              return <span key={d} className="absolute rounded-full border-[3px] border-white shadow-lg" style={{ left: tx - face - 6, top: ty(i) + (tag.h - face) / 2, width: face, height: face, backgroundImage: `url(${photo})`, backgroundSize: `${SIZE.w * z}px ${SIZE.h * z}px`, backgroundPosition: `${face / 2 - 3 - x * z}px ${face / 2 - 3 - y * z}px` }} />
            })}
            {Object.entries(STEPS).map(([s, [x, y]]) => <span key={s} className="absolute flex items-center justify-center rounded-full border-2 border-slate-900 bg-white font-black tabular-nums leading-none text-slate-900 shadow" style={{ left: px + x * f - badge / 2, top: py + y * f - badge / 2, width: badge, height: badge, fontSize: badge * 0.56 }}>{s}</span>)}
            {STAIRS.dogs.map((d, i) => {
              if (i > at && at < 2) return null
              const typed = i < Math.min(at, 2)
              const made = card ? term(card, d) : null
              const ok = card && made === term(RIGHT, d)
              const state = at < 2 ? (i === at ? 'ask' : 'right') : card ? (ok ? 'right' : 'wrong') : typed ? 'right' : 'given'
              return <Box key={`${d}${card ? rule(card) : ''}`} state={state} typing={slot} lang={lang} size={card ? Math.min(fs * 0.8, tag.w / 6.6) : fs} className="absolute whitespace-nowrap shadow-lg" style={{ left: tx, top: ty(i), width: tag.w, height: tag.h }}>{card ? `${put(card, d)} = ${num(made)}` : typed ? num(term(RIGHT, d)) : '?'}</Box>
            })}
            {showCards && (
              <div className={`absolute flex ${upright ? 'inset-x-0 justify-center gap-2.5' : 'flex-col gap-2.5'}`} style={upright ? { bottom: 6 } : beside ? { left: tx + tag.w + 18, top: ty(2), width: 132 } : { left: tx, bottom: py + 4, width: tag.w }}>
                {STAIRS.cards.map((c) => {
                  const right = told && same(c, RIGHT)
                  return <button key={rule(c)} type="button" data-rule={rule(c)} disabled={told} onClick={() => test(c)} className={`whitespace-nowrap rounded-2xl border-[3px] border-b-[6px] px-4 font-black tabular-nums leading-none shadow-lg transition-colors active:translate-y-[2px] ${right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : card && same(c, card) ? 'border-[#099adf] bg-[#e3f5fe] text-[#075985]' : 'border-slate-500 bg-white text-slate-900 hover:border-[#1cb0f6]'}`} style={{ height: Math.max(46, Math.min(64, beside ? gap - 10 : (box.h - 3 * gap) / 3 - 14)), fontSize: Math.min(30, fs) }}>{withN(rule(c), right || (card && same(c, card)) ? 'same' : 'card')}</button>
                })}
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
