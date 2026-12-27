// content/y7-science/U06_4/map.jsx
// The three maps of 6.4, on satellite land (land.jsx).
//
//   WhereMap  slide 3, a full page with the Pacific in the middle. The class points first; then the
//             real things arrive, one kind a press:
//     0  only the land                 1  every big earthquake of eleven years, in order
//     2  97 volcanoes. Why there?      3  the answer: the edges of the tectonic plates
//     4  the Ring of Fire, with its name on it, and a star on Hội An. Is Hội An on it? No
//   AsiaMap   slide 4's picture: the plates round us, their names, their boundaries
//   FeltMap   slide 23, a full page: the earthquake of 28 July 2024 at Kon Plông. Big or small?
//
// REAL DATA (quakes.js): earthquakes of magnitude 6.5 or more from the U.S. Geological Survey,
// 2014 to 2024; volcanoes from NOAA; plate edges from Bird (2003), 6.3's map.
import { useMemo, useState } from 'react'
import { Check, ChevronRight, Hand, X } from 'lucide-react'
import { Answer } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Foot, Ask, Again } from '../U06_2/page.jsx'
import { FONT } from '../U06_3/art.js'
import { HOI_AN } from '../U06_3/world.js'
import { MapPage, Pin, Tag as Label } from '../U06_3/bits.jsx'
import { usePhone } from '../U06_3/phone.js'
import { t, say, svgText } from './words.js'
import { QUAKES, VOLCANOES, RING } from './quakes.js'
import { mapOf } from './pacific.js'
import { World, Close } from './land.jsx'
import { useRun } from './run.js'

const EDGE = '#ff4133', QUAKE = '#ffe45c', LAVA = '#ff7a1a', FIRE = '#ffb02e'
/** Plate edges: red on a dark line, so they show on land and on sea. */
const Edges = ({ d, w = 5, o = 1 }) => (
  <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}><path d={d} stroke="#07111c" strokeOpacity="0.6" strokeWidth={w * 1.9} /><path d={d} stroke={EDGE} strokeWidth={w} /></g>
)

// ── 3. Where does it happen? ───────────────────────────────────────────────
const BOX = [0, 0, 1600, 609]
const MAP = mapOf({ x: 0, y: 0, w: 1600, h: 609, west: -30, east: 330, north: 75, south: -62 })
const DROP = 10 // seconds for the eleven years
const N = QUAKES.length / 4
const SPOTS = Array.from({ length: N }, (_, i) => { const [lon, lat, m, y] = QUAKES.slice(i * 4, i * 4 + 4); const [x, yy] = MAP.put(lon / 10, lat / 10); return { x, y: yy, m: m / 10, year: 2014 + y } })
const size = (m) => (m >= 8 ? 2 : m >= 7 ? 1 : 0)
const WIDE = [11, 17, 26]
const CONES = Array.from({ length: VOLCANOES.length / 2 }, (_, i) => MAP.put(VOLCANOES[i * 2] / 10, VOLCANOES[i * 2 + 1] / 10))
const cone = (x, y, s) => `M ${(x - 10 * s).toFixed(1)} ${(y + 8 * s).toFixed(1)} L ${x.toFixed(1)} ${(y - 11 * s).toFixed(1)} L ${(x + 10 * s).toFixed(1)} ${(y + 8 * s).toFixed(1)} Z`

