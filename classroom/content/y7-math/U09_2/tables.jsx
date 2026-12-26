// content/y7-math/U09_2/tables.jsx
// THE TABLES, the question of the lesson. One table: 4 people. How many at 10 tables in a row?
//
//   Cover         slide 1    one table with 4 people, 10 tables with nobody yet
//   PushTogether  slide 18   the answer. A second table comes with its 4 people: 8. Push the two
//                            together and the two people in the middle have no place: 6. So every
//                            table adds only 2, and 10 tables seat 4 + 9 × 2 = 22, not 40
//   DinnerFor40   slide 19   the same rule the other way: Bruno, 38 more dogs and Mr Bowen (9.1, slide
//                            14, month 10) need 19 tables
import { useEffect, useRef, useState } from 'react'
import { ChevronsRightLeft, Pencil, Plus } from 'lucide-react'
import { Btn } from '../../y7-science/U03_models/ui.jsx'
import { Page, Heading, Bar, Again } from '../../y7-science/U06_2/page.jsx'
import { SHADOW } from '../../y7-science/U06_2/look.js'
import { Answer, Blank } from '../../../src/components/Answers.jsx'
import { Stage, Terms } from '../U09_1/terms.jsx'
import { size, rowWidth } from '../U09_1/size.js'
import { FONT } from '../U09_1/art.js'
import { STREET, T, SEAT, table, person, bowenHead, bonePlate } from './tableart.js'
import { dogHead, BRUNO, FRIENDS } from '../../../src/lib/dogs.js'
import { t, say } from './words.js'

const Raw = ({ html, ...rest }) => <g {...rest} dangerouslySetInnerHTML={{ __html: html }} />
const ONE = `${table(0, 0)}${person(0, -SEAT, 0, 0)}${person(SEAT, 0, 90, 1)}${person(0, SEAT, 180, 2)}${person(-SEAT, 0, -90, 3)}`
const TEN = Array.from({ length: 10 }, (_, i) => table((i + 0.5) * T, T / 2)).join('')

