import { useSyncExternalStore } from 'react'
function subscribe(fn: () => void) {
  window.addEventListener('hashchange', fn)
  return () => window.removeEventListener('hashchange', fn)
}
export const useHash = () => useSyncExternalStore(subscribe, () => location.hash || '#/')
export function parts(hash: string) {
  return hash
    .replace(/^#\/?/, '')
    .split('/')
    .map((x) => {
      try {
        return decodeURIComponent(x)
      } catch {
        return ''
      }
    })
}
export function goToPart(id: string) {
  if (id) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ block: 'start' })
      return
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}
