// content/y7-science/U06_5/hide.jsx
// HIDE THE SUN — a solar eclipse, seen from the beach at Phan Thiết (left) and from space
// (right) at the same moment. One number, the Moon's place on its orbit, runs both pictures.
//   0  the Moon is near the Sun in the sky
//   1  it hides a part of the Sun: the day is still bright
//   2  it hides all of the Sun: the day goes dark, and the white ring shows (a photograph)
//   3  how a small Moon can do it: the lines from our eyes to the edges of the Moon go on
//      to the edges of the Sun. 400 times wider, 400 times further away
//   4  the Moon moves on and the light comes back
//
// WHICH WAY ROUND. Space is seen from above the North Pole with the Sun on the left, so the
// Moon goes down the picture (anticlockwise). Somebody at the Earth's left edge, looking at
// the Sun, has the top of the picture on their right: the Moon comes in from the right.
// SHAPES. The dark and pale shadows, the bite and its size come from sky.js. Distances are
// not to scale: at true scale the Moon would be 30 Earths away.
import { INK, SPACE, PALE, DARK, SUN, KEY, MUTED, earthTop, moonBall, sunBall, stars } from './art.js'
import { t } from './words.js'
import { dimness, mix, shadowOf, shadowOn, seen } from './sky.js'
import { useSteps, along, part } from './glide.js'
import { Stage, Say, Pic } from '../U06_3/parts.jsx'
import { Sight, SunSky, Word } from './parts.jsx'

const SUNB = { x: 746, y: 222, r: 80 }, EARTH = { x: 1376, y: 222, r: 70 }, ORBIT = 180
const US = { x: EARTH.x - EARTH.r, y: EARTH.y }
const EARTH_PIC = earthTop(EARTH.x, EARTH.y, EARTH.r), SUN_PIC = sunBall(SUNB.x, SUNB.y, SUNB.r), STARS = stars(850, 30, 610, 380, 46), MOON_PIC = moonBall(0, 0, 18)

