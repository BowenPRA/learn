// content/y7-science/U06_5/darken.jsx
// DARKEN THE MOON (slide 15), a full page: a lunar eclipse as we see it at night (left, a real photo
// of the Moon) and from space (right). One number, `s`, runs both pictures.
//   0  the Earth is in the middle: where does its shadow go? Everyone draws it
//   1  the shadow. The full Moon comes to it
//   2  a round bite: a part of the Moon is in the shadow
//   3  all of it is in the shadow, and it is not black but red. Why red: the Earth's air bends a
//      little light into the shadow, and mostly red light gets through
//   4  the Moon comes out on the other side
//
// WHICH WAY ROUND. From above the North Pole the Moon goes up the picture on this side of the
// Earth. For somebody on the night side looking at it, that is to their left, so the shadow
// covers the left edge first. The shadow is about 2.6 Moons wide where the Moon crosses it,
// as in the real sky, and its round edge is drawn at that size.
// Only the DARK shadow is drawn: in the pale edge the Moon hardly changes, and the book's
// word for it there is not the usual one (plan.js).
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { stars } from './art.js'
import { t, say } from './words.js'
import { covered, ease, shadowOf } from './sky.js'
import { useSteps, useKey, along, part } from './glide.js'
import { Question, TwoPanes, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'
import moonPic from './images/full-moon.jpg'

const SUNB = { x: 10, y: 250, r: 88 }, EARTH = { x: 350, y: 250, r: 66 }, ORBIT = 290, MOON = 18
const US = { x: EARTH.x + EARTH.r, y: EARTH.y }
const SH = shadowOf(SUNB, EARTH), CONE = SH.darkPath(4000)
const STARS = stars(0, 0, 760, 500, 70), NIGHT = stars(-500, -400, 1000, 900, 60, 7)
const R = 192, BIG = R / MOON // the Moon in the sky, in thousandths of the picture's height
const arc = [-34, 34].map((d) => { const a = (d * Math.PI) / 180; return `${EARTH.x + ORBIT * Math.cos(a)} ${EARTH.y - ORBIT * Math.sin(a)}` })
// Light that just passes the Earth goes through its air and bends in, to the Moon.
const BENT = [-1, 1].map((d) => ({ before: `M 98 ${250 + d * 78} L 336 ${250 + d * 71}`, bend: `Q 368 ${250 + d * 70} 392 ${250 + d * 62} L 622 ${250 + d * 6}` }))

/** The Moon over Hội An: `off` how far the shadow's middle is from the Moon's, `wide` half the shadow, in the units of the space picture. */
function Night({ off, wide, red }) {
  const id = useKey()
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#03060f] via-[#070d20] to-[#16204a]" style={{ containerType: 'size' }}>
      <svg viewBox="-500 -500 1000 1000" className="absolute left-1/2 top-[42%] h-[100cqh] w-[100cqh] max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible max-sm:top-1/2 max-sm:h-[185cqh] max-sm:w-[185cqh]" aria-hidden="true">
        <defs>
          <clipPath id={`${id}m`}><circle r={R} /></clipPath>
          <radialGradient id={`${id}s`}><stop offset="0.9" stopColor="#0c0c12" /><stop offset="1" stopColor="#0c0c12" stopOpacity="0" /></radialGradient>
        </defs>
        <Pic svg={NIGHT} />
        <circle r={R * 1.35} fill={red > 0.5 ? '#c2452a' : '#cfd9f0'} opacity="0.07" />
        <g style={{ isolation: 'isolate' }} clipPath={`url(#${id}m)`}>
          <image href={moonPic} x={-R} y={-R} width={R * 2} height={R * 2} style={{ filter: `brightness(${1.2 + 0.75 * red})` }} />
          <circle cx={off * -BIG} r={wide * BIG * 1.03} fill={`url(#${id}s)`} opacity={0.96 * (1 - red)} />
          {red > 0 && <circle r={R} fill="#cf4a2c" opacity={red} style={{ mixBlendMode: 'multiply' }} />}
        </g>
      </svg>
    </div>
  )
}

