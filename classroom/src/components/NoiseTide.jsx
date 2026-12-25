import { useEffect, useRef } from 'react'
import { isOn, useNoise } from '../lib/noise/noise.js'

// The class noise tide (Mr Bowen, 25 December 2026): blue water in the slide's background. Its
// height is the class over the last while, and the waves on top are the sound at this moment
// (lib/noise/meter.js says how each is measured). Blue, and orange once the class is too noisy.
//
// It is BEHIND the slide: "we don't want it to impede my students' ability to write certain
// things" (Mr Bowen, the same day). Deck.jsx puts it under the slide's boxes, notes and
// pictures, and index.css keeps it off the words between them.
//
// A slide whose picture or activity fills the whole page (`low`) would hide it, so there the
// page stops a little short and the water has that strip to itself.
//
// How big the waves can get also depends on how deep the water is, as it does in the sea. So
// Mr Bowen's voice over a silent class only ruffles a thin line of water, and big waves
// need a loud class.

// In hundredths of the slide's height.
const CALM = 1.6 // the thin line always there while it is on
const RISE = 30
const LOW_RISE = 4
/** The strip a full-page slide leaves for the water. */
export const LOW_STRIP = 6
const STRIP = 38 // the canvas

// [red, green, blue, opacity], quiet and too noisy: the colours in between are mixed. Pale enough
// that a word on them would still read. On a full-colour or dark slide the blue is a thin wash of
// light; the orange is nearly solid there, because orange through blue is only grey.
const LIGHT = {
  back: [[223, 239, 251, 1], [255, 233, 211, 1]],
  top: [[201, 229, 248, 1], [255, 210, 163, 1]],
  foot: [[169, 213, 243, 1], [252, 176, 104, 1]],
  line: [[125, 191, 233, 1], [240, 138, 44, 1]],
}
const DEEP = {
  back: [[186, 226, 255, 0.12], [255, 176, 104, 0.3]],
  top: [[186, 226, 255, 0.2], [250, 160, 78, 0.93]],
  foot: [[186, 226, 255, 0.32], [236, 124, 34, 0.96]],
  line: [[226, 244, 255, 0.7], [255, 214, 170, 0.95]],
}
const mix = ([a, b], k) => {
  const [r, g, u, o] = a.map((x, i) => x + (b[i] - x) * k)
  return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(u)},${o.toFixed(3)})`
}

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function NoiseTide({ noise, deep = false, low = false }) {
  const { status } = useNoise(noise)
  return isOn(status) ? <Water live={noise.live} deep={deep} low={low} /> : null
}

function Water({ live, deep, low }) {
  const box = useRef(null)
  const sheet = useRef(null)
  // Read on every frame: the water keeps its level when the slide changes colour.
  const page = useRef({ ink: LIGHT, rise: RISE })
  useEffect(() => { page.current = { ink: deep ? DEEP : LIGHT, rise: low ? LOW_RISE : RISE } }, [deep, low])

  useEffect(() => {
    const canvas = sheet.current
    const ctx = canvas.getContext('2d')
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
    let heat = 0 // 0 blue, 1 orange
    let rise = page.current.rise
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
      const level = u * (CALM + rise * depth)
      const { back, top, foot, line } = page.current.ink
      ctx.clearRect(0, 0, w, h)
      // The far water, seen only above the near water: where they meet, the near one replaces it.
      trace(u, level + u * (0.4 + 1.1 * chop * depth), 2.1)
      fill(mix(back, heat))
      ctx.globalCompositeOperation = 'destination-out'
      trace(u, level, 0)
      fill('#000')
      ctx.globalCompositeOperation = 'source-over'
      const deeper = ctx.createLinearGradient(0, h - level, 0, h)
      deeper.addColorStop(0, mix(top, heat))
      deeper.addColorStop(1, mix(foot, heat))
      trace(u, level, 0)
      fill(deeper)
      trace(u, level, 0)
      ctx.lineWidth = Math.max(1.5, u * 0.3)
      ctx.strokeStyle = mix(line, heat)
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
      heat += ((live.loud ? 1 : 0) - heat) * (1 - Math.exp(-s / 1.2))
      rise += (page.current.rise - rise) * (1 - Math.exp(-s / 0.4))
      if (!still) {
        chop += (live.chop - chop) * (1 - Math.exp(-s / (live.chop > chop ? 0.12 : 0.35)))
        at[0] += s * 0.45
        at[1] += s * (0.8 + 1.5 * chop)
        at[2] += s * (1.3 + 2.4 * chop)
        at[3] += s * (1.1 + 2.0 * chop)
      }
      box.current.dataset.depth = depth.toFixed(2)
      box.current.dataset.chop = chop.toFixed(2)
      box.current.dataset.heat = heat.toFixed(2)
      draw()
    }
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
    }
  }, [live])

  return (
    <div ref={box} aria-hidden="true" data-noise-tide
      className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden animate-in fade-in duration-1000"
      style={{ height: `${STRIP}%` }}>
      <canvas ref={sheet} className="block h-full w-full" />
    </div>
  )
}
