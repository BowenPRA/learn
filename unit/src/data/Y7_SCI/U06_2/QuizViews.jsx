// The quiz questions of 6.2 that are answered on a picture or a sound (the quiz's `own` type,
// tasks/Assessment.jsx): which room a sound was in, which surface sends it back, and which fish
// is nearer. Each gets { value, onChange, isReviewing, lang }.
import { useEffect } from 'react'
import { Check, Volume2, X } from 'lucide-react'
import bedroom from '../../../../../classroom/content/y7-science/U06_2/images/bedroom.jpg'
import blanket from '../../../../../classroom/content/y7-science/U06_2/images/blanket.jpg'
import cinema from '../../../../../classroom/content/y7-science/U06_2/images/cinema.jpg'
import concrete from '../../../../../classroom/content/y7-science/U06_2/images/concrete.jpg'
import curtain from '../../../../../classroom/content/y7-science/U06_2/images/curtain.jpg'
import foam from '../../../../../classroom/content/y7-science/U06_2/images/foam.jpg'
import tunnel from '../../../../../classroom/content/y7-science/U06_2/images/tunnel.jpg'
import blackbird from '../U06_1/media/blackbird.mp3'
import { FONT, INK, svgText, t, useSounds } from '../../../components/scenes/kit.js'
import { inPlace, play, stopAll } from '../../../utils/soundDesk.js'
import { boat } from './art.js'

const look = (on, right, reviewing) => (reviewing
  ? right ? 'border-[#3d7a1c]' : on ? 'border-[#EA4335]' : 'border-slate-200 opacity-50'
  : on ? 'border-[#099adf] ring-4 ring-[#bde7fb]' : 'border-slate-300 hover:border-[#1cb0f6]')

function Badge({ on, right, reviewing, letter }) {
  return (
    <span className={`absolute start-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full text-lg font-black text-white shadow ${reviewing && right ? 'bg-[#3d7a1c]' : reviewing && on ? 'bg-[#EA4335]' : on ? 'bg-[#099adf]' : 'bg-slate-700'}`}>
      {reviewing && right ? <Check className="h-5 w-5" strokeWidth={4} /> : reviewing && on ? <X className="h-5 w-5" strokeWidth={4} /> : letter}
    </span>
  )
}

