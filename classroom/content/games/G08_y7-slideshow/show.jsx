// content/games/G08_y7-slideshow/show.jsx
// The Year 7 Quarter 2 slideshow for the classroom TV, staff only: a welcome card for
// the families, then each section's title card and its photos, crossfading with a slow
// zoom, round and round. Move the mouse for the controls (back, pause, next, hide this
// photo, full screen, exit); the keys are ← → Space F H.
//
// A photo hidden here (a child who should not be on screen, say) stays hidden in this
// browser until Show hidden. The photos come from the private bucket (show.js).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Eye, EyeOff, LogOut, Pause, Play } from 'lucide-react'
import { supabase } from '../../../../src/lib/supabase.js'
import { DEMO } from '../../../../src/lib/api.js'
import { useWakeLock } from '../../../src/lib/remote/phone.js'
import { BASE_CSS, Backdrop } from '../G06_guess-the-teacher/look.jsx'
import { BUCKET, DEMO_SHOW, FOLDER, HIDDEN_KEY, TIMES, WELCOME } from './show.js'

const CSS = `
.gt.ss { position: absolute; inset: 0; background: #0A1533; color: #fff; font-size: clamp(13px, 1.1vw, 34px); cursor: none }
.gt.ss.awake { cursor: default }
.ss-layer { position: absolute; inset: 0; overflow: hidden }
.ss-layer.in { animation: ss-in ${TIMES.fade}ms ease both }
@keyframes ss-in { from { opacity: 0 } to { opacity: 1 } }

/* A photo: the same picture blurred behind fills the screen; the photo itself whole, on top. */
.ss-blur { position: absolute; inset: -6%; background-size: cover; background-position: center; filter: blur(36px) brightness(.5) saturate(1.2); transform: scale(1.08) }
.ss-photo { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 3.2% 4% 6.4% }
.ss-photo img, .ss-photo .ss-fake { max-width: 100%; max-height: 100%; border-radius: .7em; box-shadow: 0 1.6em 4em rgba(0,0,0,.45);
  animation: var(--kb) ${TIMES.photo + TIMES.fade * 2}ms linear both; transform-origin: var(--kb-at, 50% 50%) }
@keyframes ss-zoom-in { from { transform: scale(1) } to { transform: scale(1.06) } }
@keyframes ss-zoom-out { from { transform: scale(1.06) } to { transform: scale(1) } }
@keyframes ss-drift { from { transform: scale(1.04) translateX(-1.2%) } to { transform: scale(1.04) translateX(1.2%) } }
.ss-photo img { display: block }
.ss-fake { aspect-ratio: var(--ratio); height: 100%; display: flex; align-items: center; justify-content: center; font-size: 3em; font-weight: 800; color: rgba(255,255,255,.85) }
.ss-tag { position: absolute; left: 2.2%; bottom: 2.4%; display: inline-flex; align-items: center; gap: .7em; font-size: 1.05em; font-weight: 700;
  background: rgba(10,21,51,.62); backdrop-filter: blur(8px); border-radius: 999px; padding: .45em 1.2em .45em .55em }
.ss-tag img { height: 1.9em; display: block; background: #fff; border-radius: 999px; padding: .25em .6em }
.ss-tag span { color: #FFC857; font-weight: 600 }

/* A section's title card. */
.ss-section { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: .6em; padding: 0 8% }
.ss-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(14,42,92,.55), rgba(10,21,51,.9)) }
.ss-section > * { position: relative }
.ss-section .ss-when { font-size: 1.15em; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #FFC857 }
.ss-section h2 { margin: 0; font-size: 5.2em; line-height: 1.02; font-weight: 800; letter-spacing: -.01em; text-wrap: balance; animation: ss-rise 1.4s cubic-bezier(.2,.8,.2,1) both }
.ss-section .ss-rule { width: 5em; height: .3em; border-radius: 999px; background: #FFC857; animation: ss-grow 1.2s .3s cubic-bezier(.2,.8,.2,1) both }
@keyframes ss-rise { from { opacity: 0; transform: translateY(.5em) } to { opacity: 1; transform: none } }
@keyframes ss-grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }

/* The welcome card, in the PRA look. */
.ss-welcome { position: absolute; inset: 0; color: var(--ink); background: var(--blue-pale) }
.ss-wgrid { position: absolute; inset: 0; display: grid; grid-template-columns: minmax(0, 55fr) minmax(0, 45fr); align-items: center; gap: 3%; padding: 0 5% 0 6% }
.ss-wtext { display: flex; flex-direction: column; align-items: flex-start; gap: 1em }
.ss-wtext .ss-logo { height: 3.6em; display: block }
.ss-wtext .gt-eyebrow { font-size: 1em }
.ss-wtext h1 { margin: 0; font-size: 4.6em; line-height: 1.02; font-weight: 800; color: var(--blue-ink); letter-spacing: -.015em; text-wrap: balance }
.ss-wtext .ss-line { margin: 0; font-size: 1.6em; line-height: 1.35; color: var(--ink); max-width: 26em; text-wrap: pretty }
.ss-wtext .ss-other { margin: 0; font-size: 1.12em; line-height: 1.45; max-width: 36em; color: var(--ink-soft) }
.ss-wtext .ss-other b { display: inline-block; min-width: 2em; font-size: .8em; font-weight: 800; color: var(--blue-deep) }
.ss-wtext .ss-from { margin-top: .4em; font-size: 1.25em; font-weight: 700; color: var(--green-deep) }
.ss-stack { position: relative; height: 72%; }
.ss-polaroid { position: absolute; width: 58%; background: #fff; padding: .7em .7em 2.4em; border-radius: .4em; box-shadow: var(--shadow-pop); animation: ss-drop 1.2s cubic-bezier(.2,.8,.2,1) both }
.ss-polaroid > div { aspect-ratio: 4 / 3; background-size: cover; background-position: center; border-radius: .2em; background-color: var(--blue-tint) }
.ss-polaroid:nth-child(1) { left: 0; top: 4%; transform: rotate(-6deg); animation-delay: .2s }
.ss-polaroid:nth-child(2) { right: 0; top: 0; transform: rotate(5deg); animation-delay: .5s }
.ss-polaroid:nth-child(3) { left: 20%; bottom: 0; transform: rotate(-1.5deg); animation-delay: .8s }
@keyframes ss-drop { from { opacity: 0; translate: 0 -1.2em } to { opacity: 1; translate: 0 0 } }

/* The controls, while the mouse moves. */
.ss-bar { position: absolute; left: 50%; bottom: 2.2%; translate: -50% 0; z-index: 5; display: flex; align-items: center; gap: .5em; padding: .45em;
  background: rgba(255,255,255,.96); color: var(--blue-ink); border-radius: 999px; box-shadow: var(--shadow-pop); transition: opacity .3s, translate .3s }
.gt.ss:not(.awake) .ss-bar { opacity: 0; translate: -50% 1em; pointer-events: none }
.ss-bar button { display: inline-flex; align-items: center; gap: .45em; font: inherit; font-size: .9em; font-weight: 700; color: inherit; background: none; border: 0; border-radius: 999px; padding: .55em .8em; cursor: pointer }
.ss-bar button:hover { background: var(--blue-pale) }
.ss-bar button svg { width: 1.25em; height: 1.25em }
.ss-bar .ss-count { font-size: .85em; font-weight: 700; color: var(--ink-soft); padding: 0 .6em; font-variant-numeric: tabular-nums }
.ss-bar i { width: 1px; align-self: stretch; margin: .3em .1em; background: var(--line) }
.ss-paused { position: absolute; top: 2.2%; right: 2%; z-index: 5; font-size: .95em; font-weight: 700; background: rgba(10,21,51,.7); border-radius: 999px; padding: .4em 1em }
.ss-note { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1em; text-align: center; padding: 0 10%; font-size: 1.5em }
.ss-note button { font: inherit; font-size: .8em; font-weight: 700; color: var(--blue-ink); background: #fff; border: 0; border-radius: 999px; padding: .6em 1.4em; cursor: pointer }
.ss-note small { font-size: .65em; color: rgba(255,255,255,.6) }
`

