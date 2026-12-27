// content/y7-science/U06_1/jar.jsx
// TAKE THE AIR AWAY. First the question, with a drawing of the jar: an alarm
// rings inside; a pump takes the air out. Louder, quieter or the same? The class
// votes (1, 2 or 3 fingers). Then the real film, with its own sound: Edwards
// Vacuum, "What happens to sound in a vacuum chamber" (YouTube oY_9hKdTG8o,
// embedded, never copied). From 0:44 the microphone goes in, the air is pumped
// out and the alarm fades (about 1:24), then the air goes back in and the sound
// comes back (1:40). The presenter speaks English over it. The answer goes back to the
// question: the right choice turns green. The drawing shows why: the dots of air are gone,
// no sound comes out of the jar, and the bell STILL RINGS (its hammer goes on shaking; nobody
// switched it off).
import { useState } from 'react'
import { Play, Check, RotateCcw } from 'lucide-react'
import { FONT, INK, KEY, GOLD, WOOD, WOOD_DARK, AIR, arrow, seeded } from './art.js'
import { t, svgText, fit } from './words.js'
import { Steps } from './steps.jsx'
import { YouTubeFilm } from './clips.jsx'
import { Answer } from '../../../src/components/Answers.jsx'

const CHOICES = [
  ['louder', 'plus fort', 'חזק יותר'],
  ['quieter', 'moins fort', 'שקט יותר'],
  ['the same', 'pareil', 'אותו דבר'],
]
const pick = (lang, three) => t(lang, three[0], three[1], three[2])

// The jar stands on the table (y = 420). Air: one dot in each square of a loose grid, inside the glass.
// (a template, so that the French no-break-space tool leaves its numbers alone)
const GLASS = `M 120 420 V 230 Q 120 108 224 98 V 70 H 276 V 98 Q 380 108 380 230 V 420 Z`
const rnd = seeded(8)
const DOTS = Array.from({ length: 10 * 11 }, (_, i) => [136 + (i % 10) * 25.4 + rnd() * 14 - 7, 122 + Math.floor(i / 10) * 28.5 + rnd() * 14 - 7])
  .filter(([x, y]) => y > 200 || Math.hypot(x - 250, y - 232) < 116)

/** The bell in its jar. `air`: full of air, and the sound comes out. Without it the bell rings on, unheard. */
function Jar({ air }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <style>{'@keyframes u061-ham { from { transform: rotate(7deg) } to { transform: rotate(-3deg) } } @keyframes u061-out { 0% { opacity: 0 } 40%, 70% { opacity: 1 } 100% { opacity: 0 } }'}</style>
      <rect x="40" y="420" width="420" height="26" rx="6" fill={WOOD} stroke={INK} strokeWidth="4" />
      <path d="M 80 446 V 500 M 420 446 V 500" stroke={WOOD_DARK} strokeWidth="14" />
      <path d={GLASS} fill={air ? '#e8f4fb' : '#ffffff'} style={{ transition: 'fill .6s' }} />
      <path d={DOTS.map(([x, y]) => `M ${x.toFixed(1)} ${y.toFixed(1)} h 0.01`).join(' ')} stroke={AIR} strokeWidth="11" style={{ opacity: air ? 1 : 0, transition: 'opacity .6s' }} />
      {/* the bell: a stand on the table, a box, a gong and its hammer */}
      <rect x="206" y="404" width="88" height="16" rx="4" fill="#59626c" stroke={INK} strokeWidth="4" />
      <rect x="240" y="240" width="20" height="164" fill="#7b8792" stroke={INK} strokeWidth="4" />
      <rect x="198" y="208" width="104" height="66" rx="9" fill="#9aa5b1" stroke={INK} strokeWidth="4" />
      <g style={{ transformOrigin: '290px 274px', animation: 'u061-ham .09s linear infinite alternate' }}>
        <path d="M 290 274 L 318 330" stroke={INK} strokeWidth="7" />
        <circle cx="319" cy="334" r="12" fill="#59626c" stroke={INK} strokeWidth="4" />
      </g>
      <circle cx="250" cy="336" r="54" fill={GOLD} stroke={INK} strokeWidth="5" />
      <path d="M 222 318 Q 232 300 256 298" fill="none" stroke="#fff3c4" strokeWidth="8" />
      <circle cx="250" cy="336" r="8" fill={INK} />
      <path d="M 184 308 q -14 28 0 56 M 344 346 q 8 14 0 30" fill="none" stroke={KEY} strokeWidth="6" />
      <path d={GLASS} fill="none" stroke="#7fb3d3" strokeWidth="7" />
      <path d="M 146 380 V 234 Q 146 164 188 140" fill="none" stroke="#ffffff" strokeWidth="9" />
      <rect x="220" y="48" width="60" height="28" rx="6" fill="#c98bb4" stroke={INK} strokeWidth="4" />
      {/* the sound that comes out */}
      {air && [0, 1, 2].map((k) => (
        <path key={k} d={`M ${98 - k * 28} ${218 - k * 14} q ${-16 - k * 5} ${34 + k * 14} 0 ${68 + k * 28} M ${402 + k * 28} ${168 - k * 14} q ${16 + k * 5} ${34 + k * 14} 0 ${68 + k * 28}`} fill="none" stroke={KEY} strokeWidth="7" style={{ animation: `u061-out 1.2s ${k * 0.18}s infinite` }} />
      ))}
      <path d="M 384 404 H 474" fill="none" stroke="#59626c" strokeWidth="16" />
    </g>
  )
}

