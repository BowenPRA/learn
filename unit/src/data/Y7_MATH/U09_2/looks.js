import { ArrowLeft, ArrowRight } from 'lucide-react'

// Units and colours of the drawings in shapes.jsx: 40 units to a square, as on the classroom deck.
export const U = 40
export const LOOKS = {
  dot: ['#0087a8', '#00566b'], sq: ['#7fb2e0', '#1a4f8a'], pen: ['#1a5fa8', '#0f3f73'],
  green: ['#3d7a1c', '#2c5a13'], purple: ['#7a3ea8', '#4c1d73'], red: ['#d9482b', '#8f2410'], faint: ['#e2e8f0', '#94a3b8'],
}
/** The arrow of a button that goes on: to the left in Hebrew. */
export const onward = (lang) => (lang === 'he' ? ArrowLeft : ArrowRight)
