// SCREEN 3. Down through the Earth in four stops, on a true-scale slice. At each stop a lens shows
// what the particles do, and the student says what that layer is like: solid, solid that flows
// slowly, or liquid. They read it from the particles (Unit 2), so nobody has to know it already.
// At the end the first guess from screen 1 comes back.
//
// The book calls the mantle molten. Nearly all of it is solid rock that creeps a few centimetres a
// year, so that is the answer here, as on the classroom deck.
import { useMemo, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { INK, fit, pick3, t, unitsFor, useFrames, useScene } from '../../../../components/scenes/kit.js'
import { EARTH, LAYERS, LOOKS, heatAt, worth } from '../../../../utils/earthMarks.js'
import { mrBowenSvg } from '../../U03_4/mrBowen.js'
import { SKY, seeded } from '../art.js'
import { Tag, Words } from '../earth/bits.jsx'
import Wedge from './Wedge.jsx'
import { GUESSES, NAMES } from './guesses.js'

const STOPS = [18, 1500, 4000, 5900] // km down
const DOTS = { crust: '#d9a673', mantle: '#ff9b7a', outer: '#ffb347', inner: '#ffe98a' }
const CHOICES = [
  { id: 'solid', words: ['solid', 'solide', 'מוצק'] },
  { id: 'slow', words: ['solid, but it flows slowly', 'solide, mais il coule lentement', 'מוצק, אבל זורם לאט'] },
  { id: 'liquid', words: ['liquid', 'liquide', 'נוזל'] },
]
const ASK = {
  crust: ['Look at the particles. What is the crust like?', 'Regarde les particules. Comment est la croûte ?', 'הסתכלו על החלקיקים. איך הקרום?'],
  mantle: ['And the mantle? Watch the particles.', 'Et le manteau ? Regarde les particules.', 'והמעטפת? הסתכלו על החלקיקים.'],
  outer: ['What is the outer core like?', 'Comment est le noyau externe ?', 'איך הליבה החיצונית?'],
  inner: ['The inner core is even hotter. What is it like?', 'Le noyau interne est encore plus chaud. Comment est-il ?', 'הליבה הפנימית חמה עוד יותר. איך היא?'],
}
const TOLD = {
  crust: ['The crust is solid rock. You are standing on it.', 'La croûte est de la roche solide. Tu es debout dessus.', 'הקרום הוא סלע מוצק. אתם עומדים עליו.'],
  mantle: ['The mantle is hot rock that flows: a few centimetres a year.', 'Le manteau est de la roche chaude qui coule : quelques centimètres par an.', 'המעטפת היא סלע חם שזורם: כמה סנטימטרים בשנה.'],
  outer: ['The outer core is molten metal. Molten means hot and liquid.', 'Le noyau externe est du métal en fusion : très chaud et liquide.', 'הליבה החיצונית היא מתכת מותכת. מותך פירושו חם ונוזלי.'],
}
const MISS = {
  solid: ['Look again: every particle stays in its own place.', 'Regarde encore : chaque particule reste à sa place.', 'הסתכלו שוב: כל חלקיק נשאר במקום שלו.'],
  slow: ['Watch for longer: the rows slide slowly past each other.', 'Regarde plus longtemps : les rangées glissent lentement.', 'הסתכלו עוד קצת: השורות מחליקות לאט זו ליד זו.'],
  liquid: ['Look again: no particle stays in its place.', 'Regarde encore : aucune particule ne reste à sa place.', 'הסתכלו שוב: אף חלקיק לא נשאר במקום שלו.'],
}
// the student's book calls the mantle “molten rock”: said once, to whoever answers "liquid"
const BOOK = ['Your book says “molten rock”, but it is not a liquid like water. Watch the rows slide.', 'Ton livre dit « molten rock » (en fusion), mais ce n’est pas un liquide comme l’eau. Regarde les rangées glisser.', 'בספר כתוב "molten rock" (סלע מותך), אבל היא לא נוזל כמו מים. הסתכלו איך השורות מחליקות.']

export function Journey({ lang, done, onDone }) {
  const { notes } = useScene()
  const [k, setK] = useState(done ? 3 : -1) // the stop: 0 to 3
  const [phase, setPhase] = useState(done ? 'told' : 'go') // go → down → ask → right → … → told
  const [tried, setTried] = useState([])
  const [depth, send] = useGlide(done ? STOPS[3] : 0)
  const got = useRef(0)
  const layer = LAYERS[Math.max(0, k)].id
  const there = k >= 0 && Math.abs(depth - STOPS[k]) < 1
  const down = () => { const n = k + 1; setK(n); setTried([]); setPhase('ask'); send(STOPS[n], n === 0 ? 0.6 : 2.4) }
  const pick = (id) => {
    if (id !== LOOKS[layer]) { setTried((l) => [...l, id]); return }
    got.current += worth(tried.length)
    if (k < 3) setPhase('right'); else { setPhase('told'); onDone(got.current) }
  }
  const told = phase === 'told'
  const right = told || phase === 'right'
  const guess = GUESSES.find((g) => g.id === notes.guess)
  const asking = phase === 'ask' && there
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'The very middle of the Earth is solid metal.', 'Tout au milieu, la Terre est en métal solide.', 'בדיוק באמצע כדור הארץ יש מתכת מוצקה.')
        : right ? pick3(lang, TOLD[layer]) : k < 0 ? t(lang, 'Go down to the centre of the Earth.', 'Descends jusqu’au centre de la Terre.', 'רדו עד מרכז כדור הארץ.') : there ? pick3(lang, ASK[layer]) : t(lang, 'Down we go…', 'On descend…', 'יורדים…')}
      say={told ? { kind: 'good', text: !guess ? t(lang, 'The whole Earth presses on it, so it stays solid.', 'Toute la Terre appuie dessus, donc il reste solide.', 'כל כדור הארץ לוחץ עליה, ולכן היא נשארת מוצקה.')
        : guess.right ? t(lang, 'Your first guess was right! The whole Earth presses on it, so it stays solid.', 'Ta première idée était juste ! Toute la Terre appuie dessus, donc il reste solide.', 'הניחוש הראשון שלכם היה נכון! כל כדור הארץ לוחץ עליה, ולכן היא נשארת מוצקה.')
          : t(lang, `Your first guess was “${pick3(lang, guess.words)}”. It is solid: the whole Earth presses on it.`, `Ta première idée : « ${pick3(lang, guess.words)} ». C’est solide : toute la Terre appuie dessus.`, `הניחוש הראשון שלכם היה "${pick3(lang, guess.words)}". זה מוצק: כל כדור הארץ לוחץ על המרכז.`) }
        : right ? { kind: 'good', text: t(lang, 'Now press Go down.', 'Appuie maintenant sur Descendre.', 'עכשיו לחצו על לרדת.') }
          : tried.length ? { kind: 'miss', text: pick3(lang, layer === 'mantle' && tried.at(-1) === 'liquid' ? BOOK : MISS[LOOKS[layer]]) }
            : { kind: 'hint', text: k < 0 ? t(lang, 'There are four layers. Press Go down.', 'Il y a quatre couches. Appuie sur Descendre.', 'יש ארבע שכבות. לחצו על לרדת.') : t(lang, 'The round window shows the particles. Tap one answer.', 'La fenêtre ronde montre les particules. Touche une réponse.', 'החלון העגול מראה את החלקיקים. לחצו על תשובה אחת.') }}
      actions={phase === 'go' || phase === 'right' ? <Go icon={ArrowDown} onClick={down}>{t(lang, 'Go down', 'Descendre', 'לרדת')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const tiles = k < 0 ? 0 : box.h < 300 ? 54 : upright ? (box.w < 640 ? 200 : 236) : 84
        return (
          <div className="absolute inset-0 flex flex-col">
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <Stage box={{ w: box.w, h: box.h - tiles }} k={k} depth={depth} there={there} right={right} layer={layer} lang={lang} />
            </div>
            {tiles > 0 && (
              <div dir={lang === 'he' ? 'rtl' : undefined} className={`mx-auto grid w-full max-w-5xl shrink-0 gap-2 px-3 pb-2 sm:gap-4 sm:px-6 ${upright ? 'content-start' : 'grid-cols-3 content-center'}`} style={{ height: tiles }}>
                {CHOICES.map((c) => <Tile key={c.id} state={right ? (c.id === LOOKS[layer] ? 'right' : 'faded') : tried.includes(c.id) ? 'wrong' : 'idle'} disabled={!asking} onClick={() => pick(c.id)}>{pick3(lang, c.words)}</Tile>)}
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}

function Stage({ box, k, depth, there, right, layer, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 600, wide: 640 })
    const top = 34
    const px = (H - top - 18) / EARTH
    if (upright) return { W, H, tight: true, top, px, x: W * 0.28, half: Math.min(15, (Math.asin((W * 0.28 - 14) / (H - top - 18)) * 180) / Math.PI), lens: { x: W * 0.75, y: H * 0.64, r: Math.min(138, H * 0.24) } }
    if (W < 960) return { W, H, tight: true, top, px, x: W * 0.25, half: 15, lens: { x: W * 0.73, y: H * 0.66, r: Math.min(170, W * 0.235) } }
    return { W, H, top, px, x: W * 0.33, half: 24, lens: { x: W * 0.68, y: H * 0.6, r: 208 } }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const { W, H, top, px, x, lens } = g
  const y = top + depth * px
  const wide = (km) => (EARTH - km) * px * Math.sin((g.half * Math.PI) / 180)
  const lit = LAYERS.slice(0, Math.max(0, right ? k + 1 : k)).map((l) => l.id)
  const deep = depth < 100 ? Math.round(depth) : Math.round(depth / 50) * 50
  const hot = Math.round(heatAt(depth) / 100) * 100 || 20
  const mid = [0, 1460, 4020, 5760]
  return (
    <>
      {SKY.map(([a, b, r, o], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${a}%`, top: `${b}%`, width: r, height: r, opacity: o }} />)}
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A slice of the Earth with four layers, and a round window that shows the particles', 'Une tranche de la Terre avec quatre couches, et une fenêtre ronde qui montre les particules', 'פרוסה של כדור הארץ עם ארבע שכבות, וחלון עגול שמראה את החלקיקים')}>
        <Wedge x={x} top={top} px={px} half={g.half} lit={lit} />
        <path d={`M${x} ${top}V${y}`} stroke="#fff" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
        {k >= 0 && there && (
          <g className="animate-in fade-in duration-300">
            <path d={`M${x + 32} ${y}L${lens.x - lens.r * 0.8} ${lens.y - (lens.y > y ? 1 : -1) * lens.r * 0.6}`} stroke="#e7edf3" strokeWidth="4" />
            <Lens {...lens} kind={LOOKS[layer]} color={DOTS[layer]} />
          </g>
        )}
        <g transform={`translate(${x} ${y})`}>
          <clipPath id="u063-cap"><circle r="33" /></clipPath>
          <circle r="33" fill="#e4f2fa" /><g clipPath="url(#u063-cap)" dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: 0, y: -19, scale: 0.7, mood: k >= 2 ? 'dizzy' : 'happy' }) }} />
          <circle r="33" fill="none" stroke="#fff" strokeWidth="6" />
        </g>
        {lit.map((id, i) => {
          const now = i === k && right
          const side = i === 0 || i === 3
          const at = i === 3 ? [x - 46, top + mid[i] * px + 26] : side ? [x + wide(mid[i]) + 16, top + mid[i] * px + 26] : [x, top + mid[i] * px + (Math.abs(y - top - mid[i] * px) < 70 ? 78 : 10)]
          return now && !side ? <Tag key={id} x={at[0]} y={at[1]} lang={lang} size={g.tight ? 25 : 30}>{pick3(lang, NAMES[id])}</Tag>
            : <Words key={id} x={at[0]} y={at[1]} size={i === 3 ? fit(pick3(lang, NAMES[id]), x - 56, g.tight ? 27 : 32) : g.tight ? 27 : 32} anchor={i === 3 ? 'end' : side ? 'start' : 'middle'} fill={i ? '#fff' : '#ffcf8f'} lang={lang}>{pick3(lang, NAMES[id])}</Words>
        })}
        {k >= 0 && (
          <g transform={g.tight ? `translate(${lens.x - 128} 76) scale(0.8)` : `translate(${lens.x - 160} 18)`}>
            {[[`${deep}`, t(lang, 'km deep', 'km de profondeur', 'ק"מ עומק')], [`${hot}`, t(lang, '°C, about', '°C environ', '°C בערך')]].map(([v, w], i) => (
              <g key={i} transform={`translate(${i * 164} 0)`}>
                <rect width="154" height="92" rx="16" fill="#fff" opacity="0.13" />
                <text x="77" y="48" textAnchor="middle" fontSize="46" fontWeight="900" fill="#fff" className="tabular-nums">{v}</text>
                <text x="77" y="78" textAnchor="middle" fontSize={fit(w, 146, 22)} fontWeight="800" fill="#fff" opacity="0.85" direction={lang === 'he' ? 'rtl' : undefined}>{w}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </>
  )
}

/** The particles of one layer: they stay in place, slide in rows, or go everywhere. */
function Lens({ x, y, r, kind, color }) {
  const path = useRef(null)
  const dots = useMemo(() => { const rnd = seeded(31); return Array.from({ length: 81 }, (_, i) => ({ x: (i % 9) - 4, y: Math.floor(i / 9) - 4, a: rnd() * 6.3, b: rnd() * 6.3, c: 0.6 + rnd() * 0.8 })) }, [])
  const s = r / 3.6
  useFrames((time) => {
    if (!path.current) return
    let d = ''
    for (const o of dots) {
      let px = o.x * s
      let py = o.y * s
      if (kind === 'liquid') {
        px += s * (0.75 * Math.sin(time * 1.9 * o.c + o.a) + 0.45 * Math.sin(time * 3.1 + o.b))
        py += s * (0.75 * Math.cos(time * 1.7 * o.c + o.b) + 0.45 * Math.cos(time * 2.7 + o.a))
      } else {
        if (kind === 'slow') { const w = 9 * s; px = ((((px + time * s * 0.16 * (4.6 - o.y) + w / 2) % w) + w) % w) - w / 2 }
        px += s * 0.045 * Math.sin(time * 19 + o.a); py += s * 0.045 * Math.cos(time * 17 + o.b)
      }
      d += `M${(x + px).toFixed(1)} ${(y + py).toFixed(1)}h0`
    }
    path.current.innerHTML = `<path d="${d}" stroke="${INK}" stroke-width="${(s * 0.86).toFixed(1)}" stroke-linecap="round"/><path d="${d}" stroke="${color}" stroke-width="${(s * 0.74).toFixed(1)}" stroke-linecap="round"/>`
  })
  return (
    <g>
      <clipPath id="u063-lens"><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r} fill="#1b2532" />
      <g ref={path} clipPath="url(#u063-lens)" fill="none" />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#e7edf3" strokeWidth="10" />
    </g>
  )
}
