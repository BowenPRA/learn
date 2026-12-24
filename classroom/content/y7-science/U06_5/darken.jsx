// content/y7-science/U06_5/darken.jsx
// DARKEN THE MOON — a lunar eclipse, from space (left) and as we see it at night (right). One
// number, the Moon's place on its orbit, runs both pictures.
//   0  the full Moon comes to the Earth's shadow
//   1  a round bite: a part of the Moon is in the shadow
//   2  all of it is in the shadow, and it is not black but red
//   3  why red: the Earth's air bends a little light into the shadow, and mostly red gets through
//   4  the Moon comes out on the other side
//
// WHICH WAY ROUND. From above the North Pole the Moon goes up the picture on this side of the
// Earth. For somebody on the night side looking at it, that is to their left, so the shadow
// covers the left edge first. The shadow is about 2.6 Moons wide where the Moon crosses it,
// as in the real sky, and its round edge is drawn at that size.
// Only the DARK shadow is drawn: in the pale edge the Moon hardly changes, and the book's
// word for it there is not the usual one (plan.js).
import { INK, SPACE, DARK, SUN, KEY, MUTED, earthTop, moonBall, sunBall, stars } from './art.js'
import { t } from './words.js'
import { covered, ease, shadowOf } from './sky.js'
import { useSteps, along, part } from './glide.js'
import { Stage, Say, Pic } from '../U06_3/parts.jsx'
import { Word } from './parts.jsx'
import moonPic from './images/full-moon.jpg'

const SUNB = { x: 64, y: 222, r: 92 }, EARTH = { x: 470, y: 222, r: 62 }, ORBIT = 290, MOON = 16
const SH = shadowOf(SUNB, EARTH), CONE = SH.darkPath(430)
const EARTH_PIC = earthTop(EARTH.x, EARTH.y, EARTH.r, { us: 'night' }), SUN_PIC = sunBall(SUNB.x, SUNB.y, SUNB.r), MOON_PIC = moonBall(0, 0, MOON)
const STARS = stars(190, 30, 680, 380, 52), STARS2 = stars(906, 30, 560, 330, 34, 7)
const VIEW = { x: 1186, y: 200, r: 146 }, BIG = VIEW.r / MOON
const LAMPS = [[1092, 397, '#ff8a3c'], [1142, 406, '#ffd23f'], [1194, 409, '#ff5a4a'], [1246, 405, '#7fd069'], [1296, 393, '#ff8a3c']]
const ARC = [-34, 34].map((d) => { const a = (d * Math.PI) / 180; return `${EARTH.x + ORBIT * Math.cos(a)} ${EARTH.y - ORBIT * Math.sin(a)}` })
// Light that just passes the Earth goes through its air and bends in, to the Moon.
const BENT = [-1, 1].map((d) => ({ before: `M 118 ${222 + d * 74} L 456 ${222 + d * 67}`, after: `M 456 ${222 + d * 67} Q 486 ${222 + d * 66} 506 ${222 + d * 60} L 752 ${222 + d * 5}` }))

