// SCREEN 7. What does only the volcano have? A fold mountain and a volcano, both cut in half, and six
// names. A name lights up on the volcano, and a ring looks for the same thing in the fold mountain.
import { useRef, useState } from 'react'
import { folds, foldTop } from '../../../../../../classroom/content/y7-science/U06_4/cuts.js'
import { layerSpot, topOf, volcano } from '../../../../../../classroom/content/y7-science/U06_4/volc.js'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { t, useScene } from '../../../../components/scenes/kit.js'
import { BOTH, ONLY } from '../../../../utils/changeMarks.js'
import { Tag } from '../../U06_3/earth/bits.jsx'
import { Full } from '../bits.jsx'

const NAMES = { crater: ['crater', 'cratère', 'לוע'], layers: ['layers', 'couches', 'שכבות'], magma: ['magma', 'magma', 'מגמה'], snow: ['snow', 'neige', 'שלג'], vent: ['main vent', 'cheminée principale', 'ארובה ראשית'], rock: ['rock', 'roche', 'סלע'] }
const WHY = { layers: ['Both have layers. In the fold mountain they are bent.', 'Les deux ont des couches. Dans la montagne plissée, elles sont pliées.', 'בשניהם יש שכבות. בהר הקמט הן מקומטות.'], snow: ['Both have snow.', 'Les deux ont de la neige.', 'בשניהם יש שלג.'], rock: ['Both are made of rock.', 'Les deux sont en roche.', 'שניהם עשויים מסלע.'] }
const top = topOf(4), fold = foldTop(1, 1.5 / 3.5)
const ON = { crater: [545, top + 4, 40], magma: [545, 390, 62], vent: [545, 262, 30], layers: [...layerSpot(4, 0.36), 40], snow: [604, top + 22, 34], rock: [760, 306, 40] }
const ALSO = { layers: [fold[0] + 34, 208, 46], snow: [fold[0], fold[1] + 6, 36], rock: [640, 300, 44] }
// the same snow on the volcano as on the mountain, down both sides of the crater
const SNOW = `<path d="M 512 ${top - 9} Q 494 ${top + 14} 470 ${top + 38} L 486 ${top + 34} L 494 ${top + 46} L 508 ${top + 26} L 522 ${top + 32} L 528 ${top + 2} Z M 578 ${top - 9} Q 596 ${top + 14} 620 ${top + 38} L 604 ${top + 34} L 596 ${top + 46} L 582 ${top + 26} L 568 ${top + 32} L 562 ${top + 2} Z" fill="#fff" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>`
const VOLCANO = volcano({ n: 4, level: 0.85, sky: 'none' }) + SNOW
const FOLD = folds(1, { sea: 0, sky: false })
const Ring = ({ at: [x, y, r], c, move }) => <g className={`pointer-events-none ${move ? 'only-look' : 'animate-in zoom-in-50 duration-300'}`} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}><circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth="13" /><circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth="7" /></g>

