// content/games/G07_memory-hunt/editor.jsx
// Edit memories, over the TV screen: the hunt's name and its message at the
// end, and for each memory its title, class, date, where the sign goes, the
// clue, the story, the photos (picked from the Palm River Post, photos.js), the
// family challenge and the links. English with the Vietnamese beside it. Saved
// for every staff login (hunt.js saveHunt); the phones read it at once.
import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react'
import { KINDS, KIND_NAMES, LINKS_MAX, MEMORIES_MAX, PHOTOS_MAX, newCode, newId, playable, smaller, tidy } from './hunt.js'
import { saveHunt } from './store.js'
import { issueName, loadPostPhotos } from './photos.js'

const EDIT_CSS = `
.he { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; background: var(--blue-pale); font-size: 15px; color: var(--ink) }
.he-top { display: flex; align-items: center; gap: 12px; padding: 12px 18px; background: #fff; border-bottom: 1px solid var(--line) }
.he-top h2 { margin: 0; font-size: 20px; font-weight: 800; color: var(--blue-ink) }
.he-top .sp { flex: 1 }
.he-msg { font-size: 13.5px; font-weight: 600; color: var(--ink-soft) }
.he-msg.bad { color: var(--coral-deep) }
.he-b { display: inline-flex; align-items: center; gap: 6px; font: inherit; font-size: 14px; font-weight: 700; border-radius: 999px; padding: 8px 16px; cursor: pointer; border: 1px solid var(--line); background: #fff; color: var(--blue-ink) }
.he-b svg { width: 16px; height: 16px }
.he-b.main { background: var(--blue); color: #fff; border-color: var(--blue) }
.he-b.small { padding: 5px 10px; font-size: 13px }
.he-b.danger { color: var(--coral-deep) }
.he-b:disabled { opacity: .45; cursor: default }
.he-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 300px minmax(0, 1fr) }
.he-list { overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid var(--line); background: #F7FAFE }
.he-item { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 12px; border: 1px solid transparent; background: #fff; cursor: pointer; text-align: left; font: inherit; color: var(--blue-ink) }
.he-item.on { border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-tint) }
.he-item .ph { flex: none; width: 44px; height: 33px; border-radius: 6px; background: var(--blue-pale) center / cover }
.he-item b { display: block; font-size: 14px; line-height: 1.2 }
.he-item small { display: block; font-size: 12px; color: var(--ink-soft); font-weight: 600 }
.he-item small.bad { color: var(--coral-deep) }
.he-item .grow { flex: 1; min-width: 0 }
.he-item .off { opacity: .45 }
.he-form { overflow-y: auto; padding: 18px 26px 40px; display: flex; flex-direction: column; gap: 16px }
.he-sec { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px }
.he-sec h3 { margin: 0; font-size: 15px; font-weight: 800; color: var(--blue-ink) }
.he-sec p.note { margin: 0; font-size: 13px; color: var(--ink-soft) }
.he-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px }
.he-row.one { grid-template-columns: 1fr }
.he-row.three { grid-template-columns: 2fr 2fr 1fr }
.he-f { display: flex; flex-direction: column; gap: 4px; min-width: 0 }
.he-f > span { font-size: 12.5px; font-weight: 700; color: var(--ink-soft) }
.he-f input, .he-f textarea, .he-f select { font: inherit; font-size: 14.5px; padding: 8px 10px; border-radius: 10px; border: 1.5px solid var(--line); background: #fff; color: var(--ink); width: 100% }
.he-f textarea { min-height: 76px; resize: vertical; line-height: 1.4 }
.he-f input:focus, .he-f textarea:focus, .he-f select:focus { outline: none; border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-tint) }
.he-vn input, .he-vn textarea { font-family: 'Be Vietnam Pro', Poppins, sans-serif }
.he-photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px }
.he-photo { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: #fff; display: flex; flex-direction: column }
.he-photo .ph { aspect-ratio: 4 / 3; background: var(--blue-pale) center / cover }
.he-photo textarea { font: inherit; font-size: 12px; border: none; border-top: 1px solid var(--line); padding: 6px 8px; resize: none; min-height: 52px; color: var(--ink) }
.he-photo .tools { display: flex; gap: 4px; padding: 4px; justify-content: space-between }
.he-photo .tools button { border: none; background: var(--row); border-radius: 8px; padding: 4px 6px; cursor: pointer; color: var(--blue-ink) }
.he-photo .tools svg { width: 14px; height: 14px; display: block }
.he-photo.first { box-shadow: 0 0 0 3px var(--sun) }
.he-opt { display: grid; grid-template-columns: auto 1fr 1fr auto; gap: 8px; align-items: center }
.he-opt label { display: flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 700; color: var(--green-deep) }
.he-link { display: grid; grid-template-columns: 1fr 1fr auto; gap: 8px; align-items: end; padding-bottom: 8px; border-bottom: 1px dashed var(--line) }
.he-code { font-family: ui-monospace, Consolas, monospace; font-size: 20px; font-weight: 800; letter-spacing: .15em; color: var(--blue-ink); background: var(--blue-pale); padding: 6px 12px; border-radius: 10px }
.he-pick { position: absolute; inset: 0; z-index: 30; background: rgba(14,42,92,.5); display: grid; place-items: center; padding: 24px }
.he-pick-in { width: min(1100px, 100%); height: min(780px, 100%); background: #fff; border-radius: 20px; display: flex; flex-direction: column; overflow: hidden }
.he-pick-top { display: flex; gap: 10px; align-items: center; padding: 12px 16px; border-bottom: 1px solid var(--line) }
.he-pick-top input { flex: 1; font: inherit; padding: 8px 12px; border-radius: 10px; border: 1.5px solid var(--line) }
.he-pick-grid { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 14px }
.he-pick-grid h4 { margin: 0 0 6px; font-size: 13px; font-weight: 800; color: var(--ink-soft) }
.he-pick-row { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px }
.he-pick-row button { border: 2px solid transparent; border-radius: 10px; padding: 0; overflow: hidden; background: #fff; cursor: pointer; text-align: left; font: inherit }
.he-pick-row button.on { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-tint) }
.he-pick-row .ph { aspect-ratio: 4 / 3; background: var(--blue-pale) center / cover }
.he-pick-row small { display: block; font-size: 11.5px; line-height: 1.3; padding: 4px 6px 6px; color: var(--ink) }
`

