// SCREEN 2. One square of 4 pens. How many new pens does one more square need, then two more? The student
// takes a handful and sees what it builds: one too many rolls off the pen that two squares share.
import { useRef, useState } from 'react'
import { KINDS } from '../../../../../../classroom/content/y7-math/U09_2/patterns.js'
import { Piece } from '../../../../../../classroom/content/y7-math/U09_2/pattern.jsx'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { PENS, penNeed, pensFor, worth } from '../../../../utils/patternMarks.js'
import { LOOKS, U } from '../looks.js'
import { Moves } from '../shapes.jsx'
import { ltr, patternName } from '../words.js'

export function Pens({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 2 : 0) // 2: both are right
  const [tried, setTried] = useState(null) // a wrong handful
  const misses = useRef(0)
  const got = useRef(0)
  const end = go === 2
  const g = PENS[Math.min(go, 1)]
  const squares = end ? 4 : g.from
  const take = (k) => {
    const need = penNeed(g)
    if (k !== need) { misses.current += 1; setTried({ k, n: misses.current }); return }
    got.current += worth(misses.current); misses.current = 0; setTried(null); setGo(go + 1)
    if (go === 1) onDone(got.current)
  }
  const over = tried ? tried.k - penNeed(g) : 0
  const say = tried ? { kind: 'miss', text: over < 0 ? t(lang, 'One side is still open.', 'Un côté est encore ouvert.', 'צד אחד עדיין פתוח.')
    : over === 1 ? t(lang, 'One pen is left over. There is a pen in the middle already.', 'Il reste un stylo. Il y a déjà un stylo au milieu.', 'נשאר עט אחד. כבר יש עט באמצע.')
      : t(lang, 'Two pens are left over. Two squares share a pen.', 'Il reste deux stylos. Deux carrés partagent un stylo.', 'נשארו שני עטים. לשני ריבועים יש עט משותף.') }
    : end ? { kind: 'good', text: t(lang, '4, 7, 10, 13 is a sequence. The term-to-term rule is add 3.', '4, 7, 10, 13 est une suite. La règle terme à terme : ajoute 3.', `${ltr('4, 7, 10, 13')} היא סדרה. הכלל מאיבר לאיבר: הוסיפו 3.`) }
      : go === 1 ? { kind: 'good', text: t(lang, '3 new pens. The purple pen is in two squares.', '3 nouveaux stylos. Le stylo violet est dans deux carrés.', '3 עטים חדשים. העט הסגול נמצא בשני ריבועים.') }
        : { kind: 'hint', text: t(lang, 'Tap 2, 3 or 4 pens.', 'Touche 2, 3 ou 4 stylos.', 'לחצו על 2, 3 או 4 עטים.') }
  return (
    <Frame lang={lang} done={done || end} say={say}
      ask={end ? t(lang, 'Your squares make a sequence of patterns.', 'Tes carrés font une suite de motifs.', 'הריבועים שלכם יוצרים סדרה של דגמים.')
        : go ? t(lang, 'Now make 2 more squares. How many new pens?', 'Fais encore 2 carrés. Combien de nouveaux stylos ?', 'עכשיו עוד 2 ריבועים. כמה עטים חדשים?')
          : t(lang, 'Make one more square. How many new pens do you need?', 'Fais un carré de plus. Combien de nouveaux stylos te faut-il ?', 'עשו עוד ריבוע אחד. כמה עטים חדשים צריך?')}>
      {(box) => {
        const low = box.h < 280
        const tray = low ? 62 : 104
        const row = low ? 0 : Math.min(150, box.h * 0.28)
        const room = box.h - tray - row - (low ? 18 : 52)
        const s = Math.min((box.w - 28) / 4.35, room / 1.72, 172) // one square, in pixels
        const list = KINDS.pens.make(tried ? g.to : squares)
        const miss = over < 0
        return (
          <div className="flex h-full flex-col items-center justify-evenly">
            <Moves />
            <svg width={s * 4.3} height={s * 1.72} viewBox="-6 -8 172 68.8" className="shrink-0 overflow-visible" role="img" aria-label={t(lang, 'Squares in a row, made with pens', 'Des carrés en rang, faits avec des stylos', 'ריבועים בשורה, עשויים מעטים')}>
              {list.map((p, i) => {
                const fresh = p.b > (tried ? g.from : go === 0 ? 1 : go === 1 ? 1 : 2)
                const shared = !tried && go > 0 && p.x1 === p.x2 && p.x1 > 0 && p.x1 < squares && p.x1 >= (end ? 2 : 1)
                if (miss && i === list.length - 1) return <path key={i} d={`M${p.x1 * U - 4} ${p.y1 * U}H${p.x2 * U + 4}`} stroke="#d9482b" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
                return <g key={`${i}${p.b > g.from ? `n${tried?.n ?? 'r'}` : ''}`} className={fresh ? 'u92' : ''} style={fresh ? { animation: `u92-in .45s ease-out ${(i % 6) * 70}ms both` } : undefined}><Piece p={p} pen c={LOOKS[shared ? 'purple' : fresh && !tried ? 'green' : 'pen']} /></g>
              })}
              {over > 0 && Array.from({ length: over }, (_, i) => (
                <g key={`x${tried.n}${i}`} className="u92" style={{ animation: `u92-roll 1.3s ease-in ${450 + i * 200}ms both`, '--dx': `${i * 20 + 4}px`, '--dy': '35px' }}><Piece p={{ k: 'stick', x1: g.from + i, y1: 0, x2: g.from + i, y2: 1 }} pen c={LOOKS.red} /></g>
              ))}
            </svg>
            {row > 0 && <NumberRow lang={lang} width={Math.min(box.w - 24, 760)} most={row / 1.95} gap={0.5}
              items={[1, 2, 3, 4].map((n) => ({ v: pensFor(n), label: patternName(lang, n), state: n === 1 ? 'given' : n <= squares ? 'right' : 'wait' }))}
              arrows={end ? [0, 1, 2].map(() => ({ text: '+\u00a03', state: 'right' })) : undefined} />}
            <div dir="ltr" className="grid w-full max-w-3xl grid-cols-3 gap-2.5 px-3 sm:gap-4">
              {(end ? [] : g.trays).map((k) => {
                const off = tried?.k === k
                return (
                  <button key={k} type="button" data-pens={k} onClick={() => take(k)} aria-label={t(lang, `${k} pens`, `${k} stylos`, `${k} עטים`)}
                    className={`flex flex-col items-center justify-center rounded-2xl border-[3px] border-b-[6px] bg-white font-black text-slate-900 transition-all active:translate-y-[2px] ${off ? 'border-slate-200 opacity-50' : 'border-slate-300 hover:border-[#1cb0f6] hover:bg-[#f2fbff]'}`} style={{ height: tray }}>
                    <svg viewBox={`-4 0 ${k * 9 + 8} 42`} style={{ height: tray * (low ? 0.5 : 0.56) }} aria-hidden="true">{Array.from({ length: k }, (_, i) => <Piece key={i} p={{ k: 'stick', x1: (i * 9 + 4.5) / U, y1: 1, x2: (i * 9 + 4.5) / U, y2: 0.04 }} pen c={LOOKS.pen} />)}</svg>
                    <span dir={lang === 'he' ? 'rtl' : undefined} className={low ? 'text-sm' : 'text-lg sm:text-xl'}>{t(lang, `${k} pens`, `${k} stylos`, `${k} עטים`)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
