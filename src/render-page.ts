// דף פנימי ל-scripts/render-cards.mjs. לא נכלל ב-build.
import { drawDesign } from '../design'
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
  drawDesign,
  cards: allCards,
  renderCard: async (id: string, personal?: Personal) =>
    dataUrl(await renderPng(allCards.find((c) => c.id === id)!, personal)),
})
