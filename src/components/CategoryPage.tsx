import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { stylesOf } from '../content'
import { linkProps } from '../lib/router'
import type { Category } from '../lib/types'
import { Gallery } from './Gallery'

export function CategoryPage({ top, shown }: { top: Category; shown: Category }) {
  const styles = stylesOf(top.id)
  const [topic, setTopic] = useState('')
  // הנושא נשאר כשמחליפים סגנון, אם הוא קיים גם בו.
  const active = shown.subcategories.some((s) => s.id === topic) ? topic : ''
  const cards = active ? shown.cards.filter((c) => c.subcategory === active) : shown.cards

  return (
    <>
      <h1 className="sr-only">{styles.length ? `${top.title}, ${shown.title}` : top.title}</h1>

      {styles.length > 0 && (
        <nav aria-label="סגנון עיצוב" className="sticky top-16 z-20 -mx-4 bg-white sm:-mx-6 lg:top-[76px] lg:-mx-10">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-10 lg:py-4">
            {styles.map((s) => {
              const on = s.id === shown.id
              return (
                <li key={s.id} className="shrink-0">
                  <a
                    {...linkProps({ name: 'category', id: s.id })}
                    aria-current={on ? 'page' : undefined}
                    className={`flex h-11 items-center rounded-full border px-4 text-base whitespace-nowrap transition-colors lg:px-5 ${
                      on ? 'border-ink bg-ink font-semibold text-white' : 'border-line hover:border-ink'
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      <section aria-label={shown.title} data-cards={shown.id}>
        <div className="flex items-center gap-4 pb-3 lg:pb-4">
          <p className="min-w-0 flex-1 text-[15px] leading-snug text-mute lg:text-base">{shown.subtitle}</p>
          {shown.subcategories.length > 1 && (
            <label className="relative shrink-0">
              <span className="sr-only">נושא</span>
              <select
                value={active}
                onChange={(e) => setTopic(e.target.value)}
                className="h-11 max-w-[11.5rem] [field-sizing:content] cursor-pointer appearance-none truncate bg-transparent pl-6 text-base font-medium lg:max-w-none"
              >
                <option value="">כל הנושאים</option>
                {shown.subcategories.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
              <ChevronDown size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2" />
            </label>
          )}
        </div>
        <Gallery key={shown.id} cards={cards} empty={null} />
      </section>
    </>
  )
}