export function TakeTheAirAway({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [phase, setPhase] = useState('ask') // ask → film → told
  const [plays, setPlays] = useState(0)
  const airOut = t(lang, 'air out', 'l’air sort', 'אוויר יוצא')
  const play = () => { setPhase('film'); setPlays((n) => n + 1) }

  return (
    <div className="flex h-full w-full flex-col gap-3 select-none">
      <div className="flex min-h-0 flex-1 items-stretch justify-center">
        {phase !== 'film' ? (
          <div className="flex h-full w-full items-stretch gap-[2%]">
            <svg viewBox="0 0 520 520" className="h-full w-[40%] rounded-2xl dark:bg-white" role="img" aria-label={t(lang, 'An alarm in a glass jar, and the pipe to the pump', 'Une alarme dans un bocal en verre, et le tuyau de la pompe', 'שעון מעורר בצנצנת זכוכית, והצינור למשאבה')}>
              <Jar air={phase === 'ask'} />
              {phase === 'ask' && <g dangerouslySetInnerHTML={{ __html: arrow(392, 376, 478, 376, '#d83a2e', 7, 22) }} />}
              {phase === 'ask' && <text x="516" y="350" fontFamily={FONT} fontSize={fit(airOut, 122, 32, 0.5)} fontWeight="bold" fill="#d83a2e" {...svgText(lang, 'end')}>{airOut}</text>}
              <text x="250" y="40" fontFamily={FONT} fontSize="34" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'an alarm in a glass jar', 'une alarme dans un bocal', 'שעון מעורר בצנצנת זכוכית')}</text>
            </svg>
            <div dir={rtl} className="flex min-w-0 flex-1 flex-col justify-center gap-[clamp(0.3rem,1.5vh,1rem)]">
              <div className={`font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.4rem,min(3vw,5.4vh),3.6rem)]' : 'text-[clamp(1.1rem,min(2.4vw,3.5vh),1.9rem)]'}`}>
                {t(lang, 'A pump takes the air out of the jar. The sound gets…', 'Une pompe enlève l’air du bocal. Le son devient…', 'משאבה מוציאה את האוויר מהצנצנת. הקול נעשה…')}
              </div>
              {CHOICES.map((c, k) => (
                <div key={c[0]} className={`flex items-center gap-[3%] rounded-2xl border-4 px-[3%] font-black transition-all duration-300 ${phase === 'ask' ? 'border-[#5c2483]/30 bg-white py-[1.6%] text-slate-900' : k === 1 ? 'scale-[1.03] border-[#3d7a1c] bg-[#eaf5e1] py-[0.7%] text-[#2c5a13] shadow-xl' : 'border-slate-200 bg-white py-0 text-slate-900 opacity-25'} ${big ? 'text-[clamp(1.3rem,min(2.7vw,4.9vh),3.2rem)]' : 'text-[clamp(0.95rem,min(2vw,2.8vh),1.5rem)]'}`}>
                  <span className={`flex aspect-square shrink-0 ${phase === 'told' && k !== 1 ? 'my-[0.08em] h-[1.1em] w-[1.1em] text-[0.8em]' : 'w-[1.6em]'} items-center justify-center rounded-full text-white ${phase === 'told' && k === 1 ? 'bg-[#3d7a1c]' : 'bg-[#5c2483]'}`}>{phase === 'told' && k === 1 ? <Check className="h-[1.05em] w-[1.05em]" strokeWidth={4} /> : k + 1}</span>
                  <span className={`block ${phase === 'told' && k !== 1 ? 'text-[0.68em]' : ''}`}>{pick(lang, c)}</span>
                </div>
              ))}
              {phase === 'told'
                ? (
                  <Answer open onToggle={() => setPhase('ask')} lang={lang} big={big} why={t(lang, 'The alarm still rings.|Nothing passes the sound on.', 'L’alarme sonne encore.|Rien ne transmet le son.', 'השעון עדיין מצלצל.|שום דבר לא מעביר את הקול.').split('|').map((l) => <span key={l} className="block">{l}</span>)}>
                    {t(lang, 'No air, no sound', 'Pas d’air, pas de son', 'אין אוויר, אין קול')}
                  </Answer>
                )
                : <div className={`font-black text-[#5c2483] dark:text-[#cfa8ea] ${big ? 'text-[clamp(1.1rem,min(2.2vw,4vh),2.6rem)]' : 'text-[clamp(1rem,1.8vw,1.4rem)]'}`}>{t(lang, 'Vote: show 1, 2 or 3 fingers.', 'Vote : montre 1, 2 ou 3 doigts.', 'הצבעה: הראו 1, 2 או 3 אצבעות.')}</div>}
            </div>
          </div>
        ) : (
          <div className="relative h-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '16 / 9', maxWidth: '100%' }}>
            <YouTubeFilm key={plays} id="oY_9hKdTG8o" from={44} to={118} title={t(lang, 'An alarm in a vacuum chamber', 'Une alarme dans une chambre à vide', 'שעון מעורר בתא ריק')} />
          </div>
        )}
      </div>
      <Steps lang={lang} big={big} steps={[
        { icon: Play, label: t(lang, 'Play the film', 'Voir le film', 'מפעילים את הסרט'), onClick: play, next: phase === 'ask' },
        { icon: Check, label: t(lang, 'Show the answer', 'Voir la réponse', 'הצגת התשובה'), onClick: () => setPhase('told'), next: phase === 'film', answer: true, off: phase === 'told' },
        { icon: RotateCcw, label: t(lang, 'The question', 'La question', 'השאלה'), onClick: () => setPhase('ask'), off: phase === 'ask' },
      ]} />
    </div>
  )
}
