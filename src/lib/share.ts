import type { Card } from './types'
import { cardLink } from './urls'

export type Outcome = 'shared' | 'cancelled' | 'retry' | 'copied-image' | 'downloaded' | 'copied-link' | 'failed'

export const isTouch = () => matchMedia('(pointer: coarse)').matches
export const toFile = (blob: Blob, card: Card) => new File([blob], `in-your-face-${card.id}.png`, { type: 'image/png' })

export function canShareFiles() {
  try {
    return !!navigator.canShare?.({ files: [new File([new Uint8Array(1)], 'a.png', { type: 'image/png' })] })
  } catch {
    return false
  }
}

/** תפריט השיתוף של המכשיר, עם התמונה עצמה. חייב להיקרא ישירות מלחיצה (דרישה של Safari). */
export async function nativeShare(blob: Blob, card: Card): Promise<Outcome> {
  try {
    await navigator.share({ files: [toFile(blob, card)] })
    return 'shared'
  } catch (e) {
    const name = (e as DOMException).name
    if (name === 'AbortError') return 'cancelled'
    if (name === 'NotAllowedError') return 'retry'
    return download(blob, card)
  }
}

export function download(blob: Blob, card: Card): Outcome {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `in-your-face-${card.id}.png`
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  return 'downloaded'
}

/**
 * וואטסאפ לא מאפשר לאתר לצרף תמונה דרך קישור. בטלפון התמונה עוברת בתפריט השיתוף,
 * ובמחשב היא מועתקת ללוח ו-WhatsApp Web נפתח, מוכן להדבקה.
 */
export async function shareWhatsApp(blob: Blob, card: Card): Promise<Outcome> {
  if (isTouch()) {
    if (canShareFiles()) return nativeShare(blob, card)
    download(blob, card)
    window.open('https://wa.me/', '_blank', 'noopener')
    return 'downloaded'
  }
  let outcome: Outcome = 'copied-image'
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
  } catch {
    outcome = download(blob, card)
  }
  window.open('https://web.whatsapp.com/', '_blank', 'noopener')
  return outcome
}

export async function copyLink(card: Card): Promise<Outcome> {
  const link = cardLink(card)
  try {
    await navigator.clipboard.writeText(link)
    return 'copied-link'
  } catch {
    const t = document.createElement('textarea')
    t.value = link
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.append(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    return ok ? 'copied-link' : 'failed'
  }
}
