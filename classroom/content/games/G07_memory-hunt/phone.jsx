// content/games/G07_memory-hunt/phone.jsx
// The Memory Photo Safari on a family's phone: /classroom/#/hunt (the start QR, short
// address learn.pra.edu.vn/hunt) and /classroom/#/hunt/<CODE> (a memory's QR
// sign, short address learn.pra.edu.vn/hunt/#<CODE>). No sign-in: parents have
// no PRA Learn login.
//
// A family joins with a team name and an animal, then sees its memory book: a
// polaroid for every memory found, and a clue for every one still to find. A
// QR sign on campus opens that memory: "You found a memory!", the photos of the
// day from the Palm River Post, a two-line story, and links to the lesson or
// the newsletter. Finding it is worth FIND_PTS; a short multiple-choice bonus
// question under it (challenges.jsx) is worth CHALLENGE_PTS more. All found:
// the book is complete and the phone shows a trophy and the hunt's message.
// There is no prize: the TV's leaderboard shows who found the most.
//
// The phone learns a memory only from its code (learn_hunt_memory), and keeps
// what it found in this browser for the hunt's round. It tells the TV (board.jsx)
// its team, what it found and its points, over the realtime
// channel for the hunt's room; nothing it sends is stored anywhere else.
//
// English with a short Vietnamese line under it, for the parents. The look is
// the website's, as on Guess the Teacher (look.jsx).
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { openBus } from '../../../src/lib/remote/bus.js'
import { buzz, useWakeLock } from '../../../src/lib/remote/phone.js'
import { Avatar, BASE_CSS, Backdrop, Confetti } from '../G06_guess-the-teacher/look.jsx'
import { AVATARS, COLORS, NAME_MAX, cleanName } from '../G06_guess-the-teacher/protocol.js'
import { isRude } from '../G06_guess-the-teacher/words.js'
import { CH_CSS, Challenge } from './challenges.jsx'
import {
  CHALLENGE_PTS, FIND_PTS, TITLE, TITLE_VN, TOPIC, cleanCode, fetchBook, fetchMemory, newId, pointsOf, readFound, readMe, smaller, writeFound, writeMe,
} from './hunt.js'

