// content/y7-science/U06_5/parts.jsx
// The pieces the models of 6.5 share. The page, its cards and buttons are 6.2's (U06_2/page.jsx).
//   Word         a label with a dark edge, for the space pictures
//   Tag          the name of a picture ("from space"), on a dark plate
//   NotToScale   the small note every space picture carries
//   TwoPanes     a full page of two pictures of the same moment: from Vietnam, from space
//   Question     a question and, right under it, its answer; both in the left picture
//   FromVietnam  the sky of slides 7 and 10 over a real coast: every size and place comes from
//                seen() in sky.js, and it goes dark only when all of the Sun is hidden
//   Sight        the straight lines from an eye to the two edges of the lamp or the Sun; a line
//                that meets the ball or the Moon stops there
//   Corona       the photograph of a total eclipse, its black disc `r` wide (the strip, slide 12)
import { Answer } from '../../../src/components/Answers.jsx'
import { Page, Heading, Card, Foot } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { FONT, stars } from './art.js'
import { t, svgText } from './words.js'
import { dimness, ease } from './sky.js'
import { useKey } from './glide.js'
import totalPic from './images/total-solar.jpg'
import coastPic from '../U06_3/images/ganh-da-dia.jpg' // Gành Đá Đĩa in Phú Yên, from 6.3

export function Word({ lang, x, y, size = 30, anchor = 'middle', fill = '#ffffff', edge = '#1a2850', children }) {
  return <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke={edge} strokeWidth={edge ? 7 : 0} paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{children}</text>
}

/** Where the straight line from `a` to `b` first meets the disc, or null. */
function meets(a, b, disc) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const along = ((disc.x - a[0]) * dx + (disc.y - a[1]) * dy) / L
  const off = Math.abs((disc.x - a[0]) * dy - (disc.y - a[1]) * dx) / L
  if (off >= disc.r || along <= 0 || along >= L) return null
  const u = (along - Math.sqrt(disc.r * disc.r - off * off)) / L
  return [a[0] + dx * u, a[1] + dy * u]
}

export function Sight({ from, lamp, ball, color = '#1a5fa8', opacity = 1 }) {
  const L = Math.hypot(lamp.x - from.x, lamp.y - from.y)
  const turn = Math.asin(lamp.r / L), to = Math.atan2(lamp.y - from.y, lamp.x - from.x), far = Math.sqrt(L * L - lamp.r * lamp.r)
  return (
    <g opacity={opacity} fill="none" strokeLinecap="round">
      {[turn, -turn].map((d) => {
        const end = [from.x + far * Math.cos(to + d), from.y + far * Math.sin(to + d)]
        const hit = meets([from.x, from.y], end, ball)
        const [x, y] = hit || end
        return (
          <g key={d}>
            <line x1={from.x} y1={from.y} x2={x} y2={y} stroke={color} strokeWidth="5" strokeDasharray="14 11" />
            {hit && <path d={`M ${x - 9} ${y - 9} l 18 18 M ${x + 9} ${y - 9} l -18 18`} stroke="#d63b2f" strokeWidth="7" />}
          </g>
        )
      })}
    </g>
  )
}

export function Corona({ id, x, y, r, opacity = 1 }) {
  const w = r / 0.2355
  return (
    <g>
      <radialGradient id={`cor65-${id}`}><stop offset="0.62" stopColor="#ffffff" /><stop offset="0.98" stopColor="#000000" /></radialGradient>
      <mask id={`corm65-${id}`} maskUnits="userSpaceOnUse" x={x - w / 2} y={y - w / 2} width={w} height={w}><rect x={x - w / 2} y={y - w / 2} width={w} height={w} fill={`url(#cor65-${id})`} /></mask>
      <circle cx={x} cy={y} r={r} fill="#05070f" opacity={opacity} />
      <g mask={`url(#corm65-${id})`} opacity={opacity} style={{ mixBlendMode: 'screen' }}><image href={totalPic} x={x - w / 2} y={y - w / 2} width={w} height={w} /></g>
    </g>
  )
}

export function Tag({ lang, className = '', children }) {
  return <span dir={lang === 'he' ? 'rtl' : undefined} className={`rounded-full bg-[#24324a]/85 px-[0.8em] py-[0.12em] font-black text-white text-[clamp(0.85rem,1.7vw,2.1rem)] short:!text-xs ${className}`}>{children}</span>
}

export function NotToScale({ lang, className = '' }) {
  return <span dir={lang === 'he' ? 'rtl' : undefined} className={`font-bold italic text-white/75 text-[clamp(0.75rem,1.5vw,1.85rem)] short:!text-[0.65rem] ${className}`}>{t(lang, 'not to scale', 'pas à l’échelle', 'לא בקנה מידה')}</span>
}

