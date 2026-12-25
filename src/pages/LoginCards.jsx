import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, Printer } from 'lucide-react'
import { BackLink, Notice } from '../components/ui.jsx'
import { CARDS_KEY } from '../lib/cards.js'
import { useT } from '../lib/i18n.jsx'
import { className } from '../data/subjects.js'

// The login cards for the logins just made or reset: name, login name, secret code
// (the student number) and the address. "Done" forgets them. `tutoring`: the cards of a
// tutor's own students (/tutoring/cards), in English only, back to the Tutoring page.
export default function LoginCards({ tutoring = false }) {
  const { classKey: raw } = useParams()
  const classKey = tutoring ? 'tutoring' : decodeURIComponent(raw)
  const { t, lang } = useT()
  const navigate = useNavigate()
  const [{ cards, stillIn, failed }] = useState(() => {
    try {
      const got = JSON.parse(sessionStorage.getItem(CARDS_KEY) || 'null')
      return got?.class_key === classKey ? { cards: got.cards || [], stillIn: !!got.still_in, failed: got.failed || '' } : { cards: [], stillIn: false }
    } catch { return { cards: [], stillIn: false } }
  })
  const back = tutoring ? '/tutoring' : `/t/${encodeURIComponent(classKey)}`
  const label = tutoring ? 'Tutoring' : className(classKey, lang)
  const done = () => { try { sessionStorage.removeItem(CARDS_KEY) } catch { /* ignore */ } navigate(back) }

  return (
    <main className="print-sheet mx-auto max-w-5xl px-4 pb-16 pt-6">
      <div className="no-print mb-6">
        <BackLink to={back}>{label}</BackLink>
        <h1 className="page-title mb-2">{t('cardsTitle')}</h1>
        {cards.length
          ? <Notice>{tutoring ? 'Print this and give each student their card. The code is not kept anywhere: if a card is lost, press the key on the Tutoring page for a new code.' : t('cardsNote')}</Notice>
          : <Notice tone="bad">{t('cardsEmpty')}</Notice>}
        {stillIn && <div className="mt-3"><Notice tone="bad">{lang === 'vn' ? 'Đã đặt lại mã, nhưng thiết bị cũ có thể vẫn đăng nhập thêm tối đa một giờ.' : 'Code reset, but the old device may stay signed in for up to an hour.'}</Notice></div>}
        {failed && <div className="mt-3"><Notice tone="bad">{t('notMade', { list: failed })}</Notice></div>}
        {cards.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => window.print()}><Printer className="h-5 w-5" /> {t('print')}</button>
            <button type="button" className="btn-soft" onClick={done}><Check className="h-5 w-5" /> {t('done')}</button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <div key={c.student_id} className="login-card rounded-3xl border-2 border-dashed border-pra-ink-soft bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <img src="/logo.png" alt="" className="h-8 w-auto" />
              <span className="font-extrabold text-pra-blue-ink">PRA <span className="text-pra-green-deep">Learn</span></span>
              {!tutoring && <span className="ml-auto text-sm font-bold text-pra-ink-soft">{className(classKey, 'en')}</span>}
            </div>
            <p className="mb-3 text-2xl font-extrabold text-pra-ink">{c.name}</p>
            <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2">
              <dt className="text-sm font-bold text-pra-ink-soft">{tutoring ? 'Name' : 'Name · Tên'}</dt>
              <dd className="font-mono text-2xl font-extrabold tracking-wide text-pra-blue-ink">{c.username}</dd>
              <dt className="text-sm font-bold text-pra-ink-soft">{tutoring ? 'Secret code' : 'Secret code · Mã bí mật'}</dt>
              <dd className="font-mono text-3xl font-extrabold tracking-[0.3em] text-pra-ink">{c.pin}</dd>
            </dl>
            <p className="mt-3 border-t-2 border-pra-line pt-2 text-sm font-bold text-pra-ink-soft">{tutoring ? 'Go to' : t('goTo')}: <span className="text-pra-blue">learn.pra.edu.vn</span></p>
          </div>
        ))}
      </div>
    </main>
  )
}
