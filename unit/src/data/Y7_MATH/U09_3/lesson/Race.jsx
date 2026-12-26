// SCREEN 8. The race to the 100th term. Mr Bowen adds 19 again and again; the student puts 100 in
// place of n. He gets slower and slower and never reaches the 100th term, however long the student
// reads (bowenAt in nthMarks.js), and the time is not marked. Then the same with n + 48, where 49,
// the first term, is the trap.
import { useEffect, useRef, useState } from 'react'
import { Check, Flag } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, INK, t } from '../../../../components/scenes/kit.js'
import { useTyped } from '../../../../components/scenes/typed.js'
import { mrBowenSvg } from '../../../../../../classroom/src/lib/mrBowen.js'
import { BRUNO, dog } from '../../../../../../classroom/src/lib/dogs.js'
import { RACES, bowenAt, num, put, raceMiss, term, terms } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Box, Onward } from '../pieces.jsx'
import { iso, theTerm, withN, nth } from '../words.js'

export function Race({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? 1 : 0)
  const [on, setOn] = useState(false)
  const [told, setTold] = useState(!!done)
  const [miss, setMiss] = useState(null)
  const [his, setHis] = useState(done ? 14 : 1) // the term Mr Bowen is on
  const marks = useMarks()
  const timer = useRef(0)
  const r = RACES[at]
  const last = at === RACES.length - 1
  const slot = useTyped({
    want: on ? term(r, 100) : null,
    onRight: () => { clearInterval(timer.current); const got = marks.right(); setMiss(null); setOn(false); setTold(true); if (last) onDone(got) },
    onMiss: (v) => { marks.miss(); setMiss({ v, kind: raceMiss(r, v) }) },
  })
  useEffect(() => () => clearInterval(timer.current), [])
  const start = () => {
    const t0 = performance.now()
    setOn(true); setHis(1)
    clearInterval(timer.current)
    timer.current = setInterval(() => setHis(bowenAt((performance.now() - t0) / 1000)), 100)
  }
  const p = iso(put(r, 100))
  const WHY = miss && {
    added: t(lang, `That is ${iso('19 + 100')}. ${iso('19n')} is ${p}.`, `Ça, c’est ${iso('19 + 100')}. ${iso('19n')}, c’est ${p}.`, `זה ${iso('19 + 100')}. ${iso('19n')} הוא ${p}.`),
    near: t(lang, `Very near. The 100th term is ${p}.`, `Tout près. Le 100e terme est ${p}.`, `קרוב מאוד. האיבר ה-100 הוא ${p}.`),
    first: t(lang, `49 is the 1st term: ${iso('1 + 48')}. The 100th term is ${p}.`, `49 est le 1er terme : ${iso('1 + 48')}. Le 100e terme est ${p}.`, `49 הוא האיבר ה-1: ${iso('1 + 48')}. האיבר ה-100 הוא ${p}.`),
    timesed: t(lang, `There is a plus here: ${p}.`, `Ici, il y a un plus : ${p}.`, `יש כאן פלוס: ${p}.`),
    other: t(lang, `Not ${num(miss.v)}. Put 100 in place of n: ${p}.`, `Pas ${num(miss.v)}. Mets 100 à la place de n : ${p}.`, `לא ${num(miss.v)}. שימו 100 במקום n: ${p}.`),
  }[miss.kind]
  return (
    <Frame lang={lang} done={done || (told && last)}
      ask={told ? t(lang, 'You: 1 step. Mr Bowen: 99 jumps.', 'Toi : 1 étape. M. Bowen : 99 sauts.', 'אתם: צעד אחד. מר בואן: 99 קפיצות.') : t(lang, 'Get to the 100th term before Mr Bowen.', 'Arrive au 100e terme avant M. Bowen.', 'הגיעו לאיבר ה-100 לפני מר בואן.')}
      say={told ? { kind: 'good', text: last ? t(lang, `You won. He is only on his ${theTerm('en', his)}.`, `Tu as gagné. Il n’est qu’au ${theTerm('fr', his)}.`, `ניצחתם. הוא רק ב${theTerm('he', his).slice(1)}.`) : t(lang, `You won. He is only on his ${theTerm('en', his)}. Press Race 2.`, `Tu as gagné. Il n’est qu’au ${theTerm('fr', his)}. Appuie sur Course 2.`, `ניצחתם. הוא רק ב${theTerm('he', his).slice(1)}. לחצו על מרוץ 2.`) }
        : miss ? { kind: 'miss', text: withN(WHY) }
          : { kind: 'hint', text: on ? withN(t(lang, 'Put 100 in place of n. Write the answer. Press Check.', 'Mets 100 à la place de n. Écris la réponse. Appuie sur Vérifier.', 'שימו 100 במקום n. כתבו את התשובה. לחצו על בדיקה.')) : t(lang, 'Mr Bowen jumps from term to term. Press Go.', 'M. Bowen saute d’un terme au suivant. Appuie sur Partez.', 'מר בואן קופץ מאיבר לאיבר. לחצו על צאו לדרך.') }}
      actions={done || (told && last) ? null : told ? <Go icon={Onward} onClick={() => { setAt(1); setTold(false); setHis(1) }}>{t(lang, 'Race 2', 'Course 2', 'מרוץ 2')}</Go>
        : on ? <Go icon={Check} disabled={!slot.value} onClick={slot.check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>
          : <Go icon={Flag} onClick={start}>{t(lang, 'Go!', 'Partez !', 'צאו לדרך!')}</Go>}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const fs = Math.min(box.w / (upright ? 12.5 : 25), box.h * 0.1, 44)
        const row = Math.min(fs * 1.7, 74)
        const track = Math.max(60, (box.h - fs * (upright ? 2.7 : 1.5) - row - 18) / 2)
        return (
          <div dir="ltr" className="flex h-full flex-col items-center justify-center px-2 font-black tabular-nums" style={{ gap: 6 }}>
            <div className={`flex items-center justify-center leading-[1.25] ${upright ? 'flex-col' : 'gap-[1.4em]'}`} style={{ fontSize: fs }}>
              <span className="text-slate-600 dark:text-slate-300">{terms(r, 4).map(num).join(', ')}, …</span><span>{withN(nth(r))}</span>
            </div>
            <Track w={box.w - 16} h={track} at={his} v={num(term(r, his))} who="bowen" add={`+ ${r[0] === '×' ? r[1] : 1}`} />
            <div className="flex items-center gap-[0.3em] whitespace-nowrap" style={{ fontSize: fs, height: row }}>
              {!(told && upright) && <><span dir={lang === 'he' ? 'rtl' : undefined}>{theTerm(lang, 100)}</span>=</>}
              {told && <span className="text-slate-600 dark:text-slate-300">{put(r, 100)} =</span>}
              <Box state={told ? 'right' : on ? 'ask' : 'wait'} typing={slot} lang={lang} size={fs * 1.05} style={{ width: fs * 3.3, height: row }}>{told ? num(term(r, 100)) : ''}</Box>
            </div>
            <Track w={box.w - 16} h={track} at={told ? 100 : 1} v={told ? num(term(r, 100)) : null} who="bruno" fast />
          </div>
        )
      }}
    </Frame>
  )
}

