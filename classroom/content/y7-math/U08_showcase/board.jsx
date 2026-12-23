// content/y7-math/U08_showcase/board.jsx
// WHO BUILDS WHAT? The pair board, on a full-slide `game`. It does the one
// thing a still slide cannot: it makes pairs from the real class list, deals
// them out to the four topics and remembers the result. (Q1's poster board,
// T03_poster-showcase/widgets.jsx, dealt one name per topic; this one deals
// pairs.)
//
//   · The names are the Pick button's own class list (src/lib/
//     useStudentPicker.js), read from the same localStorage key. Nothing is
//     typed in here; edit the class list in the picker and the board follows.
//   · PICK draws two names with no topic yet and puts the pair on the topic
//     with the fewest pairs (or on the topic that is selected). The first pair
//     on a topic builds model A, the second model B. When one name is left
//     over, Pick adds it to the last pair made: a three.
//   · To choose by hand, tap a topic, then tap names: a name joins the topic's
//     newest pair until it has two, then starts a new pair. A name already on
//     another topic moves; tapping a name already on this topic takes it off.
//     Tap the topic again to finish.
//   · The board is saved on THIS DEVICE, like the class list, under its own
//     key, and kept until Clear (two presses), so Monday's showcase shows the
//     same pairs. Names never leave the browser.
//
// English, French and Hebrew; on a Hebrew slide the board mirrors.
import { useState, useEffect, useRef } from 'react'
import { Shuffle, Trash2, Users } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { loadRoster, ROSTER_EVENT } from '../../../src/lib/useStudentPicker.js'
import { TOPICS } from './topics.js'
import { t, pick3, say } from './words.js'

const KEY = '#c25e12'
const STORE = 'classroom:y7-math:U08_showcase:pairs'
const LETTERS = ['A', 'B']

const emptyBoard = () => Object.fromEntries(TOPICS.map((tp) => [tp.id, []]))
const copy = (board) => Object.fromEntries(TOPICS.map((tp) => [tp.id, (board[tp.id] || []).map((g) => [...g])]))

/** Read the saved board: { topicId: [[name, name], …] }. Never throws. */
function loadBoard() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || '{}')
    const out = emptyBoard()
    for (const tp of TOPICS) {
      const groups = Array.isArray(saved[tp.id]) ? saved[tp.id] : []
      out[tp.id] = groups
        .map((g) => (Array.isArray(g) ? g.filter((n) => typeof n === 'string' && n.trim()) : []))
        .filter((g) => g.length)
    }
    return out
  } catch {
    return emptyBoard()
  }
}

/** Persist the board. Never throws. */
function saveBoard(board) {
  try {
    localStorage.setItem(STORE, JSON.stringify(board))
  } catch {
    /* private window / storage blocked: the board lasts until reload */
  }
}

const randomOf = (list) => list[Math.floor(Math.random() * list.length)]

