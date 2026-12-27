// The block of land on the page (paint.js draws it), and the three buttons that move it.
//
//   <Block box state shot look onEnd onTap clockRef />
//     state   what to show while nothing moves (planet.js)
//     shot    { id, from, to, move, ms, back } a new id runs it once; `back` runs it the other way
//     look    see paint.js, and `low`: pixels kept free at the foot
//   <Moves lang onMove busy />               Together · Apart · Past, with the deck's hands
import { useEffect, useRef, useState } from 'react'
import { hands } from '../../../../../../classroom/content/y7-science/U06_4/art.js'
import { quiet, rumble } from '../../../../../../classroom/content/y7-science/U06_4/rumble.js'
import { t } from '../../../../components/scenes/kit.js'
import { MOVE_WORDS, PRESS } from './controls.js'
import { mix } from './planet.js'
import { painter } from './paint.js'
import { sprite, whenReady } from './sprites.js'

const fine = () => Math.min(1.5, window.devicePixelRatio || 1)

export default function Block({ box, state, shot = null, look = {}, onEnd, onTap, clockRef, label, className = '' }) {
  const canvasRef = useRef(null)
  const [land] = useState(painter)
  const runRef = useRef(0) // the id of the shot that has been played
  const nowRef = useRef({})
  const [, again] = useState(0)
  const [paint] = useState(() => (p, more) => {
    const c = canvasRef.current, { box: b, look: l } = nowRef.current
    if (!c || !b) return
    const dpr = fine(), w = Math.round(b.w * dpr), h = Math.round(b.h * dpr)
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
    land.draw(c.getContext('2d'), b.w, b.h, p, { ...l, ...more, dpr })
    if (clockRef?.current) clockRef.current.textContent = Math.round(p.years)
  })
  useEffect(() => { nowRef.current = { state, look, box, onEnd } })
  useEffect(() => whenReady(() => again((k) => k + 1)), [])
  useEffect(() => { // still
    if (shot && shot.id !== runRef.current) return
    paint(mix(state, state, 1))
  })
  useEffect(() => { // moving, 30 pictures a second at most
    if (!shot || shot.id === runRef.current) return undefined
    let frame, last = 0, began = null
    const secs = (shot.ms || PRESS * 1000) / 1000
    if (!shot.back && !shot.quiet && shot.move === 'past') rumble(secs, 0.6)
    const step = (ms) => {
      began ??= ms
      const u = Math.min(1, (ms - began) / 1000 / secs)
      if (ms - last > 30 || u >= 1) { last = ms; paint(mix(shot.from, shot.to, shot.back ? 1 - u : u, shot.move), { time: (ms - began) / 1000, arrows: shot.back || u >= 1 ? null : shot.move }) }
      if (u < 1) frame = requestAnimationFrame(step)
      else { runRef.current = shot.id; nowRef.current.onEnd?.(shot) }
    }
    frame = requestAnimationFrame(step)
    return () => { cancelAnimationFrame(frame); quiet() }
  }, [shot?.id]) // eslint-disable-line react-hooks/exhaustive-deps -- one run for each new shot
  const tap = onTap ? (e) => { const r = canvasRef.current.getBoundingClientRect(); onTap(land.under(e.clientX - r.left, e.clientY - r.top, state)) } : undefined
  return <canvas ref={canvasRef} onClick={tap} role="img" aria-label={label} className={`absolute inset-0 h-full w-full ${onTap ? 'cursor-pointer' : ''} ${className}`} />
}

/** A small still picture of a state: the cards, and the film of the studio. */
export function Small({ state, w, h, sky = 0, className = '' }) {
  const canvas = useRef(null)
  const [, again] = useState(0)
  useEffect(() => { ['tree', 'pine'].forEach(sprite); return whenReady(() => again((k) => k + 1)) }, [])
  useEffect(() => {
    const c = canvas.current
    c.width = Math.round(w * 2); c.height = Math.round(h * 2)
    painter().draw(c.getContext('2d'), w, h, mix(state, state, 1), { dpr: 2, upright: true, sky })
  })
  return <canvas ref={canvas} aria-hidden="true" className={className} style={{ width: w, height: h }} />
}

/** Two hands, each one a plate, in a box of 400 × 200. */
export const Hands = ({ kind, className }) => <svg viewBox="-200 -124 400 226" className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: hands(kind, 0, 0, 1) }} />

/** `column`: one under the other (a phone on its side). `lit`: only this one is orange. */
export function Moves({ lang, onMove, busy, column = false, size, tried = [] }) {
  return (
    <div className={`flex justify-center gap-2 sm:gap-4 ${column ? 'flex-col !gap-1.5' : ''}`}>
      {['together', 'apart', 'past'].map((k) => {
        const words = t(lang, ...MOVE_WORDS[k])
        return (
          <button key={k} type="button" data-move={k} disabled={busy} onClick={() => onMove(k)}
            className={`flex flex-col items-center justify-center rounded-2xl border-[3px] border-b-[7px] border-[#9a470b] bg-white px-1.5 text-slate-900 shadow-xl transition-all active:translate-y-[3px] active:border-b-[3px] disabled:pointer-events-none ${busy ? 'opacity-60' : ''} ${tried.includes(k) ? '!border-slate-300 !text-slate-400' : ''} ${column ? '!flex-row gap-1.5 !border-b-[5px]' : ''}`}
            style={{ width: size.w, height: size.h }}>
            <Hands kind={k} className={column ? 'h-[80%] w-[46%] shrink-0' : 'min-h-0 w-full flex-1'} />
            <span dir={lang === 'he' ? 'rtl' : undefined} className={`font-black leading-none ${column ? 'text-[13px]' : 'pb-1.5 text-base sm:text-xl'}`}>{words}</span>
          </button>
        )
      })}
    </div>
  )
}

/** The years gone by, on the picture. */
export const Clock = ({ lang, clockRef, className = '', style }) => (
  <div dir={lang === 'he' ? 'rtl' : 'ltr'} className={`pointer-events-none absolute flex items-baseline gap-2 whitespace-nowrap font-black text-white ${className}`} style={{ textShadow: '0 2px 12px rgba(0,0,0,.8)', ...style }}>
    <span ref={clockRef} className="text-4xl tabular-nums sm:text-6xl short:!text-3xl">0</span>
    <span className="text-base sm:text-2xl short:!text-sm">{t(lang, 'million years', 'millions d’années', 'מיליון שנה')}</span>
  </div>
)