export const PHONE_CSS = `
.gt.mh { position: fixed; inset: 0; display: flex; flex-direction: column }
.mh-in { position: relative; z-index: 1; flex: 1; min-height: 0; overflow-y: auto; width: 100%; max-width: 480px; margin: 0 auto;
  display: flex; flex-direction: column; gap: 14px; padding: max(12px, env(safe-area-inset-top)) 16px max(22px, env(safe-area-inset-bottom)) }
.mh-vn { display: block; font-family: 'Be Vietnam Pro', Poppins, system-ui, sans-serif; font-weight: 500; color: var(--ink-soft); font-size: 13.5px; line-height: 1.35; margin-top: 2px }
.mh-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 50px; padding: 6px 8px 6px 14px;
  background: rgba(255,255,255,.95); border: 1px solid var(--line); border-radius: 999px; box-shadow: var(--shadow-sm) }
.mh-brand { display: flex; align-items: center; gap: 8px; min-width: 0 }
.mh-brand img { height: 22px; width: auto; display: block; flex: none }
.mh-brand b { font-size: 13.5px; font-weight: 800; color: var(--blue-ink); padding-left: 10px; border-left: 2px solid var(--line); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0 }
.mh-score { font-size: 15px; font-weight: 800; color: var(--blue-ink); background: var(--sun-pale); box-shadow: inset 0 0 0 1.5px var(--sun);
  border-radius: 999px; padding: 5px 12px; white-space: nowrap; font-variant-numeric: tabular-nums }
.mh-card { background: #fff; border: 1px solid var(--line); border-radius: 22px; padding: 18px; box-shadow: var(--shadow) }
.mh-h { margin: 0; font-size: 25px; line-height: 1.12; font-weight: 800; color: var(--blue-ink); letter-spacing: -.01em }
.mh-p { margin: 8px 0 0; font-size: 16px; line-height: 1.45; color: var(--ink) }
.mh-label { display: block; font-size: 16px; font-weight: 700; color: var(--blue-ink); margin: 18px 0 8px }
.mh-label .mh-vn { display: inline; margin-left: 6px; font-size: 13px }
.mh-input { display: block; width: 100%; font: inherit; font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-size: 20px; font-weight: 600; padding: 12px 16px;
  border-radius: 14px; border: 2px solid var(--line); color: var(--ink); background: #fff; outline: none }
.mh-input:focus { border-color: var(--blue); box-shadow: 0 0 0 4px var(--blue-tint) }
.mh-input.bad { border-color: var(--coral-deep); box-shadow: 0 0 0 4px var(--coral-pale) }
.mh-input.code { text-align: center; letter-spacing: .3em; text-transform: uppercase; font-family: Poppins, sans-serif; font-size: 26px; font-weight: 800 }
.mh-hint { margin: 8px 0 0; font-size: 14.5px; font-weight: 600; color: var(--coral-deep) }
.mh-hint .mh-vn { color: var(--coral-deep) }
.mh-animals { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px }
.mh-animals button { aspect-ratio: 1; border-radius: 14px; border: 2px solid transparent; background: var(--blue-pale); font-size: 26px; cursor: pointer; padding: 0 }
.mh-animals button.on { border-color: var(--blue); background: #fff; box-shadow: 0 0 0 3px var(--blue-tint) }
.mh-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 56px; margin-top: 16px; font: inherit; font-size: 19px; font-weight: 800;
  padding: 10px 14px; border-radius: 999px; border: none; background: var(--blue); color: #fff; box-shadow: 0 8px 20px rgba(17,109,255,.3); cursor: pointer; line-height: 1.15; flex-direction: column }
.mh-btn .mh-vn { color: rgba(255,255,255,.85); font-size: 12.5px; margin: 0 }
.mh-btn:disabled { opacity: .45; box-shadow: none; cursor: default }
.mh-btn.ghost { background: #fff; color: var(--blue-ink); box-shadow: inset 0 0 0 2px var(--line) }
.mh-btn.ghost .mh-vn { color: var(--ink-soft) }
.mh-btn.sun { background: var(--sun); color: var(--sun-ink); box-shadow: 0 8px 20px rgba(245,166,35,.3) }
.mh-btn.sun .mh-vn { color: var(--sun-ink) }
.mh-steps { display: grid; gap: 10px; margin: 14px 0 0; padding: 0; list-style: none }
.mh-steps li { display: flex; gap: 12px; align-items: flex-start; font-size: 15px; font-weight: 600; color: var(--blue-ink); line-height: 1.3 }
.mh-steps li > i { flex: none; width: 30px; height: 30px; border-radius: 50%; background: var(--blue); color: #fff; display: grid; place-items: center; font-style: normal; font-weight: 800; font-size: 15px }
.mh-banner { border-radius: 18px; padding: 12px 14px; background: var(--sun-pale); border: 1.5px solid var(--sun); color: var(--sun-ink); font-weight: 700; font-size: 16px; line-height: 1.3 }
.mh-banner .mh-vn { color: var(--sun-ink) }
.mh-team { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 12px 14px; box-shadow: var(--shadow-sm) }
.mh-team b { font-size: 17px; color: var(--blue-ink); display: block; font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 700 }
.mh-bar { height: 10px; border-radius: 10px; background: var(--blue-tint); overflow: hidden; margin-top: 6px }
.mh-bar > div { height: 100%; border-radius: 10px; background: var(--blue); transition: width .8s var(--ease-out) }
.mh-bar.full > div { background: var(--green) }
.mh-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 12px }
.mh-pol { display: block; width: 100%; text-align: left; font: inherit; cursor: pointer; border: none; background: #fff; padding: 7px 7px 8px; border-radius: 5px;
  box-shadow: 0 6px 16px rgba(14,42,92,.15); color: var(--blue-ink) }
.mh-pol:nth-child(4n+1) { transform: rotate(-2deg) } .mh-pol:nth-child(4n+2) { transform: rotate(1.6deg) }
.mh-pol:nth-child(4n+3) { transform: rotate(1.2deg) } .mh-pol:nth-child(4n) { transform: rotate(-1.4deg) }
.mh-pol .ph { aspect-ratio: 4 / 3; border-radius: 2px; background: var(--blue-pale) center top / cover no-repeat }
.mh-pol .t { font-size: 14.5px; font-weight: 800; line-height: 1.15; padding: 7px 2px 0 }
.mh-pol .k { font-size: 11.5px; font-weight: 600; color: var(--ink-soft); padding: 2px 2px 0; display: flex; justify-content: space-between; gap: 4px }
.mh-pol .k em { font-style: normal; color: var(--green-deep); font-weight: 800 }
.mh-lock { border: 2px dashed #B9CBE3; border-radius: 12px; background: rgba(238,245,255,.9); padding: 11px; min-height: 172px; display: flex; flex-direction: column; gap: 6px }
.mh-lock .q { width: 34px; height: 34px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-weight: 800; color: var(--blue); font-size: 18px; box-shadow: 0 2px 6px rgba(14,42,92,.1) }
.mh-lock p { margin: 0; font-size: 14px; line-height: 1.32; color: var(--blue-ink); font-weight: 700 }
.mh-lock .mh-vn { font-size: 12px }
.mh-scan { position: sticky; bottom: 0; display: grid; gap: 8px; padding-top: 6px }
.mh-link { font: inherit; background: none; border: none; color: var(--blue-deep); font-weight: 700; font-size: 15px; text-decoration: underline; cursor: pointer; padding: 6px }
.mh-center { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px; text-align: center }
/* A memory's page */
.mh-mem { display: flex; flex-direction: column; gap: 14px; margin: 0 -16px }
.mh-band { background: var(--blue-ink); color: #fff; padding: 16px 18px 70px; border-radius: 0 0 26px 26px }
.mh-band .kick { font-size: 13px; font-weight: 800; color: var(--sun); letter-spacing: .06em; text-transform: uppercase }
.mh-band .mh-vn { color: #B9CBE3 }
.mh-band h1 { margin: 6px 0 0; font-size: 27px; line-height: 1.1; font-weight: 800 }
.mh-big-pol { position: relative; margin: -62px 22px 0; background: #fff; padding: 10px 10px 12px; border-radius: 5px; box-shadow: 0 18px 40px rgba(14,42,92,.28); transform: rotate(-1.3deg) }
.mh-big-pol .ph { position: relative; aspect-ratio: 4 / 3; border-radius: 2px; overflow: hidden; background: var(--blue-pale) }
.mh-big-pol img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0% } /* a tall photo keeps its top: the balcony, the faces */
.mh-big-pol.fresh img { animation: mh-develop 2.4s ease-out both }
@keyframes mh-develop { 0% { filter: brightness(2.4) sepia(.6) blur(6px) contrast(.5) } 60% { filter: brightness(1.15) sepia(.25) blur(0) contrast(.9) } 100% { filter: none } }
.mh-big-pol .cap { font-size: 13.5px; font-weight: 600; color: var(--ink-soft); padding: 9px 4px 0; line-height: 1.3; min-height: 2.6em }
.mh-stamp { position: absolute; right: -12px; top: -20px; width: 82px; height: 82px; border-radius: 50%; background: var(--sun); color: var(--sun-ink); display: grid; place-items: center;
  text-align: center; font-weight: 800; font-size: 21px; line-height: .95; transform: rotate(12deg); box-shadow: 0 6px 14px rgba(122,80,0,.3); border: 3px dashed #fff; z-index: 2 }
.mh-stamp small { display: block; font-size: 11px; font-weight: 800; margin-top: 3px }
.mh-stamp.go { animation: mh-stampin .7s .9s cubic-bezier(.34,1.56,.64,1) both }
@keyframes mh-stampin { 0% { opacity: 0; transform: rotate(12deg) scale(2.2) } 100% { opacity: 1; transform: rotate(12deg) scale(1) } }
.mh-thumbs { display: flex; gap: 7px; justify-content: center; padding: 0 16px; flex-wrap: wrap }
.mh-thumbs button { width: 62px; height: 46px; border-radius: 8px; border: none; padding: 0; cursor: pointer; background: var(--blue-pale) center top / cover no-repeat; opacity: .7 }
.mh-thumbs button.on { opacity: 1; box-shadow: 0 0 0 3px var(--blue) }
.mh-chips { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; padding: 0 16px }
.mh-chip { font-size: 12.5px; font-weight: 800; border-radius: 999px; padding: 4px 11px; background: var(--blue-tint); color: var(--blue-deep) }
.mh-chip.o { background: var(--coral-pale); color: var(--coral-deep) }
.mh-story { padding: 0 18px; font-size: 16.5px; line-height: 1.5; color: var(--ink) }
.mh-story .mh-vn { font-size: 14px; margin-top: 6px }
.mh-mem > .mh-ch, .mh-mem > .mh-links, .mh-mem > .mh-foot, .mh-mem > .mh-banner { margin: 0 16px }
.mh-links { display: grid; gap: 8px }
.mh-lk { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 10px 12px; text-decoration: none; color: var(--blue-ink) }
.mh-lk > i { flex: none; width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: var(--blue-pale); font-style: normal; font-size: 17px }
.mh-lk b { display: block; font-size: 15px; font-weight: 700; line-height: 1.25 }
.mh-lk .mh-vn { font-size: 12.5px }
.mh-lk > em { margin-left: auto; font-style: normal; color: var(--blue); font-weight: 800; font-size: 20px }
.mh-lk-vn { display: inline-block; margin-top: 4px; font-size: 12.5px; font-weight: 700; color: var(--blue-deep); text-decoration: underline }
.mh-foot { display: grid; gap: 4px }
/* Scanner */
.mh-sheet { position: fixed; inset: 0; z-index: 30; background: rgba(14,42,92,.55); display: flex; align-items: flex-end; justify-content: center }
.mh-sheet-in { width: 100%; max-width: 480px; background: #fff; border-radius: 26px 26px 0 0; padding: 18px 16px max(18px, env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 10px;
  animation: gt-rise .35s var(--ease-out) both; max-height: 92vh; overflow-y: auto }
.mh-video { position: relative; aspect-ratio: 1; border-radius: 20px; overflow: hidden; background: #0E2A5C }
.mh-video video { width: 100%; height: 100%; object-fit: cover; display: block }
.mh-video::after { content: ''; position: absolute; inset: 18%; border: 4px solid rgba(255,255,255,.9); border-radius: 18px; box-shadow: 0 0 0 999px rgba(14,42,92,.35) }
/* The finished book */
.mh-done { text-align: center; position: relative; overflow: hidden; background: var(--blue-ink); color: #fff; border-radius: 26px; padding: 24px 18px 22px; box-shadow: var(--shadow-pop) }
.mh-done .seal { width: 128px; height: 128px; margin: 4px auto 10px; border-radius: 50%; background: var(--sun); color: var(--sun-ink); display: grid; place-items: center; font-size: 54px;
  border: 5px dashed #fff; transform: rotate(-8deg); animation: gt-stamp .7s var(--ease-out) both }
.mh-done h2 { margin: 0; font-size: 28px; font-weight: 800; line-height: 1.1 }
.mh-done .mh-vn { color: #B9CBE3 }
.mh-done .who { display: inline-flex; align-items: center; gap: 10px; margin-top: 14px; background: rgba(255,255,255,.1); border-radius: 999px; padding: 6px 16px 6px 6px; font-weight: 700; font-size: 17px }
.mh-done .pts { margin-top: 12px; font-size: 40px; font-weight: 800; color: var(--sun); font-variant-numeric: tabular-nums }
.mh-done .msg { margin-top: 12px; background: #fff; color: var(--blue-ink); border-radius: 18px; padding: 12px 14px; font-weight: 700; font-size: 17px; line-height: 1.35 }
.mh-done .msg .mh-vn { color: var(--ink-soft) }
.mh-done .time { margin-top: 10px; font-size: 13px; color: #B9CBE3; font-weight: 600 }
.mh-toast { position: fixed; left: 50%; top: max(14px, env(safe-area-inset-top)); transform: translateX(-50%); z-index: 40; background: var(--blue-ink); color: #fff; border-radius: 16px;
  padding: 10px 16px; font-weight: 700; font-size: 15px; box-shadow: var(--shadow-pop); max-width: calc(100% - 32px); text-align: center; animation: gt-rise .3s var(--ease-out) both }
.mh-toast .mh-vn { color: #B9CBE3; font-size: 12.5px }
`

