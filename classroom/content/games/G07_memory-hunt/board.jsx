// content/games/G07_memory-hunt/board.jsx
// Memory Hunt on the lobby TV, staff only: the start QR families scan to join,
// a live leaderboard (each family's animal, a dot for every memory it has found,
// its points, a trophy when its book is complete), what was just found, and the
// jury's count for the murder mystery's alibi. The buttons along the top open
// Edit memories (editor.jsx), Print the signs (signs.jsx) and New hunt.
//
// The phones report over the hunt's realtime channel (hunt.js TOPIC): who they
// are, what they found, their points and their vote. This screen keeps the
// leaderboard in this browser for the round, so a reload carries on, and asks
// every phone to report again when it opens.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Expand, LogOut, Pencil, Printer, RotateCcw } from 'lucide-react'
import { openBus } from '../../../src/lib/remote/bus.js'
import { QrCode } from '../../../src/lib/remote/QrCode.jsx'
import { Avatar, BASE_CSS, Backdrop, Confetti } from '../G06_guess-the-teacher/look.jsx'
import { cleanName } from '../G06_guess-the-teacher/protocol.js'
import { isRude } from '../G06_guess-the-teacher/words.js'
import { HuntEditor } from './editor.jsx'
import { HuntSigns } from './signs.jsx'
import { SHORT_ADDRESS, TOPIC, huntUrl, newRound, playable, smaller } from './hunt.js'
import { loadHunt, saveHunt } from './store.js'

const BOARD_KEY = 'learn:hunt:board'
const TOAST_MS = 4200

