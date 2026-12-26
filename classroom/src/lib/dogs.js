// src/lib/dogs.js
// Bruno and the other dogs, for the widgets and diagrams: the dogs of Mr Bowen's word problems.
// Drawn from his own photos (December 2026), which stay out of the repo. One SVG string each, so a
// JSX widget, a template-string diagram and an image in a unit all draw the same dogs.
//
//   dog(x, y, s, look, i)   a dog sitting, facing the class. (x, y) is the floor under its middle;
//                           about 100 tall and 72 wide at scale 1. An odd i puts the tail on the
//                           other side. `look` is one of LOOKS
//   dogHead(x, y, s, look)  its head and shoulders, the middle at (x, y)
//   BRUNO                   Bruno's look. To make another dog Bruno, change this one line
//   FRIENDS                 all the others, for a crowd: Bruno is never in it twice
const INK = '#2b2b2b'
const n = (v) => Math.round(v * 10) / 10

/** A curly outline: small round bumps all the way round an ellipse. */
function curls(cx, cy, rx, ry, count, fill, width = 3) {
  const at = Array.from({ length: count }, (_, k) => { const a = (2 * Math.PI * (k + 0.5)) / count; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  const r = n(Math.hypot(at[1][0] - at[0][0], at[1][1] - at[0][1]) * 0.56)
  const rs = at.map((p, k) => { const q = at[(k + 1) % count]; return [q, n(Math.max(r, Math.hypot(q[0] - p[0], q[1] - p[1]) * 0.53))] })
  return `<path d="M ${n(at[0][0])} ${n(at[0][1])} ${rs.map(([q, k]) => `A ${k} ${k} 0 0 1 ${n(q[0])} ${n(q[1])}`).join(' ')} Z" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round"/>`
}

const eyes = (y, ring) => [-10, 10].map((x) => `${ring ? `<ellipse cx="${x}" cy="${y}" rx="5.6" ry="6.4" fill="${ring}"/>` : ''}<ellipse cx="${x}" cy="${y}" rx="4" ry="4.8" fill="#1d1715"/><circle cx="${x + 1.3}" cy="${y - 1.8}" r="1.5" fill="#fff"/>`).join('')
const nose = (y) => `<path d="M -6 ${y - 3} Q 0 ${y - 6} 6 ${y - 3} Q 5 ${y + 3} 0 ${y + 4} Q -5 ${y + 3} -6 ${y - 3} Z" fill="#1d1715"/><path d="M -3 ${y - 2.6} Q 0 ${y - 4} 2 ${y - 2.8}" fill="none" stroke="#8d8583" stroke-width="1.4" stroke-linecap="round"/>`
const smile = (y, stroke) => `<path d="M 0 ${y} V ${y + 3} Q -4 ${y + 8} -9 ${y + 4} M 0 ${y + 3} Q 4 ${y + 8} 9 ${y + 4}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
const laugh = (y) => `<path d="M -8 ${y + 2} Q 0 ${y + 5} 8 ${y + 2} Q 7 ${y + 12} 0 ${y + 12} Q -7 ${y + 12} -8 ${y + 2} Z" fill="#6b2430" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M -4.5 ${y + 9} Q 0 ${y + 5} 4.5 ${y + 9} Q 3 ${y + 11.4} 0 ${y + 11.4} Q -3 ${y + 11.4} -4.5 ${y + 9} Z" fill="#f08a96"/>`

const EARS = {
  // Bruno's: very big, round at the end, dark, held out to the sides
  wide: (e) => [-1, 1].map((d) => `<path d="M ${d * 9} -86 Q ${d * 16} -101 ${d * 29} -103 Q ${d * 39} -103 ${d * 37} -91 Q ${d * 33} -77 ${d * 19} -70 Z" fill="${e[0]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M ${d * 17} -84 Q ${d * 21} -95 ${d * 30} -97 Q ${d * 34} -96 ${d * 32} -89 Q ${d * 29} -80 ${d * 21} -76 Z" fill="${e[1]}"/>`).join(''),
  point: (e) => [-1, 1].map((d) => `<path d="M ${d * 5} -88 Q ${d * 13} -100 ${d * 22} -105 Q ${d * 28} -92 ${d * 22} -72 Z" fill="${e[0]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M ${d * 12} -87 Q ${d * 16} -94 ${d * 20.5} -97 Q ${d * 23} -89 ${d * 20.5} -79 Z" fill="${e[1]}"/>`).join(''),
}

/** Short coat: the tan dogs. */
function smooth({ coat, chest, muzzle, paws, ears, ear, brow, wear, line = INK }, i, tail) {
  const d = i % 2 ? 1 : -1
  const curl = `M ${d * 20} -8 Q ${d * 45} -8 ${d * 43} -30 Q ${d * 41} -42 ${d * 33} -38`
  return `${tail ? `<path d="${curl}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="${curl}" fill="none" stroke="${coat}" stroke-width="8.5" stroke-linecap="round"/>` : ''}
    <path d="M -27 0 Q -34 -26 -17 -50 H 17 Q 34 -26 27 0 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -11 -10 Q -15 -32 0 -46 Q 15 -32 11 -10 Q 0 -4 -11 -10 Z" fill="${chest}"/>
    <path d="M -18 -22 Q -20 -10 -18 -3 M 18 -22 Q 20 -10 18 -3 M 0 -16 V -2" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M -21 0 Q -22 -9 -11 -9 Q -1 -9 -1 0 Z M 21 0 Q 22 -9 11 -9 Q 1 -9 1 0 Z" fill="${paws}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M -13.5 -1 V -4 M -8.5 -1 V -4 M 13.5 -1 V -4 M 8.5 -1 V -4" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    ${wear || ''}
    ${EARS[ears](ear)}
    <path d="M -23 -74 Q -23 -92 0 -92 Q 23 -92 23 -74 Q 23 -64 14 -57 Q 10 -45 0 -45 Q -10 -45 -14 -57 Q -23 -64 -23 -74 Z" fill="${coat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${brow || ''}
    <path d="M -12.5 -56 Q -11 -67 0 -68 Q 11 -67 12.5 -56 Q 9 -46.5 0 -46.5 Q -9 -46.5 -12.5 -56 Z" fill="${muzzle}"/>
    ${eyes(-73)}${nose(-61)}${smile(-57, line)}`
}

/** Curly coat, ears that hang down: the poodles and the puppy. */
function curly({ coat, curl, ear, muzzle, patch, ring, line = INK, happy, top = true }, i, tail) {
  const d = i % 2 ? 1 : -1
  const c = (x, y) => `M ${x - 4} ${y} q 0 -5 4 -5 q 4 0 4 4 q 0 3 -3 3`
  return `${tail ? `<path d="M ${d * 22} -12 L ${d * 34} -27" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M ${d * 22} -12 L ${d * 34} -27" stroke="${coat}" stroke-width="4.5" stroke-linecap="round"/>${curls(d * 36, -33, 6.5, 6.5, 7, coat, 2.6)}` : ''}
    ${curls(0, -28, 24.5, 24.5, 13, coat)}
    <path d="${c(-16, -28)} ${c(15, -30)} ${c(0, -20)} ${c(-2, -36)}" fill="none" stroke="${curl}" stroke-width="2.4" stroke-linecap="round"/>
    ${curls(-12, -7, 8.5, 5, 8, coat, 2.6)}${curls(12, -7, 8.5, 5, 8, coat, 2.6)}
    ${curls(-26, -66, 6.5, 14, 9, ear, 2.8)}${curls(26, -66, 6.5, 14, 9, ear, 2.8)}
    ${curls(0, -71, 20, 18, 12, coat)}
    ${top ? `${curls(0, -90, 13, 8, 9, coat)}<ellipse cx="0" cy="-81" rx="13" ry="7" fill="${coat}"/>` : ''}
    <path d="${top ? c(-5, -90) : c(-4, -84)} ${top ? c(6, -91) : ''}" fill="none" stroke="${curl}" stroke-width="2.4" stroke-linecap="round"/>
    ${patch ? `<path d="M 3 -86 Q 12 -90 19 -82 Q 23 -72 18 -64 Q 11 -62 6 -68 Q 1 -76 3 -86 Z" fill="${patch}"/>` : ''}
    <path d="M -13 -57 Q -12 -67 0 -67 Q 12 -67 13 -57 Q 9 -48 0 -48 Q -9 -48 -13 -57 Z" fill="${muzzle}"/>
    ${eyes(-73, ring)}${nose(-62)}${happy ? laugh(-58) : smile(-58, line)}`
}

const collar = (c) => `<path d="M -16 -49 Q 0 -36 16 -49" fill="none" stroke="${INK}" stroke-width="9.5" stroke-linecap="round"/><path d="M -16 -49 Q 0 -36 16 -49" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-37" r="4.6" fill="#f2c230" stroke="${INK}" stroke-width="2"/>`
const harness = (c) => `<path d="M -19 -46 Q -8 -30 0 -29 Q 8 -30 19 -46 M 0 -29 V -15 M -25 -20 Q 0 -8 25 -20" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`

export const LOOKS = {
  // tan, a dark face, very big dark ears, a collar
  bigEars: { draw: smooth, coat: '#d2944f', chest: '#e6bb85', muzzle: '#43322d', paws: '#f0d9b8', ears: 'wide', ear: ['#5d4943', '#a98a84'], line: '#b89a8e', wear: collar('#4c5a45'),
    brow: `<path d="M -17 -80 Q -13 -84 -7 -82 M 17 -80 Q 13 -84 7 -82" fill="none" stroke="#7a4f2a" stroke-width="2.6" stroke-linecap="round"/><path d="M -12.5 -57 Q -18 -69 0 -72 Q 18 -69 12.5 -57 Z" fill="#8a6242"/>` },
  // golden, pointed ears, a white face, a pink harness
  harness: { draw: smooth, coat: '#e0a052', chest: '#fbecd2', muzzle: '#fbecd2', paws: '#fbecd2', ears: 'point', ear: ['#e0a052', '#f0c3a8'], wear: harness('#d9778c'),
    brow: '<path d="M -20 -66 Q -13 -58 -8 -54 L 8 -54 Q 13 -58 20 -66 Q 14 -56 9 -49 H -9 Q -14 -56 -20 -66 Z" fill="#fbecd2"/><ellipse cx="-10" cy="-82" rx="3.6" ry="2.2" fill="#fbecd2"/><ellipse cx="10" cy="-82" rx="3.6" ry="2.2" fill="#fbecd2"/>' },
  // light brown, pointed ears
  fawn: { draw: smooth, coat: '#e9c394', chest: '#f8e8d0', muzzle: '#d2a06c', paws: '#f8e8d0', ears: 'point', ear: ['#d2a06c', '#8f6d57'] },
  whitePoodle: { draw: curly, coat: '#fdfaf4', curl: '#d8cbb4', ear: '#f4ebdc', muzzle: '#f3e6d3' },
  greyPoodle: { draw: curly, coat: '#bdb8b1', curl: '#827d78', ear: '#67615f', muzzle: '#e4dfd7' },
  brownPoodle: { draw: curly, coat: '#94592f', curl: '#5f3519', ear: '#7a4623', muzzle: '#b47c4d' },
  blackPoodle: { draw: curly, coat: '#4b4a53', curl: '#85838f', ear: '#3a3941', muzzle: '#64626d', ring: '#77747f', line: '#1d1715' },
  // the white puppy with one black eye
  patch: { draw: curly, coat: '#fdf3e4', curl: '#dcc9ac', ear: '#fbecd8', muzzle: '#fffaf1', patch: '#38312f', happy: true, top: false },
}

export const BRUNO = LOOKS.bigEars
export const FRIENDS = ['brownPoodle', 'harness', 'whitePoodle', 'patch', 'blackPoodle', 'fawn', 'greyPoodle', 'bigEars'].map((k) => LOOKS[k]).filter((l) => l !== BRUNO)

const drawn = (look, i, tail) => look.draw(look, i, tail)
export const dog = (x, y, s, look, i = 0) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${drawn(look, i, true)}</g>`
export const dogHead = (x, y, s, look) => `<svg x="${n(x - 40 * s)}" y="${n(y - 36 * s)}" width="${n(80 * s)}" height="${n(70 * s)}" viewBox="-40 -106 80 70">${drawn(look, 0, false)}</svg>`
