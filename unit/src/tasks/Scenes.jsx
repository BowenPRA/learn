// A LESSON OF SCENES (Science 6.1, 25 December 2026; Mr Bowen: "my previous units were too
// repetitive and monotonous … more engaging and less busy work"). A lesson is a short list of
// full-window screens, each its own component, and no two in a row work the same way. The student
// answers on the picture; a screen's marks come from the first try (half after a mistake).
//
// The unit's `scenes`: { title: [en, fr, he], list: [{ id, C, of, name: [en, fr, he] }], End }.
// A scene gets { scene, lang, done, data, onDone(got, data) }: `of` 0 is a screen with nothing marked.
// It draws itself with <Frame> (components/scenes/kit.jsx), which holds Back and Continue.
//
// Saved after every screen: { v, at, got: { [id]: marks }, data: { [id]: … }, notes, finished }.
// At the end the student sees what was not right first time and can put it right for full marks.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, Wrench } from 'lucide-react'
import TopBar from '../components/TopBar'
import useLang from '../hooks/useLang'
import Pip from '../../../src/components/Pip.jsx'
import { Go } from '../components/scenes/kit.jsx'
import { SceneNav, pick3, t } from '../components/scenes/kit.js'
import { restoreScenes, scenePart, scenesLeft } from '../utils/scenesSave.js'
import { stopAll } from '../utils/soundDesk.js'

