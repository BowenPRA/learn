// content/y7-science/U06_3/game.jsx
// CRUST, MANTLE OR CORE? The whole class standing; a real photo fills the slide. Your body is the
// Earth, from the outside in (round 8: the whole Earth with a quarter cut out, true to scale, so
// that "the biggest part" can be seen): hands on your HEAD = crust, on your WAIST = mantle, on your KNEES =
// core. Everyone answers at once. Wrong? Sit down. Rounds 4 and 5 are the traps.
//   1 we live on it                    crust      2 iron and nickel               core
//   3 hot rock that flows slowly       mantle     4 the bottom of the 12 km hole  CRUST
//   5 the rock at the bottom of the sea CRUST      6 the hottest part              core
//   7 it is broken into plates         crust      8 the biggest part (about 84%)  mantle
import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Foot, Ask, Again } from '../U06_2/page.jsx'
import { t, say, pick3 } from './words.js'
import rockPic from './images/ganh-da-dia.jpg'
import ironPic from './images/iron-meteorite.jpg'
import mantlePic from './images/mantle-rock.jpg'
import lidPic from './images/kola.jpg'
import seaPic from './images/sea-floor.jpg'
import moltenPic from './images/molten-iron.jpg'
import crackPic from './images/thingvellir.jpg'
import earthPic from './images/earth-asia.jpg'

const ROUNDS = [
  { src: rockPic, a: 0, name: ['We live on it.', 'Nous vivons dessus.', 'אנחנו חיים עליו.'], why: ['It is the outside layer.', 'C’est la couche du dehors.', 'זו השכבה החיצונית.'] },
  { src: ironPic, a: 2, name: ['It is made of iron and nickel.', 'C’est fait de fer et de nickel.', 'עשוי מברזל ומניקל.'], why: ['The core is metal. The crust and the mantle are rock.', 'Le noyau est en métal. La croûte et le manteau sont en roche.', 'הליבה היא מתכת. הקרום והמעטפת הם סלע.'] },
  { src: mantlePic, a: 1, name: ['Hot rock that flows, very slowly.', 'De la roche chaude qui coule, très lentement.', 'סלע חם שזורם, לאט מאוד.'], why: ['It moves a few centimetres a year.', 'Il bouge de quelques centimètres par an.', 'היא זזה כמה סנטימטרים בשנה.'] },
  { src: lidPic, a: 0, name: ['The bottom of the 12 km hole.', 'Le fond du trou de 12 km.', 'התחתית של הבור של 12 ק"מ.'], why: ['Still the crust! It is about 35 km thick there.', 'Encore la croûte ! Elle fait environ 35 km là-bas.', 'עדיין הקרום! שם הוא בעובי של בערך 35 ק"מ.'] },
  { src: seaPic, a: 0, name: ['The rock at the bottom of the sea.', 'La roche au fond de la mer.', 'הסלע בקרקעית הים.'], why: ['There is crust under the oceans too.', 'Il y a aussi de la croûte sous les océans.', 'גם מתחת לאוקיינוסים יש קרום.'] },
  { src: moltenPic, a: 2, name: ['The hottest part of the Earth.', 'La partie la plus chaude de la Terre.', 'החלק הכי חם בכדור הארץ.'], why: ['About 5000 °C.', 'Environ 5000 °C.', 'בערך 5000 מעלות.'] },
  { src: crackPic, a: 0, name: ['It is broken into large plates.', 'C’est cassé en grandes plaques.', 'שבור ללוחות גדולים.'], why: ['Here in Iceland, two plates move apart.', 'Ici, en Islande, deux plaques s’écartent.', 'כאן באיסלנד, שני לוחות מתרחקים.'] },
  { cut: true, a: 1, name: ['The biggest part of the Earth.', 'La plus grande partie de la Terre.', 'החלק הכי גדול בכדור הארץ.'], why: ['More than three quarters of the Earth is mantle.', 'Plus des trois quarts de la Terre, c’est le manteau.', 'יותר משלושה רבעים מכדור הארץ הם מעטפת.'] },
]
const PARTS = [
  { bg: '#8a5a2b', name: ['Crust', 'Croûte', 'קרום'], how: ['hands on your head', 'mains sur la tête', 'ידיים על הראש'], body: 'M30 32V52M30 34L8 26L22 8M30 34L52 26L38 8M30 52L20 76M30 52L40 76' },
  { bg: '#c2391b', name: ['Mantle', 'Manteau', 'מעטפת'], how: ['hands on your waist', 'mains sur la taille', 'ידיים על המותניים'], body: 'M30 32V52M30 33L8 42L27 52M30 33L52 42L33 52M30 52L20 76M30 52L40 76' },
  { bg: '#946200', name: ['Core', 'Noyau', 'ליבה'], how: ['hands on your knees', 'mains sur les genoux', 'ידיים על הברכיים'], body: 'M30 32V50M30 34L10 46L18 60M30 34L50 46L42 60M30 50L16 60L20 76M30 50L44 60L40 76' },
]