const blankMemory = () => ({
  id: newId(), code: newCode(), on: true, title: '', titleVn: '', tag: '', when: '', place: '', clue: '', clueVn: '', story: '', storyVn: '',
  photos: [], links: [],
  challenge: { kind: 'choice', q: '', qVn: '', options: [{ t: '', tVn: '' }, { t: '', tVn: '' }, { t: '', tVn: '' }], answer: 0, after: '', afterVn: '' },
})

function Field({ label, value, onChange, long = false, vn = false, placeholder = '', type = 'text' }) {
  return (
    <label className={`he-f ${vn ? 'he-vn' : ''}`}>
      <span>{label}</span>
      {long
        ? <textarea value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        : <input type={type} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />}
    </label>
  )
}

/** An English field with its Vietnamese twin beside it. */
function Pair({ label, obj, k, set, long = false }) {
  return (
    <div className="he-row">
      <Field label={label} value={obj[k]} long={long} onChange={(v) => set({ [k]: v })} />
      <Field label={`${label} (Vietnamese)`} value={obj[`${k}Vn`]} long={long} vn onChange={(v) => set({ [`${k}Vn`]: v })} />
    </div>
  )
}

const move = (list, i, d) => {
  const j = i + d
  if (j < 0 || j >= list.length) return list
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]]
  return next
}

