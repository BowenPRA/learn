// Finish the sentences: tap a tile and it drops into the gap it fits. A tile that fits no gap is
// crossed out and says why. `lines`: [[ 'words', { gap: 'a' }, ' more words' ], …] (triples for
// each piece of text). `tiles`: [{ id, words: [en, fr, he], gap?, why?: [en, fr, he] }].
// `strict`: a tile only goes into the orange gap; one that belongs in another gap says its `why`.
import { useState } from 'react'
import { Gap, Tile } from './kit.jsx'
import { pick3 } from './kit.js'

export default function Sentences({ lang, lines, tiles, full = false, onMiss, onFill, onAll, size = 34, columns = '', strict = false }) {
  const [filled, setFilled] = useState(() => (full ? Object.fromEntries(tiles.filter((x) => x.gap).map((x) => [x.gap, x.id])) : {}))
  const [wrong, setWrong] = useState([])
  const [early, setEarly] = useState(0) // right words for another gap (strict)
  const gaps = lines.flat().filter((p) => p.gap).map((p) => p.gap)
  const open = gaps.find((g) => !filled[g])
  const pick = (tile) => {
    if (strict && tile.gap && tile.gap !== open) { setEarly((n) => n + 1); onMiss?.(tile.why ? pick3(lang, tile.why) : '', wrong.length + early + 1); return }
    if (!tile.gap || filled[tile.gap]) {
      setWrong((w) => [...w, tile.id])
      onMiss?.(tile.why ? pick3(lang, tile.why) : '', wrong.length + 1)
      return
    }
    const now = { ...filled, [tile.gap]: tile.id }
    setFilled(now)
    if (gaps.every((g) => now[g])) onAll?.(wrong.length + early); else onFill?.(tile.gap)
  }
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="flex w-full flex-col items-center gap-[clamp(0.8rem,2.6vh,1.8rem)] text-center">
      <div className="flex flex-col items-center gap-[0.4em] font-black leading-[1.35]" style={{ fontSize: size }}>
        {lines.map((line, n) => (
          <p key={n} className="text-balance">
            {line.map((p, k) => {
              if (!p.gap) return <span key={k}>{pick3(lang, p)}</span>
              const tile = tiles.find((x) => x.id === filled[p.gap])
              return <Gap key={k} wide={p.wide} next={p.gap === open}>{tile ? pick3(lang, tile.words) : null}</Gap>
            })}
          </p>
        ))}
      </div>
      {open && (
        <div className={`grid w-full max-w-4xl gap-2.5 sm:gap-3 ${columns}`}>
          {tiles.map((x) => <Tile key={x.id} state={Object.values(filled).includes(x.id) ? 'used' : wrong.includes(x.id) ? 'wrong' : 'idle'} onClick={() => pick(x)}>{pick3(lang, x.words)}</Tile>)}
        </div>
      )}
    </div>
  )
}
