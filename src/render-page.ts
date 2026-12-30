// דף פנימי ל-scripts/render-cards.mjs. לא נכלל ב-build.
import { allCards } from './content'
import { renderPng } from './lib/render'
import type { Personal } from './lib/types'

async function dataUrl(blob: Blob) {
  return new Promise<string>((r) => {
    const f = new FileReader()
    f.onload = () => r(f.result as string)
    f.readAsDataURL(blob)
  })
}

Object.assign(window, {
  cards: allCards,
  renderCard: async (id: string, personal?: Personal) =>
    dataUrl(await renderPng(allCards.find((c) => c.id === id)!, personal)),
})
