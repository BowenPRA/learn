// A number typed into a slot on the picture. The right one lands by itself a moment after it is
// typed, so nobody has to press Check for it; Check and Enter work too. A shorter number than the
// answer waits for Check, so a student who types slowly is not marked half way.
//
//   const slot = useTyped({ want, onRight, onMiss })     onMiss(the number typed)
//   <NumberRow typing={slot} …/>   <Go disabled={!slot.value} onClick={slot.check}>Check</Go>
import { useEffect, useRef, useState } from 'react'
import { numberMark } from '../../utils/sequenceMarks.js'

export function useTyped({ want, onRight, onMiss }) {
  const [value, setValue] = useState('')
  const [bad, setBad] = useState(0) // counts the misses, to shake the slot
  const timer = useRef(0)
  const now = useRef(null)
  useEffect(() => { now.current = { want, onRight, onMiss } })
  useEffect(() => () => clearTimeout(timer.current), [])
  const mark = (v) => {
    clearTimeout(timer.current)
    const how = numberMark(v, now.current.want)
    if (how === 'none') return
    setValue('')
    if (how === 'right') { now.current.onRight(); return }
    setBad((n) => n + 1)
    now.current.onMiss(Number(String(v).replace(/[\s,]/g, '').replace('−', '-')))
  }
  const type = (v) => {
    const clean = v.replace(/[^\d−-]/g, '').slice(0, 6)
    setValue(clean)
    clearTimeout(timer.current)
    if (want != null && clean.length >= String(want).length) timer.current = setTimeout(() => mark(clean), 750)
  }
  return { value, bad, type, check: (e) => { e?.preventDefault?.(); mark(value) } }
}
