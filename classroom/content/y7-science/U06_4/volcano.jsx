// content/y7-science/U06_4/volcano.jsx
// INSIDE A VOLCANO — a volcano cut in half (page 219). It starts with a vote: does an
// eruption make it smaller (left hand) or bigger (right hand)?
//   0  the vote                     1  magma pushes up, the pressure grows
//   2  it erupts: ash, then lava    3  again, and the magma finds a second way out
//   4  a third time                 5  count the layers: 5, two from before we came
// Every eruption leaves one grey layer of ash and one dark layer of hard lava (volc.js).
import { useEffect, useState } from 'react'
import { INK, FONT, KEY, BLUE } from '../U06_3/art.js'
import { t, svgText, fit } from './words.js'
import { Stage, Say, Frame, Gauge } from './parts.jsx'
import { volcano, layerSpot, ERUPT, VW, VH } from './volc.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

// The voting hand of 3.1 and 4.1–6.3 (a right hand; flipped, a left one).
const HAND = '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'
const FILL = 3.2 // seconds for the pressure to build
const LONG = [0, FILL, ERUPT, FILL + ERUPT, FILL + ERUPT, 0.6]

export function InsideVolcano({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const go = (n) => { const on = n === k + 1; setK(n); if (on) run(LONG[n]); else jump(LONG[n]) }

  // where we are: n finished eruptions, filling, or t seconds into the next one
  const wait = k >= 3 ? FILL : 0
  const n = [2, 2, 2, 3, 4, 5][k]
  const filling = (k === 1 || k === 3 || k === 4) && s < FILL
  const f = ease(s, 0, FILL)
  const boom = k >= 2 && k <= 4 && s >= wait
  const at = boom ? s - wait : null
  const over = boom && at >= ERUPT - 0.01
  useEffect(() => { if (boom && !over) rumble(4.2, 0.7) }, [boom, over])
  useEffect(() => () => quiet(), [])

  const level = filling ? 0.25 + 0.75 * f : k === 1 ? 1 : 0.25
  const press = filling ? 0.12 + 0.88 * f : k === 1 ? 1 : boom ? 0.12 + 0.88 * (1 - ramp(at, 0, 3.4)) : 0.12
  const side = k < 3 ? 0 : k === 3 ? ramp(s, FILL - 1.4, FILL) : 1
  const svg = over ? volcano({ n: n + 1, side }) : boom ? volcano({ n, t: at, side }) : volcano({ n, level, side, swell: filling ? f * f : k === 1 ? 0.5 : 0, time: s })

  const grow = t(lang, 'The magma pushes up. The pressure grows…', 'Le magma pousse vers le haut. La pression monte…', 'המגמה דוחפת למעלה. הלחץ עולה…')
  const ends = t(lang, 'The ash and the lava get cold and hard. A new layer!', 'La cendre et la lave deviennent froides et dures. Une nouvelle couche !', 'האפר והלבה מתקררים ומתקשים. שכבה חדשה!')
  const line = [
    t(lang, 'This volcano will erupt. After that, will it be smaller or bigger?', 'Ce volcan va entrer en éruption. Après, sera-t-il plus petit ou plus grand ?', 'הר הגעש הזה עומד להתפרץ. אחר כך, הוא יהיה קטן יותר או גדול יותר?'),
    grow,
    !boom || at < 1.3 ? t(lang, 'It erupts!', 'Il entre en éruption !', 'הוא מתפרץ!') : at < 2.8 ? t(lang, 'Ash falls all over the volcano.', 'La cendre tombe sur tout le volcan.', 'אפר נופל על כל הר הגעש.') : at < 6.2 ? t(lang, 'Lava runs down the sides.', 'La lave coule sur les côtés.', 'לבה זורמת במורד הצדדים.') : ends,
    s < FILL ? grow : at < 5 ? t(lang, 'Look: the magma found a second way out!', 'Regarde : le magma a trouvé une deuxième sortie !', 'הסתכלו: המגמה מצאה יציאה שנייה!') : t(lang, 'Another layer. It is bigger again.', 'Encore une couche. Il est encore plus grand.', 'עוד שכבה. הוא שוב גדול יותר.'),
    s < FILL ? grow : over ? t(lang, 'Count the dark layers. How many times did this volcano erupt?', 'Compte les couches sombres. Combien d’éruptions y a-t-il eu ?', 'ספרו את השכבות הכהות. כמה פעמים התפרץ הר הגעש?') : t(lang, 'Watch the new layer.', 'Regarde la nouvelle couche.', 'הסתכלו על השכבה החדשה.'),
    t(lang, 'Five times: 2 before we came, and 3 that we saw!', 'Cinq fois : 2 avant notre arrivée, et 3 devant nous !', 'חמש פעמים: 2 לפני שבאנו, ו-3 שראינו!'),
  ][k]
  const next = [
    t(lang, 'Add magma', 'Ajoute du magma', 'הוסיפו מגמה'), t(lang, 'Erupt!', 'Éruption !', 'התפרצות!'),
    t(lang, 'Again', 'Encore', 'עוד פעם'), t(lang, 'Again', 'Encore', 'עוד פעם'), t(lang, 'Count them', 'Compte', 'ספרו'),
  ][Math.min(k, 4)]
  return (
    <Stage lang={lang} big={big} k={k} last={5} next={next} go={go}>
      <Frame svg={svg} x={24} y={16} w={VW} h={VH}>
        {k === 0 && [[70, BLUE, false, t(lang, 'smaller', 'plus petit', 'קטן יותר')], [700, KEY, true, t(lang, 'bigger', 'plus grand', 'גדול יותר')]].map(([x, color, right, word]) => (
          <g key={x}>
            <rect x={x} y="26" width="320" height="116" rx="18" fill="#ffffff" stroke={color} strokeWidth="5" />
            <g transform={right ? `translate(${x + 206} 36) scale(4)` : `translate(${x + 114} 36) scale(-4 4)`} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: HAND }} />
            <text x={x + (right ? 104 : 212)} y="98" fontFamily={FONT} fontSize={fit(word, 180, 42)} fontWeight="900" fill={color} {...svgText(lang, 'middle')}>{word}</text>
          </g>
        ))}
        {k === 5 && [1, 2, 3, 4, 5].map((i) => {
          const [x, y] = layerSpot(i)
          return <g key={i} opacity={ramp(s, 0, 0.5)}><circle cx={x} cy={y} r="15" fill="#ffffff" stroke={INK} strokeWidth="3" /><text x={x} y={y + 8} fontFamily={FONT} fontSize="23" fontWeight="900" fill={KEY} textAnchor="middle">{i}</text></g>
        })}
      </Frame>
      <Gauge lang={lang} x={1247} y={44} h={296} v={press} />
      <Say lang={lang} text={line} color={k === 5 ? '#3d731c' : INK} />
    </Stage>
  )
}
