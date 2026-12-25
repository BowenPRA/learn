import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, GraduationCap, KeyRound, Layers, LayoutGrid, Presentation, Users } from 'lucide-react'
import { LoadError, Loading, SubjectTile } from '../components/ui.jsx'
import CarryOn from '../components/CarryOn.jsx'
import { classroomLessonsFor } from '../components/ClassroomLessons.jsx'
import StaffLibrary from '../components/StaffLibrary.jsx'
import { CLASSROOM_GAMES } from '../data/classroomLessons.js'
import { unitsFor } from '../components/UnitCards.jsx'
import { api } from '../lib/api.js'
import { useAuth } from '../lib/auth.jsx'
import { useT } from '../lib/i18n.jsx'
import { className, splitClass, subjectTone } from '../data/subjects.js'

// More classes than this (office and heads see every class) and they keep a heading a year
// group, with a button down to the slides, units and games.
const MANY = 9

/** One class: its name, and what it holds. */
function ClassTile({ c, decks, lang }) {
  const { t } = useT()
  const [s] = splitClass(c.class_key)
  return (
    <Link to={`/t/${encodeURIComponent(c.class_key)}`} className="card card-link group flex items-center gap-4 p-4">
      <SubjectTile subject={s} tone={subjectTone(s)} size="h-12 w-12" icon="h-6 w-6" />
      <span className="min-w-0 flex-1">
        <span className="block break-words text-lg font-extrabold leading-tight text-pra-ink">{className(c.class_key, lang)}</span>
        <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-sm font-bold text-pra-ink-soft">
          <span className="inline-flex items-center gap-1"><Users className="h-4 w-4" aria-hidden /> {t('nStudents', { n: c.students })}</span>
          <span className="inline-flex items-center gap-1"><KeyRound className="h-4 w-4" aria-hidden /> {t('nLogins', { n: c.logins })}</span>
          {c.packs > 0 && <span className="inline-flex items-center gap-1"><Layers className="h-4 w-4" aria-hidden /> {t('nLessons', { n: c.packs })}</span>}
          {decks > 0 && <span className="inline-flex items-center gap-1"><Presentation className="h-4 w-4" aria-hidden /> {t('nFromClass', { n: decks })}</span>}
        </span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-pra-blue" strokeWidth={3} aria-hidden />
    </Link>
  )
}

// A teacher's classes (office and head teachers: every class), then everything they open in
// class: the slides, the units and the games (StaffLibrary).
export default function TeacherHome() {
  const { t, lang } = useT()
  const { me } = useAuth()
  const [classes, setClasses] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { api.classes().then(setClasses).catch((e) => setErr(e.message)) }, [])
  if (err) return <LoadError>{t('failed', { msg: err })}</LoadError>
  if (!classes) return <Loading />

  const decks = classroomLessonsFor(me)
  const units = unitsFor(me)
  const fromClass = (key) => decks.filter((l) => l.classKey === key).length
  const groups = new Map()
  for (const c of classes) {
    const [, yg] = splitClass(c.class_key)
    if (!groups.has(yg)) groups.set(yg, [])
    groups.get(yg).push(c)
  }

  const many = classes.length > MANY
  // Three a row; two when there are four, or when they stand by year group (up to four each).
  const grid = `grid gap-3 sm:grid-cols-2 ${many || classes.length + (me?.tutor ? 1 : 0) === 4 ? '' : 'lg:grid-cols-3'}`
  const tile = (c) => <ClassTile key={c.class_key} c={c} decks={fromClass(c.class_key)} lang={lang} />
  // A tutor's own students (supabase/learn-tutoring.sql): only a tutor sees this card.
  const tutoring = me?.tutor && (
    <Link key="tutoring" to="/tutoring" className="card card-link group flex items-center gap-4 p-4">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pra-violet text-white"><GraduationCap className="h-6 w-6" strokeWidth={2.5} aria-hidden /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-extrabold leading-tight text-pra-ink">{t('tutoringCard')}</span>
        <span className="mt-1 block text-sm font-bold text-pra-ink-soft">{t('tutoringCardHint')}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-pra-blue" strokeWidth={3} aria-hidden />
    </Link>
  )

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6">
      <p className="eyebrow mb-1">{me?.name}</p>
      <h1 className="page-title mb-5">{t('myClassesStaff')}</h1>
      <CarryOn lang={lang} />
      {many ? (
        <>
          <button type="button" onClick={() => document.getElementById('library')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="btn-soft mb-6">
            <LayoutGrid className="h-5 w-5 text-pra-blue" aria-hidden /> {t('library')} <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden />
          </button>
          {tutoring && <div className={`${grid} mb-6`}>{tutoring}</div>}
          {[...groups.entries()].map(([yg, list]) => (
            <section key={yg} className="mb-6">
              <h2 className="eyebrow mb-2">{yg}</h2>
              <div className={grid}>{list.map(tile)}</div>
            </section>
          ))}
        </>
      ) : (
        <div className={grid}>{[...groups.values()].flat().map(tile)}{tutoring}</div>
      )}
      <StaffLibrary decks={decks} units={units} games={CLASSROOM_GAMES} lang={lang} />
    </main>
  )
}
