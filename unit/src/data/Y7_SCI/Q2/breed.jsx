// Questions 6 and 14 — Is It a Species? Pick a pair, press Breed, then ask the young to
// breed too. Two of the same species have young that can have young (fertile); a donkey and
// a horse have a mule, and two mules have none. Question 6 sets a pair of butterflies beside
// the donkey and the horse (the description that fits a species, and the one that is the
// mule); question 14 runs the paper's three: donkey, horse, mule. Every verdict comes from
// the cross's own data, not from the button pressed.
import { useState } from 'react'
import { Heart, Baby, Search } from 'lucide-react'
import { Stage, Btn, Say, FONT, INK, GREEN, RED } from './ui.jsx'
import { t, t3, svgText, say } from './words.js'

const NAME = {
  donkey: ['donkey', 'âne', 'חמור'],
  horse: ['horse', 'cheval', 'סוס'],
  mule: ['mule', 'mule', 'פרד'],
  butterfly: ['butterfly', 'papillon', 'פרפר'],
}
const PLURAL = {
  donkey: ['donkeys', 'ânes', 'חמורים'],
  horse: ['horses', 'chevaux', 'סוסים'],
  mule: ['mules', 'mules', 'פרדים'],
  butterfly: ['butterflies', 'papillons', 'פרפרים'],
}
const LOOK = {
  donkey: { body: '#9a9590', dark: '#5f5a55', ear: 30, mane: '#5f5a55', tail: 'tuft' },
  horse: { body: '#9b6233', dark: '#4a2a12', ear: 14, mane: '#3b220e', tail: 'long' },
  mule: { body: '#80705f', dark: '#4b3f33', ear: 26, mane: '#4b3f33', tail: 'tuft' },
}

/** A side-view animal facing right, its feet on y. */
function Beast({ kind, x, y, s = 1, flip = false }) {
  const L = LOOK[kind]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {L.tail === 'long'
        ? <path d="M-66 -78 C -96 -60, -98 -20, -86 -2 L -74 -6 C -82 -26, -78 -54, -62 -70 Z" fill={L.mane} />
        : <g><line x1="-66" y1="-78" x2="-82" y2="-32" stroke={L.dark} strokeWidth="5" /><ellipse cx="-83" cy="-26" rx="7" ry="11" fill={L.mane} /></g>}
      {[-48, -30, 30, 48].map((lx, i) => <rect key={i} x={lx - 6} y={-60} width={12} height={60} rx="4" fill={i % 2 ? L.body : L.dark} />)}
      <ellipse cx="0" cy="-82" rx="72" ry="34" fill={L.body} stroke={INK} strokeWidth="2.5" />
      <path d="M44 -100 L 74 -150 L 96 -140 L 70 -84 Z" fill={L.body} stroke={INK} strokeWidth="2.5" />
      <path d="M56 -112 L 78 -150" stroke={L.mane} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="102" cy="-146" rx="30" ry="15" transform="rotate(28 102 -146)" fill={L.body} stroke={INK} strokeWidth="2.5" />
      <path d={`M82 -160 L ${84 - L.ear * 0.25} ${-160 - L.ear} L 92 -158 Z`} fill={L.body} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="98" cy="-152" r="3.5" fill={INK} />
    </g>
  )
}

/** A butterfly, its middle at (x, y). */
function Fly({ x, y, s = 1, tint = '#f2b45a' }) {
  const wing = (k) => (
    <g transform={`scale(${k} 1)`}>
      <path d="M2 -4 C 24 -76, 100 -88, 96 -38 C 94 -12, 56 -2, 2 -1 Z" fill={tint} stroke={INK} strokeWidth="2.5" />
      <path d="M2 4 C 50 3, 88 28, 66 60 C 46 84, 14 46, 2 16 Z" fill="#e58f3c" stroke={INK} strokeWidth="2.5" />
      <circle cx="64" cy="-42" r="10" fill="#fff" stroke={INK} strokeWidth="2" /><circle cx="64" cy="-42" r="4" fill={INK} />
    </g>
  )
  return (
    <g transform={`translate(${x} ${y - 50 * s}) scale(${s})`}>
      {wing(1)}{wing(-1)}
      <ellipse cx="0" cy="8" rx="6" ry="42" fill="#3a3530" />
      <circle cx="0" cy="-38" r="8" fill="#3a3530" />
    </g>
  )
}

const Animal = ({ kind, x, y, s = 1, flip = false }) => (kind === 'butterfly' ? <Fly x={x} y={y} s={s} /> : <Beast kind={kind} x={x} y={y} s={s} flip={flip} />)

const CROSSES = {
  q6: [
    { a: 'butterfly', b: 'butterfly', young: 'butterfly', fertile: true },
    { a: 'donkey', b: 'horse', young: 'mule', fertile: false },
  ],
  q14: [
    { a: 'donkey', b: 'donkey', young: 'donkey', fertile: true },
    { a: 'horse', b: 'horse', young: 'horse', fertile: true },
    { a: 'donkey', b: 'horse', young: 'mule', fertile: false },
  ],
}

