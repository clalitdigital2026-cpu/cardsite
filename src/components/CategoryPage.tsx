import { useState } from 'react'
import { categories } from '../content'
import { linkProps } from '../lib/router'
import type { Category } from '../lib/types'
import { Gallery } from './Gallery'

/** מתחלק ב-2, 3 ו-4 עמודות, כך שהשורה האחרונה תמיד מלאה. */
const PREVIEW = 12

export function CategoryPage({ category }: { category: Category }) {
  const parent = categories.find((c) => c.id === category.parent)
  const children = categories.filter((c) => c.parent === category.id)

  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-4 pt-4 lg:pt-6">
        {parent && (
          <a {...linkProps({ name: 'category', id: parent.id })} className="w-full pb-1 text-[15px] text-mute hover:text-ink">
            <span className="underline underline-offset-4">{parent.title}</span>
          </a>
        )}
        <h1 className="text-[28px] leading-tight font-extrabold tracking-tight lg:text-4xl">{category.title}</h1>
        <p className="text-[15px] text-mute lg:text-lg">{category.subtitle}</p>
        <p className="mr-auto hidden text-[15px] text-mute lg:block">בוחרים כרטיס, מוסיפים כמה מילים ושולחים למי שתבין.</p>
      </div>
      {children.map((c) => <Preview key={c.id} category={c} />)}
      {children.length > 0 && category.cardsTitle && <SectionTitle title={category.cardsTitle} />}
      <Filtered category={category} />
    </>
  )
}

function SectionTitle({ title, note }: { title: string; note?: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 pt-5 lg:pt-7">
      <h2 className="text-[22px] leading-tight font-bold lg:text-[28px]">{title}</h2>
      {note && <p className="text-[15px] text-mute lg:text-base">{note}</p>}
    </div>
  )
}

/** תת-קטגוריה עם כותרת משלה בתוך עמוד הקטגוריה הראשית. */
function Preview({ category }: { category: Category }) {
  const more = category.cards.length > PREVIEW
  return (
    <section aria-label={category.title} className="mb-4 border-b border-line pb-8 lg:mb-6 lg:pb-10">
      <SectionTitle title={category.title} note={category.subtitle} />
      <div className="mt-3 lg:mt-4">
        <Gallery cards={category.cards.slice(0, PREVIEW)} empty={null} />
      </div>
      {more && (
        <a
          {...linkProps({ name: 'category', id: category.id })}
          className="mx-auto mt-6 flex h-12 w-fit items-center rounded-full bg-ink px-7 font-semibold text-white"
        >
          לכל {category.cards.length} הכרטיסים
        </a>
      )}
    </section>
  )
}

function Filtered({ category }: { category: Category }) {
  const [filter, setFilter] = useState<string | null>(null)
  const filters = [
    { id: null, title: 'הכול', count: category.cards.length },
    ...category.subcategories.map((s) => ({ ...s, count: category.cards.filter((c) => c.subcategory === s.id).length })),
  ].filter((f) => f.count > 0)
  const cards = filter ? category.cards.filter((c) => c.subcategory === filter) : category.cards

  return (
    <section aria-label={category.cardsTitle ?? category.title} data-cards={category.id}>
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
    </section>
  )
}
