import { useEffect, useId, useRef, useState } from 'react'
import { ChevronRight, Gamepad2, Presentation, Search, Sparkles, X } from 'lucide-react'
import { SubjectTile } from './ui.jsx'
import { ClassroomGameList, ClassroomLessonList } from './ClassroomLessons.jsx'
import { useT } from '../lib/i18n.jsx'
import { unitHref, unitKey } from '../data/units.js'
import { className, splitClass, subjectTone } from '../data/subjects.js'

// What staff open from their home page: the slides, the units and the games, one list at a
// time under three tabs, with a class filter and one search box over all three (Bowen,
// 23 December 2026: the page was 6,700 px long). The tab and the class are remembered on
// this device.
const TAB = 'learn-staff-tab'
const CLASS = 'learn-staff-class'
const read = (k) => { try { return localStorage.getItem(k) || '' } catch { return '' } }
const write = (k, v) => { try { localStorage.setItem(k, v) } catch { /* private mode: not remembered */ } }

/** Lower case, no accents: "toan" finds "Toán". */
const plain = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')

/** One class's units as rows: the label, the title and how much is in it. */
function UnitClassCard({ classKey, units, lang }) {
  const { t } = useT()
  const [subject] = splitClass(classKey)
  const tone = subjectTone(subject)
  return (
    <div className="card relative overflow-hidden">
      <span aria-hidden className="absolute inset-x-0 top-0 h-2" style={{ background: tone }} />
      <div className="flex items-center gap-3 border-b-2 border-pra-line px-4 pb-3.5 pt-5 sm:px-5">
        <SubjectTile subject={subject} tone={tone} size="h-11 w-11" icon="h-6 w-6" />
        <div className="min-w-0">
          <h3 className="break-words text-lg font-extrabold leading-tight text-pra-ink">{className(classKey, lang)}</h3>
          <p className="text-sm font-bold text-pra-ink-soft">{t(units.length === 1 ? 'oneUnit' : 'nUnits', { n: units.length })}</p>
        </div>
      </div>
      <ul className="divide-y-2 divide-pra-line">
        {units.map((u) => (
          <li key={unitKey(u)}>
            <a href={unitHref(u, window.location.search)} className="group flex min-h-[60px] items-center gap-3 px-4 py-2.5 transition-colors hover:bg-pra-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pra-blue sm:gap-4 sm:px-5">
              <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold" style={{ background: `${tone}14`, color: tone }}>{u.label}</span>
              <span className="min-w-0 flex-1">
                <span className="block break-words font-extrabold leading-snug text-pra-ink">{lang === 'vn' ? u.titleVn || u.title : u.title}</span>
                <span className="block text-sm font-semibold text-pra-ink-soft">{t('nTasks', { n: u.tasks.length })}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-pra-blue" strokeWidth={3} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The cards in two columns of about the same height, so a short class leaves no hole beside a long one. */
function Columns({ items, weight, children }) {
  if (items.length < 2) return <div>{items.map(children)}</div>
  const cols = [[], []]
  const tall = [0, 0]
  for (const it of items) {
    const at = tall[1] < tall[0] ? 1 : 0
    cols[at].push(it)
    tall[at] += weight(it) + 2
  }
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      {cols.map((col, i) => <div key={i} className="grid gap-4">{col.map(children)}</div>)}
    </div>
  )
}

export default function StaffLibrary({ decks, units, games, lang }) {
  const { t } = useT()
  const id = useId()
  const [tab, setTabState] = useState(() => read(TAB) || 'slides')
  const [cls, setClsState] = useState(() => read(CLASS))
  const [q, setQ] = useState('')
  const setTab = (v) => { setTabState(v); write(TAB, v) }
  const setCls = (v) => { setClsState(v); write(CLASS, v) }

  const tabs = [
    { id: 'slides', label: t('tabSlides'), Icon: Presentation, n: decks.length, hint: t('classLessonsStaffHint') },
    { id: 'units', label: t('units'), Icon: Sparkles, n: units.length, hint: t('unitsStaffHint') },
    { id: 'games', label: t('tabGames'), Icon: Gamepad2, n: games.length, hint: t('classGamesStaffHint') },
  ].filter((x) => x.n > 0)
  const now = tabs.find((x) => x.id === tab) || tabs[0]

  const words = plain(q).split(/\s+/).filter(Boolean)
  const hits = (x) => {
    const text = plain([x.title, x.titleVn, x.subtitle, x.subtitleVn, x.unit, x.label, x.classKey && className(x.classKey, 'en'), x.classKey && className(x.classKey, 'vn')].join(' '))
    return words.every((w) => text.includes(w))
  }

  const list = now?.id === 'units' ? units : now?.id === 'slides' ? decks : []
  const classes = [...new Set(list.map((x) => x.classKey))].sort((a, b) => className(a, 'en').localeCompare(className(b, 'en'), 'en', { numeric: true }))
  const only = classes.includes(cls) ? cls : ''
  // The chosen class is scrolled into sight on a phone, or the short list would go unexplained.
  const chips = useRef(null)
  useEffect(() => {
    const on = chips.current?.querySelector('[aria-pressed="true"]')
    if (on) chips.current.scrollLeft = on.offsetLeft - 16
  }, [only, now?.id, q])
  if (!now) return null

  const slides = (lessons) => {
    const keys = [...new Set(lessons.map((l) => l.classKey))]
    const of = (k) => lessons.filter((l) => l.classKey === k)
    return <Columns items={keys} weight={(k) => new Set(of(k).map((l) => String(l.unit).split('.')[0])).size + 4}>{(k) => <ClassroomLessonList key={k} lessons={of(k)} lang={lang} showClass staff open={words.length > 0} />}</Columns>
  }
  const unitCards = (some) => {
    const keys = [...new Set(some.map((u) => u.classKey))]
    return <Columns items={keys} weight={(k) => some.filter((u) => u.classKey === k).length}>{(k) => <UnitClassCard key={k} classKey={k} units={some.filter((u) => u.classKey === k)} lang={lang} />}</Columns>
  }

  // The arrow keys move between the tabs, as in any row of tabs; Tab goes on to the search box.
  const onTabKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const to = tabs[(tabs.indexOf(now) + step + tabs.length) % tabs.length]
    setQ('')
    setTab(to.id)
    document.getElementById(`${id}-${to.id}`)?.focus()
  }

  const found = words.length ? { slides: decks.filter(hits), units: units.filter(hits), games: games.filter(hits) } : null
  const none = found && !found.slides.length && !found.units.length && !found.games.length

  return (
    <section id="library" className="mt-10 scroll-mt-24" aria-label={t('library')}>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label={t('library')} onKeyDown={onTabKey} className="grid auto-cols-fr grid-flow-col gap-1 rounded-2xl border-2 border-pra-line bg-white p-1 lg:inline-grid">
          {tabs.map(({ id: key, label, Icon, n }) => {
            const on = !found && key === now.id
            return (
              <button key={key} type="button" role="tab" id={`${id}-${key}`} aria-selected={on} tabIndex={key === now.id ? 0 : -1} aria-controls={`${id}-panel`} onClick={() => { setQ(''); setTab(key) }}
                className={`flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-base font-extrabold transition sm:px-5 ${on ? 'bg-pra-blue text-white' : 'text-pra-ink-soft hover:bg-pra-blue-pale hover:text-pra-blue'}`}>
                <Icon className="hidden h-5 w-5 min-[400px]:block" strokeWidth={2.5} aria-hidden /> {label}
                <span className={`hidden text-sm font-bold tabular-nums sm:inline ${on ? 'text-white' : 'text-slate-500'}`}>{n}</span>
              </button>
            )
          })}
        </div>
        <label className="relative block lg:w-96">
          <span className="sr-only">{t('librarySearch')}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" strokeWidth={2.5} aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('librarySearch')}
            className={`field h-[52px] bg-white py-0 pl-12 text-base [&::-webkit-search-cancel-button]:hidden ${q ? 'pr-12' : 'pr-4'}`} />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label={t('clearSearch')} className="absolute right-1 top-1 inline-flex h-11 w-11 items-center justify-center rounded-xl text-pra-ink-soft hover:bg-pra-paper">
              <X className="h-5 w-5" strokeWidth={3} aria-hidden />
            </button>
          )}
        </label>
      </div>

      {!found && classes.length > 1 && (
        <div ref={chips} className="relative -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {['', ...classes].map((k) => (
            <button key={k || 'all'} type="button" aria-pressed={only === k} onClick={() => setCls(k)}
              className={`min-h-[44px] shrink-0 rounded-full border-2 px-4 text-sm font-extrabold transition ${only === k ? 'border-pra-blue bg-pra-blue-pale text-pra-blue-deep' : 'border-pra-line bg-white text-pra-ink-soft hover:border-pra-blue-tint hover:text-pra-blue'}`}>
              {k ? className(k, lang) : t('everyClass')}
            </button>
          ))}
        </div>
      )}

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={found ? undefined : `${id}-${now.id}`} className="space-y-6">
        {found ? (
          <>
            {none && <p role="status" className="card p-6 text-lg font-semibold text-pra-ink-soft">{t('libraryNone', { q: q.trim() })}</p>}
            {found.slides.length > 0 && <div><h2 className="eyebrow mb-2">{t('tabSlides')}</h2>{slides(found.slides)}</div>}
            {found.units.length > 0 && <div><h2 className="eyebrow mb-2">{t('units')}</h2>{unitCards(found.units)}</div>}
            {found.games.length > 0 && <div><h2 className="eyebrow mb-2">{t('tabGames')}</h2><ClassroomGameList games={found.games} lang={lang} /></div>}
          </>
        ) : (
          <>
            {now.id === 'slides' && slides(only ? decks.filter((l) => l.classKey === only) : decks)}
            {now.id === 'units' && unitCards(only ? units.filter((u) => u.classKey === only) : units)}
            {now.id === 'games' && <ClassroomGameList games={games} lang={lang} />}
            <p className="max-w-3xl text-sm font-semibold text-pra-ink-soft">{now.hint}</p>
          </>
        )}
      </div>
    </section>
  )
}
