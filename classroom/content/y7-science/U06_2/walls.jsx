// content/y7-science/U06_2/walls.jsx
// NEAR WALL, FAR WALL — in real time, with real sound, after the vote.
//
//   0  he claps at the same moment in front of a near wall and a far wall
//   1  the race: the near echo is back after 0.5 s, the far one after 2.0 s
//   2  the far wall alone, 343 m away, and the book's number: sound goes about
//      343 m in 1 second. When does the echo come back? (most say 1 second)
//   3  the clap with a clock: 1 s to the wall, and 1 s BACK: 2 seconds
//
// To scale along the ground: near wall 85.75 m, far wall 343 m.
import { useState } from 'react'
import { INK, MUTED, FONT, OUT, BACK, hands, RULE, KEY, brick } from './art.js'
import { t, svgText, fit } from './words.js'
import { useRun } from './run.js'
import { clap } from './sound.js'
import { Pic, Fronts, Clapper, Line, Steps, Stage } from './parts.jsx'

const MX = 96, S = 0.6
const FLOORS = [206, 428]
const TOPS = [16, 238]
const [HX, HY0] = hands(MX, FLOORS[0], S)
const HY1 = hands(MX, FLOORS[1], S)[1]
const FAR = 1240
const PX = (FAR - HX) / 343
const NEAR = HX + 85.75 * PX
const END = [0, 2.35, 0, 2.3]

