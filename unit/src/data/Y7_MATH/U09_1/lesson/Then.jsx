// SCREEN 9. The word "then". First the rule is read, "add 2, then multiply by 3", and the student puts
// two of the four parts into the machine in that order. Then the machine must make a given
// sequence, 1, 5, 17, 53: another order of the same two parts, and one pair that is right only once.
import { useRef, useState } from 'react'
import { ChevronRight, RotateCcw } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import NumberRow from '../../../../components/scenes/NumberRow.jsx'
import { BUILDS, PARTS, buildMark, sign, works, worth } from '../../../../utils/sequenceMarks.js'
import { SIZE, inline, ruleWords, stepWords } from '../words.js'
import Machine from '../machine.jsx'

const PLAY = 620 // milliseconds for one move of the machine

export function Then({ lang, done, onDone }) {
  const [b, setB] = useState(done ? 1 : 0)
  const [ops, setOps] = useState(done ? BUILDS[1].ops : [])
  const [run, setRun] = useState(done ? 9 : -1) // moves of the machine made: three for each new term
  const [phase, setPhase] = useState(done ? 'right' : 'build') // build → run → right | wrong
  const misses = useRef(0)
  const got = useRef(0)
  const { later, clear } = useLater()
  const build = BUILDS[b]
  const full = ops.length === 2
  const { made, at } = full ? buildMark(build, ops) : { made: [build.first], at: -1 }
  const stop = at < 0 ? 9 : at * 3 // a wrong machine stops at its first wrong number
  const start = (list) => {
    const m = buildMark(build, list)
    const end = m.at < 0 ? 9 : m.at * 3
    setPhase('run'); setRun(0)
    for (let i = 1; i <= end; i++) later(PLAY * i, () => setRun(i))
    later(PLAY * end + 500, () => {
      if (m.at < 0) { got.current += (b + 1) * worth(misses.current); misses.current = 0; setPhase('right'); if (b === 1) onDone(got.current) } else { misses.current += 1; setPhase('wrong') }
    })
  }
  const add = (op) => { if (phase !== 'build' || full) return; const list = [...ops, op]; setOps(list); if (list.length === 2) start(list) }
  const again = () => { clear(); setOps([]); setRun(-1); setPhase('build') }
  const turn = Math.min(2, Math.max(0, Math.floor((Math.max(1, run) - 1) / 3)))
  const move = run <= 0 ? 0 : ((run - 1) % 3) + 1 // 1 in · 2 middle · 3 out
  const three = full ? works({ first: build.first, ops, count: 4 })[turn] : [build.first, null, null]
  const vals = run < 0 ? [build.first, null, null] : [three[0], move > 1 ? three[1] : null, move > 2 ? three[2] : null]
  const have = run < 0 ? 1 : 1 + Math.floor(run / 3)
  const right = phase === 'right'
  const wrong = phase === 'wrong'
  const target = b === 1
  return (
    <Frame lang={lang} done={done || (right && b === 1)}
      ask={target ? (right ? t(lang, 'The same two parts, the other way round: another sequence.', 'Les deux mêmes blocs, dans l’autre ordre : une autre suite.', 'אותם שני חלקים בסדר הפוך: סדרה אחרת.') : t(lang, `Now build the machine that makes ${inline(build.list)}.`, `Construis maintenant la machine qui fait ${inline(build.list)}.`, `עכשיו בנו את המכונה שיוצרת ${inline(build.list)}.`))
        : <>{t(lang, 'Build this machine: ', 'Construis cette machine : ', 'בנו את המכונה הזאת: ')}<span className="text-[#1a5fa8] dark:text-[#8cc4ff]"><span className="whitespace-nowrap">{stepWords(lang, build.ops[0])},</span> {t(lang, 'then', 'puis', 'ואז')} <span className="whitespace-nowrap">{stepWords(lang, build.ops[1])}.</span></span></>}
      say={right ? { kind: 'good', text: b ? t(lang, '“Then” tells you what to do second.', '« Puis » te dit quoi faire en deuxième.', 'המילה "ואז" אומרת מה עושים שני.') : t(lang, 'Yes! Add first, then multiply. Press Next machine.', 'Oui ! D’abord ajouter, puis multiplier. Appuie sur Machine suivante.', 'כן! קודם מחברים, ואז כופלים. לחצו על למכונה הבאה.') }
        : wrong ? { kind: 'miss', text: target ? t(lang, `Your machine makes ${inline(made.slice(0, at + 1))}. The ${['', '2nd', '3rd', '4th'][at]} term must be ${build.list[at]}. Press Try again.`, `Ta machine fait ${inline(made.slice(0, at + 1))}. Le ${at + 1}e terme doit être ${build.list[at]}. Appuie sur Réessayer.`, `המכונה שלכם יוצרת ${inline(made.slice(0, at + 1))}. איבר ${at + 1} צריך להיות ${build.list[at]}. לחצו על לנסות שוב.`)
          : t(lang, `Your machine says: ${ruleWords('en', ops)}. Read the rule again, then press Try again.`, `Ta machine dit : ${ruleWords('fr', ops)}. Relis la règle, puis appuie sur Réessayer.`, `המכונה שלכם אומרת: ${ruleWords('he', ops)}. קראו שוב את הכלל ולחצו על לנסות שוב.`) }
          : { kind: 'hint', text: phase === 'run' ? t(lang, 'Watch the numbers.', 'Regarde les nombres.', 'הסתכלו על המספרים.') : ops.length ? t(lang, 'And then? Tap the rule that goes in the orange block.', 'Et ensuite ? Touche la règle qui va dans le bloc orange.', 'ומה אחר כך? לחצו על הכלל שמתאים לחלק הכתום.') : t(lang, 'What does it do first? Tap the rule that goes in the orange block.', 'Que fait-elle d’abord ? Touche la règle qui va dans le bloc orange.', 'מה היא עושה קודם? לחצו על הכלל שמתאים לחלק הכתום.') }}
      actions={right && b === 0 ? <Go icon={ChevronRight} onClick={() => { again(); setB(1) }}>{t(lang, 'Next machine', 'Machine suivante', 'למכונה הבאה')}</Go>
        : wrong ? <Go icon={RotateCcw} onClick={again}>{t(lang, 'Try again', 'Réessayer', 'לנסות שוב')}</Go> : null}>
      {(box) => {
        const low = box.h < 250
        const u = Math.min((box.w - 16) / SIZE.w, box.h * (low ? 0.155 : 0.132), 110)
        const items = build.list.map((v, i) => {
          if (i < have) return { v: made[i], state: wrong && i === at ? 'wrong' : right && i ? 'right' : 'given' }
          return { v: '', state: 'wait' }
        })
        const upright = box.w < box.h * 1.05
        return (
          <div className="flex h-full flex-col items-center justify-center" style={{ gap: u * (low ? 0.14 : 0.5) }}>
            <NumberRow lang={lang} width={Math.min(box.w - 24, low ? 360 : 660)} most={Math.min(104, box.h * (low ? 0.2 : 0.16))} items={items} gap={0.34} />
            <Machine u={u} ops={[ops[0] || null, ops[1] || null]} vals={vals} lang={lang} next={phase === 'build' ? ops.length : -1} on={phase === 'run' ? (move === 1 ? 0 : move === 2 ? 1 : -1) : -1} moving={phase === 'run' && run < stop} />
            <div dir={lang === 'he' ? 'rtl' : undefined} className={`grid w-full max-w-3xl gap-2.5 px-3 sm:gap-3 ${upright ? 'grid-cols-2' : 'grid-cols-4'} ${phase === 'build' ? '' : 'pointer-events-none opacity-35'}`}>
              {PARTS.map((op) => {
                const used = ops.includes(op)
                return <button key={sign(op)} type="button" data-part={op.join('')} disabled={used || phase !== 'build'} onClick={() => add(op)} className={`flex min-h-[52px] items-center justify-center rounded-2xl border-[3px] border-b-[6px] px-3 text-center text-base font-black leading-tight transition-all active:translate-y-[2px] sm:min-h-[62px] sm:text-xl short:!min-h-[40px] short:!text-sm ${used ? 'border-slate-200 bg-slate-100 text-transparent dark:border-slate-700 dark:bg-slate-800' : 'border-slate-300 bg-white text-slate-900 hover:border-[#1cb0f6]'}`}><span>{stepWords(lang, op)}</span></button>
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