const KB = ['ss-zoom-in', 'ss-drift', 'ss-zoom-out', 'ss-zoom-in']
const KB_AT = ['50% 40%', '50% 50%', '50% 50%', '30% 60%']
const DEMO_HUES = [212, 28, 140, 270, 350, 190, 50]
const logo = () => `${import.meta.env.BASE_URL}logo.png`

/** The show with a signed link on every photo: { show } | { error } | null while loading. */
function useShow() {
  const [got, setGot] = useState(null)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    let dead = false
    const load = async () => {
      if (DEMO || !supabase) return { ...DEMO_SHOW, demo: true }
      const store = supabase.storage.from(BUCKET)
      const { data, error } = await store.download(`${FOLDER}/show.json`)
      if (error) throw error
      const show = JSON.parse(await data.text())
      const paths = show.sections.flatMap((s) => s.photos.map((p) => `${FOLDER}/${p.file}`))
      // Twelve hours: the TV can stay open all afternoon. Reload the page after that.
      const { data: signed, error: e2 } = await store.createSignedUrls(paths, 12 * 3600)
      if (e2) throw e2
      const url = new Map(signed.filter((s) => s.signedUrl).map((s) => [s.path, s.signedUrl]))
      return {
        ...show,
        sections: show.sections.map((s) => ({ ...s, photos: s.photos.map((p) => ({ ...p, url: url.get(`${FOLDER}/${p.file}`) })).filter((p) => p.url) })),
      }
    }
    load().then((show) => { if (!dead) setGot({ show }) }, (e) => { if (!dead) setGot({ error: e?.message || String(e) }) })
    return () => { dead = true }
  }, [tries])
  return [got, () => { setGot(null); setTries((t) => t + 1) }]
}

