// THE LAST SCREEN OF "FIX THE FILM": any film with any sound, and the wave to shape. Nothing is
// marked: a mosquito may roar if the student wants it to. The makers of the films are thanked here.
import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Editor from './Editor.jsx'

export function Studio({ scene, lang, done, onDone }) {
  const { films, sounds, credits } = scene
  const [f, setF] = useState(0)
  const [s, setS] = useState(sounds.length - 1)
  const [fix, setFix] = useState({ loud: 3, pitch: sounds[sounds.length - 1].own })
  const [thanks, setThanks] = useState(false)
  const editor = useRef(null)
  const chip = (on) => `shrink-0 rounded-xl border-2 px-3.5 py-2 text-[15px] font-black transition-colors sm:text-base short:!py-1 short:!text-sm ${on ? 'border-[#7fd4ff] bg-[#0f6d9c] text-white' : 'border-slate-600 bg-slate-800 text-slate-200 hover:border-slate-400'}`
  const run = () => { editor.current?.run(); if (!done) onDone(0, null) }
  return (
    <Frame lang={lang} dark done={done} ask={t(lang, 'Your studio: any film, any sound.', 'Ton studio : n’importe quel film, n’importe quel son.', 'האולפן שלכם: כל סרט, כל קול.')}
      say={{ kind: 'hint', text: t(lang, 'Choose a film and a sound, then press Play. No marks here: have fun!', 'Choisis un film et un son, puis appuie sur Lire. Rien n’est noté : amuse-toi !', 'בחרו סרט וקול, ואז לחצו על הפעלה. כאן אין ציונים: תיהנו!') }}
      actions={<Go icon={Play} onClick={run}>{t(lang, 'Play', 'Lire', 'הפעלה')}</Go>}>
      {(box) => (
        <div className="flex h-full flex-col">
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex shrink-0 flex-col gap-2 px-3 pt-2 sm:px-5 short:!flex-row short:!gap-4 short:!pt-1">
            {[[t(lang, 'Film', 'Film', 'סרט'), films, f, (k) => setF(k)], [t(lang, 'Sound', 'Son', 'קול'), sounds, s, (k) => { setS(k); setFix({ ...fix, pitch: sounds[k].own }) }]].map(([name, list, on, set]) => (
              <div key={name} className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] short:!min-w-0 short:!flex-1">
                <span className="w-12 shrink-0 text-sm font-black text-slate-400 sm:w-16 sm:text-base">{name}</span>
                {list.map((x, k) => <button key={x.id} type="button" onClick={() => { editor.current?.halt(); set(k) }} className={chip(k === on)}>{pick3(lang, x.name)}</button>)}
              </div>
            ))}
          </div>
          <div className="min-h-0 flex-1">
            <Editor key={`${films[f].id}-${sounds[s].id}`} ref={editor} box={{ w: box.w, h: Math.max(180, box.h - (box.h < 330 ? 48 : 138)) }} lang={lang} film={films[f]} sound={sounds[s]} fix={{ ...fix, start: films[f].cue }} onFix={setFix} tools={['height', 'waves']} />
          </div>
          <button type="button" onClick={() => setThanks(true)} className="shrink-0 self-end px-4 pb-1 text-xs font-bold text-slate-400 underline short:!hidden">{t(lang, 'Who made these films and sounds?', 'Qui a fait ces films et ces sons ?', 'מי עשה את הסרטים והקולות?')}</button>
          {thanks && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setThanks(false)}>
              <ul className="max-h-full w-full max-w-2xl space-y-1.5 overflow-y-auto rounded-2xl bg-white p-6 text-left text-sm font-semibold text-slate-800" dir="ltr">{credits.map((c) => <li key={c.what}><b>{c.what}</b>: {c.by}, {c.licence}, Wikimedia Commons</li>)}</ul>
            </div>
          )}
        </div>
      )}
    </Frame>
  )
}
