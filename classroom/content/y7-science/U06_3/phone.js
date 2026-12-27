// content/y7-science/U06_3/phone.js
// usePhone(): true on a phone held upright, where a wide map or strip needs another shape.
import { useSyncExternalStore } from 'react'

const PHONE = '(max-width: 639px)'
const watch = (again) => { const m = window.matchMedia(PHONE); m.addEventListener('change', again); return () => m.removeEventListener('change', again) }
export const usePhone = () => useSyncExternalStore(watch, () => window.matchMedia(PHONE).matches)