export function PairBoard({ lang = 'en', isDisplayMode = false }) {
  const [roster, setRoster] = useState(loadRoster)
  const [board, setBoard] = useState(loadBoard)
  const [selected, setSelected] = useState(null)
  const [last, setLast] = useState(null) // { topic, index } of the pair made last
  const [confirmClear, setConfirmClear] = useState(false)
  const clearTimer = useRef(null)
  const big = isDisplayMode

  // Follow an edit to the class list made in the picker (this tab or another).
  useEffect(() => {
    const sync = () => setRoster(loadRoster())
    window.addEventListener(ROSTER_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(ROSTER_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  useEffect(() => () => clearTimeout(clearTimer.current), [])

  const commit = (next) => {
    setBoard(next)
    saveBoard(next)
  }

  const topicOf = (name) => TOPICS.find((tp) => board[tp.id].some((g) => g.includes(name)))
  const free = roster.filter((n) => !topicOf(n))
  const pairs = TOPICS.reduce((s, tp) => s + board[tp.id].length, 0)
  const fewest = TOPICS.reduce((best, tp) => (board[tp.id].length < board[best.id].length ? tp : best), TOPICS[0]).id
  const target = selected || fewest
  const selTopic = TOPICS.find((tp) => tp.id === selected)

  // Two names, one pair, on the selected topic or the one with the fewest pairs.
  // One name left: it joins the pair made last.
  const pick = () => {
    if (!free.length) return
    const next = copy(board)
    if (free.length === 1) {
      const name = free[0]
      const at = last && next[last.topic]?.[last.index]
        ? last
        : next[target].length ? { topic: target, index: next[target].length - 1 } : null
      if (at) next[at.topic][at.index].push(name)
      else {
        next[target].push([name])
        setLast({ topic: target, index: next[target].length - 1 })
      }
    } else {
      const a = randomOf(free)
      const b = randomOf(free.filter((n) => n !== a))
      next[target].push([a, b])
      setLast({ topic: target, index: next[target].length - 1 })
    }
    commit(next)
    setSelected(null)
  }

  // By hand: a name joins the selected topic (or comes off it, if it is there).
  const place = (name) => {
    if (!selected) return
    const next = copy(board)
    const here = next[selected].findIndex((g) => g.includes(name))
    if (here >= 0) {
      next[selected][here] = next[selected][here].filter((n) => n !== name)
      next[selected] = next[selected].filter((g) => g.length)
    } else {
      for (const tp of TOPICS) next[tp.id] = next[tp.id].map((g) => g.filter((n) => n !== name)).filter((g) => g.length)
      const groups = next[selected]
      if (groups.length && groups[groups.length - 1].length < 2) groups[groups.length - 1].push(name)
      else groups.push([name])
      setLast({ topic: selected, index: groups.length - 1 })
    }
    commit(next)
  }

  const clearAll = () => {
    clearTimeout(clearTimer.current)
    if (!confirmClear) {
      setConfirmClear(true)
      clearTimer.current = setTimeout(() => setConfirmClear(false), 3000)
      return
    }
    setConfirmClear(false)
    setSelected(null)
    setLast(null)
    commit(emptyBoard())
  }

  const hint = selTopic
    ? t(lang,
      `Tap names for ${selTopic.name[0]}. Tap the topic again when you finish.`,
      `Touche des noms pour ${selTopic.name[1]}. Touche le thème à nouveau pour finir.`,
      `לחצו על שמות עבור ${selTopic.name[2]}. לסיום לחצו שוב על הנושא.`)
    : t(lang,
      'Pick: two names, one pair. Tap a topic to choose by hand.',
      'Choisir : deux noms, une paire. Touche un thème pour choisir toi-même.',
      'הגרילו: שני שמות, זוג אחד. לחצו על נושא כדי לבחור בעצמכם.')

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden select-none">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-xl text-white bg-[#c25e12] shrink-0">
            <Users className={big ? 'w-7 h-7' : 'w-5 h-5'} strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className={`font-black tracking-tight text-slate-800 dark:text-slate-100 leading-none ${big ? 'text-2xl' : 'text-lg sm:text-xl'}`}>
              {t(lang, 'Who Builds What?', 'Qui fabrique quoi ?', 'מי בונה מה?')}
            </div>
            <div className={`font-bold truncate mt-1 ${big ? 'text-base' : 'text-xs'} ${selTopic ? 'text-[#c25e12]' : 'text-slate-400 dark:text-slate-500'}`}>
              {hint}
            </div>
          </div>
        </div>
        <div className={`font-black text-slate-400 dark:text-slate-500 tabular-nums shrink-0 ${big ? 'text-2xl' : 'text-base'}`}>
          {t(lang, `${pairs} pairs`, `${pairs} paires`, `${pairs} זוגות`)}
        </div>
      </div>

      {/* The four topics */}
      <div className="flex-1 min-h-0 grid grid-cols-4 max-sm:grid-cols-2 max-sm:grid-rows-2 gap-[clamp(0.5rem,1.2vw,1rem)] p-[clamp(0.6rem,1.4vw,1.25rem)]">
        {TOPICS.map((tp) => {
          const isSel = selected === tp.id
          const groups = board[tp.id]
          const rows = groups.length ? groups : [null]
          return (
            <button
              key={tp.id}
              type="button"
              onClick={() => setSelected(isSel ? null : tp.id)}
              className={`relative min-h-0 min-w-0 flex flex-col text-start rounded-2xl bg-white dark:bg-slate-900 overflow-hidden transition-all ${isSel ? 'border-[5px] shadow-[0_0_0_6px_rgba(194,94,18,0.25)]' : 'border-[3px] hover:-translate-y-0.5'}`}
              style={{ borderColor: isSel ? KEY : tp.color }}
            >
              <div className="shrink-0 px-[clamp(0.6rem,1.1vw,1rem)] pt-[clamp(0.5rem,1.2vh,0.9rem)] pb-[clamp(0.4rem,1vh,0.7rem)]" style={{ backgroundColor: `${tp.color}14` }}>
                <span
                  dir="ltr"
                  className="inline-block rounded-full text-white font-black leading-none px-2.5 py-1 text-[clamp(0.7rem,1.6vh,1.1rem)]"
                  style={{ backgroundColor: tp.color }}
                >
                  {tp.unit}
                </span>
                <div className="mt-1 font-black leading-tight text-slate-800 dark:text-slate-100 text-[clamp(1rem,min(3.2vh,1.7vw),2.1rem)]">
                  {pick3(lang, tp.name)}
                </div>
                <div className="font-black leading-tight text-[clamp(0.8rem,min(2.3vh,1.25vw),1.5rem)]" style={{ color: tp.color }}>
                  {pick3(lang, tp.verb)}
                </div>
              </div>
              <div className="flex-1 min-h-0 flex flex-col gap-[clamp(0.4rem,1.2vh,0.9rem)] px-[clamp(0.6rem,1.1vw,1rem)] py-[clamp(0.5rem,1.4vh,1rem)] overflow-hidden">
                {rows.map((g, i) => (
                  <div key={i} className="min-w-0">
                    <div className="flex items-center gap-1.5 font-bold text-slate-500 dark:text-slate-400 text-[clamp(0.75rem,min(2.4vh,1.35vw),1.4rem)] leading-tight">
                      <span className="inline-flex items-center justify-center rounded-md text-white font-black w-[1.5em] h-[1.5em] shrink-0" style={{ backgroundColor: tp.color }}>
                        {LETTERS[i % 2]}
                      </span>
                      <span className="truncate">{pick3(lang, tp.models[i % 2])}</span>
                    </div>
                    {g ? (
                      <div key={g.join('|')} className="mt-0.5 font-black tracking-tight leading-tight break-words text-slate-900 dark:text-white animate-in zoom-in-50 fade-in duration-500 text-[clamp(1rem,min(3.6vh,1.9vw),2.4rem)]">
                        {g.join(' & ')}
                      </div>
                    ) : (
                      <div className="mt-0.5 font-black text-slate-200 dark:text-slate-700 leading-tight text-[clamp(1.4rem,5vh,3.4rem)]">?</div>
                    )}
                  </div>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* Names and controls */}
      <div className="shrink-0 flex items-center gap-4 px-4 sm:px-6 py-3 border-t-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex-1 min-w-0">
          {roster.length === 0 ? (
            <div className={`font-bold text-slate-500 dark:text-slate-400 ${big ? 'text-lg' : 'text-sm'}`}>
              {t(lang,
                'No class list on this computer yet. Add it with the list button beside Pick.',
                'Pas encore de liste de classe sur cet ordinateur. Ajoute-la avec le bouton liste à côté de Choisir.',
                'עדיין אין רשימת כיתה במחשב הזה. הוסיפו אותה בכפתור הרשימה שליד Pick.')}
            </div>
          ) : (
            <>
              <div className={`font-black uppercase tracking-widest mb-1.5 ${big ? 'text-sm' : 'text-[11px]'} ${selTopic ? 'text-[#c25e12]' : 'text-slate-400 dark:text-slate-500'}`}>
                {selTopic
                  ? pick3(lang, selTopic.name)
                  : free.length
                    ? t(lang, 'No pair yet', 'Pas encore de paire', 'עדיין בלי זוג')
                    : t(lang, 'Everyone has a pair', 'Tout le monde a une paire', 'לכולם יש זוג')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(selTopic ? roster : free).map((n) => {
                  const on = topicOf(n)
                  const here = selTopic && on?.id === selTopic.id
                  return selTopic ? (
                    <button
                      key={n}
                      type="button"
                      onClick={() => place(n)}
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 font-black transition-colors active:scale-95 ${big ? 'px-3.5 py-1.5 text-base' : 'px-3 py-1 text-sm'} ${here ? 'bg-[#c25e12] border-[#c25e12] text-white' : on ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-[#c25e12]' : 'bg-white dark:bg-slate-800 border-[#c25e12] text-slate-800 dark:text-slate-100 hover:bg-[#fdf1e3] dark:hover:bg-slate-700'}`}
                    >
                      {n}
                      {on && !here && <span dir="ltr" className="text-[0.7em] font-bold opacity-70">{on.unit}</span>}
                    </button>
                  ) : (
                    <span
                      key={n}
                      className={`inline-block rounded-full border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-black text-slate-700 dark:text-slate-200 ${big ? 'px-3.5 py-1.5 text-base' : 'px-3 py-1 text-sm'}`}
                    >
                      {n}
                    </span>
                  )
                })}
              </div>
            </>
          )}
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <Btn big={big} tone="orange" icon={Shuffle} disabled={!free.length} onClick={pick}>
            {say(lang, t(lang, 'Pick', 'Choisir', 'הגרילו'))}
          </Btn>
          <Btn big={big} tone={confirmClear ? 'purple' : 'slate'} icon={Trash2} disabled={!pairs} onClick={clearAll}>
            {say(lang, confirmClear ? t(lang, 'Sure?', 'Sûr ?', 'בטוח?') : t(lang, 'Clear', 'Effacer', 'נקו'))}
          </Btn>
        </div>
      </div>
    </div>
  )
}
