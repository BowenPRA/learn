import { useEffect, useState } from 'react';

// A tablet or bigger, held either way up (not a phone on its side): the practice screens
// set their maths and boxes larger there (Bowen, 23 November 2026).
const LARGE = '(min-width: 700px) and (min-height: 600px)';
const now = () => typeof window !== 'undefined' && !!window.matchMedia?.(LARGE).matches;

export default function useLarge() {
  const [large, setLarge] = useState(now);
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(LARGE);
    const on = () => setLarge(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return large;
}
