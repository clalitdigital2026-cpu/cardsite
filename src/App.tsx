import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CategoryBar } from './components/CategoryBar'
import { CategoryPage } from './components/CategoryPage'
import { Editor } from './components/Editor'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { allCards, categories, getCard, resolveCategory, searchCards } from './content'
import { useFavorites } from './lib/favorites'
import { goBack, linkProps, navigate, useRoute } from './lib/router'
import type { Card } from './lib/types'
import type { Route } from './lib/urls'

const BRAND = 'In Your Face'

export function App() {
  const route = useRoute()
  const favorites = useFavorites()
  const [query, setQuery] = useState('')
  const lastRandom = useRef('')

  // העורך נפתח מעל הגלריה, והיא נשארת מאחוריו באותו מקום.
  const [background, setBackground] = useState<Route>(
    route.name === 'card' ? { name: 'category', id: getCard(route.id)?.category } : route,
  )
  if (route.name !== 'card' && route !== background) setBackground(route)

  const card = route.name === 'card' ? getCard(route.id) : undefined
  const missing =
    (route.name === 'card' && !card) ||
    (route.name === 'category' && !!route.id && !categories.some((c) => c.id === route.id))
  const category = background.name === 'category' ? resolveCategory(background.id) : undefined

  useEffect(() => {
    document.title = card
      ? `${card.originalText} | ${BRAND}`
      : route.name === 'favorites'
        ? `כרטיסים שאהבתי | ${BRAND}`
        : `${category ? [...new Set([category.top.title, category.shown.title])].join(', ') : 'כרטיסים'} | ${BRAND}`
  }, [card, route, category?.shown.id])

  const search = (q: string) => {
    setQuery(q)
    if (q && background.name !== 'category') navigate({ name: 'category' }, { replace: true })
    if (q) window.scrollTo({ top: 0 })
  }

  const surprise = () => {
    const pool = allCards.filter((c) => c.id !== lastRandom.current)
    const pick = pool[Math.floor(Math.random() * pool.length)]
    lastRandom.current = pick.id
    navigate({ name: 'card', id: pick.id })
  }

  const close = useCallback(() => goBack(background), [background])
  const results = query.trim() ? searchCards(query) : null

  return (
    <MotionConfig reducedMotion="user">
      <div inert={!!card}>
        <Header
          query={query}
          onQuery={search}
          onSurprise={surprise}
          favoritesActive={background.name === 'favorites'}
          blinkKey={card?.id}
        />
        <main className="mx-auto min-h-[70dvh] max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-10">
          <CategoryBar active={results || missing ? undefined : category?.top.id} onPick={() => setQuery('')} />
          {missing ? (
            <div className="py-24 text-center">
              <h1 className="text-3xl font-extrabold">העמוד הזה עזב אותנו.</h1>
              <p className="mt-2 mb-6 text-mute">בלי הסבר, בלי פתק. מוכר?</p>
              <a {...linkProps({ name: 'category' })} className="inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white">
                לכל הכרטיסים
              </a>
            </div>
          ) : results ? (
            <>
              <Title text={`"${query.trim()}"`} note={results.length === 1 ? 'כרטיס אחד. אבל איזה.' : results.length ? `${results.length} כרטיסים` : ''} />
              <Gallery cards={results} empty="לא מצאנו. אולי זה עדיין רגיש מדי." />
            </>
          ) : background.name === 'favorites' ? (
            <>
              <Title text="כרטיסים שאהבתי" note={favorites.length ? 'שמורים כאן, במכשיר הזה.' : ''} />
              <Gallery
                cards={favorites.map(getCard).filter((c): c is Card => !!c)}
                empty={
                  <>
                    <p>עוד לא התאהבת באף כרטיס. לא נורא, גם זה קורה.</p>
                    <a {...linkProps({ name: 'category' })} className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-base font-semibold text-white">
                      לכל הכרטיסים
                    </a>
                  </>
                }
              />
            </>
          ) : (
            category && <CategoryPage key={category.top.id} {...category} />
          )}
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-8 sm:px-6 lg:px-10">
            <p className="text-lg font-bold">יש דברים שעדיף לשלוח.</p>
            <p className="text-[15px] text-mute lg:mr-auto">בוחרים כרטיס, מוסיפים כמה מילים ושולחים למי שתבין.</p>
          </div>
        </footer>
      </div>
      <AnimatePresence>{card && <Editor key={card.id} card={card} onClose={close} />}</AnimatePresence>
    </MotionConfig>
  )
}

function Title({ text, note }: { text: string; note: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 pt-4 pb-4 lg:pt-6">
      <h1 className="text-[28px] leading-tight font-extrabold tracking-tight lg:text-4xl">{text}</h1>
      <p className="text-[15px] text-mute lg:text-lg">{note}</p>
    </div>
  )
}