/** Round 8: the real Earth, a quarter of it cut away. Grey, no names; with the answer the mantle gets its colour. */
function CutQuarter({ told, label }) {
  const q = (r) => `M 0 0 V ${-r} A ${r} ${r} 0 0 1 ${r} 0 Z`
  return (
    <div className="absolute left-[41%] top-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 max-sm:left-1/2 max-sm:top-[55%] max-sm:h-auto max-sm:w-[92%]">
      <img src={earthPic} alt={label} draggable={false} className="h-full w-full object-cover" style={{ clipPath: 'circle(48.6%)' }} />
      <svg viewBox="-103 -103 206 206" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="#07111c" strokeWidth="1.2" strokeLinejoin="round">
          <path d={q(100)} fill="#ffffff" />
          <path d={q(99.4)} fill={told ? '#d9502e' : '#667280'} className="transition-[fill] duration-500" />
          <path d={q(54.6)} fill="#98a3ae" />
          <path d={q(19.1)} fill="#ccd4db" />
        </g>
      </svg>
    </div>
  )
}

export function LayerGame({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const r = ROUNDS[n]
  const last = n === ROUNDS.length - 1
  return (
    <Page photo={r.src} at={r.at} alt="" className="bg-black">
      {r.cut && <CutQuarter told={told} label={t(lang, 'The Earth with a quarter cut out', 'La Terre avec un quart enlevé', 'כדור הארץ בלי רבע אחד')} />}
      <Heading lang={lang} eyebrow={t(lang, `A game · everyone stands · ${n + 1} of ${ROUNDS.length}`, `Un jeu · tout le monde debout · ${n + 1} sur ${ROUNDS.length}`, `משחק · כולם עומדים · ${n + 1} מתוך ${ROUNDS.length}`)} title={t(lang, 'Crust, Mantle or Core?', 'Croûte, manteau ou noyau ?', 'קרום, מעטפת או ליבה?')} />
      <div dir="ltr" className="absolute right-[3.4%] top-[21%] flex w-[29%] flex-col gap-[1.6vh] max-sm:top-[20%] max-sm:w-[62%]">
        {PARTS.map((p, i) => {
          const right = told && i === r.a
          return (
            <div key={i} className={`flex items-center gap-[0.6em] rounded-2xl px-[0.8em] py-[0.25em] font-black text-white shadow-2xl transition-all text-[clamp(1.1rem,min(2.4vw,4.2vh),3rem)] short:!text-base ${told && !right ? 'opacity-25' : ''} ${right ? 'scale-105 ring-[5px] ring-white' : ''}`} style={{ background: right ? '#3d7a1c' : p.bg }}>
              <svg viewBox="0 0 60 80" className="h-[2.2em] w-auto shrink-0" aria-hidden="true">
                <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><circle cx="30" cy="17" r="8" fill="#fff" stroke="none" /><path d={p.body} /></g>
              </svg>
              <span dir={rtl} className="min-w-0 flex-1 leading-[1.05]">
                <span className="block">{pick3(lang, p.name)}</span>
                <span className="block text-[0.56em] font-bold leading-[1.15]">{pick3(lang, p.how)}</span>
              </span>
              {right && <Check className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
            </div>
          )
        })}
      </div>
      <Foot
        button={told && !last && <Btn big tone="orange" icon={ChevronRight} onClick={() => { setN(n + 1); setTold(false) }}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => { setN(0); setTold(false) }} disabled={n === 0 && !told} />}
      >
        <Ask lang={lang} open={told} onToggle={() => setTold((v) => !v)} question={<span className="text-[1.25em]">{pick3(lang, r.name)}</span>} why={pick3(lang, r.why)}>
          {[t(lang, 'The crust', 'La croûte', 'הקרום'), t(lang, 'The mantle', 'Le manteau', 'המעטפת'), t(lang, 'The core', 'Le noyau', 'הליבה')][r.a]}
        </Ask>
      </Foot>
    </Page>
  )
}