export function Only({ lang, done, onDone }) {
  const { notes } = useScene()
  const [found, setFound] = useState(done ? ONLY : [])
  const [wrong, setWrong] = useState([])
  const [last, setLast] = useState(null)
  const missed = useRef(0)
  const all = found.length === 3
  const pick = (n) => {
    setLast(n)
    if (BOTH.includes(n)) { missed.current += 1; setWrong((l) => [...l, n]); return }
    const l = [...found, n]
    setFound(l)
    if (l.length === 3) onDone(3 - Math.min(3, missed.current) / 2)
  }
  const end = t(lang, 'Everest has no crater and no magma: it is not a volcano.', 'L’Everest n’a ni cratère ni magma : ce n’est pas un volcan.', 'לאוורסט אין לוע ואין מגמה: הוא לא הר געש.')
  return (
    <Frame lang={lang} done={done || all} ask={t(lang, 'What does only the volcano have? Tap 3 things.', 'Qu’est-ce que seul le volcan a ? Touche 3 choses.', 'מה יש רק להר הגעש? לחצו על 3 דברים.')}
      say={all ? { kind: 'good', text: notes.guess === 'volcano' ? `${end} ${t(lang, 'Your first guess was a volcano.', 'Ta première idée était un volcan.', 'הניחוש הראשון שלכם היה הר געש.')}` : end }
        : last && WHY[last] ? { kind: 'miss', text: t(lang, ...WHY[last]) } : last ? { kind: 'good', text: t(lang, `Only the volcano has it. ${3 - found.length} more.`, `Seul le volcan l’a. Encore ${3 - found.length}.`, `רק להר הגעש יש את זה. עוד ${3 - found.length}.`) }
          : { kind: 'hint', text: t(lang, 'Look at both mountains, then tap a name.', 'Regarde les deux montagnes, puis touche un nom.', 'הסתכלו בשני ההרים, ואז לחצו על שם.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const wide = 400 * Math.max(1.65, upright ? (box.w - 48) / ((box.h - 160) / 2) : (box.w - 68) / 2 / (box.h - (box.h < 330 ? 62 : 96))) // a wide box shows more of the land beside, never less of the top
        const sky = { background: 'linear-gradient(#4b97c6,#d9effa 70%)' }
        const sub = 'pointer-events-none absolute bottom-1.5 left-0 right-0 z-10 text-balance px-3 text-center text-sm font-black leading-tight text-white sm:text-lg short:!text-xs'
        return (
          <div className="absolute inset-0 flex flex-col gap-3 px-3 pb-3 pt-1 sm:px-6 short:!gap-1.5 short:!pb-1.5">
            <style>{'@keyframes ol{0%{transform:translate(-190px,30px)}35%{transform:translate(120px,-10px)}70%{transform:translate(-60px,-40px)}100%{transform:translate(190px,40px);opacity:0}}.only-look{animation:ol 1.9s ease-in-out forwards}'}</style>
            <div dir="ltr" className={`grid min-h-0 flex-1 gap-3 ${upright ? 'grid-rows-2' : 'grid-cols-2 sm:gap-5'}`}>
              <div className="relative overflow-hidden rounded-2xl shadow-lg" style={sky}>
                <p dir={lang === 'he' ? 'rtl' : undefined} className={sub} style={{ textShadow: '0 1px 6px rgba(0,0,0,.75)' }}>{t(lang, 'a fold mountain, like Everest', 'une montagne plissée, comme l’Everest', 'הר קמט, כמו האוורסט')}</p>
                <Full svg={FOLD} view={[726 - wide / 2, 30, wide, 400]} at="xMidYMax" label={t(lang, 'A fold mountain cut in half: bent layers and snow', 'Une montagne plissée coupée en deux : des couches pliées et de la neige', 'הר קמט חתוך לשניים: שכבות מקומטות ושלג')}>
                  {last && ALSO[last] && <Ring at={ALSO[last]} c="#1a8fe0" />}{last && !ALSO[last] && !all && <Ring key={last} at={[726, 230, 40]} c="#1a8fe0" move />}
                </Full>
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-lg" style={sky}>
                <p dir={lang === 'he' ? 'rtl' : undefined} className={sub} style={{ textShadow: '0 1px 6px rgba(0,0,0,.75)' }}>{t(lang, 'a volcano', 'un volcan', 'הר געש')}</p>
                <Full svg={VOLCANO} view={[545 - wide / 2, 60, wide, 400]} at="xMidYMax" label={t(lang, 'A volcano cut in half: crater, main vent, magma, layers and snow', 'Un volcan coupé en deux : cratère, cheminée, magma, couches et neige', 'הר געש חתוך לשניים: לוע, ארובה, מגמה, שכבות ושלג')}>
                  {last && BOTH.includes(last) && <Ring at={ON[last]} c="#1a8fe0" />}
                  {found.map((n) => <g key={n}><Ring at={ON[n]} c="#3d7a1c" /><Tag x={ON[n][0] + (n === 'vent' ? -128 : 122)} y={ON[n][1] - (n === 'crater' ? 26 : 0)} lang={lang} size={25} width={190}>{t(lang, ...NAMES[n])}</Tag></g>)}
                </Full>
              </div>
            </div>
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`grid shrink-0 gap-2 sm:gap-3 ${upright ? 'grid-cols-3' : 'grid-cols-6'}`}>
              {['crater', 'layers', 'magma', 'snow', 'vent', 'rock'].map((n) => <Tile key={n} state={found.includes(n) ? 'right' : wrong.includes(n) ? 'wrong' : all ? 'faded' : 'idle'} onClick={() => pick(n)} className="!px-1.5 !text-[15px] sm:!text-lg short:!text-sm">{t(lang, ...NAMES[n])}</Tile>)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