function useHidden() {
  const [hidden, setHidden] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(HIDDEN_KEY) || '[]')) } catch { return new Set() }
  })
  const save = (next) => {
    setHidden(next)
    try { localStorage.setItem(HIDDEN_KEY, JSON.stringify([...next])) } catch { /* private mode: this visit only */ }
  }
  return [hidden, (file) => save(new Set([...hidden, file])), () => save(new Set())]
}

/** The cards in order: the welcome, then each section's title and its photos. */
function buildSteps(show, hidden) {
  const steps = [{ id: 'welcome', kind: 'welcome' }]
  let n = 0
  show.sections.forEach((s, si) => {
    const photos = s.photos.filter((p) => !hidden.has(p.file))
    if (!photos.length) return
    steps.push({ id: `section:${si}`, kind: 'section', section: s, cover: photos[0] })
    photos.forEach((p) => { steps.push({ id: `photo:${p.file}`, kind: 'photo', section: s, photo: p, n }); n += 1 })
  })
  return steps
}

function useFullscreen() {
  const [on, setOn] = useState(() => Boolean(document.fullscreenElement))
  useEffect(() => {
    const onChange = () => setOn(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])
  const toggle = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])
  return [on, toggle]
}

export function Slideshow({ onExit }) {
  const [got, retry] = useShow()
  return (
    <div className="gt ss awake">
      <style>{BASE_CSS + CSS}</style>
      {!got && <div className="ss-note">Loading the photos…</div>}
      {got?.error && (
        <div className="ss-note">
          <div>The photos did not load.</div>
          <small>{got.error}</small>
          <button type="button" onClick={retry}>Try again</button>
        </div>
      )}
      {got?.show && <Player show={got.show} onExit={onExit} />}
    </div>
  )
}

