// Loading the page again when a piece of it is gone (src/components/PageGuard.jsx).

const RELOADED_KEY = 'learn:reloaded-at'

/** A lazily loaded file that did not arrive (Chrome, Firefox and Safari each say it their own way). */
export const isMissingFile = (e) =>
  /dynamically imported module|importing a module script|error loading dynamically|unable to preload/i.test(String(e?.message || e || ''))

/** Whether the site itself answers. */
export const reachable = () => fetch(window.location.pathname, { cache: 'no-store' }).then((r) => r.ok, () => false)

/** Reload by itself, at most once a minute, and only when the site answers: offline, a reload
 *  would swap the page for the browser's own error. Resolves false when it did not. */
export async function reloadOnce() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOADED_KEY) || 0) < 60000) return false
    if (!(await reachable())) return false
    sessionStorage.setItem(RELOADED_KEY, String(Date.now()))
  } catch { return false }
  window.location.reload()
  return true
}
