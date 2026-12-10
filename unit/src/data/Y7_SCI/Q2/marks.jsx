// Your Marks — the answers walk-through's first slide: the student's own mark on each of
// the paper's 18 questions, from the review they handed in (the unit's saved records,
// unitRecords.js), so they know which slides to spend longest on. Green full marks, amber
// some, red none. Before the review is handed in (or outside a unit) it says so.
import { useUnitRecords } from '../../../../app/unitRecords.js'
import { lastOf } from '../../../utils/quizSave.js'
import { assessment } from './assessment.js'
import { t } from './words.js'

const QS = assessment.questions
const IDS = QS.map((q) => q.id)
// The paper's questions: its parts added up under the question's number (2 (a) and 2 (b) → 2).
const PAPER = []
for (const q of QS) {
  const n = parseInt(q.label, 10)
  let row = PAPER.find((p) => p.n === n)
  if (!row) PAPER.push((row = { n, ids: [], of: 0 }))
  row.ids.push(q.id)
  row.of += q.marks || 1
}
const OF = PAPER.reduce((s, p) => s + p.of, 0)

const tone = (got, of) => (got >= of ? 'bg-[#e3f1d9] border-[#3e8a1e] text-[#2f6a16]'
  : got > 0 ? 'bg-[#fdf1e3] border-[#c25e12] text-[#a04a0e]' : 'bg-[#fbe4e1] border-[#c0392b] text-[#a3281c]')

export function YourMarks({ lang = 'en' }) {
  const records = useUnitRecords()
  const last = lastOf(records?.review?.saved, IDS)
  const marks = last?.marks || null
  const rtl = lang === 'he'

  if (!marks) {
    return (
      <div dir={rtl ? 'rtl' : undefined} className="w-full h-full flex items-center justify-center p-6 text-center text-lg font-bold text-slate-500 dark:text-slate-300">
        {t(lang, 'Your marks show here once you hand in the review.', 'Tes points s’affichent ici quand tu as rendu la révision.', 'הנקודות שלכם יופיעו כאן אחרי שתגישו את החזרה.')}
      </div>
    )
  }
  const got = (p) => p.ids.reduce((s, id) => s + (Number(marks[id]) || 0), 0)
  const total = last.score?.got ?? PAPER.reduce((s, p) => s + got(p), 0)

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-2 sm:p-4 select-none">
      <p dir={rtl ? 'rtl' : undefined} className="text-center font-black text-slate-700 dark:text-slate-100 text-lg sm:text-2xl">
        {t(lang, 'Your review', 'Ta révision', 'החזרה שלכם')}: <span className="tabular-nums text-[#c25e12] dark:text-[#f0a35e]" dir="ltr">{total} / {OF}</span>
      </p>
      <ol className="grid w-full max-w-3xl grid-cols-6 gap-1.5 sm:gap-2.5">
        {PAPER.map((p) => {
          const g = got(p)
          return (
            <li key={p.n} className={`flex flex-col items-center rounded-xl border-2 border-b-4 py-1.5 sm:py-2 ${tone(g, p.of)}`}>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider opacity-80" dir={rtl ? 'rtl' : undefined}>{t(lang, `Q${p.n}`, `Q${p.n}`, `ש׳ ${p.n}`)}</span>
              <span className="text-base sm:text-xl font-black tabular-nums" dir="ltr">{g}/{p.of}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