export function HuntEditor({ hunt, where, onClose, onSaved }) {
  const [draft, setDraft] = useState(() => structuredClone(hunt))
  const [sel, setSel] = useState(hunt.memories[0]?.id || 'hunt')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState(where === 'shared' ? { text: 'Saved for every staff login. The phones read it straight away.' } : { text: 'The database is not ready: saves stay on this laptop, and the phones cannot see the hunt.', bad: true })
  const [picking, setPicking] = useState(false)
  const changed = useMemo(() => JSON.stringify(draft) !== JSON.stringify(hunt), [draft, hunt])
  const mem = draft.memories.find((m) => m.id === sel)

  const setHunt = (patch) => setDraft((d) => ({ ...d, ...patch }))
  const setMem = (patch) => setDraft((d) => ({ ...d, memories: d.memories.map((m) => (m.id === sel ? { ...m, ...patch } : m)) }))
  const setCh = (patch) => setMem({ challenge: { ...mem.challenge, ...patch } })

  const save = async () => {
    const clean = tidy(draft)
    setSaving(true)
    const result = await saveHunt(clean)
    setSaving(false)
    setDraft(structuredClone(clean))
    onSaved(clean, result)
    setMsg(result.where === 'shared'
      ? { text: `Saved at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} for every staff login.` }
      : { text: `Saved on this laptop only: ${result.error || 'the database is not ready'}.`, bad: true })
  }
  const close = () => {
    if (changed && !window.confirm('Close without saving your changes?')) return
    onClose()
  }
  const add = () => {
    const m = blankMemory()
    setDraft((d) => ({ ...d, memories: [...d.memories, m] }))
    setSel(m.id)
  }
  const remove = () => {
    if (!window.confirm(`Delete “${mem.title || 'this memory'}”? Its QR sign stops working.`)) return
    setDraft((d) => ({ ...d, memories: d.memories.filter((m) => m.id !== sel) }))
    setSel('hunt')
  }
  const togglePhoto = (p) => {
    const has = mem.photos.some((x) => x.src === p.src)
    if (has) setMem({ photos: mem.photos.filter((x) => x.src !== p.src) })
    else if (mem.photos.length < PHOTOS_MAX) setMem({ photos: [...mem.photos, { src: p.src, alt: p.alt }] })
  }

  return (
    <div className="he">
      <style>{EDIT_CSS}</style>
      <div className="he-top">
        <h2>Edit memories</h2>
        <span className={`he-msg ${msg.bad ? 'bad' : ''}`}>{msg.text}</span>
        <span className="sp" />
        <button type="button" className="he-b" onClick={close}><X />Close</button>
        <button type="button" className="he-b main" onClick={save} disabled={saving || !changed}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
      <div className="he-body">
        <div className="he-list">
          <button type="button" className={`he-item ${sel === 'hunt' ? 'on' : ''}`} onClick={() => setSel('hunt')}>
            <span className="ph" style={{ display: 'grid', placeItems: 'center', fontSize: 20 }}>📸</span>
            <span className="grow"><b>The hunt</b><small>Name and the message at the end</small></span>
          </button>
          {draft.memories.map((m, i) => (
            <div key={m.id} className={`he-item ${sel === m.id ? 'on' : ''}`} onClick={() => setSel(m.id)} role="button" tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setSel(m.id) }}>
              <input type="checkbox" checked={m.on} title="In the hunt" onClick={(e) => e.stopPropagation()}
                onChange={(e) => setDraft((d) => ({ ...d, memories: d.memories.map((x) => (x.id === m.id ? { ...x, on: e.target.checked } : x)) }))} />
              <span className={`ph ${m.on ? '' : 'off'}`} style={{ backgroundImage: m.photos[0] ? `url("${smaller(m.photos[0].src)}")` : undefined }} />
              <span className={`grow ${m.on ? '' : 'off'}`}>
                <b>{m.title || 'Untitled memory'}</b>
                {playable(m) ? <small>{m.tag || ' '}</small> : <small className="bad">{!m.on ? 'Not in the hunt' : 'Needs a title, a clue and a photo'}</small>}
              </span>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <button type="button" className="he-b small" style={{ padding: 2, border: 'none' }} aria-label="Move up" onClick={(e) => { e.stopPropagation(); setDraft((d) => ({ ...d, memories: move(d.memories, i, -1) })) }}><ArrowUp /></button>
                <button type="button" className="he-b small" style={{ padding: 2, border: 'none' }} aria-label="Move down" onClick={(e) => { e.stopPropagation(); setDraft((d) => ({ ...d, memories: move(d.memories, i, 1) })) }}><ArrowDown /></button>
              </span>
            </div>
          ))}
          {draft.memories.length < MEMORIES_MAX && <button type="button" className="he-b" style={{ justifyContent: 'center', marginTop: 6 }} onClick={add}><Plus />Add a memory</button>}
        </div>

        {sel === 'hunt' || !mem ? (
          <div className="he-form">
            <div className="he-sec">
              <h3>The hunt</h3>
              <Pair label="Name" obj={draft} k="title" set={setHunt} />
              <Pair label="Message when a family’s book is complete" obj={draft} k="finish" set={setHunt} long />
              <p className="note">Say what the prize is and where to get it. The families see this under their trophy.</p>
            </div>
          </div>
        ) : (
          <div className="he-form" key={mem.id}>
            <div className="he-sec">
              <h3>The memory</h3>
              <Pair label="Title" obj={mem} k="title" set={setMem} />
              <div className="he-row three">
                <Field label="Class or group (a tag)" value={mem.tag} onChange={(v) => setMem({ tag: v })} placeholder="Year 7" />
                <Field label="When" value={mem.when} onChange={(v) => setMem({ when: v })} placeholder="October 2026" />
                <label className="he-f"><span>In the hunt</span><select value={mem.on ? 'yes' : 'no'} onChange={(e) => setMem({ on: e.target.value === 'yes' })}><option value="yes">Yes</option><option value="no">No (hidden)</option></select></label>
              </div>
              <Field label="Where the QR sign goes (staff only, never on the phones)" value={mem.place} onChange={(v) => setMem({ place: v })} placeholder="Year 7 classroom door" />
              <Pair label="Clue (shown in the memory book until it is found)" obj={mem} k="clue" set={setMem} />
              <Pair label="Story (two or three short sentences)" obj={mem} k="story" set={setMem} long />
            </div>

            <div className="he-sec">
              <h3>Photos ({mem.photos.length} of {PHOTOS_MAX})</h3>
              <p className="note">The first photo is the big one, and the one in the memory book. Only photos already in the Palm River Post: nothing new goes public.</p>
              <div className="he-photos">
                {mem.photos.map((p, i) => (
                  <div key={p.src} className={`he-photo ${i === 0 ? 'first' : ''}`}>
                    <div className="ph" style={{ backgroundImage: `url("${smaller(p.src)}")` }} />
                    <textarea value={p.alt} aria-label="Caption" onChange={(e) => setMem({ photos: mem.photos.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)) })} />
                    <div className="tools">
                      <span style={{ display: 'flex', gap: 4 }}>
                        <button type="button" aria-label="Earlier" onClick={() => setMem({ photos: move(mem.photos, i, -1) })}><ArrowUp style={{ rotate: '-90deg' }} /></button>
                        <button type="button" aria-label="Later" onClick={() => setMem({ photos: move(mem.photos, i, 1) })}><ArrowDown style={{ rotate: '-90deg' }} /></button>
                      </span>
                      <button type="button" aria-label="Remove" onClick={() => setMem({ photos: mem.photos.filter((_, j) => j !== i) })}><Trash2 /></button>
                    </div>
                  </div>
                ))}
              </div>
              <div><button type="button" className="he-b" onClick={() => setPicking(true)}><Plus />Add photos from the Palm River Post</button></div>
            </div>

            <ChallengeForm ch={mem.challenge} setCh={setCh} />

            <div className="he-sec">
              <h3>Links</h3>
              <p className="note">The lesson’s deck, the newsletter issue, an event page. A Vietnamese page, if there is one, shows as “Đọc bằng tiếng Việt”.</p>
              {mem.links.map((l, i) => {
                const setLink = (patch) => setMem({ links: mem.links.map((x, j) => (j === i ? { ...x, ...patch } : x)) })
                return (
                  <div key={i} className="he-link">
                    <div style={{ display: 'grid', gap: 8 }}>
                      <Field label="Button text" value={l.label} onChange={(v) => setLink({ label: v })} />
                      <Field label="Address (https://…)" value={l.url} onChange={(v) => setLink({ url: v })} />
                    </div>
                    <div style={{ display: 'grid', gap: 8 }}>
                      <Field label="Button text (Vietnamese)" vn value={l.labelVn} onChange={(v) => setLink({ labelVn: v })} />
                      <Field label="Vietnamese page (optional)" value={l.urlVn} onChange={(v) => setLink({ urlVn: v })} />
                    </div>
                    <button type="button" className="he-b small danger" onClick={() => setMem({ links: mem.links.filter((_, j) => j !== i) })}><Trash2 /></button>
                  </div>
                )
              })}
              {mem.links.length < LINKS_MAX && <div><button type="button" className="he-b small" onClick={() => setMem({ links: [...mem.links, { label: '', labelVn: '', url: '', urlVn: '' }] })}><Plus />Add a link</button></div>}
            </div>

            <div className="he-sec">
              <h3>The QR sign</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span className="he-code">{mem.code}</span>
                <span className="he-msg">The secret code on this memory’s sign. Families can type it if a phone will not scan.</span>
                <button type="button" className="he-b small" onClick={() => { if (window.confirm('Give this memory a new code? A sign already printed for it stops working.')) setMem({ code: newCode() }) }}>New code</button>
              </div>
            </div>
            <div><button type="button" className="he-b danger" onClick={remove}><Trash2 />Delete this memory</button></div>
          </div>
        )}
      </div>
      {picking && mem && <Picker chosen={mem.photos} onToggle={togglePhoto} onClose={() => setPicking(false)} full={mem.photos.length >= PHOTOS_MAX} />}
    </div>
  )
}

