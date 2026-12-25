import { useState } from 'react'
import { Play } from 'lucide-react'
import { CLASSROOM_LESSONS } from '../data/classroomLessons.js'
import { className, splitClass, subjectTone } from '../data/subjects.js'
import { useT } from '../lib/i18n.jsx'

// The deck this browser last taught from, one press from the slide it was left on. The deck
// player writes the place (classroom/src/lib/deckPlace.js, LAST_KEY): { deck, i, n, title }.
const LAST_KEY = 'classroom:last-deck'

function lastDeck() {
  try {
    const p = JSON.parse(localStorage.getItem(LAST_KEY) || 'null')
    const lesson = p && CLASSROOM_LESSONS.find((l) => `${l.course}/${l.slug}` === p.deck)
    return lesson && Number.isInteger(p.i) && Number.isInteger(p.n) ? { ...p, lesson } : null
  } catch { return null }
}

/** Staff home: "Carry on teaching". Nothing until a deck has been opened on this browser. */
export default function CarryOn({ lang }) {
  const { t } = useT()
  const [last] = useState(lastDeck)
  if (!last) return null
  const { lesson, i, n } = last
  const tone = subjectTone(splitClass(lesson.classKey)[0])
  const title = lang === 'vn' ? lesson.titleVn || lesson.title : lesson.title
  const href = `${import.meta.env.BASE_URL}classroom/${window.location.search}#/lesson/${last.deck}?slide=${i + 1}`
  return (
    <a href={href} className="card card-link group mb-4 flex items-center gap-4 overflow-hidden p-4 pr-5">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white transition group-hover:scale-105" style={{ background: tone }}>
        <Play className="h-7 w-7 fill-current" strokeWidth={2.5} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-extrabold uppercase tracking-[0.14em]" style={{ color: tone }}>{t('carryOn')}</span>
        <span className="block truncate text-xl font-black leading-tight text-pra-ink">{lesson.unit} {title}</span>
        <span className="block text-sm font-bold text-pra-ink-soft">{className(lesson.classKey, lang)} · {t('carryOnSlide', { i: i + 1, n })}</span>
      </span>
      <span aria-hidden className="hidden h-2.5 w-40 shrink-0 overflow-hidden rounded-full bg-pra-line sm:block">
        <span className="block h-full rounded-full" style={{ width: `${((i + 1) / n) * 100}%`, background: tone }} />
      </span>
    </a>
  )
}