export function WhereMap({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [no, setNo] = useState(false)
  const [s, run, jump] = useRun()
  const phone = usePhone()
  const edges = useMemo(() => MAP.edges(), [])
  const ring = useMemo(() => MAP.line(RING), [])
  const go = (n) => { setK(n); run([0, DROP, 1.4, 1.4, 60][n]) }

  const shown = k === 0 ? 0 : k === 1 ? Math.min(N, Math.round((s / DROP) * N)) : N
  const falling = k === 1 && shown < N
  const dots = WIDE.map((_, c) => SPOTS.slice(0, shown).filter((q) => size(q.m) === c).map((q) => `M ${q.x.toFixed(1)} ${q.y.toFixed(1)} h 0.01`).join(' '))
  const fresh = falling ? SPOTS.slice(Math.max(0, shown - 12), shown) : []
  const cones = k < 2 ? '' : CONES.slice(0, k === 2 ? Math.round((Math.min(1.4, s) / 1.4) * CONES.length) : CONES.length).map(([x, y]) => cone(x, y, 1)).join(' ')
  const glow = k === 4 ? 0.62 + 0.25 * Math.sin(s * 3.2) : 0
  const [hx, hy] = MAP.put(...HOI_AN)
  const [mx, my] = MAP.put(phone ? 184 : 196, 4)
  const year = shown ? SPOTS[shown - 1].year : 2014

  const prompt = [
    t(lang, 'Where do big earthquakes happen? Point at the map.', 'Où y a-t-il de grands tremblements de terre ? Montre sur la carte.', 'איפה קורות רעידות אדמה גדולות? הצביעו על המפה.'),
    falling ? t(lang, 'Every dot is a real earthquake. What shape do they make?', 'Chaque point est un vrai tremblement de terre. Quelle forme font-ils ?', 'כל נקודה היא רעידת אדמה אמיתית. איזו צורה הן יוצרות?')
      : t(lang, 'They make lines! Where are the volcanoes? Point.', 'Ils forment des lignes ! Où sont les volcans ? Montre.', 'הן יוצרות קווים! איפה הרי הגעש? הצביעו.'),
    t(lang, 'The volcanoes are in nearly the same places. Why there?', 'Les volcans sont presque aux mêmes endroits. Pourquoi là ?', 'הרי הגעש נמצאים כמעט באותם מקומות. למה דווקא שם?'),
    t(lang, 'At the edges of the tectonic plates!', 'Aux bords des plaques tectoniques !', 'בקצוות של הלוחות הטקטוניים!'),
    t(lang, 'This is the Ring of Fire. Is Hội An on it?', 'C’est la ceinture de feu. Hội An est-elle dessus ?', 'זו טבעת האש. האם הוי אן נמצאת עליה?'),
  ][k]
  const next = [t(lang, 'Show 11 years', 'Montrer 11 ans', 'מראים 11 שנים'), t(lang, 'Show the volcanoes', 'Montrer les volcans', 'מראים את הרי הגעש'), null, t(lang, 'Show the Ring of Fire', 'Montrer la ceinture de feu', 'מראים את טבעת האש')][k]
  const rows = [
    [1, t(lang, 'big earthquake, 2014–2024', 'grand tremblement de terre, 2014–2024', 'רעידת אדמה גדולה, 2014–2024'), <circle key="q" r="11" fill={QUAKE} stroke="#07111c" strokeWidth="2" />],
    [2, t(lang, 'volcano', 'volcan', 'הר געש'), <path key="v" d={cone(0, 0, 1.2)} fill={LAVA} stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />],
    [3, t(lang, 'edge of a plate', 'bord d’une plaque', 'קצה של לוח'), <path key="e" d="M -14 0 H 14" stroke={EDGE} strokeWidth="7" strokeLinecap="round" />],
  ]
  const slot = 'h-full min-h-0 !py-0 short:[&>span]:!text-sm'
  return (
    <MapPage lang={lang} big={big} still
      eyebrow={t(lang, 'Real data · page 217', 'De vraies données · page 217', 'נתונים אמיתיים · עמוד 217')}
      title={t(lang, 'Where Does It Happen?', 'Où cela se passe-t-il ?', 'איפה זה קורה?')}
      prompt={prompt} good={k === 3}
      again={<Again lang={lang} dark onClick={() => { setK(0); setNo(false); jump(0) }} disabled={k === 0} />}
      action={k === 2 ? <Answer open={false} onToggle={() => go(3)} lang={lang} big={big} small className={slot}>{t(lang, 'The edges of the plates', 'Les bords des plaques', 'קצות הלוחות')}</Answer>
        : k === 4 ? <Answer open={no} onToggle={() => setNo((v) => !v)} lang={lang} big={big} small className={slot} why={t(lang, 'We are far from the edge of a plate.', 'Nous sommes loin du bord d’une plaque.', 'אנחנו רחוקים מהקצה של לוח.')}>{t(lang, 'No', 'Non', 'לא')}</Answer>
          : <Btn big={big} tone="orange" icon={ChevronRight} disabled={falling} onClick={() => go(k + 1)}>{say(lang, next)}</Btn>}
    >
      <div className="absolute inset-0 flex flex-col">
        <svg viewBox={phone ? '350 0 900 609' : BOX.join(' ')} preserveAspectRatio="xMidYMid meet" className="min-h-0 w-full flex-1" role="img" aria-label={t(lang, 'A satellite map of the world with the Pacific Ocean in the middle', 'Une carte satellite du monde, avec l’océan Pacifique au milieu', 'מפת לוויין של העולם, עם האוקיינוס השקט באמצע')}>
          <clipPath id="m64-map"><rect width="1600" height="609" rx="16" /></clipPath>
          <g clipPath="url(#m64-map)">
            <World m={MAP} box={BOX} />
            {k === 4 && <path d={ring} fill="none" stroke={FIRE} strokeWidth="50" strokeLinecap="round" strokeLinejoin="round" opacity={glow} />}
            {k >= 3 && <Edges d={edges} o={k === 3 ? Math.min(1, s / 1.2) : 1} />}
            {WIDE.map((w, c) => <path key={c} d={dots[c]} fill="none" stroke="#07111c" strokeWidth={w + 4} strokeLinecap="round" opacity={k >= 3 ? 0.35 : 0.8} />)}
            {WIDE.map((w, c) => <path key={c} d={dots[c]} fill="none" stroke={QUAKE} strokeWidth={w} strokeLinecap="round" opacity={k >= 3 ? 0.7 : 1} />)}
            {cones && <path d={cones} fill={LAVA} stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />}
            {fresh.map((q, i) => { const age = (fresh.length - i) / 12; return <circle key={`${q.x}|${q.y}|${q.year}`} cx={q.x} cy={q.y} r={WIDE[size(q.m)] * (0.6 + age * 2.4)} fill="none" stroke={QUAKE} strokeWidth="5" opacity={1 - age} /> })}
            {falling && <text x={mx} y={my + 40} fontFamily={FONT} fontSize="150" fontWeight="900" fill="#ffffff" stroke="#07111c" strokeWidth="16" paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">{year}</text>}
            {k === 4 && <Label x={mx} y={my} lang={lang} size={58} tone="plain">{t(lang, 'Ring of Fire', 'Ceinture de feu', 'טבעת האש')}</Label>}
            {k === 4 && <Pin x={hx} y={hy} s={1.2} lang={lang} />}
            {k === 4 && <text x={hx - 40} y={hy + 14} fontFamily={FONT} fontSize="42" fontWeight="900" fill="#ffd400" stroke="#07111c" strokeWidth="10" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'end')}>{t(lang, 'Hội An', 'Hội An', 'הוי אן')}</text>}
          </g>
        </svg>
        <div dir={lang === 'he' ? 'rtl' : undefined} className="flex min-h-[clamp(1.4rem,4.4vh,3rem)] shrink-0 flex-wrap items-center justify-center gap-x-[3%] font-black text-white text-[clamp(0.85rem,min(1.6vw,2.9vh),2rem)] short:!text-xs">
          {rows.map(([when, word, mark], i) => (
            <span key={i} className={`flex items-center gap-[0.5em] ${k >= when ? '' : 'invisible'}`}><svg viewBox="-20 -14 40 28" className="h-[1.1em] w-auto" aria-hidden="true">{mark}</svg>{word}</span>
          ))}
        </div>
      </div>
    </MapPage>
  )
}

