// content/y7-science/U06_3/photos.jsx
// Full-page slides with a photo or a map behind the question:
//
//   Swimmer      Mesosaurus: how did one animal get to Brazil and to South Africa? A small globe
//                shows the two places and the sea between them; with the answer the sea closes
//   BelieveHim   did most scientists believe Wegener? A vote, over a photo from his 1912 journey
//   WhichPlate   the plate map (page 214): find Vietnam, name the plate; it lights up in green
//   Evidence     slide 13's picture frame: the three clues, each a picture
//   HowFar       4 cm a year: in 12 years, and in 100 million years
import { useEffect, useState } from 'react'
import { Check, X, Hand } from 'lucide-react'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { t, pick3, svgText } from './words.js'
import { FONT, arrow } from './art.js'
import { PLATES, HOI_AN } from './world.js'
import { EURASIA } from './eurasia.js'
import { ortho, relative, spot, turn } from './geo.js'
import { useGlide } from './glide.js'
import { LandMap } from './landmap.jsx'
import { MapPage, Pic, Pin, Tag } from './bits.jsx'
import { SHADOW } from '../U06_2/look.js'
import fossilPic from './images/mesosaurus.jpg'
import wholePic from './images/mesosaurus-whole.jpg'
import wegenerPic from './images/wegener-1912.jpg'
import earthPic from './images/earth.jpg'
import shapesPic from './images/clue-shapes.jpg'
import rocksPic from './images/clue-rocks.jpg'

/** A choice on a photo: the letter, the words. The right one turns green, a wrong one is crossed out. */
function Pill({ state, letter, onClick, children, lang, icon: Icon, flip, small }) {
  const right = state === 'right'
  return (
    <button type="button" data-state={state} onClick={onClick}
      className={`flex items-center gap-[0.55em] rounded-2xl border-[4px] py-[0.32em] pe-[0.9em] ps-[0.4em] text-start font-black leading-tight shadow-2xl transition-all duration-300 ${small ? 'text-[clamp(1.05rem,min(2vw,3.6vh),2.5rem)] short:!text-base' : 'text-[clamp(1.1rem,min(2.5vw,4.4vh),3.1rem)] short:!text-lg'} ${right ? 'scale-105 border-white bg-[#3d7a1c] text-white' : 'border-transparent bg-white text-slate-900'} ${state === 'faded' || state === 'wrong' ? 'opacity-40' : ''}`}>
      <span className={`flex aspect-square w-[1.6em] shrink-0 items-center justify-center rounded-full ${right ? 'bg-white text-[#3d7a1c]' : 'bg-[#5c2483] text-white'}`}>
        {right ? <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : state === 'wrong' ? <X className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : letter}
      </span>
      {Icon && <Icon className={`h-[1.3em] w-[1.3em] shrink-0 ${right ? 'text-white' : 'text-[#5c2483]'} ${flip ? '-scale-x-100' : ''}`} strokeWidth={2.5} aria-hidden="true" />}
      <span dir={lang === 'he' ? 'rtl' : undefined}>{children}</span>
    </button>
  )
}

// Two real places: São Mateus do Sul, Brazil, and the Northern Cape, South Africa. Between them
// lie 6200 to 6400 km of sea. The push together is the one of slide 9.
const FIT = 140
const SEA = ortho(350, 262, 372, -14, -27)
const BRAZIL = spot(-50.4, -25.9), CAPE = spot(20, -30.5)
function TwoPlaces({ lang, joined }) {
  const [near, send] = useGlide(joined ? 1 : 0)
  useEffect(() => { send(joined ? 1 : 0, joined ? 2.6 : 0) }, [joined, send])
  const b = turn(relative('SAM', 'AFR', near * FIT), BRAZIL)
  const [bx, by] = SEA.dot(b), [cx, cy] = SEA.dot(CAPE)
  const way = Array.from({ length: 25 }, (_, i) => { const u = i / 24, v = b.map((n, k) => n * (1 - u) + CAPE[k] * u), l = Math.hypot(...v); return SEA.dot(v.map((n) => n / l)) })
  const dot = (x, y) => <circle cx={x} cy={y} r="17" fill="#ffd400" stroke="#07111c" strokeWidth="6" />
  const name = (x, y, words) => <text x={x} y={y} fontFamily={FONT} fontSize="42" fontWeight="900" fill="#ffd400" stroke="#07111c" strokeWidth="11" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'middle')}>{words}</text>
  return (
    <LandMap box={[700, 524]} fill cx={350} cy={262} r={372} ball={[-14, -27]} time={near * FIT} from="AFR" only={['SAM', 'AFR', 'MAD']} sea="#1d6fa3" deep="#0d3b63" out="#0d3b63" label={t(lang, 'A globe: the same fossil is in Brazil and in South Africa', 'Un globe : le même fossile est au Brésil et en Afrique du Sud', 'גלובוס: אותו מאובן נמצא בברזיל ובדרום אפריקה')}>
      {near > 0 && near < 1 ? null : <path d={`M ${way.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')}`} fill="none" stroke="#ffffff" strokeWidth="7" strokeDasharray={near ? undefined : '4 17'} strokeLinecap="round" />}
      {dot(bx, by)}{dot(cx, cy)}
      {near === 0 && <g>{name(bx + 4, by - 38, t(lang, 'Brazil', 'Brésil', 'ברזיל'))}{name(cx - 14, cy - 40, t(lang, 'South Africa', 'Afrique du Sud', 'דרום אפריקה'))}</g>}
      {near === 0 && <Tag x={(bx + cx) / 2 - 8} y={(by + cy) / 2 + 74} size={42} lang={lang} tone="dark">{t(lang, '6000 km of sea', '6000 km de mer', '\u20666000 km\u2069 של ים')}</Tag>}
    </LandMap>
  )
}

