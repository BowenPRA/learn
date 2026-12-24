// content/y7-science/U06_4/map.jsx
// WHERE DOES IT HAPPEN? — one map of the world with the Pacific in the middle. The class
// points first; then the real things arrive, one kind a press.
//   0  only the land
//   1  every big earthquake of eleven years drops in, in the order they happened
//   2  97 volcanoes that erupted not long ago
//   3  the edges of the tectonic plates: they are where the dots are
//   4  the Pacific Ring of Fire glows; a star on Hội An. Are we on it?
//
// REAL DATA (quakes.js): earthquakes of magnitude 6.5 or more from the U.S. Geological
// Survey, 2014 to 2024; volcanoes from NOAA; plate edges from Bird (2003), 6.3's map.
import { useMemo, useState } from 'react'
import { INK, FONT, MUTED, RED, RULE, KEY } from '../U06_3/art.js'
import { HOI_AN } from '../U06_3/world.js'
import { t, svgText, fit } from './words.js'
import { Stage, Say } from './parts.jsx'
import { QUAKES, VOLCANOES, RING } from './quakes.js'
import { mapOf } from './pacific.js'
import { useRun } from './run.js'

const BOX = { x: 24, y: 16, w: 1080, h: 411 }
const MAP = mapOf({ ...BOX, west: -30, east: 330, north: 75, south: -62 })
const DROP = 10 // seconds for the eleven years
const PURPLE = '#6a2fa0'
const LAVA = '#f0641e'
const N = QUAKES.length / 4
const SPOTS = Array.from({ length: N }, (_, i) => { const [lon, lat, m, y] = QUAKES.slice(i * 4, i * 4 + 4); const [x, yy] = MAP.put(lon / 10, lat / 10); return { x, y: yy, m: m / 10, year: 2014 + y } })
const size = (m) => (m >= 8 ? 2 : m >= 7 ? 1 : 0)
const WIDE = [9, 14, 21]
const CONES = Array.from({ length: VOLCANOES.length / 2 }, (_, i) => MAP.put(VOLCANOES[i * 2] / 10, VOLCANOES[i * 2 + 1] / 10))
const cone = (x, y, s) => `M ${(x - 9 * s).toFixed(1)} ${(y + 7 * s).toFixed(1)} L ${x.toFixed(1)} ${(y - 10 * s).toFixed(1)} L ${(x + 9 * s).toFixed(1)} ${(y + 7 * s).toFixed(1)} Z`
const STAR = 'M 0 -24 L 6 -8 L 23 -7 L 10 4 L 14 20 L 0 11 L -14 20 L -10 4 L -23 -7 L -6 -8 Z'

