// content/y7-math/U09_2/real.jsx
//   ChairStack  slide 14   a real stack of chairs: one chair is about 80 cm, and each new chair
//                          adds about 12 cm (measured on the photo: 526 px for a whole chair, 75 px
//                          from one chair's feet to the next, so 80 cm to 11.4). How tall are 8?
//                          The feet of the last two are under the edge of the photo, so the
//                          measure on the right shows two steps and "…"; the answer puts all
//                          seven + 12 between the eight chairs
//   DogOnIt     slide 15   four patterns on squared paper; two of Mr Bowen's dogs sit on two of
//                          them. 19 − 11 is two jumps, so the rule is add 4; then the numbers
//                          under the dogs; then the dogs go and the class checks
import { useState } from 'react'
import { Dog } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { Under } from './under.jsx'
import { dog, BRUNO, LOOKS } from '../../../src/lib/dogs.js'
import { FONT } from '../U09_1/art.js'
import { counts } from './patterns.js'
import { Pieces, Frame } from './pattern.jsx'
import { t, say, ruleWords, english, patternName } from './words.js'
import chairsPic from './images/chairs.jpg'

// on the photo (1100 × 987), the stack on the right: the seats, and the front feet of each chair
const SEATS = [292, 372, 440, 522, 604, 676, 756, 838]
const FEET = [548, 622, 695]
export function ChairStack({ lang = 'en' }) {
  const [n, setN] = useState(false)
  const [open, setOpen] = useState(false)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const mark = { fontFamily: FONT, fontWeight: 900, fill: '#ffffff', stroke: '#1b120c', strokeWidth: 9, paintOrder: 'stroke', strokeLinejoin: 'round' }
  const card = 'rounded-3xl bg-white/95 px-[1.6vw] py-[1.2vh] text-start font-black leading-snug text-slate-900 shadow-2xl text-[clamp(1.05rem,min(2.1vw,3.8vh),2.8rem)] short:!rounded-xl short:!py-1 short:!text-sm'
  return (
    <Page className="bg-[#2a1c13]">
      <svg viewBox="0 0 1100 987" className="absolute right-0 top-0 h-full w-auto max-sm:h-auto max-sm:w-full" role="img" aria-label={t(lang, 'Three stacks of coloured metal chairs', 'Trois piles de chaises en métal de toutes les couleurs', 'שלוש ערימות של כיסאות מתכת צבעוניים')}>
        <defs><linearGradient id="stack92"><stop offset="0.02" stopColor="#2a1c13" /><stop offset="1" stopColor="#2a1c13" stopOpacity="0" /></linearGradient></defs>
        <image href={chairsPic} width="1100" height="987" />
        <rect x="-4" width="420" height="987" fill="url(#stack92)" />
        <g fill="none" stroke="#ffd966" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 990 24 H 1010 V 546 H 990" />
          {!open && FEET.slice(1).map((y, i) => <path key={y} d={`M 990 ${FEET[i] + 7} H 1010 V ${y} H 990`} />)}
        </g>
        <text x="1050" y="284" fontSize="58" textAnchor="middle" {...mark}>80</text><text x="1050" y="336" fontSize="44" textAnchor="middle" {...mark}>cm</text>
        {!open && (
          <g className="animate-in fade-in duration-300">
            {FEET.slice(1).map((y, i) => <text key={y} x="1018" y={(FEET[i] + y) / 2 + 19} fontSize="42" {...mark}>+12</text>)}
            <text x="1034" y="752" fontSize="60" {...mark}>…</text>
          </g>
        )}
        {open && SEATS.slice(1).map((y, i) => <text key={y} x="884" y={(SEATS[i] + y) / 2 + 17} fontSize="46" {...mark} fill="#ffd966" className="animate-in fade-in duration-500">+12</text>)}
        {n && SEATS.map((y, i) => (
          <g key={y} transform={`translate(832 ${y})`}><g className="animate-in fade-in zoom-in-50 duration-300" style={{ animationDelay: `${i * 90}ms`, animationFillMode: 'both', transformBox: 'fill-box', transformOrigin: 'center' }}>
            <circle r="31" fill="#3d7a1c" stroke="#ffffff" strokeWidth="4" /><text y="15" fontFamily={FONT} fontSize="42" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
          </g></g>
        ))}
      </svg>
      <Heading lang={lang} eyebrow={t(lang, 'A real pattern', 'Un vrai motif', 'דגם אמיתי')} title={t(lang, 'The Stack', 'La pile', 'הערימה')} />
      <div className="absolute bottom-[4%] left-[3.4%] top-[25%] flex w-[43%] flex-col justify-between gap-[1.4vh] max-sm:top-[54%] max-sm:w-[93%]">
        <div dir={rtl} className="text-balance text-start font-black leading-[1.2] text-white text-[clamp(1.1rem,min(2.3vw,4.1vh),3rem)] short:!text-sm" style={SHADOW}>
          {t(lang, 'One chair is about 80 cm tall.', 'Une chaise fait environ 80 cm de haut.', 'הגובה של כיסא אחד הוא בערך 80 ס"מ.')}
          <div className="text-[#ffd966]">{t(lang, 'Each new chair adds about 12 cm.', 'Chaque chaise de plus ajoute environ 12 cm.', 'כל כיסא נוסף מוסיף בערך 12 ס"מ.')}</div>
        </div>
        <div className="flex flex-col gap-[0.8vh]">
          <div dir={rtl} className={`${card} text-balance`}>{t(lang, 'How many chairs are in the stack on the right?', 'Combien de chaises dans la pile de droite ?', 'כמה כיסאות יש בערימה הימנית?')}</div>
          <Answer open={n} onToggle={() => setN((v) => !v)} lang={lang} big small phone={t(lang, 'How many chairs?', 'Combien de chaises ?', 'כמה כיסאות?')}>{t(lang, '8 chairs', '8 chaises', '8 כיסאות')}</Answer>
          <div dir={rtl} className={card}>{t(lang, 'How tall is the stack?', 'Quelle est la hauteur de la pile ?', 'מה הגובה של הערימה?')}</div>
          <Answer open={open} onToggle={() => { setOpen((v) => !v); setN(true) }} lang={lang} big small phone={t(lang, 'How tall?', 'Quelle hauteur ?', 'מה הגובה?')} why={t(lang, 'about 164 cm, not 640 cm', 'environ 164 cm, pas 640 cm', 'בערך 164 ס"מ, לא 640 ס"מ')}><span dir="ltr" className="whitespace-nowrap">80 + 7 × 12 = 164</span></Answer>
        </div>
      </div>
    </Page>
  )
}

