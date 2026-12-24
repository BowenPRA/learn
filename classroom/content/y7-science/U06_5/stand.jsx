// content/y7-science/U06_5/stand.jsx
// WHERE ARE YOU STANDING? — one solar eclipse, one moment, three people on the Earth. One
// walker goes from A to B to C, and beside them the Sun changes as they walk.
//   0  A, B and C look at the Sun: who sees all of it hidden?
//   1  A, outside the shadow: none of it is hidden
//   2  B, in the pale shadow: a part is hidden
//   3  C, in the dark middle: all of it is hidden
// The words TOTAL and PARTIAL come on the next slide, after the class has said it in
// their own words. The shadows and the bite are worked out in sky.js.
import { useMemo } from 'react'
import { INK, SPACE, PALE, DARK, SUN, MUTED, RULE, FONT, KEY, earthTop, moonBall, sunBall, stars } from './art.js'
import { t, svgText } from './words.js'
import { shadowOf, shadowOn, seen } from './sky.js'
import { useSteps, along, part } from './glide.js'
import { Stage, Say, Pic } from '../U06_3/parts.jsx'
import { Sight, SunSky, Word } from './parts.jsx'

const SUNB = { x: 90, y: 222, r: 88 }, MOON = { x: 600, y: 222, r: 34 }, EARTH = { x: 1010, y: 222, r: 190 }
const PLACES = [['A', 50], ['B', 17], ['C', 0]]
const edge = (deg, r = EARTH.r) => [EARTH.x - r * Math.cos((deg * Math.PI) / 180), EARTH.y + r * Math.sin((deg * Math.PI) / 180)]
const PICS = earthTop(EARTH.x, EARTH.y, EARTH.r)
const BACK = stars(200, 30, 640, 380, 50), SUN_PIC = sunBall(SUNB.x, SUNB.y, SUNB.r), MOON_PIC = moonBall(MOON.x, MOON.y, MOON.r)

export function WhereStanding({ lang = 'en', isDisplayMode: big = false }) {
  const { k, s, still, go } = useSteps([0, 0.9, 3.2, 2.6])
  const deg = along([50, 50, 17, 0], s), on = part(s, 0, 0.8)
  const [wx, wy] = edge(deg)
  const v = seen({ x: wx, y: wy }, SUNB, MOON)
  const sh = useMemo(() => { const w = shadowOf(SUNB, MOON), o = shadowOn(EARTH, SUNB, MOON); return { dark: w.darkPath(230), pale: w.palePath(270), on: o } }, [])
  const line = !still ? t(lang, 'Watch…', 'Regarde…', 'הסתכלו…') : [
    t(lang, 'A, B and C look at the Sun at the same time. Who sees all of it hidden?', 'A, B et C regardent le Soleil en même temps. Pour qui est-il tout caché ?', 'האנשים A ו-B ו-C מסתכלים על השמש יחד. אצל מי היא מוסתרת כולה?'),
    t(lang, 'A is not in the shadow. None of it is hidden. What about B?', 'A n’est pas dans l’ombre. Rien n’est caché. Et B ?', 'במקום A אין צל. שום דבר לא מוסתר. ומה ב-B?'),
    t(lang, 'B is in the pale shadow. A part of the Sun is hidden. And C?', 'B est dans l’ombre pâle. Une partie du Soleil est cachée. Et C ?', 'במקום B הצל בהיר. חלק מהשמש מוסתר. ומה ב-C?'),
    t(lang, 'C is in the dark middle. All of the Sun is hidden.', 'C est dans le centre noir. Tout le Soleil est caché.', 'במקום C האמצע הכהה של הצל. כל השמש מוסתרת.'),
  ][k]
  const next = ['A', 'B', 'C'].map((c) => t(lang, `What does ${c} see?`, `Que voit ${c} ?`, `מה רואים ב-${c}?`))[Math.min(k, 2)]
  const found = [t(lang, 'none', 'rien', 'כלום'), t(lang, 'a part', 'une partie', 'חלק'), t(lang, 'all', 'tout', 'הכול')]

  return (
    <Stage lang={lang} big={big} k={k} last={3} next={next} go={go}>
      <clipPath id="w65-space"><rect x="24" y="20" width="1032" height="404" rx="16" /></clipPath>
      <g clipPath="url(#w65-space)">
        <rect x="24" y="20" width="1032" height="404" fill={SPACE} /><Pic svg={BACK} />
        <path d={sh.pale} fill={PALE} /><path d={sh.dark} fill={DARK} />
        <Pic svg={SUN_PIC} /><Pic svg={PICS} />
        <path d={sh.on.pale} fill="none" stroke="#1b2a55" strokeWidth="13" opacity="0.8" /><path d={sh.on.dark} fill="none" stroke="#000000" strokeWidth="17" />
        <Pic svg={MOON_PIC} />
        {on > 0 && <Sight from={{ x: wx, y: wy }} lamp={SUNB} ball={MOON} color="#ffffff" opacity={on} />}
        {PLACES.map(([c, d], i) => {
          const [x, y] = edge(d, EARTH.r - 32), here = still && k === i + 1
          return (
            <g key={c}>
              <path d={`M ${edge(d, EARTH.r - 14).join(' ')} L ${edge(d, EARTH.r + 3).join(' ')}`} stroke="#ffffff" strokeWidth="5" />
              <circle cx={x} cy={y} r="20" fill={here ? KEY : '#ffffff'} stroke={INK} strokeWidth="3.5" />
              <text x={x} y={y + 10} fontFamily={FONT} fontSize="28" fontWeight="900" fill={here ? '#ffffff' : INK} textAnchor="middle">{c}</text>
              {k > i && (still || k > i + 1) && <Word lang={lang} x={x + 29} y={y + 10} anchor="start" size={30} edge={INK}>{found[i]}</Word>}
            </g>
          )
        })}
        {on > 0 && (
          <g transform={`translate(${wx} ${wy}) rotate(${-90 - deg}) scale(1)`} opacity={on} strokeLinecap="round">
            {[['#ffffff', 15, 15.5], ['#e0352b', 8, 12]].map(([c, w, r]) => <g key={c} stroke={c} fill="none" strokeWidth={w}><circle cy="-62" r={r} fill={c} stroke="none" /><path d="M 0 -46 V -22 M 0 -22 L -9 -3 M 0 -22 L 9 -3 M 0 -41 L -14 -26 M 0 -41 L 14 -26" /></g>)}
          </g>
        )}
      </g>
      <rect x="24" y="20" width="1032" height="404" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <Word lang={lang} x={104} y={350} fill={SUN}>{t(lang, 'Sun', 'Soleil', 'שמש')}</Word>
      <Word lang={lang} x={600} y={166}>{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={972} y={82}>{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      {on > 0.3 ? <SunSky id="stand" x={1076} y={20} w={400} h={404} v={v} /> : (
        <g><rect x="1076" y="20" width="400" height="404" rx="16" fill="#f7fafc" stroke={RULE} strokeWidth="4" strokeDasharray="12 10" /><text x="1276" y="282" fontFamily={FONT} fontSize="170" fontWeight="900" fill={RULE} {...svgText(lang, 'middle')}>?</text></g>
      )}
      <Say lang={lang} text={line} color={still ? INK : MUTED} />
    </Stage>
  )
}
