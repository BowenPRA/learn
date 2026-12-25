import { Component } from 'react'
import { AlertTriangle } from 'lucide-react'
import { tr } from '../lib/lang.js'

/**
 * One faulty slide, or a panel whose file is gone because the site was updated during the
 * lesson, must not take the deck down with it: without this React empties the whole page in
 * front of the class. `panel` draws it as a small card over the slide; a reload comes back
 * to the same slide (lib/deckPlace.js).
 */
export default class SlideGuard extends Component {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  componentDidCatch(error, info) { console.error('Part of the deck crashed:', error, info?.componentStack) }

  render() {
    if (!this.state.failed) return this.props.children
    const { lang, panel = false, onClose } = this.props
    const button = 'h-12 rounded-xl px-6 font-black border-b-4 active:border-b-0 active:translate-y-1 transition-all'
    return (
      <div role="alert" className={panel
        ? 'absolute inset-0 z-[9999] flex items-center justify-center bg-slate-900/70 p-6'
        : 'flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-8'}>
        <div className="flex max-w-xl flex-col items-center gap-4 rounded-3xl bg-white dark:bg-slate-900 p-8 text-center">
          <AlertTriangle className="h-12 w-12 text-[#e06c00]" strokeWidth={2.5} />
          <p className="text-2xl font-black text-slate-800 dark:text-slate-100">
            {panel
              ? tr(lang, 'This part could not load.', 'Không tải được phần này.', 'Cette partie n’a pas pu se charger.', 'החלק הזה לא נטען.')
              : tr(lang, 'This slide could not be shown.', 'Không hiện được trang này.', 'Cette diapo n’a pas pu s’afficher.', 'השקופית הזו לא נטענה.')}
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => window.location.reload()} className={`${button} bg-[#099adf] border-[#077cb3] text-white`}>
              {tr(lang, 'Load again', 'Tải lại', 'Recharger', 'טעינה מחדש')}
            </button>
            {onClose && (
              <button type="button" onClick={onClose} className={`${button} bg-slate-100 border-slate-300 text-slate-700`}>
                {tr(lang, 'Close', 'Đóng', 'Fermer', 'סגירה')}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }
}