/** `only`: on a phone a question has just the picture it is about: 'left', 'right' or, for a step without a question, neither. */
export function TwoPanes({ lang, eyebrow, title, names, left, right, only, button, again, children }) {
  return (
    <Page className="bg-black">
      <div className={`absolute inset-0 grid grid-cols-[47%_53%] max-sm:top-[17%] max-sm:grid-cols-1 ${only ? 'max-sm:bottom-[43%] max-sm:grid-rows-1' : 'max-sm:bottom-[24%] max-sm:grid-rows-2'}`}>
        <div className={`relative overflow-hidden border-e-4 border-white max-sm:border-b-4 max-sm:border-e-0 ${only === 'right' ? 'max-sm:hidden' : ''}`}>
          {left}
          <Tag lang={lang} className="absolute bottom-2 left-3 sm:hidden">{names[0]}</Tag>
        </div>
        <div className={`relative overflow-hidden bg-black ${only === 'left' ? 'max-sm:hidden' : ''}`}>
          {right}
          <Tag lang={lang} className="absolute left-[3%] top-[18.5%] max-sm:top-2">{names[1]}</Tag>
          <NotToScale lang={lang} className="absolute right-[4%] top-[19%] max-sm:top-2.5" />
        </div>
      </div>
      <Heading lang={lang} eyebrow={eyebrow} title={title}>
        <Tag lang={lang} className="mt-[1.1vh] inline-block max-sm:hidden">{names[0]}</Tag>
      </Heading>
      <Foot button={button} again={again}>{children}</Foot>
    </Page>
  )
}

export function Question({ lang, still = true, q, a, why, open, onToggle }) {
  return (
    <div className="flex w-[41vw] flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
      <Card lang={lang}>{still ? q : t(lang, 'Watch…', 'Regarde…', 'הסתכלו…')}</Card>
      {still && a && <Answer open={open} onToggle={onToggle} why={why} lang={lang} big small>{a}</Answer>}
    </div>
  )
}

const NIGHT_STARS = stars(-500, -330, 1000, 560, 26, 5)
/** `R`: the Sun, in thousandths of the picture's height. The photo and its sky go dark together. */
export function FromVietnam({ v, lang, R = 112, name = true }) {
  const id = useKey(), rtl = lang === 'he' ? 'rtl' : undefined
  const k = R / v.sun, m = v.ball * k, x = v.apart * k, w = m / 0.471 // the black disc is 47.1 % of the photo
  const dim = dimness(v.cover), all = ease(v.cover, 0.985, 1), glare = (1 - v.cover) ** 0.6
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
      <div className="absolute inset-0" style={{ filter: `brightness(${1 - 0.86 * dim}) saturate(${1 + 0.5 * dim})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#5d88b8] to-[#8fb0d3]" />
        <img src={coastPic} alt={t(lang, 'Rocks, a round boat and the sea in Vietnam, under a blue sky', 'Des rochers, un bateau rond et la mer au Vietnam, sous un ciel bleu', 'סלעים, סירה עגולה והים בווייטנאם, תחת שמיים כחולים')} draggable={false} className="absolute left-0 top-[34%] h-[82%] min-w-full max-w-none object-cover object-left" style={{ maskImage: 'linear-gradient(transparent, #000 16%)', WebkitMaskImage: 'linear-gradient(transparent, #000 16%)' }} />
      </div>
      {/* in a total eclipse the light of far places, still in the Sun, glows along the horizon */}
      <div className="absolute inset-x-0 top-[46%] h-[22%]" style={{ opacity: 0.34 * all, background: 'linear-gradient(transparent, #c8672a 90%, transparent)', mixBlendMode: 'screen' }} />
      <svg viewBox="-500 -500 1000 1000" className="absolute left-1/2 top-[37%] h-[100cqh] w-[100cqh] max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible max-sm:h-[165cqh] max-sm:w-[165cqh]" aria-hidden="true">
        <defs>
          <radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#fff6cf" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6cf" stopOpacity="0" /></radialGradient>
          <radialGradient id={`${id}s`}><stop offset="0.55" stopColor="#fffdf0" /><stop offset="1" stopColor="#ffd84a" /></radialGradient>
          <radialGradient id={`${id}f`}><stop offset="0.6" stopColor="#ffffff" /><stop offset="0.98" stopColor="#000000" /></radialGradient>
          <mask id={`${id}r`} maskUnits="userSpaceOnUse" x={x - w} y={-w} width={2 * w} height={2 * w}><circle cx={x} cy="0" r={w} fill={`url(#${id}f)`} /></mask>
          <clipPath id={`${id}d`}><circle r={R + 1} /></clipPath>
        </defs>
        {all > 0 && <g opacity={all}><Pic svg={NIGHT_STARS} /></g>}
        <circle r={R * (1.5 + 1.9 * glare)} fill={`url(#${id}g)`} opacity={0.9 * glare} />
        {all > 0 && <g mask={`url(#${id}r)`} opacity={all} style={{ mixBlendMode: 'screen' }}><image href={totalPic} x={x - w} y={-w} width={2 * w} height={2 * w} /></g>}
        {/* the Moon cannot be seen beside the Sun: a dotted ring shows where it is */}
        <circle cx={x} r={m} fill="none" stroke="#ffffff" strokeWidth="5" strokeDasharray="3 15" strokeLinecap="round" opacity={0.9 * (1 - all)} />
        {name && <text x={x} y="14" fontSize="44" fontWeight="900" fill="#ffffff" textAnchor="middle" direction={rtl} opacity={ease(v.cover, 0.12, 0)}>{t(lang, 'Moon', 'Lune', 'ירח')}</text>}
        <circle r={R} fill={`url(#${id}s)`} opacity={1 - all} />
        <g clipPath={`url(#${id}d)`}><circle cx={x} r={m} fill="#16233f" /></g>
        {all > 0 && <circle cx={x} r={m} fill="#04060d" opacity={all} />}
      </svg>
    </div>
  )
}
