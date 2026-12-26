// SCREEN 6. Two dogs sat on two patterns. Pattern 2 and pattern 4 can be seen; pattern 3 is halfway. The
// student starts from pattern 2 on squared paper and taps the new squares; then goes back to pattern 1
// and takes squares away. When the drawing is right the dog gets up, and the same drawing is under it.
import { useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { BRUNO, LOOKS as DOGS, dog } from '../../../../../../classroom/src/lib/dogs.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { addMark, count, pieces, same, takeMark, worth } from '../../../../utils/patternMarks.js'
import { LOOKS, U } from '../looks.js'
import { Shape } from '../shapes.jsx'
import { ltr, patternName } from '../words.js'

const PAPER = Array.from({ length: 6 }, (_, r) => Array.from({ length: 7 }, (_, c) => ({ x: c - 1, y: -5 + r }))).flat()

function Card({ n, w, h, lang, seat, up, low }) {
  const green = up && (n === 3 || n === 1)
  return (
    <div className="flex shrink-0 flex-col items-center gap-1" style={{ width: w }}>
      <div className={`relative overflow-hidden rounded-xl border-[3px] bg-white ${green ? 'border-[#3d7a1c]' : 'border-slate-300'}`} style={{ width: w, height: h }}>
        <svg viewBox={`-20 ${-4.6 * U} ${6 * U} ${6 * U}`} className="absolute inset-0 h-full w-full" role="img" aria-label={patternName(lang, n)}>
          {(!seat || up) && <Shape list={pieces('crown', n)} look={(p) => (green && n === 3 && p.b === 3 ? 'green' : 'sq')} />}
        </svg>
        {seat && <svg viewBox="-55 -109 110 112" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true"
          style={{ transition: 'transform 1.1s cubic-bezier(.5,0,.8,.6), opacity .5s .7s', transform: up ? 'translateX(130%)' : 'none', opacity: up ? 0 : 1 }} dangerouslySetInnerHTML={{ __html: dog(0, 0, 1, seat, n) }} />}
      </div>
      <span dir={lang === 'he' ? 'rtl' : undefined} className={`flex items-center gap-1 whitespace-nowrap font-black text-slate-600 dark:text-slate-300 ${low ? 'text-xs' : 'text-sm sm:text-lg'}`}>{patternName(lang, n)}</span>
      <span className={`flex items-center justify-center rounded-lg border-[3px] font-black tabular-nums leading-none ${low ? 'h-7 w-10 text-base' : 'h-10 w-14 text-xl sm:h-12 sm:w-16 sm:text-2xl'} ${!seat ? 'border-slate-300 bg-white text-slate-900' : up ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : 'border-dashed border-slate-400'}`}>{!seat || up ? count('crown', n) : ''}</span>
    </div>
  )
}

export function Sat({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0) // 0: draw pattern 3 · 1: draw pattern 1
  const [hit, setHit] = useState(done ? pieces('crown', 2).filter((p) => p.b === 2) : []) // squares put in, or taken away
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const full = hit.length === 3
  const tap = (p) => {
    if (full) return
    if (hit.some((q) => same(p, q))) return
    const how = go ? takeMark(p) : addMark(p)
    if (how !== 'right') { misses.current += 1; setMiss({ how, p, n: misses.current }); return }
    setMiss(null); setHit([...hit, p])
    if (hit.length === 2) { got.current += worth(misses.current); misses.current = 0; if (go) onDone(got.current) }
  }
  const WHY = miss && {
    far: t(lang, 'That is too tall: pattern 4 is that tall. Pattern 3 is halfway.', 'C’est trop haut : c’est la hauteur du motif 4. Le motif 3 est à mi-chemin.', 'זה גבוה מדי: זה הגובה של דגם 4. דגם 3 נמצא באמצע.'),
    off: go ? t(lang, 'There is no square there. Tap a blue square to take it away.', 'Il n’y a pas de carré ici. Touche un carré bleu pour l’enlever.', 'אין שם ריבוע. לחצו על ריבוע כחול כדי להוריד אותו.') : t(lang, 'Look at pattern 4: where are its three towers?', 'Regarde le motif 4 : où sont ses trois tours ?', 'הסתכלו על דגם 4: איפה שלושת המגדלים שלו?'),
    there: t(lang, 'That square is there already. Add a new one.', 'Ce carré est déjà là. Ajoutes-en un nouveau.', 'הריבוע הזה כבר שם. הוסיפו חדש.'),
    keep: t(lang, 'That square stays. Take one off the top of each tower.', 'Ce carré reste. Enlèves-en un en haut de chaque tour.', 'הריבוע הזה נשאר. הורידו אחד מהחלק העליון של כל מגדל.'),
  }[miss.how]
  const end = full && go === 1
  return (
    <Frame lang={lang} done={done || end}
      ask={go ? t(lang, 'A dog is sitting on pattern 1 too. Draw it.', 'Un chien est assis sur le motif 1 aussi. Dessine-le.', 'גם על דגם 1 יושב כלב. ציירו אותו.') : t(lang, 'Bruno is sitting on pattern 3. Draw it.', 'Bruno est assis sur le motif 3. Dessine-le.', 'ברונו יושב על דגם 3. ציירו אותו.')}
      say={full ? { kind: 'good', text: go ? t(lang, '8, 11, 14, 17. Going back, take 3 away.', '8, 11, 14, 17. En arrière, enlève 3.', `${ltr('8, 11, 14, 17')}. כשחוזרים אחורה, מורידים 3.`) : t(lang, '11, 14, 17. The rule is add 3.', '11, 14, 17. La règle : ajoute 3.', `${ltr('11, 14, 17')}. הכלל: הוסיפו 3.`) }
        : miss ? { kind: 'miss', text: WHY }
          : { kind: 'hint', text: go ? t(lang, 'This is pattern 2 again. Go back: tap the squares to take away.', 'Voici encore le motif 2. En arrière : touche les carrés à enlever.', 'זה שוב דגם 2. חוזרים אחורה: לחצו על הריבועים שצריך להוריד.') : t(lang, 'This is pattern 2 on the paper. Tap where the new squares go.', 'Voici le motif 2 sur la feuille. Touche où vont les nouveaux carrés.', 'זה דגם 2 על הנייר. לחצו איפה שהריבועים החדשים צריכים להיות.') }}
      actions={full && !go ? <Go icon={ArrowLeft} onClick={() => { setGo(1); setHit([]); setMiss(null) }}>{t(lang, 'Pattern 1', 'Motif 1', 'דגם 1')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const under = low ? 50 : 92
        const cw = upright ? Math.min(130, (box.w - 36) / 4) : Math.min(172, box.w * 0.135)
        const ch = Math.min(upright ? box.h * 0.2 : box.h - under - 30, cw * 1.12)
        const cell = Math.min(84, upright ? (box.w - 20) / 7 : (box.w * 0.4) / 7, (box.h - (upright ? ch + under + 26 : 24)) / 6)
        const base = pieces('crown', 2)
        const here = (p) => base.find((q) => same(p, q))
        return (
          <div dir="ltr" className={`flex h-full items-center justify-evenly ${upright ? 'flex-col' : ''}`}>
            <div className="flex" style={{ gap: upright ? 7 : 14 }}>
              {[1, 2, 3, 4].map((n) => <Card key={n} n={n} w={cw} h={ch} lang={lang} low={low} seat={n === 3 ? BRUNO : n === 1 ? DOGS.brownPoodle : null} up={n === 3 ? go === 1 || full : n === 1 ? end : false} />)}
            </div>
            <svg width={cell * 7} height={cell * 6} viewBox={`${-U} ${-5 * U} ${7 * U} ${6 * U}`} className="shrink-0 rounded-lg bg-white shadow-md ring-2 ring-slate-300" role="group" aria-label={t(lang, 'Squared paper', 'Papier quadrillé', 'נייר משבצות')}>
              {PAPER.map((p) => {
                const old = here(p)
                const mine = hit.some((q) => same(p, q))
                const wrong = miss && miss.how !== 'keep' && miss.how !== 'there' && same(miss.p, p)
                const look = go ? (old && !mine ? 'sq' : null) : old ? 'sq' : mine ? 'green' : null
                return (
                  <g key={`${p.x},${p.y}`} data-p={`${p.x},${p.y}`} role="button" tabIndex={full ? -1 : 0} aria-label={look ? t(lang, 'a square', 'un carré', 'ריבוע') : t(lang, 'an empty place', 'une place vide', 'מקום ריק')} onClick={() => tap(p)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(p) } }} className="cursor-pointer outline-none">
                    <rect x={p.x * U} y={p.y * U} width={U} height={U} fill="#fff" stroke="#c5d6e4" strokeWidth="1.2" />
                    {look && <Shape list={[p]} look={() => look} />}
                    {go === 1 && mine && <rect x={p.x * U + 4} y={p.y * U + 4} width={U - 8} height={U - 8} rx="4" fill="none" stroke={LOOKS.green[0]} strokeWidth="3" strokeDasharray="6 5" />}
                    {wrong && <g key={miss.n} className="animate-in fade-in duration-200"><rect x={p.x * U + 3} y={p.y * U + 3} width={U - 6} height={U - 6} rx="4" fill="#fdeae5" stroke={LOOKS.red[0]} strokeWidth="3" strokeDasharray="6 4" /></g>}
                  </g>
                )
              })}
            </svg>
          </div>
        )
      }}
    </Frame>
  )
}
