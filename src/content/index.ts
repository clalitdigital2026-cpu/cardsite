import type { Card, Category, CategoryMeta } from '../lib/types'

/**
 * קטגוריה חדשה = תיקייה חדשה תחת categories/ עם category.json ו-cards.ts.
 * אין צורך לגעת בשום קובץ אחר. קטגוריה בלי כרטיסים לא מוצגת.
 */
const metas = import.meta.glob<CategoryMeta>('./categories/*/category.json', { eager: true, import: 'default' })
const decks = import.meta.glob<Card[]>('./categories/*/cards.ts', { eager: true, import: 'default' })

export const categories: Category[] = Object.entries(metas)
  .map(([path, meta]) => ({ ...meta, cards: decks[path.replace('category.json', 'cards.ts')] ?? [] }))
  .filter((c, _, all) => c.cards.length > 0 || all.some((s) => s.parent === c.id && s.cards.length > 0))
  .sort((a, b) => a.order - b.order)

export const allCards: Card[] = categories.flatMap((c) => c.cards)

/** הסרגל הראשון. השאר הן סגנונות עיצוב של הקטגוריה הראשית שלהן, בסרגל השני. */
export const topCategories = categories.filter((c) => !c.parent)

/** סגנונות העיצוב של קטגוריה, לפי הסדר. קטגוריה עם כרטיסים משלה ובלי סגנונות לא צריכה סרגל שני. */
export const stylesOf = (id: string) => categories.filter((c) => c.parent === id)

/** כתובת של קטגוריה ראשית פותחת את הסגנון הראשון שלה. כתובת של סגנון פותחת אותו. */
export function resolveCategory(id?: string) {
  const c = categories.find((x) => x.id === id) ?? topCategories[0]
  const top = categories.find((x) => x.id === c.parent) ?? c
  return { top, shown: c.cards.length ? c : stylesOf(c.id)[0] }
}

const byId = new Map(allCards.map((c) => [c.id, c]))
export const getCard = (id: string) => byId.get(id)

const normalize = (s: string) =>
  s.toLowerCase().replace(/[\u0591-\u05C7]/g, '').replace(/["'״׳.,!?:;-]/g, ' ').replace(/\s+/g, ' ').trim()

const index = new Map(
  categories.flatMap((cat) =>
    cat.cards.map((c) => [
      c.id,
      normalize(
        [c.originalText, c.alt, ...c.tags, cat.title, categories.find((p) => p.id === cat.parent)?.title, cat.subcategories.find((s) => s.id === c.subcategory)?.title].join(' '),
      ),
    ]),
  ),
)

export function searchCards(query: string) {
  const words = normalize(query).split(' ').filter(Boolean)
  return allCards.filter((c) => words.every((w) => index.get(c.id)!.includes(w)))
}
