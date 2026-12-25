// SCREEN 4. Four real photos, one at a time: tap the layer of the Earth that is like it. A right tap
// lights the layer up with its name. The crust is drawn thicker than it is, so it can be tapped (the
// screen says so).
import { useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import rockPic from '../../../../../../classroom/content/y7-science/U06_3/images/ganh-da-dia.jpg'
import ironPic from '../../../../../../classroom/content/y7-science/U06_3/images/iron-meteorite.jpg'
import mantlePic from '../../../../../../classroom/content/y7-science/U06_3/images/mantle-rock.jpg'
import moltenPic from '../../../../../../classroom/content/y7-science/U06_3/images/molten-iron.jpg'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, pick3, svgText, t, useLater } from '../../../../components/scenes/kit.js'
import { layerMiss, worth } from '../../../../utils/earthMarks.js'
import { CRUST, INNER, MANTLE, OUTER } from '../art.js'
import { Tag } from '../earth/bits.jsx'
import { NAMES } from './guesses.js'

const PHOTOS = [
  { is: 'outer', src: moltenPic, words: ['Iron in a factory. It is so hot that it is liquid.', 'Du fer dans une usine. Il est si chaud qu’il est liquide.', 'ברזל במפעל. הוא כל כך חם שהוא נוזלי.'], keep: '45% 60%' },
  { is: 'mantle', src: mantlePic, words: ['The green rock came up inside a volcano, from under the crust.', 'La roche verte est remontée dans un volcan, de sous la croûte.', 'הסלע הירוק עלה בתוך הר געש, מתחת לקרום.'], keep: '50% 40%' },
  { is: 'crust', src: rockPic, words: ['Gành Đá Đĩa, in Phú Yên. You can walk on this rock.', 'Gành Đá Đĩa, à Phú Yên. On peut marcher sur cette roche.', 'גאן דה דיה בווייטנאם. אפשר ללכת על הסלע הזה.'], keep: '50% 60%' },
  { is: 'inner', src: ironPic, words: ['Solid iron and nickel. This piece fell from space.', 'Du fer et du nickel solides. Ce morceau est tombé de l’espace.', 'ברזל וניקל מוצקים. החתיכה הזאת נפלה מהחלל.'], keep: '50% 50%' },
]
const RINGS = [ // radius as a part of the Earth's: the crust is far too thick here
  { id: 'crust', r: 1, fill: CRUST, dark: '#cfd8e0' },
  { id: 'mantle', r: 0.915, fill: MANTLE, dark: '#dfe6ec' },
  { id: 'outer', r: 0.56, fill: OUTER, dark: '#cfd8e0' },
  { id: 'inner', r: 0.27, fill: INNER, dark: '#dfe6ec' },
]
const WHY = {
  metal: ['The core is metal. The crust and the mantle are rock.', 'Le noyau est en métal. La croûte et le manteau sont en roche.', 'הליבה היא מתכת. הקרום והמעטפת הם סלע.'],
  rock: ['The core is metal, and this is rock.', 'Le noyau est en métal, et ceci est de la roche.', 'הליבה היא מתכת, וזה סלע.'],
  liquid: ['The inner core is solid. This metal is liquid.', 'Le noyau interne est solide. Ce métal est liquide.', 'הליבה הפנימית מוצקה. המתכת הזאת נוזלית.'],
  solid: ['The outer core is liquid. This metal is solid.', 'Le noyau externe est liquide. Ce métal est solide.', 'הליבה החיצונית נוזלית. המתכת הזאת מוצקה.'],
  top: ['The mantle is deep down. You can walk on this rock.', 'Le manteau est très profond. On marche sur cette roche.', 'המעטפת עמוקה. על הסלע הזה אפשר ללכת.'],
  under: ['This rock is from under the crust.', 'Cette roche vient de sous la croûte.', 'הסלע הזה הוא מתחת לקרום.'],
}

