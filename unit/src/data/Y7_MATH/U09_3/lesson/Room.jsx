// THE VET'S WAITING ROOM (screens 1 and 11), from the classroom deck's own drawings, laid out for any
// box: the wall and the floor fill it, the dogs stand on the floor. On a phone the machine and Mr
// Bowen stay out and the dogs are bigger. The sign on the wall shows `at`. `last` is what is on the last dog's ticket; `crowd` is how
// many of the 100 dogs have come in.
import { FONT, INK, svgText } from '../../../../components/scenes/kit.js'
import { DOG_DEFS, FLOOR, bowen, dogWith, machine, sign, ticket } from '../../../../../../classroom/content/y7-math/U09_3/vetart.js'
import { FRIENDS } from '../../../../../../classroom/src/lib/dogs.js'
import { VET, term } from '../../../../utils/nthMarks.js'
import { GREEN_TICKET, dogName } from '../words.js'

const Raw = ({ html, ...rest }) => <g {...rest} dangerouslySetInnerHTML={{ __html: html }} />

export default function Room({ box, lang, last = '?', look, crowd = 0, at, names = 'ends', tall = 0.44 }) {
  const upright = box.w < box.h * 1.05
  // units: the drawing is W wide; the dogs' row takes about `tall` of the height
  const W = upright ? 660 : Math.max(1500, (430 / tall) * (box.w / box.h))
  const H = (W * box.h) / box.w
  const floor = H - (upright ? 74 : 72)
  const s = upright ? 1.02 : 1.34
  const xs = upright ? [62, 158, 254, 350, 446] : [452, 610, 768, 926, 1084]
  const end = upright ? 600 : 1420
  const dx = upright ? 0 : (W - 1500) / 2
  const all = `${upright ? '' : `${machine(110)}${bowen(280)}`}${xs.map((x, i) => dogWith(x, i + 1, term(VET, i + 1), s)).join('')}${[-26, 0, 26].map((d) => `<circle cx="${(xs[4] + end) / 2 + d * (upright ? 0.55 : 1.6)}" cy="${FLOOR - 30}" r="${upright ? 5 : 8}" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join('')}${dogWith(end, 6, last, s, look)}`
  const cols = upright ? 10 : 25
  const seat = (k) => { // the crowd: the back row first, Bruno first of all
    const r = Math.floor(k / cols), c = k % cols, rows = 100 / cols
    return [upright ? 36 + c * 65 + (r % 2 ? 5 : -5) : 56 + c * 58 + (r % 2 ? 6 : -6), floor + 34 - (rows - 1 - r) * (upright ? Math.min(74, (H * 0.62) / 10) : 82), k ? 1 + ((k * 3 + r) % FRIENDS.length) : 0]
  }
  const [lx, ly] = seat(99)
  const ground = crowd ? seat(0)[1] - 22 : floor // the crowd stands on a deeper floor
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="u093-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6f78" /><stop offset="1" stopColor="#2f8a90" /></linearGradient>
        <linearGradient id="u093-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c39a" /><stop offset="1" stopColor="#c0a473" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#u093-w)" />
      <rect y={ground - 176} width={W} height="170" fill="#8cc7c4" /><rect y={ground - 180} width={W} height="8" fill="#d6ece9" />
      <rect y={ground - 14} width={W} height="16" fill="#f4f1e8" /><rect y={ground} width={W} height={H - ground} fill="url(#u093-f)" />
      {!crowd ? (
        <g transform={`translate(${dx} ${floor + 22 - FLOOR})`}>
          <Raw key={String(last)} html={all} />
          {[...xs, end].map((x, i) => ((names === 'all' || i === 0 || i === 5) ? <text key={x} x={x} y={FLOOR + 34} fontFamily={FONT} fontSize={upright ? 23 : 30} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{dogName(lang, i < 5 ? i + 1 : 100)}</text> : null))}
        </g>
      ) : (
        <g transform={`translate(${dx} 0)`}>
          <defs dangerouslySetInnerHTML={{ __html: DOG_DEFS }} />
          {Array.from({ length: crowd }, (_, k) => { const [x, y, c] = seat(k); return <use key={k} href={`#vet93-${c}`} x={x} y={y} /> })}
          {crowd === 100 && <Raw html={ticket(lx - (upright ? 4 : 6), ly - 14, 123, { s: 1.12, ...GREEN_TICKET })} />}
        </g>
      )}
      {at != null && <Raw html={crowd ? sign(W / 2, upright ? H * 0.2 : H * 0.27, at, crowd === 100) : upright ? sign(W / 2, H * 0.57, at) : sign(W - 220, H * 0.24, at)} />}
    </svg>
  )
}
