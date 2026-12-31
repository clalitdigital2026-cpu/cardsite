import { Design, H, W, loadFonts } from './engine'

type Draw = (d: Design) => void
const modules = import.meta.glob<Record<string, Draw>>('./*/*.ts', { eager: true })

/** divorce-words/free.ts, d07 -> divorce-words-07 */
const designs = new Map<string, Draw>(
  Object.entries(modules).flatMap(([path, m]) =>
    Object.entries(m).map(([name, fn]) => [`${path.split('/')[1]}-${name.slice(1)}`, fn] as const),
  ),
)

let ready: Promise<void> | undefined

/** מצייר את העיצוב של הכרטיס, בלי הקדשה ובלי לוגו. מחזיר גם את הטקסט שנכתב בפועל. */
export async function drawDesign(id: string) {
  const fn = designs.get(id)
  if (!fn) return null
  await (ready ??= loadFonts())
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const d = new Design(canvas.getContext('2d')!)
  fn(d)
  return { url: canvas.toDataURL('image/png'), text: d.said.join(' ') }
}
