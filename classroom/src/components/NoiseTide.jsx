import { useEffect, useRef } from 'react'
import { isOn, useNoise } from '../lib/noise/noise.js'

// The class noise tide (Mr Bowen, 25 December 2026): blue water along the bottom of the
// slide. Its height is the class over the last while, and the waves on top are the sound at
// this moment (lib/noise/meter.js says how each is measured). Always blue: height and waves
// say how loud it is, never a warning colour.
//
// How big the waves can get also depends on how deep the water is, as it does in the sea. So
// Mr Bowen's voice over a silent class only ruffles a thin line of water, and big waves
// need a loud class.

// In hundredths of the slide's height.
const CALM = 1.3 // the thin line always there while it is on
const RISE = 21
const STRIP = 28 // the canvas

// On a light slide the water is multiplied into it: white turns pale blue and dark words stay
// as dark as they were. On a full-colour or dark slide that would not show, so there it is a
// thin wash of light over it.
const LIGHT = { back: 'rgb(218,237,250)', front: 'rgb(181,219,245)', line: 'rgb(104,176,226)' }
const DEEP = { back: 'rgba(186,226,255,0.13)', front: 'rgba(186,226,255,0.24)', line: 'rgba(226,244,255,0.75)' }

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function NoiseTide({ noise, deep = false }) {
  const { status } = useNoise(noise)
  if (!isOn(status)) return null
  return <Water key={deep ? 'deep' : 'light'} live={noise.live} deep={deep} />
}

function Water({ live, deep }) {
  const box = useRef(null)
  const sheet = useRef(null)

  useEffect(() => {
    const canvas = sheet.current
    const ctx = canvas.getContext('2d')
    const ink = deep ? DEEP : LIGHT
    const still = reduced()
    let w = 0
    let h = 0
    const size = () => {
      w = canvas.width = Math.max(1, box.current.clientWidth)
      h = canvas.height = Math.max(1, box.current.clientHeight)
    }
    size()
    const watch = new ResizeObserver(size)
    watch.observe(box.current)

    let depth = 0
    let chop = 0
    // How far each wave has travelled. Added to on every frame, so a wave speeds up and
    // slows down without jumping.
    const at = [0, 1, 2, 3]
    let last = performance.now()
    let frame

    // The surface at x, in pixels up from the still water. `u` is a hundredth of the slide.
    const surface = (x, u, shift) => {
      const s = x / u
      const deepness = 0.22 + 0.78 * depth
      return u * (
        0.22 * Math.sin(s / 13 + at[0] + shift)
        + chop * deepness * (
          1.25 * Math.sin(s / 6.3 - at[1] + shift * 1.7)
          + 0.75 * Math.sin(s / 3.1 + at[2] + shift * 2.3)
          // Narrow tops and wide hollows, as on choppy water.
          + 0.8 * (0.6 - Math.abs(Math.sin(s / 3.7 - at[3] + shift)))
        )
      )
    }
    const trace = (u, level, shift) => {
      const step = Math.max(4, w / 240)
      ctx.beginPath()
      ctx.moveTo(-4, h - level - surface(-4, u, shift))
      for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, h - level - surface(x, u, shift))
    }
    const fill = (colour) => {
      ctx.lineTo(w + 8, h + 4)
      ctx.lineTo(-4, h + 4)
      ctx.closePath()
      ctx.fillStyle = colour
      ctx.fill()
    }
    const draw = () => {
      const u = h / STRIP
      const level = u * (CALM + RISE * depth)
      ctx.clearRect(0, 0, w, h)
      trace(u, level + u * (0.35 + 0.9 * chop * depth), 2.1)
      fill(ink.back)
      if (deep) {
        trace(u, level, 0)
        fill(ink.front)
      } else {
        // The front water covers the back, so the two never darken each other.
        ctx.globalCompositeOperation = 'destination-out'
        trace(u, level, 0)
        fill('#000')
        ctx.globalCompositeOperation = 'source-over'
        trace(u, level, 0)
        fill(ink.front)
      }
      trace(u, level, 0)
      ctx.lineWidth = Math.max(1.5, u * 0.3)
      ctx.strokeStyle = ink.line
      ctx.stroke()
    }

    const step = (t) => {
      frame = requestAnimationFrame(step)
      const ms = t - last
      if (ms < (still ? 480 : 30)) return
      last = t
      const s = Math.min(0.25, ms / 1000)
      // The water moves like water: the height takes a second or two to follow.
      depth += (live.depth - depth) * (1 - Math.exp(-s / 1.4))
      if (!still) {
        chop += (live.chop - chop) * (1 - Math.exp(-s / (live.chop > chop ? 0.12 : 0.35)))
        at[0] += s * 0.45
        at[1] += s * (0.8 + 1.5 * chop)
        at[2] += s * (1.3 + 2.4 * chop)
        at[3] += s * (1.1 + 2.0 * chop)
      }
      box.current.dataset.depth = depth.toFixed(2)
      box.current.dataset.chop = chop.toFixed(2)
      draw()
    }
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
    }
  }, [live, deep])

  return (
    <div ref={box} aria-hidden="true" data-noise-tide
      className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden animate-in fade-in duration-1000"
      style={{ height: `${STRIP}%` }}>
      <canvas ref={sheet} className="block h-full w-full" />
    </div>
  )
}
