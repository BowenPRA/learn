// SCREEN 12. The answer to screen 1. The paper is folded again, and everything is drawn to scale:
// beside Mr Bowen, Everest, the Earth, and at last between the Earth and the Moon. Twice the
// student taps where the paper will be after one more fold: at 82 cm, and at 41 folds, when it is
// only a little over half way. One more is enough, because every fold doubles all of it. A dashed
// arrow goes on from the end of the paper: that is where to tap. Beside Mr Bowen all is in
// centimetres, so that 82 and 164 are seen to be double.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronsUp } from 'lucide-react'
import everestPic from '../../../../../../classroom/content/y7-math/U09_1/images/everest.jpg'
import earthPic from '../../../../../../classroom/content/y7-math/U09_1/images/earth.jpg'
import moonPic from '../../../../../../classroom/content/y7-math/U09_1/images/moon.jpg'
import { PAPER, PAPER_BACK, PAPER_EDGE } from '../../../../../../classroom/content/y7-math/U09_1/art.js'
import { thickness } from '../../../../../../classroom/content/y7-math/U09_1/thickness.js'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, ORANGE, pick3, svgText, t, unitsFor, useScene } from '../../../../components/scenes/kit.js'
import { MOON_AWAY, heightMark, high, worth } from '../../../../utils/sequenceMarks.js'
import { GUESSES } from '../words.js'

const NB = '\u00a0'
const SHADOW = { textShadow: '0 4px 20px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.95)' }
const sceneOf = (n) => (n <= 14 ? 0 : n <= 27 ? 1 : n <= 37 ? 2 : 3)
const TALL = `${Math.round(high(14) * 100)}${NB}cm` // 14 folds, beside Mr Bowen
const STOPS = [13, 14, 27, 37, 41, 42] // where the folding waits
const km = (m) => `${String(Math.round(m / 1e6) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, NB)} km`

