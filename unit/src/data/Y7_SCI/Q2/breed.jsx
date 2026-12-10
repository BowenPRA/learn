/* eslint-disable react-refresh/only-export-components -- a try kind is a component plus the functions that mark it */
// Question 14 — Which are species? (a try kind, try.jsx). The paper's donkey, horse and mule,
// each on a card. The student ticks every one that is a species and presses Check. From
// the first check on, each card can be tested: Breed two. Two donkeys have a young donkey,
// and it can have young; the same for horses; two mules have no young. So the test is the
// young, which is the next slide's explanation. The three are drawn to be told apart: the
// donkey small and grey with long ears and a pale nose, the horse tall and brown with a long
// mane and tail, the mule between them with the donkey's ears.
import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Btn } from './ui.jsx'
import { Mk } from './try.jsx'
import { t, t3, say } from './words.js'

const INK = '#2b2b2b'
const GREEN = '#3e8a1e'
const RED = '#c0392b'
const ANIMALS = ['donkey', 'horse', 'mule']
const SPECIES = { donkey: true, horse: true, mule: false }
const NAME = { donkey: ['donkey', 'âne', 'חמור'], horse: ['horse', 'cheval', 'סוס'], mule: ['mule', 'mule', 'פרד'] }
const LOOK = {
  donkey: { body: '#9a9590', dark: '#5f5a55', nose: '#e8e2da', ear: 40, mane: 'short', tail: 'tuft', s: 0.82 },
  horse: { body: '#9b6233', dark: '#3b220e', nose: '#9b6233', ear: 13, mane: 'long', tail: 'long', s: 1 },
  mule: { body: '#86735f', dark: '#3f342a', nose: '#cfc4b6', ear: 34, mane: 'short', tail: 'long', s: 0.92 },
}

/** A side-view animal facing right, its feet at (x, y). */
function Beast({ kind, x, y, s = 1 }) {
  const L = LOOK[kind]
  const k = s * L.s
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {L.tail === 'long'
        ? <path d="M-66 -86 C -100 -66, -104 -24, -92 -2 L -78 -6 C -88 -28, -84 -58, -60 -76 Z" fill={L.dark} />
        : <g><line x1="-66" y1="-84" x2="-84" y2="-34" stroke={L.dark} strokeWidth="5" /><ellipse cx="-85" cy="-27" rx="8" ry="12" fill={L.dark} /></g>}
      {[-48, -30, 30, 48].map((lx, i) => <rect key={i} x={lx - 6} y={-62} width={12} height={62} rx="4" fill={i % 2 ? L.body : L.dark} stroke={INK} strokeWidth="1.5" />)}
      <ellipse cx="0" cy="-84" rx="72" ry="32" fill={L.body} stroke={INK} strokeWidth="2.5" />
      <path d="M42 -104 L 72 -152 L 96 -142 L 70 -86 Z" fill={L.body} stroke={INK} strokeWidth="2.5" />
      {L.mane === 'long'
        ? <path d="M40 -100 C 50 -126, 62 -146, 76 -160 L 70 -150 C 60 -130, 52 -114, 50 -96 Z" fill={L.dark} stroke={L.dark} strokeWidth="6" strokeLinejoin="round" />
        : <path d="M54 -110 L 76 -150" stroke={L.dark} strokeWidth="8" strokeLinecap="round" />}
      <ellipse cx="102" cy="-148" rx="31" ry="15" transform="rotate(28 102 -148)" fill={L.body} stroke={INK} strokeWidth="2.5" />
      <ellipse cx="124" cy="-136" rx="11" ry="9" fill={L.nose} />
      <path d={`M80 -160 L ${80 - L.ear * 0.2} ${-160 - L.ear} L 92 -160 Z`} fill={L.body} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="98" cy="-154" r="3.5" fill={INK} />
    </g>
  )
}