export function Swimmer({ lang = 'en' }) {
  const q = useChoice(1)
  const both = [
    ['It swam across the sea.', 'Il a traversé la mer.', 'היא שחתה בים.'],
    ['The land was joined.', 'Les terres étaient réunies.', 'היבשה הייתה מחוברת.'],
  ]
  return (
    <Page photo={wholePic} at="50% 30%" shade="bg-gradient-to-b from-black/60 via-transparent to-black/50" alt={t(lang, 'The fossil of a small reptile with a long tail and long thin teeth', 'Le fossile d’un petit reptile à longue queue et aux dents fines', 'מאובן של זוחל קטן עם זנב ארוך ושיניים דקות')}>
      <Heading lang={lang} eyebrow={t(lang, 'Clue 3 · vote with one hand', 'Indice 3 · vote avec une main', 'רמז 3 · הצביעו ביד אחת')} title={t(lang, 'The Swimmer', 'Le nageur', 'השחיין')} />
      <div className="absolute right-[3.4%] top-[4%] aspect-[700/524] h-[45%] overflow-hidden rounded-3xl border-[5px] border-white shadow-2xl max-sm:right-[3.4%] max-sm:top-[15%] max-sm:h-auto max-sm:w-[62%]"><TwoPlaces lang={lang} joined={q.open} /></div>
      <div className="absolute right-[3.4%] top-[52%] flex w-[31%] flex-col items-stretch gap-[1.6vh] max-sm:left-[3.4%] max-sm:top-[46%] max-sm:w-auto">
        {both.map((w, i) => <Pill small key={i} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} lang={lang} icon={Hand} flip={!i}>{pick3(lang, w)}</Pill>)}
      </div>
      <Foot again={<Again lang={lang} dark onClick={q.toggle} disabled={!q.open} />}>
        <div className="flex w-[74vw] max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
          <Card lang={lang}>{t(lang, 'These bones in very old rock are a fossil. The animal was 1 metre long. How did it get to both places?', 'Ces os dans une roche très ancienne sont un fossile. L’animal mesurait 1 mètre. Comment est-il arrivé aux deux endroits ?', 'העצמות האלה בסלע עתיק מאוד הן מאובן (fossil). החיה הייתה באורך מטר. איך היא הגיעה לשני המקומות?')}</Card>
          <Answer open={q.open} onToggle={q.toggle} lang={lang} big why={t(lang, 'It was too small to cross an ocean.', 'Il était trop petit pour traverser un océan.', 'היא הייתה קטנה מדי לחצות אוקיינוס.')}>
            {t(lang, 'B: the land was joined', 'B : les terres étaient réunies', 'תשובה B: היבשה הייתה מחוברת')}
          </Answer>
        </div>
      </Foot>
    </Page>
  )
}