// ── 15. The dog sat on it ──────────────────────────────────────────────────
const BOX = [7.5, 11.5]
export function DogOnIt({ lang = 'en', isDisplayMode: big = false }) {
  const [rule, setRule] = useState(false)
  const [has, setHas] = useState([])
  const [gone, setGone] = useState(false)
  const flip = (k) => setHas((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const list = counts('aitch', 1, 4)
  const known = has.includes(1) && has.includes(3)
  const both = has.includes(0) && has.includes(2)
  const again = () => { setRule(false); setHas([]); setGone(false) }
  return (
    <div className="flex h-full w-full select-none flex-col gap-[1.6%]">
      <div className="grid min-h-0 flex-[2.1] grid-cols-4 gap-[1.6%] max-sm:grid-cols-2 max-sm:grid-rows-2">
        {[1, 2, 3, 4].map((n) => (
          <Frame key={n} n={n} lang={lang} edge="border-slate-300 bg-white">
            <Pieces kind="aitch" n={n} box={BOX} paper tone={gone && n > 1 ? 'new' : 'plain'} pad={0.3} />
            {n % 2 === 1 && (
              <svg viewBox="-55 -107 110 107" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true"
                style={{ transition: 'transform 1.1s cubic-bezier(.5,0,.8,.6), opacity .5s .7s', transform: gone ? `translateX(${n === 1 ? -115 : 115}%)` : 'none', opacity: gone ? 0 : 1 }}
                dangerouslySetInnerHTML={{ __html: dog(0, 0, 1, n === 1 ? BRUNO : LOOKS.brownPoodle, n === 1 ? 1 : 0) }} />
            )}
          </Frame>
        ))}
      </div>
      <Under lang={lang}
          items={list.map((v, i) => ({ v, slot: true, open: has.includes(i), onToggle: () => { flip(i); if (i % 2 === 0) setRule(true) }, phone: patternName(lang, i + 1) }))}
          arrows={[0, 1, 2].map(() => ({ text: '+ 4', state: rule ? 'answer' : known ? 'ask' : 'off' }))} />
      <Bar lang={lang} big={big} again={<Again lang={lang} onClick={again} disabled={!rule && !has.length && !gone} />}
        prompt={gone ? t(lang, 'Were you right?', 'Avais-tu raison ?', 'צדקתם?')
          : both ? t(lang, 'Now check: move the dogs.', 'Maintenant, vérifie : déplace les chiens.', 'עכשיו בודקים: מזיזים את הכלבים.')
            : rule ? t(lang, 'Draw patterns 1 and 3. How many squares?', 'Dessine les motifs 1 et 3. Combien de carrés ?', 'ציירו את דגמים 1 ו-3. כמה ריבועים?')
              : known ? t(lang, 'From 11 to 19 is two jumps. What is the rule?', 'De 11 à 19, il y a deux sauts. Quelle est la règle ?', 'מ-11 ל-19 יש שתי קפיצות. מה הכלל?')
                : t(lang, 'Count the squares you can see: patterns 2 and 4.', 'Compte les carrés que tu vois : motifs 2 et 4.', 'ספרו את הריבועים שרואים: דגמים 2 ו-4.')}>
        {both || gone
          ? <Btn big={big} tone="orange" icon={Dog} disabled={gone} onClick={() => setGone(true)}>{say(lang, t(lang, 'Move the dogs', 'Déplace les chiens', 'מזיזים את הכלבים'))}</Btn>
          : <Answer open={rule} onToggle={() => { setRule((v) => !v); setHas((o) => [...new Set([...o, 1, 3])]) }} label={t(lang, 'The rule', 'La règle', 'הכלל')} lang={lang} big={big} small className="h-full min-h-0 !py-0" why={t(lang, '19 − 11 = 8, and 8 ÷ 2 = 4', '19 − 11 = 8, et 8 ÷ 2 = 4', '\u206619 − 11 = 8\u2069 וגם \u20668 ÷ 2 = 4\u2069')}>{ruleWords(lang, '+', 4)}{lang === 'en' ? '' : ` (${english(lang, '+', 4)})`}</Answer>}
      </Bar>
    </div>
  )
}
