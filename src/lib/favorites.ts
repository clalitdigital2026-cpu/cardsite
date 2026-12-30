import { useSyncExternalStore } from 'react'

const KEY = 'iyf:favorites'
const listeners = new Set<() => void>()

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

let state = read()
const emit = () => listeners.forEach((l) => l())

window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  state = read()
  emit()
})

export function toggleFavorite(id: string) {
  state = state.includes(id) ? state.filter((x) => x !== id) : [...state, id]
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // גלישה פרטית: המועדפים יישמרו עד סגירת הלשונית.
  }
  emit()
}

export const useFavorites = () =>
  useSyncExternalStore((cb) => (listeners.add(cb), () => listeners.delete(cb)), () => state)