const BOARD_CSS = `
.gt.hb { position: absolute; inset: 0; display: flex; flex-direction: column; font-size: clamp(13px, 1.05vw, 30px) }
.hb-top { position: relative; z-index: 2; display: flex; align-items: center; gap: 1em; padding: 1em 1.4em .4em }
.hb-brand { display: flex; align-items: center; gap: .9em; background: rgba(255,255,255,.95); border: 1px solid var(--line); border-radius: 999px; padding: .45em 1.3em .45em .9em; box-shadow: var(--shadow-sm) }
.hb-brand img { height: 2.1em; display: block }
.hb-brand b { font-size: 1.45em; font-weight: 800; color: var(--blue-ink); padding-left: .7em; border-left: 2px solid var(--line); line-height: 1.1 }
.hb-brand b small { display: block; font-size: .5em; font-weight: 600; color: var(--ink-soft); font-family: 'Be Vietnam Pro', Poppins, sans-serif }
.hb-sp { flex: 1 }
.hb-pill { display: inline-flex; align-items: center; gap: .5em; font-size: .85em; font-weight: 700; color: var(--blue-ink); background: rgba(255,255,255,.95); border: 1px solid var(--line); border-radius: 999px; padding: .45em 1em }
.hb-pill i { width: .6em; height: .6em; border-radius: 50%; background: var(--green) }
.hb-pill.off i { background: var(--coral) }
.hb-pill.warn { color: #B03523; background: #FFEEEA; border-color: #FFD2C9 }
.hb-btn { display: inline-flex; align-items: center; gap: .45em; font: inherit; font-size: .85em; font-weight: 700; color: var(--blue-ink); background: #fff; border: 1px solid var(--line);
  border-radius: 999px; padding: .5em 1em; cursor: pointer; box-shadow: var(--shadow-sm) }
.hb-btn:hover { border-color: var(--blue-light) }
.hb-btn svg { width: 1.15em; height: 1.15em }
.hb-btn.icon { padding: .5em }
.hb-main { position: relative; z-index: 1; flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 34fr) minmax(0, 66fr); gap: 1.4em; padding: .8em 1.4em 1.4em }
.hb-col { display: flex; flex-direction: column; gap: 1.2em; min-height: 0 }
.hb-card { background: #fff; border: 1px solid var(--line); border-radius: 1.6em; box-shadow: var(--shadow); padding: 1.3em 1.4em }
.hb-join { text-align: center; display: flex; flex-direction: column; align-items: center; gap: .3em }
.hb-join h2 { margin: 0; font-size: 2.2em; font-weight: 800; color: var(--blue-ink); line-height: 1.05 }
.hb-join .vn { font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 500; color: var(--ink-soft); font-size: 1.05em }
.hb-qr { width: min(17em, 100%); aspect-ratio: 1; margin: .7em 0 .4em; padding: .7em; border-radius: 1.2em; background: #fff; box-shadow: 0 0 0 .35em var(--blue-tint) }
.hb-qr svg { width: 100%; height: 100%; display: block }
.hb-addr { font-size: 1.15em; font-weight: 800; color: var(--blue-deep); background: var(--blue-pale); border-radius: 999px; padding: .3em 1em }
.hb-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1em }
.hb-stat { background: #fff; border: 1px solid var(--line); border-radius: 1.3em; padding: .8em 1em; box-shadow: var(--shadow-sm) }
.hb-stat b { display: block; font-size: 2.6em; font-weight: 800; color: var(--blue-ink); line-height: 1.05; font-variant-numeric: tabular-nums }
.hb-stat span { font-size: .9em; font-weight: 700; color: var(--ink-soft) }
.hb-jury h3, .hb-lead h3 { margin: 0; font-size: 1.35em; font-weight: 800; color: var(--blue-ink) }
.hb-jury p { margin: .2em 0 .6em; color: var(--ink-soft); font-weight: 600; font-size: .95em }
.hb-vote { display: grid; grid-template-columns: 7em 1fr 2.4em; align-items: center; gap: .6em; margin-top: .45em; font-weight: 800; color: var(--blue-ink) }
.hb-vote .bar { height: 1.3em; border-radius: 999px; background: var(--blue-pale); overflow: hidden }
.hb-vote .bar > div { height: 100%; border-radius: 999px; transition: width .8s var(--ease-out) }
.hb-vote b { text-align: right; font-size: 1.3em; font-variant-numeric: tabular-nums }
.hb-lead { flex: 1; min-height: 0; display: flex; flex-direction: column }
.hb-lead-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1em }
.hb-lead-head span { color: var(--ink-soft); font-weight: 600; font-size: .95em }
.hb-rows { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; gap: .55em; margin-top: .8em }
.hb-row { display: grid; grid-template-columns: 2.4em auto minmax(0, 1fr) auto 5.2em; align-items: center; gap: .8em; padding: .5em .9em .5em .6em; border-radius: 1.1em;
  background: var(--row); transition: background .4s }
.hb-row.fresh { background: var(--sun-pale); box-shadow: inset 0 0 0 2px var(--sun) }
.hb-row.done { background: var(--green-pale) }
.hb-rank { font-size: 1.3em; font-weight: 800; color: var(--ink-soft); text-align: center }
.hb-name { font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 700; font-size: 1.3em; color: var(--blue-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.hb-name em { font-style: normal; font-family: Poppins, sans-serif; font-size: .62em; font-weight: 800; color: #fff; background: var(--green); border-radius: 999px; padding: .15em .6em; margin-left: .5em; vertical-align: .2em }
.hb-dots { display: flex; gap: .3em }
.hb-dots i { width: 1.75em; height: 1.75em; border-radius: .4em; border: 2px dashed #B9CBE3; background: #fff }
.hb-dots i.on { border: none; background: var(--blue) center / cover; box-shadow: 0 1px 3px rgba(14,42,92,.25) }
.hb-pts { text-align: right; font-size: 1.5em; font-weight: 800; color: var(--blue-ink); font-variant-numeric: tabular-nums }
.hb-empty { flex: 1; display: grid; place-items: center; text-align: center; color: var(--ink-soft); font-weight: 700; font-size: 1.2em; line-height: 1.4 }
.hb-empty .vn { font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 500; display: block; font-size: .85em }
.hb-toast { position: absolute; z-index: 5; right: 1.4em; bottom: 1.4em; width: min(30em, 46%); display: flex; gap: 1em; align-items: center; background: var(--blue-ink); color: #fff;
  border-radius: 1.4em; padding: .8em 1.1em .8em .8em; box-shadow: var(--shadow-pop); animation: gt-rise .5s var(--ease-out) both }
.hb-toast .ph { flex: none; width: 6.5em; aspect-ratio: 4 / 3; border-radius: .6em; background: center / cover; border: .3em solid #fff; transform: rotate(-3deg) }
.hb-toast small { display: block; font-size: .85em; font-weight: 800; color: var(--sun); letter-spacing: .05em; text-transform: uppercase }
.hb-toast b { display: block; font-size: 1.25em; font-weight: 800; line-height: 1.2 }
.hb-toast span.who { display: inline-flex; align-items: center; gap: .4em; font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 700 }
.hb-x { position: absolute; right: .5em; top: 50%; translate: 0 -50%; width: 1.8em; height: 1.8em; border-radius: 50%; border: none; background: #fff; color: var(--coral-deep); font-weight: 800; cursor: pointer; opacity: 0 }
.hb-row { position: relative } .hb-row:hover .hb-x { opacity: 1 }
`

