// unit/src/data/Y7_SCI/Q2/pictures.js
// The Quarter 2 Review's pictures, drawn for the paper's questions: the television (4),
// the butterfly (6), the planets table (8), the penguin key (10), the two tubes (11), the
// pool (15), the two snakes (16) and the element X table (17). Each one with its words in
// English, French or Hebrew: `pic.planets('fr')`. The review shows them beside the
// question; the answers walk-through shows them again.
//
// House style (docs/LESSON-PLAYBOOK.md §5): a white plate, dark ink outlines, pale flat
// fills, labels in the book's orange on thin leaders.

const INK = '#2b2b2b'
const KEY = '#c25e12'
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

/** Escape text for SVG. */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * One line of SVG text. In Hebrew the text runs right to left and its anchor flips, so a
 * label that starts at x in English ends at x in Hebrew and keeps its side of the leader.
 */
function T(lang, x, y, s, { size = 22, weight = 700, anchor = 'start', fill = INK, italic = false } = {}) {
  const flip = { start: 'end', middle: 'middle', end: 'start' }
  const a = lang === 'he' ? flip[anchor] : anchor
  const dir = lang === 'he' ? ' direction="rtl"' : ''
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${a}"${dir}${italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`
}

/** Several lines, centred on x, the first baseline at y. */
const lines = (lang, x, y, arr, opts = {}, gap = (opts.size || 22) * 1.25) =>
  arr.map((s, i) => T(lang, x, y + i * gap, s, { anchor: 'middle', ...opts })).join('')

const W = (lang, en, fr, he) => (lang === 'fr' ? fr : lang === 'he' ? he : en)

