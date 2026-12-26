// content/y7-math/U09_1/moon.jsx
// The two slides of the paper and the Moon.
//
//   Cover       the title: the full Moon, a sheet of paper, and the question of the lesson. Folded
//               paper gets smaller, so the slide says the thing that matters here: it gets thicker
//   ToTheMoon   the answer. The first term is 0.1 mm (one sheet) and the rule is multiply by 2;
//               both stay under the title, because one number and one rule make all of it.
//               The paper grows fold by fold beside Mr Bowen, Everest, the Earth, and at last on
//               a true-scale picture of the Earth and the Moon. Before each run the class says
//               how many folds it will take. After 41 folds it is only half way; how many more?
//
// Every height on the screen is worked out from 0.1 mm × 2 × 2 × 2 … and drawn to the scale of
// the thing beside it (SCENES).
import { useEffect, useRef, useState } from 'react'
import { ChevronsUp, Pencil } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { t, say, svgText, ltr } from './words.js'
import { FONT, PAPER, PAPER_BACK, PAPER_EDGE } from './art.js'
import { metres, thickness } from './thickness.js'
import moonPic from './images/moon.jpg'
import everestPic from './images/everest.jpg'
import earthPic from './images/earth.jpg'

const NB = '\u00a0'

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Generating', 'Générer', 'יוצרים'), t(lang, 'Sequences', 'des suites', 'סדרות')]
  return (
    <Page className="bg-black">
      <style>{'@keyframes u091-up { from { clip-path: inset(100% 0 0 0) } to { clip-path: inset(0 0 0 0) } }'}</style>
      <img src={moonPic} alt={t(lang, 'The full Moon', 'La pleine Lune', 'הירח המלא')} draggable={false} className="absolute right-[-3%] top-[-7%] h-[80%] w-auto max-w-none max-sm:right-[-10%] max-sm:top-[14%] max-sm:h-[42%]" />
      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Maths · 9.1', 'Maths 7e année · 9.1', 'מתמטיקה · Year 7 · 9.1')}
        </div>
        <h1 dir={rtl} className="mt-[1vh] font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,7.2vw,9.2rem)] short:!text-[2.6rem]" style={SHADOW}>
          {lines[0]} <br />{lines[1]}
        </h1>
      </div>

      {/* the sheet of paper, and the way up */}
      <div className="absolute bottom-[4.5%] right-[7%] top-[50%] w-[24%] max-sm:hidden">
        <div className="absolute bottom-[17%] left-1/2 top-0 -translate-x-1/2 border-s-[max(4px,0.42vw)] border-dashed border-[#ffd966]" style={{ animation: 'u091-up 2.6s .4s ease-out both' }} />
        <span dir="ltr" className="absolute left-1/2 top-[36%] -translate-x-1/2 whitespace-nowrap rounded-full bg-black/85 px-[0.7em] py-[0.12em] font-black text-[#ffd966] text-[clamp(1rem,2.2vw,2.8rem)] short:!text-base">{`384${NB}400${NB}km`}</span>
        <svg viewBox="0 0 300 96" className="absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2" aria-hidden="true">
          <path d="M 74 10 H 286 L 232 84 H 14 Z" fill={PAPER} stroke={PAPER_EDGE} strokeWidth="4" strokeLinejoin="round" />
          <path d="M 180 10 L 123 84" stroke={PAPER_EDGE} strokeWidth="3" strokeDasharray="9 8" />
        </svg>
      </div>

      <div className="absolute bottom-[3.6%] left-[3.4%] w-[63%] rounded-3xl bg-white px-[2.4vw] py-[1.8vh] text-start shadow-2xl short:!bottom-2 short:!rounded-xl short:!py-1.5 max-sm:w-[93%]">
        <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
          <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          {t(lang, 'Starter · fold it, then write your guess', 'Pour commencer · plie, puis écris ton idée', 'משימת פתיחה · קפלו וכתבו ניחוש')}
        </div>
        <div dir={rtl} className="mt-[0.4vh] text-balance font-black leading-tight text-slate-900 text-[clamp(1.2rem,2.6vw,3.3rem)] short:!text-lg">
          <div>{t(lang, 'Fold a piece of paper in half, again and again.', 'Plie une feuille en deux, encore et encore.', 'קפלו דף נייר לשניים, שוב ושוב.')}</div>
          <div>{t(lang, 'It gets thicker.', 'Elle devient plus épaisse.', 'הוא נעשה עבה יותר.')}</div>
          <div>{t(lang, 'How many folds to reach the Moon?', 'Combien de plis pour atteindre la Lune ?', 'כמה קיפולים צריך כדי להגיע לירח?')}</div>
        </div>
      </div>
    </Page>
  )
}

