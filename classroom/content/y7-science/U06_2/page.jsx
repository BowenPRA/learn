// content/y7-science/U06_2/page.jsx
// The parts of a full-page photo slide (slides.js gives these `layout: ['game']`,
// an array, so the clicker still turns the page), and Photo and Photos: pictures that
// fill the whole frame of an ordinary slide, with no white border round them.
import { t } from './words.js'
import { SHADOW } from './look.js'

export function Page({ photo, alt, at = '50% 50%', shade = 'bg-gradient-to-b from-black/65 via-transparent to-black/55', className = 'bg-black', children }) {
  return (
    <div dir="ltr" className={`relative min-h-0 flex-1 select-none overflow-hidden ${className}`}>
      {photo && <img src={photo} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: at }} />}
      {photo && <div className={`absolute inset-0 ${shade}`} />}
      {children}
    </div>
  )
}

export function Heading({ lang, eyebrow, title }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    // on the left in every language: the clock, the answers and the deck's own buttons are on the right
    <div dir={rtl} className="pointer-events-none absolute left-[3.4%] top-[4%] z-10 max-w-[74%]">
      <div className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.3vw,1.6rem)] short:!text-[0.65rem]" style={SHADOW}>{eyebrow}</div>
      <h2 className="mt-[0.6vh] font-black leading-[1] tracking-tight text-white text-[clamp(2rem,5vw,6.4rem)] short:!text-[2rem]" style={SHADOW}>{title}</h2>
    </div>
  )
}

export function Card({ lang, children, big, className = '' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir={rtl} className={`rounded-3xl bg-white/95 px-[2vw] py-[1.5vh] text-start font-black leading-snug text-slate-900 shadow-2xl short:!rounded-xl short:!py-1.5 ${big ? 'text-[clamp(1.2rem,2.6vw,3.2rem)]' : 'text-[clamp(1.05rem,2.1vw,2.6rem)]'} short:!text-lg ${className}`}>
      {children}
    </div>
  )
}

/** The bottom row of a full-page slide: words on the left, buttons on the right. */
export function Foot({ children, buttons }) {
  return (
    <div className="absolute inset-x-[3.4%] bottom-[3.6%] z-10 flex items-end justify-between gap-4 short:!bottom-2">
      <div className="min-w-0 max-w-[66%]">{children}</div>
      <div className="flex shrink-0 flex-wrap justify-end gap-3">{buttons}</div>
    </div>
  )
}

/** Fill the whole picture frame of a split or compare slide with a photo. */
export function Photo({ src, alt, at = '50% 50%', label, lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className="absolute inset-0">
      <img src={src} alt={t(lang, ...alt)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: at }} />
      {label && <Label big={big} rtl={rtl}>{t(lang, ...label)}</Label>}
    </div>
  )
}

function Label({ children, big, rtl }) {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-[4%] pb-[3%] pt-[9%] text-center">
      <span dir={rtl} className={`font-black text-white ${big ? 'text-[clamp(1.1rem,2.1vw,2.6rem)]' : 'text-xl'} short:!text-base`} style={SHADOW}>{children}</span>
    </div>
  )
}

/** Two or four photos that fill the frame together, each with its name on it. */
export function Photos({ list, columns = 2, lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div className="absolute inset-0 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridAutoRows: 'minmax(0, 1fr)' }}>
      {list.map((p) => (
        <div key={p.src} className="relative min-h-0 overflow-hidden">
          <img src={p.src} alt={t(lang, ...p.label)} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: p.at }} />
          <Label big={big} rtl={rtl}>{t(lang, ...p.label)}</Label>
        </div>
      ))}
    </div>
  )
}
