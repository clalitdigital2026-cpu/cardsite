import { useState } from 'react'
import type { Category } from '../lib/types'
import { Gallery } from './Gallery'

export function CategoryPage({ category }: { category: Category }) {
  const [filter, setFilter] = useState<string | null>(null)
  const filters = [
    { id: null, title: 'הכול', count: category.cards.length },
    ...category.subcategories.map((s) => ({ ...s, count: category.cards.filter((c) => c.subcategory === s.id).length })),
  ].filter((f) => f.count > 0)
  const cards = filter ? category.cards.filter((c) => c.subcategory === filter) : category.cards

  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-4 pt-4 lg:pt-6">
        <h1 className="text-[28px] leading-tight font-extrabold tracking-tight lg:text-4xl">{category.title}</h1>
        <p className="text-[15px] text-mute lg:text-lg">{category.subtitle}</p>
        <p className="mr-auto hidden text-[15px] text-mute lg:block">בוחרים כרטיס, מוסיפים כמה מילים ושולחים למי שתבין.</p>
      </div>
      <div
        role="group"
        aria-label="סינון כרטיסים"
        className="no-scrollbar -mx-4 my-3 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-6 sm:px-6 lg:my-4 lg:-mx-10 lg:px-10"
      >
        {filters.map((f) => {
          const on = f.id === filter
          return (
            <button
              key={f.id ?? 'all'}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.id)}
              className={`h-10 shrink-0 rounded-full border px-4 text-[15px] whitespace-nowrap transition-colors ${
                on ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
              }`}
            >
              {f.title} <span className={on ? 'text-neutral-300' : 'text-mute'}>{f.count}</span>
            </button>
          )
        })}
      </div>
      <Gallery cards={cards} empty={null} />
    </>
  )
}