export function Cover({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const lines = [t(lang, 'Sequences', 'Suites', 'סדרות'), t(lang, 'of Patterns', 'de motifs', 'של דגמים')]
  return (
    <Page className=""><div className="absolute inset-0" style={STREET} />
      <div className="absolute left-[3.4%] top-[5%]">
        <div dir={rtl} className="font-black uppercase tracking-[0.18em] text-white/90 text-[clamp(0.7rem,1.35vw,1.7rem)] short:!text-[0.65rem]" style={SHADOW}>
          {t(lang, 'Year 7 Maths · 9.2', 'Maths 7e année · 9.2', 'מתמטיקה · Year 7 · 9.2')}
        </div>
        <h1 dir={rtl} className="mt-[1vh] font-black leading-[0.98] tracking-tight text-white text-[clamp(2.3rem,min(7.2vw,12.8vh),9.2rem)] short:!text-[2.6rem]" style={SHADOW}>{lines[0]} <br />{lines[1]}</h1>
      </div>
      <svg viewBox="-112 -112 224 224" className="absolute right-[6%] top-[9.5%] h-[44%] w-auto max-sm:right-[24%] max-sm:top-[27%] max-sm:h-[26%]" role="img" aria-label={t(lang, 'A table from above, with four people round it', 'Une table vue de dessus, avec quatre personnes', 'שולחן במבט מלמעלה, עם ארבעה אנשים')}><Raw html={ONE} /></svg>
      <div className="absolute bottom-[3.6%] left-[3.4%] flex w-[93.2%] flex-col gap-[2.6vh] short:!bottom-2 short:!gap-1">
        <svg viewBox={`-6 -4 ${10 * T + 12} ${T + 8}`} className="w-full" style={{ height: 'min(9.9vw, max(13vh, 29vh - 100px))' }} role="img" aria-label={t(lang, 'Ten empty tables in a row', 'Dix tables vides à la suite', 'עשרה שולחנות ריקים בשורה')}><Raw html={TEN} /></svg>
        <div className="rounded-3xl bg-white px-[2.4vw] py-[1.5vh] text-start shadow-2xl short:!rounded-xl short:!py-1.5">
          <div dir={rtl} className="flex items-center gap-2 font-black uppercase tracking-[0.14em] text-[#c25e12] text-[clamp(0.75rem,1.2vw,1.45rem)]">
            <Pencil className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
            {t(lang, 'Starter · write your guess', 'Pour commencer · écris ta réponse', 'משימת פתיחה · כתבו ניחוש')}
          </div>
          <div dir={rtl} className="mt-[0.3vh] text-balance font-black leading-tight text-slate-900 text-[clamp(1.2rem,2.6vw,3.3rem)] short:!text-lg">
            <div>{t(lang, '4 people sit at one table.', '4 personnes s’assoient à une table.', 'ליד שולחן אחד יושבים 4 אנשים.')}</div>
            <div>{t(lang, 'How many people sit at 10 tables pushed together?', 'Combien de personnes à 10 tables collées en rang ?', 'כמה אנשים יושבים ליד 10 שולחנות צמודים בשורה?')}</div>
          </div>
        </div>
      </div>
    </Page>
  )
}

// ── 18. Push the tables together ───────────────────────────────────────────
const MID = 178 // the middle of the row, on 1500 × 356
const GAP = 132 // how far away the new table waits
const who = (i, side) => i * 5 + side * 2
export function PushTogether({ lang = 'en' }) {
  const [n, setN] = useState(1)
  const [phase, setPhase] = useState('') // '' · 'far' it has just come in · 'near' it waits · 'push' they meet
  const [told, setTold] = useState([])
  const [open, setOpen] = useState(false)
  const [ten, setTen] = useState(false)
  const timers = useRef([])
  const later = (ms, f) => timers.current.push(setTimeout(f, ms))
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => stop, [])
  const push = () => { setPhase('push'); later(1050, () => { setN((v) => v + 1); setPhase('') }) }
  const add = () => { setTold((o) => [...new Set([...o, n])]); setPhase('far'); later(40, () => setPhase('near')); if (n > 1) later(1100, push) }
  const again = () => { stop(); setN(1); setPhase(''); setTold([]); setOpen(false); setTen(false) }
  const answer = () => {
    stop()
    if (open) { setOpen(false); setTen(false); setN(4); return }
    setOpen(true); setTold([1, 2, 3, 4])
    for (let k = 5; k <= 10; k++) later((k - 4) * 190, () => setN(k))
    later(1500, () => setTen(true))
  }
  const busy = phase === 'far' || phase === 'push' || (phase === 'near' && n > 1)
  const extra = phase !== ''
  const all = n + (extra ? 1 : 0)
  const spread = phase === 'push' || !extra ? 0 : GAP
  const zoom = n > 4 ? 1 : 1.42 // few tables: closer
  const width = all * T + spread
  const move = { transition: 'transform .9s cubic-bezier(.5,0,.3,1), opacity .9s ease-in' }
  const go = phase === 'push' ? { transform: 'translateY(-150px)', opacity: 0 } : {}
  const x = (i) => (i + 0.5) * T
  const items = [1, 2, 3, 4].map((k) => (k === 1 ? { v: 4 } : k <= n ? { v: 2 * k + 2, slot: true, open: told.includes(k), onToggle: () => setTold((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k])), phone: t(lang, `${k} tables`, `${k} tables`, `${k} שולחנות`) } : { v: '' })).map((it, i) => ({ ...it, label: i ? t(lang, `${i + 1} tables`, `${i + 1} tables`, `${i + 1} שולחנות`) : t(lang, '1 table', '1 table', 'שולחן אחד') }))
  const end = n >= 4 && !extra
  return (
    <Page className=""><div className="absolute inset-0" style={STREET} />
      <Heading lang={lang} eyebrow={t(lang, 'Back to the starter', 'Retour au début', 'חוזרים לפתיחה')} title={t(lang, 'Push the Tables Together', 'Colle les tables', 'מצמידים את השולחנות')} />
      <div className="absolute inset-x-[1.5%] bottom-[41%] top-[19%]">
        <svg viewBox="0 0 1500 356" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Tables in a row, with people round them', 'Des tables en rang, avec des gens autour', 'שולחנות בשורה, ואנשים מסביב')}>
          <g style={{ ...move, transform: `translate(750px, ${MID}px) scale(${zoom}) translate(${-width / 2}px, 0px)` }}>
            <Raw html={person(-23, 0, -90, 3)} />
            {Array.from({ length: n }, (_, i) => <Raw key={i} html={`${table(x(i), 0)}${person(x(i), -SEAT, 0, who(i, 0))}${person(x(i), SEAT, 180, who(i, 1))}`} />)}
            <g key={`end${n}`} style={{ ...move, ...go }}><Raw html={person(n * T + 23, 0, 90, n > 4 ? 1 : n * 3 + 2)} /></g>
            {extra && (
              <g style={{ ...move, transform: `translateX(${phase === 'far' ? 900 : phase === 'near' ? GAP : 0}px)` }}>
                <Raw html={`${table(x(n), 0)}${person(x(n), -SEAT, 0, who(n, 0))}${person(x(n), SEAT, 180, who(n, 1))}${person((n + 1) * T + 23, 0, 90, (n + 1) * 3 + 2)}`} />
                <g style={{ ...move, ...go }}><Raw html={person(n * T - 23, 0, -90, 6)} /></g>
              </g>
            )}
            {ten && (
              <g className="animate-in fade-in duration-500" fontFamily={FONT} fontWeight="900" fontSize="40" fill="#ffd966" textAnchor="middle">
                <path d={`M 8 -112 V -124 H ${n * T - 8} V -112 M 8 112 V 124 H ${n * T - 8} V 112`} fill="none" stroke="#ffd966" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <text x={(n * T) / 2} y="-134">10</text><text x={(n * T) / 2} y="164">10</text>
                <text x="-76" y="16">1</text><text x={n * T + 76} y="16">1</text>
              </g>
            )}
          </g>
        </svg>
      </div>
      <div className="absolute inset-x-[3.4%] bottom-[19.5%] top-[59.5%] flex short:!bottom-[23%] max-sm:bottom-[24%]">
        <Stage plain>
          <Terms lang={lang} wide={2.3} gap={1.7} labels style={size(rowWidth(4, 2.3, 1.7) + 1, 3.36)} className="[&>span>span]:text-white [&_span[dir]]:text-white" items={items}
            arrows={[2, 3, 4].map((k) => ({ text: '+ 2', state: k <= n && told.includes(k) && (told.includes(k - 1) || k === 2) ? 'answer' : 'off', colour: '#a5e07c' }))} />
        </Stage>
      </div>
      <div className="absolute inset-x-[3.4%] bottom-[2.6%]">
        <Bar lang={lang} big again={<Again lang={lang} dark onClick={again} disabled={n === 1 && !extra} />}
          prompt={end ? (open ? t(lang, '10 above, 10 below, 1 at each end.', '10 en haut, 10 en bas, 1 à chaque bout.', '10 למעלה, 10 למטה, 1 בכל קצה.') : t(lang, 'Now the starter: how many people at 10 tables?', 'La question du début : combien de personnes à 10 tables ?', 'עכשיו שאלת הפתיחה: כמה אנשים ליד 10 שולחנות?'))
            : phase === 'push' ? t(lang, 'Watch the two people in the middle.', 'Regarde les deux personnes au milieu.', 'הסתכלו על שני האנשים באמצע.')
              : phase === 'near' && n === 1 ? t(lang, '8 people. What happens when the tables touch?', '8 personnes. Que se passe-t-il quand les tables se touchent ?', '8 אנשים. מה קורה כשהשולחנות נצמדים?')
                : n === 1 ? t(lang, 'One more table comes, with 4 people.', 'Une autre table arrive, avec 4 personnes.', 'מגיע עוד שולחן, עם 4 אנשים.')
                  : t(lang, 'Two people lost their place. How many now?', 'Deux personnes ont perdu leur place. Combien maintenant ?', 'שני אנשים איבדו את המקום. כמה עכשיו?')}>
          {end
            ? <Answer open={open} onToggle={answer} lang={lang} big small className="h-full min-h-0 !py-0" why={<span dir="ltr" className="inline-block">4 + 9 × 2 = 22</span>}>{t(lang, '22 people, not 40', '22 personnes, pas 40', '22 אנשים, לא 40')}</Answer>
            : phase === 'near' && n === 1
              ? <Btn big tone="orange" icon={ChevronsRightLeft} onClick={push}>{say(lang, t(lang, 'Push them together', 'Colle-les', 'מצמידים'))}</Btn>
              : <Btn big tone="orange" icon={Plus} disabled={busy} onClick={add}>{say(lang, t(lang, 'One more table', 'Une table de plus', 'עוד שולחן'))}</Btn>}
        </Bar>
      </div>
    </Page>
  )
}

