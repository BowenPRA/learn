// content/y7-science/U06_5/months.jsx
// WHY NOT EVERY MONTH? — the Moon goes round and round its tilted path. At every new Moon it
// is between the Sun and the Earth, but does its shadow hit us? The class calls "miss!" or
// "hit!" before each press.
//   0  just before the new Moon of March 2027
//   1  8 March: miss    2  7 April: miss    3  May, June, July: miss, miss, miss
//   4  2 August: hit (the total solar eclipse over Spain, North Africa and Egypt)
//
// THE HEIGHTS ARE REAL: how far the Moon is above the line from the Earth to the Sun at each
// new Moon of 2027 (Vietnam dates), from Meeus's formulas for the Moon (handoff notes and
// plan.js): 2.4, 4.3, 5.0, 4.3, 2.6 and 0.2 degrees. The path tilts by 5.1 degrees, drawn
// 5 times bigger, and the picture says so. The path keeps its direction among the stars
// while the Earth goes round the Sun, so beside the Sun it slowly turns: that is why the
// shadow comes back to us about every six months.
import { INK, SPACE, DARK, SUN, KEY, MUTED, RULE, FONT, earthSide, moonBall, sunBall, stars } from './art.js'
import { t, pick3, svgText, fit } from './words.js'
import { ease, shadowOf } from './sky.js'
import { useSteps, along } from './glide.js'
import { Stage, Say, Pic } from '../U06_3/parts.jsx'
import { Word } from './parts.jsx'

const RAD = Math.PI / 180
const SUNB = { x: 100, y: 188, r: 56 }, EARTH = { x: 1080, y: 188, r: 44 }, R = 268, MOON = 16
const TILT = 5.14 * 5, UP = 6 * RAD
const NODE = [28.3, 59.2, 89.5, 119.3, 148.9, 178.4] // the Sun's angle from the path's crossing point, at each new Moon
const EARTH_PIC = earthSide(EARTH.x, EARTH.y, EARTH.r), SUN_PIC = sunBall(SUNB.x, SUNB.y, SUNB.r), MOON_PIC = moonBall(0, 0, MOON), STARS = stars(190, 28, 1270, 290, 70, 3)
const CARDS = [['8 March', '8 mars', '8 במרץ'], ['7 April', '7 avril', '7 באפריל'], ['6 May', '6 mai', '6 במאי'], ['5 June', '5 juin', '5 ביוני'], ['4 July', '4 juillet', '4 ביולי'], ['2 August', '2 août', '2 באוגוסט']]

const nodeAt = (m) => { const i = Math.max(0, Math.min(4, Math.floor(m))); return NODE[i] + (NODE[i + 1] - NODE[i]) * (m - i) }
/** The Moon at `phi` degrees past new Moon, the path turned by `node`. `front`: nearer to us than the Earth. */
function place(phi, node) {
  const b = TILT * Math.sin((node + phi) * RAD) * RAD
  const z = R * Math.sin(b), h = R * Math.cos(b), deep = h * Math.sin(phi * RAD)
  return { x: EARTH.x - h * Math.cos(phi * RAD), y: EARTH.y - z * Math.cos(UP) + deep * Math.sin(UP), front: deep > 0 }
}

