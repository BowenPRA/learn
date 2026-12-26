// A number typed into a slot on the picture. The right one lands by itself a moment after it is
// typed, so nobody has to press Check for it. A wrong one is never marked by itself: it waits for
// Check or Enter, so a slip can be put right. `waiting` is true while it waits, for "Press Check."
//
//   const slot = useTyped({ want, onRight, onMiss })     onMiss(the number typed)
//   <NumberRow typing={slot} …/>   <Go disabled={!slot.value} onClick={slot.check}>Check</Go>
import { useEffect, useRef, useState } from 'react'
import { numberMark } from '../../utils/sequenceMarks.js'

export function useTyped({ want, onRight, onMiss }) {
  const [value, setValue] = useState('')
  const [bad, setBad] = useState(0) // counts the misses, to shake the slot
  const [waiting, setWaiting] = useState(false)
  const timer = useRef(0)
  const now = useRef(null)
  useEffect(() => { now.current = { want, onRight, onMiss } })
  useEffect(() => () => clearTimeout(timer.current), [])
  const mark = (v) => {
    clearTimeout(timer.current)
    const how = numberMark(v, now.current.want)
    if (how === 'none') return
    setValue(''); setWaiting(false)
    if (how === 'right') { now.current.onRight(); return }
    setBad((n) => n + 1)
    now.current.onMiss(Number(String(v).replace(/[\s,]/g, '').replace('−', '-')))
  }
  const type = (v) => {
    const clean = v.replace(/[^\d−-]/g, '').slice(0, 6)
    setValue(clean); setWaiting(false)
    clearTimeout(timer.current)
    if (clean) timer.current = setTimeout(() => { if (numberMark(clean, now.current.want) === 'right') mark(clean); else setWaiting(true) }, 750)
  }
  return { value, bad, waiting, type, check: (e) => { e?.preventDefault?.(); mark(value) } }
}
