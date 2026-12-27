import { useLayoutEffect, useRef, useState } from 'react'

// A real navigation starts a new visit. Adjusting a sample only edits the
// current address, keeping focus, camera angle and the browser's Back stack.
export function useHash() {
  const [view, set] = useState(() => ({ hash: location.hash || '#/', visit: 0 }))
  useLayoutEffect(() => {
    const navigate = () => set((v) => ({ hash: location.hash || '#/', visit: v.visit + 1 }))
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  return view
}

export function useSampleAddress() {
  const timer = useRef<number>(undefined),
    last = useRef(-Infinity)
  useLayoutEffect(() => () => clearTimeout(timer.current), [])
  return (next: string) => {
    clearTimeout(timer.current)
    const prior = location.hash
    if (next === prior) return
    const write = () => {
      if (location.hash !== prior) return
      history.replaceState(history.state, '', next)
      last.current = performance.now()
    }
    const wait = 160 - (performance.now() - last.current)
    if (wait > 0) timer.current = window.setTimeout(write, wait)
    else write()
  }
}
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
    const el = document.getElementById(id.replace(/^show-/, 't-'))
    if (el) {
      if (id.startsWith('show-'))
        document.querySelector<HTMLElement>('.figure-panel')?.focus({ preventScroll: true })
      if (id.startsWith('t-')) el.querySelector<HTMLElement>('.figure-entry')?.focus({ preventScroll: true })
      el.scrollIntoView({ block: 'start' })
      return
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}
