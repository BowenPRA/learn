// content/y7-science/U06_1/people.js
// The students of slides 6 and 17, seen from the side, as SVG strings.
import { INK } from './art.js'

/** A student seen from the side, facing right, arms forward onto the next one's shoulders. */
export const student = (x, floor, shirt, lean = 0, arms = true) => `<g transform="rotate(${lean} ${x} ${floor})">
    <path d="M ${x - 8} ${floor - 104} L ${x - 16} ${floor} M ${x + 8} ${floor - 104} L ${x + 14} ${floor}" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
    <rect x="${x - 26}" y="${floor - 206}" width="52" height="108" rx="20" fill="${shirt}" stroke="${INK}" stroke-width="4"/>
    ${arms ? `<path d="M ${x + 8} ${floor - 186} L ${x + 74} ${floor - 180}" stroke="#e8b48c" stroke-width="13" stroke-linecap="round"/>` : ''}
    <circle cx="${x + 4}" cy="${floor - 238}" r="28" fill="#e8b48c" stroke="${INK}" stroke-width="4"/>
    <path d="M ${x - 24} ${floor - 240} Q ${x - 22} ${floor - 272} ${x + 8} ${floor - 268} Q ${x + 30} ${floor - 264} ${x + 30} ${floor - 248} Q ${x + 6} ${floor - 256} ${x - 4} ${floor - 236} Z" fill="#2d2a26"/>
    <circle cx="${x + 20}" cy="${floor - 240}" r="3.5" fill="${INK}"/>
  </g>`
export const SHIRTS = ['#0087a8', '#c25e12', '#5c2483', '#1a5fa8', '#4a8b23', '#b8860b', '#0087a8']