// ── 4 The television ────────────────────────────────────────────────────────────
export function tv() {
  return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="a television plugged in">
  <rect x="0" y="0" width="640" height="400" rx="16" fill="#ffffff"/>
  <rect x="34" y="84" width="74" height="96" rx="8" fill="#f1f3f5" stroke="${INK}" stroke-width="3"/>
  <rect x="52" y="104" width="38" height="44" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <circle cx="64" cy="122" r="4" fill="${INK}"/><circle cx="78" cy="122" r="4" fill="${INK}"/>
  <path d="M71 148 C 71 250, 150 270, 205 262" fill="none" stroke="${INK}" stroke-width="4"/>
  <rect x="190" y="52" width="410" height="262" rx="12" fill="#2f3439" stroke="${INK}" stroke-width="3"/>
  <rect x="206" y="66" width="378" height="232" rx="4" fill="#e6f2fa"/>
  <path d="M206 236 Q 300 168, 380 220 T 584 214 L 584 298 L 206 298 Z" fill="#9fd08a"/>
  <circle cx="512" cy="118" r="26" fill="#ffd34d"/>
  <path d="M370 314 L 420 314 L 430 344 L 360 344 Z" fill="#2f3439"/>
  <rect x="318" y="344" width="154" height="12" rx="4" fill="#2f3439"/>
</svg>`
}

// ── 6 The butterfly ─────────────────────────────────────────────────────────────
export function butterfly() {
  const wing = (s) => `<g transform="translate(250 178) scale(${s} 1)">
    <path d="M4 -6 C 40 -150, 196 -176, 190 -78 C 186 -26, 110 -4, 4 -2 Z" fill="#f2b45a" stroke="${INK}" stroke-width="3"/>
    <path d="M4 6 C 100 4, 176 54, 132 118 C 92 168, 30 90, 4 30 Z" fill="#e58f3c" stroke="${INK}" stroke-width="3"/>
    <circle cx="128" cy="-84" r="20" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="128" cy="-84" r="9" fill="${INK}"/>
    <circle cx="84" cy="74" r="12" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>
    <path d="M8 -86 C 20 -132, 34 -152, 52 -166" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="52" cy="-166" r="5" fill="${INK}"/>
  </g>`
  return `<svg viewBox="0 0 500 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="a butterfly">
  <rect x="0" y="0" width="500" height="360" rx="16" fill="#ffffff"/>
  ${wing(1)}${wing(-1)}
  <ellipse cx="250" cy="196" rx="11" ry="84" fill="#3a3530"/>
  <circle cx="250" cy="102" r="15" fill="#3a3530"/>
</svg>`
}

// ── 8 The planets ───────────────────────────────────────────────────────────────
export const PLANETS = [
  { id: 'mercury', en: 'Mercury', fr: 'Mercure', he: 'כוכב חמה', mass: 0.06, g: 0.4 },
  { id: 'mars', en: 'Mars', fr: 'Mars', he: 'מאדים', mass: 0.1, g: 0.4 },
  { id: 'venus', en: 'Venus', fr: 'Vénus', he: 'נוגה', mass: 0.8, g: 0.9 },
  { id: 'earth', en: 'Earth', fr: 'Terre', he: 'כדור הארץ', mass: 1, g: 1.0 },
  { id: 'uranus', en: 'Uranus', fr: 'Uranus', he: 'אורנוס', mass: 15, g: 0.9 },
  { id: 'neptune', en: 'Neptune', fr: 'Neptune', he: 'נפטון', mass: 17, g: 1.1 },
  { id: 'saturn', en: 'Saturn', fr: 'Saturne', he: 'שבתאי', mass: 95, g: 0.9 },
  { id: 'jupiter', en: 'Jupiter', fr: 'Jupiter', he: 'צדק', mass: 318, g: 2.4 },
]
/** A number as the table prints it: 1 and 1.0 as on the paper. */
export const num = (v, g) => (g ? v.toFixed(1) : String(v))

export function planets(lang = 'en') {
  const rowH = 50
  const top = 112
  const xs = [150, 360, 530]
  let rows = ''
  PLANETS.forEach((p, i) => {
    const y = top + i * rowH
    rows += `<rect x="40" y="${y}" width="580" height="${rowH}" fill="${i % 2 ? '#ffffff' : '#f6f8fa'}"/>`
    rows += T(lang, xs[0], y + 33, W(lang, p.en, p.fr, p.he), { anchor: 'middle', size: 24, weight: 700 })
    rows += T('en', xs[1], y + 33, num(p.mass), { anchor: 'middle', size: 24, weight: 700 })
    rows += T('en', xs[2], y + 33, num(p.g, true), { anchor: 'middle', size: 24, weight: 700 })
  })
  const heads = [W(lang, 'planet', 'planète', 'כוכב לכת'), W(lang, 'mass', 'masse', 'מסה'), W(lang, 'gravity', 'gravité', 'כוח משיכה')]
  const sub = W(lang, '(Earth = 1)', '(Terre = 1)', '(כדור הארץ = 1)')
  return `<svg viewBox="0 0 660 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="table of planets">
  <rect x="0" y="0" width="660" height="540" rx="16" fill="#ffffff"/>
  <rect x="40" y="24" width="580" height="88" fill="#e8eef3"/>
  ${T(lang, xs[0], 76, heads[0], { anchor: 'middle', size: 24, weight: 900 })}
  ${T(lang, xs[1], 62, heads[1], { anchor: 'middle', size: 24, weight: 900 })}
  ${T(lang, xs[1], 94, sub, { anchor: 'middle', size: 19, weight: 800 })}
  ${T(lang, xs[2], 62, heads[2], { anchor: 'middle', size: 24, weight: 900 })}
  ${T(lang, xs[2], 94, sub, { anchor: 'middle', size: 19, weight: 800 })}
  ${rows}
  <rect x="40" y="24" width="580" height="${top - 24 + PLANETS.length * rowH}" fill="none" stroke="${INK}" stroke-width="3"/>
  <line x1="260" y1="24" x2="260" y2="${top + PLANETS.length * rowH}" stroke="${INK}" stroke-width="2"/>
  <line x1="450" y1="24" x2="450" y2="${top + PLANETS.length * rowH}" stroke="${INK}" stroke-width="2"/>
  <line x1="40" y1="${top}" x2="620" y2="${top}" stroke="${INK}" stroke-width="2.5"/>
</svg>`
}

// ── 10 The penguins and their key ───────────────────────────────────────────────
export const PENGUINS = [
  {
    id: 'A', name: 'adelie',
    facts: [
      ['white ring around eye', 'anneau blanc autour de l’œil', 'טבעת לבנה סביב העין'],
      ['average height 0.6 m', 'taille moyenne 0,6 m', 'גובה ממוצע 0.6 מ׳'],
      ['feeds mainly on fish', 'se nourrit surtout de poissons', 'ניזון בעיקר מדגים'],
      ['lays two eggs each breeding season', 'pond deux œufs à chaque saison de reproduction', 'מטיל שתי ביצים בכל עונת רבייה'],
    ],
  },
  {
    id: 'B', name: 'emperor',
    facts: [
      ['orange glow on cheeks', 'reflet orange sur les joues', 'זוהר כתום על הלחיים'],
      ['average height 1.2 m', 'taille moyenne 1,2 m', 'גובה ממוצע 1.2 מ׳'],
      ['feeds on fish and krill', 'se nourrit de poissons et de krill', 'ניזון מדגים ומקְריל'],
      ['only lays one egg each breeding season', 'ne pond qu’un œuf à chaque saison de reproduction', 'מטיל רק ביצה אחת בכל עונת רבייה'],
    ],
  },
  {
    id: 'C', name: 'chinstrap',
    facts: [
      ['small black band running under chin', 'petite bande noire sous le menton', 'פס שחור קטן מתחת לסנטר'],
      ['average height 0.6 m', 'taille moyenne 0,6 m', 'גובה ממוצע 0.6 מ׳'],
      ['feeds on krill and fish', 'se nourrit de krill et de poissons', 'ניזון מקְריל ומדגים'],
      ['lays two eggs each breeding season', 'pond deux œufs à chaque saison de reproduction', 'מטיל שתי ביצים בכל עונת רבייה'],
    ],
  },
  {
    id: 'D', name: 'african',
    facts: [
      ['black speckle on chest', 'taches noires sur la poitrine', 'נקודות שחורות על החזה'],
      ['average height 0.6 m', 'taille moyenne 0,6 m', 'גובה ממוצע 0.6 מ׳'],
      ['feeds on small fish and squid', 'se nourrit de petits poissons et de calmars', 'ניזון מדגים קטנים ומדיונונים'],
      ['lays two eggs each breeding season', 'pond deux œufs à chaque saison de reproduction', 'מטיל שתי ביצים בכל עונת רבייה'],
    ],
  },
]
export const PENGUIN_NAMES = {
  king: ['king penguin', 'manchot royal', 'פינגווין מלכותי'],
  emperor: ['emperor penguin', 'manchot empereur', 'פינגווין קיסרי'],
  adelie: ['adelie penguin', 'manchot Adélie', 'פינגווין אדלי'],
  african: ['african penguin', 'manchot du Cap', 'פינגווין אפריקני'],
  chinstrap: ['chinstrap penguin', 'manchot à jugulaire', 'פינגווין רצועת-סנטר'],
}
/** The key's four questions, each as the lines it is drawn in. */
export const KEY_QS = {
  q1: [['Is the average height of the', 'penguin more than 0.8 m?'], ['La taille moyenne du manchot', 'est-elle de plus de 0,8 m ?'], ['האם הגובה הממוצע של', 'הפינגווין יותר מ-0.8 מ׳?']],
  q2: [['Is the average height of the', 'penguin less than 1.0 m?'], ['La taille moyenne du manchot', 'est-elle de moins de 1,0 m ?'], ['האם הגובה הממוצע של', 'הפינגווין פחות מ-1.0 מ׳?']],
  q3: [['Does the penguin have a', 'white ring around its eyes?'], ['Le manchot a-t-il un anneau', 'blanc autour des yeux ?'], ['האם יש לפינגווין', 'טבעת לבנה סביב העיניים?']],
  q4: [['Does the penguin have black', 'speckles on its chest?'], ['Le manchot a-t-il des taches', 'noires sur la poitrine ?'], ['האם יש לפינגווין', 'נקודות שחורות על החזה?']],
}
/** Where each box of the key is drawn: { x, y } is its top centre. */
export const KEY_BOX = {
  q1: { x: 500, y: 20, w: 400 },
  q2: { x: 250, y: 168, w: 380 },
  q3: { x: 730, y: 168, w: 380 },
  king: { x: 130, y: 330, w: 200 },
  emperor: { x: 370, y: 330, w: 200 },
  adelie: { x: 600, y: 330, w: 200 },
  q4: { x: 850, y: 330, w: 280 },
  african: { x: 735, y: 486, w: 210 },
  chinstrap: { x: 965, y: 486, w: 210 },
}
/** The key's branches: from a question, yes to one box and no to another. */
export const KEY_TREE = [
  { from: 'q1', yes: 'q2', no: 'q3' },
  { from: 'q2', yes: 'king', no: 'emperor' },
  { from: 'q3', yes: 'adelie', no: 'q4' },
  { from: 'q4', yes: 'african', no: 'chinstrap' },
]
const L3 = (lang, three) => (lang === 'fr' ? three[1] : lang === 'he' ? three[2] : three[0])
export const boxH = (id) => (id.startsWith('q') ? 82 : 66)

/**
 * The key as one SVG. `lit` (optional) = { boxes: Set of ids, edges: Set of 'q1:yes' } to
 * light the path one penguin takes (the walk-through's Walk the Key); unlit parts grey.
 */
export function penguinKey(lang = 'en', lit = null) {
  const on = (id) => !lit || lit.boxes.has(id)
  const edgeOn = (k) => !lit || lit.edges.has(k)
  let s = ''
  for (const b of KEY_TREE) {
    const f = KEY_BOX[b.from]
    const y0 = f.y + boxH(b.from)
    const y1 = y0 + 22
    for (const side of ['yes', 'no']) {
      const t = KEY_BOX[b[side]]
      const k = `${b.from}:${side}`
      const col = edgeOn(k) ? (lit ? KEY : INK) : '#c9cfd4'
      const w = edgeOn(k) && lit ? 5 : 3
      s += `<path d="M${f.x} ${y0} L ${f.x} ${y1} L ${t.x} ${y1} L ${t.x} ${t.y - 4}" fill="none" stroke="${col}" stroke-width="${w}"/>`
      s += `<path d="M${t.x - 8} ${t.y - 14} L ${t.x} ${t.y - 2} L ${t.x + 8} ${t.y - 14}" fill="none" stroke="${col}" stroke-width="${w}"/>`
      const lx = (f.x + t.x) / 2
      s += T(lang, lx, y1 - 8, side === 'yes' ? W(lang, 'yes', 'oui', 'כן') : W(lang, 'no', 'non', 'לא'), { anchor: 'middle', size: 21, weight: 800, fill: edgeOn(k) ? (lit ? KEY : INK) : '#b0b7bd' })
    }
  }
  for (const [id, b] of Object.entries(KEY_BOX)) {
    const h = boxH(id)
    const isQ = id.startsWith('q')
    const lit1 = on(id)
    const fill = !lit1 ? '#f4f5f6' : lit && !isQ ? '#fff1e3' : isQ ? '#ffffff' : '#eef6ee'
    const stroke = !lit1 ? '#c9cfd4' : lit ? KEY : INK
    s += `<rect x="${b.x - b.w / 2}" y="${b.y}" width="${b.w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${lit && lit1 ? 4 : 3}"/>`
    const col = lit1 ? INK : '#a8b0b6'
    if (isQ) s += lines(lang, b.x, b.y + 34, L3(lang, KEY_QS[id]), { size: 21, weight: 700, fill: col }, 27)
    else s += T(lang, b.x, b.y + 41, L3(lang, PENGUIN_NAMES[id]), { anchor: 'middle', size: 21, weight: 800, fill: col })
  }
  return `<svg viewBox="0 0 1100 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="dichotomous key">
  <rect x="0" y="0" width="1100" height="580" rx="16" fill="#ffffff"/>
  ${s}
</svg>`
}

// ── 11 The two tubes ────────────────────────────────────────────────────────────
export function tubes(lang = 'en') {
  const tube = (x, label) => `
    <rect x="${x}" y="40" width="120" height="440" fill="#f3f8fc" stroke="none"/>
    <line x1="${x}" y1="40" x2="${x}" y2="480" stroke="${INK}" stroke-width="4"/>
    <line x1="${x + 120}" y1="40" x2="${x + 120}" y2="480" stroke="${INK}" stroke-width="4"/>
    <rect x="${x - 18}" y="24" width="156" height="18" rx="4" fill="#c7ced4" stroke="${INK}" stroke-width="3"/>
    <rect x="${x - 18}" y="478" width="156" height="18" rx="4" fill="#c7ced4" stroke="${INK}" stroke-width="3"/>
    ${T(lang, x + 60, 530, label, { anchor: 'middle', size: 26, weight: 900 })}`
  const feather = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">
    <path d="M0 -48 C -22 -20, -20 30, 0 52 C 20 30, 22 -20, 0 -48 Z" fill="#d9dee3" stroke="${INK}" stroke-width="2.5"/>
    <line x1="0" y1="-60" x2="0" y2="62" stroke="${INK}" stroke-width="3"/></g>`
  const stone = (x, y) => `<path d="M${x - 15} ${y - 6} L ${x} ${y - 13} L ${x + 16} ${y - 5} L ${x + 14} ${y + 9} L ${x - 2} ${y + 13} L ${x - 16} ${y + 5} Z" fill="#6f7479" stroke="${INK}" stroke-width="2.5"/>`
  const ml = (x, y) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 40}" stroke="#9aa3aa" stroke-width="2.5"/>`
  return `<svg viewBox="0 0 640 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="two tubes">
  <rect x="0" y="0" width="640" height="560" rx="16" fill="#ffffff"/>
  ${tube(180, W(lang, 'air', 'air', 'אוויר'))}
  ${tube(420, W(lang, 'vacuum', 'vide', 'ואקום'))}
  ${feather(226, 150, -12)}
  ${stone(256, 446)}${ml(248, 380)}${ml(262, 386)}
  ${feather(462, 300, 10)}${stone(496, 318)}
  ${ml(456, 228)}${ml(470, 232)}${ml(490, 256)}${ml(504, 260)}
  <line x1="214" y1="150" x2="130" y2="150" stroke="${KEY}" stroke-width="2.5"/><circle cx="214" cy="150" r="4" fill="${KEY}"/>
  ${T(lang, 122, 158, W(lang, 'feather', 'plume', 'נוצה'), { anchor: 'end', size: 24, weight: 800, fill: KEY })}
  <line x1="242" y1="446" x2="130" y2="420" stroke="${KEY}" stroke-width="2.5"/><circle cx="242" cy="446" r="4" fill="${KEY}"/>
  ${T(lang, 122, 428, W(lang, 'stone', 'pierre', 'אבן'), { anchor: 'end', size: 24, weight: 800, fill: KEY })}
</svg>`
}

