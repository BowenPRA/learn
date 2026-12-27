// content/y7-science/U06_3/bits.jsx
// Small pieces several widgets of this lesson share (parts.jsx is the older set, still used
// by 6.4 and 6.5):
//
//   Tag      words on a coloured label inside a drawing: green when it is the answer
//   Pin      a yellow star with a name: where Hội An is
//   MapPage  a full page: the title, a picture that nothing covers, and one row at the foot
//            (Bar, from 6.2): the question, the place for the button and the answer, Again
//   Pic      a drawing given as a string
//   Named    a place on a map with its name beside it and a line to it: white, not an answer
import { FONT } from './art.js'
import { svgText } from './words.js'
import { Page, Heading, Bar } from '../U06_2/page.jsx'

export const Pic = ({ svg, ...g }) => <g {...g} dangerouslySetInnerHTML={{ __html: svg }} />

const TONES = { answer: ['#3d7a1c', '#ffffff'], plain: ['#ffffff', '#1e293b'], dark: ['#07111c', '#ffffff'] }
/** `width`: the widest it may be; long words then get smaller. */
export function Tag({ x, y, children, lang, size: most = 44, width = Infinity, tone = 'answer', pop = true }) {
  const text = String(children)
  const size = Math.min(most, width / ([...text].length * 0.6 + 1.1))
  const w = [...text].length * size * 0.6 + size * 1.1
  const [back, ink] = TONES[tone]
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={pop ? 'animate-in fade-in zoom-in-75 duration-300' : undefined}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.64} rx={size * 0.42} fill={back} stroke="#ffffff" strokeWidth={size * 0.09} />
        <text y={size * 0.35} fontFamily={FONT} fontSize={size} fontWeight="900" fill={ink} {...svgText(lang, 'middle')}>{text}</text>
      </g>
    </g>
  )
}

/** The place `at`, its name dx, dy away. */
export const Named = ({ at: [x, y], dx, dy, size = 40, lang, tone = 'plain', children }) => (
  <g>
    <path d={`M ${x + dx} ${y + dy} L ${x} ${y}`} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
    <circle cx={x} cy={y} r="13" fill={tone === 'answer' ? '#3d7a1c' : '#07111c'} stroke="#ffffff" strokeWidth="5" />
    <Tag x={x + dx} y={y + dy} lang={lang} size={size} tone={tone}>{children}</Tag>
  </g>
)

export const Pin = ({ x, y, s = 1, name, lang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -30 L 8 -10 L 29 -9 L 12 5 L 18 26 L 0 14 L -18 26 L -12 5 L -29 -9 L -8 -10 Z" fill="#ffd400" stroke="#07111c" strokeWidth="5" strokeLinejoin="round" />
    {name && <text x="38" y="12" fontFamily={FONT} fontSize="36" fontWeight="900" fill="#ffd400" stroke="#07111c" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'start')}>{name}</text>}
  </g>
)

export function MapPage({ lang, big, eyebrow, title, prompt, good, tall, again, action, children, className = 'bg-[#0b1a2a]', still = false }) {
  return (
    <Page className={className}>
      <div className="absolute inset-0 flex flex-col">
        {still && <Heading still lang={lang} eyebrow={eyebrow} title={title} />}
        <div className="relative min-h-0 flex-1">
          {children}
          {!still && <Heading lang={lang} eyebrow={eyebrow} title={title} />}
        </div>
        <div className="relative z-10 shrink-0 px-[3.4%] pb-[1.8%] pt-[0.8%] short:!py-1.5">
          <Bar lang={lang} big={big} prompt={prompt} good={good} tall={tall} again={again}>{action}</Bar>
        </div>
      </div>
    </Page>
  )
}
