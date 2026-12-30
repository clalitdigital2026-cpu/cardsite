import { AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Card } from '../lib/types'
import { CardTile } from './CardTile'

export function Gallery({ cards, empty }: { cards: Card[]; empty: ReactNode }) {
  if (!cards.length) return <div className="py-20 text-center text-lg text-mute">{empty}</div>
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      <AnimatePresence mode="popLayout" initial={false}>
        {cards.map((c, i) => <CardTile key={c.id} card={c} index={i} />)}
      </AnimatePresence>
    </ul>
  )
}
