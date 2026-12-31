import { useSyncExternalStore, type MouseEvent } from 'react'
import { hrefFor, parseRoute, type Route } from './urls'

let current = parseRoute()
let depth = 0
const listeners = new Set<() => void>()
const emit = () => {
  current = parseRoute()
  listeners.forEach((l) => l())
}
window.addEventListener('popstate', () => {
  depth = Math.max(0, depth - 1)
  emit()
})

export function navigate(route: Route, { replace = false } = {}) {
  if (replace) history.replaceState(null, '', hrefFor(route))
  else {
    history.pushState(null, '', hrefFor(route))
    depth++
  }
  emit()
}

/** חוזר אחורה אם הגענו מתוך האתר, אחרת עובר ליעד חלופי. */
export function goBack(fallback: Route) {
  if (depth > 0) history.back()
  else navigate(fallback, { replace: true })
}

export const useRoute = () =>
  useSyncExternalStore((cb) => (listeners.add(cb), () => listeners.delete(cb)), () => current)

/** קישור אמיתי (אפשר לפתוח בלשונית חדשה), עם ניווט פנימי בלחיצה רגילה. */
export function linkProps(route: Route) {
  return {
    href: hrefFor(route),
    onClick: (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      navigate(route)
      // עמוד חדש מתחיל מלמעלה. כרטיס נפתח מעל הגלריה, שנשארת במקומה.
      if (route.name !== 'card') window.scrollTo(0, 0)
    },
  }
}
