// content/y7-math/U09_3/vet.jsx
// THE VET, the question of the lesson. Mr Bowen takes 100 dogs. Bruno is first: ticket 24.
// What ticket does the last dog get?
//
//   Cover     slide 1    five dogs with their tickets, and the last one with none yet
//   LastDog   slide 20   the answer: + 23 is done to every dog's number, so n + 23, so dog 100 has
//                        123, not 124. Then all 100 dogs come in and the sign counts up to 123
//   TwoRules  slide 22   the exit: the 10th term is 60. Two different nth term rules
import { useEffect, useRef, useState } from 'react'
import { Dog, Pencil } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Answer } from '../../../src/components/Answers.jsx'
import { FONT, INK } from '../U09_1/art.js'
import { W, H, FLOOR, WALL, room, dogWith, machine, bowen, sign, paw, vetName, DOG_DEFS, seat } from './vetart.js'
import { t, say, ltr, withN, svgText } from './words.js'

/**
 * The waiting room round a drawing `h` tall: it fills what is left of the page, stands on the
 * bottom, and its floor and wall are always at the dogs' feet, whatever the shape of the screen.
 */
function Scene({ h, label, children }) {
  const deep = `min(100cqh, ${((100 * h) / W).toFixed(2)}cqw)`
  const foot = (h - FLOOR) / h
  const from = (k) => `calc(100% - ${deep} * ${k.toFixed(3)})`
  return (
    <div className="relative min-h-0 flex-1" style={{ containerType: 'size' }}>
      <div className="absolute inset-x-0" style={{ top: from(foot + 0.6), height: '100vh', background: WALL[1] }} />
      <div className="absolute inset-x-0" style={{ top: from(foot + 0.045), height: '100vh', background: WALL[2] }} />
      <div className="absolute inset-x-0" style={{ top: from(foot), height: '100vh', background: WALL[3] }} />
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label={label}>{children}</svg>
    </div>
  )
}
const Raw = ({ html, ...rest }) => <g {...rest} dangerouslySetInnerHTML={{ __html: html }} />
const XS = [452, 610, 768, 926, 1084] // dogs 1 to 5
const LAST = 1452
const dogName = (lang, k) => t(lang, `dog ${k}`, `chien ${k}`, `כלב ${k}`)
const DOTS = [1218, 1268, 1318].map((x) => `<circle cx="${x}" cy="${FLOOR - 34}" r="9" fill="#ffffff" stroke="${INK}" stroke-width="3"/>`).join('')
const FIVE = XS.map((x, i) => dogWith(x, i + 1, 24 + i)).join('')
const Name = ({ x, children, lang }) => <text x={x} y={FLOOR + 40} fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{children}</text>

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <Page className="">
      <div className="absolute inset-0 flex flex-col" style={{ background: WALL[0] }}>
        <div className="relative z-10 shrink-0 px-[3.4%] pt-[2.6%] max-sm:pt-[6%] short:!pt-2">
          <div dir={rtl} className="w-fit font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
            {t(lang, 'Year 7 Maths · 9.3', 'Maths 7e année · 9.3', 'מתמטיקה · Year 7 · 9.3')}
          </div>
          <h1 dir={rtl} className="mt-[1vh] w-fit font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,min(7vw,12.4vh),9rem)] short:!mt-0 short:!text-[2.1rem]" style={SHADOW}>{withN(t(lang, 'Using the nth Term', 'Le n-ième terme', 'האיבר ה-n'))}</h1>
        </div>
        <Scene h={H} label={t(lang, 'Mr Bowen, Bruno and the other dogs at the vet, each dog with a ticket', 'M. Bowen, Bruno et les autres chiens chez le vétérinaire, chaque chien avec un ticket', 'מר בואן, ברונו ושאר הכלבים אצל הווטרינר, לכל כלב יש כרטיס')}>
          <Raw html={`${vetName(1290, 40, t(lang, 'VET', 'VÉTÉRINAIRE', 'וטרינר'))}${sign(768, 66, 24)}${machine(96)}${bowen(262)}${FIVE}${DOTS}${dogWith(LAST, 6, '?')}`} />
          <Name x={XS[0]} lang={lang}>{dogName(lang, 1)}</Name><Name x={LAST} lang={lang}>{dogName(lang, 100)}</Name>
        </Scene>
        <div className="relative z-10 mx-[3.4%] mb-[2%] mt-[0.6%] shrink-0 rounded-3xl bg-white px-[2.4vw] py-[1.5vh] text-start shadow-2xl max-sm:mb-[4%] max-sm:mt-[3%] short:!mb-2 short:!mt-0 short:!rounded-xl short:!py-1.5">
          <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)] short:!text-[0.65rem]">
            <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
            {t(lang, 'Starter · write your guess', 'Pour commencer · écris ta réponse', 'משימת פתיחה · כתבו ניחוש')}
          </div>
          <div dir={rtl} className="mt-[0.3vh] text-balance font-black leading-tight text-slate-900 text-[clamp(1.2rem,min(2.6vw,4.7vh),3.3rem)] short:!text-lg">
            {t(lang, 'Mr Bowen takes 100 dogs to the vet. Bruno is first: he gets ticket 24. What ticket does the last dog get?', 'M. Bowen emmène 100 chiens chez le vétérinaire. Bruno est le premier : il a le ticket 24. Quel ticket a le dernier chien ?', 'מר בואן לוקח 100 כלבים לווטרינר. ברונו ראשון: הוא מקבל כרטיס 24. איזה כרטיס מקבל הכלב האחרון?')}
          </div>
        </div>
      </div>
    </Page>
  )
}

