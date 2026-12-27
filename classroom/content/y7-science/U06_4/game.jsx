// content/y7-science/U06_4/game.jsx
// TOGETHER, APART OR PAST? — the whole class standing, each hand a plate. A sentence; everyone moves
// their hands at once. Wrong? Sit down. The answer lands under the sentence, and behind it the
// plates move and fill the page.
//   1 you pull a bánh mì in two        apart     2 one plate goes under the other  together
//   3 two motorbikes pass and touch     past      4 new crust is made               apart
//   5 the highest mountains            TOGETHER  6 stick, then jump                past
//   7 an ocean gets smaller            TOGETHER  8 earthquakes but no volcanoes    PAST
// Rounds 5, 7 and 8 are the traps.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Foot, Ask, Again } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import { hands } from './art.js'
import { t, pick3, say } from './words.js'
import { Cut } from './parts.jsx'
import { together, apart, folds } from './cuts.js'
import { land } from './slipland.js'
import { useRun, ease, ramp } from './run.js'
import foldsPic from './images/folds.jpg'

const RUN = 6
const slide = (s) => land({ u: 65 * ramp(s, 0.2, 2.6), s: 65 * ease(s, 2.6, 2.85), shake: s > 2.6 ? Math.max(0, 1 - (s - 2.6) / 2.6) : 0, time: s, dust: s > 2.6 ? Math.max(0, 1 - (s - 2.6) / 2.8) : 0 })
// each picture is shown so that what moves is clear of the three cards on the right
const PLAY = {
  together: [(s) => together(s / RUN, s, false), [420, -104, 1032, 580], [700, -170, 380, 720]],
  apart: [(s) => apart(s / RUN, s, false), [210, -90, 1032, 580], [536, -170, 380, 720]],
  past: [slide, [120, 0, 1387, 780], [600, 0, 420, 780]],
  folds: [(s) => folds(ease(s, 0, RUN), { sky: false }), [260, -90, 1032, 580], [500, -170, 380, 720]],
}
const ROUNDS = [
  { a: 'apart', name: ['You pull a bánh mì in two.', 'Tu déchires un bánh mì en deux.', 'אתם מושכים בנה מי (כריך) לשניים.'], why: ['The two pieces move apart.', 'Les deux morceaux s’écartent.', 'שתי החתיכות מתרחקות זו מזו.'] },
  { a: 'together', name: ['One plate goes under the other.', 'Une plaque passe sous l’autre.', 'לוח אחד יורד מתחת לשני.'], why: ['They push together. This is subduction.', 'Elles se poussent. C’est la subduction.', 'הם נדחפים זה אל זה. זו הפחתה (subduction).'] },
  { a: 'past', name: ['Two motorbikes pass, and they touch.', 'Deux motos se croisent et se touchent.', 'שני אופנועים עוברים ונוגעים זה בזה.'], why: ['Side by side, they rub and stick.', 'Côte à côte, elles frottent et se bloquent.', 'זה לצד זה, הם מתחככים ונתקעים.'] },
  { a: 'apart', name: ['New crust is made under the sea.', 'De la nouvelle croûte se forme sous la mer.', 'קרום חדש נוצר מתחת לים.'], why: ['Molten rock comes up into the gap.', 'De la roche en fusion remplit le trou.', 'סלע מותך עולה וממלא את הרווח.'] },
  { a: 'together', pic: 'folds', name: ['The highest mountains in the world.', 'Les plus hautes montagnes du monde.', 'ההרים הגבוהים ביותר בעולם.'], why: ['The rock has less room, so it folds up.', 'La roche a moins de place, alors elle se plie.', 'לסלע יש פחות מקום, אז הוא מתקמט ועולה.'] },
  { a: 'past', name: ['They stick, then suddenly jump.', 'Elles se bloquent, puis elles sautent.', 'הם נתקעים, ואז קופצים פתאום.'], why: ['An earthquake!', 'Un tremblement de terre !', 'רעידת אדמה!'] },
  { a: 'together', name: ['An ocean gets smaller.', 'Un océan rétrécit.', 'אוקיינוס הולך וקטן.'], why: ['The ocean plate goes down, bit by bit.', 'La plaque de l’océan descend petit à petit.', 'הלוח של האוקיינוס יורד לאט לאט.'] },
  { a: 'past', name: ['Big earthquakes, but no volcanoes.', 'De grands tremblements, mais pas de volcans.', 'רעידות אדמה גדולות, אבל בלי הרי געש.'], why: ['No gap opens and nothing sinks, so no magma comes up.', 'Rien ne s’ouvre et rien ne descend : pas de magma.', 'שום דבר לא נפתח ולא יורד, אז אין מגמה.'] },
]
const WAYS = [
  { id: 'together', name: ['Together', 'Se poussent', 'זה אל זה'] },
  { id: 'apart', name: ['Apart', 'S’écartent', 'זה מזה'] },
  { id: 'past', name: ['Past', 'Glissent', 'זה לצד זה'] },
]