/** One track, terms 1 to 100, and who runs on it. */
function Track({ w, h, at, v, who, fast, add }) {
  const H = 210
  const W = Math.max(360, (H * w) / h)
  const x = (n) => 58 + ((n - 1) / 99) * (W - 128)
  const marks = W < 700 ? [1, 25, 50, 75, 100] : [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
  const run = fast ? 'transform .9s cubic-bezier(.3,.1,.3,1)' : 'transform .28s ease-out'
  const tag = v == null ? 0 : String(v).length * 21 + 26
  const left = x(at) + 52 + tag > W - 60 // the number stands before him near the end
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={w} height={h} className="shrink-0" aria-hidden="true">
      <rect x="6" y="166" width={W - 12} height="38" rx="12" fill="#dbe4ec" stroke="#94a3b8" strokeWidth="3" />
      {marks.map((n) => <text key={n} x={x(n)} y="194" fontFamily={FONT} fontSize="25" fontWeight="900" fill={n === 100 ? '#5b2a82' : '#475569'} textAnchor="middle">{n}</text>)}
      <path d={`M${W - 22} 166V40`} stroke="#64748b" strokeWidth="6" /><path d={`M${W - 22} 40h-46l12 15l-12 15h46z`} fill="#8a4ec2" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g style={{ transform: `translate(${x(at)}px, 0px)`, transition: run }}>
        <g key={fast ? 'b' : at} className={fast ? '' : 'u093-hop'}>
          {who === 'bowen' ? <g dangerouslySetInnerHTML={{ __html: mrBowenSvg({ x: 0, y: 166 - 268 * 0.52, scale: 0.52 }) }} /> : <g dangerouslySetInnerHTML={{ __html: dog(0, 168, 1.12, BRUNO, 0) }} />}
        </g>
        {v != null && (
          <g transform={`translate(${left ? -46 - tag : 46} 58)`}>
            <rect width={tag} height="46" rx="12" fill={fast ? '#3d7a1c' : '#fff'} stroke={fast ? '#2c5a13' : INK} strokeWidth="3.5" /><text x={tag / 2} y="34" fontFamily={FONT} fontSize="33" fontWeight="900" fill={fast ? '#fff' : INK} textAnchor="middle">{v}</text>
            {add && !left && <text x={tag / 2} y="78" fontFamily={FONT} fontSize="25" fontWeight="900" fill="#1a5fa8" className="dark:fill-[#8cc4ff]" textAnchor="middle">{add}</text>}
          </g>
        )}
      </g>
      <style>{'@keyframes u093-hop { 0% { transform: translateY(0) } 45% { transform: translateY(-16px) } 100% { transform: translateY(0) } } .u093-hop { animation: u093-hop .28s ease-out }'}</style>
    </svg>
  )
}
