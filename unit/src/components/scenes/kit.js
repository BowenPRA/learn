// The small logic behind the scene screens (kit.jsx has the pieces that draw).
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { tr } from '../../utils/lang.js'
import { load, stopAll } from '../../utils/soundDesk.js'

// French keeps its ? ! : ; and « » on the same line as their word, and "A-t-on" in one piece.
const french = (s) => (typeof s === 'string' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/-t-/g, '\u2011t\u2011') : s)
// A sum or a distance inside a Hebrew sentence reads left to right, in one piece.
const hebrew = (s) => (typeof s === 'string' ? s.replace(/\d[\d.,]*(?:\s*(?:[×=]|m(?![a-z]))(?:\s*\d[\d.,]*)?)+/g, (m) => { const end = /[.,\s]*$/.exec(m)[0]; return `\u2066${m.slice(0, m.length - end.length)}\u2069${end}` }) : s)
/** One string in the screen's language: English, French, Hebrew (no Vietnamese in these units). */
export const t = (lang, en, fr, he) => tr(lang, en, null, french(fr), hebrew(he))
/** The same from a triple [English, French, Hebrew]. */
export const pick3 = (lang, three) => t(lang, three[0], three[1], three[2])

export const FONT = "'Segoe UI', Inter, system-ui, sans-serif"
export const INK = '#1f2937'
export const GREEN = '#3d7a1c' // the answer, and nothing else
export const ORANGE = '#c25e12' // the button to press next
export const BLUE = '#1a5fa8'
export const AIR = '#5f7f96'

// The wave a student shapes (WaveBoard.jsx): how tall each level is, as part of the space above
// the middle line, and how many waves each level draws.
export const HEIGHTS = [0.16, 0.34, 0.52, 0.74, 0.96]
export const COUNTS = [2, 3, 4, 6, 8]

/** Props for SVG text: Hebrew runs right to left and keeps the edge it has in English. */
export function svgText(lang, anchor = 'start') {
  if (lang !== 'he') return { textAnchor: anchor }
  return { textAnchor: { start: 'end', middle: 'middle', end: 'start' }[anchor], direction: 'rtl' }
}
/** A font size at which `text` fits `width`, never bigger than `max`. */
export const fit = (text, width, max, k = 0.58) => Math.min(max, Math.floor(width / (Math.max(1, [...String(text)].length) * k)))

/** The size of a box in pixels, measured, so a picture can be laid out for it. */
export function useBox() {
  const ref = useRef(null)
  const [box, setBox] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const read = () => setBox((b) => (b && b.w === el.clientWidth && b.h === el.clientHeight ? b : { w: el.clientWidth, h: el.clientHeight }))
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return [ref, box]
}

/**
 * The drawing units for a box: a wide one is `tall` units high, an upright one (a phone) is
 * `wide` units across, so lines and words keep their size and the picture uses all the room.
 */
export function unitsFor(box, { tall = 600, wide = 720 } = {}) {
  const upright = box.w < box.h * 1.05
  return upright ? { W: wide, H: Math.round((wide * box.h) / box.w), upright } : { W: Math.round((tall * box.w) / box.h), H: tall, upright }
}

/** Where a photo lies when it covers a box, keeping the point (fx, fy) of it in view: pixels. */
export function coverBox(natural, box, fx = 0.5, fy = 0.5) {
  const k = Math.max(box.w / natural.w, box.h / natural.h)
  const w = natural.w * k
  const h = natural.h * k
  const keep = (over, size, f) => Math.min(0, Math.max(over, size / 2 - f * (size - over)))
  return { x: keep(box.w - w, box.w, fx), y: keep(box.h - h, box.h, fy), w, h }
}

/** What the player gives a scene: where Back and Continue go, and what earlier scenes kept. */
export const SceneNav = createContext({ back: null, next: null, last: false, notes: {}, keep: () => {} })
export const useScene = () => useContext(SceneNav)

/** The recordings a screen needs, fetched as it opens. Everything stops when it closes. */
export function useSounds(urls) {
  const [got, setGot] = useState({})
  const list = JSON.stringify(urls)
  useEffect(() => {
    let alive = true
    for (const [k, url] of Object.entries(JSON.parse(list))) load(url).then((b) => alive && setGot((g) => ({ ...g, [k]: b }))).catch(() => {})
    return () => { alive = false; stopAll() }
  }, [list])
  return got
}

/** Timers that are gone when the screen is. `later(ms, f)`, `clear()`. */
export function useLater() {
  const ref = useRef([])
  const [api] = useState(() => ({
    later: (ms, f) => { ref.current.push(setTimeout(f, ms)) },
    clear: () => { ref.current.forEach(clearTimeout); ref.current = [] },
  }))
  useEffect(() => api.clear, [api])
  return api
}

/** Run `draw(seconds since it opened)` on every frame while the screen is open. */
export function useFrames(draw) {
  const now = useRef(draw)
  useEffect(() => { now.current = draw })
  useEffect(() => {
    let id
    const t0 = performance.now()
    const step = () => { now.current((performance.now() - t0) / 1000); id = requestAnimationFrame(step) }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [])
}
