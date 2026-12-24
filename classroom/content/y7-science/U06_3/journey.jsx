// content/y7-science/U06_3/journey.jsx
// JOURNEY TO THE CENTRE — how deep, and is it solid or liquid? (page 212). The class
// answers before every press.
//   0  close up: the deepest hole ever drilled, 12 km (Kola, Russia), beside Fansipan
//   1  zoom out to the whole Earth: 6400 km to the centre; the hole cannot be seen
//   2  the crust: solid rock     3  the mantle: hot rock that flows very slowly
//   4  the outer core: liquid iron and nickel     5  the inner core: SOLID, squeezed
//
// TRUE SCALE. The zoom shrinks one picture about 370 times; the layers of the Earth keep
// their real thicknesses (crust 35, mantle 2855, outer core 2260, inner core 1220 km), so
// the crust is a hair. The slides' other drawings are not to scale and say so.
// The mantle: the book says molten; nearly all of it is solid rock that creeps, so here
// it "flows slowly" and is called neither solid nor liquid. Temperatures are about.
import { useState } from 'react'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, KEY, FONT, TEAL, RULE, MUTED, RED, BLUE, CRUST, MANTLE, OUTER, INNER, GHOST, seeded } from './art.js'
import { t, svgText, fit, ltr } from './words.js'
import { useGlide } from './glide.js'
import { useClock } from './clock.js'
import { Stage, Say } from './parts.jsx'
import lid from './images/kola.jpg'

const EARTH = 6371
const X = 465
const NEAR = 23, FARK = 372 / EARTH            // screen units a km, close up and at the end
const DEPTH = [0, 0, 18, 1500, 4000, 5900]     // where the capsule stops, by step
const HOT = [[0, 20], [35, 800], [2890, 3700], [5150, 5000], [6371, 5300]]
const heat = (d) => { let i = 0; while (i < HOT.length - 2 && HOT[i + 1][0] < d) i++; const [a, b] = [HOT[i], HOT[i + 1]]; return a[1] + ((d - a[0]) / (b[0] - a[0])) * (b[1] - a[1]) }
const DOTS = (() => { const r = seeded(31); return Array.from({ length: 49 }, (_, i) => ({ x: (i % 7) - 3, y: Math.floor(i / 7) - 3, a: r() * 6.3, b: r() * 6.3, c: 0.6 + r() * 0.8 })) })()

/** What the rock or metal is doing, through a magnifying glass: its particles. */
function Lens({ cx, cy, r, kind, time, color }) {
  const at = (d) => {
    if (kind === 'liquid') return [d.x * 27 + 15 * Math.sin(time * 1.9 * d.c + d.a) + 9 * Math.sin(time * 3.1 + d.b), d.y * 27 + 15 * Math.cos(time * 1.7 * d.c + d.b) + 9 * Math.cos(time * 2.7 + d.a)]
    if (kind === 'creep') { const w = 7 * 27; const x = d.x * 27 + time * 7 * (3.5 - d.y); return [((((x + w / 2) % w) + w) % w) - w / 2 + 1.5 * Math.sin(time * 14 + d.a), d.y * 27 + 1.5 * Math.cos(time * 13 + d.b)] }
    return [d.x * 27 + 2.2 * Math.sin(time * 19 + d.a), d.y * 27 + 2.2 * Math.cos(time * 17 + d.b)]
  }
  return (
    <g>
      <clipPath id="m63-lens"><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" />
      <g clipPath="url(#m63-lens)">{DOTS.map((d, i) => { const [x, y] = at(d); return <circle key={i} cx={cx + x} cy={cy + y} r="12.5" fill={color} stroke={INK} strokeWidth="2.5" /> })}</g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth="12" /><circle cx={cx} cy={cy} r={r} fill="none" stroke="#b6c0ca" strokeWidth="6" />
    </g>
  )
}

