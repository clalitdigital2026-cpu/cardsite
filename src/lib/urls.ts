import type { Card } from './types'

const BASE = import.meta.env.BASE_URL

export const artUrl = (card: Card) => `${BASE}cards/art/${card.image}`
export const thumbUrl = (card: Card, width: 400 | 800) => `${BASE}cards/thumbs/${card.id}-${width}.webp`

/** VITE_ROUTER=hash מתאים לאירוח שלא תומך בנתיבים. */
const HASH = import.meta.env.VITE_ROUTER === 'hash'

export type Route =
  | { name: 'category'; id?: string }
  | { name: 'favorites' }
  | { name: 'card'; id: string }

export function parseRoute(): Route {
  const path = HASH ? location.hash.replace(/^#\/?/, '') : location.pathname.slice(BASE.length)
  const [a, b] = path.split('/').filter(Boolean).map(decodeURIComponent)
  if (a === 'c' && b) return { name: 'card', id: b }
  if (a === 'favorites') return { name: 'favorites' }
  return { name: 'category', id: a }
}

export function hrefFor(route: Route) {
  const path =
    route.name === 'card' ? `c/${route.id}/` : route.name === 'favorites' ? 'favorites/' : route.id ? `${route.id}/` : ''
  return HASH ? `#/${path}` : `${BASE}${path}`
}

export const cardLink = (card: Card) => new URL(hrefFor({ name: 'card', id: card.id }), location.href).href