function ChallengeForm({ ch, setCh }) {
  const kind = ch.kind
  const options = ch.options || []
  return (
    <div className="he-sec">
      <h3>Family challenge</h3>
      <label className="he-f"><span>Kind</span>
        <select value={kind} onChange={(e) => {
          const k = e.target.value
          const extra = k === 'choice' && !(ch.options?.length >= 2) ? { options: [{ t: '', tVn: '' }, { t: '', tVn: '' }, { t: '', tVn: '' }], answer: 0 }
            : k === 'pose' && !ch.secs ? { secs: 10 } : {}
          setCh({ kind: k, ...extra })
        }}>
          {KINDS.map((k) => <option key={k} value={k}>{KIND_NAMES[k]}</option>)}
        </select>
      </label>
      {kind !== 'none' && <Pair label={kind === 'choice' ? 'Question' : 'What to do'} obj={ch} k="q" set={setCh} />}
      {kind === 'choice' && (
        <>
          {options.map((o, i) => (
            <div key={i} className="he-opt">
              <label><input type="radio" name="he-answer" checked={ch.answer === i} onChange={() => setCh({ answer: i })} />Right</label>
              <Field label={`Answer ${'ABCD'[i]}`} value={o.t} onChange={(v) => setCh({ options: options.map((x, j) => (j === i ? { ...x, t: v } : x)) })} />
              <Field label="Vietnamese" vn value={o.tVn} onChange={(v) => setCh({ options: options.map((x, j) => (j === i ? { ...x, tVn: v } : x)) })} />
              <button type="button" className="he-b small danger" disabled={options.length <= 2} aria-label="Remove answer"
                onClick={() => setCh({ options: options.filter((_, j) => j !== i), answer: ch.answer >= i && ch.answer > 0 ? ch.answer - 1 : ch.answer })}><Trash2 /></button>
            </div>
          ))}
          {options.length < 4 && <div><button type="button" className="he-b small" onClick={() => setCh({ options: [...options, { t: '', tVn: '' }] })}><Plus />Add an answer</button></div>}
        </>
      )}
      {kind === 'prints' && (
        <>
          <p className="note">Four suspects’ fingerprints; the family finds the one that matches the case file. Then the culprit’s alibi, and the family votes guilty or not guilty (the TV counts the votes).</p>
          <Pair label="Whose print it is" obj={ch} k="culprit" set={setCh} />
          <Pair label="Their alibi" obj={ch} k="alibi" set={setCh} />
        </>
      )}
      {kind === 'pose' && (
        <label className="he-f" style={{ maxWidth: 220 }}><span>Seconds to hold it</span>
          <input type="number" min="5" max="60" value={ch.secs ?? 10} onChange={(e) => setCh({ secs: e.target.value })} />
        </label>
      )}
      {kind === 'ruler' && <p className="note">The ruler falls on the screen; the child, then a parent, tap to catch it. The phone shows each time and how far the ruler fell.</p>}
      {kind !== 'none' && <Pair label="After it is done (the answer, a fact)" obj={ch} k="after" set={setCh} long />}
    </div>
  )
}

