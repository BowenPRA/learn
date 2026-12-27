// content/y7-science/U06_1/asks.jsx
// THE QUESTIONS OF 6.1 THAT ANSWER THEMSELVES IN PLACE (Mr Bowen, 25 December 2026), built
// from the pieces in src/components/Answers.jsx: green is the answer, where the question was.
//
//   BeTheAir        slide 6   "What got to the end of the row?" The push runs down the row
//   WhyWave         slide 8   two sentences with a word missing in each, and the two words to choose from
//   WhichArrow      slide 9   four arrows; the right one turns green, and the air really moves so
//   EarOnDesk       slide 17  A in the air, B ear on the desk; the wood carries the sound
//   QuickQuestions  slide 21  four questions, each answer beside its own
//
// A picture never shows its answer before the press: "the push travels", "nobody walks" and
// "the sound goes through the wood" used to be printed on it.
import { useState } from 'react'
import { Answer, Blank, Choice } from '../../../src/components/Answers.jsx'
import { useChoice, ANSWER } from '../../../src/lib/answers.js'
import { parseInlineText } from '../../../src/components/layouts/helpers.jsx'
import { FONT, INK, KEY, BLUE, WOOD, WOOD_DARK, AIR, arrow, wave } from './art.js'
import { radio } from '../U03_6/art.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import { student, SHIRTS } from './people.js'
import { t, pick3, svgText, fit } from './words.js'

const Svg = ({ html, ...g }) => <g {...g} dangerouslySetInnerHTML={{ __html: html }} />
const ask = (big) => `text-balance font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.2rem,2.5vw,3.1rem)]' : 'text-[clamp(1.1rem,2.1vw,1.9rem)]'} short:!text-lg`

