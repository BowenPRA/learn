// content/y7-science/U06_5/shadow.jsx
// Shadows in a dark room: the first part of the lesson.
//   TwoHands     slide 3: a hand near the wall or near the light. Whose shadow is bigger? The
//                answer draws both shadows, at their true sizes
//   MakeShadow   slide 4, a full page: a lamp, a ball on a string and a wall from the side; beside
//                it the wall from the front, or what an eye on the wall sees
//                  0  a very small lamp: light goes out in straight lines, all of the wall is bright
//                  1  the ball comes down: the lines that meet it stop, and the wall has a shadow
//                  2  the lamp grows, like the Sun: a dark middle and a pale edge
//                  3  an eye in the pale edge sees a part of the lamp
//                  4  an eye in the dark middle sees none of it
//   RayPicture   slide 5: the same room with the three words on it, over a real shadow
//
// EVERYTHING IS WORKED OUT (sky.js) from where the lamp and the ball are: where the lines stop,
// the two shadows, and how bright each place on the wall is (how much of the lamp can be seen
// from there). On the wall the pale edge fades slowly, as a real one does.
import { useState } from 'react'
import { ChevronRight, Lightbulb } from 'lucide-react'
import { Answer, Choice } from '../../../src/components/Answers.jsx'
import { useChoice } from '../../../src/lib/answers.js'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Card, Foot, Photo, Again } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { INK, BLUE, FONT, flatShadow, hand, phone } from './art.js'
import { t, say, svgText } from './words.js'
import { shadowOf, seen, covered, mix } from './sky.js'
import { useSteps, useKey, along, part } from './glide.js'
import { Sight, Tag } from './parts.jsx'
import planePic from './images/plane-shadow.jpg'

const ROOM = '#0d111c', LIT = [255, 243, 196], SHADE = [24, 29, 46]
const lit = `rgb(${LIT.join(' ')})`

// ── 3. Big shadow, small shadow ────────────────────────────────────────────
const LIGHT = 84, WALLX = 420, HAND = 0.39
function OneHand({ x, open, lang }) {
  const big = (WALLX - LIGHT) / (x - LIGHT), mid = 150
  const top = -112 * HAND, low = 76 * HAND // the hand's fingertips and wrist, from the middle of the beam
  const id = useKey()
  return (
    <svg viewBox="0 0 620 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1"><stop offset="0" stopColor={lit} /><stop offset="1" stopColor={lit} stopOpacity="0.62" /></linearGradient>
        <clipPath id={`${id}w`}><rect x="450" y="10" width="160" height="280" rx="10" /></clipPath>
      </defs>
      <path d={`M ${LIGHT} ${mid} L ${WALLX} 10 V 290 Z`} fill={`url(#${id}b)`} />
      {open && <path d={`M ${x} ${mid + top} L ${WALLX} ${mid + top * big} V ${mid + low * big} L ${x} ${mid + low} Z`} fill={ROOM} className="animate-in fade-in duration-500" />}
      <Pic svg={phone(LIGHT - 5, mid, 0.95)} /><Pic svg={hand(x, mid, HAND)} />
      <rect x={WALLX} y="10" width="16" height="280" fill="#ffffff" stroke={INK} strokeWidth="3" />
      <g clipPath={`url(#${id}w)`}>
        <rect x="450" y="10" width="160" height="280" fill={lit} />
        {open ? <g className="animate-in fade-in duration-500"><Pic svg={flatShadow(hand(530 + big * 3, mid, HAND * big), '#23283a')} /></g>
          : <text x="530" y="192" fontFamily={FONT} fontSize="120" fontWeight="900" fill="#c25e12" textAnchor="middle">?</text>}
      </g>
      <text x="530" y="38" fontFamily={FONT} fontSize="23" fontWeight="900" fill={open ? 'none' : INK} {...svgText(lang, 'middle')}>{t(lang, 'on the wall', 'sur le mur', 'על הקיר')}</text>
    </svg>
  )
}

