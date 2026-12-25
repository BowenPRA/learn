// The teacher's small panels over a slide: the countdown menu and the class noise panel, the
// name just picked in letters the back row can read, and the short notes at the foot of the
// slide. Deck.jsx owns what is open. The two menus are for staff only, so English only, as
// the phone remote is.
import { useEffect, useRef, useState } from 'react'
import { X, Volume2, Check, Loader2, AlertTriangle, ShieldCheck } from 'lucide-react'
import { TROUBLE, isOn, useNoise } from '../lib/noise/noise.js'
import { MODES } from '../lib/noise/meter.js'
import { tr } from '../lib/lang.js'

const TIMER_MINUTES = [1, 2, 3, 5, 10]

/** A menu hanging from the bar's buttons: under the dock in full screen, above the bottom bar
 *  otherwise. A press outside it closes it, and so does Esc (Deck.jsx). */
function Popover({ title, isDisplayMode, onClose, children }) {
  const box = useRef(null)
  useEffect(() => {
    const away = (e) => {
      // The button that opened it closes it itself.
      if (!box.current?.contains(e.target) && !e.target.closest?.('[data-tool]')) onClose()
    }
    window.addEventListener('pointerdown', away, true)
    return () => window.removeEventListener('pointerdown', away, true)
  }, [onClose])
  return (
    <div ref={box} role="dialog" aria-label={title}
      className={`absolute z-[52] w-[23rem] max-w-[calc(100%-1.5rem)] rounded-3xl border-2 border-slate-200 bg-white p-4 text-slate-800 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 animate-in fade-in duration-150 ${isDisplayMode ? 'right-4 top-[4.75rem]' : 'bottom-[5.25rem] left-1/2 -translate-x-1/2'}`}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-black tracking-tight">{title}</h2>
        <button type="button" onClick={onClose} title="Close (Esc)" className="-m-1 flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
          <X className="h-5 w-5" strokeWidth={3} />
        </button>
      </div>
      {children}
    </div>
  )
}

/** The countdown: a length to start, or one more minute and Stop while it runs. */
export function TimerMenu({ running, isDisplayMode, onSet, onAdd, onClose }) {
  const big = 'h-14 rounded-2xl border-2 border-b-4 text-lg font-black active:border-b-2 active:translate-y-0.5 transition-all'
  const plain = `${big} border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700`
  return (
    <Popover title="Countdown" isDisplayMode={isDisplayMode} onClose={onClose}>
      <div className="grid grid-cols-5 gap-2">
        {TIMER_MINUTES.map((m) => (
          <button key={m} type="button" onClick={() => onSet(m * 60)} className={plain}>{m}</button>
        ))}
      </div>
      <p className="mt-1.5 text-center text-sm font-bold text-slate-500 dark:text-slate-400">minutes</p>
      {running && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onAdd(60)} className={plain}>+1 minute</button>
          <button type="button" onClick={() => onSet(0)} className={`${big} border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300`}>Stop</button>
        </div>
      )}
    </Popover>
  )
}

/** How high the water stands now and how rough it is: the teacher's own check that it hears. */
function Gauge({ noise }) {
  const level = useRef(null)
  const ripple = useRef(null)
  const [resting, setResting] = useState(false)
  useEffect(() => {
    const t = setInterval(() => {
      if (level.current) {
        level.current.style.width = `${Math.round(noise.live.depth * 100)}%`
        level.current.style.backgroundColor = noise.live.loud ? '#f08a2c' : ''
      }
      if (ripple.current) ripple.current.style.width = `${Math.round(noise.live.chop * 100)}%`
      setResting(noise.live.resting)
    }, 120)
    return () => clearInterval(t)
  }, [noise])
  const row = (label, ref, colour) => (
    <div className="flex items-center gap-3">
      <span className="w-[6.5rem] shrink-0 text-sm font-bold text-slate-500 dark:text-slate-400">{label}</span>
      <span className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <span ref={ref} className={`block h-full rounded-full transition-[width] duration-150 ${colour}`} style={{ width: 0 }} />
      </span>
    </div>
  )
  return (
    <div className="space-y-2">
      {row('Water level', level, 'bg-[#099adf]')}
      {row('Right now', ripple, 'bg-[#8fcdf0]')}
      {resting && <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Resting while there is a film on the slide.</p>}
    </div>
  )
}

