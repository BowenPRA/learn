// SCREEN 9. From the sequence to its rule, on the Workbook's table. The student taps a rule card and
// it runs along the table, one position number at a time, slowly enough to follow, and stops at the
// first term it does not make. So "add 33" is seen to be n + 33 = 34, and a rule that fits only the
// first term is seen to fail at the second. Any card can be run again, also after the right one.
import { useState } from 'react'
import { Again, Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { FINDS, num, put, rule, runRule, same, term } from '../../../../utils/nthMarks.js'
import { useMarks } from '../marks.js'
import { Onward, Table } from '../pieces.jsx'
import { iso, position, termWord, withN } from '../words.js'

const STEP = 1050 // one column
const COLS = 5

export function Find({ lang, done, onDone }) {
  const [at, setAt] = useState(done ? FINDS.length - 1 : 0)
  const [run, setRun] = useState(done ? { card: FINDS[FINDS.length - 1].r, n: COLS, end: true } : null) // n columns shown; end: it has stopped
  const [found, setFound] = useState(!!done)
  const [tried, setTried] = useState([])
  const marks = useMarks()
  const { later, clear } = useLater()
  const { r, cards } = FINDS[at]
  const last = at === FINDS.length - 1
  const res = run && runRule(run.card, r)
  const busy = !!run && !run.end
  const go = (card) => {
    clear()
    const { at: bad } = runRule(card, r)
    const stop = bad < 0 ? COLS : bad + 1
    setRun({ card, n: 1, end: false })
    for (let n = 2; n <= stop; n++) later((n - 1) * STEP, () => setRun({ card, n, end: false }))
    later((stop - 1) * STEP + 650, () => {
      setRun({ card, n: stop, end: true })
      if (found) return
      if (bad >= 0) { marks.miss(); setTried((x) => [...x, card]); return }
      const got = marks.right()
      setFound(true)
      if (last) onDone(got)
    })
  }
  const ok = run?.end && res.at < 0
  const k = run?.end && res.at >= 0 ? res.at + 1 : null
  const name = run && iso(rule(run.card))
  const WHY = k && (k === 1
    ? t(lang, `${iso(put(run.card, 1))} is ${num(res.made[0])}, but the 1st term is ${num(term(r, 1))}. Try another rule.`, `${iso(put(run.card, 1))}, c’est ${num(res.made[0])}, mais le 1er terme est ${num(term(r, 1))}. Essaie une autre règle.`, `${iso(put(run.card, 1))} הוא ${iso(num(res.made[0]))}, אבל האיבר ה-1 הוא ${iso(num(term(r, 1)))}. נסו כלל אחר.`)
    : t(lang, `${name} works for 1, but not for 2. Try another rule.`, `${name} marche pour 1, mais pas pour 2. Essaie une autre règle.`, `${name} מתאים ל-1, אבל לא ל-2. נסו כלל אחר.`))
  const [op, a] = r
  const long = t(lang, `Term = ${op === '×' ? `${a} × position number` : `position number ${op} ${a}`}, so nth term = ${rule(r)}.`, `Terme = ${op === '×' ? `${a} × numéro de position` : `numéro de position ${op} ${a}`}, donc nth term = ${rule(r)}.`, `האיבר = ${op === '×' ? `מספר המקום × ${a}` : op === '+' ? `מספר המקום ועוד ${a}` : `מספר המקום פחות ${a}`}, לכן ${iso(`nth term = ${rule(r)}`)}.`)
  return (
    <Frame lang={lang} done={done || (found && last)}
      ask={found ? withN(iso(`nth term = ${rule(r)}`)) : withN(t(lang, 'What is the nth term? Tap a rule to test it.', 'Quel est le n-ième terme ? Touche une règle pour la tester.', 'מהו האיבר ה-n? לחצו על כלל כדי לבדוק אותו.'))}
      say={ok ? { kind: 'good', text: withN(long) }
        : k ? { kind: 'miss', text: withN(WHY) }
          : { kind: 'hint', text: withN(busy ? t(lang, `Watch: ${name} on every position number.`, `Regarde : ${name} sur chaque numéro de position.`, `הביטו: ${name} על כל מספר מקום.`) : found ? t(lang, 'It works for every position number.', 'Elle marche pour chaque numéro de position.', 'הוא מתאים לכל מספר מקום.') : t(lang, `Sequence ${at + 1} of 3. The rule must work for all five.`, `Suite ${at + 1} sur 3. La règle doit marcher pour les cinq.`, `סדרה ${at + 1} מתוך 3. הכלל חייב להתאים לכל החמישה.`)) }}
      actions={(
        <>
          {run?.end && <Again lang={lang} onClick={() => go(run.card)} label={t(lang, 'Run it again', 'Refais le test', 'להריץ שוב')} />}
          {found && !last && <Go icon={Onward} disabled={busy} onClick={() => { clear(); setAt(at + 1); setRun(null); setFound(false); setTried([]) }}>{t(lang, 'Next sequence', 'Suite suivante', 'הסדרה הבאה')}</Go>}
        </>
      )}>
      {(box) => {
        const width = Math.min(box.w - 14, 1060)
        const cardH = Math.min(78, Math.max(48, box.h * 0.17))
        const height = Math.min(330, box.h - cardH - 34)
        const cell = (i) => {
          const shown = run && i < run.n
          const bad = shown && res.at === i
          const small = width < 560 // a phone: the tick goes on a line of its own
          const [a, b] = [put(run?.card ?? r, i + 1), `= ${num(res?.made[i] ?? 0)}`]
          return shown ? { v: <span className="flex flex-col items-center gap-[0.2em] whitespace-nowrap"><span>{a}</span><span className={`flex items-center gap-[0.2em] ${small ? 'flex-col' : ''}`}><span>{b}</span><Mark ok={!bad} /></span></span>, lines: small ? 3 : 2, long: small || a.length > b.length + 2 ? a : `${b} ok`, state: bad ? 'wrong' : ok ? 'right' : 'on' } : { v: '' }
        }
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: Math.min(22, box.h * 0.04) }}>
            <Table lang={lang} width={width} height={height}
              rows={[
                { name: position(lang), tone: 'head', cells: Array.from({ length: COLS }, (_, i) => ({ v: i + 1, state: busy && run.n === i + 1 ? 'on' : 'given' })) },
                { name: run ? <span dir="ltr">{withN(rule(run.card), 'card')}</span> : withN(t(lang, 'What do you do?', 'Que fait-on ?', 'מה עושים?'), 'card'), tone: 'work', cells: Array.from({ length: COLS }, (_, i) => cell(i)) },
                { name: termWord(lang), tone: 'term', cells: Array.from({ length: COLS }, (_, i) => ({ v: num(term(r, i + 1)), state: run && res.at === i && i < run.n ? 'wrong' : 'given' })) },
              ]} />
            <div dir="ltr" className="flex justify-center gap-2.5 sm:gap-5">
              {cards.map((c) => {
                const out = tried.some((x) => same(x, c))
                const right = found && same(c, r)
                const live = run && same(run.card, c)
                return (
                  <button key={rule(c)} type="button" data-rule={rule(c)} disabled={busy} onClick={() => go(c)}
                    className={`whitespace-nowrap rounded-2xl border-[3px] border-b-[6px] font-black tabular-nums leading-none transition-all active:translate-y-[2px] ${right ? 'border-[#2c5a13] bg-[#3d7a1c] text-white' : out ? 'border-slate-300 bg-slate-100 text-slate-400 line-through decoration-[3px]' : live ? 'border-[#099adf] bg-[#e3f5fe] text-[#075985]' : 'border-slate-400 bg-white text-slate-900 hover:border-[#1cb0f6]'} ${busy && !live ? 'opacity-50' : ''}`}
                    style={{ height: cardH, width: Math.min(230, (width - 24) / 3), fontSize: Math.min(cardH * 0.46, 34) }}>{withN(rule(c), right || out || live ? 'same' : 'card')}</button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

const Mark = ({ ok }) => <svg viewBox="0 0 20 20" className="h-[0.95em] w-[0.95em] shrink-0" aria-hidden="true"><path d={ok ? 'M3 11L8 16L17 4' : 'M4 4L16 16M16 4L4 16'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
