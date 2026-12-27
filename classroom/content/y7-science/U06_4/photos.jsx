// content/y7-science/U06_4/photos.jsx
// Slides whose picture is a photo:
//
//   SeaAnimals     slide 8   Everest fills the page: how did sea animals get up there? (no answer here)
//   MagmaLava      slide 16's picture: real lava on the surface, magma under the ground
//   Kinds          slide 18's picture: active, dormant, extinct, and the slot for Mr Bowen's sign
//   MountainVolcano slide 19  the two photos of the title again, three sentences with a blank
//   BrokenRoad     slide 22's picture: the road in California, with two arrows
//   NoVolcano      slide 26  the exit question, on Anak Krakatau
import { useState } from 'react'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { arrow } from '../U06_3/art.js'
import { t, pick3 } from './words.js'
import { TwoPeaks } from './cover.jsx'
import { Caption, Cut } from './parts.jsx'
import { volcano } from './volc.js'
import everestPic from './images/everest.jpg'
import krakatauPic from './images/krakatau.jpg'
import lavaPic from './images/lava.jpg'
import kiliPic from './images/kilimanjaro.jpg'
import bienHoPic from './images/bien-ho.jpg'
import roadPic from './images/road.jpg'

export function SeaAnimals({ lang = 'en' }) {
  return (
    <Page className="bg-[#13264a]">
      {/* the photo stands a little lower, its sky carried on above, so that the title does not hide the summit */}
      <img src={everestPic} alt={t(lang, 'The top of Mount Everest, rock and snow', 'Le sommet du mont Everest, roche et neige', 'פסגת הר האוורסט, סלע ושלג')} draggable={false} className="absolute inset-x-0 bottom-0 h-[83%] w-full object-cover" style={{ objectPosition: '56% 0%', maskImage: 'linear-gradient(to bottom, transparent 0%, #000 8%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 8%)' }} />
      <Heading lang={lang} eyebrow={t(lang, 'Tell your partner · Everest, 8849 metres high', 'Parle avec ton voisin · l’Everest, 8849 mètres', 'ספרו לחבר · האוורסט, גובה 8849 מטרים')} title={t(lang, 'How Did They Get There?', 'Comment sont-ils arrivés là ?', 'איך הם הגיעו לשם?')} />
      <Foot><Card lang={lang}>{t(lang, 'The rock at the top of Everest has fossils of sea animals in it. How did they get up there?', 'Dans la roche du sommet de l’Everest, il y a des fossiles d’animaux marins. Comment sont-ils arrivés là-haut ?', 'בסלע שבפסגת האוורסט יש מאובנים של בעלי חיים מהים. איך הם הגיעו לשם?')}</Card></Foot>
    </Page>
  )
}

const UNDER = volcano({ n: 1, t: 4.4, dust: false, sky: 'none' })
export function MagmaLava({ lang = 'en', isDisplayMode: big = false }) {
  return (
    <div className="absolute inset-0 grid grid-rows-[1.15fr_1fr] gap-1.5">
      <div className="relative min-h-0 overflow-hidden">
        <img src={lavaPic} alt={t(lang, 'Red lava shoots out of a crater', 'De la lave rouge jaillit d’un cratère', 'לבה אדומה פורצת מלוע')} draggable={false} className="h-full w-full object-cover" />
        <Caption lang={lang} big={big}>{t(lang, 'lava: on the surface', 'lave : à la surface', 'לבה: על פני האדמה')}</Caption>
      </div>
      <div className="relative min-h-0 overflow-hidden">
        <Cut svg={UNDER} view={[205, 205, 680, 275]} label={t(lang, 'A volcano cut in half: magma under the ground', 'Un volcan coupé en deux : du magma sous le sol', 'הר געש חתוך לשניים: מגמה מתחת לאדמה')} />
        <Caption lang={lang} big={big}>{t(lang, 'magma: under the ground', 'magma : sous le sol', 'מגמה: מתחת לאדמה')}</Caption>
      </div>
    </div>
  )
}

const KINDS = [
  { src: krakatauPic, at: '50% 37%', name: ['active: Anak Krakatau, Indonesia', 'actif : Anak Krakatau, Indonésie', 'פעיל: אנאק קרקטאו, אינדונזיה'] },
  { src: kiliPic, at: '80% 40%', name: ['dormant: Kilimanjaro, Africa', 'endormi : Kilimandjaro, Afrique', 'רדום: קילימנג׳רו, אפריקה'] },
  { src: bienHoPic, at: '50% 60%', name: ['extinct: Biển Hồ, Pleiku, a lake in a crater', 'éteint : Biển Hồ, Pleiku, un lac dans un cratère', 'כבוי: ביין הו, וייטנאם, אגם בתוך לוע'] },
]
export function Kinds({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="absolute inset-0 flex flex-col gap-1.5">
      {KINDS.map((k) => (
        <div key={k.src} className="relative min-h-0 flex-1 overflow-hidden">
          <img src={k.src} alt={pick3(lang, k.name)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: k.at }} />
          <Caption lang={lang} big={big} small>{pick3(lang, k.name)}</Caption>
        </div>
      ))}
      <div dir={lang === 'he' ? 'rtl' : undefined} className="grid shrink-0 grid-cols-2 items-center gap-3 px-3 pb-3 pt-1.5 short:pb-1.5">
        <div className={`text-center font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.05rem,min(2.1vw,3.7vh),2.6rem)]' : 'text-lg'} short:!text-sm`}>{t(lang, 'Mr Bowen’s sign should say:', 'Le panneau de M. Bowen devrait dire :', 'על השלט של מר בואן צריך לכתוב:')}</div>
        <Answer open={open} onToggle={() => setOpen((v) => !v)} label="" phone={t(lang, 'Mr Bowen’s sign', 'Le panneau de M. Bowen', 'השלט של מר בואן')} lang={lang} big={big} small why={t(lang, 'It was only asleep.', 'Il dormait, c’est tout.', 'הוא רק ישן.')}>{t(lang, 'Dormant', 'Dormant', 'רדום (dormant)')}</Answer>
      </div>
    </div>
  )
}

