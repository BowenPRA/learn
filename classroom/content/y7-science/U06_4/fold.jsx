// content/y7-science/U06_4/fold.jsx
// PUSH THE CLOTH — the book's Model A (page 221) with rock instead of cloth. Flat layers
// under the sea, a shell in the top one, a plate pushing from each side. A press pushes:
//   0  flat        1  small folds, still under the sea
//   2  the folds rise out of the sea        3  mountains with snow, and the shell on top
// It answers slide 8: how did sea animals get to the top of Everest?
//
// The layers keep their length and their area as they fold (cuts.js), so nothing appears or
// disappears: the rock only has less room.
import { useState } from 'react'
import { INK, FONT, KEY } from '../U06_3/art.js'
import { t, svgText, fit } from './words.js'
import { Stage, Say, Frame, Pill } from './parts.jsx'
import { folds, foldTop } from './cuts.js'
import { useRun, ease } from './run.js'

const STOP = [0, 0.32, 0.66, 1], GO = 4.5, AT = 1.5 / 3.5
/** A sea shell lying on the rock, its hinge down. */
const Shell = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -5 0 Q -30 -8 -27 -26 Q -14 -45 0 -45 Q 14 -45 27 -26 Q 30 -8 5 0 Z" fill="#ffd9c2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M 0 -2 V -42 M -3 -3 L -14 -39 M 3 -3 L 14 -39 M -4 -4 L -23 -30 M 4 -4 L 23 -30" stroke="#c9643a" strokeWidth="3" strokeLinecap="round" />
  </g>
)

export function PushTheCloth({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const go = (n) => { const on = n === k + 1; setK(n); if (on) run(GO); else jump(GO) }
  const p = k === 0 ? 0 : STOP[k - 1] + (STOP[k] - STOP[k - 1]) * ease(s, 0, GO)
  const [x, y] = foldTop(p, AT)
  const line = [
    t(lang, 'Flat rock under the sea. A shell lies on it. We push: what will the rock do?', 'De la roche plate sous la mer, avec un coquillage. On pousse : que fait la roche ?', 'סלע שטוח מתחת לים, ועליו צדף. דוחפים: מה יעשה הסלע?'),
    t(lang, 'The layers bend: they fold. Push more! Where will the shell go?', 'Les couches se plient. Pousse encore ! Où ira le coquillage ?', 'השכבות מתקמטות. דחפו עוד! לאן יגיע הצדף?'),
    t(lang, 'The folds come out of the sea. Push more!', 'Les plis sortent de la mer. Pousse encore !', 'הקמטים יוצאים מהים. דחפו עוד!'),
    t(lang, 'Mountains! And the shell is at the top.', 'Des montagnes ! Et le coquillage est au sommet.', 'הרים! והצדף נמצא בפסגה.'),
  ][k]
  const shell = t(lang, 'shell', 'coquillage', 'צדף')
  const w = Math.max(96, shell.length * 17 + 24)
  return (
    <Stage lang={lang} big={big} k={k} last={3} next={k ? t(lang, 'Push more', 'Pousse encore', 'דחפו עוד') : t(lang, 'Push', 'Pousse', 'דחפו')} go={go}>
      <Frame svg={folds(p)}>
        <Shell x={x} y={y + 3} s={0.92} />
        <path d={`M ${x + 30} ${y - 24} H ${x + 62}`} stroke={KEY} strokeWidth="4" strokeLinecap="round" />
        <rect x={x + 62} y={y - 46} width={w} height="42" rx="12" fill="#ffffff" stroke={KEY} strokeWidth="3" />
        <text x={x + 62 + w / 2} y={y - 15} fontFamily={FONT} fontSize={fit(shell, w - 14, 29)} fontWeight="900" fill={KEY} {...svgText(lang, 'middle')}>{shell}</text>
      </Frame>
      {k > 0 && <Pill lang={lang} text={t(lang, 'millions of years later', 'des millions d’années après', 'אחרי מיליוני שנים')} x={48} y={34} w={430} size={32} />}
      <Say lang={lang} text={line} color={k === 3 ? '#3d731c' : INK} />
    </Stage>
  )
}
