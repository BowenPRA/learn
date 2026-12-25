import { useEffect, useState } from 'react'
import { useWakeLock } from './remote/phone.js'

/** Keep the laptop's screen on while `on`: with the phone remote nobody touches the laptop for
 *  a whole lesson. The browser lets go whenever the page is hidden, so it is asked again after. */
export function useStayAwake(on) {
  const [visible, setVisible] = useState(() => document.visibilityState !== 'hidden')
  useEffect(() => {
    const change = () => setVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', change)
    return () => document.removeEventListener('visibilitychange', change)
  }, [])
  return useWakeLock(on && visible)
}