function Photos({ list, value, right, onChange, isReviewing, lang, columns }) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${columns}`}>
      {list.map((x, i) => (
        <button key={x.id} type="button" onClick={() => onChange(x.id)} disabled={isReviewing} aria-pressed={value === x.id} className={`relative h-36 overflow-hidden rounded-2xl border-[4px] border-b-[7px] transition-all sm:h-44 short:!h-28 ${look(value === x.id, x.id === right, isReviewing)}`}>
          <img src={x.pic} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          <Badge letter={'ABCD'[i]} on={value === x.id} right={x.id === right} reviewing={isReviewing} />
          <span className="absolute inset-x-0 bottom-0 bg-black/75 px-2 py-1 text-center text-base font-black text-white sm:text-lg">{t(lang, ...x.words)}</span>
        </button>
      ))}
    </div>
  )
}

// ── the same bird, in a tunnel: which place is it? ─────────────────────────
const PLACES = [
  { id: 'bedroom', pic: bedroom, words: ['a bedroom', 'une chambre', 'חדר שינה'] },
  { id: 'tunnel', pic: tunnel, words: ['a long tunnel', 'un long tunnel', 'מנהרה ארוכה'] },
  { id: 'cinema', pic: cinema, words: ['a cinema', 'un cinéma', 'בית קולנוע'] },
]
const TUNNEL = { tail: { secs: 3.2, loud: 1.7, wait: 0.03 }, dull: 5000 }

export function WhichPlace({ value, onChange, isReviewing, lang }) {
  const sounds = useSounds({ bird: blackbird })
  useEffect(() => () => stopAll(), [])
  const hear = async () => { stopAll(); play(await inPlace(sounds.bird, { ...TUNNEL, use: [0, 1.2] }), { loud: 0.95 }) }
  return (
    <div className="space-y-4">
      <button type="button" onClick={hear} disabled={!sounds.bird} className="flex w-full items-center justify-center gap-3 rounded-2xl border-b-[6px] border-[#9a470b] bg-[#c25e12] px-6 py-4 text-xl font-black text-white transition-all hover:bg-[#d06816] active:translate-y-1 active:border-b-2">
        <Volume2 className="h-7 w-7" strokeWidth={3} />{t(lang, 'Play the bird', 'Écouter l’oiseau', 'להשמיע את הציפור')}
      </button>
      <Photos list={PLACES} value={value} right="tunnel" onChange={onChange} isReviewing={isReviewing} lang={lang} columns="sm:grid-cols-3" />
    </div>
  )
}

// ── which surface sends back the loudest echo? ─────────────────────────────
const SURFACES = [
  { id: 'blanket', pic: blanket, words: ['a thick blanket', 'une couverture épaisse', 'שמיכה עבה'] },
  { id: 'foam', pic: foam, words: ['bumpy foam', 'de la mousse bosselée', 'ספוג מחוספס'] },
  { id: 'concrete', pic: concrete, words: ['a smooth concrete wall', 'un mur de béton lisse', 'קיר בטון חלק'] },
  { id: 'curtain', pic: curtain, words: ['a theatre curtain', 'un rideau de théâtre', 'מסך של תיאטרון'] },
]
export const WhichSurface = ({ value, onChange, isReviewing, lang }) => <Photos list={SURFACES} value={value} right="concrete" onChange={onChange} isReviewing={isReviewing} lang={lang} columns="lg:grid-cols-4" />

// ── two fish and their echo times ──────────────────────────────────────────
const FISH = [{ id: 'A', x: 230, time: '0.12 s' }, { id: 'B', x: 670, time: '0.04 s' }]
export function NearerFish({ value, onChange, isReviewing, lang }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {FISH.map((f) => (
        <button key={f.id} type="button" dir="ltr" onClick={() => onChange(f.id)} disabled={isReviewing} aria-pressed={value === f.id} className={`relative overflow-hidden rounded-2xl border-[4px] border-b-[7px] transition-all ${look(value === f.id, f.id === 'B', isReviewing)}`}>
          <Badge letter={f.id} on={value === f.id} right={f.id === 'B'} reviewing={isReviewing} />
          <svg viewBox="0 0 440 210" className="block w-full" role="img" aria-label={t(lang, `Boat ${f.id}: its echo takes ${f.time}`, `Bateau ${f.id} : l’écho met ${f.time}`, `סירה ${f.id}: ההד לוקח ${f.time}`)}>
            <rect width="440" height="96" fill="#cfe8f6" /><rect y="92" width="440" height="118" fill="#12496f" />
            <g dangerouslySetInnerHTML={{ __html: boat(190, 88, 0.5) }} />
            <path d="M172 116q18 12 36 0M164 132q26 16 52 0" fill="none" stroke="#5cc3ff" strokeWidth="5" strokeLinecap="round" /><path d="M160 158q30 -18 60 0" fill="none" stroke="#ffab3d" strokeWidth="10" strokeLinecap="round" />
            <text x="190" y="198" textAnchor="middle" fontFamily={FONT} fontSize="34" fontWeight="800" fill="#fff" opacity="0.5">?</text>
            <rect x="282" y="20" width="146" height="54" rx="14" fill="#fff" stroke={INK} strokeWidth="3" /><text x="355" y="58" textAnchor="middle" fontFamily={FONT} fontSize="33" fontWeight="800" fill={INK}>{f.time}</text>
            <text x="426" y="124" fontFamily={FONT} fontSize="23" fontWeight="800" fill="#fff" {...svgText(lang, 'end')}>{t(lang, 'time for the echo', 'temps de l’écho', 'הזמן של ההד')}</text>
          </svg>
        </button>
      ))}
    </div>
  )
}