export function BelieveHim({ lang = 'en' }) {
  const q = useChoice(1)
  const both = [['Yes', 'Oui', 'כן'], ['No', 'Non', 'לא']]
  return (
    <Page photo={wegenerPic} at="60% 40%" alt={t(lang, 'Alfred Wegener at his desk in a wooden hut in Greenland, 1912', 'Alfred Wegener à son bureau, dans une cabane au Groenland, 1912', 'אלפרד וגנר ליד השולחן בבקתת עץ בגרינלנד, 1912')}>
      <Heading lang={lang} eyebrow={t(lang, 'Wegener in Greenland · vote with one hand', 'Wegener au Groenland · vote avec une main', 'וגנר בגרינלנד · הצביעו ביד אחת')} title={t(lang, 'Did They Believe Him?', 'L’ont-ils cru ?', 'האם האמינו לו?')} />
      <div className="absolute right-[3.4%] top-[17%] flex flex-col items-stretch gap-[1.8vh]">
        {both.map((w, i) => <Pill key={i} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} lang={lang} icon={Hand} flip={!i}>{pick3(lang, w)}</Pill>)}
      </div>
      <Foot again={<Again lang={lang} dark onClick={q.toggle} disabled={!q.open} />}>
        <Ask lang={lang} open={q.open} onToggle={q.toggle}
          question={t(lang, 'He had three pieces of evidence. Did most scientists believe him?', 'Il avait trois preuves (evidence). La plupart des scientifiques l’ont-ils cru ?', 'היו לו שלוש ראיות (evidence). האם רוב המדענים האמינו לו?')}
          why={t(lang, 'He could not explain how the land moves. Can you?', 'Il ne pouvait pas expliquer comment la terre bouge. Et toi ?', 'הוא לא ידע להסביר איך היבשה זזה. ואתם?')}>
          {t(lang, 'No!', 'Non !', 'לא!')}
        </Ask>
      </Foot>
    </Page>
  )
}

