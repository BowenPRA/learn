// THE MARIMBA: sixteen wooden bars, low to high, numbered. Across a wide screen; on a phone they lie
// one under another. The notes of a tune are marked beside its bars in the order they are played.
//   given   the bars of the tune to copy; mine   the bars the student's tune plays
//   lit     the bar being struck; marks   the student's notes that are wrong (indexes)
import { t } from '../../../../components/scenes/kit.js'
import { VOICES } from './voices.js'

export default function Marimba({ box, given = [], mine = [], wrong = [], lit, onTap, lang }) {
  const upright = box.w < box.h * 1.05
  const step = (upright ? box.h : box.w) / 16
  const dot = Math.min(step * 0.82, upright ? 30 : box.h * 0.17, 46)
  // on a phone the circles stand left and right of the bars, inside the screen
  const deep = upright ? Math.min(box.w - 2 * dot * 1.22 - 12, Math.max(340, box.w * 0.62)) : Math.min(box.h * 0.56, 260)
  const note = (k, i, mineToo) => {
    const bad = wrong.includes(i)
    const back = mineToo ? (bad ? '#dc2626' : '#3d7a1c') : VOICES.marimba.hue
    return <span key={`${mineToo}${i}`} className={`flex shrink-0 items-center justify-center rounded-full font-black tabular-nums leading-none ${mineToo ? 'text-white animate-in zoom-in-50 duration-200' : 'text-[#1b1035]'}`} style={{ width: dot, height: dot, fontSize: dot * 0.56, background: back }}>{i + 1}</span>
  }
  return (
    <div dir="ltr" className={`relative flex select-none ${upright ? 'flex-col items-center' : 'items-stretch'}`} style={{ width: box.w, height: box.h }}>
      {Array.from({ length: 16 }, (_, i) => {
        const v = i + 1
        const long = deep * (1 - i * (upright ? 0.02 : 0.031))
        const on = lit === v
        const a = given.indexOf(v)
        const b = mine.indexOf(v)
        const bar = (
          <button type="button" data-bar={v} onClick={() => onTap?.(v)} disabled={!onTap} aria-label={t(lang, `Bar ${v}`, `Lame ${v}`, `קליד ${v}`)}
            className="relative flex shrink-0 items-center justify-center font-black tabular-nums leading-none text-white transition-[filter,transform] duration-100 active:brightness-125"
            style={{ ...(upright ? { height: step * 0.84, width: long } : { width: step * 0.86, height: long }), borderRadius: Math.min(9, step * 0.16), background: on ? 'linear-gradient(90deg,#ffe9b8,#ffd27a)' : upright ? 'linear-gradient(180deg,#a8552f,#7a3418)' : 'linear-gradient(90deg,#a8552f,#7a3418)', color: on ? '#4a1d08' : '#ffeedd', fontSize: Math.min(step * (upright ? 0.66 : 0.5), 30), boxShadow: on ? '0 0 26px #ffd27a' : 'inset 0 -3px 0 rgba(0,0,0,.35)', transform: on ? 'scale(1.04)' : undefined }}>
            {v}
            {!upright && <><span className="absolute left-1/2 top-[9%] h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-black/45" /><span className="absolute bottom-[9%] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-black/45" /></>}
          </button>
        )
        return (
          <span key={v} className={`flex items-center ${upright ? 'w-full justify-center' : 'flex-col justify-center'}`} style={{ [upright ? 'height' : 'width']: step, gap: dot * 0.22 }}>
            <span className="flex shrink-0 items-center justify-center" style={{ width: dot, height: dot }}>{a >= 0 && note(v, a, false)}</span>
            <span className="flex shrink-0 items-center justify-center" style={upright ? { width: deep } : { height: deep }}>{bar}</span>
            <span className="flex shrink-0 items-center justify-center" style={{ width: dot, height: dot }}>{b >= 0 && note(v, b, true)}</span>
          </span>
        )
      })}
    </div>
  )
}