export function TwoHands({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1), rtl = lang === 'he' ? 'rtl' : undefined
  const size = big ? 'text-[clamp(1.15rem,min(2.3vw,4vh),2.9rem)]' : 'text-[clamp(1.05rem,min(2vw,3.2vh),1.8rem)]'
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.2%]">
      <p dir={rtl} className={`shrink-0 text-balance text-center font-black leading-tight text-slate-900 dark:text-white ${size} short:!text-base`}>{t(lang, 'One phone light, one hand, one wall. Which shadow is bigger?', 'La lumière d’un téléphone, une main, un mur. Quelle ombre est plus grande ?', 'פנס של טלפון, יד אחת, קיר אחד. איזה צל גדול יותר?')}</p>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1.6%] max-sm:grid-cols-1">
        {[[352, t(lang, 'near the wall', 'près du mur', 'קרוב לקיר')], [196, t(lang, 'near the light', 'près de la lumière', 'קרוב לאור')]].map(([x, name], i) => (
          <Choice key={x} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className={`overflow-hidden !bg-[#0d111c] ${q.open && !i ? '!opacity-75' : ''}`}>
            <div className="absolute inset-x-[2%] bottom-[2%] top-[16%]"><OneHand x={x} open={q.open} lang={lang} /></div>
            <span dir={rtl} className={`absolute inset-x-0 top-[2.5%] text-center text-white ${size} short:!text-sm`}>{name}</span>
          </Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} small why={t(lang, 'The hand stops more of the light.', 'La main arrête plus de lumière.', 'היד עוצרת יותר אור.')}>{t(lang, 'B: near the light', 'B : près de la lumière', 'תשובה B: קרוב לאור')}</Answer>
    </div>
  )
}

// ── 4. Make a Shadow ───────────────────────────────────────────────────────
const LAMP = { x: 110, y: 215 }, WALL = 900, BALL = { x: 430, r: 48 }, H = 430
const FAN = [0, 38, 76, 114, 152, 190].flatMap((d) => (d ? [d, -d] : [0]))

function Lamp({ r }) {
  return (
    <g>
      <path d={`M ${LAMP.x} ${LAMP.y} V ${H - 4} M ${LAMP.x - 34} ${H - 6} h 68`} stroke="#7b8698" strokeWidth="9" strokeLinecap="round" />
      <circle cx={LAMP.x} cy={LAMP.y} r={r + 16} fill="#ffe27a" opacity="0.35" /><circle cx={LAMP.x} cy={LAMP.y} r={r} fill="#fff6cf" stroke="#ffc33d" strokeWidth="5" />
    </g>
  )
}
const wedge = (r) => `M ${LAMP.x} ${LAMP.y - r} L ${WALL} 0 V ${H} L ${LAMP.x} ${LAMP.y + r} Z`