export function DarkenMoon({ lang = 'en', isDisplayMode: big = false }) {
  const { k, s, still, go } = useSteps([0, 3.2, 3.2, 1.4, 4])
  const a = (along([-24, -8, 0, 0, 24], s) * Math.PI) / 180
  const mx = EARTH.x + ORBIT * Math.cos(a), my = EARTH.y - ORBIT * Math.sin(a)
  const wide = SH.dark(ORBIT * Math.cos(a)), off = my - EARTH.y // how far the Moon is below the middle of the shadow
  const inside = covered(off, MOON, wide)
  const red = ease(Math.abs(off), 25, 13)
  const air = part(s, 2, 2.6) * (1 - part(s, 3, 3.25))
  const line = !still ? t(lang, 'Watch…', 'Regarde…', 'הסתכלו…') : [
    t(lang, 'It is night. The full Moon comes to the Earth’s shadow. What will we see?', 'C’est la nuit. La pleine Lune arrive vers l’ombre de la Terre. Que va-t-on voir ?', 'לילה. הירח המלא מגיע אל הצל של כדור הארץ. מה נראה?'),
    t(lang, 'A round bite! Soon it is all in the shadow. Black, red, or no change?', 'Une bouchée ronde ! Et tout dans l’ombre : noire, rouge, ou pareille ?', 'ביס עגול! עוד מעט כולו בצל. שחור, אדום או בלי שינוי?'),
    t(lang, 'Red! But the Earth is in the way. How does red light get there?', 'Rouge ! Mais la Terre bloque la lumière. D’où vient cette lumière rouge ?', 'אדום! אבל כדור הארץ חוסם. איך אור אדום מגיע לשם?'),
    t(lang, 'The Earth’s air bends a little light. Mostly red light gets through.', 'L’air de la Terre courbe un peu la lumière. Surtout le rouge passe.', 'האוויר של כדור הארץ מכופף מעט אור. בעיקר האור האדום עובר.'),
    t(lang, 'The Moon comes out again. It can be red for more than an hour.', 'La Lune ressort. Elle peut rester rouge plus d’une heure.', 'הירח יוצא שוב. הוא יכול להיות אדום יותר משעה.'),
  ][k]
  const next = [t(lang, 'The Moon moves', 'La Lune avance', 'הירח זז'), t(lang, 'The Moon moves', 'La Lune avance', 'הירח זז'), t(lang, 'Why red?', 'Pourquoi rouge ?', 'למה אדום?'), t(lang, 'The Moon moves on', 'La Lune continue', 'הירח ממשיך')][Math.min(k, 3)]

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <defs>
        <clipPath id="d65-space"><rect x="24" y="20" width="856" height="404" rx="16" /></clipPath>
        <clipPath id="d65-sky"><rect x="896" y="20" width="580" height="404" rx="16" /></clipPath>
        <clipPath id="d65-moon"><circle cx={VIEW.x} cy={VIEW.y} r={VIEW.r} /></clipPath>
        <radialGradient id="d65-soft"><stop offset="0.9" stopColor="#101018" /><stop offset="1" stopColor="#101018" stopOpacity="0" /></radialGradient>
      </defs>
      {/* from space */}
      <g clipPath="url(#d65-space)">
        <rect x="24" y="20" width="856" height="404" fill={SPACE} /><Pic svg={STARS} />
        <path d={CONE} fill={DARK} />
        <path d={`M ${ARC[0]} A ${ORBIT} ${ORBIT} 0 0 0 ${ARC[1]}`} fill="none" stroke="#8fa3d6" strokeWidth="3.5" strokeDasharray="4 11" strokeLinecap="round" />
        <Pic svg={SUN_PIC} />
        {air > 0 && <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 9} fill="none" stroke="#a9dcf5" strokeWidth="13" opacity={air * 0.85} />}
        <Pic svg={EARTH_PIC} />
        {air > 0 && BENT.map((b) => (
          <g key={b.before} opacity={air} fill="none" strokeWidth="7" strokeLinecap="round">
            <path d={b.before} stroke="#ffd65c" /><path d={b.after} stroke="#ff5a3c" />
            <path d={`${b.before} ${b.after.slice(b.after.indexOf('Q'))}`} stroke="#ffffff" strokeWidth="5" strokeDasharray="6 74"><animate attributeName="stroke-dashoffset" from="80" to="0" dur="1.1s" repeatCount="indefinite" /></path>
          </g>
        ))}
        <g transform={`translate(${mx} ${my})`}><Pic svg={MOON_PIC} /><circle r={MOON} fill={red > 0.5 ? '#d2492f' : '#0a0d18'} opacity={red > 0.5 ? 0.92 : 0.8 * inside} /></g>
        <path d={`M 534 226 L 560 338`} stroke="#ffffff" strokeWidth="3" /><circle cx={EARTH.x + EARTH.r} cy={EARTH.y} r="7.5" fill="#e0352b" stroke="#ffffff" strokeWidth="3" />
      </g>
      <rect x="24" y="20" width="856" height="404" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <Word lang={lang} x={864} y={62} anchor="end">{t(lang, 'from space', 'vu de l’espace', 'מהחלל')}</Word>
      <Word lang={lang} x={86} y={356} fill={SUN}>{t(lang, 'Sun', 'Soleil', 'שמש')}</Word>
      <Word lang={lang} x={462} y={140}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Word lang={lang} x={mx} y={my + 50}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={562} y={368}>{t(lang, 'we are here', 'nous sommes ici', 'אנחנו כאן')}</Word>
      {/* from the ground */}
      <g clipPath="url(#d65-sky)">
        <rect x="896" y="20" width="580" height="404" fill="#0c1430" /><Pic svg={STARS2} />
        <g style={{ isolation: 'isolate' }} clipPath="url(#d65-moon)">
          <image href={moonPic} x={VIEW.x - VIEW.r} y={VIEW.y - VIEW.r} width={VIEW.r * 2} height={VIEW.r * 2} style={{ filter: `brightness(${1.12 + 0.75 * red})` }} />
          <circle cx={VIEW.x + off * -BIG} cy={VIEW.y} r={wide * BIG * 1.03} fill="url(#d65-soft)" opacity={0.96 * (1 - red)} />
          {red > 0 && <circle cx={VIEW.x} cy={VIEW.y} r={VIEW.r} fill="#cf4a2c" opacity={red} style={{ mixBlendMode: 'multiply' }} />}
        </g>
        {/* two roofs of the old town, and a string of lanterns */}
        <path d="M 896 424 V 384 L 912 384 L 934 352 H 1016 L 1040 384 H 1052 V 424 Z M 1476 424 V 372 L 1462 372 L 1440 342 H 1374 L 1352 372 H 1340 V 424 Z" fill="#1f2a52" />
        <path d="M 906 384 L 932 350 H 1018 L 1044 384 M 1348 372 L 1372 340 H 1442 L 1468 372" fill="none" stroke="#3c4a80" strokeWidth="5" strokeLinejoin="round" />
        <path d={`M ${LAMPS[0][0] - 48} 372 Q 1194 426 ${LAMPS[4][0] + 50} 362`} fill="none" stroke="#5a679c" strokeWidth="3" />
        {LAMPS.map(([x, y, c]) => <g key={x}><circle cx={x} cy={y} r="22" fill={c} opacity="0.22" /><ellipse cx={x} cy={y} rx="12" ry="10" fill={c} /><path d={`M ${x - 5} ${y - 10} h 10 M ${x - 5} ${y + 10} h 10 M ${x} ${y + 10} v 7`} stroke="#2a1a10" strokeWidth="2.5" /></g>)}
      </g>
      <rect x="896" y="20" width="580" height="404" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <Word lang={lang} x={914} y={62} anchor="start" edge="#0c1430">{t(lang, 'from Hội An', 'vu de Hội An', 'מהוי אן')}</Word>
      <Say lang={lang} text={line} color={!still ? MUTED : k === 3 ? KEY : INK} />
    </Stage>
  )
}