export function NearFar({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const { time, ended, start, clear } = useRun()
  const play = (step) => {
    start(END[step], 1)
    clap({ amp: 1 })
    if (step === 1) clap({ at: 0.5, amp: 0.55, far: true })
    clap({ at: 2, amp: 0.3, far: true })
  }
  const go = (step) => { setK(step); if (step % 2) play(step); else clear() }
  const now = k % 2 ? time ?? END[k] : null
  const r = now == null ? 0 : now * 343 * PX
  const shut = now != null && now < 0.14
  const alone = k >= 2

  const lane = (i, wall) => {
    const hy = i ? HY1 : HY0
    const back = now != null && r > wall - HX
    return (
      <g>
        <clipPath id={`m62-lane${i}`}><rect x="0" y={TOPS[i]} width={wall} height={FLOORS[i] - TOPS[i]} /></clipPath>
        <line x1="20" y1={FLOORS[i]} x2="1480" y2={FLOORS[i]} stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {now != null && (
          <g clipPath={`url(#m62-lane${i})`}>
            <Fronts cx={HX} cy={hy} r={r} power={back ? 0 : 1 - now * 0.35} gap={18} />
            {back && <Fronts cx={2 * wall - HX} cy={hy} r={r} back power={0.95 - now * 0.22} gap={18} />}
          </g>
        )}
        <Clapper x={MX} floor={FLOORS[i]} s={S} shut={shut} />
        <Pic svg={brick(wall, TOPS[i] + 4, 62, FLOORS[i] - TOPS[i] - 6, 22)} />
      </g>
    )
  }
  const place = (x, y, label, on) => on && (
    <g>
      <rect x={x} y={y - 38} width="176" height="60" rx="30" fill={BACK} stroke={INK} strokeWidth="3" />
      <text x={x + 88} y={y + 3} fontFamily={FONT} fontSize={fit(label, 156, 32)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{label}</text>
    </g>
  )
  const name = (x, y, text) => <text x={x} y={y} fontFamily={FONT} fontSize="30" fontWeight="900" fill={KEY} {...svgText(lang, 'start')}>{text}</text>
  const secs = (v) => `${v.toFixed(1)} s`
  const text = [
    t(lang, 'He claps at the same moment. Which echo comes back first?', 'Il tape au même moment. Quel écho revient en premier ?', 'הוא מוחא כף באותו רגע. איזה הד חוזר ראשון?'),
    ended ? t(lang, 'The near wall! The sound has less far to go.', 'Le mur proche ! Le son a moins de chemin à faire.', 'הקיר הקרוב! לצליל יש דרך קצרה יותר.') : t(lang, 'Listen…', 'Écoute…', 'הקשיבו…'),
    t(lang, 'When does the echo come back? Show the seconds on your fingers.', 'Quand l’écho revient-il ? Montre les secondes avec tes doigts.', 'מתי ההד חוזר? הראו את השניות באצבעות.'),
    ended ? t(lang, '2 seconds: 1 second there and 1 second back.', '2 secondes : 1 seconde aller et 1 seconde retour.', '2 שניות: שנייה אחת הלוך ושנייה אחת חזור.') : t(lang, 'Count…', 'Compte…', 'ספרו…'),
  ][k]
  const tx = (s) => 860 + s * 270 // the clock's bar
  const fact = t(lang, 'Sound goes about 343 metres', 'Le son fait environ 343 mètres', 'הצליל עובר בערך 343 מטרים')
  const fact2 = t(lang, 'in 1 second.', 'en 1 seconde.', 'בשנייה אחת.')

  return (
    <Stage buttons={
      <Steps lang={lang} big={isDisplayMode} k={k} last={3}
        next={k === 1 ? t(lang, 'One wall', 'Un seul mur', 'קיר אחד') : t(lang, 'Clap', 'Tape', 'מחיאת כף')}
        onBack={() => go(k - 1)} onNext={() => go(k + 1)} onAgain={k % 2 ? () => play(k) : 'off'} onReset={() => go(0)} />
    }>
      {!alone && lane(0, NEAR)}
      {!alone && name(NEAR + 84, 54, t(lang, 'near wall', 'mur proche', 'קיר קרוב'))}
      {!alone && place(NEAR + 84, 130, t(lang, '1st', '1er', 'ראשון'), now != null && now >= 0.5)}
      {lane(1, FAR)}
      {!alone && name(FAR + 76, 286, t(lang, 'far wall', 'mur loin', 'קיר רחוק'))}
      {!alone && place(FAR + 76, 356, t(lang, '2nd', '2e', 'שני'), now != null && now >= 2)}
      {alone && (
        <g>
          <rect x="20" y="16" width="700" height="172" rx="18" fill="#e2f2f6" stroke="#0087a8" strokeWidth="3" />
          <text x="370" y="92" fontFamily={FONT} fontSize={fit(fact, 650, 42)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{fact}</text>
          <text x="370" y="148" fontFamily={FONT} fontSize="42" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{fact2}</text>
          <text x={tx(1)} y="92" fontFamily={FONT} fontSize="86" fontWeight="900" fill={now != null && now >= 2 ? '#b85f0d' : INK} textAnchor="middle">{secs(Math.min(2, now ?? 0))}</text>
          <line x1={tx(0)} y1="136" x2={tx(2)} y2="136" stroke={RULE} strokeWidth="14" strokeLinecap="round" />
          {now != null && now > 0 && <line x1={tx(0)} y1="136" x2={tx(Math.min(1, now))} y2="136" stroke={OUT} strokeWidth="14" strokeLinecap="round" />}
          {now != null && now > 1 && <line x1={tx(1)} y1="136" x2={tx(Math.min(2, now))} y2="136" stroke={BACK} strokeWidth="14" strokeLinecap="round" />}
          {now != null && now >= 1 && <text x={tx(0.5)} y="182" fontFamily={FONT} fontSize="29" fontWeight="900" fill={OUT} {...svgText(lang, 'middle')}>{t(lang, 'there', 'aller', 'הלוך')}</text>}
          {now != null && now >= 2 && <text x={tx(1.5)} y="182" fontFamily={FONT} fontSize="29" fontWeight="900" fill="#b85f0d" {...svgText(lang, 'middle')}>{t(lang, 'back', 'retour', 'חזור')}</text>}
          <path d={`M ${HX + 90} 402 H ${FAR - 12} M ${HX + 108} 390 L ${HX + 90} 402 L ${HX + 108} 414 M ${FAR - 30} 390 L ${FAR - 12} 402 L ${FAR - 30} 414`} fill="none" stroke={MUTED} strokeWidth="4" />
          <rect x="650" y="378" width="140" height="46" fill="#ffffff" />
          <text x="720" y="414" fontFamily={FONT} fontSize="36" fontWeight="900" fill={KEY} textAnchor="middle">343 m</text>
        </g>
      )}
      <Line lang={lang} text={text} y={492} color={ended ? '#00697f' : INK} />
    </Stage>
  )
}