function Space({ lang, moon, shadow, air, red, dim }) {
  const id = useKey()
  return (
    <svg viewBox="0 0 760 500" className="absolute inset-x-0 top-[13%] h-[71%] w-full overflow-visible max-sm:top-0 max-sm:h-full" preserveAspectRatio="xMinYMid meet" role="img" aria-label={t(lang, 'The Sun, the Earth and the Moon, seen from space', 'Le Soleil, la Terre et la Lune, vus de l’espace', 'השמש, כדור הארץ והירח מהחלל')}>
      <Pic svg={STARS} />
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={EARTH.x - 60} x2={EARTH.x + 70} y1="0" y2="0"><stop offset="0" stopOpacity="0" /><stop offset="1" /></linearGradient>
      <Sunbeam sun={SUNB} wide={420}><path d={CONE} /><rect x={EARTH.x - 60} y="-400" width="1500" height="1300" fill={`url(#${id})`} opacity={1 - shadow} /></Sunbeam>
      <path d={`M ${arc[0]} A ${ORBIT} ${ORBIT} 0 0 0 ${arc[1]}`} fill="none" stroke="#c9d6f5" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" opacity="0.85" />
      <Sun {...SUNB} tx={46} size={32} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
      {air > 0 && <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 8} fill="none" stroke="#a9dcf5" strokeWidth="13" opacity={air * 0.8} />}
      <Earth {...EARTH} turn={180} />
      {air > 0 && BENT.map((b) => (
        <g key={b.bend} opacity={air} fill="none" strokeWidth="7" strokeLinecap="round">
          <path d={b.before} stroke="#ffd65c" /><path d={`M ${b.before.split('L ')[1]} ${b.bend}`} stroke="#ff5a3c" />
          <path d={`${b.before} ${b.bend}`} stroke="#ffffff" strokeWidth="5" strokeDasharray="6 74"><animate attributeName="stroke-dashoffset" from="80" to="0" dur="1.1s" repeatCount="indefinite" /></path>
        </g>
      ))}
      <Moon {...moon} red={red} dim={dim} />
      <path d={`M ${US.x + 2} ${US.y + 8} L ${US.x + 34} 352`} stroke="#ffffff" strokeWidth="3" /><circle cx={US.x} cy={US.y} r="7.5" fill="#e0352b" stroke="#ffffff" strokeWidth="3" />
      <Word lang={lang} x={EARTH.x} y={EARTH.y - EARTH.r - 22} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Word lang={lang} x={moon.x + 4} y={moon.y + 54} edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={US.x + 30} y={384} fill="#ffd400" edge="#0a0a0a">{t(lang, 'we are here', 'nous sommes ici', 'אנחנו כאן')}</Word>
    </svg>
  )
}

export function DarkenMoon({ lang = 'en' }) {
  const { k, s, still, go } = useSteps([0, 1.2, 3.2, 3.2, 4])
  const [told, setTold] = useState(false)
  const to = (n) => { setTold(false); go(n) }
  const a = (along([-24, -24, -8, 0, 24], s) * Math.PI) / 180
  const moon = { x: EARTH.x + ORBIT * Math.cos(a), y: EARTH.y - ORBIT * Math.sin(a), r: MOON }
  const wide = SH.dark(ORBIT * Math.cos(a)), off = moon.y - EARTH.y // how far the Moon is below the middle of the shadow
  const red = ease(Math.abs(off), 27, 13)
  const move = t(lang, 'Move the Moon', 'Avancer la Lune', 'מזיזים את הירח')
  const step = [
    { q: t(lang, 'Now the Earth is in the middle. Where does its shadow go? Draw it.', 'Maintenant, la Terre est au milieu. Où va son ombre ? Dessine.', 'עכשיו כדור הארץ באמצע. לאן הולך הצל שלו? ציירו.'), next: t(lang, 'Show the shadow', 'Voir l’ombre', 'מראים את הצל') },
    { q: t(lang, 'The full Moon comes to the shadow. What will we see?', 'La pleine Lune arrive vers l’ombre. Que va-t-on voir ?', 'הירח המלא מגיע אל הצל. מה נראה?'), next: move },
    { q: t(lang, 'A round bite! Soon all of the Moon is in the shadow. Black, red or no change?', 'Une bouchée ronde ! Bientôt, toute la Lune est dans l’ombre. Noire, rouge ou pareille ?', 'ביס עגול! עוד מעט כל הירח בתוך הצל. שחור, אדום או בלי שינוי?'), next: move },
    { q: t(lang, 'Red! The Earth is in the way. How does red light get there?', 'Rouge ! La Terre bloque la lumière. Par où passe la lumière rouge ?', 'אדום! כדור הארץ חוסם את האור. איך אור אדום מגיע לשם?'),
      a: t(lang, 'Through the Earth’s air', 'Par l’air de la Terre', 'דרך האוויר של כדור הארץ'),
      why: t(lang, 'It bends the light. Only red gets through well.', 'Il courbe la lumière. Seul le rouge passe bien.', 'הוא מכופף את האור. רק האדום עובר טוב.'),
      next: move },
    { q: t(lang, 'The Moon comes out again. It can be red for more than an hour.', 'La Lune ressort. Elle peut rester rouge plus d’une heure.', 'הירח יוצא שוב. הוא יכול להיות אדום יותר משעה.') },
  ][k]
  return (
    <TwoPanes lang={lang}
      eyebrow={t(lang, 'Say it first · page 225', 'Dis-le d’abord · page 225', 'אמרו קודם · עמוד 225')}
      title={t(lang, 'Darken the Moon', 'Assombris la Lune', 'להחשיך את הירח')}
      names={[t(lang, 'from Hội An', 'vu de Hội An', 'מהוי אן'), t(lang, 'from space', 'vu de l’espace', 'מהחלל')]}
      only={still && step.a ? 'right' : undefined}
      left={<Night off={off} wide={wide} red={red} />}
      right={<Space lang={lang} moon={moon} shadow={part(s, 0, 1)} air={k === 3 && told ? 1 : 0} red={red > 0.5 ? 1 : 0} dim={red > 0.5 ? 0 : covered(off, MOON, wide)} />}
      button={step.next && (told || !step.a) && <Btn big tone="orange" icon={ChevronRight} disabled={!still} onClick={() => to(k + 1)}>{say(lang, step.next)}</Btn>}
      again={<Again lang={lang} dark onClick={() => to(0)} disabled={k === 0} />}>
      <Question lang={lang} still={still} {...step} open={told} onToggle={() => setTold((v) => !v)} />
    </TwoPanes>
  )
}