// ── The way to the Moon ────────────────────────────────────────────────────
// 1600 × 750. Each scene: `to` the fold it stops at, `per` pixels for one metre, and where the pile stands
const SUMMIT = 119 // the height of Everest's top in the photo; the foot of the picture is sea level
const SCENES = [
  { to: 14, per: 523 / 1.8, x: 1120, foot: 706, wide: 190 },
  { to: 27, per: (750 - SUMMIT) / 8849, x: 1270, foot: 750, wide: 120 },
  { to: 37, per: 580 / 12742000, x: 1330, foot: 690, wide: 96 },
  { to: 42, per: 1400 / 384400000, x: 84, foot: 570, wide: 46, flat: true },
]
const sceneOf = (n) => (n <= 14 ? 0 : n <= 27 ? 1 : n <= 37 ? 2 : 3)
const HALF_WAY = 41

function Paper({ scene, n }) {
  const { per, x, foot, wide, flat } = SCENES[scene]
  const len = Math.min(1700, metres(n) * per)
  const lines = Math.floor(len / 11)
  if (len < 0.4) return null
  const box = flat ? { x, y: foot - wide / 2, width: len, height: wide } : { x: x - wide / 2, y: foot - Math.max(2.5, len), width: wide, height: Math.max(2.5, len) }
  return (
    <g>
      <rect {...box} fill={PAPER} stroke={PAPER_EDGE} strokeWidth="2.5" />
      {Array.from({ length: lines }, (_, i) => (flat
        ? <line key={i} x1={x + (i + 1) * 11} x2={x + (i + 1) * 11} y1={foot - wide / 2 + 1} y2={foot + wide / 2 - 1} stroke={PAPER_BACK} strokeWidth="3" />
        : <line key={i} y1={foot - (i + 1) * 11} y2={foot - (i + 1) * 11} x1={x - wide / 2 + 1} x2={x + wide / 2 - 1} stroke={PAPER_BACK} strokeWidth="3" />))}
    </g>
  )
}
const Label = ({ x, y, lang, anchor = 'middle', size = 36, children }) => <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight="900" fill="#ffffff" stroke="#05070d" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round" {...svgText(lang, anchor)}>{children}</text>