// ── 6. Be the air ──────────────────────────────────────────────────────────
const FLOOR = 452
const at = (i) => 98 + i * 108
export function BeTheAir({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState(false)
  const word = t(lang, 'push', 'poussée', 'דחיפה')
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <style>{`
        @keyframes u061-lean { 0%, 14%, 100% { transform: rotate(0) } 6% { transform: rotate(9deg) } }
        @keyframes u061-run { 0% { transform: translateX(0); opacity: 1 } 44%, 88% { transform: translateX(648px); opacity: 1 } 94%, 99% { transform: translateX(648px); opacity: 0 } 100% { transform: translateX(0); opacity: 0 } }
      `}</style>
      <div className="relative min-h-0 rounded-2xl dark:bg-white flex-1">
        <svg viewBox="0 96 840 424" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Seven students in a row, hands on the shoulders in front', 'Sept élèves en file, les mains sur les épaules de devant', 'שבעה תלמידים בשורה, ידיים על הכתפיים של מי שלפניהם')}>
          <line x1="30" y1={FLOOR} x2="810" y2={FLOOR} stroke="#c9d3dc" strokeWidth="5" />
          {SHIRTS.map((c, i) => (
            <Svg key={i} html={student(at(i), FLOOR, c, 0, i < 6)} style={{ transformOrigin: `${at(i)}px ${FLOOR}px`, animation: open ? `u061-lean 4.2s ${(i * 0.3).toFixed(1)}s infinite` : undefined }} />
          ))}
          {open && SHIRTS.map((c, i) => <path key={i} d={`M ${at(i) - 24} ${FLOOR + 14} h 48`} stroke={ANSWER} strokeWidth="9" strokeLinecap="round" />)}
          {open && (
            <g style={{ animation: 'u061-run 4.2s linear infinite' }}>
              <path d="M 22 112 h 132 l 24 26 l -24 26 h -132 z" fill={ANSWER} />
              <text x="92" y="149" fontFamily={FONT} fontSize={fit(word, 122, 34)} fontWeight="bold" fill="#fff" {...svgText(lang, 'middle')}>{word}</text>
            </g>
          )}
          <text x={at(0)} y="508" fontFamily={FONT} fontSize="30" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'speaker', 'haut-parleur', 'רמקול')}</text>
          <text x={at(6)} y="508" fontFamily={FONT} fontSize="30" fontWeight="bold" fill={KEY} {...svgText(lang, 'middle')}>{t(lang, 'ear', 'oreille', 'אוזן')}</text>
        </svg>
      </div>
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center ${ask(big)}`}>{t(lang, 'What got to the end of the row?', 'Qu’est-ce qui est arrivé au bout de la file ?', 'מה הגיע לסוף השורה?')}</div>
      <Answer open={open} onToggle={() => setOpen((o) => !o)} lang={lang} big={big} why={t(lang, 'Every person stayed in their place.', 'Chacun est resté à sa place.', 'כל אחד נשאר במקום שלו.')}>
        {t(lang, 'The push', 'La poussée', 'הדחיפה')}
      </Answer>
    </div>
  )
}

// ── 8. Why "wave"? ─────────────────────────────────────────────────────────
export function WhyWave({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState([false, false])
  const flip = (k) => setOpen((o) => o.map((v, n) => (n === k ? !v : v)))
  const both = open[0] && open[1]
  const slot = 'inline-block min-w-[5.2em] text-center max-sm:min-w-[4.6em]' // both slots the same size: the width must not say which word fits
  const line = `font-black leading-[1.25] text-slate-900 dark:text-white ${lang === 'fr' ? (big ? 'text-[clamp(1.3rem,3.9vw,4.9rem)]' : 'text-[clamp(1.1rem,3.3vw,3rem)]') : big ? 'text-[clamp(1.5rem,4.9vw,6.2rem)]' : 'text-[clamp(1.25rem,4vw,3.8rem)]'} short:!text-2xl`
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="flex h-full w-full select-none flex-col items-center justify-center gap-[5%] text-center">
      <div className={`font-black leading-tight text-[#5c2483] dark:text-[#cfa8ea] ${big ? 'text-[clamp(1.3rem,2.9vw,3.6rem)]' : 'text-[clamp(1.15rem,2.6vw,2.4rem)]'} short:!text-xl`}>
        {t(lang, 'Why is sound called a “wave”?', 'Pourquoi appelle-t-on le son une « onde » ?', 'למה קוראים לקול "גל"?')}
      </div>
      <div className={`flex flex-wrap justify-center gap-[1.2em] ${big ? 'text-[clamp(1.1rem,2.5vw,3.1rem)]' : 'text-[clamp(1rem,2.1vw,1.9rem)]'} short:!text-base`}>
        {[t(lang, 'the air', 'l’air', 'האוויר'), t(lang, 'the push', 'la poussée', 'הדחיפה')].map((w, k) => (
          <span key={w} className={`rounded-xl border-[3px] border-slate-300 bg-slate-50 px-[0.9em] py-[0.18em] font-black text-slate-700 transition-opacity duration-300 dark:border-slate-500 dark:bg-slate-700 dark:text-slate-100 ${open[1 - k] ? 'opacity-30' : ''}`}>{w}</span>
        ))}
      </div>
      <div className="flex flex-col items-center gap-[clamp(0.6rem,2.4vh,1.8rem)]">
        <div className={line}>
          <Blank open={open[0]} onToggle={() => flip(0)} lang={lang} phone={t(lang, 'First answer', 'Première réponse', 'תשובה ראשונה')}><span className={slot}>{t(lang, 'The push', 'La poussée', 'הדחיפה')}</span></Blank>{' '}
          {t(lang, 'travels to your ear.', 'voyage jusqu’à ton oreille.', 'נעה עד האוזן.')}
        </div>
        <div className={line}>
          <Blank open={open[1]} onToggle={() => flip(1)} lang={lang} phone={t(lang, 'Second answer', 'Deuxième réponse', 'תשובה שנייה')}><span className={slot}>{t(lang, 'The air', 'L’air', 'האוויר')}</span></Blank>{' '}
          {t(lang, 'stays in its place.', 'reste à sa place.', 'נשאר במקום שלו.')}
        </div>
      </div>
      <div className={`max-w-[88%] font-black leading-snug text-[#2c5a13] transition-opacity duration-500 dark:text-[#c4e8a8] ${both ? 'opacity-100' : 'opacity-0'} ${big ? 'text-[clamp(1.1rem,2.3vw,2.9rem)]' : 'text-[clamp(1rem,2vw,1.8rem)]'} short:!text-base`} aria-hidden={!both}>
        {t(lang, 'Only the push travels. That is a wave.', 'Seule la poussée voyage. C’est ça, une onde.', 'רק הדחיפה נעה. זה גל.')}
      </div>
    </div>
  )
}

