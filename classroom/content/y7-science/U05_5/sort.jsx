// content/y7-science/U05_5/sort.jsx
// BOX A OR BOX B? — the stepper to say first. Eight things from a Vietnamese
// kitchen and bathroom. A lime is already in box A and a bar of soap in box
// B; the next thing waits in the middle, the class says A or B, and a press
// drops it in: one change a press. After six, the class says what each box's
// things share, and the last press names the boxes: A tastes sour (acids), B
// is for cleaning (alkalis). The words acid and alkali appear only then.
//
//   lime (A, placed) · soap (B, placed)
//   vinegar A · toothpaste B · tamarind A · washing powder B · bleach B · cola A
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, MUTED, FONT, BLUE, KEY, PURPLE, limeHalf, vinegar, tamarind, cola, soap, toothpaste, powder, bleach } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// Each thing: its name as [English, French, Hebrew], its box, how to draw it at
// (x, y) and its scale in a box (the middle card draws it 1.5 times bigger),
// and how far its picture sits below its centre.
const THINGS = {
  lime: { name: ['lime', 'citron vert', 'ליים'], box: 'A', draw: limeHalf, s: 0.92, dy: 0 },
  soap: { name: ['soap', 'savon', 'סבון'], box: 'B', draw: soap, s: 0.72, dy: 14 },
  vinegar: { name: ['vinegar', 'vinaigre', 'חומץ'], box: 'A', draw: vinegar, s: 0.5, dy: 0 },
  toothpaste: { name: ['toothpaste', 'dentifrice', 'משחת שיניים'], box: 'B', draw: toothpaste, s: 0.62, dy: 0 },
  tamarind: { name: ['tamarind', 'tamarin', 'תמרינדי'], box: 'A', draw: tamarind, s: 0.62, dy: -6 },
  powder: { name: ['washing powder', 'lessive', 'אבקת כביסה'], box: 'B', draw: powder, s: 0.66, dy: 0 },
  bleach: { name: ['bleach', 'eau de Javel', 'אקונומיקה'], box: 'B', draw: bleach, s: 0.55, dy: 0 },
  cola: { name: ['cola', 'cola', 'קולה'], box: 'A', draw: cola, s: 0.8, dy: 0 },
}
const START = ['lime', 'soap']
const QUEUE = ['vinegar', 'toothpaste', 'tamarind', 'powder', 'bleach', 'cola']
const NAMED = QUEUE.length + 1 // the last press names the boxes

// The two boxes: x of the left edge; a 2 × 2 grid of cells under the header.
const BOX = { A: { x: 20, color: BLUE, fill: '#eef4fb' }, B: { x: 940, color: KEY, fill: '#fdf1e7' } }
const BOX_W = 540
const CELL_W = 270
const CELL_H = 190
const GRID_TOP = 120

const HEAD = {
  A: { word: ['ACIDS', 'ACIDES', 'חומצות'], why: ['taste sour', 'goût acide', 'טעם חמוץ'] },
  B: { word: ['ALKALIS', 'ALCALIS', 'בסיסים'], why: ['for cleaning', 'pour nettoyer', 'לניקוי'] },
}
const QUESTION = [
  ['What is the same', 'about the A things?', 'And the B things?'],
  ['Qu’ont en commun', 'les choses A ?', 'Et les choses B ?'],
  ['מה משותף', 'לדברים בקופסה A?', 'ולדברים בקופסה B?'],
]

export function BoxAorB({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // how many of the queue are in their boxes; NAMED = boxes named
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)
  const placed = [...START, ...QUEUE.slice(0, Math.min(k, QUEUE.length))]
  const next = k < QUEUE.length ? QUEUE[k] : null
  const named = k >= NAMED

  const box = (id) => {
    const { x, color, fill } = BOX[id]
    const inBox = placed.filter((key) => THINGS[key].box === id)
    const word = L(HEAD[id].word)
    const why = L(HEAD[id].why)
    return (
      <g key={id}>
        <rect x={x} y="20" width={BOX_W} height="480" rx="20" fill={fill} stroke={color} strokeWidth="4" />
        <rect x={x} y="20" width={BOX_W} height="90" rx="20" fill={color} />
        <rect x={x} y="80" width={BOX_W} height="30" fill={color} />
        {named ? (
          <g>
            <text x={x + 26} y="80" fontFamily={FONT} fontSize="54" fontWeight="900" fill="#ffffff">{id}</text>
            <text x={x + BOX_W / 2 + 30} y="62" fontFamily={FONT} fontSize={fit(word, 380, 40, 0.68)} fontWeight="900" fill="#ffffff" {...svgText(lang, 'middle')}>{word}</text>
            <text x={x + BOX_W / 2 + 30} y="98" fontFamily={FONT} fontSize={fit(why, 380, 28)} fontWeight="800" fill="#ffffff" {...svgText(lang, 'middle')}>{why}</text>
          </g>
        ) : (
          <text x={x + BOX_W / 2} y="86" fontFamily={FONT} fontSize="64" fontWeight="900" fill="#ffffff" textAnchor="middle">{id}</text>
        )}
        {inBox.map((key, i) => {
          const th = THINGS[key]
          const cx = x + (i % 2) * CELL_W + CELL_W / 2
          const cy = GRID_TOP + Math.floor(i / 2) * CELL_H + 70
          const name = L(th.name)
          return (
            <g key={key}>
              <Pic svg={th.draw(cx, cy + th.dy, th.s)} />
              <text x={cx} y={cy + 106} fontFamily={FONT} fontSize={fit(name, CELL_W - 20, 30)} fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
            </g>
          )
        })}
      </g>
    )
  }

  const card = () => {
    if (next) {
      const th = THINGS[next]
      const name = L(th.name)
      const ask = t(lang, 'A or B?', 'A ou B ?', 'A או B?')
      return (
        <g>
          <rect x="590" y="60" width="320" height="400" rx="20" fill="#ffffff" stroke={PURPLE} strokeWidth="4" strokeDasharray="14 10" />
          <Pic svg={th.draw(750, 200 + th.dy * 1.5, th.s * 1.5)} />
          <text x="750" y="360" fontFamily={FONT} fontSize={fit(name, 290, 36)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>
          <text x="750" y="426" fontFamily={FONT} fontSize="44" fontWeight="900" fill={PURPLE} {...svgText(lang, 'middle')}>{ask}</text>
        </g>
      )
    }
    const q = QUESTION[lang === 'fr' ? 1 : lang === 'he' ? 2 : 0]
    return (
      <g>
        <rect x="590" y="140" width="320" height="240" rx="20" fill="#f4eefa" stroke={PURPLE} strokeWidth="4" />
        {q.map((line, i) => (
          <text key={i} x="750" y={206 + i * 52} fontFamily={FONT} fontSize={Math.min(...q.map((l) => fit(l, 290, 32)))} fontWeight="900" fill={i === 0 ? PURPLE : INK} {...svgText(lang, 'middle')}>{line}</text>
        ))}
      </g>
    )
  }

  const nextLabel = k < QUEUE.length
    ? t(lang, 'Drop it in', 'Dépose-le', 'לתוך הקופסה')
    : t(lang, 'Name the boxes', 'Nomme les boîtes', 'שמות לקופסאות')

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {box('A')}
          {box('B')}
          {card()}
          {!named && next === null && (
            <text x="750" y="440" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED} {...svgText(lang, 'middle')}>
              {t(lang, 'Say it, then press.', 'Dis-le, puis clique.', 'אמרו, ואז לחצו.')}
            </text>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={named} onClick={() => setK((v) => Math.min(NAMED, v + 1))}>{say(lang, nextLabel)}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
