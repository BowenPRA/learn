// THE PIECES OF A SCENE SCREEN (Science 6.1, the first unit built this way; unit/README.md).
//
//   <Frame>     one screen: the question at the top, the picture in the middle, and one bar at the
//               foot that never moves: Back · what just happened · the orange button · Continue
//   <Go>        a button. Orange = press this next. Nothing else on the page is orange
//   <Tile>      a word or a picture to choose
//   <Gap>       a gap in a sentence that a tile fills
//   <SoundBar>  a recording as a voice message: its own loudness as bars, filling as it plays
//   <Told>      the answer, on the picture where the question was. Green means the answer
//
// Students answer ON the picture. The bar says why, in one short sentence.
import { useEffect, useRef } from 'react'
import { Check, ChevronLeft, ChevronRight, Lightbulb, Play, RotateCcw, Volume2, X } from 'lucide-react'
import { t, useBox, useScene } from './kit.js'

const EDGE = 'border-b-[5px] active:translate-y-[3px] active:border-b-2'
const TONE = {
  next: 'bg-[#c25e12] border-[#9a470b] text-white hover:bg-[#d06816]',
  go: 'bg-[#099adf] border-[#077cb3] text-white hover:bg-[#088bc9]',
  plain: 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-950 dark:text-slate-100 dark:hover:bg-slate-700 border-2',
}