export function WhereMap({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [s, run, jump] = useRun()
  const land = useMemo(() => MAP.land(), [])
  const edges = useMemo(() => MAP.edges(), [])
  const ring = useMemo(() => MAP.line(RING), [])
  const go = (n) => { const on = n === k + 1; setK(n); if (on) run([0, DROP, 1.6, 1.6, 60][n]); else jump([0, DROP, 1.6, 1.6, 0][n]) }

  const shown = k === 0 ? 0 : k === 1 ? Math.min(N, Math.round((s / DROP) * N)) : N
  const dots = WIDE.map((_, c) => SPOTS.slice(0, shown).filter((q) => size(q.m) === c).map((q) => `M ${q.x.toFixed(1)} ${q.y.toFixed(1)} h 0.01`).join(' '))
  const fresh = k === 1 && shown < N ? SPOTS.slice(Math.max(0, shown - 12), shown) : []
  const cones = k < 2 ? '' : CONES.slice(0, k === 2 ? Math.round((Math.min(1.4, s) / 1.4) * CONES.length) : CONES.length).map(([x, y]) => cone(x, y, 1)).join(' ')
  const seen = k >= 3 ? (k === 3 ? Math.min(1, s / 1.4) : 1) : 0
  const pale = k >= 3 ? 0.55 : 0.85
  const glow = k === 4 ? 0.62 + 0.3 * Math.sin(s * 3.2) : 0
  const [hx, hy] = MAP.put(...HOI_AN)
  const year = shown ? SPOTS[shown - 1].year : 2014

  const line = [
    t(lang, 'Where do big earthquakes happen? Point with your finger.', 'Où y a-t-il de grands tremblements de terre ? Montre avec ton doigt.', 'איפה קורות רעידות אדמה גדולות? הצביעו עם האצבע.'),
    shown < N ? t(lang, 'Every dot is a real earthquake. Look for a pattern.', 'Chaque point est un vrai tremblement de terre. Cherche un motif.', 'כל נקודה היא רעידת אדמה אמיתית. חפשו תבנית.')
      : t(lang, 'They make lines! Now, where are the volcanoes?', 'Ils forment des lignes ! Et les volcans, où sont-ils ?', 'הן יוצרות קווים! ואיפה הרי הגעש?'),
    t(lang, 'Volcanoes are in nearly the same places. Why there?', 'Les volcans sont presque aux mêmes endroits. Pourquoi là ?', 'הרי הגעש כמעט באותם מקומות. למה דווקא שם?'),
    t(lang, 'The edges of the tectonic plates!', 'Les bords des plaques tectoniques !', 'הקצוות של הלוחות הטקטוניים!'),
    t(lang, 'The Pacific Ring of Fire. The star is Hội An. Are we on it?', 'La ceinture de feu du Pacifique. L’étoile, c’est Hội An. Sommes-nous dessus ?', 'טבעת האש של האוקיינוס השקט. הכוכב הוא הוי אן. האם אנחנו עליה?'),
  ][k]
  const next = [
    t(lang, 'Show 11 years', 'Montre 11 ans', 'הראו 11 שנים'),
    t(lang, 'Add volcanoes', 'Ajoute les volcans', 'הוסיפו הרי געש'),
    t(lang, 'Why there?', 'Pourquoi là ?', 'למה שם?'),
    t(lang, 'Ring of Fire', 'Ceinture de feu', 'טבעת האש'),
  ][Math.min(k, 3)]
  const rows = [
    [1, t(lang, 'big earthquake', 'grand tremblement', 'רעידת אדמה גדולה'), <circle key="q" r="10" fill={PURPLE} />],
    [2, t(lang, 'volcano', 'volcan', 'הר געש'), <path key="v" d={cone(0, 0, 1.5)} fill={LAVA} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />],
    [3, t(lang, 'edge of a plate', 'bord d’une plaque', 'קצה של לוח'), <path key="e" d="M -20 0 H 20" stroke={RED} strokeWidth="7" strokeLinecap="round" />],
    [4, t(lang, 'Ring of Fire', 'ceinture de feu', 'טבעת האש'), <path key="r" d="M -20 0 H 20" stroke="#ffc51f" strokeWidth="20" strokeLinecap="round" />],
  ]
  const rtl = lang === 'he'

  return (
    <Stage lang={lang} big={big} k={k} last={4} next={next} go={go}>
      <clipPath id="m64-map"><rect {...{ x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h }} rx="14" /></clipPath>
      <g clipPath="url(#m64-map)">
        <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="#cfe8f5" />
        <path d={land} fill="#d3dcc0" stroke="#aab892" strokeWidth="1.5" strokeLinejoin="round" />
        {k === 4 && <path d={ring} fill="none" stroke="#ffc51f" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" opacity={glow} />}
        {k === 4 && <path d={ring} fill="none" stroke="#ffe27a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity={glow} />}
        {WIDE.map((w, c) => <path key={c} d={dots[c]} fill="none" stroke={PURPLE} strokeWidth={w} strokeLinecap="round" opacity={pale} />)}
        {seen > 0 && <path d={edges} fill="none" stroke={RED} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" opacity={seen} />}
        {cones && <path d={cones} fill={LAVA} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />}
        {fresh.map((q, i) => { const age = (fresh.length - i) / 12; return <circle key={`${q.x}|${q.y}|${q.year}`} cx={q.x} cy={q.y} r={WIDE[size(q.m)] * (0.6 + age * 2.4)} fill="none" stroke={PURPLE} strokeWidth="4" opacity={1 - age} /> })}
        {k === 4 && <path transform={`translate(${hx} ${hy})`} d={STAR} fill="#ffffff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />}
      </g>
      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx="14" fill="none" stroke={INK} strokeWidth="4" />
      {/* the year, then the key: a line for each thing that has arrived */}
      {k === 1 && shown < N
        ? <text x="1296" y="130" fontFamily={FONT} fontSize="112" fontWeight="900" fill={KEY} textAnchor="middle">{year}</text>
        : (
          <g fontFamily={FONT} fontWeight="900" fill={k ? KEY : MUTED}>
            <text x="1299" y="86" fontSize={fit(t(lang, 'big earthquakes', 'grands tremblements', 'רעידות אדמה גדולות'), 340, 36)} {...svgText(lang, 'middle')}>{t(lang, 'big earthquakes', 'grands tremblements', 'רעידות אדמה גדולות')}</text>
            <text x="1299" y="140" fontSize="46" textAnchor="middle">2014 – 2024</text>
          </g>
        )}
      {k === 1 && shown < N && <line x1="1130" y1="164" x2={1130 + 332 * (s / DROP)} y2="164" stroke={KEY} strokeWidth="12" strokeLinecap="round" />}
      <rect x="1122" y="196" width="354" height="231" rx="14" fill="#ffffff" stroke={RULE} strokeWidth="3" />
      {rows.map(([when, word, mark], i) => k >= when && (
        <g key={when}>
          <g transform={`translate(${rtl ? 1438 : 1160} ${230 + i * 54})`}>{mark}</g>
          <text x={rtl ? 1400 : 1196} y={241 + i * 54} fontFamily={FONT} fontSize={fit(word, 268, 31)} fontWeight="900" fill={INK} {...(rtl ? { direction: 'rtl', textAnchor: 'start' } : svgText(lang))}>{word}</text>
        </g>
      ))}
      {k === 0 && <text x="1299" y="336" fontFamily={FONT} fontSize="96" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
      <Say lang={lang} text={line} />
    </Stage>
  )
}
