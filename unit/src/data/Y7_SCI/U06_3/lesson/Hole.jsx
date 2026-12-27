// SCREEN 2. The real lid of the deepest hole ever drilled (Kola, Russia): 12 km. The student taps
// where they think it ends on a true-scale slice of the Earth. Almost everybody taps far too deep:
// their tap is measured for them, and they try again. Then the picture zooms in on the top until
// the hole can be seen, beside Fansipan.
import { useMemo, useState, useRef } from 'react'
import { ZoomIn } from 'lucide-react'
import lid from '../../../../../../classroom/content/y7-science/U06_3/images/kola.jpg'
import earthPic from '../../../../../../classroom/content/y7-science/U06_3/images/earth-asia.jpg'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { coverBox, t, unitsFor } from '../../../../components/scenes/kit.js'
import { EARTH, HOLE, holeMark, worth } from '../../../../utils/earthMarks.js'
import { SKY, slice } from '../art.js'
import { Tag, Words } from '../earth/bits.jsx'
import Wedge from './Wedge.jsx'

const NEAR = 11 // picture units a km, at the end

export function Hole({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'lid') // lid → tap → told
  const [tap, setTap] = useState(null) // km down
  const [zoom, send] = useGlide(done ? 1 : 0)
  const misses = useRef(0)
  const told = phase === 'told'
  const hit = (km) => {
    if (phase !== 'tap') return
    setTap(km)
    if (holeMark(km) !== 'right') { misses.current += 1; return }
    setPhase('told'); send(1, 4.5); onDone(worth(misses.current))
  }
  const n = tap == null ? '' : Math.round(tap / 100) * 100
  return (
    <Frame lang={lang} photo={phase === 'lid'} dark done={done || told}
      ask={phase === 'lid' ? t(lang, 'This lid covers the deepest hole in the world.', 'Ce couvercle ferme le trou le plus profond du monde.', 'המכסה הזה סוגר את הבור העמוק בעולם.')
        : told ? t(lang, 'The deepest hole is only a scratch on the Earth.', 'Le trou le plus profond n’est qu’une égratignure sur la Terre.', 'הבור העמוק ביותר הוא רק שריטה בכדור הארץ.')
          : t(lang, 'How far down does the 12 km hole go? Tap the place.', 'Jusqu’où descend le trou de 12 km ? Touche l’endroit.', 'עד איפה מגיע הבור של 12 ק"מ? לחצו על המקום.')}
      sub={phase === 'lid' ? t(lang, 'People drilled for about 20 years, down to 12 km.', 'On a creusé pendant 20 ans environ, jusqu’à 12 km.', 'קדחו בערך 20 שנה, עד עומק של 12 ק"מ.') : null}
      say={told ? { kind: 'good', text: t(lang, 'Nobody has ever gone deeper. So what is down there?', 'Personne n’est jamais allé plus bas. Alors, qu’y a-t-il là-dessous ?', 'אף אחד לא ירד עמוק יותר. אז מה יש שם למטה?') }
        : tap != null ? { kind: 'miss', text: t(lang, `You tapped ${n} km down. The hole is only 12 km. Tap nearer the top.`, `Tu as touché à ${n} km. Le trou n’a que 12 km. Touche plus près du haut.`, `לחצתם בעומק ${n} ק"מ. הבור הוא רק 12 ק"מ. לחצו קרוב יותר למעלה.`) }
          : { kind: 'hint', text: phase === 'lid' ? t(lang, 'The hole is only as wide as a football. Press See it from the side.', 'Le trou est large comme un ballon de football. Appuie sur Le voir de côté.', 'הבור רחב רק כמו כדורגל. לחצו על מבט מהצד.')
            : t(lang, 'This is a slice of the Earth. Tap inside it.', 'Voici une tranche de la Terre. Touche l’intérieur.', 'זאת פרוסה של כדור הארץ. לחצו בתוכה.') }}
      actions={phase === 'lid' ? <Go icon={ZoomIn} onClick={() => setPhase('tap')}>{t(lang, 'See it from the side', 'Le voir de côté', 'מבט מהצד')}</Go> : null}
      under={(box) => {
        if (phase !== 'lid') return null
        const p = coverBox({ w: 1200, h: 675 }, box, 0.53, 0.5)
        return (
          <>
            <img src={lid} alt={t(lang, 'A rusty metal lid in the ground', 'Un couvercle de métal rouillé dans le sol', 'מכסה מתכת חלוד באדמה')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/30" />
          </>
        )
      }}>
      {(box) => phase !== 'lid' && <Side box={box} zoom={zoom} tap={tap} told={told} onTap={phase === 'tap' ? hit : null} lang={lang} />}
    </Frame>
  )
}

function Side({ box, zoom, tap, told, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 600, wide: 640 })
    return { W, H, upright, x: W / 2, far: (H - 74) / EARTH }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { W, H, x } = g
  const px = g.far * (NEAR / g.far) ** zoom
  const top = 44 + (H * 0.3 - 44) * zoom
  const [close, far] = [zoom > 0.94, zoom < 0.05]
  const hill = 3.14 * px
  const hx = x + Math.min(190, W * 0.24)
  const half = g.upright ? 27 : 34
  const down = tap == null ? 0 : top + tap * px
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    const y = q.d * e.clientY + q.f
    onTap(Math.max(0, Math.min(EARTH, (y - top) / px)))
  }
  return (
    <div className="absolute inset-0 overflow-hidden">
      {SKY.map(([a, b, r, o], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${a}%`, top: `${b}%`, width: r, height: r, opacity: o * (1 - zoom) }} />)}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6fb2dc] to-[#cfe6f3]" style={{ opacity: Math.max(0, zoom * 1.6 - 0.6) }} />
      <svg viewBox={`0 0 ${W} ${H}`} className={`absolute inset-0 h-full w-full ${onTap ? 'cursor-crosshair' : ''}`} onClick={press} role="img" aria-label={t(lang, 'A slice of the Earth, from the ground to the centre', 'Une tranche de la Terre, du sol jusqu’au centre', 'פרוסה של כדור הארץ, מהקרקע ועד המרכז')}>
        {zoom > 0.4 && <path d={`M${hx - hill * 1.6} ${top + 3}L${hx - hill * 0.5} ${top - hill * 0.62}L${hx - hill * 0.2} ${top - hill * 0.5}L${hx} ${top - hill}L${hx + hill * 0.5} ${top - hill * 0.45}L${hx + hill * 0.8} ${top - hill * 0.55}L${hx + hill * 1.7} ${top + 3}Z`} fill="#5d8f55" stroke="#1f2937" strokeWidth="3" strokeLinejoin="round" />}
        <Wedge x={x} top={top} px={px} half={half} lit={zoom > 0.6 ? ['crust'] : []} plain={zoom < 0.6} />
        {/* where this slice comes from */}
        {far && !g.upright && W > 900 && (
          <g className="pointer-events-none">
            <clipPath id="u063-disc"><circle cx={x - 440} cy={H * 0.5} r="117" /></clipPath>
            <image href={earthPic} x={x - 560} y={H * 0.5 - 120} width="240" height="240" clipPath="url(#u063-disc)" />
            <path d={`M${x - 440} ${H * 0.5}L${x - 440 - 118 * Math.sin((half * Math.PI) / 180)} ${H * 0.5 - 118 * Math.cos((half * Math.PI) / 180)}A118 118 0 0 1 ${x - 440 + 118 * Math.sin((half * Math.PI) / 180)} ${H * 0.5 - 118 * Math.cos((half * Math.PI) / 180)}Z`} fill="#3a4b60" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
            <path d={`M${x - 300} ${H * 0.5}h62m-20 -17l20 17l-20 17`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {/* on the whole Earth: how far it is */}
        {far && (
          <g>
            <path d={`M${x} ${top + 8}V${H - 32}M${x - 13} ${top + 26}l13 -18l13 18M${x - 13} ${H - 50}l13 18l13 -18`} fill="none" stroke="#9fb4c8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <Words x={x + 18} y={top + (H - top) * 0.42} size={30} fill="#d5e3ef" anchor="start" lang={lang}>{t(lang, '6400 km', '6400 km', '6400 ק"מ')}</Words>
            <Words x={x} y={30} size={27} lang={lang}>{t(lang, 'the ground', 'le sol', 'הקרקע')}</Words>
            <Words x={x + 22} y={H - 14} size={27} anchor="start" lang={lang}>{t(lang, 'the centre', 'le centre', 'המרכז')}</Words>
          </g>
        )}
        {far && tap != null && (
          <g key={Math.round(tap)} className="animate-in fade-in duration-200">
            <path d={`M${x - Math.min(200, W * 0.27)} ${down}H${x - 4}`} stroke="#ff9d8f" strokeWidth="6" strokeLinecap="round" />
            <circle cx={x} cy={down} r="13" fill="#ff7a6b" stroke="#fff" strokeWidth="4" />
          </g>
        )}
        {/* close up: the hole itself */}
        {zoom > 0.25 && <path d={`M${x} ${top}V${top + 12.3 * px}`} stroke="#07111c" strokeWidth={Math.max(2, 11 * zoom)} />}
        {close && (
          <g className="animate-in fade-in duration-500">
            <path d={`M${x - 32} ${top + 5}V${top + 12.3 * px - 4}M${x - 44} ${top + 20}l12 -15l12 15M${x - 44} ${top + 12.3 * px - 19}l12 15l12 -15`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <Tag x={x - Math.min(150, W * 0.22)} y={top + 6.2 * px} lang={lang} size={36}>{t(lang, `${HOLE} km`, `${HOLE} km`, `${HOLE} ק"מ`)}</Tag>
            <Words x={hx + 6} y={top - hill - 16} size={27} lang={lang}>{t(lang, 'Fansipan, 3 km', 'Fansipan, 3 km', 'הר פנסיפאן, 3 ק"מ')}</Words>
            <Words x={x + (g.upright ? 90 : 210)} y={top + 24 * px} size={30} lang={lang}>{t(lang, 'still solid rock', 'encore de la roche solide', 'עדיין סלע מוצק')}</Words>
          </g>
        )}
        {told && close && <path d={slice(EARTH - 35, { px, top, x })} fill="none" stroke="#5b3a1c" strokeWidth="4" strokeDasharray="12 12" />}
      </svg>
    </div>
  )
}
