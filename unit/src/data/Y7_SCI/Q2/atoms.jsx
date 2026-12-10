// Question 7 — the atoms in each box of the sort (try.jsx SORT): the student puts the
// paper's descriptions under element, compound and alloy, and each box shows its atoms as
// the evidence. Element: one type of atom (copper). Compound: two types of atom bonded in
// pairs, packed as a solid. Alloy: copper with bigger tin atoms mixed in, not bonded; the
// tin atoms push the rows out of line (as in 5.3). All three are packed solids, so none of
// them looks like "atoms that are free to move", one of the paper's wrong descriptions.
const INK = '#2b2b2b'
const COPPER = '#d07a3a'
const TIN = '#9aa5ad'
const RED = '#d64541'
const WHITE = '#ffffff'

const VB = '0 0 230 94'
const Svg = ({ children, label }) => (
  <svg viewBox={VB} className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>{children}</svg>
)

export function ElementPic() {
  const out = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) out.push(<circle key={`${r}-${c}`} cx={22 + c * 31} cy={16 + r * 30} r="14" fill={COPPER} stroke={INK} strokeWidth="1.5" />)
  return <Svg label="one type of atom">{out}</Svg>
}

export function CompoundPic() {
  const out = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 26 + c * 54 + (r % 2) * 10
    const y = 16 + r * 30
    out.push(
      <g key={`${r}-${c}`}>
        <circle cx={x + 17} cy={y} r="10" fill={WHITE} stroke={INK} strokeWidth="1.5" />
        <circle cx={x} cy={y} r="14" fill={RED} stroke={INK} strokeWidth="1.5" />
      </g>,
    )
  }
  return <Svg label="two types of atom bonded in pairs">{out}</Svg>
}

// Copper on a grid; five tin atoms take copper's place, and their neighbours move out.
const TIN_AT = new Set(['0-1', '1-4', '2-2', '0-6', '2-6'])
export function AlloyPic() {
  const out = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const tin = TIN_AT.has(`${r}-${c}`)
    let dx = 0
    let dy = 0
    for (const k of TIN_AT) {
      const [tr, tc] = k.split('-').map(Number)
      if (tr === r && tc === c) continue
      if (Math.abs(tr - r) <= 1 && Math.abs(tc - c) <= 1) { dx += Math.sign(c - tc) * 2.5; dy += Math.sign(r - tr) * 2 }
    }
    out.push(<circle key={`${r}-${c}`} cx={22 + c * 31 + dx} cy={16 + r * 30 + dy} r={tin ? 15 : 11.5} fill={tin ? TIN : COPPER} stroke={INK} strokeWidth="1.5" />)
  }
  return <Svg label="two types of metal atom mixed">{out}</Svg>
}
