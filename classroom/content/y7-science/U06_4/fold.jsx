// content/y7-science/U06_4/fold.jsx
// PUSH THE CLOTH — the book's Model A (page 221) with rock instead of cloth, a full page. Flat
// layers under the sea, a shell on the top one, a plate pushing from each side:
//   0  flat        1  small folds, still under the sea
//   2  the folds rise out of the sea        3  mountains with snow, the shell on top; now slide 8's
//      question again: how did sea animals get to the top of Everest?
//   4  the answer, in green                 5  real folded rock fills the page
//
// The layers keep their length and their area as they fold (cuts.js), so nothing appears or
// disappears: the rock only has less room.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { MapPage } from '../U06_3/bits.jsx'
import { INK, FONT } from '../U06_3/art.js'
import { t, say, svgText, fit } from './words.js'
import { Cut } from './parts.jsx'
import { folds, foldTop } from './cuts.js'
import { useRun, ease } from './run.js'
import foldsPic from './images/folds.jpg'

const STOP = [0, 0.32, 0.66, 1], GO = 4.5, AT = 1.5 / 3.5
/** A sea shell lying on the rock, its hinge down. */
const Shell = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -5 0 Q -30 -8 -27 -26 Q -14 -45 0 -45 Q 14 -45 27 -26 Q 30 -8 5 0 Z" fill="#ffd9c2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M 0 -2 V -42 M -3 -3 L -14 -39 M 3 -3 L 14 -39 M -4 -4 L -23 -30 M 4 -4 L 23 -30" stroke="#c9643a" strokeWidth="3" strokeLinecap="round" />
  </g>
)

export function PushTheCloth({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const go = (n) => { setK(n); if (n <= 3) run(GO) }
  const step = Math.min(k, 3)
  const p = k === 0 ? 0 : k > 3 ? 1 : STOP[k - 1] + (STOP[k] - STOP[k - 1]) * ease(s, 0, GO)
  const moving = k > 0 && k < 4 && s < GO
  const [x, y] = foldTop(p, AT)
  const shell = t(lang, 'shell', 'coquillage', 'צדף')
  const w = Math.max(110, shell.length * 21 + 30)
  const real = k === 5
  const prompt = [
    t(lang, 'Flat rock under the sea, and a shell. We push: what will the rock do?', 'De la roche plate sous la mer, et un coquillage. On pousse : que va faire la roche ?', 'סלע שטוח מתחת לים, ועליו צדף. דוחפים: מה יעשה הסלע?'),
    t(lang, 'The layers bend: they fold. Where will the shell go?', 'Les couches se plient. Où ira le coquillage ?', 'השכבות מתקמטות. לאן יגיע הצדף?'),
    t(lang, 'The folds come out of the sea. Where is the shell now?', 'Les plis sortent de la mer. Où est le coquillage ?', 'הקמטים יוצאים מהים. איפה הצדף עכשיו?'),
    moving ? t(lang, 'The folds go up and up…', 'Les plis montent encore…', 'הקמטים עולים ועולים…')
      : t(lang, 'So how did sea animals get to the top of Everest?', 'Alors, comment des animaux marins sont-ils arrivés en haut de l’Everest ?', 'אז איך הגיעו בעלי חיים מהים לפסגת האוורסט?'),
    t(lang, 'The rock was under the sea. Two plates pushed it up.', 'La roche était sous la mer. Deux plaques l’ont poussée vers le haut.', 'הסלע היה מתחת לים. שני לוחות דחפו אותו למעלה.'),
    t(lang, 'Real rock in England. Its layers were flat once!', 'De la vraie roche, en Angleterre. Avant, ses couches étaient plates !', 'סלע אמיתי באנגליה. פעם השכבות שלו היו שטוחות!'),
  ][k]
  return (
    <MapPage lang={lang} big={big} className="bg-[#14283a]"
      eyebrow={t(lang, 'Try it with a cloth · model A, page 221', 'Essaie avec un tissu · modèle A, page 221', 'נסו עם בד · מודל A, עמוד 221')}
      title={real ? t(lang, 'Folded Rock', 'De la roche pliée', 'סלע מקומט') : t(lang, 'Push the Cloth', 'Pousse le tissu', 'דחפו את הבד')}
      prompt={prompt} good={k === 4}
      again={<Again lang={lang} dark onClick={() => { setK(0); jump(0) }} disabled={k === 0} />}
      action={k === 3 && !moving
        ? <Answer open={false} onToggle={() => go(4)} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm">{t(lang, 'Two plates pushed it up', 'Deux plaques l’ont poussée', 'שני לוחות דחפו אותו')}</Answer>
        : <Btn big={big} tone="orange" icon={ChevronRight} disabled={moving || real} onClick={() => go(k + 1)}>{say(lang, k >= 4 ? t(lang, 'See real rock', 'Voir de la vraie roche', 'רואים סלע אמיתי') : t(lang, 'Push', 'Pousser', 'דוחפים'))}</Btn>}
    >
      <Cut svg={folds(p, { sky: false })} view={[0, -170, 1452, 698]} narrow={[491, -170, 470, 698]} label={t(lang, 'Layers of rock between two plates, with a shell on top', 'Des couches de roche entre deux plaques, avec un coquillage dessus', 'שכבות סלע בין שני לוחות, ועליהן צדף')}>
        <Shell x={x} y={y + 3} s={1.05} />
        <path d={`M ${x + 34} ${y - 26} H ${x + 62}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <rect x={x + 62} y={y - 54} width={w} height="54" rx="14" fill="#ffffff" stroke={INK} strokeWidth="3" />
        <text x={x + 62 + w / 2} y={y - 14} fontFamily={FONT} fontSize={fit(shell, w - 14, 37)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{shell}</text>
      </Cut>
      {real && <img src={foldsPic} alt={t(lang, 'A cliff of thin layers of rock, bent into sharp folds', 'Une falaise faite de fines couches de roche, pliées', 'מצוק של שכבות סלע דקות, מקומטות')} draggable={false} className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-700" />}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/60 to-transparent" />
      {step > 0 && k < 5 && <div dir={lang === 'he' ? 'rtl' : undefined} className="absolute right-[3.4%] top-[17%] rounded-2xl bg-white px-[0.8em] py-[0.25em] font-black text-slate-900 shadow-xl text-[clamp(0.95rem,min(1.9vw,3.4vh),2.4rem)] short:!text-sm">{t(lang, 'millions of years later', 'des millions d’années après', 'אחרי מיליוני שנים')}</div>}
    </MapPage>
  )
}