/** The class noise tide: on and off, what counts as loud, and what quiet is in this room. */
export function NoisePanel({ noise, isDisplayMode, onClose }) {
  const { status, mode, measured, setting } = useNoise(noise)
  const on = isOn(status)
  const trouble = TROUBLE[status]
  return (
    <Popover title="Class noise" isDisplayMode={isDisplayMode} onClose={onClose}>
      <button type="button" onClick={noise.toggle} aria-pressed={on} disabled={status === 'asking'}
        className={`flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl border-b-4 text-lg font-black transition-all active:border-b-0 active:translate-y-1 ${on ? 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200' : 'border-[#077cb3] bg-[#099adf] text-white'}`}>
        {status === 'asking' ? <Loader2 className="h-6 w-6 animate-spin" strokeWidth={2.75} /> : <Volume2 className="h-6 w-6" strokeWidth={2.75} />}
        {status === 'asking' ? 'Waiting for the microphone' : on ? 'Turn it off' : trouble ? 'Try again' : 'Turn it on'}
      </button>
      {trouble && (
        <p role="alert" className="mt-3 flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-sm font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.75} />{trouble}
        </p>
      )}
      {on && (
        <div className="mt-4 space-y-4">
          <Gauge noise={noise} />
          <div>
            <div className="mb-1.5 text-sm font-bold text-slate-500 dark:text-slate-400">The class is doing</div>
            <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
              {Object.entries(MODES).map(([k, m]) => (
                <button key={k} type="button" onClick={() => noise.setMode(k)} aria-pressed={mode === k}
                  className={`h-11 rounded-xl text-sm font-black ${mode === k ? 'bg-white text-[#0b7fb8] shadow-sm dark:bg-slate-700 dark:text-[#5cc8ff]' : 'text-slate-600 dark:text-slate-300'}`}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={noise.takeQuiet} disabled={setting}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-white font-black text-slate-700 hover:bg-slate-50 active:border-b-2 active:translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
            {setting ? <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.75} /> : <Check className="h-5 w-5" strokeWidth={3} />}
            {setting ? 'Listening to the quiet…' : 'The class is quiet now'}
          </button>
          {!measured && !setting && (
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Press this once with the class silent, so it knows this room.</p>
          )}
        </div>
      )}
      <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
        It only measures how loud the room is. Nothing is recorded or sent.
      </p>
    </Popover>
  )
}

/** The name just picked, for the whole room, for a few seconds. Never in the way of a press. */
export function PickSplash({ name, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="absolute inset-0 z-[45] flex items-center justify-center pointer-events-none p-8">
      <div data-pick-splash dir="auto" className="max-w-[80%] rounded-[2rem] border-b-8 border-[#077cb3] bg-[#099adf] px-[0.7em] py-[0.35em] text-center text-[clamp(3rem,7.5vw,7rem)] font-black leading-tight tracking-tight text-white shadow-2xl ring-8 ring-white animate-in fade-in zoom-in-90 duration-300">
        {name}
      </div>
    </div>
  )
}

/** A line at the foot of the slide that goes by itself. `kind` 'back': the deck opened where it
 *  was left (slide `n`), and the button starts it again. 'end': Next on the last slide, and
 *  the button finishes the lesson. */
export function DeckNote({ kind, n, lang, onAction, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 6000)
    return () => clearTimeout(t)
  }, [onDone])
  const [text, action] = kind === 'back'
    ? [tr(lang, `Back on slide ${n}`, `Trở lại trang ${n}`, `Retour à la diapo ${n}`, `חזרה לשקופית ${n}`), tr(lang, 'Start from slide 1', 'Từ trang 1', 'Depuis la diapo 1', 'מהשקופית הראשונה')]
    : [tr(lang, 'That was the last slide', 'Đây là trang cuối', 'C’était la dernière diapo', 'זו הייתה השקופית האחרונה'), tr(lang, 'Finish the lesson', 'Kết thúc bài', 'Terminer la leçon', 'סיום השיעור')]
  return (
    <div role="status" className="absolute bottom-3 left-1/2 z-[46] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl bg-slate-900/95 py-1.5 pe-1.5 ps-5 text-base font-bold text-white shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
      {text}
      <button type="button" onClick={onAction} className="h-9 rounded-xl bg-white/15 px-4 font-black hover:bg-white/25">{action}</button>
    </div>
  )
}
