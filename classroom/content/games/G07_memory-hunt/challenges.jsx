// content/games/G07_memory-hunt/challenges.jsx
// The bonus question at the bottom of a memory's page: one short multiple-
// choice question, one try, CHALLENGE_PTS for the right answer, then a line
// about it. A family's points come from finding memories; this is the extra.
// `saved` is what the family answered last time, so a memory opened again
// shows it answered.
import { useState } from 'react'
import { CHALLENGE_PTS } from './hunt.js'

export const CH_CSS = `
.mh-ch { background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: var(--shadow); padding: 16px 16px 14px }
.mh-ch-lbl { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 800; letter-spacing: .08em; color: var(--green-deep); text-transform: uppercase }
.mh-ch-lbl b { white-space: nowrap; color: var(--sun-ink); background: var(--sun-pale); box-shadow: inset 0 0 0 1.5px var(--sun); border-radius: 999px; padding: 2px 9px; letter-spacing: 0 }
.mh-ch-lbl b.got { color: #fff; background: var(--green); box-shadow: none }
.mh-ch h3 { margin: 6px 0 0; font-size: 19px; line-height: 1.2; font-weight: 800; color: var(--blue-ink) }
.mh-opts { display: grid; gap: 8px; margin-top: 12px }
.mh-opt { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 54px; padding: 8px 14px; border-radius: 16px; border: 2px solid var(--line); background: #fff;
  font: inherit; text-align: left; color: var(--blue-ink); cursor: pointer; transition: transform .15s, border-color .2s, background .2s }
.mh-opt:active { transform: scale(.98) }
.mh-opt .mh-l { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--blue-pale); color: var(--blue-deep); font-weight: 800; font-size: 15px }
.mh-opt b { display: block; font-size: 16.5px; font-weight: 700; line-height: 1.2 }
.mh-opt.right { border-color: var(--green); background: var(--green-pale) }
.mh-opt.right .mh-l { background: var(--green); color: #fff }
.mh-opt.wrong { border-color: var(--coral); background: var(--coral-pale) }
.mh-opt.wrong .mh-l { background: var(--coral); color: #fff }
.mh-opt.dim { opacity: .55 }
.mh-after { margin-top: 12px; padding: 11px 13px; border-radius: 14px; background: var(--blue-pale); font-size: 15px; line-height: 1.4; color: var(--blue-ink); font-weight: 500 }
.mh-after.good { background: var(--green-pale) }
.mh-after strong { display: block; font-size: 16px; font-weight: 800; margin-bottom: 2px }
`

const Vn = ({ children }) => (children ? <span className="mh-vn">{children}</span> : null)

/** The bonus question for a memory, or nothing if it has none. */
export function Challenge({ ch, saved, onDone }) {
  const [pick, setPick] = useState(saved?.data?.pick ?? null)
  if (!ch || ch.kind !== 'choice' || !(ch.options?.length >= 2)) return null
  const done = pick !== null
  const right = pick === ch.answer
  const choose = (i) => {
    if (done) return
    setPick(i)
    onDone({ pts: i === ch.answer ? CHALLENGE_PTS : 0, right: i === ch.answer, data: { pick: i } })
  }
  return (
    <section className="mh-ch">
      <div className="mh-ch-lbl">
        <span>Bonus question<span className="mh-vn" style={{ letterSpacing: 0, textTransform: 'none', fontSize: 12.5, marginTop: 0 }}>Câu hỏi thưởng</span></span>
        <b className={done ? 'got' : ''}>+{done ? (right ? CHALLENGE_PTS : 0) : CHALLENGE_PTS} ★</b>
      </div>
      <h3>{ch.q}<Vn>{ch.qVn}</Vn></h3>
      <div className="mh-opts">
        {ch.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={`mh-opt ${done ? (i === ch.answer ? 'right' : i === pick ? 'wrong' : 'dim') : ''}`}
            onClick={() => choose(i)}
            aria-pressed={pick === i}
          >
            <span className="mh-l">{done && i === ch.answer ? '✓' : done && i === pick ? '✗' : 'ABCD'[i]}</span>
            <span><b>{o.t}</b><Vn>{o.tVn}</Vn></span>
          </button>
        ))}
      </div>
      {done && (
        <div className={`mh-after ${right ? 'good' : ''}`}>
          <strong>{right ? 'Right!' : 'Not this time.'}<Vn>{right ? 'Đúng rồi!' : 'Tiếc quá, chưa đúng.'}</Vn></strong>
          {ch.after}
          <Vn>{ch.afterVn}</Vn>
        </div>
      )}
    </section>
  )
}