function Player({ show, onExit }) {
  const [hidden, hide, unhideAll] = useHidden()
  const steps = useMemo(() => buildSteps(show, hidden), [show, hidden])
  const byId = useMemo(() => new Map(steps.map((s) => [s.id, s])), [steps])
  const [layers, setLayers] = useState([{ key: 0, id: 'welcome' }])
  const cur = layers[layers.length - 1]
  const [paused, setPaused] = useState(false)
  const [awake, setAwake] = useState(true)
  const [, toggleFull] = useFullscreen()
  const keyRef = useRef(1)
  const rootRef = useRef(null)
  useWakeLock(true)

  // From the card on screen, `dir` steps on (or back), round the loop. A card just
  // hidden is gone from `steps`; `from` says where it was.
  const go = useCallback((dir, from = cur.id) => {
    let i = steps.findIndex((s) => s.id === from)
    if (i < 0) i = 0
    const next = steps[(i + dir + steps.length) % steps.length]
    if (!next) return
    keyRef.current += 1
    setLayers((l) => [...l.slice(-1), { key: keyRef.current, id: next.id }])
  }, [steps, cur.id])

  const step = byId.get(cur.id)
  const wait = step?.kind === 'welcome' ? TIMES.welcome : step?.kind === 'section' ? TIMES.section : TIMES.photo
  useEffect(() => {
    if (paused) return undefined
    const t = setTimeout(() => go(1), wait)
    return () => clearTimeout(t)
  }, [paused, go, wait, cur.key])

  // The next two photos load while this one shows.
  useEffect(() => {
    const i = steps.findIndex((s) => s.id === cur.id)
    for (let k = 1; k <= 3; k += 1) {
      const s = steps[(i + k) % steps.length]
      if (s?.photo?.url) { const im = new Image(); im.src = s.photo.url }
    }
  }, [cur.id, steps])

  const hideThis = useCallback(() => {
    if (step?.kind !== 'photo') return
    // Step on first, while the photo is still in the list, then hide it.
    const i = steps.findIndex((s) => s.id === cur.id)
    const next = steps[(i + 1) % steps.length]
    keyRef.current += 1
    setLayers([{ key: keyRef.current, id: next.id === cur.id ? 'welcome' : next.id }])
    hide(step.photo.file)
  }, [step, steps, cur.id, hide])

  // The controls show while the mouse moves, and go after three seconds.
  useEffect(() => {
    let t = setTimeout(() => setAwake(false), 3000)
    const poke = () => { setAwake(true); clearTimeout(t); t = setTimeout(() => setAwake(false), 3000) }
    window.addEventListener('mousemove', poke)
    window.addEventListener('touchstart', poke)
    return () => { clearTimeout(t); window.removeEventListener('mousemove', poke); window.removeEventListener('touchstart', poke) }
  }, [])
  useEffect(() => { rootRef.current?.parentElement?.classList.toggle('awake', awake) }, [awake])

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1)
      else if (e.key === ' ') setPaused((p) => !p)
      else if (e.key === 'f' || e.key === 'F') toggleFull()
      else if (e.key === 'h' || e.key === 'H') hideThis()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, toggleFull, hideThis])

  const photos = steps.filter((s) => s.kind === 'photo').length
  const at = step?.kind === 'photo' ? step.n + 1 : null

  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0 }}>
      {layers.map((l, i) => {
        const s = byId.get(l.id)
        if (!s) return null
        return (
          <div key={l.key} className={`ss-layer${i === layers.length - 1 && l.key > 0 ? ' in' : ''}`}>
            {s.kind === 'welcome' && <Welcome show={show} />}
            {s.kind === 'section' && <Section step={s} />}
            {s.kind === 'photo' && <Photo step={s} title={show.title} />}
          </div>
        )
      })}
      {paused && <div className="ss-paused">Paused · Space to play</div>}
      <div className="ss-bar">
        <button type="button" onClick={() => go(-1)} title="Back (←)" aria-label="Back"><ChevronLeft /></button>
        <button type="button" onClick={() => setPaused((p) => !p)} title="Pause or play (Space)">{paused ? <Play /> : <Pause />}{paused ? 'Play' : 'Pause'}</button>
        <button type="button" onClick={() => go(1)} title="Next (→)" aria-label="Next"><ChevronRight /></button>
        <span className="ss-count">{at ? `${at} / ${photos}` : `${photos} photos`}</span>
        <i />
        {step?.kind === 'photo' && <button type="button" onClick={hideThis} title="Take this photo out of the show, on this computer (H)"><EyeOff />Hide this photo</button>}
        {hidden.size > 0 && <button type="button" onClick={unhideAll} title="Put every hidden photo back"><Eye />Show hidden ({hidden.size})</button>}
        <button type="button" onClick={toggleFull} title="Full screen (F)" aria-label="Full screen"><Expand /></button>
        {onExit && <button type="button" onClick={onExit} title="Back to PRA Learn" aria-label="Back to PRA Learn"><LogOut /></button>}
      </div>
    </div>
  )
}

