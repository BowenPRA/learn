// content/y7-science/U06_4/ways.jsx
// THREE WAYS TO MOVE — the book's table (pages 217–218) as three moving pictures, a full page. For
// each one the class says what will happen, then it runs:
//   0 / 1  TOGETHER  the ocean plate goes under the land plate; deep down rock melts; the
//                    molten rock rises and makes a volcano
//   2 / 3  APART     a crack; molten rock comes up, gets hard: new crust
//   4 / 5  PAST      stuck, stuck … then a sudden jump: an earthquake (the land of slide 20)
//   6      the three side by side: what can happen here? Three slots
//
// THE SCIENCE IN SHORT WORDS. The slab does not melt like ice: water from it makes the hot
// mantle above it melt (plan.js). The picture shows the melt above the slab, where it is.
// Earthquakes happen at all three kinds; fold mountains come on slides 9 and 10.
import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { MapPage } from '../U06_3/bits.jsx'
import { FONT } from '../U06_3/art.js'
import { t, say, svgText } from './words.js'
import { Cut, Trio } from './parts.jsx'
import { together, apart } from './cuts.js'
import { land } from './slipland.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

const LONG = [0, 9, 0, 8, 0, 6.4, 0]
const GAP = 3.4 // seconds into PAST when it lets go
/** The land from above, s seconds into sliding past. */
const slide = (s) => land({ u: 65 * ramp(s, 0.3, GAP), s: 65 * ease(s, GAP, GAP + 0.22), shake: s > GAP ? Math.max(0, 1 - (s - GAP) / 2.6) : 0, time: s, dust: s > GAP ? Math.max(0, 1 - (s - GAP) / 2.8) : 0 })
const Small = ({ svg, view }) => <Cut svg={svg} view={view} />
const word = (lang, x, y, edge, w) => <text key={w} x={x} y={y} fontFamily={FONT} fontSize="36" fontWeight="900" fill="#ffffff" stroke="#4b3524" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, edge)}>{w}</text>

/** Slide 7's picture: the end of TOGETHER, close up. */
export function Subduction({ lang = 'en' }) {
  return (
    <Cut svg={together(1, 3, false)} view={[560, -62, 650, 572]} narrow={[554, -90, 646, 660]} label={t(lang, 'The ocean plate slides under the land plate and goes down into the mantle; a volcano above it', 'La plaque de l’océan glisse sous la plaque de la terre et descend dans le manteau, avec un volcan au-dessus', 'הלוח של האוקיינוס מחליק מתחת ללוח היבשה ויורד לתוך המעטפת, ומעליו הר געש')}>
      {word(lang, 566, 241, 'start', t(lang, 'ocean plate', 'plaque de l’océan', 'לוח האוקיינוס'))}
      {word(lang, 1188, 205, 'end', t(lang, 'land plate', 'plaque de la terre', 'לוח היבשה'))}
      {word(lang, 600, 400, 'start', t(lang, 'mantle', 'manteau', 'מעטפת'))}
    </Cut>
  )
}

