// content/y7-science/U06_2/room.jsx
// TILES, THEN CURTAINS — the book's two flat walls and a clap (page 203), and
// how to stop the echoes (page 205).
//
//   0  an empty room, hard tiles on both walls: he claps once, what do you hear?
//   1  slow motion: the sound goes from wall to wall, an echo every time
//   2  real speed: the echoes run together, the clap lasts longer and fades away
//   3  thick curtains go up: what changes?
//   4  the clap again: one clap, and almost nothing comes back
//
// The room is 17.15 m wide and he stands in the middle, so an echo from each wall
// reaches him every 0.05 s. A wave that has met n walls is drawn from its nth
// mirror image, clipped to the room. The bars are what his ears get: tall = loud
// (the class read amplitude in 6.1).
import { useState } from 'react'
import { INK, MUTED, FONT, OUT, BACK, RULE, KEY, tiles, curtain, hands } from './art.js'
import { t, svgText, fit } from './words.js'
import { useRun } from './run.js'
import { clap, ring } from './sound.js'
import { Pic, Fronts, Clapper, Line, SlowTag, Steps, Stage } from './parts.jsx'

const L = 170, R = 1330, MID = 750, FLOOR = 326
const S = 0.84
const X = MID
const [HX, HY] = hands(X, FLOOR, S)
const WIDE = R - L
const GAP = 0.05                    // seconds between echoes
const KEEP = [0.74, 0.1]            // how much of the sound each wall sends back
const COUNT = 8
const END = [0, 0.37, 0.4, 0, 0.16]
const RATE = [1, 1 / 12, 1, 1, 1 / 12]
const LAST = 4