/** Two of them breed: their young, and whether it can have young. */
function Test({ kind }) {
  const ok = SPECIES[kind]
  return (
    <svg viewBox="0 0 260 74" className="w-full h-14 lg:h-16" role="img" aria-label="breeding test">
      <rect x="0" y="0" width="260" height="74" rx="10" fill="#ffffff" />
      <Beast kind={kind} x={36} y={66} s={0.3} />
      <text x={78} y={46} fontFamily="Inter, sans-serif" fontSize="22" fontWeight="900" fill={INK} textAnchor="middle">×</text>
      <Beast kind={kind} x={112} y={66} s={0.3} />
      <path d="M154 40 L 186 40" stroke={INK} strokeWidth="4" /><path d="M180 32 L 190 40 L 180 48" fill="none" stroke={INK} strokeWidth="4" />
      {ok
        ? <g><Beast kind={kind} x={216} y={66} s={0.2} /><circle cx="246" cy="18" r="12" fill={GREEN} /><path d="M240 18 L 245 23 L 253 12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>
        : <path d="M204 20 L 236 52 M236 20 L 204 52" stroke={RED} strokeWidth="9" strokeLinecap="round" />}
    </svg>
  )
}

function BreedPart({ lang, value, set, mark, solved, tried }) {
  const [bred, setBred] = useState(() => new Set())
  const locked = solved || mark?.ok
  return (
    <div className="grid grid-cols-3 gap-2 lg:gap-3">
      {ANIMALS.map((a) => {
        const item = mark?.items?.[a]
        const ring = item === true ? 'border-[#58a700]' : item === false ? 'border-[#ea2b2b]' : value[a] ? 'border-[#1cb0f6]' : 'border-slate-300 dark:border-slate-600'
        return (
          <div key={a} className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 border-b-4 bg-white p-2 ${ring}`}>
            <p className="font-black text-base lg:text-lg text-[#2b2b2b]">{t3(lang, NAME[a])}</p>
            <svg viewBox="-110 -200 260 205" className="w-full h-20 lg:h-24" role="img" aria-label={NAME[a][0]}>
              <Beast kind={a} x={0} y={0} />
            </svg>
            <button type="button" disabled={locked} onClick={() => set({ ...value, [a]: !value[a] })}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 px-2 py-1.5 font-black text-[13px] lg:text-sm ${value[a] ? 'bg-[#ddf4ff] border-[#1cb0f6] text-[#14507a]' : 'bg-white border-slate-300 text-slate-600'}`}>
              <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${value[a] ? 'bg-[#1cb0f6] border-[#1cb0f6] text-white' : 'border-slate-400'}`}>{value[a] ? '✓' : ''}</span>
              {t(lang, 'a species', 'une espèce', 'מין')}
              {item != null && <Mk ok={item} />}
            </button>
            {tried && (bred.has(a) ? (
              <div className="w-full">
                <Test kind={a} />
                <p className={`text-center text-[12px] lg:text-[13px] font-bold leading-tight ${SPECIES[a] ? 'text-[#2f5c00]' : 'text-[#a32d23]'}`}>
                  {SPECIES[a]
                    ? t(lang, 'Their young can have young.', 'Leurs petits peuvent avoir des petits.', 'לצאצאים שלהם יכולים להיות צאצאים.')
                    : t(lang, 'Two mules have no young.', 'Deux mules n’ont pas de petits.', 'לשני פרדים אין צאצאים.')}
                </p>
              </div>
            ) : (
              <Btn tone="purple" icon={Heart} small onClick={() => setBred((b) => new Set(b).add(a))}>{say(lang, t(lang, 'Breed two', 'Deux se reproduisent', 'שניים מתרבים'))}</Btn>
            ))}
          </div>
        )
      })}
    </div>
  )
}

export const BREED = {
  init: () => ({ donkey: false, horse: false, mule: false }),
  complete: (p, v) => ANIMALS.some((a) => v[a]),
  mark: (p, v) => {
    const items = Object.fromEntries(ANIMALS.map((a) => [a, !!v[a] === SPECIES[a]]))
    return { ok: Object.values(items).every(Boolean), items }
  },
  answer: () => ({ ...SPECIES }),
  Comp: BreedPart,
}
