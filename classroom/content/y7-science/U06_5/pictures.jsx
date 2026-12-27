// content/y7-science/U06_5/pictures.jsx
// The pictures beside two notes, each filling its half of the slide:
//   TwoSuns       slide 11: a total and a partial eclipse, two real photos, whole, each with its name
//   LunarPicture  slide 16: Sun, Earth, Moon in a line with the Earth's shadow (worked out in
//                 sky.js), over the red Moon photographed in Vietnam
import { shadowOf } from './sky.js'
import { t } from './words.js'
import { NotToScale, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'
import redPic from './images/lunar-total.jpg'
import totalPic from './images/total-solar.jpg'
import partialPic from './images/partial-solar.jpg'

const SUNB = { x: 10, y: 150, r: 104 }, EARTH = { x: 400, y: 150, r: 66 }, MOON = { x: 672, y: 150, r: 19 }
const CONE = shadowOf(SUNB, EARTH).darkPath(4000)

const FADE = 'radial-gradient(closest-side, #000 78%, transparent)' // the photo's square edge melts into the black
/** A photo on black, whole, with its name beside it. */
function Named({ src, up = '0%', name, how, lang, big }) {
  return (
    <div className="relative min-h-0 overflow-hidden bg-black">
      <img src={src} alt={name} draggable={false} className="absolute left-[1%] top-1/2 aspect-square h-[112%] max-w-none" style={{ transform: `translateY(calc(-50% + ${up}))`, maskImage: FADE, WebkitMaskImage: FADE }} />
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`absolute inset-y-0 right-[3%] flex w-[44%] flex-col items-center justify-center text-center font-black leading-tight text-white ${big ? 'text-[clamp(1.6rem,3.3vw,4.2rem)]' : 'text-3xl'} max-sm:!w-[38%] max-sm:!text-lg`}>{name}<span className="text-[0.55em] font-bold text-white/85">{how}</span></div>
    </div>
  )
}

export function TwoSuns({ lang = 'en', isDisplayMode: big = false }) {
  const rows = [
    [totalPic, '0%', t(lang, 'total', 'totale', 'מלא'), t(lang, 'all of the Sun', 'tout le Soleil', 'כל השמש')],
    [partialPic, '-3%', t(lang, 'partial', 'partielle', 'חלקי'), t(lang, 'a part of the Sun', 'une partie du Soleil', 'חלק מהשמש')],
  ]
  return (
    <div className="absolute inset-0 grid grid-rows-2 gap-1.5 bg-white">
      {rows.map(([src, up, name, how]) => <Named key={src} src={src} up={up} name={name} how={how} lang={lang} big={big} />)}
    </div>
  )
}

export function LunarPicture({ lang = 'en', isDisplayMode: big = false }) {
  return (
    <div className="absolute inset-0 grid grid-rows-[1fr_1fr] gap-1.5 bg-white">
      <div className="relative min-h-0 overflow-hidden bg-black">
        <svg viewBox="0 0 800 300" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMinYMid meet" role="img" aria-label={t(lang, 'The Sun, the Earth and the Moon in a line. The Moon is in the Earth’s shadow', 'Le Soleil, la Terre et la Lune en ligne. La Lune est dans l’ombre de la Terre', 'השמש, כדור הארץ והירח בקו ישר. הירח בתוך הצל של כדור הארץ')}>
          <Sunbeam sun={SUNB} wide={330} far={800}><path d={CONE} /></Sunbeam>
          <Sun {...SUNB} glow={1.4} tx={56} size={38} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
          <Earth {...EARTH} turn={180} /><Moon {...MOON} red={1} />
          <Word lang={lang} x={EARTH.x} y={258} size={36} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
          <Word lang={lang} x={MOON.x} y={118} size={36} edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
          <Word lang={lang} x={MOON.x - 28} y={258} size={34} fill="#ffc65c" edge="#0a0a0a">{t(lang, 'Earth’s shadow', 'son ombre', 'הצל שלו')}</Word>
        </svg>
        <NotToScale lang={lang} className="absolute right-[3%] top-[3%]" />
      </div>
      <Named src={redPic} up="3%" lang={lang} big={big} name={t(lang, 'a red Moon', 'une Lune rouge', 'ירח אדום')} how={t(lang, 'a real photo, from Vietnam', 'une vraie photo, du Vietnam', 'צילום אמיתי, מווייטנאם')} />
    </div>
  )
}
