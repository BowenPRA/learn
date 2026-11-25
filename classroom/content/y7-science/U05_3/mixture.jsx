// content/y7-science/U05_3/mixture.jsx
// ELEMENT, COMPOUND OR MIXTURE? — the stepper the class says first. The book's
// Getting started (page 161), redrawn: four boxes of particles, then a fifth
// of our own. Before each press the class says element, compound or mixture
// for the box in orange; the press shows the word and the reason.
//
//   A  pairs of one kind of atom          element
//   B  pairs of two kinds, bonded         compound
//   C  two kinds, not bonded              mixture  (the book's answer)
//   D  one kind of atom                   element
//   E  copper and tin atoms, packed       mixture: a mixture of metals
// The words come from 2.5 to 2.7; E leads to the next slide's key word, alloy.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { tr } from '../../../src/lib/lang.js'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, MUTED, TEAL, PURPLE, RULE, FONT, atom, rows, drawAtoms, CU, SN } from './art.js'

const t = (lang, en, fr) => tr(lang, en, null, fr)
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

const ORANGE_ATOM = '#ef9a4a'
const PINK = '#e05a8c'
const LIME = '#9fd05a'
const SKY = '#5fb3e3'
const GREEN_ATOM = '#3e9e52'
const R = 19

// Each box's particles, as SVG, drawn about the box's top-left corner (0, 0);
// the box is 260 × 250.
const pair = (x, y, a, b, ang = 0) => {
  const dx = Math.cos(ang) * (R - 1), dy = Math.sin(ang) * (R - 1)
  return atom(x - dx, y - dy, R, a) + atom(x + dx, y + dy, R, b)
}
const BOXES = [
  { word: ['element', 'élément'], why: ['one element', 'un seul élément'],
    svg: pair(80, 70, ORANGE_ATOM, ORANGE_ATOM) + pair(188, 92, ORANGE_ATOM, ORANGE_ATOM, 0.6) + pair(86, 182, ORANGE_ATOM, ORANGE_ATOM, -0.5) + pair(184, 196, ORANGE_ATOM, ORANGE_ATOM, 0.2) },
  { word: ['compound', 'composé'], why: ['bonded', 'liés'],
    svg: pair(76, 72, PINK, LIME, 0.5) + pair(186, 70, LIME, PINK, -0.4) + pair(96, 186, PINK, LIME, -0.2) + pair(194, 180, LIME, PINK, 0.8) },
  { word: ['mixture', 'mélange'], why: ['not bonded', 'non liés'],
    svg: atom(66, 64, R, SKY) + atom(176, 60, R, ORANGE_ATOM) + atom(126, 124, R, SKY) + atom(58, 176, R, ORANGE_ATOM) + atom(196, 160, R, ORANGE_ATOM) + atom(120, 208, R, SKY) },
  { word: ['element', 'élément'], why: ['one element', 'un seul élément'],
    svg: atom(78, 58, R, GREEN_ATOM) + atom(170, 74, R, GREEN_ATOM) + atom(58, 140, R, GREEN_ATOM) + atom(142, 150, R, GREEN_ATOM) + atom(212, 150, R, GREEN_ATOM) + atom(100, 212, R, GREEN_ATOM) },
  { word: ['mixture', 'mélange'], why: ['not bonded', 'non liés'],
    svg: drawAtoms(rows(44, 82, 4, 5, R, CU, [[1, 1, 26, SN], [2, 3, 26, SN]])) },
]
const LAST = BOXES.length
const BOX_W = 260
const BOX_H = 250
const GAP = 22
const X0 = (1500 - (BOX_W * 5 + GAP * 4)) / 2
const bx = (i) => X0 + i * (BOX_W + GAP)
const TOP = 66

export function ElementOrMixture({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // boxes 0..k-1 are answered; box k is asked
  const big = isDisplayMode
  const L = (pair2) => (lang === 'fr' ? pair2[1] : pair2[0])

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="30" y="44" fontFamily={FONT} fontSize="28" fontWeight="900" fill={k === LAST ? KEY : MUTED}>
            {k === LAST ? t(lang, 'E is a mixture of metals.', 'E est un mélange de métaux.') : t(lang, 'Say it, then press.', 'Dis-le, puis clique.')}
          </text>
          <text x="1470" y="44" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED} textAnchor="end">
            {t(lang, 'A–D: page 161', 'A–D : page 161')}
          </text>

          {BOXES.map((b, i) => {
            const x = bx(i)
            const done = i < k
            const now = i === k
            const ours = i === 4
            const edge = now ? KEY : ours ? PURPLE : '#9aa5ae'
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={BOX_W} height={BOX_H} rx="14" fill={ours ? '#f7f2fb' : '#ffffff'}
                  stroke={edge} strokeWidth={now ? 6 : 3} strokeDasharray={ours && !now ? '12 8' : undefined} />
                <g transform={`translate(${x} ${TOP})`}><Pic svg={b.svg} /></g>
                <circle cx={x + 26} cy={TOP + 26} r="20" fill={now ? KEY : ours ? PURPLE : INK} />
                <text x={x + 26} y={TOP + 35} fontFamily={FONT} fontSize="24" fontWeight="900" fill="#ffffff" textAnchor="middle">{'ABCDE'[i]}</text>

                {/* the answer chip, then the reason */}
                <rect x={x + 20} y={TOP + BOX_H + 22} width={BOX_W - 40} height="62" rx="31"
                  fill={done ? (i === 1 ? '#efe6f5' : i === 2 || i === 4 ? '#fdf1e7' : '#e2f2f6') : '#ffffff'}
                  stroke={done ? (i === 1 ? PURPLE : i === 2 || i === 4 ? KEY : TEAL) : now ? KEY : RULE}
                  strokeWidth={now ? 4 : 3} strokeDasharray={done ? undefined : '9 7'} />
                <text x={x + BOX_W / 2} y={TOP + BOX_H + 64} fontFamily={FONT} fontSize={done ? 34 : 36} fontWeight="900"
                  fill={done ? (i === 1 ? PURPLE : i === 2 || i === 4 ? KEY : TEAL) : now ? KEY : RULE} textAnchor="middle">
                  {done ? L(b.word) : '?'}
                </text>
                {done && (
                  <text x={x + BOX_W / 2} y={TOP + BOX_H + 122} fontFamily={FONT} fontSize="28" fontWeight="800" fill={INK} textAnchor="middle">{L(b.why)}</text>
                )}
              </g>
            )
          })}

          {/* E's key, so the class knows which atom is which */}
          <Pic svg={atom(bx(4) + 26, 486, 13, CU) + atom(bx(4) + 166, 486, 16, SN)} />
          <text x={bx(4) + 46} y="496" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED}>{t(lang, 'copper', 'cuivre')}</text>
          <text x={bx(4) + 188} y="496" fontFamily={FONT} fontSize="27" fontWeight="800" fill={MUTED}>{t(lang, 'tin', 'étain')}</text>
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{t(lang, 'Back', 'Retour')}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>{t(lang, 'Show it', 'Montre')}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{t(lang, 'Start again', 'Recommencer')}</Btn>
      </div>
    </div>
  )
}
