// content/y7-science/U06_3/journey.jsx
// JOURNEY TO THE CENTRE (page 212), a full page.
//   0  the real lid of the deepest hole ever drilled (Kola, Russia). How deep is it? 12 km
//   1  the same hole from the side, beside Fansipan: is its bottom near the centre? "Zoom out"
//      shows it, about 160 times, to a true-scale slice of the Earth: 6400 km, and no hole to see
//   2  the crust      3  the mantle      4  the outer core      5  the inner core
// For each layer the class says "solid" or "liquid" (for the mantle: does it move?) before the
// green slot is pressed; then the layer lights up, and the magnifying glass shows its particles.
//
// TRUE SCALE. The layers keep their real thicknesses (crust 35, mantle 2855, outer core 2260,
// inner core 1220 km), so the crust is a hair. The mantle: the book says molten; nearly all of
// it is solid rock that creeps, so the answer here is "rock that flows, very slowly".
// Temperatures are about.
import { useState } from 'react'
import { ArrowDown, Eye, ZoomOut } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Btn } from '../U03_models/ui.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { Page, Heading, Card, Foot, Ask, Again } from '../U06_2/page.jsx'
import { SHADOW } from '../U06_2/look.js'
import { INK, FONT, seeded } from './art.js'
import { t, pick3, svgText, say, ltr } from './words.js'
import { useGlide } from './glide.js'
import { useClock } from './clock.js'
import lid from './images/kola.jpg'

const EARTH = 6371
const X = 442, TOP = 74, LOW = 852 // the middle of the slice, its top and its point
const NEAR = 20, FAR = (LOW - TOP) / EARTH // picture units a km, close up and at the end
const HALF = 21 // degrees each side of the hole
const LAYERS = [
  { id: 'crust', km: EARTH, stop: 18, fill: '#b07a48', name: ['crust', 'croûte', 'קרום'] },
  { id: 'mantle', km: EARTH - 35, stop: 1500, fill: 'url(#j63-mantle)', dots: '#ff9b7a', name: ['mantle', 'manteau', 'מעטפת'] },
  { id: 'outer', km: 3480, stop: 4000, fill: 'url(#j63-outer)', dots: '#ffb347', name: ['outer core', 'noyau externe', 'ליבה חיצונית'] },
  { id: 'inner', km: 1220, stop: 5850, fill: 'url(#j63-inner)', dots: '#ffe98a', name: ['inner core', 'noyau interne', 'ליבה פנימית'] },
]
const HOT = [[0, 20], [35, 800], [2890, 3700], [5150, 5000], [6371, 5300]]
const heat = (d) => { let i = 0; while (i < HOT.length - 2 && HOT[i + 1][0] < d) i++; const [a, b] = [HOT[i], HOT[i + 1]]; return a[1] + ((d - a[0]) / (b[0] - a[0])) * (b[1] - a[1]) }
const DOTS = (() => { const r = seeded(31); return Array.from({ length: 49 }, (_, i) => ({ x: (i % 7) - 3, y: Math.floor(i / 7) - 3, a: r() * 6.3, b: r() * 6.3, c: 0.6 + r() * 0.8 })) })()
const STARS = (() => { const r = seeded(8); return Array.from({ length: 70 }, () => [r() * 100, r() * 100, 0.6 + r() * 1.6, 0.25 + r() * 0.6]) })()

