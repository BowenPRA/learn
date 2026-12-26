// The marks of one screen as they come in: full at the first try, half after a mistake.
import { useState } from 'react'
import { worth } from '../../../utils/nthMarks.js'

/** `miss()` counts a mistake; `right(of)` gives the marks of this step and returns all of them so far. */
export function useMarks() {
  const [api] = useState(() => {
    let misses = 0
    let got = 0
    return { miss: () => { misses += 1; return misses }, right: (of = 1) => { got += worth(misses, of); misses = 0; return got } }
  })
  return api
}