// The whole Earth unrolled: 360° across 1600, from 84° north to 60° south.
const PX = 1600 / 360
const at = (lon, lat) => [(lon + 180) * PX, (84 - lat) * PX]
const line = (l) => { let d = ''; for (let i = 0; i < l.length; i += 2) { const [x, y] = at(Math.max(-180, Math.min(180, l[i] / 10)), l[i + 1] / 10); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}` } return d }
const EDGES = PLATES.map(line).join('')
const OURS = EURASIA.map((r) => `${line(r)}Z`).join('')

export function WhichPlate({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState(false)
  const flip = () => setOpen((v) => !v)
  const [hx, hy] = at(...HOI_AN)
  return (
    <MapPage lang={lang} big={big} still
      eyebrow={t(lang, 'Whiteboards · question 7, page 214', 'Ardoises · question 7, page 214', 'לוחות מחיקים · שאלה 7, עמוד 214')}
      title={t(lang, 'Which Plate Are We On?', 'Sur quelle plaque sommes-nous ?', 'על איזה לוח אנחנו?')}
      prompt={t(lang, 'Find Vietnam. What is the plate called? Look at page 214.', 'Trouve le Vietnam. Comment s’appelle la plaque ? Regarde page 214.', 'מצאו את וייטנאם. איך קוראים ללוח? הסתכלו בעמוד 214.')}
      again={<Again lang={lang} dark onClick={() => setOpen(false)} disabled={!open} />}
      action={<Answer open={open} onToggle={flip} lang={lang} big={big} small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, 'The same plate as China and France.', 'La même plaque que la Chine et la France.', 'אותו לוח של סין וצרפת.')}>{t(lang, 'The Eurasian plate', 'La plaque eurasienne', 'הלוח האירואסייתי')}</Answer>}
    >
      <svg viewBox="0 0 1600 640" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A satellite map of the world with the edges of the tectonic plates in red', 'Une carte satellite du monde avec les bords des plaques en rouge', 'מפת לוויין של העולם עם גבולות הלוחות באדום')}>
        <defs><clipPath id="m63-world"><rect width="1600" height="640" rx="18" /></clipPath></defs>
        <g clipPath="url(#m63-world)">
          <image href={earthPic} x="0" y={-6 * PX} width="1600" height="800" preserveAspectRatio="none" />
          {open && <g opacity="0.62" className="animate-in fade-in duration-700"><path d={OURS} fill="#6fd136" stroke="#6fd136" strokeWidth="2" strokeLinejoin="round" /></g>}
          <path d={EDGES} fill="none" stroke="#07111c" strokeOpacity="0.55" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
          <path d={EDGES} fill="none" stroke="#ff4133" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          {open && <Pin x={hx} y={hy} s={0.95} name={t(lang, 'Hội An', 'Hội An', 'הוי אן')} lang={lang} />}
        </g>
        <rect x="24" y="582" width={lang === 'fr' ? 330 : 296} height="42" rx="21" fill="#07111c" opacity="0.85" />
        <path d="M 46 603 H 104" stroke="#ff4133" strokeWidth="7" strokeLinecap="round" />
        <text x="120" y="613" fontFamily={FONT} fontSize="26" fontWeight="900" fill="#ffffff">{t(lang, 'edge of a plate', 'bord d’une plaque', 'גבול של לוח')}</text>
      </svg>
    </MapPage>
  )
}

export function HowFar({ lang = 'en' }) {
  const [open, setOpen] = useState([false, false])
  const flip = (k) => setOpen((o) => o.map((v, n) => (n === k ? !v : v)))
  const row = `whitespace-nowrap text-[1.22em] leading-[1.35] ${lang === 'he' ? 'text-right' : ''}`
  return (
    <Page className="bg-[#070d18]">
      <LandMap box={[1600, 900]} fill cx={1090} cy={470} r={620} ball={[-16, -4]} time={0} out="#070d18" label={t(lang, 'The Atlantic Ocean from space, between America and Africa', 'L’océan Atlantique vu de l’espace, entre l’Amérique et l’Afrique', 'האוקיינוס האטלנטי מהחלל, בין אמריקה לאפריקה')}>
        {open[1] && <Pic className="max-sm:hidden" svg={`${arrow(1040, 455, 890, 455, '#ffffff', 14, 42)}${arrow(1140, 455, 1290, 455, '#ffffff', 14, 42)}`} />}
        {open[1] && <g className="max-sm:hidden"><Tag x={1090} y={376} lang={lang} size={50}>{t(lang, 'an ocean!', 'un océan !', 'אוקיינוס!')}</Tag></g>}
      </LandMap>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      <Heading lang={lang} eyebrow={t(lang, 'Whiteboards · page 213', 'Ardoises · page 213', 'לוחות מחיקים · עמוד 213')} title={t(lang, 'How Far in Your Life?', 'Quelle distance dans ta vie ?', 'כמה רחוק בחיים שלכם?')} />
      <Foot again={<Again lang={lang} dark onClick={() => setOpen([false, false])} disabled={!open[0] && !open[1]} />}>
        <Card lang={lang} className="!text-[clamp(1rem,min(2.1vw,3.7vh),2.6rem)] !leading-[1.25]">
          <div className="text-[#c25e12]">{t(lang, 'The plates move about 4 cm every year.', 'Les plaques bougent d’environ 4 cm chaque année.', 'הלוחות זזים בערך 4 ס"מ בכל שנה.')}</div>
          <div className="mt-[0.3em]">{open[0] ? t(lang, 'You are 12: show it with your hands!', 'Tu as 12 ans : montre-le avec tes mains !', 'אתם בני 12: הראו את זה עם הידיים!') : t(lang, 'You are 12:', 'Tu as 12 ans :', 'אתם בני 12:')}</div>
          <div dir="ltr" className={row}>12 × 4 cm = <Blank open={open[0]} onToggle={() => flip(0)} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}>48 cm</Blank></div>
          <div className="mt-[0.3em]">{t(lang, 'In 1 million years: 40 km.', 'En 1 million d’années : 40 km.', 'במיליון שנה: 40 ק"מ.')}</div>
          <div className="mt-[0.3em]">{t(lang, 'In 100 million years:', 'En 100 millions d’années :', 'ב-100 מיליון שנה:')}</div>
          <div dir="ltr" className={row}>100 × 40 km = <Blank open={open[1]} onToggle={() => flip(1)} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}>4000 km</Blank></div>
        </Card>
      </Foot>
    </Page>
  )
}

const CLUES = [
  { src: shapesPic, name: ['1 the shapes fit', '1 les formes s’emboîtent', '1 הצורות מתאימות'] },
  { src: rocksPic, name: ['2 the rocks match', '2 les mêmes roches', '2 הסלעים זהים'] },
  { src: fossilPic, name: ['3 the fossils match', '3 les mêmes fossiles', '3 המאובנים זהים'], wide: true },
]
export function Evidence({ lang = 'en', isDisplayMode: big = false }) {
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-[1.15fr_1fr] gap-1.5">
      {CLUES.map((c) => (
        <div key={c.src} className={`relative min-h-0 overflow-hidden ${c.wide ? 'col-span-2' : ''}`}>
          <img src={c.src} alt={pick3(lang, c.name)} draggable={false} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-[3%] pb-[2%] pt-[7%] text-center">
            <span dir={lang === 'he' ? 'rtl' : undefined} className={`font-black text-white ${big ? 'text-[clamp(1.05rem,min(2.1vw,3.7vh),2.6rem)]' : 'text-xl'} short:!text-sm`} style={SHADOW}>{pick3(lang, c.name)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