function BreedIt({ lang, set }) {
  const crosses = CROSSES[set]
  const [ci, setCi] = useState(0)
  const [k, setK] = useState(0) // 0 parents, 1 their young, 2 the young breed
  const [seen, setSeen] = useState(() => new Set())
  const c = crosses[ci]
  const pick = (i) => { setCi(i); setK(0) }
  const nm = (x) => t3(lang, NAME[x])
  const many = t3(lang, PLURAL[c.young])
  const verdict = c.fertile
    ? t(lang, `The young can have young: they are fertile. ${cap(many)} are one species.`,
      `Les petits peuvent avoir des petits : ils sont féconds. Les ${many} forment une espèce.`,
      `לצאצאים יכולים להיות צאצאים: הם פוריים. ${many} הם מין אחד.`)
    : t(lang, 'Two mules have no young. The mule is not a species: the donkey and the horse are two different species.',
      'Deux mules n’ont pas de petits. La mule n’est pas une espèce : l’âne et le cheval sont deux espèces différentes.',
      'לשני פרדים אין צאצאים. הפרד הוא לא מין: החמור והסוס הם שני מינים שונים.')

  return (
    <div className="w-full h-full flex flex-col gap-2 select-none">
      <div className="flex flex-wrap justify-center gap-2">
        {crosses.map((x, i) => (
          <Btn key={i} tone={i === ci ? 'purple' : 'white'} active={i === ci} small onClick={() => pick(i)}>
            {say(lang, `${nm(x.a)} × ${nm(x.b)}`)}{seen.has(i) ? (x.fertile ? ' ✓' : ' ✗') : ''}
          </Btn>
        ))}
      </div>
      <div className="flex-1 min-h-0">
        <Stage label="breeding">
          {/* the parents */}
          <Animal kind={c.a} x={c.a === 'butterfly' ? 250 : 230} y={190} s={c.a === 'butterfly' ? 0.95 : 0.9} />
          <text x={480} y={140} fontFamily={FONT} fontSize="64" fontWeight="900" fill={INK} textAnchor="middle">×</text>
          <Animal kind={c.b} x={c.b === 'butterfly' ? 710 : 690} y={190} s={c.b === 'butterfly' ? 0.95 : 0.9} flip={c.b !== 'butterfly'} />
          <text x={250} y={232} fontFamily={FONT} fontSize="26" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{nm(c.a)}</text>
          <text x={710} y={232} fontFamily={FONT} fontSize="26" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{nm(c.b)}</text>

          {k >= 1 && (
            <g>
              <path d="M480 246 L 480 300" stroke={INK} strokeWidth="5" /><path d="M468 290 L 480 306 L 492 290" fill="none" stroke={INK} strokeWidth="5" />
              <Animal kind={c.young} x={c.young === 'butterfly' ? 480 : 455} y={k >= 2 ? 410 : 420} s={0.62} />
              <text x={480} y={k >= 2 ? 448 : 456} fontFamily={FONT} fontSize="24" fontWeight="800" fill={INK} {...svgText(lang, 'middle')}>{t(lang, `young ${nm(c.young)}`, `jeune ${nm(c.young)}`, `${nm(c.young)} צעיר`)}</text>
            </g>
          )}
          {k >= 2 && (
            <g>
              <text x={590} y={392} fontFamily={FONT} fontSize="40" fontWeight="900" fill={INK} textAnchor="middle">×</text>
              <Animal kind={c.young} x={c.young === 'butterfly' ? 700 : 690} y={410} s={0.62} flip={c.young !== 'butterfly'} />
              <path d="M590 410 L 590 488" stroke={INK} strokeWidth="4" strokeDasharray="8 6" />
              {c.fertile
                ? <g><Animal kind={c.young} x={c.young === 'butterfly' ? 590 : 575} y={588} s={0.36} /><circle cx={680} cy={548} r="24" fill={GREEN} /><path d="M668 548 L 677 558 L 693 538" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
                : <g><path d="M560 512 L 620 572 M620 512 L 560 572" stroke={RED} strokeWidth="12" strokeLinecap="round" /><text x={650} y={552} fontFamily={FONT} fontSize="26" fontWeight="900" fill={RED} {...svgText(lang, 'start')}>{t(lang, 'no young', 'pas de petits', 'אין צאצאים')}</text></g>}
            </g>
          )}
        </Stage>
      </div>
      <Say lang={lang} tone={k < 2 ? 'ink' : c.fertile ? 'green' : 'red'}>
        {k === 0 ? t(lang, 'Press Breed.', 'Appuie sur Reproduire.', 'לחצו על להתרבות.')
          : k === 1 ? t(lang, 'They have young. Can the young have young too?', 'Ils ont un petit. Ce petit peut-il avoir des petits à son tour ?', 'נולד צאצא. האם גם לצאצא יכולים להיות צאצאים?')
            : verdict}
      </Say>
      <div className="flex flex-wrap justify-center gap-2">
        <Btn tone="orange" icon={Heart} onClick={() => setK(1)} disabled={k !== 0}>{say(lang, t(lang, 'Breed', 'Reproduire', 'להתרבות'))}</Btn>
        <Btn tone="green" icon={Baby} onClick={() => { setK(2); setSeen((s) => new Set(s).add(ci)) }} disabled={k !== 1}>{say(lang, t(lang, 'Can the young breed?', 'Le petit peut-il se reproduire ?', 'האם הצאצא יכול להתרבות?'))}</Btn>
        {k === 2 && ci < crosses.length - 1 && <Btn tone="white" icon={Search} small onClick={() => pick(ci + 1)}>{say(lang, t(lang, 'Next pair', 'Couple suivant', 'הזוג הבא'))}</Btn>}
      </div>
    </div>
  )
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export const SpeciesButterfly = ({ lang = 'en' }) => <BreedIt lang={lang} set="q6" />
export const SpeciesMule = ({ lang = 'en' }) => <BreedIt lang={lang} set="q14" />