// ── 15 The pool ────────────────────────────────────────────────────────────────
export function pool(lang = 'en') {
  let steps = 'M70 330'
  for (let i = 0; i < 8; i++) steps += ` l 0 -30 l 30 0`
  let rails = ''
  for (let i = 0; i < 4; i++) rails += `<line x1="${86 + i * 60}" y1="${296 - i * 60}" x2="${86 + i * 60}" y2="${226 - i * 60}" stroke="#7d868d" stroke-width="3"/>`
  let waves = ''
  for (let x = 80; x < 760; x += 120) waves += `<path d="M${x} 400 q 15 -10 30 0 t 30 0" fill="none" stroke="#7fb2d6" stroke-width="3"/>`
  let splash = ''
  for (let a = 30; a <= 150; a += 20) {
    const r = (a * Math.PI) / 180
    splash += `<line x1="${640 + Math.cos(r) * 22}" y1="${352 - Math.sin(r) * 22}" x2="${640 + Math.cos(r) * 62}" y2="${352 - Math.sin(r) * 62}" stroke="#4a8fc4" stroke-width="5" stroke-linecap="round"/>`
  }
  return `<svg viewBox="0 0 820 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="steps, platform and pool">
  <rect x="0" y="0" width="820" height="470" rx="16" fill="#ffffff"/>
  <rect x="20" y="352" width="780" height="98" fill="#dcecf8"/>
  <line x1="20" y1="352" x2="800" y2="352" stroke="#4a8fc4" stroke-width="3"/>
  ${waves}
  <rect x="20" y="330" width="52" height="40" fill="#c7ced4" stroke="${INK}" stroke-width="3"/>
  <path d="${steps}" fill="none" stroke="${INK}" stroke-width="4"/>
  <path d="M70 330 L 310 90" stroke="${INK}" stroke-width="3"/>
  <path d="M86 256 L 326 16 L 352 16" fill="none" stroke="#7d868d" stroke-width="4"/>
  ${rails}
  <path d="M300 104 C 280 200, 270 280, 268 352" fill="none" stroke="${INK}" stroke-width="4"/>
  <path d="M326 104 C 306 200, 296 280, 294 352" fill="none" stroke="${INK}" stroke-width="4"/>
  <rect x="310" y="88" width="250" height="16" fill="#5f666c" stroke="${INK}" stroke-width="2"/>
  ${splash}
  <ellipse cx="640" cy="354" rx="54" ry="10" fill="#4a8fc4"/>
  <line x1="160" y1="210" x2="120" y2="150" stroke="${KEY}" stroke-width="2.5"/><circle cx="160" cy="210" r="4" fill="${KEY}"/>
  ${T(lang, 118, 140, W(lang, 'steps', 'marches', 'מדרגות'), { anchor: 'end', size: 24, weight: 800, fill: KEY })}
  <line x1="520" y1="88" x2="560" y2="46" stroke="${KEY}" stroke-width="2.5"/><circle cx="520" cy="88" r="4" fill="${KEY}"/>
  ${T(lang, 566, 44, W(lang, 'platform', 'plateforme', 'במה'), { size: 24, weight: 800, fill: KEY })}
  <line x1="668" y1="300" x2="700" y2="250" stroke="${KEY}" stroke-width="2.5"/><circle cx="668" cy="300" r="4" fill="${KEY}"/>
  ${T(lang, 560, 236, W(lang, 'splash in the water', 'plouf dans l’eau', 'התזה במים'), { size: 24, weight: 800, fill: KEY })}
</svg>`
}

