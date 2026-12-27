// SCREEN 11. The map of the plates: every red line is an edge. The student taps the plate that
// carries Vietnam, then one that is nearly all sea, since a plate is not the same thing as a
// continent. A plate lights up under the finger with its name.
import { useMemo, useRef, useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor } from '../../../../components/scenes/kit.js'
import { HOME_PLATE, SEA_PLATES, plateAt, worth } from '../../../../utils/earthMarks.js'
import FlatMap, { RedEdges } from '../earth/FlatMap.jsx'
import { flat, plateShape } from '../earth/flat.js'
import { Star, Tag } from '../earth/bits.jsx'
import { PLATE_NAMES } from './guesses.js'

export function Plates({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'home') // home → found → sea → told
  const [wrong, setWrong] = useState(null) // a plate, or 'edge'
  const [sea, setSea] = useState(done ? 'PA' : null)
  const misses = useRef(0)
  const got = useRef(0)
  const tap = (id) => {
    if (phase !== 'home' && phase !== 'sea') return
    if (!id) { setWrong('edge'); return }
    const right = phase === 'home' ? id === HOME_PLATE : SEA_PLATES.includes(id)
    if (!right) { misses.current += 1; setWrong(id); return }
    got.current += worth(misses.current)
    misses.current = 0
    setWrong(null)
    if (phase === 'home') setPhase('found'); else { setSea(id); setPhase('told'); onDone(got.current) }
  }
  const told = phase === 'told'
  const name = wrong && wrong !== 'edge' ? pick3(lang, PLATE_NAMES[wrong]) : ''
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'Plates carry land and sea. They are not the same as continents.', 'Les plaques portent des terres et des mers. Ce ne sont pas des continents.', 'לוחות נושאים גם יבשה וגם ים. הם לא אותו דבר כמו יבשות.')
        : phase === 'found' ? t(lang, 'Vietnam rides on the Eurasian plate.', 'Le Vietnam voyage sur la plaque eurasienne.', 'וייטנאם נעה על הלוח האירואסייתי.')
          : phase === 'sea' ? t(lang, 'Now tap a plate that is nearly all sea.', 'Touche maintenant une plaque presque entièrement sous la mer.', 'עכשיו לחצו על לוח שכמעט כולו ים.')
            : t(lang, 'The pieces of crust are called tectonic plates. Tap Vietnam’s plate.', 'Les morceaux de croûte s’appellent des plaques tectoniques. Touche celle du Vietnam.', 'החתיכות של הקרום נקראות לוחות טקטוניים. לחצו על הלוח של וייטנאם.')}
      say={told ? { kind: 'good', text: t(lang, `That is ${PLATE_NAMES[sea][0]}. There is crust under the sea too.`, `C’est ${PLATE_NAMES[sea][1]}. Il y a aussi de la croûte sous la mer.`, `זה ${PLATE_NAMES[sea][2]}. גם מתחת לים יש קרום.`) }
        : phase === 'found' ? { kind: 'good', text: t(lang, 'The same plate as China and France. Press One more.', 'La même plaque que la Chine et la France. Appuie sur Encore une.', 'אותו לוח של סין וצרפת. לחצו על עוד אחד.') }
          : wrong === 'edge' ? { kind: 'miss', text: t(lang, 'That is an edge. Tap inside a plate.', 'Ça, c’est un bord. Touche l’intérieur d’une plaque.', 'זה גבול. לחצו בתוך לוח.') }
            : wrong ? { kind: 'miss', text: phase === 'home' ? t(lang, `That is ${name}. The star is Hội An: which plate is it on?`, `Ça, c’est ${name}. L’étoile, c’est Hội An : sur quelle plaque est-elle ?`, `זה ${name}. הכוכב הוא הוי אן: על איזה לוח היא נמצאת?`)
              : t(lang, `That is ${name}. It has a lot of land on it.`, `Ça, c’est ${name}. Elle porte beaucoup de terres.`, `זה ${name}. יש עליו הרבה יבשה.`) }
              : { kind: 'hint', text: phase === 'sea' ? t(lang, 'Look for a big blue piece between red lines.', 'Cherche un grand morceau bleu entre des lignes rouges.', 'חפשו חתיכה כחולה גדולה בין קווים אדומים.') : t(lang, 'The red lines are the edges of the plates.', 'Les lignes rouges sont les bords des plaques.', 'הקווים האדומים הם הגבולות של הלוחות.') }}
      actions={phase === 'found' ? <Go onClick={() => setPhase('sea')}>{t(lang, 'One more', 'Encore une', 'עוד אחד')}</Go> : null}>
      {(box) => <World box={box} good={told ? sea : phase === 'home' ? null : HOME_PLATE} wrong={wrong} star={phase !== 'home' || !!wrong} onTap={phase === 'home' || phase === 'sea' ? tap : null} lang={lang} />}
    </Frame>
  )
}

function World({ box, good, wrong, star, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 620, wide: 720 })
    return { W, H, upright, m: flat(W - 16, H - 16, upright ? { lon0: 62, wide: 146, north: 76, south: -58 } : {}) }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { m } = g
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    const place = m.back(q.a * e.clientX + q.e, q.d * e.clientY + q.f)
    if (place) onTap(plateAt(...place))
  }
  const [hx, hy] = m.at(108.33, 15.88)
  const spot = { EU: [95, 58], PA: [200, 5], NZ: [-95, -18], CO: [-97, 10], PS: [134, 18], JF: [-128, 46] }
  const tag = good && m.at(...(spot[good] || [0, 0]))
  const shade = '#6fd136'
  return (
    <svg viewBox={`-8 -8 ${g.W} ${g.H}`} onClick={press} className={`absolute inset-0 h-full w-full ${onTap ? 'cursor-crosshair' : ''}`} role="img" aria-label={t(lang, 'A satellite map of the world with the edges of the plates in red', 'Une carte satellite du monde avec les bords des plaques en rouge', 'מפת לוויין של העולם עם גבולות הלוחות באדום')}>
      <FlatMap m={m} id="u063-flat">
        {good && <g key={good} opacity="0.6" className="animate-in fade-in duration-500"><path d={plateShape(m, good)} fill={shade} stroke={shade} strokeWidth="3" strokeLinejoin="round" /></g>}
        {wrong && wrong !== 'edge' && <g key={`${wrong}?`} opacity="0.45" className="animate-in fade-in duration-200"><path d={plateShape(m, wrong)} fill="#ffb199" stroke="#ffb199" strokeWidth="3" strokeLinejoin="round" /></g>}
        <RedEdges m={m} />
      </FlatMap>
      {star && <Star x={hx} y={hy} s={g.upright ? 0.8 : 0.9} name="Hội An" lang="en" />}
      {good && <Tag key={`${good}!`} x={Math.max(m.x0 + 190, Math.min(m.x0 + m.w - 190, tag[0]))} y={tag[1]} lang={lang} size={30} width={380}>{pick3(lang, PLATE_NAMES[good])}</Tag>}
    </svg>
  )
}