const Vn = ({ children }) => (children ? <span className="mh-vn">{children}</span> : null)
const randomAvatar = () => AVATARS[Math.floor(Math.random() * AVATARS.length)]

/** A code in what a QR carried: a hunt link (…/hunt/#K7QX2M or …#/hunt/K7QX2M) or the code alone. */
function codeIn(text) {
  const s = String(text || '').trim()
  const m = s.match(/\/hunt\/?#\/?([A-Za-z0-9]{4,12})\b/) || s.match(/#\/hunt\/([A-Za-z0-9]{4,12})\b/)
  if (m) return cleanCode(m[1])
  return /^[A-Za-z0-9]{4,12}$/.test(s) ? cleanCode(s) : ''
}

function Brand({ title, children }) {
  return (
    <div className="mh-head">
      <span className="mh-brand">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Palm River Academy" />
        <b>{title || TITLE}</b>
      </span>
      {children}
    </div>
  )
}

export default function HuntPhone() {
  useEffect(() => { document.title = `${TITLE} · PRA Learn` }, [])
  return (
    <div className="gt mh">
      <style>{BASE_CSS + PHONE_CSS + CH_CSS}</style>
      <Backdrop />
      <Hunt />
    </div>
  )
}

function Hunt() {
  const { code: routeCode } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(undefined) // undefined: loading; null: no hunt yet; else the book
  const [failed, setFailed] = useState(false)
  const [me, setMe] = useState(null)
  const [mine, setMine] = useState(null) // { round, found }
  const [view, setView] = useState({ name: 'book' }) // book | memory { id, fresh } | done
  const [toast, setToast] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef(null)
  const bus = useRef(null)
  useWakeLock(Boolean(me))

  const [attempt, setAttempt] = useState(0)
  const handled = useRef('')
  useEffect(() => {
    let alive = true
    fetchBook().then((b) => {
      if (!alive) return
      setBook(b)
      if (b) {
        setMe(readMe(b.round))
        setMine(readFound(b.round))
      }
    }, () => alive && setFailed(true))
    return () => { alive = false }
  }, [attempt])
  const load = () => { setFailed(false); setBook(undefined); setAttempt((n) => n + 1) }

  // A QR scanned with the phone's own camera opens in another tab: coming back
  // here, pick up what that tab found.
  useEffect(() => {
    if (!book) return undefined
    const back = () => {
      if (document.visibilityState === 'hidden') return
      setMine(readFound(book.round))
      setMe(readMe(book.round))
    }
    document.addEventListener('visibilitychange', back)
    window.addEventListener('focus', back)
    return () => { document.removeEventListener('visibilitychange', back); window.removeEventListener('focus', back) }
  }, [book])

  const ids = book ? book.memories.map((m) => m.id) : []
  const found = mine?.found || {}
  const foundIds = ids.filter((id) => found[id])
  const pts = pointsOf(found, ids)
  const complete = ids.length > 0 && foundIds.length === ids.length

  const flash = (en, vn) => {
    setToast({ en, vn, at: Date.now() })
  }
  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  // Tell the TV who we are and how we are doing.
  const report = useCallback((m = mine, who = me) => {
    if (!bus.current || !who || !book) return
    const f = m?.found || {}
    const list = book.memories.map((x) => x.id).filter((id) => f[id])
    bus.current.send('team', {
      team: { id: who.id, name: who.name, emoji: who.emoji, color: who.color },
      found: list.map((id) => [id, f[id].at]),
      pts: pointsOf(f, book.memories.map((x) => x.id)),
      total: book.memories.length,
    })
  }, [book, me, mine])
  const reportRef = useRef(report)
  useEffect(() => { reportRef.current = report }, [report])

  useEffect(() => {
    if (!book?.room || !me) return undefined
    const b = openBus(TOPIC(book.room), `phone-${me.id}`, (msg) => {
      if (msg.type === 'roll') reportRef.current()
    }, (status) => { if (status === 'live') reportRef.current() })
    bus.current = b
    return () => { b.close(); bus.current = null }
  }, [book?.room, me])

  // Every change starts from the book as this phone last saved it (another tab
  // may have collected a memory since this one last read it).
  const update = (change) => {
    const next = change(readFound(book.round))
    setMine(next)
    writeFound(next)
    report(next)
    return next
  }

  // Collect the memory behind a code (from a QR, the scanner or typed).
  const collect = useCallback(async (code) => {
    if (!book || !me) return
    setBusy(true)
    try {
      const memory = await fetchMemory(code)
      if (!memory || !book.memories.some((m) => m.id === memory.id)) {
        flash('That is not a memory code. Try again.', 'Đây không phải mã ký ức. Thử lại nhé.')
        return
      }
      const now = readFound(book.round)
      if (now.found[memory.id]) {
        setMine(now)
        setView({ name: 'memory', id: memory.id, fresh: false })
        flash('You already have this one!', 'Gia đình đã có ký ức này rồi!')
      } else {
        update((cur) => ({ ...cur, found: { ...cur.found, [memory.id]: { at: Date.now(), memory, ch: null } } }))
        setView({ name: 'memory', id: memory.id, fresh: true })
        buzz([30, 60, 30])
      }
      scrollRef.current?.scrollTo({ top: 0 })
    } catch {
      flash('No internet. Try again in a moment.', 'Không có mạng. Thử lại sau giây lát.')
    } finally {
      setBusy(false)
    }
  }, [book, me]) // eslint-disable-line react-hooks/exhaustive-deps

  // A code in the address (the QR sign that opened this page, or a second one
  // scanned into this tab): collect it once the family has joined.
  const pending = cleanCode(routeCode)
  useEffect(() => {
    if (!pending) { handled.current = ''; return }
    if (!book || !me || handled.current === pending) return
    handled.current = pending
    navigate('/hunt', { replace: true })
    collect(pending)
  }, [pending, book, me, collect, navigate])

  const join = (name, emoji) => {
    const who = { round: book.round, id: newId(), name, emoji, color: COLORS[Math.floor(Math.random() * COLORS.length)], at: Date.now() }
    writeMe(who)
    setMe(who)
    const m = readFound(book.round)
    setMine(m)
    report(m, who)
  }

  const challengeDone = (id, result) => {
    let first = false
    update((cur) => {
      const prev = cur.found[id]
      if (!prev) return cur
      first = !prev.ch?.done
      const ch = { done: true, pts: first ? result.pts : prev.ch.pts, right: first ? result.right : prev.ch.right, data: result.data }
      return { ...cur, found: { ...cur.found, [id]: { ...prev, ch } } }
    })
    if (first && result.pts > 0) flash(`+${result.pts} points!`, `+${result.pts} điểm!`)
  }

  let body
  if (failed) {
    body = (
      <div className="mh-center">
        <div className="mh-card">
          <p className="mh-h">No internet</p><Vn>Không có kết nối mạng</Vn>
          <p className="mh-p">Check the Wi-Fi or mobile data, then try again.</p><Vn>Kiểm tra Wi-Fi hoặc dữ liệu di động rồi thử lại.</Vn>
          <button type="button" className="mh-btn" onClick={load}>Try again<Vn>Thử lại</Vn></button>
        </div>
      </div>
    )
  } else if (book === undefined) {
    body = <div className="mh-center"><p className="mh-h gt-ellipsis">Loading<i>.</i><i>.</i><i>.</i></p></div>
  } else if (book === null || !book.memories.length) {
    body = (
      <div className="mh-center">
        <div className="mh-card">
          <p className="mh-h">The {TITLE} has not started yet</p><Vn>Trò chơi {TITLE_VN} chưa bắt đầu</Vn>
          <p className="mh-p">Ask a teacher, or try again in a minute.</p><Vn>Hỏi thầy cô, hoặc thử lại sau một phút.</Vn>
          <button type="button" className="mh-btn" onClick={load}>Try again<Vn>Thử lại</Vn></button>
        </div>
      </div>
    )
  } else if (!me) {
    body = <Join book={book} waiting={Boolean(pending)} onJoin={join} />
  } else if (view.name === 'memory' && found[view.id]) {
    const f = found[view.id]
    const n = foundIds.indexOf(view.id) + 1
    body = (
      <MemoryPage
        key={view.id}
        f={f}
        fresh={view.fresh}
        n={n}
        total={ids.length}
        complete={complete}
        onDone={(r) => challengeDone(view.id, r)}
        onBook={() => { setView({ name: 'book' }); scrollRef.current?.scrollTo({ top: 0 }) }}
        onFinish={() => { setView({ name: 'done' }); scrollRef.current?.scrollTo({ top: 0 }) }}
      />
    )
  } else if (view.name === 'done' && complete) {
    body = <Finished book={book} me={me} pts={pts} found={found} ids={ids} onBook={() => setView({ name: 'book' })} />
  } else {
    body = (
      <Book
        book={book} me={me} found={found} ids={ids} pts={pts} complete={complete}
        onOpen={(id) => { setView({ name: 'memory', id, fresh: false }); scrollRef.current?.scrollTo({ top: 0 }) }}
        onScan={() => setScanning(true)}
        onFinish={() => setView({ name: 'done' })}
      />
    )
  }

  return (
    <>
      <div className="mh-in" ref={scrollRef}>
        {me && view.name !== 'memory' && (
          <Brand title={book?.title}><span className="mh-score">★ {pts}</span></Brand>
        )}
        {!me && <Brand title={book?.title} />}
        {body}
      </div>
      {scanning && <Scanner busy={busy} onCode={(c) => { setScanning(false); collect(c) }} onClose={() => setScanning(false)} />}
      {toast && <div className="mh-toast" key={toast.at}>{toast.en}<Vn>{toast.vn}</Vn></div>}
    </>
  )
}

// ── Joining ────────────────────────────────────────────────────────────────

function Join({ book, waiting, onJoin }) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState(randomAvatar)
  const clean = cleanName(name)
  const rude = clean && isRude(clean)
  const ok = clean.length >= 2 && !rude
  return (
    <>
      {waiting && (
        <div className="mh-banner gt-pop">📸 You found a memory! Join the hunt to keep it.<Vn>Gia đình đã tìm thấy một ký ức! Tham gia trò chơi để giữ lại nhé.</Vn></div>
      )}
      <form className="mh-card" onSubmit={(e) => { e.preventDefault(); if (ok) onJoin(clean, emoji) }}>
        <p className="mh-h">{book.title}</p>
        <Vn>{book.titleVn || TITLE_VN}</Vn>
        <p className="mh-p">Find the memories hidden around Palm River. Play together: a student and their family on one phone.</p>
        <Vn>Tìm những ký ức được giấu quanh Palm River. Cả nhà cùng chơi: con và ba mẹ chung một điện thoại.</Vn>
        <label className="mh-label" htmlFor="mh-name">Your team name<Vn>Tên đội</Vn></label>
        <input
          id="mh-name"
          className={`mh-input ${rude ? 'bad' : ''}`}
          value={name}
          maxLength={NAME_MAX + 4}
          onChange={(e) => setName(e.target.value)}
          placeholder="The Nguyễn family"
          autoComplete="off"
          enterKeyHint="go"
        />
        {rude && <p className="mh-hint">Please choose another name.<Vn>Vui lòng chọn tên khác.</Vn></p>}
        <span className="mh-label">Your animal<Vn>Con vật của đội</Vn></span>
        <div className="mh-animals">
          {AVATARS.slice(0, 18).map((a) => (
            <button key={a} type="button" className={a === emoji ? 'on' : ''} onClick={() => setEmoji(a)} aria-label={a} aria-pressed={a === emoji}>{a}</button>
          ))}
        </div>
        <button type="submit" className="mh-btn" disabled={!ok}>Start the hunt<Vn>Bắt đầu săn ký ức</Vn></button>
      </form>
      <div className="mh-card">
        <p className="mh-h" style={{ fontSize: 20 }}>How to play<Vn>Cách chơi</Vn></p>
        <ol className="mh-steps">
          <li><i>1</i><span>Read a clue in your memory book.<Vn>Đọc một gợi ý trong sổ ký ức.</Vn></span></li>
          <li><i>2</i><span>Find the QR code at that place and scan it.<Vn>Tìm mã QR ở nơi đó và quét mã.</Vn></span></li>
          <li><i>3</i><span>Scan it to collect the memory. Answer the bonus question for extra points.<Vn>Quét mã để nhận ký ức. Trả lời câu hỏi thưởng để có thêm điểm.</Vn></span></li>
        </ol>
      </div>
    </>
  )
}

