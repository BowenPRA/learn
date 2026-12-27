// content/y7-science/U06_5/months.jsx
// WHY NOT EVERY MONTH? (slide 17), a full page: the Moon goes round and round its tilted path. At
// every new Moon it is between the Sun and the Earth, but does its shadow hit us? The class calls
// "miss!" or "hit!" before each press, and the answer turns green in that month's box.
//   0  just before the new Moon of March 2027
//   1  8 March: miss    2  7 April: miss    3  May, June, July: miss, miss, miss
//   4  2 August: hit (the total solar eclipse over Spain, North Africa and Egypt). Then: why not
//      in the other months?
//
// THE HEIGHTS ARE REAL: how far the Moon is above the line from the Earth to the Sun at each
// new Moon of 2027 (Vietnam dates), from Meeus's formulas for the Moon (handoff notes and
// plan.js): 2.4, 4.3, 5.0, 4.3, 2.6 and 0.2 degrees. The path tilts by 5.1 degrees, drawn
// 5 times bigger, and the picture says so. The path keeps its direction among the stars
// while the Earth goes round the Sun, so beside the Sun it slowly turns: that is why the
// shadow comes back to us about every six months.
import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Card, Foot, Again } from '../U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { usePhone } from '../U06_3/phone.js'
import { stars } from './art.js'
import { t, pick3, say } from './words.js'
import { ease, shadowOf } from './sky.js'
import { useSteps, along } from './glide.js'
import { NotToScale, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'

const RAD = Math.PI / 180
const SUNB = { x: 90, y: 188, r: 62 }, EARTH = { x: 1090, y: 188, r: 50 }, R = 280, MOON = 16
const TILT = 5.14 * 5, UP = 6 * RAD
const NODE = [28.3, 59.2, 89.5, 119.3, 148.9, 178.4] // the Sun's angle from the path's crossing point, at each new Moon
const STARS = stars(0, 0, 1500, 370, 110, 3)
const CARDS = [['8 March', '8 mars', '8 במרץ'], ['7 April', '7 avril', '7 באפריל'], ['6 May', '6 mai', '6 במאי'], ['5 June', '5 juin', '5 ביוני'], ['4 July', '4 juillet', '4 ביולי'], ['2 August', '2 août', '2 באוגוסט']]

const nodeAt = (m) => { const i = Math.max(0, Math.min(4, Math.floor(m))); return NODE[i] + (NODE[i + 1] - NODE[i]) * (m - i) }
/** The Moon at `phi` degrees past new Moon, the path turned by `node`. `front`: nearer to us than the Earth. */
function place(phi, node) {
  const b = TILT * Math.sin((node + phi) * RAD) * RAD
  const z = R * Math.sin(b), h = R * Math.cos(b), deep = h * Math.sin(phi * RAD)
  return { x: EARTH.x - h * Math.cos(phi * RAD), y: EARTH.y - z * Math.cos(UP) + deep * Math.sin(UP), front: deep > 0 }
}

const LINE = shadowOf(SUNB, EARTH).darkPath(4000)

export function EveryMonth({ lang = 'en' }) {
  const phone = usePhone()
  const { k, s, still, go } = useSteps([0, 1.8, 3.6, 7.5, 4])
  const [told, setTold] = useState(false)
  const to = (n) => { setTold(false); go(n) }
  const m = along([-0.14, 0, 1, 4, 5], s)
  const node = nodeAt(m), moon = { ...place((m - Math.floor(m)) * 360, node), r: MOON }
  const ring = [[], []]
  for (let f = 0; f <= 360; f += 6) { const p = place(f, node); ring[f <= 180 ? 0 : 1].push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`); if (f === 180) ring[1].push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`) }
  const near = Math.abs(m - Math.round(m)), dark = ease(near, 0.05, 0.012)
  const sh = shadowOf(SUNB, moon)
  const done = Math.floor(m + 0.02) // the last new Moon that has passed
  const step = [
    { q: t(lang, 'The Moon’s path is tilted. Will its shadow hit the Earth? Call it: hit or miss!', 'Le chemin de la Lune est incliné. Son ombre va-t-elle toucher la Terre ? Crie : touché ou raté !', 'המסלול של הירח נטוי. האם הצל שלו יפגע בכדור הארץ? קראו: פגיעה או פספוס!'), next: t(lang, 'March', 'Mars', 'מרץ') },
    { q: t(lang, 'Miss! The shadow goes over the Earth. And in April?', 'Raté ! L’ombre passe au-dessus de la Terre. Et en avril ?', 'פספוס! הצל עובר מעל כדור הארץ. ומה באפריל?'), next: t(lang, 'April', 'Avril', 'אפריל') },
    { q: t(lang, 'Miss again! Now three more months. Count the hits.', 'Encore raté ! Encore trois mois. Compte les touchés.', 'שוב פספוס! עכשיו עוד שלושה חודשים. ספרו פגיעות.'), next: t(lang, 'May, June, July', 'Mai, juin, juillet', 'מאי, יוני, יולי') },
    { q: t(lang, 'No hits! And in August?', 'Zéro touché ! Et en août ?', 'אפס פגיעות! ומה באוגוסט?'), next: t(lang, 'August', 'Août', 'אוגוסט') },
    { q: t(lang, 'Hit! A part of Spain goes dark. Why not in the other months?', 'Touché ! Il fait noir dans une partie de l’Espagne. Pourquoi pas les autres mois ?', 'פגיעה! חלק מספרד מחשיך. למה לא בחודשים האחרים?'),
      a: t(lang, 'The shadow misses the Earth', 'L’ombre rate la Terre', 'הצל מפספס את כדור הארץ'),
      why: t(lang, 'The Moon’s path is tilted.', 'Le chemin de la Lune est incliné.', 'המסלול של הירח נטוי.') },
  ][k]
  const path = (pts) => `M ${pts.join(' L ')}`
  const ball = <Moon {...moon} />
  return (
    <Page className="bg-black">
      <div className="absolute inset-x-0 bottom-[44%] top-[15%] short:!bottom-[60%] max-sm:bottom-[56%] max-sm:top-[17%]">
        <svg viewBox={phone ? '700 0 640 370' : '0 0 1500 370'} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The Moon goes round the Earth on a tilted path', 'La Lune tourne autour de la Terre sur un chemin incliné', 'הירח מקיף את כדור הארץ במסלול נטוי')}>
          <Pic svg={STARS} />
          <Sunbeam sun={SUNB} wide={268} far={1500}>
            <path d={LINE} />
            {dark > 0 && <path d={sh.darkPath(4000)} opacity={dark} />}
          </Sunbeam>
          <path d={path(ring[1])} fill="none" stroke="#aebbe0" strokeWidth="4" strokeDasharray="4 10" strokeLinecap="round" />
          {!moon.front && ball}
          <Sun {...SUNB} glow={1.45} size={32} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
          <Earth {...EARTH} view="side">{done >= 5 && <ellipse cx={EARTH.x - EARTH.r + 6} cy={EARTH.y - 5} rx="9" ry="13" opacity={dark} />}</Earth>
          <path d={path(ring[0])} fill="none" stroke="#e2e9fb" strokeWidth="5" strokeDasharray="4 10" strokeLinecap="round" />
          {moon.front && ball}
          <Word lang={lang} x={moon.x - 26} y={moon.y + 10} anchor="end" edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
          <Word lang={lang} x={EARTH.x} y={EARTH.y + 90} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
        </svg>
      </div>
      <Heading lang={lang} eyebrow={t(lang, 'Hit or miss? · the year 2027 · page 225', 'Touché ou raté ? · année 2027 · page 225', 'פגיעה או פספוס? · שנת 2027 · עמוד 225')} title={t(lang, 'Why Not Every Month?', 'Pourquoi pas chaque mois ?', 'למה לא בכל חודש?')} />
      <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute right-[3.4%] top-[13%] text-end leading-tight max-sm:hidden"><NotToScale lang={lang} /><br /><span className="font-bold italic text-white/75 text-[clamp(0.75rem,1.5vw,1.85rem)] short:!text-[0.65rem]">{t(lang, 'the tilt is drawn 5 times too big', 'l’inclinaison est 5 fois trop grande', 'הנטייה מצוירת פי 5 יותר מדי')}</span></span>
      <div dir={lang === 'he' ? 'rtl' : undefined} className="absolute inset-x-[3.4%] bottom-[33%] grid grid-cols-6 gap-[1%] short:!bottom-[45%] max-sm:bottom-[38%] max-sm:grid-cols-3 max-sm:gap-1.5">
        {CARDS.map((c, i) => {
          const on = done >= i, hit = i === 5
          return (
            <div key={c[0]} className={`rounded-2xl border-[4px] px-1 py-[0.5vh] text-center font-black leading-[1.12] transition-colors duration-300 ${on ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : 'border-dashed border-white/45 bg-white/10 text-white'} ${on && hit ? 'ring-4 ring-white' : ''}`}>
              <div className="font-bold text-[clamp(0.8rem,1.55vw,1.95rem)] short:!text-xs">{pick3(lang, c)}</div>
              <div className="flex items-center justify-center gap-[0.25em] text-[clamp(1.05rem,2.2vw,2.8rem)] short:!text-base">{on ? <><Check className="h-[0.9em] w-[0.9em]" strokeWidth={4} aria-hidden="true" />{hit ? t(lang, 'hit', 'touché', 'פגיעה') : t(lang, 'miss', 'raté', 'פספוס')}</> : '?'}</div>
            </div>
          )
        })}
      </div>
      <Foot
        button={step.next && <Btn big tone="orange" icon={ChevronRight} disabled={!still} onClick={() => to(k + 1)}>{say(lang, step.next)}</Btn>}
        again={<Again lang={lang} dark onClick={() => to(0)} disabled={k === 0} />}>
        <div className="flex w-[62vw] max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
          <Card lang={lang}>{still ? step.q : t(lang, 'Watch the Moon…', 'Regarde la Lune…', 'הסתכלו על הירח…')}</Card>
          {still && step.a && <Answer open={told} onToggle={() => setTold((v) => !v)} why={step.why} lang={lang} big small>{step.a}</Answer>}
        </div>
      </Foot>
    </Page>
  )
}
