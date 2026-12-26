// content/y7-math/U09_2/game.jsx
// REAL OR FAKE? — the whole class standing. Patterns 1, 2 and 3 are right. Is the next card
// really pattern 4? Real: arms up in a circle. Fake: arms crossed. All at once; wrong, sit down.
// The traps: four squares, but not in a row, so 12 pens (2); one leg too long (4); a dot missing
// (6); a good picture, but of pattern 5 (7). A pattern can get smaller (5). After the answer,
// what is wrong turns orange.
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Again } from '../../y7-science/U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { KINDS } from './patterns.js'
import { Pieces, Frame } from './pattern.jsx'
import { t, say, pick3 } from './words.js'

const plain = (list) => list.map((p) => ({ ...p, b: 0 }))
const st = (x1, y1, x2, y2) => ({ k: 'stick', x1, y1, x2, y2, b: 0 })
const BLOCK = [0, 1, 2].flatMap((y) => [st(1, y, 2, y), st(2, y, 3, y)]).concat([1, 2, 3].flatMap((x) => [st(x, 0, x, 1), st(x, 1, x, 2)])) // two rows of two
  .map((p) => (p.y2 > 1 ? { ...p, b: 4 } : p)) // the second row is what is wrong
const FIVE = KINDS.houses.make(5).map((p) => ({ ...p, b: p.b === 5 ? 4 : 0 }))
const ARCH = [...plain(KINDS.arch.make(4)), { k: 'sq', x: 3, y: 5, b: 4 }]
const FLOWERS = (() => { const l = plain(KINDS.flowers.make(4)); const lost = l[7 * 2 + 2]; return l.filter((p) => p !== lost).concat({ k: 'lost', x: lost.x, y: lost.y, b: 4 }) })()

const ROUNDS = [
  { kind: 'plus', box: [7, 7], real: true, why: ['One more dot on each arm.', 'Un point de plus sur chaque bras.', 'עוד נקודה אחת בכל זרוע.'] },
  { kind: 'pens', box: [4, 2], fake: BLOCK, real: false, why: ['Not in a row: 12 pens, not 13.', 'Pas en rang : 12 stylos, pas 13.', 'לא בשורה: 12 עטים, לא 13.'] },
  { kind: 'tee', box: [3, 5], real: true, why: ['The leg gets 1 longer.', 'La jambe a 1 carré de plus.', 'הרגל ארוכה יותר בריבוע אחד.'] },
  { kind: 'arch', box: [4, 6], fake: ARCH, real: false, align: 'top', why: ['One leg is too long.', 'Une jambe est trop longue.', 'רגל אחת ארוכה מדי.'] },
  { kind: 'choc', box: [6, 6], real: true, why: ['It gets smaller: subtract 4.', 'Il devient plus petit : soustrais 4.', 'הוא קטן: החסירו 4.'] },
  { kind: 'flowers', box: [12.9, 2.74], fake: FLOWERS, real: false, wide: true, why: ['One dot is missing: 27, not 28.', 'Il manque un point : 27, pas 28.', 'חסרה נקודה אחת: 27, לא 28.'] },
  { kind: 'houses', box: [5, 1.62], fake: FIVE, real: false, why: ['5 houses: this is pattern 5.', '5 maisons : c’est le motif 5.', '5 בתים: זה דגם 5.'] },
  { kind: 'pond', box: [6, 6], real: true, why: ['One more tile on each side: 20.', 'Un carreau de plus de chaque côté : 20.', 'עוד אריח אחד בכל צד: 20.'] },
]
const NAME = '!text-[clamp(0.85rem,min(1.85vw,3.3vh),2.3rem)] short:!text-xs' // one size for all four, so the cards stay in line
// drawn on 120 × 110, as in the game of 9.1
const POSES = [
  { real: true, c: '#1a5fa8', name: ['Real', 'Vrai', 'אמיתי'], how: ['arms in a circle', 'bras en cercle', 'ידיים במעגל'], en: 'real', arms: ['M44 44C16 30 22 4 57 3', 'M76 44C104 30 98 4 63 3'] },
  { real: false, c: '#c25e12', name: ['Fake', 'Faux', 'מזויף'], how: ['arms crossed', 'bras croisés', 'ידיים מוצלבות'], en: 'fake', cross: ['M80 47L94 66L40 62', 'M40 47L26 66L80 62'] },
]
const Pose = ({ p, back }) => (
  <svg viewBox="0 -6 120 116" className="h-[92%] w-auto max-sm:h-auto max-sm:min-h-0 max-sm:w-[60%] max-sm:flex-1" aria-hidden="true">
    <circle cx="60" cy="23" r="12.5" fill="currentColor" />
    <rect x="38" y="39" width="44" height="39" rx="11" fill="currentColor" />
    <g fill="none" stroke="currentColor" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 74L47 104M70 74L73 104" />
      {p.arms?.map((d) => <path key={d} d={d} />)}
      {p.cross?.map((d) => <g key={d}><path d={d} stroke={back} strokeWidth="17" strokeLinecap="butt" /><path d={d} /></g>)}
    </g>
  </svg>
)