export function Layers({ lang, done, onDone }) {
  const [n, setN] = useState(done ? 4 : 0) // photos placed
  const [show, setShow] = useState(done ? 3 : 0) // the photo on show
  const [miss, setMiss] = useState(null) // { id, why }
  const [just, setJust] = useState(false)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const told = n === 4
  const now = PHOTOS[show]
  const tap = (id) => {
    if (told || just || PHOTOS.slice(0, n).some((p) => p.is === id)) return
    if (id !== now.is) { misses.current += 1; setMiss({ id, why: layerMiss(now.is, id) }); return }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null); setN(n + 1)
    if (n === 3) { onDone(got.current); return }
    setJust(true)
    later(1500, () => { setShow(n + 1); setJust(false) })
  }
  return (
    <Frame lang={lang} done={done || told}
      ask={told ? t(lang, 'Rock outside, metal inside.', 'De la roche dehors, du métal dedans.', 'סלע בחוץ, מתכת בפנים.') : t(lang, 'Which part of the Earth is like this? Tap it.', 'Quelle partie de la Terre est comme ça ? Touche-la.', 'איזה חלק של כדור הארץ דומה לזה? לחצו עליו.')}
      say={told ? { kind: 'good', text: t(lang, 'The crust and the mantle are rock. The core is iron and nickel.', 'La croûte et le manteau sont en roche. Le noyau est en fer et en nickel.', 'הקרום והמעטפת הם סלע. הליבה היא ברזל וניקל.') }
        : just ? { kind: 'good', text: t(lang, 'Yes! Now look at the next photo.', 'Oui ! Regarde la photo suivante.', 'כן! עכשיו הסתכלו על התמונה הבאה.') }
          : miss ? { kind: 'miss', text: t(lang, `That is the ${NAMES[miss.id][0]}. ${WHY[miss.why][0]}`, `Ça, c’est ${{ crust: 'la croûte', mantle: 'le manteau', outer: 'le noyau externe', inner: 'le noyau interne' }[miss.id]}. ${WHY[miss.why][1]}`, `זה ${{ crust: 'הקרום', mantle: 'המעטפת', outer: 'הליבה החיצונית', inner: 'הליבה הפנימית' }[miss.id]}. ${WHY[miss.why][2]}`) }
            : { kind: 'hint', text: t(lang, `Photo ${show + 1} of 4. Is it rock or metal? Solid or liquid?`, `Photo ${show + 1} sur 4. Roche ou métal ? Solide ou liquide ?`, `תמונה ${show + 1} מתוך 4. סלע או מתכת? מוצק או נוזל?`) }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const pad = box.w < 700 ? 10 : 22
        return (
          <div className={`flex h-full ${upright ? 'flex-col' : 'flex-row-reverse'} items-stretch`} style={{ padding: `${pad * 0.5}px ${pad}px ${pad * 0.7}px`, gap: pad }}>
            <figure key={show} className="relative min-h-0 overflow-hidden rounded-3xl border-2 border-slate-300 bg-black animate-in fade-in slide-in-from-right-6 duration-500 dark:border-slate-700" style={upright ? { height: '36%' } : { width: '50%' }}>
              <img src={now.src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: now.keep }} />
              <figcaption dir={lang === 'he' ? 'rtl' : undefined} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-3 pt-10 text-center text-lg font-black leading-snug text-white sm:px-6 sm:text-2xl short:!pb-1.5 short:!pt-5 short:!text-sm">{pick3(lang, now.words)}</figcaption>
            </figure>
            <div className="relative min-h-0 min-w-0 flex-1"><Ball lit={PHOTOS.slice(0, n).map((p) => p.is)} miss={miss?.id} onTap={told ? null : tap} lang={lang} last={just || told ? PHOTOS[n - 1]?.is : null} /></div>
          </div>
        )
      }}
    </Frame>
  )
}

const R = 270
function Ball({ lit, miss, onTap, lang, last }) {
  const marks = useMemo(() => ({ crust: -R * 0.955, mantle: -R * 0.74, outer: -R * 0.415, inner: 0 }), [])
  return (
    <svg viewBox="-300 -300 600 636" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'The Earth cut in half: four layers', 'La Terre coupée en deux : quatre couches', 'כדור הארץ חתוך לשניים: ארבע שכבות')}>
      {RINGS.map((l) => {
        const on = lit.includes(l.id)
        return (
          <g key={l.id} role={onTap && !on ? 'button' : undefined} tabIndex={onTap && !on ? 0 : undefined} data-layer={l.id} aria-label={pick3(lang, NAMES[l.id])} className={onTap && !on ? 'cursor-pointer outline-none [&:hover>circle:last-of-type]:brightness-95' : ''}
            onClick={() => onTap?.(l.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap?.(l.id) } }}>
            {l.id === 'crust' && <circle r={R + 26} fill="transparent" />}
            <circle r={R * l.r} fill={on ? l.fill : miss === l.id ? '#f3c4b8' : l.dark} stroke={on ? INK : '#8697a6'} strokeWidth="4" strokeDasharray={on ? undefined : '10 9'} style={{ transition: 'fill .4s' }} />
          </g>
        )
      })}
      {RINGS.map((l) => !lit.includes(l.id) && miss !== l.id && l.id !== 'crust' && <text key={l.id} y={marks[l.id] + 16} textAnchor="middle" fontFamily={FONT} fontSize="44" fontWeight="900" fill="#7b8d9d" className="pointer-events-none">?</text>)}
      {!lit.includes('crust') && miss !== 'crust' && <text y={marks.crust + 9} textAnchor="middle" fontFamily={FONT} fontSize="26" fontWeight="900" fill="#7b8d9d" className="pointer-events-none">?</text>}
      {miss && <g transform={`translate(0 ${marks[miss]})`} className="pointer-events-none animate-in zoom-in duration-200"><circle r="19" fill="#b3432b" /><X x={-13} y={-13} width={26} height={26} color="#fff" strokeWidth={4} /></g>}
      {lit.map((id) => (id === last
        ? <Tag key={`${id}!`} x={0} y={marks[id] + (id === 'crust' ? 4 : 0)} lang={lang} size={id === 'inner' ? 27 : 34} width={id === 'inner' ? 190 : 330}>{pick3(lang, NAMES[id])}</Tag>
        : <text key={id} y={marks[id] + 11} fontFamily={FONT} fontSize={id === 'inner' ? 24 : 32} fontWeight="900" fill={INK} stroke="#fff" strokeOpacity="0.75" strokeWidth="6" paintOrder="stroke" className="pointer-events-none" {...svgText(lang, 'middle')}>{pick3(lang, NAMES[id])}</text>))}
      <text y="322" fontFamily={FONT} fontSize="21" fontWeight="700" className="fill-slate-500 dark:fill-slate-400" {...svgText(lang, 'middle')}>{t(lang, 'The crust is much thinner than this.', 'La croûte est beaucoup plus fine que ça.', 'הקרום הרבה יותר דק מזה.')}</text>
    </svg>
  )
}