export function ThreeWays({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [open, setOpen] = useState([])
  const [s, run, jump] = useRun()
  const go = (n) => { setK(n); if (LONG[n]) run(LONG[n]); else jump(0) }
  const broke = k === 5 && s > GAP && s < LONG[5]
  useEffect(() => { if (broke) rumble(2.4, 0.8) }, [broke])
  useEffect(() => () => quiet(), [])

  const p = LONG[k] ? s / LONG[k] : 0
  const running = LONG[k] > 0 && p < 1
  const names = [t(lang, 'together', 'se poussent', 'זה אל זה'), t(lang, 'apart', 's’écartent', 'זה מזה'), t(lang, 'past', 'glissent', 'זה לצד זה')]
  const prompt = [
    t(lang, 'Two plates push together. Which one will go down?', 'Deux plaques se poussent. Laquelle va descendre ?', 'שני לוחות נדחפים זה אל זה. איזה מהם ירד?'),
    p < 0.5 ? t(lang, 'The ocean plate! It is heavier, so it slides under.', 'La plaque de l’océan ! Elle est plus lourde, alors elle glisse dessous.', 'הלוח של האוקיינוס! הוא כבד יותר, ולכן הוא מחליק מתחת.')
      : p < 0.76 ? t(lang, 'Deep down it is very hot. Rock melts.', 'En bas, il fait très chaud. La roche fond.', 'עמוק למטה חם מאוד. סלע נמס.')
        : t(lang, 'The molten rock rises. It makes a volcano!', 'La roche en fusion monte. Elle fait un volcan !', 'הסלע המותך עולה. הוא יוצר הר געש!'),
    t(lang, 'Two plates pull apart under the sea. What will fill the gap?', 'Sous la mer, deux plaques s’écartent. Qu’est-ce qui va remplir le trou ?', 'מתחת לים, שני לוחות מתרחקים. מה ימלא את הרווח?'),
    p < 0.24 ? t(lang, 'The rock cracks.', 'La roche se casse.', 'הסלע נסדק.')
      : p < 0.62 ? t(lang, 'Molten rock comes up from the mantle.', 'De la roche en fusion monte du manteau.', 'סלע מותך עולה מהמעטפת.')
        : t(lang, 'It gets cold and hard. This is new crust!', 'Elle devient froide et dure. C’est de la nouvelle croûte !', 'הוא מתקרר ומתקשה. זה קרום חדש!'),
    t(lang, 'Two plates slide past each other. What will happen to the road?', 'Deux plaques glissent côte à côte. Que va-t-il arriver à la route ?', 'שני לוחות מחליקים זה לצד זה. מה יקרה לכביש?'),
    s < GAP ? t(lang, 'The rock is rough. The plates stick…', 'La roche est rugueuse. Les plaques se bloquent…', 'הסלע מחוספס. הלוחות נתקעים…')
      : t(lang, 'A sudden jump! The ground shakes: an earthquake.', 'Un saut soudain ! Le sol tremble : un tremblement de terre.', 'קפיצה פתאומית! האדמה רועדת: רעידת אדמה.'),
    t(lang, 'What can happen here? Show each one with your hands.', 'Que peut-il se passer ici ? Montre chacun avec tes mains.', 'מה יכול לקרות כאן? הראו כל אחד עם הידיים.'),
  ][k]
  const next = [
    t(lang, 'Push together', 'Pousser', 'דוחפים'), t(lang, 'Next', 'Suivant', 'הבא'),
    t(lang, 'Pull apart', 'Écarter', 'מרחיקים'), t(lang, 'Next', 'Suivant', 'הבא'),
    t(lang, 'Slide past', 'Faire glisser', 'מחליקים'), t(lang, 'All three', 'Les trois', 'כל השלושה'),
  ][k]
  const n = Math.floor(k / 2)
  const items = [
    { pic: <Small svg={together(1, 3, false)} view={[640, -30, 640, 440]} />, name: names[0], a: t(lang, 'A volcano or mountains', 'Un volcan ou des montagnes', 'הר געש או הרים') },
    { pic: <Small svg={apart(0.8, 3, false)} view={[406, -10, 640, 440]} />, name: names[1], a: t(lang, 'New crust, volcanoes under the sea', 'Nouvelle croûte, volcans sous la mer', 'קרום חדש, הרי געש מתחת לים') },
    { pic: <Small svg={slide(9)} view={[520, 210, 640, 440]} />, name: names[2], a: t(lang, 'An earthquake', 'Un tremblement de terre', 'רעידת אדמה') },
  ]

  return (
    <MapPage lang={lang} big={big} className="bg-[#14283a]" still={k === 6}
      eyebrow={t(lang, 'Say it first · pages 217 and 218', 'Dis-le d’abord · pages 217 et 218', 'אמרו קודם · עמודים 217 ו-218')}
      title={t(lang, 'Three Ways to Move', 'Trois façons de bouger', 'שלוש דרכים לזוז')}
      prompt={prompt}
      again={<Again lang={lang} dark onClick={() => { go(0); setOpen([]); quiet() }} disabled={k === 0} />}
      action={k < 6 && <Btn big={big} tone="orange" icon={ChevronRight} disabled={running} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>}
    >
      {k < 2 && (
        <Cut svg={together(p, s, false)} view={[0, -170, 1452, 698]} narrow={[660, -170, 470, 698]} label={t(lang, 'An ocean plate and a land plate, cut in half', 'Une plaque de l’océan et une plaque de la terre, en coupe', 'לוח אוקייני ולוח יבשתי, בחתך')}>
          <g className="max-sm:hidden">{word(lang, 236, 239, 'start', t(lang, 'ocean plate', 'plaque de l’océan', 'לוח האוקיינוס'))}{word(lang, 1420, 268, 'end', t(lang, 'land plate', 'plaque de la terre', 'לוח היבשה'))}</g>
        </Cut>
      )}
      {(k === 2 || k === 3) && <Cut svg={apart(p, s, false)} view={[0, -170, 1452, 698]} narrow={[491, -170, 470, 698]} label={t(lang, 'Two plates under the sea, cut in half', 'Deux plaques sous la mer, en coupe', 'שני לוחות מתחת לים, בחתך')} />}
      {(k === 4 || k === 5) && <Cut svg={slide(s)} view={[0, 0, 1600, 780]} narrow={[560, 0, 520, 780]} label={t(lang, 'Fields and a road from above, on two plates', 'Des champs et une route vus d’en haut, sur deux plaques', 'שדות וכביש מלמעלה, על שני לוחות')} />}
      {k < 6 && <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/60 to-transparent" />}
      {k < 6 && <div dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-[4%] left-[3.4%] flex items-center gap-[0.5em] rounded-2xl bg-white px-[0.7em] py-[0.25em] font-black text-slate-900 shadow-xl text-[clamp(1.2rem,min(2.8vw,5vh),3.6rem)] short:!text-lg"><span className="text-[#c25e12]">{n + 1}</span>{names[n]}</div>}
      {k === 6 && <div className="absolute inset-x-[3.4%] inset-y-0"><Trio dark items={items} open={open} flip={(i) => setOpen((o) => (o.includes(i) ? o.filter((v) => v !== i) : [...o, i]))} lang={lang} big={big} /></div>}
    </MapPage>
  )
}