export function ToTheMoon({ lang = 'en' }) {
  const [n, setN] = useState(0)
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])

  const goTo = (end, every) => {
    clearInterval(timer.current)
    setBusy(true)
    timer.current = setInterval(() => setN((v) => { if (v + 1 >= end) { clearInterval(timer.current); setBusy(false) } return Math.min(end, v + 1) }), every)
  }
  const next = () => { const s = n === 14 || n === 27 || n === 37 ? sceneOf(n) + 1 : sceneOf(n); goTo(s === 3 ? HALF_WAY : SCENES[s].to, s === 0 ? 480 : s === 3 ? 1000 : 560) }
  const answer = () => { if (open) { setOpen(false); setN(HALF_WAY) } else { setOpen(true); setN(42) } }
  const again = () => { clearInterval(timer.current); setBusy(false); setN(0); setOpen(false) }

  const scene = sceneOf(n)
  const done = n >= HALF_WAY && !busy
  const ask = (en, fr, he) => t(lang, en, fr, he)
  const prompt = n >= HALF_WAY && !busy ? (open ? ask('42 folds. What was your guess?', '42 plis. Et toi, qu’avais-tu deviné ?', '42 קיפולים. מה ניחשתם?') : ask('Only a little over half way! How many more folds?', 'À peine plus de la moitié ! Encore combien de plis ?', 'רק קצת יותר מחצי הדרך! עוד כמה קיפולים?'))
    : n < 14 ? ask('How many folds to reach Mr Bowen’s head?', 'Combien de plis pour arriver à la tête de M. Bowen ?', 'כמה קיפולים עד הראש של מר בואן?')
      : n < 27 ? ask('How many folds to be higher than Everest?', 'Combien de plis pour être plus haut que l’Everest ?', 'כמה קיפולים כדי להיות גבוה יותר מהאוורסט?')
        : n < 37 ? ask('How many folds to be as wide as the Earth?', 'Combien de plis pour la largeur de la Terre ?', 'כמה קיפולים עד הרוחב של כדור הארץ?')
          : ask('How many folds to reach the Moon?', 'Combien de plis pour atteindre la Lune ?', 'כמה קיפולים עד הירח?')
  const show = (k) => ({ opacity: scene === k ? 1 : 0, transition: 'opacity .45s' })
  const S = 1.75

  return (
    <Page className="bg-[#05070d]">
      <div className="absolute inset-0 flex flex-col">
        <div className="relative min-h-0 flex-1">
          <svg viewBox="0 0 1600 750" className="absolute inset-0 h-full w-full max-sm:top-[14%]" role="img" aria-label={t(lang, 'The folded paper gets as tall as Mr Bowen, then Everest, then the Earth, then reaches the Moon', 'Le papier plié devient aussi haut que M. Bowen, puis l’Everest, puis la Terre, puis atteint la Lune', 'הדף המקופל מגיע לגובה של מר בואן, אחר כך האוורסט, כדור הארץ והירח')}>
            <defs>
              <clipPath id="m91-earth"><circle cx="980" cy="400" r="290" /></clipPath>
              <clipPath id="m91-e4"><circle cx="61" cy="570" r="23.2" /></clipPath>
              <clipPath id="m91-m4"><circle cx="1484" cy="570" r="6.4" /></clipPath>
              <linearGradient id="m91-sky" x1="0" x2="1"><stop offset="0" stopColor="#092e5a" /><stop offset="0.5" stopColor="#1c3963" /><stop offset="1" stopColor="#28497c" /></linearGradient>
              <linearGradient id="m91-dark" x1="0" x2="1"><stop offset="0" stopColor="#05070d" stopOpacity="0.92" /><stop offset="0.42" stopColor="#05070d" stopOpacity="0.55" /><stop offset="0.62" stopColor="#05070d" stopOpacity="0" /></linearGradient>
            </defs>
            <g style={show(0)}>
              <ellipse cx="1010" cy="450" rx="360" ry="330" fill="#f7efdf" />
              <rect x="600" y="706" width="820" height="90" fill="#05070d" /><line x1="640" y1="708" x2="1380" y2="708" stroke="#c79a5e" strokeWidth="6" strokeLinecap="round" />
              <g dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: 900, y: 706 - 268 * S, scale: S }) }} />
              {scene === 0 && <Paper scene={0} n={n} />}
            </g>
            <g style={show(1)}>
              <rect width="1600" height="60" fill="url(#m91-sky)" />
              <image href={everestPic} x="0" y="50" width="1600" height="1067" preserveAspectRatio="none" />
              <rect width="1600" height="750" fill="url(#m91-dark)" />
              <line x1="862" y1={SUMMIT} x2="1206" y2={SUMMIT} stroke="#ffffff" strokeWidth="5" strokeDasharray="14 11" />
              {scene === 1 && <Paper scene={1} n={n} />}
              <Label x={1194} y={SUMMIT - 20} anchor="end" lang={lang}>{t(lang, `Everest · 8849${NB}m`, `Everest · 8849${NB}m`, `אוורסט · \u20668849${NB}m\u2069`)}</Label>
            </g>
            <g style={show(2)}>
              <image href={earthPic} x="684" y="104" width="592" height="592" clipPath="url(#m91-earth)" />
              {scene === 2 && <Paper scene={2} n={n} />}
              <Label x={980} y={738} lang={lang}>{t(lang, `the Earth · 12${NB}742${NB}km wide`, `la Terre · 12${NB}742${NB}km de large`, `כדור הארץ · רוחב \u206612${NB}742${NB}km\u2069`)}</Label>
            </g>
            <g style={show(3)}>
              {[...Array(60)].map((_, i) => <circle key={i} cx={(i * 397) % 1600} cy={(i * 211) % 750} r={1 + (i % 3) * 0.7} fill="#ffffff" opacity={0.25 + (i % 4) * 0.15} />)}
              {scene === 3 && <Paper scene={3} n={n} />}
              <image href={earthPic} x="37" y="546" width="48" height="48" clipPath="url(#m91-e4)" />
              <circle cx="1484" cy="570" r="17" fill="none" stroke="#ffffff" strokeWidth="3.5" />
              <image href={moonPic} x="1477.2" y="563.6" width="13.5" height="12.8" clipPath="url(#m91-m4)" />
              <Label x={36} y={656} anchor="start" lang={lang}>{t(lang, 'the Earth', 'la Terre', 'כדור הארץ')}</Label>
              <Label x={1484} y={656} lang={lang}>{t(lang, 'the Moon', 'la Lune', 'הירח')}</Label>
              <Label x={784} y={656} lang={lang} size={30}>{t(lang, `384${NB}400${NB}km`, `384${NB}400${NB}km`, ltr(`384${NB}400${NB}km`))}</Label>
            </g>
          </svg>
          <Heading lang={lang} eyebrow={t(lang, 'Back to the starter', 'Retour au début', 'חזרה לשאלת הפתיחה')} title={t(lang, 'To the Moon', 'Jusqu’à la Lune', 'עד הירח')} />
          <div className="pointer-events-none absolute left-[3.4%] top-[25%] max-sm:top-[17%] short:!top-[32%]" style={SHADOW}>
            <div dir={rtlOf(lang)} className="mb-[2.4vh] flex w-fit flex-col text-start font-black leading-[1.3] text-white text-[clamp(1rem,min(2vw,3.6vh),2.6rem)] max-sm:mb-1 short:!mb-0 short:!flex-row short:gap-4 short:!text-sm">
              <span>{t(lang, `First term: 0.1${NB}mm`, `Premier terme${NB}: 0.1${NB}mm`, `איבר ראשון: \u20660.1${NB}mm\u2069`)}</span>
              <span>{t(lang, 'Rule: multiply by 2', 'Règle : multiplie par 2', 'כלל: כפלו ב-2')}</span>
            </div>
            <div className={scene === 3 ? 'flex items-baseline gap-[4vw] max-sm:block' : ''}>
            <div className="flex items-baseline gap-[0.3em] font-black leading-none">
              <span className={`tabular-nums text-[clamp(3.4rem,min(10vw,18vh),12.5rem)] short:!text-6xl ${open ? 'rounded-[0.18em] bg-[#3d7a1c] px-[0.16em] py-[0.02em] text-white' : 'text-white'}`}>{n}</span>
              <span dir={rtlOf(lang)} className="text-white text-[clamp(1.2rem,min(3vw,5.4vh),3.8rem)] short:!text-xl">{n === 1 ? t(lang, 'fold', 'pli', 'קיפול') : t(lang, 'folds', 'plis', 'קיפולים')}</span>
            </div>
            <div dir="ltr" className="mt-[0.12em] whitespace-nowrap font-black leading-none tabular-nums text-[#ffd966] text-[clamp(2rem,min(5.4vw,9.6vh),6.8rem)] short:!text-4xl">{thickness(n)}<span dir={rtlOf(lang)} className={`ml-[0.3em] text-white ${lang === 'fr' ? 'text-[0.36em]' : 'text-[0.52em]'}`}>{t(lang, 'thick', 'd’épaisseur', 'עובי')}</span></div>
            </div>
          </div>
        </div>
        <div className="relative z-10 shrink-0 px-[3.4%] pb-[1.8%] pt-[0.8%] short:!py-1.5">
          <Bar lang={lang} big prompt={prompt} again={<Again lang={lang} dark onClick={again} disabled={n === 0} />}>
            {done
              ? <Answer open={open} onToggle={answer} lang={lang} big small className="h-full min-h-0 !py-0 short:[&>span]:!text-sm" why={t(lang, `The last fold doubles it: ${thickness(42)}`, `Le dernier pli double l’épaisseur${NB}: ${thickness(42)}`, `הקיפול האחרון מכפיל את העובי: \u2066${thickness(42)}\u2069`)}>{t(lang, 'Just one more!', 'Un seul !', 'רק עוד אחד!')}</Answer>
              : <Btn big tone="orange" icon={ChevronsUp} disabled={busy} onClick={next}>{say(lang, t(lang, 'Keep folding', 'Continue de plier', 'ממשיכים לקפל'))}</Btn>}
          </Bar>
        </div>
      </div>
    </Page>
  )
}
function rtlOf(lang) { return lang === 'he' ? 'rtl' : undefined }