export function Moon({ lang, done, onDone }) {
  const { notes } = useScene()
  const [n, setN] = useState(done ? 42 : 0)
  const [busy, setBusy] = useState(false)
  const [tapped, setTapped] = useState(null) // metres
  const [tries, setTries] = useState(0)
  const timer = useRef(0)
  const misses = useRef(0)
  const got = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const to = (end, every, then) => {
    clearInterval(timer.current); setBusy(true); setTapped(null)
    let v = n
    timer.current = setInterval(() => { v += 1; setN(v); if (v >= end) { clearInterval(timer.current); setBusy(false); then?.() } }, every)
  }
  const asking = !busy && (n === 13 || n === 41)
  const told = n === 42 && !busy
  const press = () => { const end = STOPS.find((s) => s > n); to(end, n < 13 ? 330 : 430) }
  const tap = (m) => {
    if (!asking) return
    if (heightMark(m, high(n + 1)) !== 'right') { misses.current += 1; setTapped(m); setTries(misses.current); return }
    got.current += worth(misses.current); misses.current = 0
    to(n + 1, 420, n === 41 ? () => onDone(got.current) : null)
  }
  const guess = GUESSES.find((g) => g.id === notes.guess)
  const scene = sceneOf(n)
  const what = n === 13 ? `${Math.round((tapped || 0) * 100)}${NB}cm` : km(tapped || 0)
  const now = thickness(n)
  const low = tapped != null && heightMark(tapped, high(n + 1)) === 'low'
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, '42 folds reach the Moon!', '42 plis atteignent la Lune !', '42 קיפולים מגיעים לירח!')
        : asking ? (n === 13 ? t(lang, 'How high will the paper be after one more fold? Tap the place.', 'Quelle hauteur après un pli de plus ? Touche l’endroit.', 'מה יהיה גובה הדף אחרי עוד קיפול אחד? לחצו על המקום.') : t(lang, 'How far will the paper reach after one more fold? Tap the place.', 'Jusqu’où ira le papier après un pli de plus ? Touche l’endroit.', 'לאן יגיע הדף אחרי עוד קיפול אחד? לחצו על המקום.'))
          : [<><span className="inline-block">{t(lang, `First term: 0.1${NB}mm (one sheet).`, `Premier terme : 0.1${NB}mm (une feuille).`, `איבר ראשון: 0.1${NB}מ"מ (דף אחד).`)}</span> <span className="inline-block">{t(lang, 'Rule: multiply by 2.', 'Règle : multiplie par 2.', 'כלל: כפלו ב-2.')}</span></>, t(lang, 'Now beside Everest, the highest mountain.', 'Maintenant, à côté de l’Everest, la plus haute montagne.', 'עכשיו ליד האוורסט, ההר הגבוה ביותר.'), t(lang, 'Now beside the whole Earth.', 'Maintenant, à côté de la Terre entière.', 'עכשיו ליד כדור הארץ כולו.'), t(lang, 'Now on the way to the Moon.', 'Maintenant, en route vers la Lune.', 'עכשיו בדרך לירח.')][scene]}
      say={told ? { kind: 'good', text: !guess ? t(lang, 'One number and one rule: 0.1 mm, multiply by 2.', 'Un nombre et une règle : 0.1 mm, multiplie par 2.', 'מספר אחד וכלל אחד: 0.1 מ"מ, כפלו ב-2.')
        : guess.right ? t(lang, 'Your first guess was right! Nobody can really fold paper so often: the record is 12.', 'Ta première idée était juste ! En vrai, personne ne peut plier autant : le record est de 12.', 'הניחוש הראשון שלכם היה נכון! באמת אי אפשר לקפל כל כך הרבה: השיא הוא 12.')
          : t(lang, `Your first guess was ${pick3('en', guess.words)}. Doubling grows very fast! In real life the record is 12 folds.`, `Ta première idée était ${pick3('fr', guess.words)}. Doubler, ça grandit très vite ! En vrai, le record est de 12 plis.`, `הניחוש הראשון שלכם היה ${pick3('he', guess.words)}. הכפלה גדלה מהר מאוד! במציאות השיא הוא 12 קיפולים.`) }
        : tapped != null ? { kind: 'miss', text: tries > 1 ? t(lang, `You tapped ${what}. One fold doubles it: ${now} and ${now} more.`, `Tu as touché ${what}. Un pli double le papier : ${now} et encore ${now}.`, `לחצתם על \u2066${what}\u2069. קיפול אחד מכפיל ב-2: \u2066${now}\u2069 ועוד \u2066${now}\u2069.`)
          : low ? t(lang, `You tapped ${what}. That is not enough: one fold doubles all of it.`, `Tu as touché ${what}. Ce n’est pas assez : un pli double tout le papier.`, `לחצתם על \u2066${what}\u2069. זה לא מספיק: קיפול אחד מכפיל ב-2 את הכול.`) : t(lang, `You tapped ${what}. That is too far: one fold only doubles it.`, `Tu as touché ${what}. C’est trop loin : un pli double seulement.`, `לחצתם על \u2066${what}\u2069. זה רחוק מדי: קיפול אחד רק מכפיל ב-2.`) }
          : { kind: 'hint', text: asking ? (n === 41 ? t(lang, 'After 41 folds the paper is a little more than half way to the Moon.', 'Après 41 plis, le papier a fait un peu plus de la moitié du chemin.', 'אחרי 41 קיפולים הדף עבר קצת יותר מחצי הדרך לירח.') : t(lang, 'After 13 folds the paper is 82 cm high.', 'Après 13 plis, le papier fait 82 cm de haut.', 'אחרי 13 קיפולים גובה הדף הוא 82 ס"מ.'))
            : busy ? t(lang, 'Watch it grow.', 'Regarde-le grandir.', 'הסתכלו איך הוא גדל.')
              : n === 0 ? t(lang, 'This is your sheet again. Press Keep folding.', 'Revoici ta feuille. Appuie sur Continuer de plier.', 'זה שוב הדף שלכם. לחצו על להמשיך לקפל.')
                : n === 14 ? t(lang, 'Yes, it doubled! Nearly as high as Mr Bowen. Press Keep folding.', 'Oui, il a doublé ! Presque aussi haut que M. Bowen. Appuie sur Continuer de plier.', 'כן, הוא הוכפל! כמעט בגובה של מר בואן. לחצו על להמשיך לקפל.')
                  : n === 27 ? t(lang, '27 folds: higher than Everest! Press Keep folding.', '27 plis : plus haut que l’Everest ! Appuie sur Continuer de plier.', '27 קיפולים: גבוה יותר מהאוורסט! לחצו על להמשיך לקפל.')
                    : t(lang, '37 folds: longer than the Earth is wide! Press Keep folding.', '37 plis : plus long que la largeur de la Terre ! Appuie sur Continuer de plier.', '37 קיפולים: ארוך יותר מהרוחב של כדור הארץ! לחצו על להמשיך לקפל.') }}
      actions={told || asking ? null : <Go icon={ChevronsUp} disabled={busy} onClick={press}>{t(lang, 'Keep folding', 'Continuer de plier', 'להמשיך לקפל')}</Go>}
      under={(box) => <Sky box={box} n={n} scene={scene} tapped={tapped} onTap={asking ? tap : null} told={told} lang={lang} />}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const big = upright ? Math.min(box.w * 0.17, box.h * 0.13) : Math.min(box.w * 0.1, box.h * 0.27)
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="px-5 pt-2 sm:px-10 sm:pt-4 short:!pt-0" style={SHADOW}>
            <div className="flex items-baseline gap-[0.28em] font-black leading-none" style={{ fontSize: big }}>
              <span className={`tabular-nums ${told ? 'rounded-[0.18em] bg-[#3d7a1c] px-[0.14em] py-[0.02em]' : ''}`}>{n}</span>
              <span style={{ fontSize: big * 0.36 }}>{n === 1 ? t(lang, 'fold', 'pli', 'קיפול') : t(lang, 'folds', 'plis', 'קיפולים')}</span>
            </div>
            <div dir="ltr" className={`mt-[0.15em] font-black leading-none tabular-nums text-[#ffd966] ${lang === 'he' ? 'text-right' : ''}`} style={{ fontSize: big * 0.52 }}>{n === 14 ? TALL : now}</div>
          </div>
        )
      }}
    </Frame>
  )
}