export function MakeShadow({ lang = 'en' }) {
  const id = useKey()
  const { s, still, go } = useSteps([0, 2.6, 3.2, 1.2, 2.6])
  const [q, setQ] = useState(0)
  const [told, setTold] = useState(false)
  const next = (n) => { setQ(n); setTold(false); go(n) }
  // the answers of 2 and 3 are seen: the eye goes there
  const tell = () => { go(told ? q : q + 1); setTold(!told) }
  const ballY = along([-90, 215, 215, 215, 215], s)
  const lampR = 2 + 48 * part(s, 1.25, 2)
  const eyeOn = part(s, 2, 2.5), eyeY = 215 + 108 * (1 - part(s, 3, 4))
  const lamp = { ...LAMP, r: lampR }, ball = { ...BALL, y: ballY }, grown = (lampR - 2) / 48
  const sh = shadowOf(lamp, ball), d = WALL - BALL.x
  const mid = LAMP.y + ((ballY - LAMP.y) * (WALL - LAMP.x)) / (BALL.x - LAMP.x), near = Math.abs(mid - 215) < 460
  const dark = Math.max(sh.dark(d), 0.5), pale = sh.pale(d)
  const bright = (off) => { const v = seen({ x: WALL, y: LAMP.y + off }, lamp, { ...BALL, y: LAMP.y }); return mix(LIT, SHADE, covered(v.apart, v.sun, v.ball)) }
  const stops = [0, dark, ...[1, 2, 3, 4, 5, 6, 7].map((i) => dark + ((pale - dark) * i) / 8), pale].map((off) => [off / pale, bright(off)])
  const eye = { x: WALL - 20, y: eyeY }, view = seen({ x: WALL, y: eyeY }, lamp, ball), look = eyeOn > 0.5
  const VR = 104, vk = VR / view.sun
  const step = [
    { q: t(lang, 'A ball comes down. Draw its shadow in the air with your finger.', 'Une balle descend. Dessine son ombre en l’air avec ton doigt.', 'כדור יורד. ציירו את הצל שלו באוויר עם האצבע.'), next: t(lang, 'Ball in', 'La balle descend', 'מורידים כדור') },
    { q: t(lang, 'The ball stops the light. Now a big lamp, like the Sun. What will change?', 'La balle arrête la lumière. Et avec une grosse lampe, comme le Soleil ?', 'הכדור עוצר את האור. עכשיו מנורה גדולה, כמו השמש. מה ישתנה?'), next: t(lang, 'A big lamp', 'Une grosse lampe', 'מנורה גדולה') },
    { q: t(lang, 'A dark middle and a pale edge! How much of the lamp can you see from the pale edge?', 'Un centre noir et un bord pâle ! Du bord pâle, que vois‑tu de la lampe ?', 'אמצע כהה ושוליים בהירים! כמה מהמנורה רואים מהשוליים הבהירים?'), a: t(lang, 'A part of it', 'Une partie', 'חלק ממנה'), next: t(lang, 'Next question', 'Question suivante', 'לשאלה הבאה') },
    { q: t(lang, 'And from the dark middle?', 'Et du centre noir ?', 'ומהאמצע הכהה?'), a: t(lang, 'None of it', 'Rien', 'שום דבר'), why: t(lang, 'The ball hides all of the lamp.', 'La balle cache toute la lampe.', 'הכדור מסתיר את כל המנורה.') },
  ][q]
  return (
    <Page className="bg-[#0d111c]">
      <div className="absolute inset-x-[3.4%] bottom-[30%] top-[19%] grid grid-cols-[minmax(0,930fr)_minmax(0,490fr)] gap-[2%] max-sm:bottom-[37%] max-sm:top-[16%] max-sm:grid-cols-1 max-sm:grid-rows-2">
        <div className="relative min-h-0">
          <svg viewBox={`0 0 934 ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'A lamp, a ball and a wall in a dark room, from the side', 'Une lampe, une balle et un mur dans le noir, de côté', 'מנורה, כדור וקיר בחדר חשוך, מהצד')}>
            <defs>
              <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1={LAMP.x} x2={WALL} y1="0" y2="0"><stop offset="0" stopColor={lit} stopOpacity="0.95" /><stop offset="1" stopColor={lit} stopOpacity="0.55" /></linearGradient>
              <linearGradient id={`${id}w`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={mid - pale} y2={mid + pale}>
                {[...stops].reverse().map(([o, c], i) => <stop key={`a${i}`} offset={(1 - o) / 2} stopColor={c} />)}{stops.map(([o, c], i) => <stop key={`b${i}`} offset={(1 + o) / 2} stopColor={c} />)}
              </linearGradient>
              <clipPath id={`${id}c`}><path d={wedge(lampR)} /></clipPath>
            </defs>
            <g clipPath={`url(#${id}c)`}>
              <path d={wedge(lampR)} fill={`url(#${id}l)`} />
              <path d={sh.palePath(1400)} fill={ROOM} opacity="0.5" /><path d={sh.darkPath(1400)} fill={ROOM} />
            </g>
            <g opacity={1 - grown} strokeLinecap="round">
              {FAN.map((y) => {
                const dx = WALL - LAMP.x, L = Math.hypot(dx, y)
                const to = ((BALL.x - LAMP.x) * dx + (ballY - LAMP.y) * y) / L, off = Math.abs((BALL.x - LAMP.x) * y - (ballY - LAMP.y) * dx) / L
                const hit = off < BALL.r ? (to - Math.sqrt(BALL.r * BALL.r - off * off)) / L : 1
                const line = { x1: LAMP.x, y1: LAMP.y, x2: LAMP.x + dx * hit, y2: LAMP.y + y * hit }
                return (
                  <g key={y}>
                    <line {...line} stroke="#e8940c" strokeWidth="4" />
                    <line {...line} stroke="#ffffff" strokeWidth="4" strokeDasharray="10 60"><animate attributeName="stroke-dashoffset" from="70" to="0" dur="0.9s" repeatCount="indefinite" /></line>
                    {hit < 1 && <circle cx={line.x2} cy={line.y2} r="6.5" fill="#d63b2f" />}
                  </g>
                )
              })}
            </g>
            <Lamp r={Math.max(12, lampR)} />
            <line x1={BALL.x} y1="0" x2={BALL.x} y2={ballY - BALL.r} stroke="#aeb7c6" strokeWidth="3" />
            <circle cx={BALL.x} cy={ballY} r={BALL.r} fill="#8d5cc0" /><path d={`M ${BALL.x} ${ballY - BALL.r} A ${BALL.r} ${BALL.r} 0 0 1 ${BALL.x} ${ballY + BALL.r} Z`} fill="#120c20" opacity="0.66" />
            {eyeOn > 0 && <Sight from={eye} lamp={lamp} ball={ball} color="#7cc4ff" opacity={eyeOn} />}
            <rect x={WALL} y="1.5" width="32" height={H - 3} fill={near ? `url(#${id}w)` : lit} stroke="#ffffff" strokeWidth="3" />
            {eyeOn > 0 && <g transform={`translate(${eye.x - 6} ${eye.y}) scale(1.15)`} opacity={eyeOn}><path d="M -30 0 Q 0 -30 30 0 Q 0 30 -30 0 Z" fill="#ffffff" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" /><circle cx="-9" r="11" fill={BLUE} stroke={INK} strokeWidth="3" /><circle cx="-13" r="5" fill={INK} /></g>}
          </svg>
        </div>
        <div className="relative min-h-0">
          <svg viewBox={`0 0 490 ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <radialGradient id={`${id}f`} gradientUnits="userSpaceOnUse" cx="245" cy={near ? mid : -1200} r={pale}>{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</radialGradient>
              <clipPath id={`${id}p`}><rect width="490" height={H} rx="18" /></clipPath>
            </defs>
            <g clipPath={`url(#${id}p)`}>
              {look
                ? <g><rect width="490" height={H} fill="#1a2238" /><circle cx="245" cy="240" r={VR * 1.3} fill="#ffe27a" opacity="0.3" /><circle cx="245" cy="240" r={VR} fill="#fff6cf" stroke="#ffc33d" strokeWidth="5" /><circle cx="245" cy={240 - view.apart * vk} r={view.ball * vk} fill="#8d5cc0" /></g>
                : <rect width="490" height={H} fill={near ? `url(#${id}f)` : lit} />}
            </g>
            <rect x="1.5" y="1.5" width="487" height={H - 3} rx="17" fill="none" stroke="#ffffff" strokeWidth="3" />
          </svg>
          <Tag lang={lang} className="absolute bottom-[3%] left-1/2 -translate-x-1/2 whitespace-nowrap">{look ? t(lang, 'what the eye sees', 'ce que l’œil voit', 'מה שהעין רואה') : t(lang, 'the wall', 'le mur', 'הקיר')}</Tag>
        </div>
      </div>
      <Heading lang={lang} eyebrow={t(lang, 'Say it first · page 223', 'Dis-le d’abord · page 223', 'אמרו קודם · עמוד 223')} title={t(lang, 'Make a Shadow', 'Fais une ombre', 'ליצור צל')} />
      <Foot
        button={step.next && (told || !step.a) && <Btn big tone="orange" icon={q === 1 ? Lightbulb : ChevronRight} disabled={!still} onClick={() => next(q + 1)}>{say(lang, step.next)}</Btn>}
        again={<Again lang={lang} dark onClick={() => next(0)} disabled={q === 0} />}>
        <div className="flex w-[62vw] max-w-full flex-col gap-[clamp(0.25rem,1vh,0.7rem)] max-sm:!w-full">
          <Card lang={lang}>{still || told ? step.q : t(lang, 'Watch…', 'Regarde…', 'הסתכלו…')}</Card>
          {(still || told) && step.a && <Answer open={told} onToggle={tell} why={step.why} lang={lang} big small>{step.a}</Answer>}
        </div>
      </Foot>
    </Page>
  )
}

// ── 5. Opaque, ray, shadow ─────────────────────────────────────────────────
const PLAIN = { ...LAMP, y: 160, r: 2 }
export function RayPicture({ lang = 'en', isDisplayMode: big = false }) {
  const ball = { x: 380, y: 160, r: 52 }, wall = 606, k = (wall - LAMP.x) / (ball.x - LAMP.x)
  const id = useKey(), half = ball.r * k * 1.02
  const words = { fontFamily: FONT, fontSize: 38, fontWeight: 900, fill: '#ffc65c' }
  return (
    <div className="absolute inset-0 grid grid-rows-[1.02fr_1fr] gap-1.5">
      <div className="relative min-h-0 bg-[#0d111c]">
        <svg viewBox="60 0 750 320" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'Rays of light from a lamp, an opaque ball, and its shadow on a wall', 'Les rayons d’une lampe, une balle opaque et son ombre sur un mur', 'קרני אור ממנורה, כדור אטום והצל שלו על הקיר')}>
          <clipPath id={id}><path d={`M ${PLAIN.x} 160 L ${wall} -10 V 330 Z`} /></clipPath>
          <g clipPath={`url(#${id})`}><path d={`M ${PLAIN.x} 160 L ${wall} -10 V 330 Z`} fill={lit} opacity="0.75" /><path d={shadowOf(PLAIN, ball).darkPath(600)} fill={ROOM} /></g>
          {[-150, -100, -50, 0, 50, 100, 150].map((y) => { const hit = Math.abs(y) < half; const e = hit ? (ball.x - LAMP.x - 48) / (wall - LAMP.x) : 1; return <line key={y} x1={LAMP.x} y1="160" x2={LAMP.x + (wall - LAMP.x) * e} y2={160 + y * e} stroke="#e8940c" strokeWidth="5" /> })}
          <circle cx={LAMP.x} cy="160" r="28" fill="#ffe27a" opacity="0.4" /><circle cx={LAMP.x} cy="160" r="15" fill="#fff6cf" stroke="#ffc33d" strokeWidth="4" />
          <circle cx={ball.x} cy={ball.y} r={ball.r} fill="#8d5cc0" /><path d={`M ${ball.x} ${ball.y - ball.r} A ${ball.r} ${ball.r} 0 0 1 ${ball.x} ${ball.y + ball.r} Z`} fill="#120c20" opacity="0.66" />
          <rect x={wall} y="0" width="22" height="320" fill={lit} /><rect x={wall} y={160 - half} width="22" height={half * 2} fill="#1b2136" />
          <text x="196" y="44" {...words} {...svgText(lang, 'middle')}>{t(lang, 'rays', 'rayons', 'קרניים')}</text>
          <path d="M 210 56 L 232 102" stroke="#ffc65c" strokeWidth="4" />
          <path d="M 380 270 V 216" stroke="#ffc65c" strokeWidth="4" /><text x={ball.x} y="304" {...words} {...svgText(lang, 'middle')}>{t(lang, 'opaque', 'opaque', 'אטום')}</text>
          <path d="M 634 160 H 650" stroke="#ffc65c" strokeWidth="4" />
          <text x="658" y="173" {...words} {...svgText(lang, 'start')} textAnchor={lang === 'he' ? 'end' : 'start'}>{t(lang, 'shadow', 'ombre', 'צל')}</text>
        </svg>
      </div>
      <div className="relative min-h-0 overflow-hidden"><Photo src={planePic} at="50% 60%" lang={lang} isDisplayMode={big} alt={['The shadow of a plane on a green field', 'L’ombre d’un avion sur un champ vert', 'צל של מטוס על שדה ירוק']} label={['the shadow of a plane', 'l’ombre d’un avion', 'צל של מטוס']} /></div>
    </div>
  )
}