// ── The memory book ────────────────────────────────────────────────────────

function Book({ book, me, found, ids, pts, complete, onOpen, onScan, onFinish }) {
  const n = ids.filter((id) => found[id]).length
  return (
    <>
      <div className="mh-team">
        <Avatar emoji={me.emoji} color={me.color} size="44px" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <b>{me.name}</b>
          <span className="mh-vn" style={{ marginTop: 0 }}>{n} of {ids.length} memories found · Đã tìm được {n}/{ids.length} ký ức</span>
          <div className={`mh-bar ${complete ? 'full' : ''}`}><div style={{ width: `${(n / Math.max(1, ids.length)) * 100}%` }} /></div>
        </div>
      </div>
      {complete && (
        <button type="button" className="mh-btn sun gt-pop" style={{ marginTop: 0 }} onClick={onFinish}>
          🏆 Your memory book is complete!<Vn>Sổ ký ức đã hoàn thành! Chạm để xem</Vn>
        </button>
      )}
      <div className="mh-grid">
        {book.memories.map((m) => {
          const f = found[m.id]
          if (f) {
            const mem = f.memory
            return (
              <button key={m.id} type="button" className="mh-pol gt-pop" onClick={() => onOpen(m.id)}>
                <div className="ph" style={{ backgroundImage: `url("${smaller(mem.photos[0]?.src)}")` }} />
                <div className="t">{mem.title}</div>
                <div className="k"><span>{mem.tag}</span><em>★ {FIND_PTS + (f.ch?.pts || 0)}</em></div>
              </button>
            )
          }
          return (
            <div key={m.id} className="mh-lock">
              <span className="q">?</span>
              <p>{m.clue}</p>
              <Vn>{m.clueVn}</Vn>
            </div>
          )
        })}
      </div>
      {!complete && (
        <div className="mh-scan">
          <button type="button" className="mh-btn" style={{ marginTop: 0 }} onClick={onScan}>📷 Scan a memory<Vn>Quét mã ký ức</Vn></button>
        </div>
      )}
      <p className="mh-vn" style={{ textAlign: 'center', margin: 0 }}>
        {pts} points · {FIND_PTS} for each memory you find, {CHALLENGE_PTS} for each bonus question
        <br />{pts} điểm · {FIND_PTS} cho mỗi ký ức tìm được, {CHALLENGE_PTS} cho mỗi câu hỏi thưởng
      </p>
    </>
  )
}

