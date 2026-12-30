import type { FontKey, PersonalFontKey } from './types'
import '@fontsource-variable/heebo'
import '@fontsource-variable/rubik'
import '@fontsource-variable/frank-ruhl-libre'
import '@fontsource/amatic-sc/700.css'
import '@fontsource/karantina/700.css'
import '@fontsource/secular-one'
import '@fontsource/suez-one'
import '@fontsource/bellefair'
import '@fontsource/playpen-sans-hebrew/hebrew-700.css'
import '@fontsource/gveret-levin'
import '@fontsource/rubik-bubbles'

export const FONTS: Record<FontKey, { family: string; weight: number }> = {
  heebo: { family: 'Heebo Variable', weight: 500 },
  rubik: { family: 'Rubik Variable', weight: 500 },
  frank: { family: 'Frank Ruhl Libre Variable', weight: 500 },
  amatic: { family: 'Amatic SC', weight: 700 },
  karantina: { family: 'Karantina', weight: 700 },
  secular: { family: 'Secular One', weight: 400 },
  suez: { family: 'Suez One', weight: 400 },
  bellefair: { family: 'Bellefair', weight: 400 },
  playpen: { family: 'Playpen Sans Hebrew', weight: 700 },
  gveret: { family: 'Gveret Levin', weight: 400 },
  bubbles: { family: 'Rubik Bubbles', weight: 400 },
}

/** optical: מאזן בין גופנים שנראים קטנים או גדולים באותו גודל. */
export const PERSONAL_FONTS: { key: PersonalFontKey; label: string; optical: number }[] = [
  { key: 'heebo', label: 'Heebo', optical: 1 },
  { key: 'rubik', label: 'Rubik', optical: 0.98 },
  { key: 'frank', label: 'Frank Ruhl Libre', optical: 1.08 },
  { key: 'amatic', label: 'Amatic SC', optical: 1.4 },
]

export function fontString(key: FontKey, size: number, weight?: number) {
  const f = FONTS[key]
  return `${weight ?? f.weight} ${size}px "${f.family}", "Heebo Variable", sans-serif`
}

const SAMPLE = 'אבגדךםןףץ ״,.?! 0123 Aa'
const pending = new Map<string, Promise<unknown>>()

/** טוען גופן במלואו. בלי זה קנבס מצייר בשקט בגופן ברירת מחדל. */
export function loadFont(key: FontKey, weight?: number) {
  const spec = fontString(key, 40, weight).split(',')[0]
  let p = pending.get(spec)
  if (!p) {
    p = document.fonts.load(spec, SAMPLE).catch((e) => {
      pending.delete(spec)
      throw e
    })
    pending.set(spec, p)
  }
  return p
}
