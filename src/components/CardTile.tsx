import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { linkProps } from '../lib/router'
import type { Card } from '../lib/types'
import { thumbUrl } from '../lib/urls'
import { HeartButton } from './HeartButton'

const TILTS = [-1.4, 1.1, -0.9, 1.6, -1.2]

export function CardTile({ card, index }: { card: Card; index: number }) {
  return (
    <motion.li
      layout="position"
      initial={false}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ layout: { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }, duration: 0.2 }}
      className="tile relative hover:z-10"
      style={{ '--tilt': `${TILTS[index % TILTS.length]}deg` } as CSSProperties}
    >
      <div className="tile-face relative rounded-card">
        <a {...linkProps({ name: 'card', id: card.id })} className="block rounded-card" aria-label={card.originalText}>
          <img
            src={thumbUrl(card, 400)}
            srcSet={`${thumbUrl(card, 400)} 400w, ${thumbUrl(card, 800)} 800w`}
            sizes="(min-width: 1400px) 330px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
            width={400}
            height={500}
            alt=""
            loading={index < 8 ? 'eager' : 'lazy'}
            fetchPriority={index < 4 ? 'high' : 'auto'}
            decoding="async"
            className="block aspect-[4/5] w-full rounded-card"
            style={{ backgroundColor: card.backgroundColor }}
          />
          <span
            aria-hidden
            className="tile-cta pointer-events-none absolute right-1/2 bottom-4 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white"
          >
            זה הכרטיס שלי
          </span>
        </a>
        <HeartButton id={card.id} className="tile-heart absolute bottom-2 left-2 max-sm:bottom-1.5 max-sm:left-1.5 max-sm:size-8 max-sm:[&_svg]:size-4 before:absolute before:-inset-1.5 lg:bottom-3.5 lg:left-3.5" />
      </div>
    </motion.li>
  )
}
