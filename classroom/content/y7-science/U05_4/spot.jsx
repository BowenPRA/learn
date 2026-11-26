// content/y7-science/U05_4/spot.jsx
// WHAT'S DIFFERENT? — the stepper the class says first. Four mixtures; before
// each press the class says what is different about the two things in the one
// in orange, and how to get them apart. The press shows it.
//
//   A  iron + sulfur              iron is magnetic        a magnet   (2.7)
//   B  rice + peas                peas are bigger         a sieve    (the starter)
//   C  copper sulfate + water     water evaporates        a warm place (page 170)
//   D  sand + salt + water        today!                  ?
// D is the lesson's question; the next slide's write panel says the rule.
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, MUTED, PURPLE, RULE, FONT, beaker, basin, pile, sieve, sun, magnet, RICE, PEA, SULFUR, COPPER_SULFATE } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'

const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

const BOX_W = 352
const GAP = 14
const X0 = (1500 - (BOX_W * 4 + GAP * 3)) / 2
const bx = (i) => X0 + i * (BOX_W + GAP)
const TOP = 62
const BOX_H = 236

// Each mixture: its name, its picture (drawn about the box's centre), what is
// different, and the way to get the two apart, as [English, French, Hebrew].
const MIXES = [
  {
    name: ['iron + sulfur', 'fer + soufre', 'ברזל + גופרית'],
    pic: (cx) => pile(cx, TOP + 200, 1.05, [['#5d6670', 4, 70], [SULFUR, 5, 70]], { w: 120, h: 92, seed: 4 }),
    diff: ['iron is magnetic', 'le fer est magnétique', 'הברזל מגנטי'],
    way: ['a magnet', 'un aimant', 'מגנט'],
    tool: (x, y) => magnet(x, y - 6, 0.42),
  },
  {
    name: ['rice + peas', 'riz + petits pois', 'אורז + אפונה'],
    pic: (cx) => pile(cx, TOP + 200, 1, [[RICE, 6, 64], [PEA, 10, 16]], { w: 122, h: 104, seed: 3 }),
    diff: ['peas are bigger', 'les pois : plus gros', 'האפונה גדולה יותר'],
    way: ['a sieve', 'un tamis', 'מסננת'],
    tool: (x, y) => sieve(x - 12, y - 6, 0.42),
  },
  {
    name: ['copper sulfate + water', 'sulfate de cuivre + eau', 'נחושת גופרתית + מים'],
    pic: (cx) => basin(cx, TOP + 150, 1.3, { fill: COPPER_SULFATE, level: 0.65 }),
    diff: ['water evaporates', 'l’eau s’évapore', 'המים מתאדים'],
    way: ['a warm place', 'au chaud', 'מקום חמים'],
    tool: (x, y) => sun(x, y, 22),
  },
  {
    name: ['sand + salt + water', 'sable + sel + eau', 'חול + מלח + מים'],
    pic: (cx) => beaker(cx, TOP + 136, 0.88, { fill: '#e4ddcc', level: 0.7, sand: true }),
    diff: ['today!', 'aujourd’hui !', 'היום!'],
    way: ['?', '?'],
    tool: null,
  },
]
const LAST = MIXES.length

export function WhatsDifferent({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0) // mixtures 0..k-1 are answered; mixture k is asked
  const big = isDisplayMode
  const L = (three) => pick3(lang, three)

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />
          <text x="30" y="34" fontFamily={FONT} fontSize="28" fontWeight="900" fill={MUTED} {...svgText(lang)}>
            {t(lang, 'What is different? Say it, then press.', 'Qu’est-ce qui est différent ? Dis-le, puis clique.', 'מה שונה? אמרו, ואז לחצו.')}
          </text>

          {MIXES.map((m, i) => {
            const x = bx(i)
            const cx = x + BOX_W / 2
            const done = i < k
            const now = i === k
            const ours = i === 3
            const edge = now ? KEY : ours ? PURPLE : '#9aa5ae'
            const diff = L(m.diff)
            const name = L(m.name)
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={BOX_W} height={BOX_H} rx="14" fill={ours ? '#f7f2fb' : '#ffffff'}
                  stroke={edge} strokeWidth={now ? 6 : 3} strokeDasharray={ours && !now ? '12 8' : undefined} />
                <Pic svg={m.pic(cx)} />
                <circle cx={x + 4} cy={TOP + 4} r="21" fill={now ? KEY : ours ? PURPLE : INK} stroke="#ffffff" strokeWidth="3" />
                <text x={x + 4} y={TOP + 13} fontFamily={FONT} fontSize="25" fontWeight="900" fill="#ffffff" textAnchor="middle">{'ABCD'[i]}</text>
                <text x={cx + 6} y={TOP + 40} fontFamily={FONT} fontSize={fit(name, BOX_W - 44, 27, 0.55)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{name}</text>

                {/* what is different, then the way */}
                <rect x={x + 10} y={TOP + BOX_H + 18} width={BOX_W - 20} height="58" rx="29"
                  fill={done ? (ours ? '#efe6f5' : '#fdf1e7') : '#ffffff'}
                  stroke={done ? (ours ? PURPLE : KEY) : now ? KEY : RULE}
                  strokeWidth={now ? 4 : 3} strokeDasharray={done ? undefined : '9 7'} />
                <text x={cx} y={TOP + BOX_H + 57} fontFamily={FONT} fontSize={done ? fit(diff, BOX_W - 44, 28) : 34} fontWeight="900"
                  fill={done ? (ours ? PURPLE : KEY) : now ? KEY : RULE} {...svgText(lang, 'middle')}>
                  {done ? diff : '?'}
                </text>
                {done && m.tool && (
                  <g>
                    <Pic svg={m.tool(x + 64, TOP + BOX_H + 132)} />
                    <text x={x + 122} y={TOP + BOX_H + 142} fontFamily={FONT} fontSize={fit(L(m.way), BOX_W - 132, 28)} fontWeight="800" fill={INK} {...svgText(lang)}>{L(m.way)}</text>
                  </g>
                )}
                {done && !m.tool && (
                  <text x={cx} y={TOP + BOX_H + 152} fontFamily={FONT} fontSize="60" fontWeight="900" fill={PURPLE} textAnchor="middle">?</text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>{say(lang, t(lang, 'Show it', 'Montre', 'הראו'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