function readBoard(round) {
  try {
    const b = JSON.parse(localStorage.getItem(BOARD_KEY))
    if (b?.round === round && b.teams && typeof b.teams === 'object') return b.teams
  } catch { /* nothing kept */ }
  return {}
}
function writeBoard(round, teams) {
  try { localStorage.setItem(BOARD_KEY, JSON.stringify({ round, teams })) } catch { /* storage blocked */ }
}

/** A team as a phone reported it, checked: a short name that is not rude, ids of real memories. */
function teamFrom(msg, memIds) {
  const t = msg.team
  if (!t || typeof t.id !== 'string') return null
  const name = cleanName(t.name)
  if (!name || isRude(name)) return null
  const found = {}
  for (const pair of Array.isArray(msg.found) ? msg.found : []) {
    const [id, at] = Array.isArray(pair) ? pair : []
    if (memIds.includes(id)) found[id] = Number(at) || Date.now()
  }
  return {
    id: t.id.slice(0, 40), name, emoji: String(t.emoji || '🦊').slice(0, 8), color: String(t.color || '#9CC4FF').slice(0, 9),
    found, pts: Math.max(0, Math.min(5000, Number(msg.pts) || 0)), verdict: msg.verdict === 'guilty' || msg.verdict === 'innocent' ? msg.verdict : '',
  }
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

export function HuntBoard({ onExit }) {
  const [state, setState] = useState(null) // { hunt, where, error }
  const [panel, setPanel] = useState(null) // edit | signs
  useEffect(() => {
    let alive = true
    loadHunt().then((r) => alive && setState(r))
    return () => { alive = false }
  }, [])
  const hunt = state?.hunt
  const onSaved = (next, result) => setState({ hunt: next, ...result })

  return (
    <div className="gt hb">
      <style>{BASE_CSS + BOARD_CSS}</style>
      <Backdrop />
      {!hunt
        ? <div className="hb-empty" style={{ position: 'relative', zIndex: 1 }}>Opening the hunt…</div>
        : <Live key={`${hunt.round}-${hunt.room}`} hunt={hunt} where={state.where} onExit={onExit} onEdit={() => setPanel('edit')} onSigns={() => setPanel('signs')}
          onNewRound={async () => {
            const next = { ...hunt, round: newRound() }
            onSaved(next, await saveHunt(next))
          }} />}
      {panel === 'edit' && hunt && <HuntEditor hunt={hunt} where={state.where} onClose={() => setPanel(null)} onSaved={onSaved} />}
      {panel === 'signs' && hunt && <HuntSigns hunt={hunt} onClose={() => setPanel(null)} />}
    </div>
  )
}

function Live({ hunt, where, onExit, onEdit, onSigns, onNewRound }) {
  const memories = useMemo(() => hunt.memories.filter((m) => m.on), [hunt])
  const memIds = useMemo(() => memories.map((m) => m.id), [memories])
  const byId = useMemo(() => Object.fromEntries(memories.map((m) => [m.id, m])), [memories])
  const [teams, setTeams] = useState(() => readBoard(hunt.round))
  const [status, setStatus] = useState('connecting')
  const [queue, setQueue] = useState([])
  const [freshId, setFreshId] = useState('')
  const [full, toggleFull] = useFullscreen()
  const teamsRef = useRef(teams)
  const busRef = useRef(null)

  const onMessage = useCallback((msg) => {
    if (msg.type !== 'team') return
    const t = teamFrom(msg, memIds)
    if (!t) return
    const old = teamsRef.current[t.id]
    const news = Object.keys(t.found).filter((id) => !old?.found?.[id])
    // A phone that comes back reports everything again: only finds newer than
    // what this screen knew make a toast, and only recent ones.
    const recent = news.filter((id) => Date.now() - t.found[id] < 2 * 60 * 1000)
    const lastAt = Math.max(0, ...Object.values(t.found))
    const complete = memIds.length > 0 && memIds.every((id) => t.found[id])
    const next = { ...teamsRef.current, [t.id]: { ...t, lastAt, doneAt: complete ? (old?.doneAt || lastAt) : 0, kicked: old?.kicked || false } }
    teamsRef.current = next
    setTeams(next)
    writeBoard(hunt.round, next)
    if (recent.length && !next[t.id].kicked) {
      setQueue((q) => [...q, ...recent.map((id) => ({ key: `${t.id}-${id}`, team: t, mem: byId[id], complete: complete && !old?.doneAt }))])
      setFreshId(t.id)
    }
  }, [memIds, byId, hunt.round])

  useEffect(() => {
    const bus = openBus(TOPIC(hunt.room), 'board', onMessage, (s) => {
      setStatus(s)
      if (s === 'live') bus.send('roll')
    })
    busRef.current = bus
    return () => { bus.close(); busRef.current = null }
  }, [hunt.room, onMessage])

  // Keys: F full screen.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select')) return
      if (e.key === 'f' || e.key === 'F') toggleFull()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleFull])

  // One toast at a time.
  const toast = queue[0]
  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setQueue((q) => q.slice(1)), TOAST_MS)
    return () => clearTimeout(t)
  }, [toast])
  useEffect(() => {
    if (!freshId) return undefined
    const t = setTimeout(() => setFreshId(''), 2500)
    return () => clearTimeout(t)
  }, [freshId])

  const list = Object.values(teams).filter((t) => !t.kicked)
    .sort((a, b) => b.pts - a.pts || a.lastAt - b.lastAt)
  const foundCount = list.reduce((n, t) => n + Object.keys(t.found).length, 0)
  const prints = memories.find((m) => m.challenge.kind === 'prints' && m.challenge.alibi)
  const guilty = list.filter((t) => t.verdict === 'guilty').length
  const innocent = list.filter((t) => t.verdict === 'innocent').length
  const votes = guilty + innocent
  const ready = memories.filter(playable).length

  const kick = (id) => {
    const next = { ...teamsRef.current, [id]: { ...teamsRef.current[id], kicked: true } }
    teamsRef.current = next
    setTeams(next)
    writeBoard(hunt.round, next)
  }
  const newRound = () => {
    if (!window.confirm('Start a new hunt?\n\nEvery family\'s memory book starts empty again and the leaderboard clears. The QR signs keep working.')) return
    onNewRound()
  }

  return (
    <>
      {toast?.complete && <Confetti key={toast.key} count={140} seed={toast.key.length + Object.keys(teams).length} />}
      <div className="hb-top">
        <div className="hb-brand">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Palm River Academy" />
          <b>{hunt.title}<small>{hunt.titleVn}</small></b>
        </div>
        <span className="hb-sp" />
        {where !== 'shared' && <span className="hb-pill warn" title="Run supabase/learn-hunt.sql and learn-games.sql in Supabase">Phones can’t see this hunt yet: saved on this laptop only</span>}
        <span className={`hb-pill ${status === 'live' ? '' : 'off'}`}><i />{status === 'live' ? 'Live' : status === 'connecting' ? 'Connecting…' : 'Offline'}</span>
        <button type="button" className="hb-btn" onClick={onEdit}><Pencil />Edit memories</button>
        <button type="button" className="hb-btn" onClick={onSigns}><Printer />Print the signs</button>
        <button type="button" className="hb-btn" onClick={newRound}><RotateCcw />New hunt</button>
        <button type="button" className="hb-btn icon" onClick={toggleFull} title={full ? 'Leave full screen (F)' : 'Full screen (F)'} aria-label="Full screen"><Expand /></button>
        {onExit && <button type="button" className="hb-btn icon" onClick={onExit} title="Back to PRA Learn" aria-label="Back to PRA Learn"><LogOut /></button>}
      </div>
      <div className="hb-main">
        <div className="hb-col">
          <div className="hb-card hb-join">
            <h2>Scan to play!</h2>
            <span className="vn">Quét mã để cùng cả nhà săn ký ức!</span>
            <div className="hb-qr"><QrCode text={huntUrl()} ink="#0E2A5C" /></div>
            <span className="hb-addr">{SHORT_ADDRESS}</span>
          </div>
          <div className="hb-stats">
            <div className="hb-stat"><b>{list.length}</b><span>{list.length === 1 ? 'family' : 'families'} playing</span></div>
            <div className="hb-stat"><b>{foundCount}</b><span>{foundCount === 1 ? 'memory' : 'memories'} found</span></div>
          </div>
          {prints && (
            <div className="hb-card hb-jury">
              <h3>The jury: {prints.challenge.culprit || 'the suspect'}</h3>
              <p>“{prints.challenge.alibi}” Guilty or not guilty?</p>
              <div className="hb-vote"><span>Guilty</span><div className="bar"><div style={{ width: `${votes ? (guilty / votes) * 100 : 0}%`, background: 'var(--coral)' }} /></div><b>{guilty}</b></div>
              <div className="hb-vote"><span>Not guilty</span><div className="bar"><div style={{ width: `${votes ? (innocent / votes) * 100 : 0}%`, background: 'var(--green)' }} /></div><b>{innocent}</b></div>
            </div>
          )}
        </div>
        <div className="hb-card hb-lead">
          <div className="hb-lead-head">
            <h3>Leaderboard</h3>
            <span>{ready} memories to find · 100 points each, 50 for each challenge</span>
          </div>
          {list.length ? (
            <div className="hb-rows">
              {list.slice(0, 12).map((t, i) => (
                <div key={t.id} className={`hb-row ${t.id === freshId ? 'fresh' : ''} ${t.doneAt ? 'done' : ''}`}>
                  <span className="hb-rank">{['🥇', '🥈', '🥉'][i] || i + 1}</span>
                  <Avatar emoji={t.emoji} color={t.color} size="clamp(30px, 2.6vw, 64px)" />
                  <span className="hb-name">{t.name}{t.doneAt ? <em>🏆 Book complete</em> : null}</span>
                  <span className="hb-dots">
                    {memories.map((m) => <i key={m.id} className={t.found[m.id] ? 'on' : ''} style={t.found[m.id] ? { backgroundImage: `url("${smaller(m.photos[0]?.src)}")` } : undefined} />)}
                  </span>
                  <span className="hb-pts">{t.pts}</span>
                  <button type="button" className="hb-x" onClick={() => kick(t.id)} title="Take this name off the board" aria-label={`Take ${t.name} off the board`}>×</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="hb-empty">
              <div>No families yet. Scan the QR code to join!<span className="vn">Chưa có gia đình nào. Quét mã QR để tham gia!</span></div>
            </div>
          )}
        </div>
      </div>
      {toast?.mem && (
        <div className="hb-toast" key={toast.key}>
          <div className="ph" style={{ backgroundImage: `url("${smaller(toast.mem.photos[0]?.src)}")` }} />
          <div>
            <small>{toast.complete ? '🏆 Book complete!' : '📸 Memory found!'}</small>
            <span className="who"><Avatar emoji={toast.team.emoji} color={toast.team.color} size="clamp(22px, 1.8vw, 44px)" />{toast.team.name}</span>
            <b>found {toast.mem.title}</b>
          </div>
        </div>
      )}
    </>
  )
}