export function PlateGame({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const [s, run, jump] = useRun()
  const r = ROUNDS[n], last = n === ROUNDS.length - 1
  const [play, view, narrow] = PLAY[r.pic || r.a]
  const start = (i) => { setN(i); setTold(false); jump(0) }
  return (
    <Page photo={foldsPic} alt="" shade="bg-black/55" className="bg-black">
      {told && <div className="absolute inset-0 animate-in fade-in duration-500"><Cut svg={play(s)} view={view} narrow={narrow} /><div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-black/60 to-transparent" /></div>}
      <Heading lang={lang} eyebrow={t(lang, `A game · everyone stands · ${n + 1} of ${ROUNDS.length}`, `Un jeu · tout le monde debout · ${n + 1} sur ${ROUNDS.length}`, `משחק · כולם עומדים · ${n + 1} מתוך ${ROUNDS.length}`)} title={t(lang, 'Together, Apart or Past?', 'Se poussent, s’écartent ou glissent ?', 'זה אל זה, זה מזה או זה לצד זה?')} />
      <div className="absolute right-[3.4%] top-[16%] flex w-[25%] flex-col gap-[1.5vh] max-sm:top-[21%] max-sm:w-[58%] short:gap-1">
        <div dir={rtl} className="text-center font-black text-white text-[clamp(0.95rem,min(1.8vw,3.2vh),2.2rem)] short:!text-sm" style={{ ...SHADOW, opacity: told ? 0 : 1 }}>{t(lang, 'Move your hands!', 'Bouge tes mains !', 'הזיזו את הידיים!')}</div>
        {WAYS.map((p) => {
          const right = told && p.id === r.a
          return (
            <div key={p.id} className={`flex items-center gap-[0.5em] rounded-2xl py-[0.2em] pe-[0.6em] ps-[0.3em] font-black shadow-2xl transition-all text-[clamp(1.05rem,min(2.3vw,4.1vh),2.9rem)] short:!text-base ${right ? 'scale-105 bg-[#3d7a1c] text-white ring-[5px] ring-white' : 'bg-white text-slate-900'} ${told && !right ? 'opacity-0' : ''}`}>
              <svg viewBox="-200 -125 400 245" className="h-[3.1em] w-auto shrink-0 rounded-xl bg-white short:h-[2.3em]" aria-hidden="true" dangerouslySetInnerHTML={{ __html: hands(p.id, 0, p.id === 'past' ? -6 : 0, 0.98) }} />
              <span dir={rtl} className={`min-w-0 flex-1 leading-[1.05] ${lang === 'fr' ? 'text-[0.82em]' : ''}`}>{pick3(lang, p.name)}</span>
            </div>
          )
        })}
      </div>
      <Foot
        button={told && !last && <Btn big tone="orange" icon={ChevronRight} onClick={() => start(n + 1)}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => start(0)} disabled={n === 0 && !told} />}
      >
        <Ask lang={lang} open={told} onToggle={() => { if (told) jump(0); else run(RUN); setTold((v) => !v) }} question={<span className="text-[1.25em]">{pick3(lang, r.name)}</span>} why={pick3(lang, r.why)}>
          {pick3(lang, WAYS.find((p) => p.id === r.a).name)}
        </Ask>
      </Foot>
    </Page>
  )
}