// ── 9. Which arrow? ────────────────────────────────────────────────────────
const C = 'currentColor'
const ARROWS = [
  `${arrow(100, 65, 100, 8, C, 9, 28)}${arrow(100, 65, 100, 122, C, 9, 28)}`,
  `${wave(22, 65, 126, 40, 1.5, C, 9)}${arrow(146, 82, 182, 26, C, 9, 28)}`,
  `<path d="M 142 34 A 50 50 0 1 0 150 72" fill="none" stroke="${C}" stroke-width="9" stroke-linecap="round"/>${arrow(148, 84, 154, 54, C, 9, 28)}`,
  `${arrow(100, 65, 26, 65, C, 9, 28)}${arrow(100, 65, 174, 65, C, 9, 28)}`,
]
const COLS = 34
export function WhichArrow({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(3)
  const label = t(lang, 'direction of the sound', 'direction du son', 'כיוון הקול')
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.8%]">
      <style>{'@keyframes u061-bf { from { transform: translateX(-17px) } to { transform: translateX(17px) } }'}</style>
      <div dir={lang === 'he' ? 'rtl' : undefined} className={`shrink-0 text-center ${ask(big)}`}>{t(lang, 'The radio is on. How do the air particles move?', 'La radio est allumée. Comment bougent les particules d’air ?', 'הרדיו דולק. איך זזים חלקיקי האוויר?')}</div>
      <div className="relative min-h-0 rounded-2xl dark:bg-white flex-[1.05]">
        <svg viewBox="0 -8 1500 258" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A radio, the air, and Mr Bowen listening', 'Une radio, l’air, et M. Bowen qui écoute', 'רדיו, אוויר ומר בואן מקשיב')}>
          <line x1="20" y1="244" x2="1480" y2="244" stroke="#c9d3dc" strokeWidth="4" />
          <Svg html={`<rect x="60" y="184" width="210" height="16" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="4"/><path d="M 84 200 V 242 M 246 200 V 242" stroke="${WOOD_DARK}" stroke-width="12"/>${radio(165, 126, 0.78)}${mrBowenSvg({ x: 1385, y: 6, scale: 0.88 })}`} />
          <Svg html={arrow(330, 42, 1240, 42, BLUE, 8, 28)} />
          <text x="785" y="27" fontFamily={FONT} fontSize="32" fontWeight="bold" fill={BLUE} {...svgText(lang, 'middle')}>{label}</text>
          {Array.from({ length: COLS }, (_, c) => (
            <g key={c} style={{ animation: q.open ? `u061-bf .8s ${(c * 0.085 - 4).toFixed(2)}s ease-in-out infinite alternate` : undefined }}>
              {[0, 1, 2, 3].map((r) => <circle key={r} cx={330 + c * 27.6 + ((r * 11 + c * 7) % 9)} cy={84 + r * 38} r={c === 16 && r === 1 && q.open ? 14 : 8} fill={c === 16 && r === 1 && q.open ? ANSWER : AIR} />)}
            </g>
          ))}
        </svg>
      </div>
      <div className="grid min-h-0 flex-[1.2] grid-cols-2 gap-[1.6%] sm:grid-cols-4">
        {ARROWS.map((a, i) => (
          <Choice key={i} state={q.state(i)} letter={'ABCD'[i]} onClick={() => q.pick(i)} big={big} className="flex items-center justify-center">
            <svg viewBox="0 0 200 130" className={`h-[82%] w-[82%] ${q.state(i) === 'right' ? '' : 'text-[#c25e12]'}`} aria-hidden="true">
              <g style={{ animation: q.state(i) === 'right' ? 'u061-bf .8s ease-in-out infinite alternate' : undefined }} dangerouslySetInnerHTML={{ __html: a }} />
            </svg>
          </Choice>
        ))}
      </div>
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} why={t(lang, 'Along the blue arrow.', 'Le long de la flèche bleue.', 'לאורך החץ הכחול.')}>
        {t(lang, 'D: backwards and forwards', 'D : d’avant en arrière', 'תשובה D: קדימה ואחורה')}
      </Answer>
    </div>
  )
}