export default function Scenes({ pool, savedData, onProgress, onQuit, langs }) {
  const { list } = pool
  const { lang, toggleLang } = useLang({ langs })
  const [save, setSave] = useState(() => restoreScenes(savedData, list))
  const [at, setAt] = useState(save.finished ? list.length : save.at)
  const [fixing, setFixing] = useState(null) // { ids, k }: only the screens to put right
  const [turn, setTurn] = useState(0) // a new number opens a screen afresh
  const latest = useRef(save)
  const rtl = lang === 'he'

  const write = useCallback((next) => {
    latest.current = next
    setSave(next)
    onProgress?.(scenePart(next, list) * 100, next)
  }, [list, onProgress])

  const go = useCallback((n) => {
    stopAll()
    setTurn((k) => k + 1)
    setAt(n)
    const s = latest.current
    if (n >= list.length) { if (!s.finished) write({ ...s, at: list.length, finished: true }) } else if (!s.finished && n > s.at) write({ ...s, at: n })
  }, [list, write])

  const atEnd = at >= list.length
  const scene = atEnd ? null : list[at]
  const again = !!fixing // a screen opened to be put right starts fresh
  const [redone, setRedone] = useState(false)
  const done = scene ? (again ? redone : save.got[scene.id] != null) : false

  const onDone = useCallback((got, data) => {
    const s = latest.current
    const had = s.got[scene.id]
    // A mistake put right counts in full; a mark never goes down.
    const now = again ? (got > 0 ? scene.of : had ?? 0) : Math.max(had ?? 0, got)
    setRedone(true)
    write({ ...s, got: { ...s.got, [scene.id]: now }, data: { ...s.data, [scene.id]: data ?? s.data[scene.id] ?? null } })
  }, [scene, again, write])

  const next = useCallback(() => {
    if (!fixing) { go(at + 1); return }
    setRedone(false)
    const k = fixing.k + 1
    if (k >= fixing.ids.length) { setFixing(null); go(list.length) } else { setFixing({ ...fixing, k }); go(list.findIndex((s) => s.id === fixing.ids[k])) }
  }, [fixing, at, go, list])

  const nav = useMemo(() => ({
    back: fixing || at === 0 ? null : () => go(at - 1),
    next, last: at === list.length - 1 && !fixing, notes: save.notes,
    keep: (k, v) => write({ ...latest.current, notes: { ...latest.current.notes, [k]: v } }),
  }), [next, go, at, list, fixing, save.notes, write])

  // Right arrow or Enter goes on, once the screen is done and no box is being typed in.
  useEffect(() => {
    const key = (e) => {
      if (e.repeat || e.defaultPrevented || !done || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return
      if (e.key === 'PageDown') { e.preventDefault(); next() }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [done, next])

  const startFix = (ids) => { setRedone(false); setFixing({ ids, k: 0 }); go(list.findIndex((s) => s.id === ids[0])) }
  const quit = () => { stopAll(); onQuit?.() }
  const C = scene?.C
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f4f9fd] font-sans supports-[height:100dvh]:h-[100dvh] dark:bg-slate-950">
      <TopBar onQuit={quit} modeTitle={pick3(lang, pool.title)} lang={lang} onLangToggle={toggleLang}
        current={fixing ? fixing.k + 1 : Math.min(at + 1, list.length)} total={fixing ? fixing.ids.length : list.length}
        progress={fixing ? (fixing.k / fixing.ids.length) * 100 : (at / list.length) * 100} />
      <main lang={rtl ? 'he' : undefined} className="relative min-h-0 flex-1">
        <SceneNav.Provider value={nav}>
          {scene
            ? <C key={`${scene.id}:${turn}`} scene={scene} lang={lang} done={done} data={again ? null : save.data[scene.id] ?? null} onDone={onDone} />
            : <End pool={pool} save={save} lang={lang} onFix={startFix} onOpen={(n) => go(n)} onQuit={quit} />}
        </SceneNav.Provider>
      </main>
    </div>
  )
}

/** The last screen: what the lesson found out, and what to put right. */
function End({ pool, save, lang, onFix, onOpen, onQuit }) {
  const { list } = pool
  const left = scenesLeft(save, list)
  const all = Math.round(scenePart(save, list) * 100)
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir={rtl} className="absolute inset-0 overflow-y-auto bg-[#f4f9fd] px-4 py-6 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-center gap-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <Pip mood="happy" wave size={104} className="shrink-0" />
          <div className="min-w-0">
            <h1 className="text-balance text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">{pick3(lang, pool.found)}</h1>
            <p className="mt-2 text-lg font-bold text-slate-600 dark:text-slate-300">
              {left.length
                ? t(lang, `${all}% right. Put ${left.length === 1 ? 'one screen' : `${left.length} screens`} right for full marks.`, `${all} % de bonnes réponses. Corrige ${left.length === 1 ? 'un écran' : `${left.length} écrans`} pour avoir tous les points.`, `${all}% נכון. תקנו ${left.length === 1 ? 'מסך אחד' : `${left.length} מסכים`} כדי לקבל את כל הנקודות.`)
                : t(lang, 'Everything right.', 'Tout est juste.', 'הכול נכון.')}
            </p>
          </div>
        </div>
        <ol className="grid gap-2 sm:grid-cols-2">
          {list.map((s, i) => {
            const miss = left.includes(s.id)
            return (
              <li key={s.id}>
                <button type="button" onClick={() => (miss ? onFix([s.id]) : onOpen(i))}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 bg-white px-3 py-2.5 text-start font-black text-slate-800 transition-colors hover:border-[#1cb0f6] dark:bg-slate-900 dark:text-slate-100 ${miss ? 'border-amber-400' : 'border-slate-200 dark:border-slate-800'}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${miss ? 'bg-amber-400 text-amber-950' : 'bg-[#3d7a1c] text-white'}`}>{miss ? <Wrench className="h-5 w-5" strokeWidth={3} /> : <Check className="h-5 w-5" strokeWidth={4} />}</span>
                  <span className="min-w-0 flex-1 leading-tight">{pick3(lang, s.name)}</span>
                  {miss && <span className="shrink-0 text-sm font-black text-amber-700 dark:text-amber-300">{t(lang, 'Put it right', 'Corriger', 'לתקן')}</span>}
                </button>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-wrap justify-end gap-3">
          <Go tone="plain" icon={RotateCcw} onClick={() => onOpen(0)}>{t(lang, 'See it again', 'Revoir', 'לראות שוב')}</Go>
          {left.length > 0 && <Go tone="next" icon={Wrench} onClick={() => onFix(left)}>{t(lang, `Put ${left.length} right`, `Corriger (${left.length})`, `לתקן ${left.length}`)}</Go>}
          <Go tone="go" onClick={onQuit}><span className="flex items-center gap-2">{t(lang, 'Done', 'Terminé', 'סיימתי')}<ArrowRight className="h-5 w-5 rtl:-scale-x-100" strokeWidth={3} /></span></Go>
        </div>
      </div>
    </div>
  )
}