export function Journey({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [zoom, sendZoom] = useGlide(0)
  const [depth, sendDepth] = useGlide(0)
  const time = useClock(k >= 2)
  const go = (n) => { setK(n); sendZoom(n ? 1 : 0, n === 1 && k === 0 ? 4.5 : 0); sendDepth(DEPTH[n], n > k && n > 1 ? 2.4 : 0) }
  const px = NEAR * (FARK / NEAR) ** zoom
  const top = 134 + (44 - 134) * zoom
  const R = EARTH * px
  // A slice of the Earth, 50° each side of the hole, down to radius r (in km).
  const slice = (km) => {
    const r = km * px, cy = top + R, pts = []
    const edge = r * Math.sin((50 * Math.PI) / 180)
    const half = Math.min(edge, 620)
    if (edge > half) pts.push([-edge, r - r * Math.cos((50 * Math.PI) / 180)])
    for (let i = 0; i <= 48; i++) { const dx = -half + (i / 48) * 2 * half; pts.push([dx, r - Math.sqrt(Math.max(0, r * r - dx * dx))]) }
    if (edge > half) pts.push([edge, r - r * Math.cos((50 * Math.PI) / 180)])
    return `M ${pts.map(([dx, dy]) => `${(X + dx).toFixed(1)} ${(cy - r + dy).toFixed(1)}`).join(' L ')} L ${X} ${cy.toFixed(1)} Z`
  }
  const far = zoom > 0.995
  const LAYERS = [
    { km: EARTH, from: 2, fill: CRUST, soil: true },
    { km: EARTH - 35, from: 3, fill: MANTLE, q: 4900 },
    { km: 3480, from: 4, fill: OUTER, q: 2350 },
    { km: 1220, from: 5, fill: INNER, q: 0 },
  ]
  const FACTS = {
    2: { name: ['the crust', 'la croûte', 'הקרום'], fill: CRUST, kind: 'solid', dots: '#b07a4a', word: ['SOLID', 'SOLIDE', 'מוצק'], sub: ['rock', 'de la roche', 'סלע'] },
    3: { name: ['the mantle', 'le manteau', 'המעטפת'], fill: MANTLE, kind: 'creep', dots: '#e08a6a', word: ['flows slowly', 'coule lentement', 'זורמת לאט'], sub: ['very hot rock', 'roche très chaude', 'סלע חם מאוד'] },
    4: { name: ['the outer core', 'le noyau externe', 'הליבה החיצונית'], fill: '#c8740e', kind: 'liquid', dots: '#f3b04f', word: ['LIQUID', 'LIQUIDE', 'נוזל'], sub: ['iron and nickel', 'fer et nickel', 'ברזל וניקל'] },
    5: { name: ['the inner core', 'le noyau interne', 'הליבה הפנימית'], fill: '#a87c00', kind: 'solid', dots: '#ffdf70', word: ['SOLID!', 'SOLIDE !', 'מוצק!'], sub: ['iron and nickel', 'fer et nickel', 'ברזל וניקל'] },
  }
  const f = FACTS[k]
  const line = [
    t(lang, 'The deepest hole in the world is 12 km. How far is it to the centre?', 'Le trou le plus profond du monde fait 12 km. Et jusqu’au centre ?', 'הבור העמוק ביותר בעולם: 12 ק"מ. כמה רחוק המרכז?'),
    t(lang, 'The crust is the outside layer. Is it solid or liquid?', 'La croûte est la couche du dehors. Solide ou liquide ?', 'הקרום הוא השכבה החיצונית. מוצק או נוזל?'),
    t(lang, 'It is thinner than this line! Next is the mantle: solid or liquid?', 'Elle est plus fine que ce trait ! Ensuite, le manteau : solide ou liquide ?', 'הוא דק יותר מהקו הזה! עכשיו המעטפת: מוצק או נוזל?'),
    t(lang, 'It moves a few centimetres a year. Next is the outer core: solid or liquid?', 'Il bouge de quelques centimètres par an. Ensuite, le noyau externe ?', 'היא זזה כמה סנטימטרים בשנה. עכשיו הליבה החיצונית: מוצק או נוזל?'),
    t(lang, 'It is molten: hot and liquid. The inner core is hotter: solid or liquid?', 'Il est en fusion : chaud et liquide. Le noyau interne est plus chaud : solide ou liquide ?', 'היא מותכת: חמה ונוזלית. הליבה הפנימית חמה יותר: מוצק או נוזל?'),
    t(lang, 'The whole Earth squeezes it, so it stays solid.', 'Toute la Terre appuie dessus : il reste solide.', 'כל כדור הארץ לוחץ עליה, ולכן היא נשארת מוצקה.'),
  ][k]
  const next = [t(lang, 'Zoom out', 'Zoom arrière', 'התרחקו'), t(lang, 'The crust', 'La croûte', 'הקרום'), t(lang, 'The mantle', 'Le manteau', 'המעטפת'), t(lang, 'The outer core', 'Le noyau externe', 'הליבה החיצונית'), t(lang, 'The inner core', 'Le noyau interne', 'הליבה הפנימית')][Math.min(k, 4)]
  const cap = [X, top + depth * px]
  const hill = 3.143 * px, hx = X + 250 * (1 - zoom) + 8
  const about = (v) => (v < 100 ? Math.round(v) : Math.round(v / 100) * 100).toLocaleString('en-US').replace(',', ' ')
  const km = depth < 100 ? Math.round(depth) : Math.round(depth / 50) * 50
  const small = (x, y, text, fill = KEY, anchor = 'middle', size = 30) => <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke="#ffffff" strokeWidth="7" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{text}</text>

  return (
    <Stage lang={lang} big={big} k={k} last={5} next={next} go={go}>
      <defs><clipPath id="m63-view"><rect x="24" y="14" width="882" height="414" rx="16" /></clipPath><clipPath id="m63-cap"><circle cx={cap[0]} cy={cap[1]} r="25" /></clipPath></defs>
      <g clipPath="url(#m63-view)">
        <rect x="24" y="14" width="882" height="414" fill={zoom > 0.6 ? '#eef3f8' : '#e4f2fa'} />
        {/* Fansipan, and the slice of the Earth */}
        <path d={`M ${hx - hill * 1.5} ${top + 2} L ${hx - hill * 0.5} ${top - hill * 0.62} L ${hx - hill * 0.2} ${top - hill * 0.5} L ${hx} ${top - hill} L ${hx + hill * 0.5} ${top - hill * 0.45} L ${hx + hill * 0.8} ${top - hill * 0.55} L ${hx + hill * 1.6} ${top + 2} Z`} fill="#8fb27a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        {LAYERS.map(({ km: r, from, fill, soil }) => (
          <path key={r} d={slice(r)} fill={k >= from ? fill : soil && !k ? '#c9a27a' : GHOST} stroke={soil && k >= 2 ? CRUST : INK} strokeWidth={soil && k >= 2 ? 6 : 2.5} strokeLinejoin="round" opacity={!soil && zoom < 0.9 ? 0 : 1} />
        ))}
        {far && LAYERS.map(({ km: r, from, q }) => q != null && k < from && <text key={r} x={X} y={top + R - q * px + 16} fontFamily={FONT} fontSize="46" fontWeight="900" fill="#aab2ba" textAnchor="middle">?</text>)}
        {/* the hole */}
        {zoom < 0.9 && <path d={`M ${X} ${top} V ${top + 12 * px}`} stroke={INK} strokeWidth={Math.max(1.5, 9 * (1 - zoom))} />}
        {zoom < 0.05 && (
          <g>
            <path d={`M ${X + 30} ${top + 4} V ${top + 12 * NEAR - 4}`} stroke={BLUE} strokeWidth="5" /><path d={`M ${X + 20} ${top + 18} L ${X + 30} ${top + 4} L ${X + 40} ${top + 18} M ${X + 20} ${top + 12 * NEAR - 18} L ${X + 30} ${top + 12 * NEAR - 4} L ${X + 40} ${top + 12 * NEAR - 18}`} fill="none" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
            {small(X + 52, top + 150, ltr('12 km'), BLUE, 'start', 46)}
            {small(hx, top - hill - 14, ltr('Fansipan 3 km'), '#3d731c', 'middle', 30)}
          </g>
        )}
        {k >= 1 && far && (
          <g>
            <path d={`M ${X} ${top} V ${cap[1]}`} stroke={INK} strokeWidth="3" strokeDasharray="4 9" />
            {k === 1 && small(X + 40, top + 22, t(lang, '← the hole is here', '← le trou est ici', 'הבור כאן ←'), RED, 'start')}
            {k === 1 && <g><path d={`M ${X - 318} ${top + 4} V ${top + R - 4} M ${X - 330} ${top + 22} L ${X - 318} ${top + 4} L ${X - 306} ${top + 22} M ${X - 330} ${top + R - 22} L ${X - 318} ${top + R - 4} L ${X - 306} ${top + R - 22}`} fill="none" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />{small(X - 300, top + R - 24, ltr('6400 km'), BLUE, 'start', 40)}</g>}
          </g>
        )}
        {(far || zoom < 0.05) && (
          <g>
            <path d={`M ${cap[0] - 15} ${cap[1] + 18} L ${cap[0]} ${cap[1] + 42} L ${cap[0] + 15} ${cap[1] + 18} Z`} fill="#8d98a3" stroke={INK} strokeWidth="3" opacity={k >= 2 ? 1 : 0} />
            {k >= 2 && <g><circle cx={cap[0]} cy={cap[1]} r="25" fill="#e4f2fa" /><g clipPath="url(#m63-cap)"><MrBowen x={cap[0]} y={cap[1] - 14} scale={0.52} mood={k >= 4 ? 'dizzy' : 'happy'} /></g><circle cx={cap[0]} cy={cap[1]} r="25" fill="none" stroke={INK} strokeWidth="6" /></g>}
          </g>
        )}
      </g>
      <rect x="24" y="14" width="882" height="414" rx="16" fill="none" stroke={RULE} strokeWidth="3" />

      {k === 0 && (
        <g>
          <clipPath id="m63-lid"><rect x="930" y="14" width="546" height="350" rx="16" /></clipPath>
          <image href={lid} x="930" y="14" width="546" height="350" preserveAspectRatio="xMidYMid slice" clipPath="url(#m63-lid)" />
          <text x="1203" y="408" fontFamily={FONT} fontSize={fit(t(lang, 'the lid on the hole, in Russia', 'le couvercle du trou, en Russie', 'המכסה של הבור, ברוסיה'), 540, 32)} fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'the lid on the hole, in Russia', 'le couvercle du trou, en Russie', 'המכסה של הבור, ברוסיה')}</text>
        </g>
      )}
      {k === 1 && (
        <g>
          <rect x="930" y="14" width="546" height="414" rx="16" fill="#f2f8fb" stroke={TEAL} strokeWidth="4" />
          <text x="1203" y="170" fontFamily={FONT} fontSize="112" fontWeight="900" fill={BLUE} textAnchor="middle">6400 km</text>
          <text x="1203" y="230" fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{t(lang, 'to the centre', 'jusqu’au centre', 'עד המרכז')}</text>
          <text x="1203" y="330" fontFamily={FONT} fontSize={fit(t(lang, 'The hole is too small to see.', 'Le trou est trop petit pour être vu.', 'הבור קטן מכדי לראות אותו.'), 510, 36)} fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{t(lang, 'The hole is too small to see.', 'Le trou est trop petit pour être vu.', 'הבור קטן מכדי לראות אותו.')}</text>
        </g>
      )}
      {f && (
        <g>
          <rect x="930" y="14" width="546" height="414" rx="16" fill="#ffffff" stroke={f.fill} strokeWidth="5" />
          <path d="M 930 84 V 30 Q 930 14 946 14 H 1460 Q 1476 14 1476 30 V 84 Z" fill={f.fill} />
          <text x="1203" y="64" fontFamily={FONT} fontSize="44" fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{t(lang, ...f.name)}</text>
          <Lens cx={1048} cy={190} r={86} kind={f.kind} time={time} color={f.dots} />
          <text x="1310" y="192" fontFamily={FONT} fontSize={fit(t(lang, ...f.word), 310, 62)} fontWeight="900" fill={f.kind === 'liquid' ? BLUE : f.fill} {...svgText(lang, 'middle')}>{t(lang, ...f.word)}</text>
          <text x="1310" y="246" fontFamily={FONT} fontSize={fit(t(lang, ...f.sub), 310, 36)} fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t(lang, ...f.sub)}</text>
          {[[950, t(lang, 'how deep', 'profondeur', 'עומק'), k === 2 ? '0–35 km' : `${about(km)} km`], [1210, t(lang, 'about how hot', 'température, environ', 'חום, בערך'), k === 2 ? '20–800 °C' : `${about(heat(depth))} °C`]].map(([x, word, v]) => (
            <g key={x}>
              <rect x={x} y="306" width="246" height="106" rx="14" fill="#f7fafc" stroke={RULE} strokeWidth="3" />
              <text x={x + 123} y="342" fontFamily={FONT} fontSize={fit(word, 226, 27)} fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>{word}</text>
              <text x={x + 123} y="394" fontFamily={FONT} fontSize={fit(v, 220, 44)} fontWeight="900" fill={INK} textAnchor="middle">{v}</text>
            </g>
          ))}
        </g>
      )}
      <Say lang={lang} text={line} />
    </Stage>
  )
}
