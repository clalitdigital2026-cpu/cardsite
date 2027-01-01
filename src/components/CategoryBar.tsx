import { topCategories } from '../content'
import { linkProps } from '../lib/router'

/** הסרגל הראשון: קטגוריה. */
export function CategoryBar({ active, onPick }: { active?: string; onPick: () => void }) {
  return (
    <nav aria-label="קטגוריה" className="-mx-4 border-b border-line sm:-mx-6 lg:-mx-10">
      <ul className="no-scrollbar flex gap-6 overflow-x-auto px-4 sm:px-6 lg:gap-8 lg:px-10">
        {topCategories.map((c) => {
          const on = c.id === active
          return (
            <li key={c.id} className="shrink-0">
              <a
                {...linkProps({ name: 'category', id: c.id })}
                onClickCapture={onPick}
                aria-current={on ? 'true' : undefined}
                className={`flex h-14 items-center border-b-[3px] text-2xl font-extrabold tracking-tight whitespace-nowrap transition-colors lg:h-16 lg:text-[28px] ${
                  on ? 'border-ink' : 'border-transparent text-mute hover:text-ink'
                }`}
              >
                {c.title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
