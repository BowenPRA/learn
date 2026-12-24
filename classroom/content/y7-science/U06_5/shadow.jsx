// content/y7-science/U06_5/shadow.jsx
// MAKE A SHADOW — a lamp, a ball on a string and a wall, from the side; beside it the wall
// from the front, and at the end what an eye on the wall sees. The class predicts each press.
//   0  a very small lamp: light goes out in straight lines and all of the wall is bright
//   1  the ball comes down: the lines that meet it stop, and the wall has a shadow
//   2  the ball goes nearer the lamp: it stops more lines, the shadow is bigger (slide 3's answer)
//   3  the ball goes back and the lamp grows, like the Sun: a dark middle and a pale edge
//   4  an eye in the pale edge: it sees a part of the lamp
//   5  the eye goes to the dark middle: it sees none of the lamp
//
// EVERYTHING IS WORKED OUT (sky.js) from where the lamp and the ball are: where the lines
// stop, the two shadows, and how bright each place on the wall is (how much of the lamp can
// be seen from there). On the wall the pale edge fades slowly, as a real one does.
import { INK, KEY, FONT, SUN, SUN_LINE, BLUE, MUTED } from './art.js'
import { t, svgText, fit } from './words.js'
import { shadowOf, seen, covered, mix } from './sky.js'
import { useSteps, along, part } from './glide.js'
import { Stage, Say } from '../U06_3/parts.jsx'
import { Sight } from './parts.jsx'

const LAMP = { x: 90, y: 222 }, WALL = 900, BALL = 40, TOP = 20, H = 404
const LIT = [255, 243, 196], SHADE = [64, 70, 92]
const FAN = [0, 38, 76, 114, 152, 190].flatMap((d) => (d ? [d, -d] : [0]))