// ── 4. The plates round us ─────────────────────────────────────────────────
const NEAR = mapOf({ x: 0, y: 0, w: 900, h: 790, west: 90, east: 158.3, north: 42, south: -18 })
export function AsiaMap({ lang = 'en' }) {
  const [hx, hy] = NEAR.put(...HOI_AN)
  const name = (lon, lat, words) => { const [x, y] = NEAR.put(lon, lat); return words.map((w, i) => <text key={w} x={x} y={y + i * 38} fontFamily={FONT} fontSize="34" fontWeight="900" fill="#ffffff" stroke="#07111c" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'middle')}>{w}</text>) }
  return (
    <svg viewBox="0 0 900 790" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A map of East Asia with four tectonic plates and their boundaries', 'Une carte de l’Asie de l’Est avec quatre plaques et leurs limites', 'מפה של מזרח אסיה עם ארבעה לוחות והגבולות שלהם')}>
      <Close m={NEAR} box={[0, 0, 900, 790]} id="m64-near" />
      <Edges d={NEAR.edges()} w={8} />
      {name(108.5, 31.5, t(lang, 'Eurasian|plate', 'plaque|eurasienne', 'הלוח|האירואסייתי').split('|'))}
      {name(133.4, 19, t(lang, 'Philippine|Sea plate', 'plaque de|la mer des|Philippines', 'לוח הים|הפיליפיני').split('|'))}
      {name(151, 25, t(lang, 'Pacific|plate', 'plaque|Pacifique', 'הלוח|הפסיפי').split('|'))}
      {name(106, -11.8, t(lang, 'Indo-Australian|plate', 'plaque indo-|australienne', 'הלוח ההודו-|אוסטרלי').split('|'))}
      <Pin x={hx} y={hy} s={1.05} lang={lang} />
      <text x={hx - 34} y={hy + 12} fontFamily={FONT} fontSize="36" fontWeight="900" fill="#ffd400" stroke="#07111c" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'end')}>{t(lang, 'Hội An', 'Hội An', 'הוי אן')}</text>
    </svg>
  )
}