export function MountainVolcano({ lang = 'en' }) {
  const [open, setOpen] = useState([])
  const flip = (i) => setOpen((o) => (o.includes(i) ? o.filter((v) => v !== i) : [...o, i]))
  const gap = (i, words, phone) => <Blank open={open.includes(i)} onToggle={() => flip(i)} lang={lang} phone={phone}>{words}</Blank>
  const first = t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה'), second = t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה'), third = t(lang, 'Third answer', 'Troisième réponse', 'תשובה שלישית')
  return (
    <TwoPeaks lang={lang} names={false}>
      <Heading lang={lang} eyebrow={t(lang, 'Back to the starter · make your list better', 'Retour au début · améliore ta liste', 'בחזרה לפתיחה · שפרו את הרשימה')} title={t(lang, 'Same or Different?', 'Pareil ou différent ?', 'דומה או שונה?')} />
      <Foot again={<Again lang={lang} dark onClick={() => setOpen([])} disabled={!open.length} />}>
        <Card lang={lang} className={`${lang === 'fr' ? '!text-[clamp(1rem,min(2.15vw,3.8vh),2.7rem)]' : '!text-[clamp(1.05rem,min(2.5vw,4.4vh),3.1rem)]'} !leading-[1.65] short:!text-sm`}>
          {lang === 'fr' ? (
            <><div>Les deux sont en {gap(0, 'roche', first)}.</div><div>L’Everest a été {gap(1, 'poussé', second)} vers le haut, en plis.</div><div>La {gap(2, 'lave', third)} construit un volcan, couche par couche.</div></>
          ) : lang === 'he' ? (
            <><div>שניהם עשויים מ{gap(0, 'סלע', first)}.</div><div>האוורסט {gap(1, 'נדחף', second)} למעלה בקמטים.</div><div>ה{gap(2, 'לבה', third)} בונה הר געש, שכבה אחרי שכבה.</div></>
          ) : (
            <><div>Both are made of {gap(0, 'rock', first)}.</div><div>Everest was {gap(1, 'pushed up', second)} in folds.</div><div>A volcano is built by {gap(2, 'lava', third)}, layer by layer.</div></>
          )}
        </Card>
      </Foot>
    </TwoPeaks>
  )
}

/** The arrows are drawn in the photo's own pixels, so they stay on the road however it is cropped. */
export function BrokenRoad({ lang = 'en', isDisplayMode: big = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 973 566" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={t(lang, 'A road from above, broken by an earthquake: the two halves do not meet', 'Une route vue d’en haut, cassée par un tremblement de terre : les deux moitiés ne se touchent plus', 'כביש מלמעלה, שבור ברעידת אדמה: שני החצאים לא נפגשים')}>
        <image href={roadPic} width="973" height="566" />
        <g dangerouslySetInnerHTML={{ __html: arrow(500, 200, 660, 200, '#ffffff', 17, 50) + arrow(590, 442, 430, 442, '#ffffff', 17, 50) }} />
      </svg>
      <Caption lang={lang} big={big}>{t(lang, 'California, 2019: the ground moved 1 metre', 'Californie, 2019 : le sol a bougé de 1 mètre', 'קליפורניה, 2019: האדמה זזה מטר אחד')}</Caption>
    </div>
  )
}

export function NoVolcano({ lang = 'en' }) {
  const [open, setOpen] = useState(false)
  return (
    <Page photo={krakatauPic} at="50% 30%" alt={t(lang, 'Anak Krakatau, a volcano in Indonesia, at night', 'Anak Krakatau, un volcan d’Indonésie, la nuit', 'אנאק קרקטאו, הר געש באינדונזיה, בלילה')}>
      <Heading lang={lang} eyebrow={t(lang, 'Exit question · use the words plate boundary', 'Question de sortie · utilise limite de plaques', 'שאלת יציאה · השתמשו במילים גבול לוחות')} title={t(lang, 'No Volcano Today', 'Pas de volcan aujourd’hui', 'אין הר געש היום')} />
      <Foot again={<Again lang={lang} dark onClick={() => setOpen(false)} disabled={!open} />}>
        <Ask lang={lang} open={open} onToggle={() => setOpen((v) => !v)}
          question={t(lang, 'Indonesia has many active volcanoes. Why does no volcano erupt in Vietnam today?', 'L’Indonésie a beaucoup de volcans actifs. Pourquoi n’y a-t-il pas d’éruption au Vietnam aujourd’hui ?', 'באינדונזיה יש הרבה הרי געש פעילים. למה אף הר געש לא מתפרץ היום בווייטנאם?')}
          why={t(lang, 'In Indonesia, one plate goes under another: subduction.', 'En Indonésie, une plaque passe sous une autre : la subduction.', 'באינדונזיה לוח אחד יורד מתחת לאחר: הפחתה (subduction).')}>
          {t(lang, 'Vietnam is far from a plate boundary', 'Le Vietnam est loin d’une limite de plaques', 'וייטנאם רחוקה מגבול לוחות')}
        </Ask>
      </Foot>
    </Page>
  )
}