export function MakeShadow({ lang = 'en', isDisplayMode: big = false }) {
  const { k, s, still, go } = useSteps([0, 2.6, 2.4, 3.4, 1.6, 2.6])
  const ballY = along([-90, 222, 222, 222, 222, 222], s)
  const ballX = s < 2 ? along([430, 430, 300], s) : 300 + 130 * part(s, 2, 2.42)
  const lampR = 2 + 52 * part(s, 2.48, 3)
  const eyeOn = part(s, 3, 3.6), eyeY = 222 + 90 * (1 - part(s, 4, 5))
  const lamp = { ...LAMP, r: lampR }, ball = { x: ballX, y: ballY, r: BALL }, grown = (lampR - 2) / 52
  const sh = shadowOf(lamp, ball)
  const d = WALL - ballX
  const mid = LAMP.y + ((ballY - LAMP.y) * (WALL - LAMP.x)) / (ballX - LAMP.x)
  const dark = Math.max(sh.dark(d), 0.5), pale = sh.pale(d)
  // How bright the wall is, `off` away from the middle of the shadow.
  const bright = (off) => { const v = seen({ x: WALL, y: LAMP.y + off }, lamp, { x: ballX, y: LAMP.y, r: BALL }); return mix(LIT, SHADE, covered(v.apart, v.sun, v.ball)) }
  const stops = [0, dark, ...[1, 2, 3, 4, 5, 6, 7].map((i) => dark + ((pale - dark) * i) / 8), pale].map((off) => [off / pale, bright(off)])
  const near = Math.abs(mid - 222) < 420
  const eye = { x: WALL - 20, y: eyeY }
  const view = seen({ x: WALL, y: eyeY }, lamp, ball)
  const VR = 88, vk = VR / view.sun

  const line = !still ? t(lang, 'Watch…', 'Regarde…', 'הסתכלו…') : [
    t(lang, 'Light goes in straight lines. A ball comes in: where will it be dark?', 'La lumière va tout droit. Une balle arrive : où fera-t-il noir ?', 'האור נע בקווים ישרים. כדור נכנס: איפה יהיה חושך?'),
    t(lang, 'The ball stops the light. What if it goes nearer to the lamp?', 'La balle arrête la lumière. Et si elle s’approche de la lampe ?', 'הכדור עוצר את האור. מה יקרה אם יתקרב למנורה?'),
    t(lang, 'A bigger shadow! Now a big lamp, like the Sun. What will change?', 'Une ombre plus grande ! Et avec une grosse lampe, comme le Soleil ?', 'צל גדול יותר! עכשיו מנורה גדולה, כמו השמש. מה ישתנה?'),
    t(lang, 'A dark middle and a pale edge. What can an eye in the pale edge see?', 'Un centre noir et un bord pâle. Que voit un œil dans le bord pâle ?', 'אמצע כהה ושוליים בהירים. מה רואה עין בשוליים הבהירים?'),
    t(lang, 'It sees a part of the lamp. And in the dark middle?', 'Il voit une partie de la lampe. Et dans le centre noir ?', 'היא רואה חלק מהמנורה. ומה באמצע הכהה?'),
    t(lang, 'It sees none of the lamp. The ball hides all of it.', 'Il ne voit plus la lampe. La balle la cache entièrement.', 'היא לא רואה את המנורה בכלל. הכדור מסתיר את כולה.'),
  ][k]
  const next = [t(lang, 'Ball in', 'La balle arrive', 'מכניסים כדור'), t(lang, 'Nearer the lamp', 'Plus près de la lampe', 'קרוב יותר למנורה'), t(lang, 'A big lamp', 'Une grosse lampe', 'מנורה גדולה'), t(lang, 'An eye in the pale edge', 'Un œil dans le bord pâle', 'עין בשוליים הבהירים'), t(lang, 'Into the dark middle', 'Dans le centre noir', 'אל האמצע הכהה')][Math.min(k, 4)]
  const look = eyeOn > 0.5
  const title = look ? t(lang, 'the eye sees', 'l’œil voit', 'העין רואה') : t(lang, 'the wall', 'le mur', 'הקיר')

  return (
    <Stage lang={lang} big={big} k={k} last={5} next={next} go={go}>
      <defs>
        <clipPath id="s65-room"><rect x="24" y={TOP} width={WALL - 24} height={H} rx="16" /></clipPath>
        <clipPath id="s65-front"><rect x="950" y={TOP} width="526" height={H} rx="16" /></clipPath>
        <radialGradient id="s65-wall" gradientUnits="userSpaceOnUse" cx="1213" cy={near ? mid : -900} r={pale}>{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</radialGradient>
        <linearGradient id="s65-edge" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={mid - pale} y2={mid + pale}>
          {[...stops].reverse().map(([o, c], i) => <stop key={`a${i}`} offset={(1 - o) / 2} stopColor={c} />)}{stops.map(([o, c], i) => <stop key={`b${i}`} offset={(1 + o) / 2} stopColor={c} />)}
        </linearGradient>
      </defs>
      {/* the room, from the side */}
      <g clipPath="url(#s65-room)">
        <rect x="24" y={TOP} width={WALL - 24} height={H} fill={mix(LIT, LIT, 0)} />
        <path d={sh.palePath(1400)} fill="#b9b8b4" />
        <path d={sh.darkPath(1400)} fill="#555b73" />
        <g opacity={1 - grown} strokeLinecap="round">
          {FAN.map((y) => {
            const dx = WALL - LAMP.x, L = Math.hypot(dx, y)
            const along2 = ((ballX - LAMP.x) * dx + (ballY - LAMP.y) * y) / L, off = Math.abs((ballX - LAMP.x) * y - (ballY - LAMP.y) * dx) / L
            const hit = off < BALL ? (along2 - Math.sqrt(BALL * BALL - off * off)) / L : 1
            return (
              <g key={y}>
                <line x1={LAMP.x} y1={LAMP.y} x2={LAMP.x + dx * hit} y2={LAMP.y + y * hit} stroke="#e8940c" strokeWidth="4" />
                <line x1={LAMP.x} y1={LAMP.y} x2={LAMP.x + dx * hit} y2={LAMP.y + y * hit} stroke="#ffffff" strokeWidth="4" strokeDasharray="10 60"><animate attributeName="stroke-dashoffset" from="70" to="0" dur="0.9s" repeatCount="indefinite" /></line>
                {hit < 1 && <circle cx={LAMP.x + dx * hit} cy={LAMP.y + y * hit} r="6.5" fill="#d63b2f" />}
              </g>
            )
          })}
        </g>
        {grown > 0 && <g opacity={grown * (1 - 0.6 * eyeOn)}>{sh.edges(d).map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e8940c" strokeWidth="4" />)}</g>}
      </g>
      {/* lamp, ball, wall */}
      <path d={`M ${LAMP.x} ${LAMP.y} V ${TOP + H - 4}`} stroke={MUTED} strokeWidth="9" /><path d={`M ${LAMP.x - 34} ${TOP + H - 4} h 68`} stroke={MUTED} strokeWidth="10" strokeLinecap="round" />
      <circle cx={LAMP.x} cy={LAMP.y} r={Math.max(11, lampR)} fill={SUN} stroke={SUN_LINE} strokeWidth="4" />
      <g clipPath="url(#s65-room)">
        <line x1={ballX} y1={TOP} x2={ballX} y2={ballY - BALL} stroke={INK} strokeWidth="3" />
        <circle cx={ballX} cy={ballY} r={BALL} fill="#7a4fa3" stroke={INK} strokeWidth="4" />
        <path d={`M ${ballX} ${ballY - BALL} A ${BALL} ${BALL} 0 0 1 ${ballX} ${ballY + BALL} Z`} fill="#1d1730" opacity="0.5" />
        {eyeOn > 0 && <Sight from={eye} lamp={lamp} ball={ball} color={BLUE} opacity={eyeOn} />}
      </g>
      <rect x="24" y={TOP} width={WALL - 24} height={H} rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <rect x={WALL} y={TOP} width="28" height={H} fill={near ? 'url(#s65-edge)' : mix(LIT, LIT, 0)} stroke={INK} strokeWidth="4" />
      {eyeOn > 0 && (
        <g transform={`translate(${eye.x - 4} ${eye.y})`} opacity={eyeOn}>
          <path d="M -30 0 Q 0 -30 30 0 Q 0 30 -30 0 Z" fill="#ffffff" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" /><circle cx="-9" r="11" fill={BLUE} stroke={INK} strokeWidth="3" /><circle cx="-13" r="5" fill={INK} />
        </g>
      )}
      {/* the wall from the front, or what the eye sees */}
      <g clipPath="url(#s65-front)">
        {look ? (
          <g>
            <rect x="950" y={TOP} width="526" height={H} fill="#dfe6ee" />
            <circle cx="1232" cy="250" r={VR * 1.3} fill="#fff3b0" /><circle cx="1232" cy="250" r={VR} fill={SUN} stroke={SUN_LINE} strokeWidth="4" />
            <circle cx="1232" cy={250 - view.apart * vk} r={view.ball * vk} fill="#7a4fa3" stroke={INK} strokeWidth="4" />
          </g>
        ) : <rect x="950" y={TOP} width="526" height={H} fill={near ? 'url(#s65-wall)' : mix(LIT, LIT, 0)} />}
      </g>
      <rect x="950" y={TOP} width="526" height={H} rx="16" fill="none" stroke={INK} strokeWidth="4" />
      <rect x="966" y="34" width="190" height="44" rx="10" fill="#ffffff" stroke={KEY} strokeWidth="3" />
      <text x="1061" y="66" fontFamily={FONT} fontSize={fit(title, 174, 30)} fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{title}</text>
      <Say lang={lang} text={line} color={still ? INK : MUTED} />
    </Stage>
  )
}