// ── A memory ───────────────────────────────────────────────────────────────

export function MemoryPage({ f, fresh, n, total, complete, onDone, onBook, onFinish, nextLabel }) {
  const m = f.memory
  const [shown, setShown] = useState(0)
  const [burst, setBurst] = useState(fresh ? 1 : 0)
  // The first photo develops like a polaroid once it has arrived, not before.
  const [ready, setReady] = useState(false)
  const photo = m.photos[shown] || m.photos[0]
  const last = fresh && complete
  return (
    <div className="mh-mem">
      {burst > 0 && <Confetti count={last ? 140 : 70} seed={burst} />}
      <div className="mh-band">
        {fresh
          ? <><div className="kick">📸 You found a memory!</div><Vn>Gia đình đã tìm thấy một ký ức!</Vn></>
          : <div className="kick">Memory {n} of {total} · Ký ức {n}/{total}</div>}
        <h1>{m.title}</h1>
        <Vn>{m.titleVn}</Vn>
      </div>
      <div className={`mh-big-pol ${fresh && ready ? 'fresh' : ''}`}>
        <div className="ph">{photo && <img key={photo.src} src={smaller(photo.src)} alt={photo.alt} style={fresh && !ready ? { opacity: 0 } : undefined} onLoad={() => setReady(true)} onError={() => setReady(true)} />}</div>
        <div className="cap">{photo?.alt}</div>
        <div className={`mh-stamp ${fresh ? 'go' : ''}`}><div>+{FIND_PTS}<small>{n} of {total}</small></div></div>
      </div>
      {m.photos.length > 1 && (
        <div className="mh-thumbs">
          {m.photos.map((p, i) => (
            <button key={p.src} type="button" className={i === shown ? 'on' : ''} style={{ backgroundImage: `url("${smaller(p.src)}")` }}
              onClick={() => setShown(i)} aria-label={`Photo ${i + 1}: ${p.alt}`} />
          ))}
        </div>
      )}
      <div className="mh-chips">
        {m.tag && <span className="mh-chip o">{m.tag}</span>}
        {m.when && <span className="mh-chip">{m.when}</span>}
      </div>
      {m.story && <div className="mh-story">{m.story}<Vn>{m.storyVn}</Vn></div>}
      <Challenge
        ch={m.challenge}
        saved={f.ch}
        onDone={(r) => { onDone(r); if (!f.ch?.done && r.pts > 0) setBurst((b) => b + 1) }}
      />
      {m.links.length > 0 && (
        <div className="mh-links">
          {m.links.map((l) => (
            <div key={l.url} className="mh-lk">
              <i>{/learn\.pra\.edu\.vn\/classroom/.test(l.url) ? '📖' : '📰'}</i>
              <span style={{ minWidth: 0 }}>
                <a href={l.url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}><b>{l.label}</b></a>
                <Vn>{l.labelVn}</Vn>
                {l.urlVn && <a className="mh-lk-vn" href={l.urlVn} target="_blank" rel="noreferrer">Đọc bằng tiếng Việt</a>}
              </span>
              <a href={l.url} target="_blank" rel="noreferrer" aria-label={l.label} style={{ marginLeft: 'auto', textDecoration: 'none' }}><em style={{ fontStyle: 'normal', color: 'var(--blue)', fontWeight: 800, fontSize: 20 }}>›</em></a>
            </div>
          ))}
        </div>
      )}
      <div className="mh-foot">
        {complete
          ? <button type="button" className="mh-btn sun" onClick={onFinish}>🏆 See your finished book<Vn>Xem sổ ký ức đã hoàn thành</Vn></button>
          : <button type="button" className="mh-btn" onClick={onBook}>{nextLabel || <>Find the next memory<Vn>Tìm ký ức tiếp theo</Vn></>}</button>}
        {complete && <button type="button" className="mh-btn ghost" onClick={onBook}>My memory book<Vn>Sổ ký ức của gia đình</Vn></button>}
      </div>
    </div>
  )
}