/** What the rock or metal is doing, through a magnifying glass: its particles. */
function Lens({ cx, cy, r, kind, time, color }) {
  const g = r / 3.1
  const at = (d) => {
    if (kind === 'liquid') return [d.x * g + g * 0.55 * Math.sin(time * 1.9 * d.c + d.a) + g * 0.33 * Math.sin(time * 3.1 + d.b), d.y * g + g * 0.55 * Math.cos(time * 1.7 * d.c + d.b) + g * 0.33 * Math.cos(time * 2.7 + d.a)]
    if (kind === 'creep') { const w = 7 * g; const x = d.x * g + time * 7 * (3.5 - d.y); return [((((x + w / 2) % w) + w) % w) - w / 2 + 1.5 * Math.sin(time * 14 + d.a), d.y * g + 1.5 * Math.cos(time * 13 + d.b)] }
    return [d.x * g + 2.2 * Math.sin(time * 19 + d.a), d.y * g + 2.2 * Math.cos(time * 17 + d.b)]
  }
  return (
    <g className="animate-in fade-in duration-300">
      <clipPath id="j63-lens"><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#1b2532" />
      <g clipPath="url(#j63-lens)">{DOTS.map((d, i) => { const [x, y] = at(d); return <circle key={i} cx={cx + x} cy={cy + y} r={g * 0.47} fill={color} stroke={INK} strokeWidth="2.5" /> })}</g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e7edf3" strokeWidth="9" />
    </g>
  )
}

// A slice of the Earth, `HALF` degrees each side of the hole, down to radius km. Close up
// it is far wider than the picture, so its top is cut off at the edges.
function slice(km, px, top) {
  const r = km * px, cy = top + EARTH * px, a = (HALF * Math.PI) / 180
  const edge = r * Math.sin(a), half = Math.min(edge, 3000)
  const pts = []
  for (let i = 0; i <= 80; i++) { const dx = -half + (i / 80) * 2 * half; pts.push([X + dx, cy - Math.sqrt(Math.max(0, r * r - dx * dx))]) }
  if (edge > half) return `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} V 2600 H ${X - half} Z`
  return `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} L ${X} ${cy.toFixed(1)} Z`
}