// ── 17. Ear on the desk ────────────────────────────────────────────────────
const TABLE = `<line x1="20" y1="480" x2="820" y2="480" stroke="#c9d3dc" stroke-width="5"/>
    <path d="M 152 348 V 480 M 648 348 V 480" stroke="${WOOD_DARK}" stroke-width="16"/>
    <rect x="120" y="318" width="560" height="30" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
    ${student(70, 480, '#0087a8', 0, false)}<path d="M 80 294 Q 120 286 150 314" fill="none" stroke="#e8b48c" stroke-width="13" stroke-linecap="round"/>`
const STANDS = `<g transform="translate(1500 0) scale(-1 1)">${student(745, 480, '#c25e12', 0, false)}</g>`
const LEANS = `<path d="M 764 392 L 756 480 M 778 392 L 792 480" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
    <path d="M 772 392 L 698 316" stroke="${INK}" stroke-width="60" stroke-linecap="round"/><path d="M 772 392 L 698 316" stroke="#c25e12" stroke-width="52" stroke-linecap="round"/>
    <circle cx="644" cy="288" r="29" fill="#e8b48c" stroke="${INK}" stroke-width="4"/><path d="M 630 260 Q 670 252 674 288 Q 664 300 654 296 Q 660 272 630 268 Z" fill="#2d2a26"/>`
export function EarOnDesk({ lang = 'en', isDisplayMode: big = false }) {
  const q = useChoice(1)
  const cards = [
    [['in the|air', 'dans|l’air', 'דרך|האוויר'], STANDS],
    [['ear on|the desk', 'l’oreille|sur la table', 'אוזן על|השולחן'], LEANS],
  ]
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2.4%]">
      <style>{'@keyframes u061-wood { 0% { opacity: 0 } 25%, 55% { opacity: 1 } 80%, 100% { opacity: 0 } }'}</style>
      {cards.map(([name, who], i) => (
        <Choice key={i} state={q.state(i)} letter={'AB'[i]} onClick={() => q.pick(i)} big={big} className="flex flex-1 items-stretch">
          <svg viewBox="0 206 1180 284" className="h-full w-full" role="img" aria-label={pick3(lang, name).replace('|', ' ')}>
            <g transform="translate(90 0)"><Svg html={TABLE + who} />
              {i === 1 && q.open && [170, 250, 330, 410, 490, 570].map((x, k) => <path key={x} d={`M ${x} 304 q 18 29 0 58`} fill="none" stroke={ANSWER} strokeWidth="9" strokeLinecap="round" style={{ animation: `u061-wood 1.5s ${(k * 0.14).toFixed(2)}s infinite` }} />)}
            </g>
            {pick3(lang, name).split('|').map((line, k) => (
              <text key={k} x="1046" y={340 + k * 58} fontFamily={FONT} fontSize={Math.min(...pick3(lang, name).split('|').map((l) => fit(l, 262, 50)))} fontWeight="bold" fill={C} {...svgText(lang, 'middle')}>{line}</text>
            ))}
          </svg>
        </Choice>
      ))}
      <Answer open={q.open} onToggle={q.toggle} lang={lang} big={big} why={t(lang, 'Sound travels easily through a solid.', 'Le son voyage facilement dans un solide.', 'קול עובר בקלות דרך מוצק.')}>
        {t(lang, 'The ear on the desk', 'L’oreille sur la table', 'האוזן על השולחן')}
      </Answer>
    </div>
  )
}

