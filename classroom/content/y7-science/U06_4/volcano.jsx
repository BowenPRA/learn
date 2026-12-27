// content/y7-science/U06_4/volcano.jsx
// INSIDE A VOLCANO — a volcano cut in half (page 219), a full page. A vote first: does an eruption
// make it smaller (left hand) or bigger (right hand)?
//   0  the vote                     1  magma pushes up, the pressure grows
//   2  it erupts: ash, then lava; the vote is answered    3  again, and the magma finds a second way out
//   4  a third time; then: how many times did it erupt? The layers get their numbers
// Every eruption leaves one grey layer of ash and one dark layer of hard lava (volc.js).
import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { MapPage } from '../U06_3/bits.jsx'
import { FONT } from '../U06_3/art.js'
import { t, say } from './words.js'
import { Cut, Meter } from './parts.jsx'
import { Vote } from './map.jsx'
import { volcano, layerSpot, ERUPT } from './volc.js'
import { useRun, ease, ramp } from './run.js'
import { rumble, quiet } from './rumble.js'

const FILL = 3.2 // seconds for the pressure to build
const LONG = [0, FILL, ERUPT, FILL + ERUPT, FILL + ERUPT]

export function InsideVolcano({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(false)
  const [s, run, jump] = useRun()
  const go = (n) => { setK(n); run(LONG[n]) }
  const again = () => { setK(0); setOpen(false); jump(0); quiet() }

  // where we are: n finished eruptions, filling, or t seconds into the next one
  const wait = k >= 3 ? FILL : 0
  const n = [2, 2, 2, 3, 4][k]
  const filling = (k === 1 || k === 3 || k === 4) && s < FILL
  const f = ease(s, 0, FILL)
  const boom = k >= 2 && s >= wait
  const at = boom ? s - wait : null
  const over = boom && at >= ERUPT - 0.01
  const busy = k > 0 && s < LONG[k]
  useEffect(() => { if (boom && !over) rumble(4.2, 0.7) }, [boom, over])
  useEffect(() => () => quiet(), [])

  const level = filling ? 0.25 + 0.75 * f : k === 1 ? 1 : 0.25
  const press = filling ? 0.12 + 0.88 * f : k === 1 ? 1 : boom ? 0.12 + 0.88 * (1 - ramp(at, 0, 3.4)) : 0.12
  const side = k < 3 ? 0 : k === 3 ? ramp(s, FILL - 1.4, FILL) : 1
  const more = { side, sky: 'none' }
  const svg = over ? volcano({ n: n + 1, ...more }) : boom ? volcano({ n, t: at, ...more }) : volcano({ n, level, swell: filling ? f * f : k === 1 ? 0.5 : 0, time: s, ...more })

  const grow = t(lang, 'The magma pushes up. The pressure grows…', 'Le magma pousse vers le haut. La pression monte…', 'המגמה דוחפת למעלה. הלחץ עולה…')
  const prompt = [
    t(lang, 'This volcano will erupt. After that, will it be smaller or bigger?', 'Ce volcan va entrer en éruption. Après, sera-t-il plus petit ou plus grand ?', 'הר הגעש הזה עומד להתפרץ. אחר כך, הוא יהיה קטן יותר או גדול יותר?'),
    grow,
    over ? t(lang, 'Bigger! The ash and the lava get cold and hard: a new layer.', 'Plus grand ! La cendre et la lave deviennent dures : une nouvelle couche.', 'גדול יותר! האפר והלבה מתקררים ומתקשים: שכבה חדשה.')
      : at == null || at < 1.3 ? t(lang, 'It erupts!', 'Il entre en éruption !', 'הוא מתפרץ!') : at < 2.8 ? t(lang, 'Ash falls all over the volcano.', 'La cendre tombe sur tout le volcan.', 'אפר נופל על כל הר הגעש.') : t(lang, 'Lava runs down the sides.', 'La lave coule sur les côtés.', 'לבה זורמת במורד הצדדים.'),
    s < FILL ? grow : at < 5 ? t(lang, 'Look: the magma found a second way out!', 'Regarde : le magma a trouvé une deuxième sortie !', 'הסתכלו: המגמה מצאה יציאה שנייה!') : t(lang, 'Another layer. It is bigger again.', 'Encore une couche. Il est encore plus grand.', 'עוד שכבה. הוא שוב גדול יותר.'),
    s < FILL ? grow : over ? t(lang, 'How many times did it erupt? Count the dark layers.', 'Combien d’éruptions y a-t-il eu ? Compte les couches sombres.', 'כמה פעמים הוא התפרץ? ספרו את השכבות הכהות.') : t(lang, 'Watch the new layer.', 'Regarde la nouvelle couche.', 'הסתכלו על השכבה החדשה.'),
  ][k]
  const next = [t(lang, 'Add magma', 'Ajouter du magma', 'מוסיפים מגמה'), t(lang, 'Erupt!', 'Éruption !', 'התפרצות!'), t(lang, 'Again', 'Encore', 'עוד פעם'), t(lang, 'Again', 'Encore', 'עוד פעם'), ''][k]
  const vote = k < 2 || (k === 2 && !over) ? 'idle' : 'told'
  return (
    <MapPage lang={lang} big={big} className="bg-[#14283a]"
      eyebrow={t(lang, 'Vote with one hand · page 219', 'Vote avec une main · page 219', 'הצביעו ביד אחת · עמוד 219')}
      title={t(lang, 'Inside a Volcano', 'Dans un volcan', 'בתוך הר געש')}
      prompt={prompt} good={k === 2 && over}
      again={<Again lang={lang} dark onClick={again} disabled={k === 0} />}
      action={k === 4 && over
        ? <Answer open={open} onToggle={() => setOpen((v) => !v)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, '2 before we came, and 3 that we saw.', '2 avant notre arrivée, et 3 devant nous.', '2 לפני שבאנו, ו-3 שראינו.')}>{t(lang, '5 times', '5 fois', '5 פעמים')}</Answer>
        : <Btn big={big} tone="orange" icon={ChevronRight} disabled={busy || k === 4} onClick={() => go(k + 1)}>{say(lang, next || t(lang, 'Again', 'Encore', 'עוד פעם'))}</Btn>}
    >
      <Cut svg={svg} view={[-20, -122, 1115, 536]} narrow={[360, -122, 370, 536]} at="xMidYMax" label={t(lang, 'A volcano cut in half', 'Un volcan coupé en deux', 'הר געש חתוך לשניים')}>
        {open && [1, 2, 3, 4, 5].map((i) => {
          const [x, y] = layerSpot(i)
          return <g key={i}><circle cx={x} cy={y} r="14" fill="#3d7a1c" stroke="#ffffff" strokeWidth="3" /><text x={x} y={y + 7.5} fontFamily={FONT} fontSize="22" fontWeight="900" fill="#ffffff" textAnchor="middle">{i}</text></g>
        })}
      </Cut>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/55 to-transparent" />
      {k <= 2 && (
        <div className="absolute left-[3.4%] top-[27%] flex flex-col items-stretch gap-[1.6vh]">
          <Vote state={vote === 'told' ? 'faded' : 'idle'} letter="A" flip lang={lang}>{t(lang, 'smaller', 'plus petit', 'קטן יותר')}</Vote>
          <Vote state={vote === 'told' ? 'right' : 'idle'} letter="B" lang={lang}>{t(lang, 'bigger', 'plus grand', 'גדול יותר')}</Vote>
        </div>
      )}
      <Meter lang={lang} v={press} className="bottom-[5%] h-[62%] w-[17%] max-sm:h-[42%] max-sm:w-[22%]" />
    </MapPage>
  )
}