// ── 19. Dinner for 40 ──────────────────────────────────────────────────────
const K = 0.6 // these tables are smaller: 19 of them fit
const D = T * K
const ROW = 104
const SIT = 58
const friend = (i) => FRIENDS[i % FRIENDS.length]
const guest = (k) => {
  const x = (k + 0.5) * D
  return `${dogHead(x, -SIT, 0.82, friend(k * 2))}${bonePlate(x, -18, 0.62)}${dogHead(x, SIT, 0.82, friend(k * 2 + 3))}${bonePlate(x, 16, 0.62)}`
}
const board = (k) => `<rect x="${k * D + 1}" y="${-D / 2}" width="${D - 2}" height="${D}" rx="5" fill="#d9a566" stroke="#7a4b1e" stroke-width="3"/>`
export function DinnerFor40({ lang = 'en' }) {
  const [n, setN] = useState(1)
  const [has, setHas] = useState([])
  const timer = useRef(0)
  useEffect(() => () => clearInterval(timer.current), [])
  const rtl = lang === 'he' ? 'rtl' : undefined
  const flip = (k) => setHas((o) => (o.includes(k) ? o.filter((v) => v !== k) : [...o, k]))
  const ready = has.length === 3
  const fill = () => { clearInterval(timer.current); timer.current = setInterval(() => setN((v) => { if (v >= 18) clearInterval(timer.current); return Math.min(19, v + 1) }), 110) }
  const again = () => { clearInterval(timer.current); setN(1); setHas([]) }
  const STEPS = [
    [t(lang, 'More seats we need', 'Places qui manquent', 'כמה מקומות חסרים'), '40 − 4 =', 36],
    [t(lang, 'Each new table gives 2', 'Chaque nouvelle table en donne 2', 'כל שולחן חדש מוסיף 2'), '36 ÷ 2 =', 18],
    [t(lang, 'Tables in the row', 'Tables dans la rangée', 'שולחנות בשורה'), '1 + 18 =', 19],
  ]
  const left = 750 - (n * D) / 2
  return (
    <Page className=""><div className="absolute inset-0" style={STREET} />
      <Heading lang={lang} eyebrow={t(lang, 'Word problem', 'Problème', 'שאלה מילולית')} title={t(lang, 'Dinner for 40', 'Dîner pour 40', 'ארוחת ערב ל-40')}>
        <div dir={rtl} className="mt-[1vh] text-balance text-start font-black leading-[1.15] text-white text-[clamp(1rem,min(2.6vw,4.4vh),3.3rem)] short:!mt-1 short:!text-sm" style={SHADOW}>
          <div>{t(lang, 'Bruno has a dinner party: 39 dogs and Mr Bowen.', 'Bruno donne un dîner : 39 chiens et M. Bowen.', 'ברונו עושה ארוחת ערב: 39 כלבים ומר בואן.')}</div>
          <div>{t(lang, 'They push the tables together in one row.', 'Ils collent les tables en une seule rangée.', 'הם מצמידים את השולחנות בשורה אחת.')}</div>
          <div className="text-[#ffd966]">{t(lang, 'How many tables do they need?', 'Combien de tables faut-il ?', 'כמה שולחנות הם צריכים?')}</div>
        </div>
      </Heading>
      <div className="absolute inset-x-[1.5%] bottom-[39%] top-[38.5%] short:!bottom-[44%] max-sm:bottom-[56%] max-sm:top-[33%]">
        <svg viewBox="0 0 1500 212" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'Mr Bowen, Bruno and the other dogs at the table', 'M. Bowen, Bruno et les autres chiens à table', 'מר בואן, ברונו ושאר הכלבים ליד השולחן')}>
          <g style={{ transform: `translate(${left}px, ${ROW}px)`, transition: 'transform .12s linear' }}>
            <Raw html={bowenHead(-48, -6, 0.72)} />
            {Array.from({ length: n }, (_, k) => <Raw key={k} html={board(k)} />)}
            {Array.from({ length: n }, (_, k) => <Raw key={`g${k}`} html={guest(k)} />)}
            <Raw html={dogHead(n * D + 34, -2, 0.9, BRUNO)} />
          </g>
        </svg>
      </div>
      <div className="absolute inset-x-[3.4%] bottom-[19%] top-[62%] grid grid-cols-3 gap-[1.6%] short:!bottom-[23%] short:!top-[57%] max-sm:bottom-[24%] max-sm:top-[45%] max-sm:grid-cols-1">
        {STEPS.map(([name, sum, v], i) => {
          // the sum of a card has the answer of the card before it in it, so it waits for that one
          const live = i === 0 || has.includes(i - 1) || has.includes(i)
          return (
          <div key={i} data-card className="flex min-h-0 flex-col items-center justify-center gap-[0.6vh] rounded-2xl bg-white/95 px-2 text-center font-black text-slate-900 shadow-xl">
            <div dir={rtl} className={`leading-tight text-slate-600 transition-opacity duration-300 text-[clamp(0.8rem,min(1.6vw,2.8vh),2rem)] short:!text-[0.7rem] ${live ? '' : 'opacity-40'}`}>{name}</div>
            <div dir="ltr" className="flex h-[1.65em] items-center gap-[0.15em] whitespace-nowrap leading-tight text-[clamp(1.2rem,min(3vw,5.2vh),3.8rem)] short:!text-lg">{live && <>{sum}<Blank open={has.includes(i)} onToggle={() => flip(i)} phone={name} lang={lang}>{v}</Blank></>}</div>
          </div>
          )
        })}
      </div>
      <div className="absolute inset-x-[3.4%] bottom-[2.6%]">
        <Bar lang={lang} big again={<Again lang={lang} dark onClick={again} disabled={!has.length && n === 1} />}
          prompt={n === 19 ? t(lang, '19 × 2 + 2 = 40. The bones are good.', '19 × 2 + 2 = 40. Les os sont bons.', '\u206619 × 2 + 2 = 40\u2069. העצמות טעימות.') : ready ? t(lang, 'Check it.', 'Vérifie.', 'בודקים.') : t(lang, 'One table has 4 seats. Fill one box at a time.', 'Une table a 4 places. Complète une case à la fois.', 'בשולחן אחד יש 4 מקומות. משבצת אחת בכל פעם.')}>
          <Btn big tone="orange" icon={Plus} disabled={!ready || n > 1} onClick={fill}>{say(lang, t(lang, 'Bring the dogs', 'Fais venir les chiens', 'קוראים לכלבים'))}</Btn>
        </Bar>
      </div>
    </Page>
  )
}
