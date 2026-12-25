import { useState, useEffect, useRef, useCallback, useMemo, createElement, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'

import { dashboardUnitUrl } from '../lib/dashboardLink.js'
import { deckLangs, isRtl, tr } from '../lib/lang.js'
import { useStudentPicker } from '../lib/useStudentPicker.js'
import { useDarkMode } from '../lib/useDarkMode.js'
import { useDisplayMode } from '../lib/useDisplayMode.js'
import { useDeckRemote } from '../lib/useDeckRemote.js'
import { useBoardScale } from '../lib/useBoardScale.js'
import { useDeckFocus } from '../lib/useDeckFocus.js'
import { useStayAwake } from '../lib/useStayAwake.js'
import { usePicturesAhead } from '../lib/usePicturesAhead.js'
import { clearPlace, keepPlace, placeOf } from '../lib/deckPlace.js'
import { createNoise, isOn, useNoise } from '../lib/noise/noise.js'
import { RevealContext, SlideButtonsContext, GameRemoteContext, createButtonRegistry, createGameChannel } from '../lib/deckControls.js'
import { RandomStudentModal } from './RandomStudent.jsx'
import { getLayout, resolveSlide } from './layouts/index.js'
import SlideList from './SlideList.jsx'
import SlideGuard from './SlideGuard.jsx'
import { toHex } from './layouts/helpers.jsx'
import NoiseTide, { LOW_STRIP } from './NoiseTide.jsx'
import { DeckNote, NoisePanel, PickSplash, TimerMenu } from './DeckTools.jsx'
import { useSwipe } from '../lib/useSwipe.js'
import { TopBar, BottomBar, ProjectorDock, ZoomModal, UnknownLayout, BlankScreen, TimerBadge } from './DeckChrome.jsx'

// The pairing panel brings the QR encoder with it, so it loads on first open.
const RemotePanel = lazy(() => import('./RemotePanel.jsx'))

// Keys that move the deck. A presenter clicker sends PageDown / PageUp (some
// send the arrows instead), and Space is the habit of anyone who has driven a
// PowerPoint, so all of them work.
const NEXT_KEYS = new Set(['ArrowRight', 'Enter', 'PageDown', ' '])
const PREV_KEYS = new Set(['ArrowLeft', 'PageUp'])

// The longest countdown the phone may set, in seconds.
const TIMER_MAX = 60 * 60

/** Whether something with sound is on the slide: the class noise tide rests meanwhile. A film
 *  embedded without its sound (mute=1) and a silent clip do not count. */
const soundOnSlide = (box) => Boolean(box) && (
  [...box.querySelectorAll('iframe')].some((f) => /youtube|vimeo/.test(f.src) && !/[?&]mute=1/.test(f.src))
  || [...box.querySelectorAll('video, audio')].some((m) => !m.paused && !m.muted && m.volume > 0)
)

/** A game, or a picture that fills the page (`layout: 'game'`, or ['game'] to keep the clicker). */
const isFullPage = (slide) => String(slide.layout) === 'game'

/** The colour a slide is painted on, for the class noise tide behind it (index.css --surface):
 *  each layout's own background. */
function surfaceOf(slide, dark) {
  if (slide.layout === 'hero') return toHex(slide.color || slide.accent, '#0087a8')
  if (dark || isFullPage(slide)) return '#0f172a'
  return slide.layout === 'split' ? '#ffffff' : '#f9fbfd'
}

// `remoteButton` false: no Phone remote button in the toolbar or the dock (PRA
// Learn: a visitor who is not signed in). `staff`: the teacher's tools (countdown, blank
// screen and class noise in the bars), and the deck is remembered for the staff home.
// `askedSlide`: the slide number a link asked for.
export default function Deck({ lesson, course, remoteButton = true, staff = false, askedSlide = null }) {
  const slides = lesson.slides || []
  const bilingual = course?.bilingual !== false
  const langs = deckLangs(course, lesson)
  const navigate = useNavigate()
  const { isDark, toggle: toggleDark } = useDarkMode()

  const deckId = `${course.id}/${lesson.slug}`
  const [currentIndex, setCurrentIndex] = useState(() => placeOf(deckId, slides.length, { staff, asked: askedSlide }))
  // Said once when a deck opens where it was left: 'back', or 'end' after a press on the last slide.
  const [note, setNote] = useState(() => (currentIndex > 0 && !askedSlide ? 'back' : null))
  const [zoomedImage, setZoomedImage] = useState(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [lang, setLang] = useState('en')
  const picker = useStudentPicker()
  const containerRef = useRef(null)
  const { isDisplayMode, isIdle, toggle: toggleDisplay, enter: enterDisplay, exit: exitDisplay, poke } = useDisplayMode(containerRef)

  // What the phone remote can reach besides the slide index: the slide's
  // answer box (closed again on every slide change), the slide's widget
  // buttons, a game on the slide, a blank screen and a countdown.
  const [revealOpen, setRevealOpen] = useState(false)
  const [buttons, setButtons] = useState([])
  const [registry] = useState(() => createButtonRegistry(setButtons))
  const [game, setGame] = useState(null)
  const [gameChannel] = useState(() => createGameChannel(setGame))
  const [blank, setBlank] = useState(false)
  const [timerEnd, setTimerEnd] = useState(null)
  const [remoteOpen, setRemoteOpen] = useState(false)
  const [listOpen, setListOpen] = useState(false)
  const closeList = useCallback(() => setListOpen(false), [])
  // The teacher's menu that is open: 'timer', 'noise' or null.
  const [tool, setTool] = useState(null)
  const closeTool = useCallback(() => setTool(null), [])
  const closeNote = useCallback(() => setNote(null), [])
  // The name just picked, large on the board: a number that changes with every pick.
  const [splash, setSplash] = useState(0)
  const closeSplash = useCallback(() => setSplash(0), [])
  const [noise] = useState(createNoise)
  const noiseNow = useNoise(noise)
  const revealControl = useMemo(() => ({ open: revealOpen, setOpen: setRevealOpen }), [revealOpen])

  const goTo = useCallback((i) => {
    setCurrentIndex(i)
    setRevealOpen(false)
    setNote(null)
    setSplash(0)
  }, [])

  useBoardScale(isDisplayMode)
  useDeckFocus()
  useStayAwake(isDisplayMode)
  // Not a game: Jeopardy has a hundred pictures and fetches its own board's.
  usePicturesAhead(deckId, staff && course.id !== 'games')
  useEffect(() => {
    if (slides.length) keepPlace(deckId, currentIndex, slides.length, { staff, title: lesson.title })
  }, [deckId, currentIndex, slides.length, staff, lesson.title])
  useEffect(() => {
    if (!staff) return undefined
    return noise.open(() => soundOnSlide(containerRef.current))
  }, [staff, noise])

  const goBack = useCallback(() => {
    exitDisplay()
    navigate(`/course/${course.id}`)
  }, [exitDisplay, navigate, course.id])
  const finish = useCallback(() => {
    clearPlace(deckId)
    goBack()
  }, [deckId, goBack])

  // Next, from a key, a clicker or the dock. It never leaves the lesson: one press too many
  // on the last slide used to drop the class out of full screen onto the home page.
  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) goTo(currentIndex + 1)
    else setNote('end')
  }, [currentIndex, slides.length, goTo])
  const handlePrev = useCallback(() => {
    if (currentIndex > 0) goTo(currentIndex - 1)
  }, [currentIndex, goTo])

  // ── The phone remote ──────────────────────────────────────────────────────
  // The laptop keeps every piece of state; the phone only asks. A request
  // names its deck, so one sent just before the laptop opened another deck is
  // dropped rather than applied to the wrong slides. Next on the last slide
  // does nothing from the phone: on the laptop it leaves the lesson.
  // Whatever covers the slide goes when the phone turns it, a picture opened large included.
  const uncover = () => {
    setListOpen(false)
    setZoomedImage(null)
    setNote(null)
    setSplash(0)
  }
  const onRemoteRequest = (msg) => {
    if (msg.deck !== deckId) return
    const last = slides.length - 1
    switch (msg.type) {
      case 'next':
        setCurrentIndex((i) => Math.min(i + 1, last))
        setRevealOpen(false)
        uncover()
        return
      case 'prev':
        setCurrentIndex((i) => Math.max(i - 1, 0))
        setRevealOpen(false)
        uncover()
        return
      case 'go':
        if (Number.isInteger(msg.i) && msg.i >= 0 && msg.i <= last) { goTo(msg.i); uncover() }
        return
      case 'reveal':
        setRevealOpen(Boolean(msg.open))
        return
      case 'lang':
        if (langs.includes(msg.l)) setLang(msg.l)
        return
      case 'pick':
        // The name appears beside the dock's Pick button, as it does after R.
        if (pickOne()) poke(6000)
        return
      case 'blank':
        setBlank(Boolean(msg.on))
        return
      // Full screen from the phone: display mode, without asking the browser
      // (it refuses anything but a click or key on the laptop itself).
      case 'proj':
        if (msg.on) enterDisplay(false)
        else exitDisplay()
        return
      case 'btn':
        registry.press(msg.k)
        return
      case 'game':
        gameChannel.act(msg.a)
        return
      case 'timer':
        startTimer(msg.s)
        return
      case 'noise':
        if (!staff) return
        if (msg.do === 'on') noise.start()
        else if (msg.do === 'off') noise.stop()
        else if (msg.do === 'mode') noise.setMode(msg.m)
        else if (msg.do === 'quiet') noise.takeQuiet()
        return
      default:
    }
  }
  const pickOne = () => {
    if (!picker.draw()) return false
    setSplash((n) => n + 1)
    return true
  }
  const startTimer = (secs) => setTimerEnd(secs > 0 ? Date.now() + Math.min(secs, TIMER_MAX) * 1000 : null)
  const addTime = (secs) => setTimerEnd((end) => Math.min(Date.now() + TIMER_MAX * 1000, Math.max(end || 0, Date.now()) + secs * 1000))

  const remote = useDeckRemote({
    deck: deckId,
    i: currentIndex,
    n: slides.length,
    lang,
    langs,
    // null: this slide has no answer box.
    rv: slides[currentIndex]?.reveal ? revealOpen : null,
    blank,
    proj: isDisplayMode,
    // The drawn name goes to the phone: Mr Bowen agreed to it (28 Oct 2026),
    // and it is already on the projector for the room.
    pick: picker.current ? { name: picker.current, c: picker.pickCount, left: picker.remaining, reset: picker.justReset } : null,
    names: picker.names.length,
    btns: buttons,
    // The game on this slide, as it describes itself (useGameRemote), or null.
    g: game,
    t: timerEnd,
    // The class noise tide: how it stands, never how loud it is (that stays on the laptop).
    nz: staff ? { s: noiseNow.status, m: noiseNow.mode, set: noiseNow.setting ? 1 : 0 } : null,
  }, onRemoteRequest)
  const openRemote = () => {
    remote.start()
    setRemoteOpen(true)
  }
  const endTimer = useCallback(() => setTimerEnd(null), [])

  // A `game` slide owns the keyboard: Enter and the arrows belong to the game,
  // and on a one-slide game deck Enter would otherwise walk straight out of the
  // lesson mid-round. Full screen (`f`) and the on-screen controls still work.
  const navLocked = slides[currentIndex]?.layout === 'game'

  // Whether the keyboard focus was moved with Tab. Then Enter and Space press the button in
  // focus; after a mouse click they still go to the next slide, as a presenter expects.
  const byTab = useRef(false)
  useEffect(() => {
    const off = () => { byTab.current = false }
    window.addEventListener('pointerdown', off)
    return () => window.removeEventListener('pointerdown', off)
  }, [])

  // One listener for the whole lesson, which asks for the newest handler: re-attached on a
  // redraw, it would miss a key press that caused the redraw.
  const keyHandler = useRef(null)
  useEffect(() => {
    const onKey = (e) => keyHandler.current?.(e)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    keyHandler.current = (e) => {
      if (e.key === 'Tab') byTab.current = true
      const el = document.activeElement
      // Typing belongs to the box. A slider or a tick box takes no text: it keeps the arrows
      // and Space (reached with Tab), and the clicker's Page Down and Page Up still turn the slide.
      const control = el?.tagName === 'INPUT' && /^(range|checkbox|radio|button)$/.test(el.type)
      if ((el?.tagName === 'INPUT' && !control) || el?.tagName === 'TEXTAREA' || el?.tagName === 'SELECT' || el?.isContentEditable) return
      if (control && e.key !== 'PageDown' && e.key !== 'PageUp') return
      // Browser shortcuts (Ctrl+R, Ctrl+F …) are not ours.
      if (e.ctrlKey || e.metaKey || e.altKey) return
      // A key held down, or a clicker button that sticks, turns one slide.
      if (e.repeat && (NEXT_KEYS.has(e.key) || PREV_KEYS.has(e.key))) { if (!navLocked) e.preventDefault(); return }
      // A blank screen lifts on any key, and that key does nothing else.
      if (blank) { e.preventDefault(); setBlank(false); return }
      // While the student picker or the pairing panel is open it owns the
      // keyboard (each handles its own Escape); don't navigate the deck or
      // toggle fullscreen underneath it.
      if (pickerOpen || remoteOpen || listOpen) return
      if (tool && e.key === 'Escape') { setTool(null); return }
      // An open picture covers the slide: only Esc does anything, and it closes the picture.
      if (zoomedImage) { if (e.key === 'Escape') setZoomedImage(null); return }
      if ((e.key === 'Enter' || e.key === ' ') && byTab.current && document.activeElement?.closest('button, a')) return
      if (NEXT_KEYS.has(e.key)) { if (navLocked) return; e.preventDefault(); handleNext() }
      else if (PREV_KEYS.has(e.key)) { if (navLocked) return; e.preventDefault(); handlePrev() }
      else if (e.key === 'Escape') {
        // Real fullscreen leaves on Esc by itself; the windowed fallback needs this.
        if (isDisplayMode) exitDisplay()
      }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleDisplay() }
      // Some clickers' "start the show" button sends F5, which would reload the page in
      // front of the class. (Ctrl+R still reloads.)
      else if (e.key === 'F5' && isDisplayMode) e.preventDefault()
      // R draws a random student, same as the Pick button; a fresh machine
      // with no list yet opens the editor instead.
      else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        if (picker.draw()) setSplash((n) => n + 1)
        else setPickerOpen(true)
      }
      else if (staff && (e.key === 't' || e.key === 'T')) { e.preventDefault(); setTool((v) => (v === 'timer' ? null : 'timer')) }
      // N turns the class noise tide on and off. When the microphone cannot be used, or this
      // room's quiet has not been set yet, its panel opens and says so.
      else if (staff && (e.key === 'n' || e.key === 'N')) { e.preventDefault(); noise.toggle(); setTool(isOn(noiseNow.status) || noiseNow.measured ? null : 'noise') }
      // G opens the list of slides, to go straight to one.
      else if ((e.key === 'g' || e.key === 'G') && !navLocked) { e.preventDefault(); setListOpen(true) }
      // B blanks the screen, as in PowerPoint; any key brings the slide back. A clicker's
      // black-screen button sends a full stop, PowerPoint's other key for it.
      else if (e.key === 'b' || e.key === 'B' || e.key === '.') { e.preventDefault(); setBlank(true) }
    }
  })

  // A microphone that would not open says why, wherever it was asked for: N, the phone or a button.
  const trouble = ['refused', 'missing', 'busy', 'lost', 'unsupported'].includes(noiseNow.status)
  const [toldTrouble, setToldTrouble] = useState(false)
  if (trouble !== toldTrouble) {
    setToldTrouble(trouble)
    if (trouble) setTool('noise')
  }

  // A swipe never leaves the lesson: on the last slide only the Finish button does.
  const swipe = useSwipe({
    onNext: () => { if (currentIndex < slides.length - 1) goTo(currentIndex + 1) },
    onPrev: handlePrev,
    enabled: !navLocked && !zoomedImage && !blank && !pickerOpen && !remoteOpen && !listOpen,
  })

  if (!slides.length) {
    return (
      <div className="app-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-4">Lesson has no slides yet</h2>
        <button onClick={goBack} className="px-6 py-3 bg-[#099adf] text-white rounded-xl font-black uppercase tracking-widest border-b-4 border-[#077cb3] active:border-b-0 active:translate-y-1 transition-all">
          Back
        </button>
      </div>
    )
  }

  const s = resolveSlide(slides[currentIndex])
  const LayoutComp = getLayout(s.layout)
  const tideOn = staff && isOn(noiseNow.status)
  const surface = surfaceOf(s, isDark)
  const pick = (en, vn, fr, he) => tr(lang, en, vn, fr, he)
  const ctx = { lang, pick, isDisplayMode, bilingual, onZoom: setZoomedImage }
  const selfStudyUrl = dashboardUnitUrl(lesson.dashboard)

  const nav = {
    index: currentIndex, total: slides.length, bilingual, langs, lang, setLang, picker: { ...picker, draw: pickOne },
    onManage: () => setPickerOpen(true), onPrev: handlePrev, onNext: handleNext, onList: () => setListOpen(true),
    // The teacher's tools; null for anyone else.
    tools: staff ? {
      tool, timerEnd, noise: noiseNow.status,
      onTimer: () => setTool((v) => (v === 'timer' ? null : 'timer')),
      onNoise: () => setTool((v) => (v === 'noise' ? null : 'noise')),
      onBlank: () => { setTool(null); setBlank(true) },
    } : null,
    remote: remoteButton ? { on: remote.on, phones: remote.phones, onOpen: openRemote } : null,
  }

  return (
    <div
      ref={containerRef}
      // The check scripts read this: display mode is on even where the browser
      // refuses real fullscreen (headless Chrome 157 does).
      data-display-mode={isDisplayMode ? 'on' : 'off'}
      // …and this, the slide on screen (1-based), which the windowed counter
      // shows but full screen does not.
      data-slide={currentIndex + 1}
      // A countdown is showing at the top centre (index.css hides what it covers).
      data-timer={timerEnd ? 'on' : 'off'}
      // The class noise tide is behind the slide (index.css clears the way for it).
      data-tide={tideOn ? 'on' : 'off'}
      style={{ '--surface': surface }}
      className={`app-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden relative transition-colors duration-300 ${isDisplayMode && isIdle ? 'cursor-none' : ''}`}
    >
      {!isDisplayMode && (
        <TopBar {...nav} title={lesson.title} isDark={isDark} onToggleDark={toggleDark} onBack={goBack} />
      )}

      {/* The slide */}
      <div {...swipe} className={`flex-1 flex justify-center items-center z-10 overflow-hidden relative min-h-0 ${isDisplayMode ? 'p-0' : 'p-2 sm:p-3 lg:px-6 lg:py-4 short:!p-1.5 short:!pl-[max(0.375rem,env(safe-area-inset-left))] short:!pr-[max(0.375rem,env(safe-area-inset-right))]'}`}>
        {/* The class noise tide, behind the slide and there from one slide to the next, so the
            water never jumps when the slide turns. Windowed, it keeps to the slide's own frame. */}
        {tideOn && (
          <div className={`absolute overflow-hidden pointer-events-none ${isDisplayMode ? 'inset-0' : 'inset-2 sm:inset-3 lg:inset-x-6 lg:inset-y-4 mx-auto max-w-[1600px] rounded-2xl sm:rounded-3xl lg:rounded-[2rem]'}`} style={{ backgroundColor: surface }}>
            <NoiseTide noise={noise} deep={isDark || s.layout === 'hero' || isFullPage(s)} low={isFullPage(s)} />
          </div>
        )}
        <RevealContext.Provider value={revealControl}>
          <SlideButtonsContext.Provider value={registry}>
            <GameRemoteContext.Provider value={gameChannel}>
              <div
                key={currentIndex}
                // Hebrew reads right to left: the slide's text and layout
                // mirror. Media (Media in primitives.jsx) and KaTeX (index.css)
                // turn back to left to right, so diagrams, widget stages and
                // maths never mirror. The bars around the slide stay as they are.
                dir={isRtl(lang) ? 'rtl' : undefined}
                lang={isRtl(lang) ? lang : undefined}
                className={`relative w-full h-full flex flex-col ${tideOn ? '' : 'bg-white dark:bg-slate-900'} overflow-hidden animate-in fade-in duration-200 ${isDisplayMode ? 'max-w-none' : 'max-w-[1600px] rounded-2xl sm:rounded-3xl lg:rounded-[2rem] short:!rounded-2xl shadow-sm border-2 border-slate-200 dark:border-slate-800'}`}
              >
                <SlideGuard lang={lang}>
                  {LayoutComp
                    ? createElement(LayoutComp, { slide: s, ctx })
                    : <UnknownLayout slide={s} index={currentIndex} />}
                </SlideGuard>
                {/* A full page leaves the class noise tide a strip of its own. */}
                {tideOn && isFullPage(s) && <div className="shrink-0" style={{ height: `${LOW_STRIP}%` }} />}
              </div>
            </GameRemoteContext.Provider>
          </SlideButtonsContext.Provider>
        </RevealContext.Provider>
        {/* While the dock is out it shows the time itself, and the two would touch. */}
        {timerEnd && <TimerBadge key={timerEnd} end={timerEnd} isDisplayMode={isDisplayMode} hidden={isDisplayMode && !isIdle && staff} onDone={endTimer} />}
      </div>

      {splash > 0 && isDisplayMode && !pickerOpen && !blank && picker.current && <PickSplash key={splash} name={picker.current} onDone={closeSplash} />}
      {note && !blank && (
        <DeckNote key={note} kind={note} n={currentIndex + 1} lang={lang} onDone={closeNote} onAction={note === 'back' ? () => goTo(0) : finish} />
      )}
      {tool === 'timer' && !blank && (
        <TimerMenu running={Boolean(timerEnd)} isDisplayMode={isDisplayMode} onClose={closeTool} onAdd={(n) => { addTime(n); setTool(null) }} onSet={(n) => { startTimer(n); setTool(null) }} />
      )}
      {tool === 'noise' && !blank && <NoisePanel noise={noise} isDisplayMode={isDisplayMode} onClose={closeTool} />}

      {isDisplayMode
        ? <ProjectorDock {...nav} onExit={exitDisplay} idle={isIdle} />
        : (
          <BottomBar
            {...nav}
            onNext={currentIndex === slides.length - 1 ? finish : handleNext}
            onFullscreen={toggleDisplay}
            onPlan={lesson.plan ? () => navigate(`/plan/${course.id}/${lesson.slug}`) : null}
            selfStudyUrl={selfStudyUrl}
          />
        )}

      {blank && <BlankScreen lang={lang} teacher={course?.teacher} onLift={() => setBlank(false)} />}

      {/* Random-student picker (roster saved per-device; works in full screen) */}
      <RandomStudentModal open={pickerOpen} onClose={() => setPickerOpen(false)} lang={lang} picker={picker} />

      {listOpen && !blank && (
        <SlideList slides={slides} index={currentIndex} lang={lang} onClose={closeList} onGo={(i) => { goTo(i); setListOpen(false) }} />
      )}

      {remoteOpen && (
        <SlideGuard lang={lang} panel onClose={() => setRemoteOpen(false)}>
          <Suspense fallback={null}>
            <RemotePanel lang={lang} remote={remote} isDisplayMode={isDisplayMode} onClose={() => setRemoteOpen(false)} />
          </Suspense>
        </SlideGuard>
      )}

      {zoomedImage && (
        <ZoomModal zoomed={zoomedImage} lang={lang} isDisplayMode={isDisplayMode} onClose={() => setZoomedImage(null)} />
      )}
    </div>
  )
}