export function TilesThenCurtains({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const { time, ended, start, clear } = useRun()
  const soft = k >= 3
  const keep = KEEP[soft ? 1 : 0]
  const play = (step) => {
    start(END[step], RATE[step])
    clap({ amp: 1 })
    if (step === 1) for (let n = 1; n < 8; n++) clap({ at: n * GAP * 12, amp: 0.8 * KEEP[0] ** n, far: true })
    if (step === 2) {
      for (let n = 1; n < 20; n++) clap({ at: n * GAP, amp: 0.55 * 0.84 ** n, far: true })
      ring({ at: 0.03, seconds: 1.5, amp: 0.3 })
    }
    if (step === 4) clap({ at: GAP * 12, amp: 0.05, far: true })
  }
  const go = (step) => { setK(step); if (END[step]) play(step); else clear() }
  const now = END[k] ? time ?? END[k] : null
  const r = now == null ? 0 : (now / GAP) * WIDE
  const shut = now != null && now < (RATE[k] < 1 ? 0.012 : 0.12)

  const waves = []
  if (now != null && !(ended && k === 2)) {
    for (let n = -COUNT; n <= COUNT; n++) {
      const m = Math.abs(n)
      const power = keep ** m
      if (power < 0.07 || r < (m - 0.5) * WIDE - 60 || r > (m + 0.5) * WIDE + 160) continue
      waves.push(<Fronts key={n} cx={HX + n * WIDE} cy={HY} r={r} back={m > 0} power={m === 0 ? 1 : Math.max(0.16, power)} gap={24} />)
    }
  }
  const text = [
    t(lang, 'An empty room with hard tiles. He claps once. What do you hear?', 'Une pièce vide, du carrelage dur. Il tape une fois. Qu’entends-tu ?', 'חדר ריק עם אריחים קשים. הוא מוחא כף פעם אחת. מה תשמעו?'),
    ended ? t(lang, 'The sound goes from wall to wall. Each echo is quieter.', 'Le son va d’un mur à l’autre. Chaque écho est plus faible.', 'הצליל עובר מקיר לקיר. כל הד חלש יותר.') : t(lang, 'Listen…', 'Écoute…', 'הקשיבו…'),
    t(lang, 'The clap lasts longer, then fades away.', 'Le clap dure plus longtemps, puis il disparaît.', 'המחיאה נמשכת יותר זמן, ואז נעלמת.'),
    t(lang, 'Now: thick, soft curtains. He claps again. What will change?', 'Maintenant : des rideaux épais et doux. Il tape encore. Qu’est-ce qui va changer ?', 'עכשיו: וילונות עבים ורכים. הוא מוחא כף שוב. מה ישתנה?'),
    ended ? t(lang, 'One clap! The soft curtains take in the sound.', 'Un seul clap ! Les rideaux doux absorbent le son.', 'מחיאה אחת! הווילונות הרכים בולעים את הצליל.') : t(lang, 'Listen…', 'Écoute…', 'הקשיבו…'),
  ][k]
  const next = [t(lang, 'Clap in slow motion', 'Tape au ralenti', 'מחיאת כף בהילוך איטי'), t(lang, 'Real speed', 'Vitesse réelle', 'מהירות אמיתית'), t(lang, 'Hang curtains', 'Mets des rideaux', 'תלו וילונות'), t(lang, 'Clap in slow motion', 'Tape au ralenti', 'מחיאת כף בהילוך איטי')][Math.min(k, 3)]

  // The bars: tiles on the left, curtains on the right.
  const bars = (x0, kept, seen, name, color) => (
    <g>
      <text x={x0} y="386" fontFamily={FONT} fontSize={fit(name, 170, 29)} fontWeight="900" fill={color} {...svgText(lang, 'start')}>{name}</text>
      <line x1={x0 + 180} y1="446" x2={x0 + 680} y2="446" stroke={RULE} strokeWidth="5" strokeLinecap="round" />
      {seen != null && Array.from({ length: COUNT }, (_, n) => n).filter((n) => seen >= n * GAP - 0.001 && kept ** n > 0.05).map((n) => (
        <rect key={n} x={x0 + 190 + n * 60} y={446 - 88 * kept ** n} width="30" height={88 * kept ** n} rx="5" fill={n ? BACK : OUT} stroke={INK} strokeWidth="2.5" />
      ))}
    </g>
  )

  return (
    <Stage buttons={
      <Steps lang={lang} big={isDisplayMode} k={k} last={LAST} next={next}
        onBack={() => go(k - 1)} onNext={() => go(k + 1)} onAgain={END[k] ? () => play(k) : 'off'} onReset={() => go(0)} />
    }>
      <defs><clipPath id="m62-room"><rect x={L} y="16" width={WIDE} height={FLOOR - 16} /></clipPath></defs>
      <rect x={L} y="16" width={WIDE} height={FLOOR - 16} fill="#f7fafc" />
      <g clipPath="url(#m62-room)">{waves}</g>
      <path d={`M 90 12 H 1410 M 90 ${FLOOR} H 1410`} stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <Pic svg={tiles(L - 74, 16, 74, FLOOR - 18, 37) + tiles(R, 16, 74, FLOOR - 18, 37)} />
      {soft && <Pic svg={curtain(L, 18, 34, FLOOR - 40, 17) + curtain(R - 34, 18, 34, FLOOR - 40, 17)} />}
      <Clapper x={X} floor={FLOOR} s={S} shut={shut} />
      {RATE[k] < 1 && <SlowTag lang={lang} x={R - 50} y={52} halo="#f7fafc" />}
      {bars(60, KEEP[0], k === 1 || k === 2 ? now : k > 2 ? 1 : null, t(lang, 'hard tiles', 'carrelage', 'אריחים'), '#00697f')}
      {k >= 3 && bars(780, KEEP[1], k === 4 ? now : null, t(lang, 'curtains', 'rideaux', 'וילונות'), KEY)}
      {k > 0 && k < 3 && <text x="800" y="424" fontFamily={FONT} fontSize="29" fontWeight="800" fill={MUTED} {...svgText(lang, 'start')}>{t(lang, 'tall = loud', 'haut = fort', 'גבוה = חזק')}</text>}
      <Line lang={lang} text={text} y={500} color={ended || k === 2 ? '#00697f' : INK} />
    </Stage>
  )
}
