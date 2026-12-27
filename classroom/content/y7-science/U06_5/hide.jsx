// content/y7-science/U06_5/hide.jsx
// HIDE THE SUN, a full page: one solar eclipse, seen from Vietnam (left)
// and from space (right) at the same moment. One number, the Moon's place on its orbit, runs both.
//   0  the Moon is near the Sun in the sky. What will we see?
//   1  it hides a part of the Sun: the day is still bright
//   2  it hides all of the Sun and the day goes dark: the vote of slide 6 and the question of slide 1
//   3  how a small Moon can do it: the lines from our eyes to the edges of the Moon go on to the
//      edges of the Sun. 400 times wider, 400 times further away. First with a thumb and a clock
//   4  the Moon moves on and the light comes back
//
// WHICH WAY ROUND. Space is seen from above the North Pole with the Sun on the left, so the Moon
// goes down the picture (anticlockwise). Somebody at the Earth's left edge, looking at the Sun,
// has the top of the picture on their right: the Moon comes in from the right.
// SHAPES. The shadow, the bite and its size come from sky.js. Moon and Earth have their true
// sizes beside each other; the distances and the Sun are not to scale (the Moon would be 30 Earths
// away). Space is black, so the sunlight that goes to the Earth is drawn as a pale beam: the shadow is
// where it is missing.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { stars } from './art.js'
import { t, say } from './words.js'
import { shadowOf, shadowOn, seen } from './sky.js'
import { useSteps, useKey, along, part } from './glide.js'
import { FromVietnam, Question, Sight, TwoPanes, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'

const SUNB = { x: 24, y: 250, r: 104 }, EARTH = { x: 640, y: 250, r: 92 }, ORBIT = 214, MOON = 25.5
const US = { x: EARTH.x - EARTH.r, y: EARTH.y }
const TURN = [17, 5.5, 0, 0, -9] // where the Moon is on its orbit at each step, in degrees
const EARTH_SHADOW = shadowOf(SUNB, EARTH).darkPath(4000)
const STARS = stars(0, 0, 760, 500, 70)
const at = (a) => ({ x: EARTH.x - ORBIT * Math.cos(a), y: EARTH.y - ORBIT * Math.sin(a), r: MOON })
const arc = (d) => { const p = at(d); return `${p.x} ${p.y}` }

/** The same moment from space. `lines`: the straight lines from our eyes past the Moon. `far`: the two distances. */
function Space({ lang, moon, lines, far }) {
  const id = useKey()
  const sh = shadowOf(SUNB, moon), on = shadowOn(EARTH, SUNB, moon)
  return (
    <svg viewBox="0 0 760 500" className="absolute inset-x-0 top-[13%] h-[71%] w-full overflow-visible max-sm:top-0 max-sm:h-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label={t(lang, 'The Sun, the Moon and the Earth, seen from space', 'Le Soleil, la Lune et la Terre, vus de l’espace', 'השמש, הירח וכדור הארץ מהחלל')}>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
      <Pic svg={STARS} />
      <Sunbeam sun={SUNB}><path d={sh.palePath(4000)} opacity="0.5" /><path d={sh.darkPath(ORBIT)} /><path d={EARTH_SHADOW} /></Sunbeam>
      <path d={`M ${arc(0.72)} A ${ORBIT} ${ORBIT} 0 0 0 ${arc(-0.72)}`} fill="none" stroke="#c9d6f5" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" opacity="0.85" />
      <Sun {...SUNB} tx={52} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
      <Earth {...EARTH}>
        <g filter={`url(#${id})`} fill="none" stroke="#000000"><path d={on.pale} strokeWidth="26" opacity="0.5" /><path d={on.dark} strokeWidth="34" strokeLinecap="round" /></g>
      </Earth>
      {lines > 0 && <Sight from={US} lamp={SUNB} ball={{ x: -999, y: 0, r: 1 }} color="#ffffff" opacity={lines} />}
      <Moon {...moon} />
      <path d={`M ${US.x - 1} ${US.y + 8} L ${US.x - 22} 356`} stroke="#ffffff" strokeWidth="3" /><circle cx={US.x} cy={US.y} r="7.5" fill="#e0352b" stroke="#ffffff" strokeWidth="3" />
      <Word lang={lang} x={moon.x - 4} y={moon.y - 40} edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={EARTH.x + 6} y={EARTH.y - EARTH.r - 18} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Word lang={lang} x={US.x - 26} y={386} fill="#ffd400" edge="#0a0a0a">{t(lang, 'we are here', 'nous sommes ici', 'אנחנו כאן')}</Word>
      {far && (
        <g className="animate-in fade-in duration-500">
          <path d={[[moon.x, 418], [SUNB.x, 456]].map(([x, y]) => `M ${US.x} ${y} H ${x} M ${US.x} ${y - 9} V ${y + 9} M ${x} ${y - 9} V ${y + 9}`).join(' ')} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
          <Word lang={lang} x={US.x + 16} y={428} size={26} anchor="start" edge="#0a0a0a">{t(lang, 'near', 'près', 'קרוב')}</Word>
          <Word lang={lang} x={(US.x + SUNB.x) / 2} y={490} size={28} edge="#0a0a0a">{t(lang, 'about 400 times further', 'environ 400 fois plus loin', 'רחוק פי 400 בערך')}</Word>
        </g>
      )}
    </svg>
  )
}

export function HideSun({ lang = 'en' }) {
  const { k, s, still, go } = useSteps([0, 3.4, 3.4, 1, 3.8])
  const [told, setTold] = useState(false)
  const to = (n) => { setTold(false); go(n) }
  const moon = at((along(TURN, s) * Math.PI) / 180)
  const move = t(lang, 'Move the Moon', 'Avancer la Lune', 'מזיזים את הירח')
  const step = [
    { q: t(lang, 'The Moon comes in front of the Sun. What will we see?', 'La Lune passe devant le Soleil. Que va-t-on voir ?', 'הירח עובר לפני השמש. מה נראה?'), next: move },
    { q: t(lang, 'It hides a part of the Sun. It is still day. What next?', 'Elle cache une partie du Soleil. Il fait encore jour. Et ensuite ?', 'הוא מסתיר חלק מהשמש. עדיין יום. מה עכשיו?'), next: move },
    { q: t(lang, '11:14 in the morning! Can the Moon hide all of the Sun?', '11 h 14 du matin ! La Lune peut-elle cacher tout le Soleil ?', 'השעה 11:14 בבוקר! האם הירח יכול להסתיר את כל השמש?'),
      a: t(lang, 'Yes, all of it!', 'Oui, tout entier !', 'כן, את כולה!'),
      why: t(lang, 'The black circle is the Moon.', 'Le rond noir, c’est la Lune.', 'העיגול השחור הוא הירח.'),
      next: t(lang, 'How can it?', 'Mais comment ?', 'אבל איך?') },
    { q: t(lang, 'Close one eye. Hide the clock with your thumb. How can a small thing hide a big thing?', 'Ferme un œil. Cache l’horloge avec ton pouce. Comment un petit objet cache-t-il un grand ?', 'עצמו עין אחת. הסתירו את השעון עם האגודל. איך דבר קטן מסתיר דבר גדול?'),
      a: t(lang, 'It is much nearer', 'Il est bien plus près', 'הוא הרבה יותר קרוב'),
      why: t(lang, 'The Sun is about 400 times wider, but also about 400 times further away.', 'Le Soleil est environ 400 fois plus large, mais aussi environ 400 fois plus loin.', 'השמש רחבה בערך פי 400, אבל היא גם רחוקה בערך פי 400.'),
      next: move },
    { q: t(lang, 'The Moon moves on. The light comes back after almost 2 minutes.', 'La Lune continue. La lumière revient après presque 2 minutes.', 'הירח ממשיך לזוז. האור חוזר אחרי כמעט 2 דקות.') },
  ][k]
  return (
    <TwoPanes lang={lang}
      eyebrow={t(lang, 'Phan Thiết, 24 October 1995 · page 224', 'Phan Thiết, 24 octobre 1995 · page 224', 'פאן תייט, 24 באוקטובר 1995 · עמוד 224')}
      title={t(lang, 'Hide the Sun', 'Cache le Soleil', 'להסתיר את השמש')}
      names={[t(lang, 'from Vietnam', 'vu du Vietnam', 'מווייטנאם'), t(lang, 'from space', 'vu de l’espace', 'מהחלל')]}
      only={still && step.a ? (k === 2 ? 'left' : 'right') : undefined}
      left={<FromVietnam lang={lang} v={seen(US, SUNB, moon)} />}
      right={<Space lang={lang} moon={moon} lines={part(s, 2, 2.8) * (1 - part(s, 3, 3.3))} far={k === 3 && told} />}
      button={step.next && (told || !step.a) && <Btn big tone="orange" icon={ChevronRight} disabled={!still} onClick={() => to(k + 1)}>{say(lang, step.next)}</Btn>}
      again={<Again lang={lang} dark onClick={() => to(0)} disabled={k === 0} />}>
      <Question lang={lang} still={still} {...step} open={told} onToggle={() => setTold((v) => !v)} />
    </TwoPanes>
  )
}
