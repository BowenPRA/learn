// content/y7-math/U09_1/game.jsx
// STOP OR GO ON? — the whole class standing. Finite: arms crossed. Infinite: arms wide open.
// Everyone answers at once; wrong, sit down. The traps: the same numbers with and without the
// three dots (1 and 2), dots in the middle and a last term at the end (3 and 5), a sequence that
// goes down past 0 (4), one that gets smaller for ever and never reaches 0 (7), and the class's
// own paper, which stops (8).
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Again } from '../../y7-science/U06_2/page.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { Stage } from './terms.jsx'
import { t, say, pick3 } from './words.js'

const ROUNDS = [
  { s: '2, 4, 6, 8, …', stops: false, why: ['The three dots: it goes on for ever.', 'Les trois points : elle continue toujours.', 'שלוש הנקודות: היא נמשכת לנצח.'] },
  { s: '2, 4, 6, 8', stops: true, why: ['No dots. The last term is 8.', 'Pas de points. Le dernier terme est 8.', 'אין נקודות. האיבר האחרון הוא 8.'] },
  { s: '1, 2, 3, …, 12', of: ['the months of the year', 'les mois de l’année', 'חודשי השנה'], stops: true, why: ['The dots are in the middle. The last term is 12.', 'Les points sont au milieu. Le dernier terme est 12.', 'הנקודות באמצע. האיבר האחרון הוא 12.'] },
  { s: '100, 90, 80, 70, …', stops: false, why: ['After 0 come −10, −20, −30, …', 'Après 0 viennent −10, −20, −30, …', 'אחרי 0 באים \u2066−10, −20, −30, …\u2069'] },
  { s: '5, 10, 15, …, 5000', stops: true, why: ['Very long, but it has a last term.', 'Très longue, mais elle a un dernier terme.', 'ארוכה מאוד, אבל יש לה איבר אחרון.'] },
  { s: '1, 3, 5, 7, …', of: ['the odd numbers', 'les nombres impairs', 'המספרים האי-זוגיים'], stops: false, why: ['There is always another odd number.', 'Il y a toujours un autre nombre impair.', 'תמיד יש עוד מספר אי-זוגי.'] },
  { s: '1, ½, ¼, ⅛, …', stops: false, why: ['You can always divide by 2 again. It never gets to 0.', 'On peut toujours diviser encore par 2. Elle n’arrive jamais à 0.', 'תמיד אפשר לחלק שוב ב-2. היא אף פעם לא מגיעה ל-0.'] },
  { s: '1, 2, 4, …, 128', of: ['the layers of your folded paper', 'les couches de ta feuille pliée', 'השכבות של הדף המקופל שלכם'], stops: true, why: ['After about 7 folds the paper stops.', 'Après environ 7 plis, le papier s’arrête.', 'אחרי בערך 7 קיפולים הדף כבר לא מתקפל.'] },
]
// drawn on 120 × 110: `arms` over a filled body; the crossed arms have a pale edge, so the X shows
const POSES = [
  { stops: true, c: '#c25e12', name: ['Finite', 'Finie', 'סופית'], how: ['arms crossed', 'bras croisés', 'ידיים מוצלבות'], en: 'finite', cross: ['M80 43L94 62L40 58', 'M40 43L26 62L80 58'] },
  { stops: false, c: '#1a5fa8', name: ['Infinite', 'Infinie', 'אינסופית'], how: ['arms wide open', 'bras ouverts', 'ידיים פתוחות'], en: 'infinite', arms: 'M44 43L7 31M76 43L113 31' },
]
const Pose = ({ p, back }) => (
  <svg viewBox="0 0 120 110" className="h-[90%] w-auto max-sm:h-auto max-sm:min-h-0 max-sm:w-[70%] max-sm:flex-1" aria-hidden="true">
    <circle cx="60" cy="17" r="13.5" fill="currentColor" />
    <rect x="38" y="34" width="44" height="42" rx="11" fill="currentColor" />
    <g fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 72L47 103M70 72L73 103" />
      {p.arms && <path d={p.arms} />}
      {p.cross?.map((d) => <g key={d}><path d={d} stroke={back} strokeWidth="18" strokeLinecap="butt" /><path d={d} /></g>)}
    </g>
  </svg>
)

export function StopOrGoOn({ lang = 'en', isDisplayMode: big = false }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const r = ROUNDS[n]
  const last = n === ROUNDS.length - 1
  const right = POSES.find((p) => p.stops === r.stops)
  return (
    <div className="flex h-full w-full select-none flex-col gap-[2%]">
      <Stage flex={1.05}>
        <div className="font-black leading-none text-slate-500" style={{ fontSize: 'min(2.7cqw, 13cqh)' }} dir={rtl}>{t(lang, `Round ${n + 1} of ${ROUNDS.length}`, `Manche ${n + 1} sur ${ROUNDS.length}`, `סיבוב ${n + 1} מתוך ${ROUNDS.length}`)}{r.of ? ` · ${pick3(lang, r.of)}` : ''}</div>
        <div key={n} dir="ltr" className="mt-[0.18em] whitespace-nowrap font-black leading-none tracking-tight text-slate-900 animate-in fade-in zoom-in-95 duration-300" style={{ fontSize: 'min(9.6cqw, 58cqh)' }}>{r.s}</div>
      </Stage>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[2.4%]">
        {POSES.map((p) => {
          const yes = told && p === right, no = told && p !== right
          return (
            <div key={p.en} data-card className={`flex min-h-0 items-center justify-center gap-[6%] rounded-2xl max-sm:flex-col max-sm:gap-1 max-sm:py-2 border-[5px] bg-white transition-all duration-300 ${yes ? 'scale-[1.03] border-[#3d7a1c] !bg-[#eaf5e1] shadow-xl' : 'border-slate-300'} ${no ? 'opacity-25' : ''}`} style={{ color: yes ? '#2c5a13' : p.c }}>
              <Pose p={p} back={yes ? '#eaf5e1' : '#ffffff'} />
              <div dir={rtl} className="text-start font-black leading-[1.08] max-sm:text-center">
                <div className={`${big ? 'text-[clamp(1.5rem,min(3.6vw,6.4vh),4.6rem)]' : 'text-[clamp(1.3rem,3vw,2.6rem)]'} short:!text-xl`}>{pick3(lang, p.name)}</div>
                <div className={`font-bold ${big ? 'text-[clamp(1rem,min(1.9vw,3.4vh),2.4rem)]' : 'text-[clamp(0.9rem,1.6vw,1.4rem)]'} short:!text-sm`}>{pick3(lang, p.how)}{lang === 'en' ? '' : ` · ${p.en}`}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto_auto] items-stretch gap-3 max-sm:grid-cols-[minmax(0,1fr)_auto] [&>button]:max-sm:col-span-2">
        <Answer open={told} onToggle={() => setTold((v) => !v)} lang={lang} big={big} small why={pick3(lang, r.why)}>{pick3(lang, right.name)}</Answer>
        <div className="flex items-center"><Btn big={big} tone="orange" icon={ChevronRight} disabled={!told || last} onClick={() => { setN(n + 1); setTold(false) }}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn></div>
        <div className="flex items-center"><Again lang={lang} onClick={() => { setN(0); setTold(false) }} disabled={n === 0 && !told} /></div>
      </div>
    </div>
  )
}