// ── 16 The two snakes ───────────────────────────────────────────────────────────
const BODY = 'M0 30 C 80 30, 100 110, 180 110 C 260 110, 240 -30, 330 -30 C 400 -30, 400 50, 480 50'
// The paper's two: a dark snake with pale blotches along its back, and a pale snake with
// dark bands across it. The pattern is the only difference a key question can use.
export function snakes(lang = 'en') {
  return `<svg viewBox="0 0 1180 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="two snakes">
  <rect x="0" y="0" width="1180" height="340" rx="16" fill="#ffffff"/>
  <g transform="translate(40 120)">
    <path d="${BODY}" fill="none" stroke="#2f2b28" stroke-width="44" stroke-linecap="round"/>
    <path d="${BODY}" fill="none" stroke="#d9d1c3" stroke-width="16" stroke-linecap="round" stroke-dasharray="14 26"/>
    <ellipse cx="512" cy="50" rx="40" ry="25" fill="#2f2b28"/>
    <circle cx="528" cy="42" r="5" fill="#ffffff"/>
    <path d="M-6 30 l -14 -8 l 0 16 Z M-24 30 l -12 -7 l 0 14 Z" fill="#8b847b"/>
    ${T(lang, 240, 200, W(lang, 'Arizona black rattlesnake', 'crotale noir de l’Arizona', 'עכסן שחור אריזוני'), { anchor: 'middle', size: 26, weight: 800 })}
  </g>
  <g transform="translate(640 120)">
    <path d="${BODY}" fill="none" stroke="#2f2b28" stroke-width="48" stroke-linecap="round"/>
    <path d="${BODY}" fill="none" stroke="#e6dcc6" stroke-width="40" stroke-linecap="round"/>
    <path d="${BODY}" fill="none" stroke="#3b3632" stroke-width="40" stroke-dasharray="12 22"/>
    <ellipse cx="512" cy="50" rx="40" ry="25" fill="#e6dcc6" stroke="#2f2b28" stroke-width="4"/>
    <circle cx="528" cy="42" r="5" fill="#2f2b28"/>
    <path d="M-6 30 l -14 -8 l 0 16 Z M-24 30 l -12 -7 l 0 14 Z" fill="#8b847b"/>
    ${T(lang, 240, 200, W(lang, 'Tiger rattlesnake', 'crotale tigre', 'עכסן נמרי'), { anchor: 'middle', size: 26, weight: 800 })}
  </g>
</svg>`
}