export function Go({ tone = 'next', icon: Icon, onClick, disabled, children, className = '', label }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 text-[15px] font-black leading-tight transition-all duration-100 disabled:pointer-events-none disabled:opacity-35 sm:min-h-[54px] sm:px-6 sm:text-lg short:!min-h-[40px] short:!px-4 short:!text-sm ${EDGE} ${TONE[tone]} ${className}`}>
      {Icon && <Icon className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={3} aria-hidden="true" />}
      {children != null && <span>{children}</span>}
    </button>
  )
}

const SAY = {
  hint: { box: 'text-slate-700 dark:text-slate-200', icon: null },
  miss: { box: 'text-[#8a3a05] dark:text-amber-200', icon: Lightbulb, dot: 'bg-amber-400 text-amber-950' },
  good: { box: 'text-[#2c5a13] dark:text-[#b9e59a]', icon: Check, dot: 'bg-[#3d7a1c] text-white' },
}

/**
 * `ask` the question (a string or nodes), `sub` a smaller line under it, `say` { kind: 'hint' |
 * 'miss' | 'good', text }, `actions` the scene's own buttons, `done` lets Continue go on.
 * `photo` puts a picture behind everything, with white words over it; `dark` is a dark screen. `children(box)` draws the
 * middle; `under(box)` draws over the photo from edge to edge, under the words.
 */
export function Frame({ lang, ask, sub, say, actions, done, photo, dark = false, children, under, foot = true }) {
  const nav = useScene()
  const [ref, box] = useBox()
  const [all, whole] = useBox()
  const rtl = lang === 'he' ? 'rtl' : undefined
  const look = SAY[say?.kind || 'hint']
  const Icon = look.icon
  return (
    <div className="absolute inset-0 flex flex-col">
      <div ref={all} className={`relative flex min-h-0 flex-1 flex-col overflow-hidden ${photo || dark ? 'bg-[#0b151d] text-white' : 'bg-[#f4f9fd] text-slate-900 dark:bg-slate-950 dark:text-white'}`}>
        {under && whole && <div className="absolute inset-0">{under(whole)}</div>}
        {ask && (
          <div dir={rtl} className={`relative z-10 shrink-0 px-4 pt-3 text-center sm:px-8 sm:pt-5 short:!pt-1.5 ${photo ? 'pointer-events-none' : ''}`}
            style={photo ? { textShadow: '0 2px 14px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)' } : undefined}>
            <h1 className="text-balance text-[1.45rem] font-black leading-[1.12] tracking-tight sm:text-[clamp(1.7rem,3.1vw,2.7rem)] short:!text-xl">{ask}</h1>
            {sub && <p className={`mt-1 text-[15px] font-bold leading-snug sm:text-lg short:!text-sm ${photo || dark ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'}`}>{sub}</p>}
          </div>
        )}
        <div ref={ref} className={`relative z-[5] min-h-0 flex-1 ${photo ? 'pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_form]:pointer-events-auto' : ''}`}>{box && box.h > 0 && children?.(box)}</div>
      </div>

      {foot && (
        <div dir={rtl} className="relative z-20 shrink-0 border-t-2 border-slate-200 bg-white px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 dark:border-slate-800 dark:bg-slate-900 sm:px-5 short:!py-1.5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 md:flex-nowrap short:!flex-nowrap">
            <div aria-live="polite" className="order-1 flex min-h-[44px] w-full min-w-0 items-center gap-2.5 md:order-2 md:w-auto md:flex-1 short:!order-2 short:!min-h-0 short:!w-auto short:!flex-1">
              {say?.text && (
                <p key={say.text} className={`flex items-center gap-2.5 text-[15px] font-bold leading-snug animate-in fade-in slide-in-from-bottom-1 duration-300 sm:text-[17px] lg:text-xl short:!text-[13px] ${look.box}`}>
                  {Icon && <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full short:!h-6 short:!w-6 ${look.dot}`}><Icon className="h-[62%] w-[62%]" strokeWidth={3.5} aria-hidden="true" /></span>}
                  <span>{say.text}</span>
                </p>
              )}
            </div>
            <div className="order-2 md:order-1 short:!order-1">
              <button type="button" onClick={nav.back} disabled={!nav.back} aria-label={t(lang, 'The screen before', 'L’écran précédent', 'המסך הקודם')}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-slate-500 dark:text-slate-300 disabled:pointer-events-none disabled:opacity-25 sm:h-[54px] sm:w-[54px] short:!h-10 short:!w-10 ${EDGE} ${TONE.plain}`}>
                <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" strokeWidth={3} />
              </button>
            </div>
            <div className="order-3 flex flex-1 items-center justify-end gap-2.5 md:flex-none sm:gap-3 short:!flex-none">
              {actions}
              <Go tone="go" onClick={nav.next} disabled={!done} className={`min-w-[7.2rem] sm:min-w-[10rem] short:!min-w-[6.5rem] ${done ? 'scene-ready' : actions ? 'max-sm:hidden short:!inline-flex' : ''}`}>
                <span className="flex items-center gap-1">{nav.last ? t(lang, 'Finish', 'Terminer', 'סיום') : t(lang, 'Continue', 'Continuer', 'המשך')}<ChevronRight className="h-[1.2em] w-[1.2em] rtl:-scale-x-100" strokeWidth={3} aria-hidden="true" /></span>
              </Go>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const TILE = {
  idle: 'border-slate-300 bg-white text-slate-900 hover:border-[#1cb0f6] hover:bg-[#f2fbff]',
  picked: 'border-[#099adf] bg-[#e3f5fe] text-[#075985]',
  wrong: 'border-slate-200 bg-slate-100 text-slate-400 line-through decoration-2',
  used: 'border-slate-200 bg-slate-100 text-transparent',
  right: 'border-[#2c5a13] bg-[#3d7a1c] text-white',
  faded: 'border-slate-200 bg-white text-slate-400 opacity-50',
}
/** `state`: idle, picked (a guess, not marked), wrong (tried), used (in the sentence), right, faded. */
export function Tile({ state = 'idle', onClick, disabled, children, className = '', dir }) {
  return (
    <button type="button" dir={dir} onClick={onClick} disabled={disabled || state !== 'idle'} aria-pressed={state === 'picked' || state === 'right'}
      className={`flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-[3px] border-b-[6px] px-4 py-2 text-center text-base font-black leading-tight transition-all duration-150 active:translate-y-[2px] sm:min-h-[60px] sm:px-6 sm:text-xl short:!min-h-[42px] short:!text-base ${TILE[state]} ${className}`}>
      {state === 'right' && <Check className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
      {state === 'wrong' && <X className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
      {children}
    </button>
  )
}

/** A gap in a sentence. Empty it is a dashed box; filled it is green. */
export function Gap({ children, wide = 5, next = false }) {
  const full = children != null
  return (
    <span className={`mx-[0.15em] inline-flex items-center justify-center rounded-[0.3em] border-[3px] px-[0.4em] align-baseline leading-[1.25] transition-colors ${full ? 'border-[#2c5a13] bg-[#3d7a1c] text-white animate-in zoom-in-75 duration-300' : `border-dashed ${next ? 'border-[#c25e12] bg-[#fdf1e3]' : 'border-slate-400 bg-white/70 dark:bg-slate-800'}`}`}
      style={full ? undefined : { minWidth: `${wide}em` }}>
      {full ? children : <span aria-label="…">&nbsp;</span>}
    </span>
  )
}

/** The answer on the picture: big and green, with a smaller second line. Place it with `style`. */
export function Told({ children, small, style, className = '', size = 30 }) {
  return (
    <span className={`flex w-max max-w-full items-center rounded-2xl bg-[#3d7a1c] font-black leading-tight text-white shadow-xl animate-in fade-in zoom-in-75 duration-300 ${className}`} style={{ fontSize: size, gap: size * 0.35, padding: `${size * 0.28}px ${size * 0.55}px`, ...style }}>
      <Check className="shrink-0" style={{ width: size, height: size }} strokeWidth={4} aria-hidden="true" />
      <span><span className="block first-letter:uppercase">{children}</span>{small && <span className="block font-bold" style={{ fontSize: size * 0.56 }}>{small}</span>}</span>
    </span>
  )
}

/** `bars` 0–1, `playing` { at: performance.now() when it began, ms } or null. */
export function SoundBar({ bars, playing, onClick, label, width = 300, next = false }) {
  const fill = useRef(null)
  useEffect(() => {
    const draw = (v) => { if (fill.current) fill.current.style.clipPath = `inset(0 ${100 - Math.min(1, v) * 100}% 0 0)` }
    if (!playing) { draw(0); return undefined }
    let id
    const step = () => { draw((performance.now() - playing.at) / playing.ms); id = requestAnimationFrame(step) }
    step()
    return () => cancelAnimationFrame(id)
  }, [playing])
  const n = bars.length
  const rects = bars.map((v, k) => <rect key={k} x={k * 10 + 2} width="6" rx="3" y={50 - Math.max(3, v * 48)} height={Math.max(6, v * 96)} />)
  const h = Math.max(48, width * 0.17)
  return (
    <button type="button" onClick={onClick} aria-label={label} dir="ltr"
      className="flex items-center rounded-full bg-black/65 ring-2 ring-white/30 backdrop-blur-sm transition-colors hover:bg-black/80"
      style={{ width, height: h, padding: h * 0.12, gap: h * 0.2 }}>
      <span className={`flex aspect-square h-full shrink-0 items-center justify-center rounded-full text-white ${playing ? 'bg-[#1899d6]' : 'bg-[#c25e12]'} ${next && !playing ? 'scene-ready' : ''}`}>
        {playing ? <Volume2 className="h-[55%] w-[55%]" strokeWidth={2.75} /> : <Play className="ml-[6%] h-[50%] w-[50%]" fill="currentColor" strokeWidth={2.5} />}
      </span>
      <span className="relative block h-[78%] flex-1" style={{ marginRight: h * 0.18 }}>
        <svg viewBox={`0 0 ${n * 10} 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-white/45">{rects}</svg>
        <svg ref={fill} viewBox={`0 0 ${n * 10} 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-[#7fd4ff]" style={{ clipPath: 'inset(0 100% 0 0)' }}>{rects}</svg>
      </span>
    </button>
  )
}

export function Again({ lang, onClick, label }) {
  const words = label || t(lang, 'Again', 'Encore', 'שוב')
  return <Go tone="plain" icon={RotateCcw} onClick={onClick} label={words}><span className="hidden lg:inline">{words}</span></Go>
}
