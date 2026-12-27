// content/y7-science/U06_3/clues.jsx
// DO THEY FIT? Wegener's first two clues (page 213). South America and Africa, cut from real
// satellite pictures, on a ball seen from above the Atlantic.
//   0  today: what do you notice about the two coasts?
//   1  pushed together: the shapes fit. Three kinds of very old rock light up in South America
//   2  they go on in Africa: the rocks match
//
// The push is the real one (world.js, Müller et al. 2019), 140 million years of it. The rock
// areas are the ones geologists match: the West African rocks with São Luís, the Congo rocks
// with Bahia, and the Cape mountains with the hills south of Buenos Aires. Each patch is one
// shape across the join, shown on each continent only where there is land.
import { useState } from 'react'
import { ArrowRightLeft, Search } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Again } from '../U06_2/page.jsx'
import { FONT } from './art.js'
import { t, svgText, say } from './words.js'
import { RINGS, ortho, placed, relative, spot, turn, STILL } from './geo.js'
import { useGlide } from './glide.js'
import { LandMap } from './landmap.jsx'
import { MapPage, Tag } from './bits.jsx'
import { usePhone } from './phone.js'

const FIT = 140
const R = 488, BALL = [-14, -11]
const view = (box, cx, cy, tx, ty) => ({ box, cx, cy, tx, ty, map: ortho(cx, cy, R, ...BALL) })
// on a phone the two clues stand under the globe, so the globe can be bigger
const WIDE = view([1600, 720], 850, 366, 350, 300), NARROW = view([1040, 1460], 520, 740, 520, 1290)
// Patches in Africa's own places (where the join was): a middle, a size and a tilt.
const ROCKS = [
  { lon: -3, lat: 6.5, w: 15, h: 7, tilt: -10, fill: '#b36bff' },
  { lon: 11.5, lat: -4, w: 9, h: 17, tilt: 12, fill: '#ff6a4d' },
  { lon: 14, lat: -34.5, w: 22, h: 4.4, tilt: 14, fill: '#27d3e6' },
]
const oval = ({ lon, lat, w, h, tilt }) => Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * 2 * Math.PI, c = Math.cos((tilt * Math.PI) / 180), s = Math.sin((tilt * Math.PI) / 180)
  const x = (w / 2) * Math.cos(a), y = (h / 2) * Math.sin(a)
  return spot(lon + x * c - y * s, lat + x * s + y * c)
})
const OVALS = ROCKS.map(oval)

export function DoTheyFit({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const { box: BOX, cx: CX, cy: CY, tx, ty, map: MAP } = usePhone() ? NARROW : WIDE
  const [near, send] = useGlide(0) // 0 today, 1 pushed together
  const still = k === 0 ? near === 0 : near === 1
  const go = (n) => { setK(n); if (n < 2) send(n, n === 0 ? 0 : 3.4) }
  const q = relative('SAM', 'AFR', near * FIT)
  const back = relative('SAM', 'AFR', FIT)
  const undo = [back[0], -back[1], -back[2], -back[3]]
  const land = (b, turned) => RINGS[b].map((r) => MAP.ring(placed(r, turned))).join('')
  // the next question waits until the land has stopped
  const prompt = [
    t(lang, 'Look at the two coasts. What do you notice?', 'Regarde les deux côtes. Que remarques-tu ?', 'הסתכלו על שני החופים. מה אתם שמים לב?'),
    t(lang, 'Three kinds of very old rock. Are the same rocks in Africa?', 'Trois sortes de roches très anciennes. Y a-t-il les mêmes en Afrique ?', 'שלושה סוגים של סלע עתיק מאוד. האם אותם סלעים נמצאים באפריקה?'),
    t(lang, 'Two clues: the shapes and the rocks.', 'Deux indices : les formes et les roches.', 'שני רמזים: הצורות והסלעים.'),
  ][k === 1 && !still ? 0 : k]
  const name = (v, words) => { const [x, y] = MAP.dot(v); return <text key={words} x={x} y={y} fontFamily={FONT} fontSize="40" fontWeight="900" fill="#ffffff" stroke="#07111c" strokeWidth="10" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, 'middle')}>{words}</text> }

  return (
    <MapPage lang={lang} big={big} className="bg-[#0d3b63]"
      eyebrow={t(lang, 'You are the detectives · page 213', 'Vous êtes les détectives · page 213', 'אתם הבלשים · עמוד 213')}
      title={t(lang, 'Do They Fit?', 'S’emboîtent-ils ?', 'האם הם מתאימים?')}
      prompt={prompt}
      again={<Again lang={lang} dark onClick={() => go(0)} disabled={k === 0} />}
      action={(
        <>
          {k === 0 && <Btn big tone="orange" icon={ArrowRightLeft} onClick={() => go(1)}>{say(lang, t(lang, 'Push them together', 'Les rapprocher', 'מקרבים אותם'))}</Btn>}
          {k === 1 && <Btn big tone="orange" icon={Search} disabled={!still} onClick={() => go(2)}>{say(lang, t(lang, 'Look in Africa', 'Regarder en Afrique', 'מסתכלים באפריקה'))}</Btn>}
        </>
      )}
    >
      <LandMap box={BOX} cx={CX} cy={CY} r={R} ball={BALL} time={near * FIT} from="AFR" only={['SAM', 'AFR', 'MAD']} sea="#1d6fa3" deep="#0d3b63" out="#0d3b63" label={t(lang, 'South America and Africa, seen from space', 'L’Amérique du Sud et l’Afrique, vues de l’espace', 'דרום אמריקה ואפריקה, מהחלל')}>
        <defs>
          <clipPath id="m63-sam"><path d={land('SAM', q)} /></clipPath>
          <clipPath id="m63-afr"><path d={land('AFR', STILL)} /></clipPath>
        </defs>
        {k >= 1 && still && <g clipPath="url(#m63-sam)" className="animate-in fade-in duration-700">{OVALS.map((o, i) => <path key={i} d={MAP.ring(o.map((v) => turn(q, turn(undo, v))))} fill={ROCKS[i].fill} opacity="0.9" />)}</g>}
        {k >= 2 && <g clipPath="url(#m63-afr)" className="animate-in fade-in duration-700">{OVALS.map((o, i) => <path key={i} d={MAP.ring(o)} fill={ROCKS[i].fill} opacity="0.9" />)}</g>}
        {name(turn(q, spot(-65, -14)), t(lang, 'South America', 'Amérique du Sud', 'דרום אמריקה'))}
        {name(spot(17, 19), t(lang, 'Africa', 'Afrique', 'אפריקה'))}
        {k >= 1 && still && <Tag x={tx} y={ty} lang={lang} size={44} width={600}>{t(lang, '1 The shapes fit!', '1 Les formes s’emboîtent !', '1 הצורות מתאימות!')}</Tag>}
        {k >= 2 && <Tag x={tx} y={ty + 104} lang={lang} size={44} width={600}>{t(lang, '2 The rocks match!', '2 Les mêmes roches !', '2 הסלעים זהים!')}</Tag>}
      </LandMap>
    </MapPage>
  )
}
