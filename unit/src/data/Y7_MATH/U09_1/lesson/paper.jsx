// A SHEET OF PAPER THAT FOLDS (screens 1 and 2): from above, half of it turns over onto the other
// half; from the side, much bigger, the whole pile turns over onto itself, so its layers can be
// counted. The colours and the folding are the classroom deck's (fold.jsx).
import { PAPER, PAPER_BACK, PAPER_EDGE, ease } from '../../../../../../classroom/content/y7-math/U09_1/art.js'

const turnOf = (p) => (p == null ? 0 : ease(Math.min(1, p / 0.72))) // the half turning over
const settleOf = (p) => (p == null ? 0 : ease(Math.max(0, (p - 0.72) / 0.28))) // then the pile comes to the middle

/** From above, its middle at (cx, cy); the open sheet is `w` by 0.68 `w`. `edge`: how thick one layer
 *  is on its front edge, so the pile is seen to grow (screen 1); 0 draws none. */
export function Above({ cx, cy, w: full, n, p, edge = 0 }) {
  const w = full / 2 ** Math.ceil(n / 2)
  const h = (full * 0.68) / 2 ** Math.floor(n / 2)
  const moving = p != null
  const turn = turnOf(p)
  const settle = settleOf(p)
  const sideways = n % 2 === 0
  const c = Math.cos(Math.PI * turn)
  const lift = Math.min(14, h * 0.12) * Math.sin(Math.PI * turn)
  const look = { rx: 3, stroke: PAPER_EDGE, strokeWidth: 3 }
  const x = cx - w / 2
  const y = cy - h / 2
  const k = 2 ** n
  const front = (x1, foot) => edge > 0 && <Pile x0={x} x1={x1} y={foot + k * edge} k={k} th={edge} />
  return (
    <g transform={sideways ? `translate(${(settle * w) / 4} 0)` : `translate(0 ${(settle * h) / 4})`}>
      {front(moving && sideways ? cx : x + w, moving && !sideways ? cy : y + h)}
      {!moving && <rect x={x} y={y} width={w} height={h} fill={PAPER} {...look} />}
      {!moving && <path d={sideways ? `M${cx} ${y + 4}V${y + h - 4}` : `M${x + 4} ${cy}H${x + w - 4}`} stroke={PAPER_EDGE} strokeWidth="2.5" strokeDasharray="8 8" />}
      {moving && sideways && <rect x={x} y={y} width={w / 2} height={h} fill={PAPER} {...look} />}
      {moving && sideways && <rect x={c >= 0 ? cx : cx + (w / 2) * c} y={y - lift} width={Math.max(1, (w / 2) * Math.abs(c))} height={h + 2 * lift} fill={c >= 0 ? PAPER : PAPER_BACK} {...look} />}
      {moving && !sideways && <rect x={x} y={y} width={w} height={h / 2} fill={PAPER} {...look} />}
      {moving && !sideways && <rect x={x - lift} y={c >= 0 ? cy : cy + (h / 2) * c} width={w + 2 * lift} height={Math.max(1, (h / 2) * Math.abs(c))} fill={c >= 0 ? PAPER : PAPER_BACK} {...look} />}
    </g>
  )
}

/** `k` layers from x0 to x1, standing on y, each `th` thick. */
export const Pile = ({ x0, x1, y, k, th }) => (
  <g>{Array.from({ length: k }, (_, i) => <rect key={i} x={x0} y={y - (i + 1) * th} width={x1 - x0} height={th} rx={Math.min(2.5, th / 3)} fill={i % 2 ? PAPER_BACK : PAPER} stroke={PAPER_EDGE} strokeWidth={Math.min(1.8, th * 0.22)} />)}</g>
)
/** From the side: the middle at x, the floor at y, `half` its half length. */
export function Side({ x, y, half, th, n, p }) {
  const k = 2 ** n
  if (p == null) return <Pile x0={x - half} x1={x + half} y={y} k={k} th={th} />
  const turn = turnOf(p)
  const settle = settleOf(p)
  if (settle > 0) return <Pile x0={x - half} x1={x + half * settle} y={y} k={2 * k} th={th} />
  return (
    <g>
      <Pile x0={x - half} x1={x} y={y} k={k} th={th} />
      <g transform={`rotate(${-180 * turn} ${x} ${y - k * th})`}><Pile x0={x} x1={x + half} y={y} k={k} th={th} /></g>
    </g>
  )
}