const Label = ({ x, y, lang, anchor = 'middle', size = 26, fill = '#ffffff', children }) => <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke="#05070d" strokeWidth={size * 0.24} paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{children}</text>

/** Where to tap: an orange dashed arrow on from the end of the paper, up, or to the right when `flat`. */
const Way = ({ x, y, to, flat, light }) => (
  <g fill="none" stroke={light ? '#ff9f4a' : ORANGE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
    <path d={flat ? `M${x} ${y}H${to - 6}` : `M${x} ${y}V${to + 6}`} strokeDasharray="3 15" />
    <path d={flat ? `M${to - 16} ${y - 15}L${to} ${y}L${to - 16} ${y + 15}` : `M${x - 15} ${to + 16}L${x} ${to}L${x + 15} ${to + 16}`} />
  </g>
)
/** A pile of paper `long` units, from (x, y) up, or to the right when `flat`. */
function Paper({ x, y, long, wide, flat, tone }) {
  if (long < 0.4) return null
  const len = Math.max(2.5, long)
  const lines = Math.min(200, Math.floor(len / 9))
  const box = flat ? { x, y: y - wide / 2, width: len, height: wide } : { x: x - wide / 2, y: y - len, width: wide, height: len }
  return (
    <g>
      <rect {...box} fill={PAPER} stroke={tone || PAPER_EDGE} strokeWidth={tone ? 5 : 2.5} />
      {Array.from({ length: lines }, (_, i) => (flat ? <path key={i} d={`M${x + (i + 1) * 9} ${y - wide / 2 + 1}v${wide - 2}`} stroke={PAPER_BACK} strokeWidth="2.6" /> : <path key={i} d={`M${x - wide / 2 + 1} ${y - (i + 1) * 9}h${wide - 2}`} stroke={PAPER_BACK} strokeWidth="2.6" />))}
    </g>
  )
}

function Sky({ box, n, scene, tapped, onTap, told, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 620, wide: 620 })
    const head = upright ? H * 0.36 : 128 // the words sit above this
    const floor = H - 44
    // 0 · beside Mr Bowen: 2 m fit under the words
    const per0 = (floor - head) / 1.98
    // 1 · the photo of Everest: its summit is at (1030, 69) of 1600 × 1067
    const top = upright ? H * 0.42 : 176
    const k = Math.max(W / 1600, (H - top) / 998, upright ? 0.5 : 0) * 1.02
    const sx = Math.max(W - 1600 * k, Math.min(0, W * (upright ? 0.4 : 0.56) - 1030 * k))
    // 2 · the Earth
    const R = upright ? W * 0.3 : (H - head - 66) / 2
    // 3 · the Earth and the Moon, across, or upwards on a phone
    const far = 470e6
    const axis = upright ? { x: W * 0.36, y: H - 78, long: H - 78 - H * 0.34 } : { x: 74, y: H * 0.66, long: W - 74 - 34 }
    return { W, H, upright, head, floor, per0, top, k, sx, R, ex: upright ? W * 0.4 : W * 0.62, ey: upright ? H * 0.66 : head + 14 + R, axis, per3: axis.long / far, mx: upright ? W * 0.34 : W * 0.6, px: upright ? W * 0.72 : W * 0.6 + 190 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { W, H, upright, floor, per0, axis, per3 } = g
  const far = (m) => (upright ? [axis.x, axis.y - m * per3] : [axis.x + m * per3, axis.y])
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    const [x, y] = [q.a * e.clientX + q.e, q.d * e.clientY + q.f]
    onTap(Math.max(0, scene === 0 ? (floor - y) / per0 : upright ? (axis.y - y) / per3 : (x - axis.x) / per3))
  }
  const show = (i) => ({ opacity: scene === i ? 1 : 0, transition: 'opacity .45s', pointerEvents: 'none' })
  const S = (per0 * 1.8) / 299
  const m = high(n)
  const [moonX, moonY] = far(MOON_AWAY)
  const ground = 6371e3 * per3
  const mark = tapped == null ? null : scene === 0 ? [g.px, floor - tapped * per0] : far(tapped)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} onClick={press} className={`absolute inset-0 h-full w-full bg-[#05070d] ${onTap ? 'cursor-crosshair' : ''}`} role="img" aria-label={t(lang, 'The folded paper grows: beside Mr Bowen, Everest, the Earth, and on the way to the Moon', 'Le papier plié grandit : à côté de M. Bowen, de l’Everest, de la Terre, puis vers la Lune', 'הדף המקופל גדל: ליד מר בואן, האוורסט, כדור הארץ, ובדרך לירח')}>
      <defs>
        <clipPath id="u091-e2"><circle cx={g.ex} cy={g.ey} r={g.R * 0.98} /></clipPath>
        <clipPath id="u091-e3"><circle cx={axis.x} cy={axis.y} r={ground} /></clipPath>
        <clipPath id="u091-m3"><circle cx={moonX} cy={moonY} r={Math.max(3, 1737e3 * per3)} /></clipPath>
        <linearGradient id="u091-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05070d" stopOpacity="0.88" /><stop offset="0.5" stopColor="#05070d" stopOpacity="0.1" /></linearGradient>
      </defs>
      <g style={show(0)}>
        <ellipse cx={(g.mx + g.px) / 2} cy={floor - per0 * 0.95} rx={Math.min(W * 0.56, 430)} ry={per0 * 1.25} fill="#f7efdf" />
        <rect y={floor} width={W} height={H - floor} fill="#05070d" /><path d={`M${W * (upright ? 0.03 : 0.3)} ${floor + 2}H${W * 0.97}`} stroke="#c79a5e" strokeWidth="6" strokeLinecap="round" />
        <g dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: g.mx, y: floor - 268 * S, scale: S }) }} />
        {/* a measure: every half metre */}
        {[0.5, 1, 1.5, 2].map((v) => (
          <g key={v}><path d={`M${g.px - 78} ${floor - v * per0}H${g.px + 78}`} stroke="#8a7f6a" strokeWidth="3" strokeDasharray="10 9" /><rect x={g.px + 80} y={floor - v * per0 - 17} width="82" height="34" rx="10" fill="#f7efdf" /><text x={g.px + 85} y={floor - v * per0 + 8} fontFamily={FONT} fontSize="21" fontWeight="800" fill="#5b5140">{`${v * 100}${NB}cm`}</text></g>
        ))}
        {onTap && scene === 0 && <Way x={g.px} y={floor - m * per0 - 14} to={floor - 2.02 * per0} />}
        {scene === 0 && <Paper x={g.px} y={floor} long={m * per0} wide={104} />}
      </g>
      <g style={show(1)}>
        <rect width={W} height={H} fill="#12315c" />
        <image href={everestPic} x={g.sx} y={g.top - 69 * g.k} width={1600 * g.k} height={1067 * g.k} preserveAspectRatio="none" />
        <rect width={W} height={H} fill="url(#u091-shade)" />
        <path d={`M${g.sx + 1030 * g.k - 40} ${g.top}H${W * 0.95}`} stroke="#fff" strokeWidth="4" strokeDasharray="13 10" />
        {scene === 1 && <Paper x={W * 0.84} y={H} long={(m * (H - g.top)) / 8849} wide={upright ? 78 : 96} />}
        <Label x={W * 0.84 - (upright ? 52 : 64)} y={g.top + 34} anchor="end" lang={lang}>{t(lang, `Everest · 8849${NB}m`, `Everest · 8849${NB}m`, `אוורסט · \u20668849${NB}m\u2069`)}</Label>
      </g>
      <g style={show(2)}>
        <image href={earthPic} x={g.ex - g.R * 1.02} y={g.ey - g.R * 1.02} width={g.R * 2.04} height={g.R * 2.04} clipPath="url(#u091-e2)" />
        {scene === 2 && <Paper x={g.ex + g.R + (upright ? 74 : 110)} y={g.ey + g.R} long={(m * 2 * g.R) / 12742000} wide={upright ? 56 : 76} />}
        <Label x={g.ex} y={g.ey + g.R + 34} lang={lang} size={25}>{t(lang, `the Earth: 12${NB}742${NB}km wide`, `la Terre : 12${NB}742${NB}km de large`, `כדור הארץ: רוחב \u206612${NB}742${NB}km\u2069`)}</Label>
      </g>
      <g style={show(3)}>
        {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 397) % W} cy={(i * 211) % H} r={1 + (i % 3) * 0.7} fill="#fff" opacity={0.25 + (i % 4) * 0.15} />)}
        {[1, 2, 3, 4].map((v) => { const [x, y] = far(v * 1e8); return <g key={v}><path d={upright ? `M${x - 34} ${y}h68` : `M${x} ${y - 34}v68`} stroke="#8fa3b8" strokeWidth="3" /><Label x={upright ? x - 46 : x} y={upright ? y + 8 : y + 62} anchor={upright ? 'end' : 'middle'} lang="en" size={21} fill="#c3d0dc">{km(v * 1e8)}</Label></g> })}
        {onTap && scene === 3 && (upright ? <Way x={axis.x} y={far(m)[1] - 14} to={far(4.55e8)[1]} light /> : <Way x={far(m)[0] + 14} y={axis.y} to={far(4.55e8)[0]} flat light />)}
        {scene === 3 && <Paper x={axis.x} y={axis.y} long={m * per3} wide={34} flat={!upright} />}
        <circle cx={axis.x} cy={axis.y} r={ground + 1.5} fill="#fff" /><image href={earthPic} x={axis.x - ground * 1.02} y={axis.y - ground * 1.02} width={ground * 2.04} height={ground * 2.04} clipPath="url(#u091-e3)" />
        <image href={moonPic} x={moonX - 1737e3 * per3 * 1.05} y={moonY - 1737e3 * per3} width={1737e3 * per3 * 2.1} height={1737e3 * per3 * 2} clipPath="url(#u091-m3)" />
        <circle cx={moonX} cy={moonY} r="25" fill="none" stroke={told ? '#7bdc3a' : '#fff'} strokeWidth="4.5" />
        <clipPath id="u091-m4"><circle cx={upright ? moonX + 214 : moonX} cy={upright ? moonY : moonY - 122} r="37" /></clipPath>
        <image href={moonPic} x={(upright ? moonX + 214 : moonX) - 45} y={(upright ? moonY : moonY - 122) - 42} width="90" height="85.5" clipPath="url(#u091-m4)" />
        <Label x={upright ? axis.x + ground + 16 : axis.x - 30} y={upright ? axis.y + 10 : axis.y - 48} anchor="start" lang={lang}>{t(lang, 'the Earth', 'la Terre', 'כדור הארץ')}</Label>
        <Label x={upright ? moonX + 40 : moonX} y={upright ? moonY + 9 : moonY - 48} anchor={upright ? 'start' : 'middle'} lang={lang}>{t(lang, 'the Moon', 'la Lune', 'הירח')}</Label>
      </g>
      {mark && (
        <g className="pointer-events-none animate-in fade-in duration-200" key={Math.round(mark[0] + mark[1])}>
          {scene === 0 || upright ? <path d={`M${mark[0] - 92} ${mark[1]}h184`} stroke="#ff7a6b" strokeWidth="7" strokeLinecap="round" /> : <path d={`M${mark[0]} ${mark[1] - 46}v92`} stroke="#ff7a6b" strokeWidth="7" strokeLinecap="round" />}
        </g>
      )}
      {scene === 0 && n === 14 && <g className="animate-in fade-in duration-500"><rect x={g.px - 60} y={floor - m * per0 - 58} width="120" height="48" rx="14" fill={GREEN} stroke="#fff" strokeWidth="4" /><text x={g.px} y={floor - m * per0 - 24} fontFamily={FONT} fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle">{TALL}</text></g>}
    </svg>
  )
}
