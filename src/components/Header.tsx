import { Heart, Search, Shuffle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { topCategories } from '../content'
import { useFavorites } from '../lib/favorites'
import { linkProps } from '../lib/router'
import { Logo } from './Logo'

interface Props {
  query: string
  onQuery: (q: string) => void
  onSurprise: () => void
  activeCategory?: string
  favoritesActive: boolean
  blinkKey?: string
}

const iconBtn = 'relative grid h-11 min-w-11 place-items-center rounded-full transition-colors hover:bg-neutral-100'

export function Header({ query, onQuery, onSurprise, activeCategory, favoritesActive, blinkKey }: Props) {
  const favorites = useFavorites()
  const [open, setOpen] = useState(false)
  const mobileInput = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) mobileInput.current?.focus()
  }, [open])

  const field = (mobile: boolean) => (
    <label className="flex h-11 w-full items-center gap-2 rounded-full border border-line px-4 transition-colors focus-within:border-ink">
      <Search size={18} className="shrink-0 text-mute" aria-hidden />
      <input
        ref={mobile ? mobileInput : undefined}
        type="search"
        enterKeyHint="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="יין, עורך דין, שמפניה..."
        aria-label="חיפוש כרטיסים"
        className="w-full bg-transparent text-base outline-none placeholder:text-mute lg:text-[15px] [&::-webkit-search-cancel-button]:hidden"
      />
      {(query || mobile) && (
        <button
          type="button"
          aria-label="לנקות חיפוש"
          onClick={() => {
            onQuery('')
            if (mobile) setOpen(false)
          }}
          className="-ml-2 grid size-8 shrink-0 place-items-center rounded-full hover:bg-neutral-100"
        >
          <X size={16} />
        </button>
      )}
    </label>
  )

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-2 px-4 sm:px-6 lg:h-[76px] lg:gap-8 lg:px-10">
        <a
          {...linkProps({ name: 'category' })}
          onClickCapture={() => onQuery('')}
          className="shrink-0"
          aria-label="In Your Face, לעמוד הראשי"
        >
          <Logo blinkKey={blinkKey} className="h-11 w-auto overflow-visible lg:h-[52px]" />
        </a>

        <nav aria-label="קטגוריות" className="hidden gap-6 lg:flex">
          {topCategories.map((c) => (
            <CategoryLink key={c.id} id={c.id} title={c.title} active={c.id === activeCategory} />
          ))}
        </nav>

        <div className="hidden max-w-md flex-1 lg:mx-auto lg:block">{field(false)}</div>

        <div className="mr-auto flex items-center lg:mr-0 lg:gap-2">
          <button type="button" className={`${iconBtn} lg:hidden`} aria-label="חיפוש" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <Search size={21} />
          </button>
          <button
            type="button"
            onClick={onSurprise}
            className={`${iconBtn} grid-flow-col gap-2 px-2.5 text-[15px] font-medium sm:px-4 lg:border lg:border-ink`}
          >
            <Shuffle size={19} aria-hidden />
            <span className="max-sm:sr-only">תפתיעו אותי</span>
          </button>
          <a
            {...linkProps({ name: 'favorites' })}
            aria-current={favoritesActive ? 'page' : undefined}
            aria-label={`כרטיסים שאהבתי, ${favorites.length}`}
            title="כרטיסים שאהבתי"
            className={iconBtn}
          >
            <Heart size={21} fill={favoritesActive ? 'currentColor' : 'none'} />
            {favorites.length > 0 && (
              <span className="absolute top-0.5 left-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[11px] font-bold">
                {favorites.length}
              </span>
            )}
          </a>
        </div>
      </div>
      {open && <div className="px-4 pb-3 sm:px-6 lg:hidden">{field(true)}</div>}
      {topCategories.length > 1 && (
        <nav aria-label="קטגוריות" className="no-scrollbar flex gap-5 overflow-x-auto px-4 sm:px-6 lg:hidden">
          {topCategories.map((c) => (
            <CategoryLink key={c.id} id={c.id} title={c.title} active={c.id === activeCategory} />
          ))}
        </nav>
      )}
    </header>
  )
}

function CategoryLink({ id, title, active }: { id: string; title: string; active: boolean }) {
  return (
    <a
      {...linkProps({ name: 'category', id })}
      aria-current={active ? 'page' : undefined}
      className={`border-b-2 py-2 text-[15px] whitespace-nowrap transition-colors ${
        active ? 'border-ink font-semibold' : 'border-transparent text-mute hover:text-ink'
      }`}
    >
      {title}
    </a>
  )
}