// ── 17 Element X ────────────────────────────────────────────────────────────────
export const ELEMENT_X = [
  { id: 'appearance', p: ['appearance', 'aspect', 'מראה'], v: ['dull', 'terne', 'עמום'] },
  { id: 'density', p: ['density', 'masse volumique', 'צפיפות'], v: ['low', 'faible', 'נמוכה'] },
  { id: 'ductility', p: ['ductility', 'ductilité', 'משיכוּת לחוטים'], v: ['poor', 'faible', 'גרועה'] },
  { id: 'conductivity', p: ['electrical conductivity', 'conductivité électrique', 'מוליכות חשמלית'], v: ['good', 'bonne', 'טובה'] },
  { id: 'malleability', p: ['malleability', 'malléabilité', 'ריקוּעוּת'], v: ['brittle', 'cassant', 'שביר'] },
  { id: 'melting', p: ['melting point', 'point de fusion', 'נקודת התכה'], v: ['high', 'élevé', 'גבוהה'] },
  { id: 'solubility', p: ['solubility in water', 'solubilité dans l’eau', 'מסיסות במים'], v: ['insoluble', 'insoluble', 'לא מסיס'] },
  { id: 'state', p: ['state at room temperature', 'état à température ambiante', 'מצב צבירה בטמפרטורת החדר'], v: ['solid', 'solide', 'מוצק'] },
]
export function elementX(lang = 'en') {
  const rowH = 48
  const top = 84
  let rows = ''
  ELEMENT_X.forEach((r, i) => {
    const y = top + i * rowH
    rows += `<rect x="30" y="${y}" width="660" height="${rowH}" fill="${i % 2 ? '#ffffff' : '#f6f8fa'}"/>`
    rows += T(lang, 220, y + 32, L3(lang, r.p), { anchor: 'middle', size: 22, weight: 700 })
    rows += T(lang, 545, y + 32, L3(lang, r.v), { anchor: 'middle', size: 22, weight: 800 })
  })
  return `<svg viewBox="0 0 720 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="table of properties of element X">
  <rect x="0" y="0" width="720" height="500" rx="16" fill="#ffffff"/>
  <rect x="30" y="24" width="660" height="60" fill="#e8eef3"/>
  ${T(lang, 220, 63, W(lang, 'property', 'propriété', 'תכונה'), { anchor: 'middle', size: 23, weight: 900 })}
  ${T(lang, 545, 63, W(lang, 'property of element X', 'propriété de l’élément X', 'התכונה של יסוד X'), { anchor: 'middle', size: 23, weight: 900 })}
  ${rows}
  <rect x="30" y="24" width="660" height="${top - 24 + ELEMENT_X.length * rowH}" fill="none" stroke="${INK}" stroke-width="3"/>
  <line x1="410" y1="24" x2="410" y2="${top + ELEMENT_X.length * rowH}" stroke="${INK}" stroke-width="2"/>
  <line x1="30" y1="${top}" x2="690" y2="${top}" stroke="${INK}" stroke-width="2.5"/>
</svg>`
}

/** The same picture in each language, for a quiz question's `inlineSvg` twins. */
export const svg3 = (fn) => ({ inlineSvg: fn('en'), inlineSvgFr: fn('fr'), inlineSvgHe: fn('he') })