export function EveryMonth({ lang = 'en', isDisplayMode: big = false }) {
  const { k, s, still, go } = useSteps([0, 1.8, 3.6, 7.5, 4])
  const m = along([-0.14, 0, 1, 4, 5], s)
  const node = nodeAt(m), moon = { ...place((m - Math.floor(m)) * 360, node), r: MOON }
  const ring = [[], []]
  for (let f = 0; f <= 360; f += 6) { const p = place(f, node); ring[f <= 180 ? 0 : 1].push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`); if (f === 180) ring[1].push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`) }
  const near = Math.abs(m - Math.round(m)), dark = ease(near, 0.05, 0.012)
  const sh = shadowOf(SUNB, moon)
  const done = Math.floor(m + 0.02) // the last new Moon that has passed
  const ux = moon.x - SUNB.x, uy = moon.y - SUNB.y
  const line = !still ? t(lang, 'Watch the Moon…', 'Regarde la Lune…', 'הסתכלו על הירח…') : [
    t(lang, 'The Moon’s path is tilted. Will its shadow hit the Earth? Hit or miss?', 'Le chemin de la Lune est incliné. Son ombre va-t-elle toucher la Terre ?', 'המסלול של הירח נטוי. האם הצל שלו יפגע בכדור הארץ?'),
    t(lang, 'Miss! The shadow goes over the Earth. And next month?', 'Raté ! L’ombre passe au-dessus de la Terre. Et le mois suivant ?', 'פספוס! הצל עובר מעל כדור הארץ. ומה בחודש הבא?'),
    t(lang, 'Miss again! Now watch three more months. Count the hits.', 'Encore raté ! Regarde encore trois mois. Compte les touchés.', 'שוב פספוס! עכשיו עוד שלושה חודשים. ספרו פגיעות.'),
    t(lang, 'Miss, miss, miss. And in August: hit or miss?', 'Raté, raté, raté. Et en août : touché ou raté ?', 'פספוס, פספוס, פספוס. ומה באוגוסט: פגיעה או פספוס?'),
    t(lang, 'Hit! In a straight line. Parts of Spain and Egypt go dark.', 'Touché ! En ligne droite. Il fait noir dans une partie de l’Espagne et de l’Égypte.', 'פגיעה! בקו ישר. חלקים מספרד וממצרים מחשיכים.'),
  ][k]
  const next = [t(lang, 'New Moon in March', 'Nouvelle Lune de mars', 'ירח חדש במרץ'), t(lang, 'One more month', 'Un mois de plus', 'עוד חודש'), t(lang, 'Three more months', 'Trois mois de plus', 'עוד שלושה חודשים'), t(lang, 'New Moon in August', 'Nouvelle Lune d’août', 'ירח חדש באוגוסט')][Math.min(k, 3)]
  const path = (pts) => `M ${pts.join(' L ')}`
  const ball = <g transform={`translate(${moon.x} ${moon.y})`}><Pic svg={MOON_PIC} /></g>

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <clipPath id="e65-space"><rect x="24" y="16" width="1452" height="318" rx="16" /></clipPath>
      <g clipPath="url(#e65-space)">
        <rect x="24" y="16" width="1452" height="318" fill={SPACE} /><Pic svg={STARS} />
        <line x1={SUNB.x} y1={SUNB.y} x2={EARTH.x} y2={EARTH.y} stroke="#ffd65c" strokeWidth="3.5" strokeDasharray="12 12" opacity="0.75" />
        <path d={path(ring[1])} fill="none" stroke="#8fa3d6" strokeWidth="4" strokeDasharray="4 10" strokeLinecap="round" />
        {!moon.front && ball}
        {dark > 0 && <g opacity={dark}><line x1={moon.x} y1={moon.y} x2={moon.x + ux} y2={moon.y + uy} stroke="#ffffff" strokeWidth="3" strokeDasharray="10 10" opacity="0.7" /><path d={sh.darkPath(400)} fill={DARK} stroke={DARK} strokeWidth="3" /></g>}
        <Pic svg={SUN_PIC} /><Pic svg={EARTH_PIC} />
        {done >= 5 && <circle cx={EARTH.x - EARTH.r + 3} cy={EARTH.y - 5} r="9" fill="#000000" opacity={dark} />}
        <path d={path(ring[0])} fill="none" stroke="#c4d0f2" strokeWidth="5" strokeDasharray="4 10" strokeLinecap="round" />
        {moon.front && ball}
      </g>
      <rect x="24" y="16" width="1452" height="318" rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <Word lang={lang} x={100} y={280} fill={SUN}>{t(lang, 'Sun', 'Soleil', 'שמש')}</Word>
      <Word lang={lang} x={moon.x - 26} y={moon.y + 10} anchor="end">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
      <Word lang={lang} x={1140} y={228} anchor="start">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Word lang={lang} x={188} y={60} anchor="start" size={27}>{t(lang, 'the tilt is drawn 5 times too big', 'l’inclinaison est dessinée 5 fois trop grande', 'הנטייה מצוירת פי 5 יותר מדי')}</Word>
      {CARDS.map((c, i) => {
        const on = done >= i, hit = i === 5, x = 24 + i * 243.4, date = pick3(lang, c), word = hit ? t(lang, 'hit', 'touché', 'פגיעה') : t(lang, 'miss', 'raté', 'פספוס')
        return (
          <g key={c[0]}>
            <rect x={x} y="346" width="235" height="82" rx="12" fill={!on ? '#f7fafc' : hit ? '#fff3d6' : '#ffffff'} stroke={on ? (hit ? KEY : INK) : RULE} strokeWidth={on && done === i ? 6 : 3} strokeDasharray={on ? undefined : '9 8'} />
            <text x={x + 117} y="379" fontFamily={FONT} fontSize={fit(date, 215, 28)} fontWeight="800" fill={on ? INK : MUTED} {...svgText(lang, 'middle')}>{date}</text>
            <text x={x + 117} y="415" fontFamily={FONT} fontSize="31" fontWeight="900" fill={on ? (hit ? KEY : '#1a5fa8') : RULE} {...svgText(lang, 'middle')}>{on ? word : '?'}</text>
          </g>
        )
      })}
      <Say lang={lang} text={line} color={still ? INK : MUTED} />
    </Stage>
  )
}