// ── The finished book ──────────────────────────────────────────────────────

function Finished({ book, me, pts, found, ids, onBook }) {
  const times = ids.map((id) => found[id]?.at).filter(Boolean)
  const lastAt = Math.max(...times)
  const time = new Date(lastAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return (
    <>
      <div className="mh-done">
        <Confetti count={120} seed={7} />
        <div className="seal">🏆</div>
        <h2>Memory book complete!</h2>
        <Vn>Sổ ký ức đã hoàn thành!</Vn>
        <div className="who"><Avatar emoji={me.emoji} color={me.color} size="36px" />{me.name}</div>
        <div className="pts">★ {pts}</div>
        <Vn>{ids.length} memories found · Đã tìm được {ids.length} ký ức</Vn>
        {(book.finish || book.finishVn) && <div className="msg">{book.finish}<Vn>{book.finishVn}</Vn></div>}
        <div className="time">Finished at {time} · Hoàn thành lúc {time}</div>
      </div>
      <button type="button" className="mh-btn ghost" onClick={onBook}>My memory book<Vn>Sổ ký ức của gia đình</Vn></button>
    </>
  )
}

// ── Scanning ───────────────────────────────────────────────────────────────

/**
 * The phone's camera, reading QR codes in the page where the browser can
 * (BarcodeDetector: Chrome on Android). Elsewhere, and always as well: how to
 * scan with the camera app, and a box to type a sign's code (the signs carry
 * none since 14 Dec 2026: staff read it out from their list).
 */
function Scanner({ busy, onCode, onClose }) {
  const can = typeof window !== 'undefined' && 'BarcodeDetector' in window && navigator.mediaDevices?.getUserMedia
  const [camera, setCamera] = useState(can ? 'starting' : 'none') // starting | on | none
  const [typed, setTyped] = useState('')
  const video = useRef(null)
  const send = useRef(onCode)
  useEffect(() => { send.current = onCode }, [onCode])
  useEffect(() => {
    if (!can) return undefined
    let stream = null
    let alive = true
    let timer = 0
    const start = async () => {
      try {
        const detector = new BarcodeDetector({ formats: ['qr_code'] })
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        if (!alive) return
        video.current.srcObject = stream
        await video.current.play()
        setCamera('on')
        const look = async () => {
          if (!alive) return
          try {
            const codes = await detector.detect(video.current)
            const c = codes.map((x) => codeIn(x.rawValue)).find(Boolean)
            if (c) { send.current(c); return }
          } catch { /* a frame it could not read */ }
          timer = setTimeout(look, 250)
        }
        look()
      } catch {
        if (alive) setCamera('none')
      }
    }
    start()
    return () => {
      alive = false
      clearTimeout(timer)
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [can])
  const c = cleanCode(typed)
  return (
    <div className="mh-sheet" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mh-sheet-in">
        <p className="mh-h" style={{ fontSize: 21 }}>Scan a memory<Vn>Quét mã ký ức</Vn></p>
        {camera !== 'none' ? (
          <div className="mh-video"><video ref={video} playsInline muted /></div>
        ) : (
          <div className="mh-banner" style={{ fontSize: 15 }}>
            Open your phone’s camera and point it at the QR code. Your book is saved on this phone.
            <Vn>Mở camera của điện thoại và hướng vào mã QR. Sổ ký ức được lưu trên điện thoại này.</Vn>
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); if (c.length >= 4) onCode(c) }}>
          <label className="mh-label" htmlFor="mh-code" style={{ marginTop: 4 }}>Won’t scan? Ask a teacher for the code<Vn>Không quét được? Hãy hỏi thầy cô mã của ký ức</Vn></label>
          <input id="mh-code" className="mh-input code" value={typed} onChange={(e) => setTyped(cleanCode(e.target.value))} placeholder="K7QX2M"
            autoComplete="off" autoCorrect="off" autoCapitalize="characters" spellCheck={false} enterKeyHint="go" />
          <button type="submit" className="mh-btn" disabled={c.length < 4 || busy}>Open the memory<Vn>Mở ký ức</Vn></button>
        </form>
        <button type="button" className="mh-btn ghost" style={{ marginTop: 0 }} onClick={onClose}>Close<Vn>Đóng</Vn></button>
      </div>
    </div>
  )
}