// ── 21. Four quick questions ───────────────────────────────────────────────
const TwoWaves = ({ big }) => (
  <svg viewBox="0 0 420 96" className={`w-auto max-w-full short:!h-7 ${big ? 'h-[clamp(2.4rem,8vh,6.2rem)]' : 'h-[clamp(1.6rem,5.4vh,3.6rem)]'}`} aria-hidden="true">
    <Svg html={wave(8, 24, 404, 17, 3, '#cfe8bb', 6) + wave(8, 72, 404, 17, 9, '#ffffff', 6)} />
  </svg>
)
const QUICK = [
  { q: ['Your phone plays music. What is vibrating?', 'Ton téléphone joue de la musique. Qu’est-ce qui vibre ?', 'הטלפון שלכם מנגן מוזיקה. מה רוטט?'], a: ['Its speaker', 'Son haut-parleur', 'הרמקול שלו'] },
  { q: ['How do you make a drum sound **louder**?', 'Comment faire sonner un tambour **plus fort** ?', 'איך עושים שתוף יישמע **חזק יותר**?'], a: ['Hit it harder', 'Frappe-le plus fort', 'מכים בו חזק יותר'], why: ['a bigger amplitude', 'une plus grande amplitude', 'משרעת גדולה יותר'] },
  { q: ['Draw a wave. Under it, draw one with a **higher pitch**.', 'Dessine une onde. En dessous, dessine-en une **plus aiguë**.', 'ציירו גל. מתחתיו, ציירו גל של צליל **גבוה יותר**.'], draw: true, why: ['more waves, the same amplitude', 'plus d’ondes, la même amplitude', 'יותר גלים, אותה משרעת'] },
  { q: ['Which can sound **not** go through: wood, water, air or space?', 'Qu’est-ce que le son **ne** traverse **pas** : le bois, l’eau, l’air ou l’espace ?', 'דרך מה הקול **לא** יכול לעבור: עץ, מים, אוויר או חלל?'], a: ['Space', 'L’espace', 'חלל'], why: ['it is a vacuum', 'c’est le vide', 'זה ריק'] },
]
export function QuickQuestions({ lang = 'en', isDisplayMode: big = false }) {
  const [open, setOpen] = useState([])
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  return (
    <div dir={lang === 'he' ? 'rtl' : undefined} className="grid h-full w-full select-none grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] grid-rows-4 gap-x-[2%] gap-y-[2.2%]">
      {QUICK.map((k, i) => (
        <div key={i} className="contents">
          <div className={`flex min-h-0 items-center gap-[0.7em] ${ask(big)}`}>
            <span className="flex aspect-square w-[1.7em] shrink-0 items-center justify-center rounded-full bg-[#5c2483] text-white">{i + 1}</span>
            <span>{parseInlineText(pick3(lang, k.q), { strongClass: 'font-black text-[#c25e12] dark:text-[#ffb46b]' })}</span>
          </div>
          <Answer open={open.includes(i)} onToggle={() => flip(i)} label="" phone={t(lang, `Answer ${i + 1}`, `Réponse ${i + 1}`, `תשובה ${i + 1}`)} lang={lang} big={big} className="h-full min-h-0 !py-0" why={k.why && pick3(lang, k.why)}>
            {k.draw ? <TwoWaves big={big} /> : pick3(lang, k.a)}
          </Answer>
        </div>
      ))}
    </div>
  )
}