function Picker({ chosen, onToggle, onClose, full }) {
  const [photos, setPhotos] = useState(null)
  const [failed, setFailed] = useState('')
  const [q, setQ] = useState('')
  useEffect(() => {
    let alive = true
    loadPostPhotos().then((p) => alive && setPhotos(p), (e) => alive && setFailed(e?.message || 'pra.edu.vn could not be reached'))
    return () => { alive = false }
  }, [])
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = (photos || []).filter((p) => words.every((w) => p.alt.toLowerCase().includes(w)))
  const groups = []
  for (const p of shown) {
    const g = groups.find((x) => x.issue === p.issue)
    if (g) g.photos.push(p)
    else groups.push({ issue: p.issue, photos: [p] })
  }
  return (
    <div className="he-pick" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="he-pick-in">
        <div className="he-pick-top">
          <b style={{ color: 'var(--blue-ink)' }}>Palm River Post photos</b>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the captions: Year 1, tide, Halloween…" autoFocus />
          {full && <span className="he-msg bad">This memory has the most photos it can hold.</span>}
          <button type="button" className="he-b main" onClick={onClose}>Done</button>
        </div>
        <div className="he-pick-grid">
          {failed && <p className="he-msg bad">The newsletter could not be read: {failed}.</p>}
          {!photos && !failed && <p className="he-msg">Reading every issue on pra.edu.vn…</p>}
          {groups.map((g) => (
            <div key={g.issue}>
              <h4>{issueName(g.issue)}</h4>
              <div className="he-pick-row">
                {g.photos.map((p) => (
                  <button key={p.src} type="button" className={chosen.some((c) => c.src === p.src) ? 'on' : ''} onClick={() => onToggle(p)}>
                    <div className="ph" style={{ backgroundImage: `url("${smaller(p.src)}")` }} />
                    <small>{p.alt}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
