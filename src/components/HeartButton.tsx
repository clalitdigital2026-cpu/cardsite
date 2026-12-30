import { Heart } from 'lucide-react'
import { toggleFavorite, useFavorites } from '../lib/favorites'

export function HeartButton({ id, className = '' }: { id: string; className?: string }) {
  const on = useFavorites().includes(id)
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? 'להסיר מהכרטיסים שאהבתי' : 'להוסיף לכרטיסים שאהבתי'}
      title={on ? 'להסיר מהכרטיסים שאהבתי' : 'להוסיף לכרטיסים שאהבתי'}
      onClick={() => toggleFavorite(id)}
      className={`grid size-10 place-items-center rounded-full bg-white text-ink transition active:scale-90 ${className}`}
    >
      <Heart size={19} strokeWidth={2} fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}