// ── 20. The last dog ───────────────────────────────────────────────────────
export function LastDog({ lang = 'en' }) {
  const [open, setOpen] = useState([])
  const [n, setN] = useState(0) // dogs in the crowd
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const has = (k) => open.includes(k)
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const again = () => { clearInterval(timer.current); setOpen([]); setN(0) }
  const call = () => { clearInterval(timer.current); setN(1); timer.current = setInterval(() => setN((v) => { if (v >= 99) clearInterval(timer.current); return Math.min(100, v + 1) }), 55) }
  const add = has('does'), last = has('last')
  const [lx] = seat(99)
  return (
    <Page className="">
      <div className="absolute inset-0 flex flex-col" style={{ background: WALL[0] }}>
      <Heading still lang={lang} eyebrow={t(lang, 'Back to the starter', 'Retour au début', 'חוזרים לפתיחה')} title={t(lang, 'The Last Dog', 'Le dernier chien', 'הכלב האחרון')} />
        <Scene h={H + 12} label={t(lang, 'The dogs and their tickets', 'Les chiens et leurs tickets', 'הכלבים והכרטיסים שלהם')}>
          <Raw html={sign(lang === 'he' ? 620 : 1190, 0, n ? 23 + n : 24, n === 100)} />
          {n === 0 ? (
            <>
              <Raw html={`${machine(96)}${bowen(262)}${FIVE}${DOTS}${dogWith(LAST, 6, last ? 123 : '?', 1.34, last ? { fill: '#3d7a1c', ink: '#ffffff', edge: '#2c5a13' } : undefined)}`} />
              {[...XS, LAST].map((x, i) => {
                const k = i < 5 ? i + 1 : 100
                return (
                  <g key={x}>
                    <Name x={x} lang={lang}>{dogName(lang, k)}</Name>
                    {add && (i < 5 || last) && <text x={x} y="196" fontFamily={FONT} fontSize="38" fontWeight="900" textAnchor="middle" className="animate-in fade-in duration-500"><tspan fill="#ffb35c" stroke="#123a40" strokeWidth="9" paintOrder="stroke">{k}</tspan><tspan fill="#ffffff" stroke="#123a40" strokeWidth="9" paintOrder="stroke"> + 23</tspan></text>}
                  </g>
                )
              })}
            </>
          ) : (
            <>
              <defs dangerouslySetInnerHTML={{ __html: DOG_DEFS }} />
              {Array.from({ length: n }, (_, k) => { const [x, y, c] = seat(k); return k < 99 && <use key={k} href={`#vet93-${c}`} x={x} y={y} /> })}
              {n === 100 && <Raw className="animate-in fade-in zoom-in-50 duration-500" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} html={dogWith(lx - 16, 6, 123, 1.08, { fill: '#3d7a1c', ink: '#ffffff', edge: '#2c5a13' })} />}
            </>
          )}
        </Scene>
      <div className="relative z-10 flex shrink-0 flex-col gap-[1.6vh] px-[3.4%] pb-[1.8%] pt-[1.4%] max-sm:pb-[4%] short:gap-1 short:!pb-1.5 short:!pt-0.5">
        <div className="grid grid-cols-3 gap-[1.6%] max-sm:grid-cols-1 max-sm:gap-1.5">
          <Answer open={add} onToggle={() => flip('does')} lang={lang} big small label={t(lang, 'Dog number → ticket', 'Numéro du chien → ticket', 'מספר הכלב ← כרטיס')} why={t(lang, 'the same for every dog', 'pareil pour chaque chien', 'אותו דבר לכל כלב')}><span dir="ltr">+ 23</span></Answer>
          <Answer open={has('n')} onToggle={() => flip('n')} lang={lang} big small label={<span dir="ltr">{withN('nth term')} = ?</span>} phone="nth term" why={withN(t(lang, 'dog n', 'le chien n', 'כלב n'))}><span dir="ltr">{withN('n + 23')}</span></Answer>
          <Answer open={last} onToggle={() => flip('last')} lang={lang} big small label={t(lang, 'Dog 100', 'Le chien 100', 'כלב 100')} why={t(lang, 'Not 100 + 24: 24 is 1 + 23.', 'Pas 100 + 24 : 24 = 1 + 23.', `לא ${ltr('100 + 24')}: 24 זה ${ltr('1 + 23')}.`)}><span dir="ltr">100 + 23 = 123</span></Answer>
        </div>
        <Bar lang={lang} big again={<Again lang={lang} onClick={again} disabled={!open.length && !n} />}
          prompt={n === 100 ? t(lang, '100 dogs. The last ticket is 123.', '100 chiens. Le dernier ticket est le 123.', '100 כלבים. הכרטיס האחרון הוא 123.')
            : n ? t(lang, 'Watch the sign.', 'Regarde le panneau.', 'הביטו בשלט.')
              : !add ? t(lang, 'How do you get from the dog’s number to its ticket?', 'Comment passer du numéro du chien à son ticket ?', 'איך מגיעים ממספר הכלב לכרטיס שלו?')
                : !has('n') ? withN(t(lang, 'Write the rule with n.', 'Écris la règle avec n.', 'כתבו את הכלל עם n.'), 'text-[#c25e12]')
                  : !last ? t(lang, 'So what ticket does dog 100 get?', 'Alors, quel ticket a le chien 100 ?', 'אז איזה כרטיס מקבל כלב 100?')
                    : t(lang, 'Check it with all 100 dogs.', 'Vérifie avec les 100 chiens.', 'בודקים עם כל 100 הכלבים.')}>
          <Btn big tone="orange" icon={Dog} disabled={!last || (n > 0 && n < 100)} onClick={call}>{say(lang, t(lang, 'Call the dogs', 'Appelle les chiens', 'קוראים לכלבים'))}</Btn>
        </Bar>
      </div>
      </div>
    </Page>
  )
}