export function HideSun({ lang = 'en', isDisplayMode: big = false }) {
  const { k, s, still, go } = useSteps([0, 3.4, 3.4, 1.2, 3.8])
  const a = (along([13, 5, 0, 0, -6], s) * Math.PI) / 180
  const moon = { x: EARTH.x - ORBIT * Math.cos(a), y: EARTH.y - ORBIT * Math.sin(a), r: 18 }
  const v = seen(US, SUNB, moon), sh = shadowOf(SUNB, moon), on = shadowOn(EARTH, SUNB, moon)
  const show = part(s, 2, 2.6) * (1 - part(s, 3, 3.3))
  const line = !still ? t(lang, 'Watch…', 'Regarde…', 'הסתכלו…') : [
    t(lang, 'The Moon comes nearer to the Sun in the sky. What will we see?', 'Dans le ciel, la Lune s’approche du Soleil. Que va-t-on voir ?', 'הירח מתקרב לשמש בשמיים. מה נראה?'),
    t(lang, 'It hides a part of the Sun. The day is still bright. What next?', 'Elle cache une partie du Soleil. Il fait encore jour. Et ensuite ?', 'הוא מסתיר חלק מהשמש. היום עדיין בהיר. מה עכשיו?'),
    t(lang, 'All of it! Day goes dark. How can a small Moon hide the big Sun?', 'Tout ! Le jour devient noir. Comment la petite Lune cache-t-elle le Soleil ?', 'את כולה! היום מחשיך. איך ירח קטן מסתיר שמש גדולה?'),
    t(lang, 'The Sun is about 400 times wider, but also about 400 times further away.', 'Le Soleil est environ 400 fois plus large, mais aussi environ 400 fois plus loin.', 'השמש רחבה בערך פי 400, אבל היא גם רחוקה בערך פי 400.'),
    t(lang, 'The Moon moves on. The light comes back after about 2 minutes.', 'La Lune avance. La lumière revient après environ 2 minutes.', 'הירח ממשיך לזוז. האור חוזר אחרי בערך 2 דקות.'),
  ][k]
  const next = [t(lang, 'The Moon moves', 'La Lune avance', 'הירח זז'), t(lang, 'The Moon moves', 'La Lune avance', 'הירח זז'), t(lang, 'Show me how', 'Montre comment', 'הראו לי איך'), t(lang, 'The Moon moves on', 'La Lune continue', 'הירח ממשיך')][Math.min(k, 3)]
  const dim = dimness(v.cover)
  const dune = mix([227, 189, 122], [44, 38, 60], dim), dune2 = mix([207, 164, 96], [30, 27, 45], dim), body = mix([43, 43, 43], [8, 9, 18], dim)

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <SunSky id="hide" x={24} y={20} w={676} h={404} cx={362} cy={186} v={v}>
        <path d="M 24 372 Q 190 306 372 364 T 700 338 V 424 H 24 Z" fill={dune} /><path d="M 24 408 Q 240 352 452 398 T 700 380 V 424 H 24 Z" fill={dune2} />
        <g fill={body} stroke={body} strokeLinecap="round">
          {[[112, 372, 0.9], [150, 368, 0.7]].map(([x, y, z]) => <g key={x} transform={`translate(${x} ${y}) scale(${z})`}><circle cy="-58" r="11" /><path d="M 0 -44 V -16 M 0 -16 L -9 16 M 0 -16 L 9 16 M 0 -38 L -15 -20 M 0 -38 L 15 -20" strokeWidth="8" fill="none" /></g>)}
        </g>
      </SunSky>
      <Word lang={lang} x={44} y={62} anchor="start" size={30} edge="#1d3a57">{t(lang, 'from the beach', 'vu de la plage', 'מהחוף')}</Word>
      {/* the same moment from space */}
      <linearGradient id="h65-pale" gradientUnits="userSpaceOnUse" x1={EARTH.x - 10} x2={EARTH.x + 66} y1="0" y2="0"><stop offset="0" stopColor={PALE} /><stop offset="1" stopColor={PALE} stopOpacity="0" /></linearGradient>
      <clipPath id="h65-space"><rect x="716" y="20" width="760" height="404" rx="16" /></clipPath>
      <g clipPath="url(#h65-space)">
        <rect x="716" y="20" width="760" height="404" fill={SPACE} /><Pic svg={STARS} />
        <path d={`M ${EARTH.x - ORBIT * Math.cos(0.62)} ${EARTH.y - ORBIT * Math.sin(0.62)} A ${ORBIT} ${ORBIT} 0 0 0 ${EARTH.x - ORBIT * Math.cos(0.62)} ${EARTH.y + ORBIT * Math.sin(0.62)}`} fill="none" stroke="#8fa3d6" strokeWidth="3.5" strokeDasharray="4 11" strokeLinecap="round" />
        <path d={sh.palePath(420)} fill="url(#h65-pale)" /><path d={sh.darkPath(ORBIT)} fill={DARK} />
        <Pic svg={SUN_PIC} />
        <Pic svg={EARTH_PIC} />
        <path d={on.pale} fill="none" stroke="#1b2a55" strokeWidth="10" opacity="0.75" /><path d={on.dark} fill="none" stroke="#000000" strokeWidth="14" strokeLinecap="round" />
        {show > 0 && <Sight from={US} lamp={SUNB} ball={{ x: -999, y: 0, r: 1 }} color="#ffffff" opacity={show} />}
        <g transform={`translate(${moon.x} ${moon.y})`}><Pic svg={MOON_PIC} /></g>
        <path d={`M ${US.x - 4} ${US.y + 5} L ${US.x - 74} 344`} stroke="#ffffff" strokeWidth="3" /><circle cx={US.x} cy={US.y} r="7.5" fill="#e0352b" stroke="#ffffff" strokeWidth="3" />
      </g>
      <rect x="716" y="20" width="760" height="404" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <Word lang={lang} x={1456} y={62} anchor="end">{t(lang, 'from space', 'vu de l’espace', 'מהחלל')}</Word>
      <Word lang={lang} x={US.x - 92} y={376}>{t(lang, 'we are here', 'nous sommes ici', 'אנחנו כאן')}</Word>
      <Word lang={lang} x={778} y={350} fill={SUN}>{t(lang, 'Sun', 'Soleil', 'שמש')}</Word>
      <Word lang={lang} x={moon.x - 34} y={moon.y - 42}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={1386} y={334}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Say lang={lang} text={line} color={!still ? MUTED : k === 3 ? KEY : INK} />
    </Stage>
  )
}
