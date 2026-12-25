// What a page shows instead of going white: when something in it crashes, or when a piece of
// it cannot be fetched (a tab left open while the site was updated asks for files that are
// gone). Round each of the three pages: src/main.jsx, unit/main.jsx, classroom/main.jsx.
//
// Styled here rather than with Tailwind: the three pages have a Tailwind theme each, and
// this must show even when a stylesheet did not load.
import { Component } from 'react'
import { isMissingFile, reachable, reloadOnce } from '../lib/reload.js'

const WORDS = {
  en: { title: 'This page needs to load again', text: 'Something went wrong, or the site was updated. Work that was already saved is safe.', offline: 'It cannot load right now. Check the internet, then try again.', again: 'Load again' },
  vn: { title: 'Cần tải lại trang này', text: 'Có lỗi xảy ra hoặc trang vừa được cập nhật. Bài đã lưu vẫn còn.', offline: 'Hiện chưa tải được. Kiểm tra mạng rồi thử lại.', again: 'Tải lại' },
}

const box = { minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center', background: '#f8fafc', color: '#1e293b', fontFamily: "ui-sans-serif, system-ui, 'Segoe UI', sans-serif" }
const button = { marginTop: 8, minHeight: 48, padding: '0 24px', border: 0, borderRadius: 14, background: '#0b7fb8', color: '#fff', fontSize: 16, fontWeight: 800, cursor: 'pointer' }

export default class PageGuard extends Component {
  state = { error: null, offline: false }

  static getDerivedStateFromError(error) { return { error } }

  componentDidCatch(error, info) {
    console.error('The page crashed:', error, info?.componentStack)
    // `quiet`: the page says so and waits for a press (a deck in front of the class).
    if (isMissingFile(error) && !this.props.quiet) reloadOnce()
  }

  again = async () => {
    if (await reachable()) window.location.reload()
    else this.setState({ offline: true })
  }

  render() {
    if (!this.state.error) return this.props.children
    let lang = 'en'
    try { if (localStorage.getItem('learn-lang') === 'vn') lang = 'vn' } catch { /* English */ }
    const w = WORDS[lang]
    return (
      <div role="alert" style={box}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>{w.title}</h1>
        <p style={{ margin: 0, maxWidth: 440, fontSize: 16, lineHeight: 1.5, color: '#475569' }}>{this.state.offline ? w.offline : w.text}</p>
        <button type="button" onClick={this.again} style={button}>{w.again}</button>
      </div>
    )
  }
}
