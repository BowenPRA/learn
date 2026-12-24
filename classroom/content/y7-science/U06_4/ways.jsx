// content/y7-science/U06_4/ways.jsx
// THREE WAYS TO MOVE — the book's table (pages 217–218) as three moving pictures. For each
// one the class says what will happen, then it runs:
//   0 / 1  TOGETHER  the ocean plate goes under the land plate; deep down rock melts; the
//                    hot liquid rock rises and makes a volcano
//   2 / 3  APART     a crack; hot liquid rock comes up, gets hard: new crust
//   4 / 5  PAST      stuck, stuck … then a sudden jump: an earthquake
//   6      the three side by side, for the hands
//
// THE SCIENCE IN SHORT WORDS. The slab does not melt like ice: water from it makes the hot
// mantle above it melt (plan.js). The picture shows the melt above the slab, where it is.
import { useEffect, useState } from 'react'
import { INK, FONT, KEY, MUTED } from '../U06_3/art.js'
import { t, svgText, fit } from './words.js'
import { Stage, Say, Frame, Pill } from './parts.jsx'
import { together, apart, past, H } from './cuts.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

const LONG = [0, 9, 0, 8, 0, 6.4, 0]
const JUMP = 3.4 // seconds into PAST when it lets go
/** The plates sliding past, s seconds in. */
const slide = (s, more = {}) => past({ u: 50 * ramp(s, 0.3, JUMP), s: 50 * ease(s, JUMP, JUMP + 0.22), shake: s > JUMP ? Math.max(0, 1 - (s - JUMP) / 2.6) : 0, time: s, ...more })

export function ThreeWays({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const go = (n) => { const on = n === k + 1; setK(n); if (on && LONG[n]) run(LONG[n]); else jump(LONG[n]) }
  const broke = k === 5 && s > JUMP && s < LONG[5]
  useEffect(() => { if (broke) rumble(2.4, 0.8) }, [broke])
  useEffect(() => () => quiet(), [])

  const p = s / LONG[k] || 0
  const names = [t(lang, 'together', 'se poussent', 'זה אל זה'), t(lang, 'apart', 's’écartent', 'זה מזה'), t(lang, 'past', 'glissent', 'זה לצד זה')]
  const line = [
    t(lang, 'The plates push together. Which one goes down? Why?', 'Les plaques se poussent. Laquelle descend ? Pourquoi ?', 'הלוחות נדחפים זה אל זה. איזה מהם יורד? למה?'),
    p < 0.5 ? t(lang, 'The ocean plate is heavier. It slides under the land plate.', 'La plaque de l’océan est plus lourde. Elle glisse sous l’autre.', 'הלוח של האוקיינוס כבד יותר. הוא מחליק מתחת ללוח השני.')
      : p < 0.76 ? t(lang, 'Deep down it is very hot. Rock melts.', 'En bas, il fait très chaud. La roche fond.', 'עמוק למטה חם מאוד. סלע נמס.')
        : t(lang, 'The hot liquid rock rises. It makes a volcano!', 'La roche chaude et liquide monte. Elle fait un volcan !', 'הסלע החם והנוזלי עולה. הוא יוצר הר געש!'),
    t(lang, 'The plates pull apart, under the sea. What will fill the gap?', 'Sous la mer, les plaques s’écartent. Qu’est-ce qui va remplir le trou ?', 'מתחת לים, הלוחות מתרחקים. מה ימלא את הרווח?'),
    p < 0.24 ? t(lang, 'The rock cracks.', 'La roche se casse.', 'הסלע נסדק.')
      : p < 0.62 ? t(lang, 'Hot liquid rock comes up from the mantle.', 'De la roche chaude et liquide monte du manteau.', 'סלע חם ונוזלי עולה מהמעטפת.')
        : t(lang, 'It gets cold and hard. This is new crust!', 'Elle devient froide et dure. C’est de la nouvelle croûte !', 'הוא מתקרר ומתקשה. זה קרום חדש!'),
    t(lang, 'The plates slide past each other. Look at the road. What will happen?', 'Les plaques glissent côte à côte. Regarde la route. Et ensuite ?', 'הלוחות מחליקים זה לצד זה. הסתכלו על הכביש. מה יקרה?'),
    s < JUMP ? t(lang, 'The rock is rough. The plates stick…', 'La roche est rugueuse. Les plaques se bloquent…', 'הסלע מחוספס. הלוחות נתקעים…')
      : t(lang, 'A sudden jump! The ground shakes: an earthquake.', 'Un saut soudain ! Le sol tremble : un tremblement de terre.', 'קפיצה פתאומית! האדמה רועדת: רעידת אדמה.'),
    t(lang, 'Show each one with your two hands.', 'Montre chacun avec tes deux mains.', 'הראו כל אחד עם שתי הידיים.'),
  ][k]
  const next = [
    t(lang, 'Push together', 'Pousse', 'דחפו'), t(lang, 'Next: apart', 'Suivant', 'הבא: זה מזה'),
    t(lang, 'Pull apart', 'Écarte', 'הרחיקו'), t(lang, 'Next: past', 'Suivant', 'הבא: זה לצד זה'),
    t(lang, 'Slide past', 'Fais glisser', 'החליקו'), t(lang, 'All three', 'Les trois', 'כל השלושה'),
  ][Math.min(k, 5)]
  const pic = k < 2 ? together(p, s) : k < 4 ? apart(p, s) : slide(s)
  const tags = k === 0 || k === 1
    ? [[272, 253, 'start', t(lang, 'ocean plate', 'plaque de l’océan', 'לוח האוקיינוס')], [1452, 280, 'end', t(lang, 'land plate', 'plaque de la terre', 'לוח היבשה')]]
    : []

  return (
    <Stage lang={lang} big={big} k={k} last={6} next={next} go={go}>
      {k < 6 && (
        <g>
          <Frame svg={pic} />
          <Pill lang={lang} text={`${Math.floor(k / 2) + 1}  ${names[Math.floor(k / 2)]}`} x={46} y={356} w={270} size={36} color={KEY} />
          {tags.map(([x, y, edge, w]) => <text key={w} x={x} y={y} fontFamily={FONT} fontSize="30" fontWeight="900" fill="#ffffff" stroke="#4b3524" strokeWidth="7" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, edge)}>{w}</text>)}
        </g>
      )}
      {k === 6 && [[together(1, 3), 640], [apart(0.8, 3), 406], [slide(9, { w: 640, road: 290, trees: 900, home: 150, front: 900, arrows: false }), 0]].map(([svg, vx], i) => (
        <g key={i}>
          <Frame svg={svg} x={24 + i * 492} y={16} w={468} h={300} vx={vx} vy={0} vw={640} vh={H} />
          <text x={258 + i * 492} y={364} fontFamily={FONT} fontSize={fit(names[i], 440, 46)} fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{names[i]}</text>
          <text x={258 + i * 492} y={410} fontFamily={FONT} fontSize="32" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{[
            t(lang, 'a volcano', 'un volcan', 'הר געש'), t(lang, 'new crust', 'de la nouvelle croûte', 'קרום חדש'), t(lang, 'an earthquake', 'un tremblement de terre', 'רעידת אדמה'),
          ][i]}</text>
        </g>
      ))}
      <Say lang={lang} text={line} color={INK} />
    </Stage>
  )
}