export function Journey({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [k, setK] = useState(0)
  const [told, setTold] = useState(false)
  const [out, setOut] = useState(false) // slide step 1: the hole close up, until "Zoom out"
  const [zoom, sendZoom] = useGlide(0)
  const [depth, sendDepth] = useGlide(0)
  const time = useClock(k >= 2 && told)
  const layer = LAYERS[k - 2]
  const far = zoom > 0.995
  const go = (n) => {
    setK(n); setTold(false); setOut(n > 1)
    sendZoom(n > 1 ? 1 : 0, 0)
    sendDepth(n >= 2 ? LAYERS[n - 2].stop : 0, n > k && n >= 2 ? 2.2 : 0)
  }
  const away = () => { setOut(true); sendZoom(1, 5) }
  const px = NEAR * (FAR / NEAR) ** zoom
  const top = 330 + (TOP - 330) * zoom
  const ask = [
    [t(lang, 'This lid covers the deepest hole in the world. How deep is it?', 'Ce couvercle ferme le trou le plus profond du monde. Quelle est sa profondeur ?', 'המכסה הזה סוגר את הבור העמוק בעולם. כמה הוא עמוק?'),
      t(lang, '12 kilometres', '12 kilomètres', '12 קילומטר'),
      t(lang, 'It took about 20 years. The hole is only as wide as a football.', 'Il a fallu environ 20 ans. Le trou est large comme un ballon de football.', 'זה לקח בערך 20 שנה. הבור רחב רק כמו כדורגל.')],
    [t(lang, 'How far is it to the centre of the Earth?', 'Quelle distance jusqu’au centre de la Terre ?', 'כמה רחוק מרכז כדור הארץ?'),
      t(lang, 'About 6400 km', 'Environ 6400 km', ltr('6400 km')),
      t(lang, 'The hole is too small to see!', 'Le trou est trop petit pour le voir !', 'הבור קטן מכדי לראות אותו!')],
    [t(lang, 'The crust: solid or liquid?', 'La croûte : solide ou liquide ?', 'הקרום: מוצק או נוזל?'),
      t(lang, 'Solid rock', 'De la roche solide', 'סלע מוצק'),
      t(lang, 'The thin line at the top: about 35 km.', 'La ligne fine tout en haut : 35 km environ.', 'הקו הדק למעלה: רק בערך 35 ק"מ.')],
    [t(lang, 'The mantle is very hot. Does it move?', 'Le manteau est très chaud. Est-ce qu’il bouge ?', 'המעטפת חמה מאוד. האם היא זזה?'),
      t(lang, 'Hot rock that flows', 'De la roche chaude qui coule', 'סלע חם שזורם'),
      t(lang, 'Very, very slowly: a few centimetres a year.', 'Très, très lentement : quelques centimètres par an.', 'לאט מאוד: כמה סנטימטרים בשנה.')],
    [t(lang, 'The outer core: solid or liquid?', 'Le noyau externe : solide ou liquide ?', 'הליבה החיצונית: מוצק או נוזל?'),
      t(lang, 'Liquid metal', 'Du métal liquide', 'מתכת נוזלית'),
      t(lang, 'Iron and nickel, very hot.', 'Du fer et du nickel, très chauds.', 'ברזל וניקל, חמים מאוד.')],
    [t(lang, 'The inner core is even hotter. Solid or liquid?', 'Le noyau interne est encore plus chaud. Solide ou liquide ?', 'הליבה הפנימית חמה עוד יותר. מוצק או נוזל?'),
      t(lang, 'Solid metal!', 'Du métal solide !', 'מתכת מוצקה!'),
      t(lang, 'The whole Earth presses on it.', 'Toute la Terre appuie dessus.', 'כל כדור הארץ לוחץ עליה.')],
  ][k]
  const next = [
    t(lang, 'See it from the side', 'Le voir de côté', 'מבט מהצד'),
    t(lang, 'Go down', 'Descendre', 'יורדים'),
    t(lang, 'Go down', 'Descendre', 'יורדים'),
    t(lang, 'Go down', 'Descendre', 'יורדים'),
    t(lang, 'Go down', 'Descendre', 'יורדים'),
  ][k]
  const eyebrow = t(lang, 'Say it first · true scale · page 212', 'Dis-le d’abord · à l’échelle · page 212', 'אמרו קודם · בקנה מידה אמיתי · עמוד 212')
  const title = t(lang, 'Journey to the Centre', 'Voyage au centre', 'מסע אל המרכז')
  const foot = (
    <Foot
      button={k === 1 && !out
        ? <Btn big tone="orange" icon={ZoomOut} onClick={away}>{say(lang, t(lang, 'Zoom out', 'Voir de plus loin', 'מתרחקים'))}</Btn>
        : told && k < 5 && <Btn big tone="orange" icon={k ? ArrowDown : Eye} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>}
      again={<Again lang={lang} dark onClick={() => go(0)} disabled={k === 0 && !told} />}
    >
      {k === 0 ? (
        <Ask lang={lang} open={told} onToggle={() => setTold((v) => !v)} question={ask[0]} why={<span className="block text-balance">{ask[2]}</span>}>{ask[1]}</Ask>
      ) : (
        <div className="flex w-[44vw] max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
          <Card lang={lang}>{k === 1 && !out ? t(lang, 'Is the bottom of this hole near the centre of the Earth?', 'Le fond de ce trou est-il près du centre de la Terre ?', 'האם התחתית של הבור הזה קרובה למרכז כדור הארץ?') : ask[0]}</Card>
          {(k > 1 || out) && <Answer open={told} onToggle={() => { if (k > 1 || far) setTold((v) => !v) }} why={<span className="block text-balance">{ask[2]}</span>} lang={lang} big><span className="block text-balance">{ask[1]}</span></Answer>}
        </div>
      )}
    </Foot>
  )
  if (k === 0) return <Page photo={lid} at="50% 50%" alt={t(lang, 'A rusty metal lid in the ground', 'Un couvercle de métal rouillé dans le sol', 'מכסה מתכת חלוד באדמה')}><Heading lang={lang} eyebrow={eyebrow} title={title} />{foot}</Page>

  const cap = [X, top + depth * px]
  const lit = (i) => i < k - 2 || (i === k - 2 && told)
  const hill = 3.143 * px, hx = X + 175
  const label = (x, y, words, size, anchor = 'middle', fill = '#ffffff') => <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke="#07111c" strokeWidth={size * 0.2} paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{words}</text>
  const mid = (i) => { const [a, b] = [LAYERS[i].km, LAYERS[i + 1]?.km ?? 0]; return LOW - ((a + b) / 2) * FAR }
  const wide = (y) => (LOW - y) * Math.tan((HALF * Math.PI) / 180)
  const about = (v) => (v < 100 ? Math.round(v / 5) * 5 : Math.round(v / 100) * 100)
  const deep = depth < 100 ? Math.round(depth) : Math.round(depth / 50) * 50

  return (
    <Page className="bg-[#070d18]">
      {STARS.map(([x, y, r, o], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r * 1.6, height: r * 1.6, opacity: o * zoom }} />)}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6fb2dc] to-[#cfe6f3]" style={{ opacity: Math.max(0, 1 - zoom * 1.6) }} />
      <svg viewBox="0 0 860 900" preserveAspectRatio="xMidYMid meet" className="absolute right-0 top-0 h-full w-[56%] overflow-visible max-sm:left-0 max-sm:top-[13%] max-sm:h-[54%] max-sm:w-full" role="img" aria-label={t(lang, 'A slice of the Earth, from the ground to the centre', 'Une tranche de la Terre, du sol jusqu’au centre', 'פרוסה של כדור הארץ, מהקרקע ועד המרכז')}>
        <defs>
          <radialGradient id="j63-mantle" gradientUnits="userSpaceOnUse" cx={X} cy={LOW} r={EARTH * FAR}><stop offset="0.54" stopColor="#ff7a45" /><stop offset="0.8" stopColor="#d6452a" /><stop offset="1" stopColor="#8d2417" /></radialGradient>
          <radialGradient id="j63-outer" gradientUnits="userSpaceOnUse" cx={X} cy={LOW} r={3480 * FAR}><stop offset="0.35" stopColor="#ffd34d" /><stop offset="1" stopColor="#f58a1f" /></radialGradient>
          <radialGradient id="j63-inner" gradientUnits="userSpaceOnUse" cx={X} cy={LOW} r={1220 * FAR}><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ffe57a" /></radialGradient>
          <clipPath id="j63-cap"><circle cx={cap[0]} cy={cap[1]} r="40" /></clipPath>
        </defs>
        {/* Fansipan, beside the hole */}
        {zoom < 0.6 && <path d={`M ${hx - hill * 1.6} ${top + 3} L ${hx - hill * 0.5} ${top - hill * 0.62} L ${hx - hill * 0.2} ${top - hill * 0.5} L ${hx} ${top - hill} L ${hx + hill * 0.5} ${top - hill * 0.45} L ${hx + hill * 0.8} ${top - hill * 0.55} L ${hx + hill * 1.7} ${top + 3} Z`} fill="#5d8f55" stroke={INK} strokeWidth="3" strokeLinejoin="round" />}
        {LAYERS.map(({ id, km, fill }, i) => (
          <path key={id} d={slice(km, px, top)} fill={lit(i) ? fill : zoom < 0.4 && !i ? '#a98055' : i % 2 ? '#2b3a4d' : '#223042'} stroke={i ? '#0b1420' : lit(0) ? '#ffcf8f' : '#7f93a8'} strokeWidth={i ? 3 : far ? 5 : 3} strokeLinejoin="round" opacity={i && zoom < 0.85 ? 0 : 1} />
        ))}
        {far && LAYERS.map(({ id, name }, i) => {
          const y = i ? mid(i) + 14 : TOP + 2
          return lit(i)
            ? <g key={id}>{i === 0 ? label(X + wide(TOP) - 16, TOP + 52, pick3(lang, name), 42, 'start', '#ffcf8f') : i < 3 ? label(k - 2 === i ? X - 26 : X, y + (k - 2 === i ? 86 : 12), pick3(lang, name), 42) : label(X + wide(y) + 34, y + 6, pick3(lang, name), 42, 'start')}</g>
            : i > 0 && !(k === 1 && told) && <text key={id} x={X} y={y + 10} fontFamily={FONT} fontSize="64" fontWeight="900" fill="#8397ab" textAnchor="middle" opacity={k >= 2 ? 1 : 0.7}>?</text>
        })}
        {/* the hole */}
        {zoom < 0.9 && <path d={`M ${X} ${top} V ${top + 12.3 * px}`} stroke="#07111c" strokeWidth={Math.max(1.5, 11 * (1 - zoom))} />}
        {zoom < 0.14 && (
          <g>
            <path d={`M ${X - 34} ${top + 4} V ${top + 12.3 * px - 3} M ${X - 46} ${top + 20} l 12 -16 l 12 16 M ${X - 46} ${top + 12.3 * px - 19} l 12 16 l 12 -16`} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            {label(X - 60, top + 6.2 * px + 22, ltr('12 km'), 62, 'end')}
            {label(hx + 10, top - hill - 18, ltr('Fansipan 3 km'), 36)}
          </g>
        )}
        {k === 1 && told && far && (
          <g>
            <path d={`M ${X} ${TOP + 8} V ${LOW - 8} M ${X - 16} ${TOP + 30} l 16 -22 l 16 22 M ${X - 16} ${LOW - 30} l 16 22 l 16 -22`} fill="none" stroke="#8ddb5e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {k >= 2 && far && (
          <g>
            <path d={`M ${X} ${TOP} V ${cap[1]}`} stroke="#ffffff" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
            {told && <path d={`M ${cap[0] + 38} ${cap[1] + 12} L 690 566`} stroke="#e7edf3" strokeWidth="4" />}
            {told && <Lens cx={735} cy={560} r={104} kind={['solid', 'creep', 'liquid', 'solid'][k - 2]} time={time} color={layer.dots ?? '#d9a673'} />}
            {told && label(735, 706, t(lang, 'particles', 'particules', 'חלקיקים'), 32)}
            <circle cx={cap[0]} cy={cap[1]} r="40" fill="#e4f2fa" />
            <g clipPath="url(#j63-cap)"><MrBowen x={cap[0]} y={cap[1] - 24} scale={0.84} mood={k >= 4 ? 'dizzy' : 'happy'} /></g>
            <circle cx={cap[0]} cy={cap[1]} r="40" fill="none" stroke="#ffffff" strokeWidth="7" />
          </g>
        )}
      </svg>
      <Heading lang={lang} eyebrow={eyebrow} title={title} />
      {k >= 2 && (
        <div dir="ltr" className="absolute left-[3.4%] top-[27%] flex gap-[2vw] font-black text-white max-sm:hidden short:!top-[30%]" style={SHADOW}>
          {[[`${deep} km`, t(lang, 'deep', 'de profondeur', 'עומק')], [`${about(heat(depth))} °C`, t(lang, 'about how hot', 'environ', 'בערך')]].map(([v, w]) => (
            <div key={w} className="rounded-2xl bg-white/10 px-[1.4vw] py-[0.8vh]">
              <div className="tabular-nums leading-none text-[clamp(1.4rem,min(3.4vw,6vh),4.3rem)] short:!text-2xl">{v}</div>
              <div dir={rtl} className="mt-[0.2em] text-white/80 text-[clamp(0.85rem,min(1.5vw,2.6vh),1.9rem)] short:!text-xs">{w}</div>
            </div>
          ))}
        </div>
      )}
      {foot}
    </Page>
  )
}