export function RealOrFake({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const r = ROUNDS[n]
  const last = n === ROUNDS.length - 1
  const right = POSES.find((p) => p.real === r.real)
  const cols = r.wide ? [3, 6.3, 9.6, 12.9].map((w) => `minmax(0, ${w + 0.9}fr)`).join(' ') : 'repeat(4, minmax(0, 1fr))'
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <div key={n} className="grid min-h-0 flex-[1.7] gap-[1.4%] animate-in fade-in duration-300 max-sm:grid-rows-2 max-sm:![grid-template-columns:repeat(2,minmax(0,1fr))]" style={{ gridTemplateColumns: cols }}>
        {[1, 2, 3].map((k) => <Frame key={k} n={k} lang={lang} kind={r.kind} box={r.wide ? [KINDS[r.kind].size(k)[0], r.box[1]] : r.box} align={r.align} pen={r.kind === 'pens'} nameLook={NAME} />)}
        <Frame n={4} lang={lang} name={t(lang, 'Is this pattern 4?', 'Est-ce le motif 4 ?', 'האם זה דגם 4?')} nameLook={`${NAME} whitespace-nowrap !text-slate-900 dark:!text-white`} edge={told && r.real ? 'border-[#3d7a1c] bg-[#f3faee]' : told ? 'border-[#c25e12] bg-[#fdf1e6]' : 'border-slate-700 bg-white'}>
          <Pieces kind={r.kind} n={4} box={r.box} parts={r.fake} align={r.fake && r.kind === 'pens' ? 'left' : r.align} pen={r.kind === 'pens'} tone={told ? (r.real ? 'answer' : 'new') : 'plain'} />
        </Frame>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2.4%]">
        {POSES.map((p) => {
          const yes = told && p === right, no = told && p !== right
          return (
            <div key={p.en} data-card className={`flex min-h-0 items-center justify-center gap-[6%] rounded-2xl border-[5px] bg-white transition-all duration-300 max-sm:flex-col max-sm:gap-1 max-sm:py-2 ${yes ? 'scale-[1.03] border-[#3d7a1c] !bg-[#eaf5e1] shadow-xl' : 'border-slate-300'} ${no ? 'opacity-25' : ''}`} style={{ color: yes ? '#2c5a13' : p.c }}>
              <Pose p={p} back={yes ? '#eaf5e1' : '#ffffff'} />
              <div dir={rtl} className="text-start font-black leading-[1.08] max-sm:text-center">
                <div className={`${big ? 'text-[clamp(1.5rem,min(3.4vw,6vh),4.4rem)]' : 'text-[clamp(1.3rem,2.8vw,2.4rem)]'} short:!text-xl`}>{pick3(lang, p.name)}</div>
                <div className={`font-bold ${big ? 'text-[clamp(1rem,min(1.8vw,3.2vh),2.3rem)]' : 'text-[clamp(0.9rem,1.5vw,1.3rem)]'} short:!text-sm`}>{pick3(lang, p.how)}{lang === 'en' ? '' : ` · ${p.en}`}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto_auto] items-stretch gap-3 max-sm:grid-cols-[minmax(0,1fr)_auto] [&>button]:max-sm:col-span-2">
        <Answer open={told} onToggle={() => setTold((v) => !v)} lang={lang} big={big} small why={pick3(lang, r.why)}>{pick3(lang, right.name)}</Answer>
        <div className="flex items-center"><Btn big={big} tone="orange" icon={ChevronRight} disabled={!told || last} onClick={() => { setN(n + 1); setTold(false) }}>{say(lang, t(lang, `Round ${Math.min(n + 2, ROUNDS.length)} of ${ROUNDS.length}`, `Manche ${Math.min(n + 2, ROUNDS.length)} sur ${ROUNDS.length}`, `סיבוב ${Math.min(n + 2, ROUNDS.length)} מתוך ${ROUNDS.length}`))}</Btn></div>
        <div className="flex items-center"><Again lang={lang} onClick={() => { setN(0); setTold(false) }} disabled={n === 0 && !told} /></div>
      </div>
    </div>
  )
}