// ── 22. The exit question ──────────────────────────────────────────────────
export function TwoRules({ lang = 'en' }) {
  const [open, setOpen] = useState([])
  const rtl = lang === 'he' ? 'rtl' : undefined
  const flip = (k) => setOpen((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const RULES = [['6n', '6 × 10 = 60'], ['n + 50', '10 + 50 = 60'], ['70 − n', '70 − 10 = 60']]
  return (
    <Page className=""><div className="absolute inset-0 max-sm:hidden" style={room(70)} /><div className="absolute inset-0 sm:hidden" style={room(45)} />
      <Heading lang={lang} eyebrow={t(lang, 'Exit question', 'Question de sortie', 'שאלת סיום')} title={t(lang, 'One Term, Two Rules', 'Un terme, deux règles', 'איבר אחד, שני כללים')} />
      <svg viewBox="-190 0 380 372" className="absolute bottom-[22%] right-[5%] h-[60%] w-[34%] max-sm:bottom-[53.4%] max-sm:right-[20%] max-sm:h-[29%] max-sm:w-[60%]" role="img" aria-label={t(lang, 'The tenth dog has ticket 60', 'Le dixième chien a le ticket 60', 'לכלב העשירי יש כרטיס 60')}>
        <g transform={`translate(0 ${318 - FLOOR * 2.05}) scale(2.05)`}><Raw html={`<g transform="translate(-60 -96)">${paw(0, 60, 1.1, '#ffffff')}</g>${dogWith(0, 2, 60)}`} /></g>
        <text x="0" y="356" fontFamily={FONT} fontSize="34" fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{dogName(lang, 10)}</text>
      </svg>
      <div className="absolute inset-x-[3.4%] bottom-[4%] flex flex-col gap-[2vh] short:!bottom-2 short:gap-1.5">
        <div dir={rtl} className="w-[56%] text-balance rounded-3xl bg-white px-[2vw] py-[1.6vh] text-start font-black leading-[1.25] text-slate-900 shadow-2xl text-[clamp(1.1rem,min(2.7vw,4.8vh),3.5rem)] short:!rounded-xl short:!py-1 short:!text-base max-sm:w-full">
          <div className="text-[#5c2483]">{t(lang, 'The 10th term is 60.', 'Le 10e terme est 60.', 'האיבר ה-10 הוא 60.')}</div>
          <div>{withN(t(lang, 'Write two different nth term rules.', 'Écris deux règles différentes pour le n-ième terme (nth term).', 'כתבו שני כללים שונים לאיבר ה-\u2066n\u2069 (\u2066nth term\u2069).'), 'text-[#c25e12]')}</div>
        </div>
        <div className="grid grid-cols-3 gap-[1.6%] max-sm:grid-cols-1 max-sm:gap-1.5">
          {RULES.map(([r, check], i) => (
            <Answer key={r} open={open.includes(i)} onToggle={() => flip(i)} lang={lang} big phone={t(lang, `Rule ${i + 1}`, `Règle ${i + 1}`, `כלל ${i + 1}`)} label={i ? t(lang, 'Another rule', 'Une autre règle', 'עוד כלל') : t(lang, 'One rule', 'Une règle', 'כלל אחד')} why={<span dir="ltr">{check}</span>}><span dir="ltr">{withN(r)}</span></Answer>
          ))}
        </div>
      </div>
    </Page>
  )
}
