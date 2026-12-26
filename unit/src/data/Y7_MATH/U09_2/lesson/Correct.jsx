// SCREEN 9. "Is he correct? Explain your answer": the Workbook's hardest English. Mr Bowen says how many
// petals one of his patterns has; the student finishes the sentence with tiles. Then the flowers
// open: 12 for 60 petals; 8 for 42, and 2 petals fall.
import { useRef, useState } from 'react'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, pick3 } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { PETALS, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { Moves } from '../shapes.jsx'

const YES = ['Yes', 'Oui', 'כן']
const NO = ['No', 'Non', 'לא']
const CLAIMS = [
  {
    says: ['One of my patterns has 60 petals.', 'Un de mes motifs a 60 pétales.', 'באחד הדגמים שלי יש 60 עלי כותרת.'],
    lines: [[{ gap: 'a', wide: 2.4 }, [', because ', ', car ', ', כי '], { gap: 'b', wide: 2 }, [' × 5 = 60.', ' × 5 = 60.', ' \u206660 = 5 ×\u2069.'] /* right to left: the gap comes first */]],
    tiles: [
      { id: 'no', words: NO, why: ['Count in fives: 50, 55, 60. He can have 60.', 'Compte de 5 en 5 : 50, 55, 60. Il peut en avoir 60.', 'ספרו בקפיצות של 5: \u206650, 55, 60\u2069. יכולים להיות 60.'] },
      { id: 'ten', words: ['10', '10', '10'], why: ['10 × 5 is 50. He says 60.', '10 × 5 font 50. Il dit 60.', '\u206610 × 5\u2069 זה 50. הוא אומר 60.'] },
      { id: 'yes', words: YES, gap: 'a' },
      { id: 'twelve', words: ['12', '12', '12'], gap: 'b', why: ['First: yes or no?', 'D’abord : oui ou non ?', 'קודם: כן או לא?'] },
    ],
    flowers: 12, fall: 0,
    good: ['12 flowers have 60 petals. That is pattern 12.', '12 fleurs ont 60 pétales. C’est le motif 12.', 'ב-12 פרחים יש 60 עלי כותרת. זה דגם 12.'],
  },
  {
    says: ['One of my patterns has 42 petals.', 'Un de mes motifs a 42 pétales.', 'באחד הדגמים שלי יש 42 עלי כותרת.'],
    lines: [[{ gap: 'a', wide: 2.4 }, [', because 42 is not in the ', ', car 42 n’est pas dans la table de ', ', כי 42 לא נמצא בלוח הכפל של '], { gap: 'b', wide: 1.6 }, [' times table.', '.', '.']]],
    tiles: [
      { id: 'five', words: ['5', '5', '5'], gap: 'b', why: ['First: yes or no?', 'D’abord : oui ou non ?', 'קודם: כן או לא?'] },
      { id: 'yes', words: YES, why: ['8 flowers have 40 petals, and 9 flowers have 45.', '8 fleurs ont 40 pétales, et 9 fleurs en ont 45.', 'ב-8 פרחים יש 40 עלי כותרת, וב-9 פרחים יש 45.'] },
      { id: 'six', words: ['6', '6', '6'], why: ['42 is in the 6 times table. How many petals has one flower?', '42 est dans la table de 6. Combien de pétales a une fleur ?', '42 נמצא בלוח הכפל של 6. כמה עלי כותרת יש לפרח אחד?'] },
      { id: 'no', words: NO, gap: 'a' },
    ],
    flowers: 8, fall: 2,
    good: ['8 flowers have 40 petals, and 2 petals are left over.', '8 fleurs ont 40 pétales, et il reste 2 pétales.', 'ב-8 פרחים יש 40 עלי כותרת, ונשארו 2.'],
  },
]

const PETAL = 'M0 -3C-13 -10 -12 -27 0 -30C12 -27 13 -10 0 -3Z'
/** A mai flower: five yellow petals. */
const Mai = ({ x, y, s = 1, green, delay }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className={delay != null ? 'animate-in zoom-in-0 duration-300' : ''} style={delay != null ? { transformBox: 'fill-box', transformOrigin: 'center', animationDelay: `${delay}ms`, animationFillMode: 'both' } : undefined}>
    {Array.from({ length: PETALS }, (_, i) => <path key={i} d={PETAL} transform={`rotate(${i * 72})`} fill="#ffd23f" stroke={green ? '#8a6410' : '#a87a10'} strokeWidth="2.2" />)}
    <circle r="5" fill="#e07b1a" stroke="#8a4a0c" strokeWidth="1.6" />
  </g></g>
)
const Branch = ({ x0, x1, y }) => <path d={`M${x0} ${y + 34}Q${(x0 + x1) / 2} ${y + 46} ${x1} ${y + 30}M${x0 + (x1 - x0) * 0.4} ${y + 41}q10 -8 14 -20`} fill="none" stroke="#7a5334" strokeWidth="6" strokeLinecap="round" />

/** Patterns 1, 2 and 3 on their branches; when the sentence is finished, the pattern he spoke of. */
function Flowers({ claim, told, w, h }) {
  if (!told) {
    const at = [[1, 0], [2, 1], [3, 3]]
    return (
      <svg width={w} height={h} viewBox="0 0 560 128" className="shrink-0" aria-hidden="true">
        {at.map(([n, skip], k) => { const x = 40 + skip * 68 + k * 46; return (
          <g key={n}><Branch x0={x - 34} x1={x + (n - 1) * 68 + 34} y={38} />{Array.from({ length: n }, (_, i) => <Mai key={i} x={x + i * 68} y={38} />)}
            <text x={x + (n - 1) * 34} y="121" fontSize="31" fontWeight="900" textAnchor="middle" fontFamily="Segoe UI, sans-serif" className="fill-slate-900 dark:fill-white">{n * PETALS}</text></g>
        ) })}
      </svg>
    )
  }
  const per = w < 480 ? 6 : 12
  const rows = Math.ceil(claim.flowers / per)
  return (
    <svg width={w} height={h} viewBox={`0 0 ${per * 68 + 60} ${rows * 84 + 14}`} className="shrink-0" aria-hidden="true">
      {Array.from({ length: rows }, (_, r) => <Branch key={r} x0={8} x1={Math.min(per, claim.flowers - r * per) * 68 + 14} y={36 + r * 84} />)}
      {Array.from({ length: claim.flowers }, (_, i) => <Mai key={i} x={42 + (i % per) * 68} y={36 + Math.floor(i / per) * 84} delay={i * 90} green />)}
      {Array.from({ length: claim.fall }, (_, i) => <g key={`f${i}`} transform={`translate(${(claim.flowers % per || per) * 68 + 60 + i * 34} ${rows * 84 - 46})`}><path className="u92" style={{ animation: `u92-fall 1.4s ease-in ${900 + i * 250}ms both`, '--dy': '34px', '--dx': `${i * 8}px` }} d={PETAL} fill="#ffd23f" stroke="#c2391b" strokeWidth="2.6" /></g>)}
    </svg>
  )
}

export function Correct({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [told, setTold] = useState(done)
  const [why, setWhy] = useState(null)
  const got = useRef(0)
  const claim = CLAIMS[go]
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <Frame lang={lang} done={done || (told && go === 1)}
      ask={t(lang, 'Is Mr Bowen correct? Finish the sentence.', 'M. Bowen a-t-il raison ? Complète la phrase.', 'האם מר בואן צודק? השלימו את המשפט.')}
      say={told ? { kind: 'good', text: pick3(lang, claim.good) } : why ? { kind: 'miss', text: why }
        : { kind: 'hint', text: go ? t(lang, 'Now he says something else. Tap a word for the orange gap.', 'Il dit autre chose. Touche un mot pour la case orange.', 'עכשיו הוא אומר משהו אחר. לחצו על מילה למשבצת הכתומה.') : t(lang, 'Each flower has 5 petals. Tap a word for the orange gap.', 'Chaque fleur a 5 pétales. Touche un mot pour la case orange.', 'לכל פרח יש 5 עלי כותרת. לחצו על מילה למשבצת הכתומה.') }}
      actions={told && go === 0 ? <Go icon={onward(lang)} onClick={() => { setGo(1); setTold(false); setWhy(null) }}>{t(lang, 'What else?', 'Et ensuite ?', 'מה עוד?')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 280
        const size = low ? 20 : Math.min(38, box.w * (upright ? 0.058 : 0.032))
        const talk = low ? 78 : Math.min(200, box.h * (upright ? 0.21 : 0.34))
        const fw = upright ? box.w - 16 : Math.min(box.w * 0.52, 620)
        const picture = <Flowers key={`${go}${told}`} claim={claim} told={told} w={fw} h={upright ? Math.min(150, box.h * 0.2) : talk} />
        return (
          <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-evenly px-3">
            <Moves />
            <div dir="ltr" className="flex w-full items-center justify-center gap-4 sm:gap-7">
              <div className="flex min-w-0 items-center gap-5">
                <svg viewBox="-70 -40 140 190" style={{ height: talk }} className="shrink-0 rounded-2xl dark:bg-white" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: 0, y: 0, scale: 1 }) }} />
                <div dir={rtl} className="relative max-w-[21rem] rounded-2xl border-[3px] border-slate-800 bg-white px-4 py-3 text-center font-black leading-tight text-slate-900 sm:px-5 short:!py-1.5" style={{ fontSize: low ? 16 : Math.min(27, size * 0.92) }}>
                  <span aria-hidden="true" className="absolute left-[-0.5em] top-1/2 h-[0.8em] w-[0.8em] -translate-y-1/2 -rotate-45 border-l-[3px] border-t-[3px] border-slate-800 bg-white" />{pick3(lang, claim.says)}
                </div>
              </div>
              {!upright && picture}
            </div>
            {upright && picture}
            <Sentences key={go} lang={lang} lines={claim.lines} tiles={claim.tiles} strict full={told} size={size} columns="grid-cols-4 !max-w-2xl"
              onMiss={(s) => setWhy(s)} onFill={() => setWhy(null)} onAll={(misses) => { got.current += worth(misses); setTold(true); setWhy(null); if (go) onDone(got.current) }} />
          </div>
        )
      }}
    </Frame>
  )
}