function Picture({ photo, className = '', style }) {
  if (photo.url) return <img src={photo.url} alt="" className={className} style={style} draggable={false} />
  const hue = DEMO_HUES[Number(photo.file.replace(/\D/g, '')) % DEMO_HUES.length]
  return (
    <div className={`ss-fake ${className}`} style={{ ...style, '--ratio': `${photo.w} / ${photo.h}`, background: `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${hue + 40} 70% 35%))` }}>
      {photo.file}
    </div>
  )
}

const backdrop = (photo) => (photo.url ? { backgroundImage: `url("${photo.url}")` } : { background: `hsl(${DEMO_HUES[Number(photo.file.replace(/\D/g, '')) % DEMO_HUES.length]} 50% 30%)` })

function Photo({ step, title }) {
  const k = step.n % KB.length
  return (
    <>
      <div className="ss-blur" style={backdrop(step.photo)} />
      <div className="ss-photo">
        <Picture photo={step.photo} style={{ '--kb': KB[k], '--kb-at': KB_AT[k] }} />
      </div>
      <div className="ss-tag">
        <img src={logo()} alt="Palm River Academy" />
        {step.section.title}
        <span>{title}</span>
      </div>
    </>
  )
}

function Section({ step }) {
  return (
    <>
      <div className="ss-blur" style={backdrop(step.cover)} />
      <div className="ss-section">
        <div className="ss-when">{step.section.when}</div>
        <h2>{step.section.title}</h2>
        <div className="ss-rule" />
      </div>
    </>
  )
}

function Welcome({ show }) {
  const all = show.sections.flatMap((s) => s.photos)
  const picked = (show.cover || []).map((f) => all.find((p) => p.file === f)).filter(Boolean)
  const cover = (picked.length >= 3 ? picked : show.sections.map((s) => s.photos[0]).filter(Boolean)).slice(0, 3)
  return (
    <div className="ss-welcome">
      <Backdrop />
      <div className="ss-wgrid">
        <div className="ss-wtext">
          <img className="ss-logo" src={logo()} alt="Palm River Academy" />
          <span className="gt-eyebrow sun">{WELCOME.eyebrow}</span>
          <h1>{WELCOME.title}</h1>
          <p className="ss-line">{WELCOME.line}</p>
          <p className="ss-other gt-vn"><b>VN</b>{WELCOME.vn}</p>
          <p className="ss-other"><b>FR</b>{WELCOME.fr}</p>
          <div className="ss-from">{WELCOME.from}</div>
        </div>
        <div className="ss-stack">
          {cover.map((p) => (
            <div key={p.file} className="ss-polaroid"><div style={backdrop(p)} /></div>
          ))}
        </div>
      </div>
    </div>
  )
}
