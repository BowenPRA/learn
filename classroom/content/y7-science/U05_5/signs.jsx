// content/y7-science/U05_5/signs.jsx
// WHAT DOES IT MEAN? — the book's eight hazard signs (pages 176–177), all on
// the screen from the start, names hidden. The next one is ringed in orange
// with a "?"; the class guesses what it means from the picture, and a press
// shows its name and meaning and rings the next. One sign a press.
//
// The names stay in English in every language: they are the book's words,
// and the class copies four of them on the next slide. The meanings follow
// the deck's language.
import { useState } from 'react'
import { ChevronRight, Undo2, Eye } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, FONT, sign, SIGN_KEYS } from './art.js'
import { t, pick3, svgText, say, fit, lines } from './words.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

// Each sign's English name (one or two lines) and its meaning in English,
// French and Hebrew, said the way the book's table says it.
const INFO = {
  explosive: { name: ['Explosive'], mean: ['can explode near a flame or heat', 'peut exploser près d’une flamme ou de la chaleur', 'יכול להתפוצץ ליד להבה או חום'] },
  flammable: { name: ['Flammable'], mean: ['catches fire easily', 'prend feu facilement', 'נדלק בקלות'] },
  oxidising: { name: ['Oxidising'], mean: ['gives off lots of heat with other substances', 'dégage beaucoup de chaleur avec d’autres substances', 'משחרר הרבה חום עם חומרים אחרים'] },
  corrosive: { name: ['Corrosive'], mean: ['can destroy skin and cause burns', 'peut détruire la peau et brûler', 'יכול להרוס עור ולגרום לכוויות'] },
  toxic: { name: ['Toxic'], mean: ['can poison you', 'peut t’empoisonner', 'יכול להרעיל אתכם'] },
  environment: { name: ['Hazardous to', 'the environment'], mean: ['kills plants and animals', 'tue plantes et animaux', 'הורג צמחים ובעלי חיים'] },
  health: { name: ['Health hazard'], mean: ['can irritate your skin and eyes', 'peut irriter ta peau et tes yeux', 'יכול לגרות את העור והעיניים'] },
  serious: { name: ['Serious health', 'hazard'], mean: ['can seriously harm health', 'nuit gravement à la santé', 'פוגע מאוד בבריאות'] },
}
const N = SIGN_KEYS.length

// 4 × 2 cells.
const CELL_W = 355
const CELL_H = 242
const cellX = (i) => 23 + (i % 4) * (CELL_W + 10)
const cellY = (i) => 12 + Math.floor(i / 4) * (CELL_H + 12)

export function WhatDoesItMean({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // signs 0..k-1 are named; sign k is ringed
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)

  const cell = (key, i) => {
    const x = cellX(i), y = cellY(i)
    const cx = x + CELL_W / 2
    const named = i < k
    const now = i === k
    const info = INFO[key]
    const name = info.name
    const two = name.length > 1
    const mean = lines(L(info.mean), two ? 30 : lang === 'he' ? 24 : 26)
    // one-line names: a bigger sign; two-line names: everything a little higher
    const lay = two
      ? { sy: 64, ss: 108, ny: 148, nh: 28, nmax: 26, my: 212, mmax: 24 }
      : { sy: 74, ss: 124, ny: 168, nh: 32, nmax: 30, my: 198, mmax: 24 }
    const nameSize = Math.min(lay.nmax, ...name.map((l) => fit(l, CELL_W - 24, lay.nmax)))
    const meanSize = Math.min(lay.mmax, ...mean.map((l) => fit(l, CELL_W - 20, lay.mmax, 0.52)))
    return (
      <g key={key}>
        <rect x={x} y={y} width={CELL_W} height={CELL_H} rx="18" fill={now ? '#fff5ec' : '#f7fafc'} stroke={now ? KEY : '#cbd5e1'} strokeWidth={now ? 6 : 2} />
        <Pic svg={sign(key, cx, y + lay.sy, lay.ss)} />
        {named && (
          <g>
            {name.map((l, j) => (
              <text key={j} x={cx} y={y + lay.ny + j * lay.nh} fontFamily={FONT} fontSize={nameSize} fontWeight="900" fill={KEY} textAnchor="middle">{l}</text>
            ))}
            {mean.map((l, j) => (
              <text key={`m${j}`} x={cx} y={y + lay.my + j * (meanSize + 5)} fontFamily={FONT} fontSize={meanSize} fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{l}</text>
            ))}
          </g>
        )}
        {now && <text x={cx} y={y + 200} fontFamily={FONT} fontSize="56" fontWeight="900" fill={KEY} textAnchor="middle">?</text>}
      </g>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          {SIGN_KEYS.map(cell)}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k >= N} onClick={() => setK((v) => Math.min(N, v + 1))}>{say(lang, t(lang, 'Show its name', 'Montre son nom', 'הציגו את השם'))}</Btn>
        <Btn big={big} tone="teal" icon={Eye} disabled={k >= N} onClick={() => setK(N)}>{say(lang, t(lang, 'Show all', 'Tout montrer', 'הציגו הכול'))}</Btn>
      </div>
    </div>
  )
}