// ── 23. Hội An felt one ────────────────────────────────────────────────────
const KON = [108.23, 14.78], TRENCH = [119.3, 16.1]
const HOME = mapOf({ x: 0, y: 0, w: 1600, h: 900, west: 85, east: 127.7, north: 28.4, south: 4.4 })
/** A choice to vote on with one hand: left for A, right for B. Without onClick it is only a label. */
export function Vote({ state, letter, onClick, flip, lang, children }) {
  const right = state === 'right'
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag {...(onClick ? { type: 'button', onClick } : {})} data-state={state}
      className={`flex items-center gap-[0.55em] rounded-2xl border-[4px] py-[0.32em] pe-[0.9em] ps-[0.4em] text-start font-black leading-tight shadow-2xl transition-all duration-300 text-[clamp(1.1rem,min(2.5vw,4.4vh),3.1rem)] short:!text-lg ${right ? 'scale-105 border-white bg-[#3d7a1c] text-white' : 'border-transparent bg-white text-slate-900'} ${state === 'faded' || state === 'wrong' ? 'opacity-40' : ''}`}>
      <span className={`flex aspect-square w-[1.6em] shrink-0 items-center justify-center rounded-full ${right ? 'bg-white text-[#3d7a1c]' : 'bg-[#5c2483] text-white'}`}>
        {right ? <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : state === 'wrong' ? <X className="h-[1.1em] w-[1.1em]" strokeWidth={4} /> : letter}
      </span>
      <Hand className={`h-[1.3em] w-[1.3em] shrink-0 ${right ? 'text-white' : 'text-[#5c2483]'} ${flip ? '-scale-x-100' : ''}`} strokeWidth={2.5} aria-hidden="true" />
      <span dir={lang === 'he' ? 'rtl' : undefined}>{children}</span>
    </Tag>
  )
}
export function FeltMap({ lang = 'en' }) {
  const q = useChoice(1)
  const [hx, hy] = HOME.put(...HOI_AN), [kx, ky] = HOME.put(...KON), [ex, ey] = HOME.put(...TRENCH)
  const word = (x, y, w, fill, at) => <text x={x} y={y} fontFamily={FONT} fontSize="42" fontWeight="900" fill={fill} stroke="#07111c" strokeWidth="10" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, at)}>{w}</text>
  return (
    <Page className="bg-[#0f3f66]">
      <style>{'@keyframes u064-ring { from { r: 14px; opacity: 1 } to { r: 120px; opacity: 0 } }'}</style>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A map of Vietnam: Kon Plông, Hội An and the nearest plate boundary', 'Une carte du Vietnam : Kon Plông, Hội An et la limite de plaques la plus proche', 'מפה של וייטנאם: קון פלונג, הוי אן וגבול הלוחות הקרוב ביותר')}>
        <Close m={HOME} box={[0, 0, 1600, 900]} id="m64-home" />
        <Edges d={HOME.edges()} w={9} />
        <path d={`M ${hx + 40} ${hy + 2} L ${ex - 14} ${ey}`} stroke="#ffffff" strokeWidth="6" strokeDasharray="16 12" strokeLinecap="round" />
        <g className="max-sm:hidden">
          <rect x={(hx + ex) / 2 + 26 - 176} y={(hy + ey) / 2 - 34} width="352" height="112" rx="16" fill="#ffffff" />
          <text x={(hx + ex) / 2 + 26} y={(hy + ey) / 2 + 14} fontFamily={FONT} fontSize="38" fontWeight="900" fill="#0f1b2d" {...svgText(lang, 'middle')}>{t(lang, 'about 1200 km', 'environ 1200 km', 'בערך 1200 ק"מ')}</text>
          <text x={(hx + ex) / 2 + 26} y={(hy + ey) / 2 + 58} fontFamily={FONT} fontSize="31" fontWeight="900" fill="#c22a1e" {...svgText(lang, 'middle')}>{t(lang, 'to a plate boundary', 'jusqu’à la limite', 'עד גבול הלוחות')}</text>
        </g>
        {[0, 1, 2].map((i) => <circle key={i} cx={kx} cy={ky} r="14" fill="none" stroke="#ffe45c" strokeWidth="7" style={{ animation: `u064-ring 3s ${i - 3}s linear infinite` }} />)}
        <circle cx={kx} cy={ky} r="13" fill="#ffe45c" stroke="#07111c" strokeWidth="5" />
        <Pin x={hx} y={hy} s={0.95} lang={lang} />
        {word(hx - 34, hy - 6, t(lang, 'Hội An', 'Hội An', 'הוי אן'), '#ffd400', 'end')}
        {word(kx - 30, ky + 24, t(lang, 'Kon Plông', 'Kon Plông', 'קון פלונג'), '#ffe45c', 'end')}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-black/65 to-transparent" />
      <Heading lang={lang} eyebrow={t(lang, 'It was felt here · vote with one hand', 'On l’a senti ici · vote avec une main', 'הרגישו את זה כאן · הצביעו ביד אחת')} title={t(lang, 'Hội An Felt One', 'Hội An l’a senti', 'הרגישו בהוי אן')} />
      <div className="absolute right-[3.4%] top-[15%] flex flex-col items-stretch gap-[1.8vh]">
        <Vote state={q.state(0)} letter="A" flip onClick={() => q.pick(0)} lang={lang}>{t(lang, 'big', 'grand', 'גדולה')}</Vote>
        <Vote state={q.state(1)} letter="B" onClick={() => q.pick(1)} lang={lang}>{t(lang, 'small', 'petit', 'קטנה')}</Vote>
      </div>
      <Foot again={<Again lang={lang} dark onClick={q.toggle} disabled={!q.open} />}>
        <Ask lang={lang} open={q.open} onToggle={q.toggle}
          question={t(lang, '28 July 2024: tables in Hội An shook. The magnitude was 5.0. Was it big or small?', '28 juillet 2024 : à Hội An, les tables ont tremblé. La magnitude était de 5.0. Grand ou petit ?', '28 ביולי 2024: בהוי אן השולחנות רעדו. המגניטודה הייתה 5.0. גדולה או קטנה?')}
          why={t(lang, 'Every dot on our map was 6.5 or more.', 'Sur notre carte, chaque point faisait 6.5 ou plus.', 'כל נקודה במפה שלנו הייתה 6.5 או יותר.')}>
          {t(lang, 'B: small', 'B : petit', 'תשובה B: קטנה')}
        </Ask>
      </Foot>
    </Page>
  )
}
