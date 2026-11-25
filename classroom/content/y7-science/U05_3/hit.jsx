// content/y7-science/U05_3/hit.jsx
// HIT IT! — the model predicted per press (page 163's two pictures, moving).
// Three rows of atoms and a hammer. One change a press, and the class says
// what will happen before each one:
//
//   0  copper: every atom the same size.   What will the layers do?
//   1  hit it: the top two layers slide one atom along. Malleable.
//   2  add tin: two bigger atoms push their neighbours out of line.
//      Will the layers slide now?
//   3  hit it: the top layers move a little and stop. Stuck: bronze is harder.
// The word "disrupt" waits for the next slide; here the big atoms only "get
// in the way".
import { useState } from 'react'
import { ChevronRight, Undo2, RotateCcw, Hammer } from 'lucide-react'
import { tr } from '../../../src/lib/lang.js'
import { Btn } from '../U03_models/ui.jsx'
import { INK, KEY, MUTED, TEAL, RED, FONT, atom, rows, hammer, arrow, CU, SN } from './art.js'

const t = (lang, en, fr) => tr(lang, en, null, fr)
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

const R = 36
const X0 = 760
const Y0 = 240
const D = R * 2 + 2 // one atom along: how far the copper's top layers slide
const COPPER = rows(X0, Y0, 3, 8, R, CU)
const BRONZE = rows(X0, Y0, 3, 8, R, CU, [[2, 3, 50, SN], [1, 5, 50, SN]])
const SLIP_Y = Y0 + D * 0.866 * 1.5 // between the second row and the third
const STUCK = 12 // how far bronze's top layers get before they stop

// [title], then [English lines], [French lines] for each step
const STEPS = [
  { title: ['copper', 'le cuivre'], lines: [['All the atoms are', 'the same size.', 'Hit it. What will', 'the layers do?'], ['Tous les atomes ont', 'la même taille.', 'Frappe. Que vont', 'faire les couches ?']] },
  { title: ['copper', 'le cuivre'], lines: [['The layers slide.', 'The copper changes', 'shape: it is', 'malleable.'], ['Les couches', 'glissent. Le cuivre', 'change de forme :', 'il est malléable.']], ok: true },
  { title: ['bronze', 'le bronze'], lines: [['Copper + tin.', 'Tin atoms are', 'bigger. Will the', 'layers slide now?'], ['Cuivre + étain.', 'Les atomes d’étain', 'sont plus gros.', 'Et maintenant, les', 'couches glissent ?']] },
  { title: ['bronze', 'le bronze'], lines: [['Stuck! The big', 'atoms get in', 'the way. Bronze', 'is harder.'], ['Bloquées ! Les gros', 'atomes gênent.', 'Le bronze est', 'plus dur.']], ok: true },
]
const LAST = STEPS.length - 1

export function HitIt({ lang = 'en', isDisplayMode = false }) {
  const [k, setK] = useState(0)
  const big = isDisplayMode
  const L = (pair) => (lang === 'fr' ? pair[1] : pair[0])
  const bronze = k >= 2
  const hit = k === 1 || k === 3
  const pts = bronze ? BRONZE : COPPER
  const shift = !hit ? 0 : bronze ? STUCK : D
  const step = STEPS[k]
  const tin = BRONZE.find((p) => p.i === 2 && p.fill === SN) // the bottom row's tin atom

  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1500 520" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1500" height="520" rx="16" fill="#ffffff" />

          {/* what the class says, then what happened */}
          <rect x="20" y="20" width="420" height="480" rx="16" fill={step.ok ? '#fdf1e7' : '#e2f2f6'} stroke={step.ok ? KEY : TEAL} strokeWidth="3" />
          <text x="44" y="86" fontFamily={FONT} fontSize="48" fontWeight="900" fill={bronze ? KEY : TEAL}>{L(step.title)}</text>
          {L(step.lines).map((line, i) => (
            <text key={i} x="44" y={160 + i * 48} fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK}>{line}</text>
          ))}
          {bronze && (
            <g>
              <Pic svg={atom(62, 440, 16, CU) + atom(232, 440, 22, SN)} />
              <text x="88" y="450" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED}>{t(lang, 'copper', 'cuivre')}</text>
              <text x="264" y="450" fontFamily={FONT} fontSize="26" fontWeight="800" fill={MUTED}>{t(lang, 'tin', 'étain')}</text>
            </g>
          )}

          {/* the line the layers slide along */}
          <line x1="660" y1={SLIP_Y} x2="1480" y2={SLIP_Y} stroke={MUTED} strokeWidth="3" strokeDasharray="12 9" />

          {/* the bottom layer stays; the top two move when it is hit */}
          <Pic svg={pts.filter((p) => p.i === 2).map((p) => atom(p.x, p.y, p.r, p.fill)).join('')} />
          <g style={{ transform: `translateX(${shift}px)`, transition: 'transform 0.8s cubic-bezier(.3,.9,.4,1)' }}>
            <Pic svg={pts.filter((p) => p.i < 2).map((p) => atom(p.x, p.y, p.r, p.fill)).join('')} />
          </g>
          {/* the big tin atom in the bottom row reaches up across the line: draw it on top */}
          {bronze && <Pic svg={atom(tin.x, tin.y, tin.r, SN)} />}

          {/* the hammer and its push */}
          <g style={{ transform: `translateX(${hit ? 36 : 0}px)`, transition: 'transform 0.25s ease-out' }}>
            <Pic svg={hammer(594, Y0 + 30, 0.9, 90)} />
          </g>
          <Pic svg={arrow(486, 160, 666, 160, '#d83a2e', 7, 24)} />
          <text x="576" y="138" fontFamily={FONT} fontSize="28" fontWeight="900" fill="#d83a2e" textAnchor="middle">{t(lang, 'force', 'force')}</text>

          {/* what the top layers did */}
          {k === 1 && <Pic svg={arrow(900, 160, 1100, 160, TEAL, 7, 24)} />}
          {k === 3 && (
            <g>
              <path d={`M ${tin.x - 22} 132 l 44 44 M ${tin.x + 22} 132 l -44 44`} stroke={RED} strokeWidth="10" strokeLinecap="round" />
              <text x={tin.x + 46} y="170" fontFamily={FONT} fontSize="40" fontWeight="900" fill={RED}>{t(lang, 'stuck!', 'bloquées !')}</text>
            </g>
          )}
        </svg>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => setK((v) => Math.max(0, v - 1))}>{t(lang, 'Back', 'Retour')}</Btn>
        <Btn big={big} tone="orange" icon={k === 1 ? ChevronRight : Hammer} disabled={k === LAST} onClick={() => setK((v) => Math.min(LAST, v + 1))}>
          {k === 1 ? t(lang, 'Add tin atoms', 'Ajoute de l’étain') : k >= 2 ? t(lang, 'Hit the bronze', 'Frappe le bronze') : t(lang, 'Hit the copper', 'Frappe le cuivre')}
        </Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => setK(0)}>{t(lang, 'Start again', 'Recommencer')}</Btn>
      </div>
    </div>
  )
}
