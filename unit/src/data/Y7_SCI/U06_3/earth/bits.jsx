// Small drawings the maps share, in the map's own units.
import { FONT, GREEN, svgText } from '../../../../components/scenes/kit.js'

const TONES = { answer: [GREEN, '#ffffff'], plain: ['#ffffff', '#1e293b'], dark: ['#07111c', '#ffffff'], wrong: ['#cbd5e1', '#475569'] }
/** Words on a label: green when they are the answer. `width` is the widest it may be. */
export function Tag({ x, y, children, lang, size: most = 34, width = Infinity, tone = 'answer', pop = true }) {
  const text = String(children)
  const size = Math.min(most, width / ([...text].length * 0.58 + 1.2))
  const w = [...text].length * size * 0.58 + size * 1.2
  const [back, ink] = TONES[tone]
  return (
    <g transform={`translate(${x} ${y})`} className="pointer-events-none">
      <g className={pop ? 'animate-in fade-in zoom-in-75 duration-300' : undefined}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.64} rx={size * 0.45} fill={back} stroke="#ffffff" strokeWidth={size * 0.08} />
        <text y={size * 0.35} fontFamily={FONT} fontSize={size} fontWeight="900" fill={ink} {...svgText(lang, 'middle')}>{text}</text>
      </g>
    </g>
  )
}

/** Words written straight on a picture, white with a dark edge. */
export const Words = ({ x, y, size = 30, fill = '#ffffff', anchor = 'middle', lang, children }) => (
  <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill={fill} stroke="#07111c" strokeWidth={size * 0.22} paintOrder="stroke" strokeLinejoin="round" className="pointer-events-none" {...svgText(lang, anchor)}>{children}</text>
)

export const Star = ({ x, y, s = 1, name, lang, side = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="pointer-events-none">
    <path d="M 0 -30 L 8 -10 L 29 -9 L 12 5 L 18 26 L 0 14 L -18 26 L -12 5 L -29 -9 L -8 -10 Z" fill="#ffd400" stroke="#07111c" strokeWidth="5" strokeLinejoin="round" />
    {name && <Words x={side * 38} y={12} size={34} fill="#ffd400" anchor={side < 0 ? 'end' : 'start'} lang={lang}>{name}</Words>}
  </g>
)

/** An arrow from (x, y) by (dx, dy). */
export const Arrow = ({ x, y, dx, dy, color = '#ffffff', w = 10, head = 26 }) => {
  const m = Math.hypot(dx, dy) || 1
  const [ux, uy] = [dx / m, dy / m]
  const [bx, by] = [x + dx - ux * head * 0.8, y + dy - uy * head * 0.8]
  const tip = `${x + dx},${y + dy} ${bx - uy * head * 0.62},${by + ux * head * 0.62} ${bx + uy * head * 0.62},${by - ux * head * 0.62}`
  return (
    <g className="pointer-events-none">
      <path d={`M${x} ${y}L${bx} ${by}`} stroke="#07111c" strokeWidth={w + 7} strokeLinecap="round" /><polygon points={tip} fill="#07111c" stroke="#07111c" strokeWidth="8" strokeLinejoin="round" />
      <path d={`M${x} ${y}L${bx} ${by}`} stroke={color} strokeWidth={w} strokeLinecap="round" /><polygon points={tip} fill={color} />
    </g>
  )
}
