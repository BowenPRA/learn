// A SEQUENCE AS A ROW OF TILES (Maths 9.1), the unit's version of `Terms` in the classroom deck:
// a missing number is written in its own place in the row and lands there in green, and the rule
// sits on the arrows between the tiles. It always runs left to right, in Hebrew too.
//
//   width, most   the room there is, and the widest a tile may be (pixels)
//   items         [{ v, state, onTap, label, name }]   state: given · ask (typed here now) · wait (a later
//                 slot) · right (green) · wrong · faded · picked. `label` goes under the tile
//   arrows        one fewer: [{ text, state, back, onTap }]   state: off · ask · given · right · wrong
//   typing        what useTyped returns, for the tile whose state is `ask`
//   dark          the row stands on a dark picture
import { t } from './kit.js'

const LOOK = {
  given: 'border-slate-300 bg-white text-slate-900',
  ask: 'border-[#c25e12] bg-[#fdf1e3] text-slate-900',
  wait: 'border-dashed border-slate-400 bg-white/60 text-transparent dark:bg-slate-800',
  right: 'border-[#2c5a13] bg-[#3d7a1c] text-white',
  wrong: 'border-[#c2391b] bg-[#fdeae5] text-[#8f2410]',
  faded: 'border-slate-200 bg-white text-slate-400 opacity-45',
  picked: 'border-[#099adf] bg-[#e3f5fe] text-[#075985]',
}
const NIGHT = { ask: '#cbd5e1', given: '#8cc4ff', right: '#a5dc7a', wrong: '#ff9d8f' } // on a dark picture
const INKS = { ask: '#64748b', given: '#1a5fa8', right: '#3d7a1c', wrong: '#c2391b' }

/** The slot a number is typed into: any box with an input that fills it. */
export function Slot({ typing, lang, size, style, className = '' }) {
  return (
    <form key={typing.bad} onSubmit={typing.check} className={className} style={{ ...style, animation: typing.bad ? 'scene-no 0.4s ease-out' : undefined }}>
      <input autoFocus inputMode="numeric" enterKeyHint="done" autoComplete="off" dir="ltr" value={typing.value} onChange={(e) => typing.type(e.target.value)} aria-label={t(lang, 'Write the number here', 'Écris le nombre ici', 'כתבו כאן את המספר')}
        className="h-full w-full bg-transparent text-center font-black tabular-nums text-inherit outline-none" style={{ fontSize: size, caretColor: '#c25e12' }} />
    </form>
  )
}

export default function NumberRow({ width, most = 104, items, arrows, typing, lang = 'en', gap = 0.24, tall = 0.86, dark = false, className = '' }) {
  const n = items.length
  const tile = Math.min(most, width / (n + gap * (n - 1)))
  const h = tile * tall
  const longest = Math.max(2, ...items.map((x) => String(x.v ?? '').length))
  const size = Math.min(tile * 0.5, (tile * 0.84) / (longest * 0.58))
  const step = tile * (1 + gap)
  const top = arrows ? tile * 0.66 : 0
  const foot = items.some((x) => x.label) ? Math.max(18, tile * 0.36) : 0
  return (
    <div dir="ltr" className={`relative shrink-0 select-none font-black tabular-nums leading-none ${className}`} style={{ width: step * (n - 1) + tile, height: top + h + foot }}>
      {arrows?.map((a, i) => a.state !== 'off' && <Arrow key={i} {...a} dark={dark} left={i * step + tile / 2} width={step} height={top} />)}
      {items.map((x, i) => {
        const box = { left: i * step, top, width: tile, height: h, borderRadius: tile * 0.2, borderWidth: Math.max(3, tile * 0.04), fontSize: size }
        const look = `absolute flex items-center justify-center ${dark && x.state === 'wait' ? 'border-dashed border-slate-500 bg-white/10 text-transparent' : LOOK[x.state || 'given']}`
        return (
          <span key={i}>
            {x.state === 'ask' && typing ? <Slot typing={typing} lang={lang} size={size} className={`${look} scene-ready`} style={box} />
              : x.onTap ? (
                <button type="button" onClick={x.onTap} aria-label={x.name} data-term={i} className={`${look} border-b-[6px] transition-transform hover:border-[#1cb0f6] active:translate-y-[2px]`} style={box}>{x.v}</button>
              ) : <span className={`${look} ${x.state === 'right' ? 'animate-in fade-in zoom-in-75 duration-300' : ''}`} style={box}>{x.state === 'wait' ? '' : x.state === 'ask' ? '?' : x.v}</span>}
            {x.label && <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute whitespace-nowrap text-center text-slate-600 dark:text-slate-300" style={{ left: i * step - tile * 0.2, width: tile * 1.4, top: top + h + tile * 0.09, fontSize: Math.min(20, Math.max(11, tile * 0.2)) }}>{x.label}</span>}
          </span>
        )
      })}
    </div>
  )
}

/** The rule over a curved arrow, from the middle of one tile to the middle of the next. */
function Arrow({ text, state, back, onTap, name, dark, left, width, height }) {
  const c = dark ? NIGHT[state] : INKS[state]
  const font = Math.min(height * 0.5, (width * 0.9) / (Math.max(3, String(text ?? '?').length) * 0.52))
  const y0 = font * 1.1
  const a = width * 0.1
  const b = width * 0.9
  const [x, k] = back ? [a, 1] : [b, -1]
  const w = Math.max(3, height * 0.07)
  const head = height * 0.2
  const inner = (
    <>
      <span className={`absolute inset-x-0 top-0 text-center ${state === 'right' ? 'animate-in fade-in zoom-in-75 duration-300' : ''}`} style={{ fontSize: font, color: dark || state === 'right' || state === 'wrong' ? c : undefined }}><span className={dark ? '' : state === 'given' ? 'text-[#1a5fa8] dark:text-[#8cc4ff]' : state === 'ask' ? 'text-slate-500 dark:text-slate-300' : 'dark:brightness-150'}>{state === 'ask' ? '?' : text}</span></span>
      <svg width={width} height={height} className={`absolute inset-0 overflow-visible ${dark ? '' : 'dark:brightness-150'}`} aria-hidden="true">
        <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${a} ${height - w}C${width * 0.24} ${y0 - height * 0.08} ${width * 0.76} ${y0 - height * 0.08} ${b} ${height - w}`} />
          <path d={`M${x + k * head * 1.15} ${height - w - head * 0.62}L${x} ${height - w}L${x - k * head * 0.2} ${height - w - head * 1.2}`} />
        </g>
      </svg>
    </>
  )
  const box = { left, top: 0, width, height: height - 2 }
  return onTap ? <button type="button" onClick={onTap} aria-label={name} className="absolute rounded-xl hover:bg-sky-500/15" style={box}>{inner}</button> : <span className="absolute" style={box}>{inner}</span>
}
