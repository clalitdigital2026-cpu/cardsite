// מצייר את העיצובים מתוך design/ ואז מרנדר את תמונות הגלריה ותמונות השיתוף מתוך אותו קוד שמצייר את הכרטיסים באתר.
// שימוש: npm run cards            (כל הכרטיסים)
//        npm run cards -- divorce-07  (כרטיסים מסוימים)
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import sharp from 'sharp'
import { createServer } from 'vite'

const { chromium } = createRequire(import.meta.url)('playwright')
const only = process.argv.slice(2)
const out = 'public/cards'
for (const d of ['art', 'thumbs', 'og']) await mkdir(`${out}/${d}`, { recursive: true })

const server = await createServer({ server: { port: 5199 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.error(e))
  await page.goto('http://localhost:5199/render.html')
  await page.waitForFunction(() => window.renderCard)
  const cards = await page.evaluate(() => window.cards.map((c) => ({ id: c.id, text: c.originalText, alt: c.alt, category: c.category })))
  for (const { id, text } of cards) {
    if (only.length && !only.includes(id)) continue
    // כרטיס בלי פונקציה ב-design/ משתמש בתמונה שכבר נמצאת ב-art/.
    const art = await page.evaluate((i) => window.drawDesign(i), id)
    if (art) {
      if (art.text !== text) throw new Error(`${id}: העיצוב כתב "${art.text}" במקום "${text}"`)
      await sharp(Buffer.from(art.url.split(',')[1], 'base64')).webp({ quality: 92, smartSubsample: true }).toFile(`${out}/art/${id}.webp`)
      // שרת הפיתוח מגלה קובץ חדש ב-public רק אחרי רגע.
      await page.waitForFunction(async (i) => (await fetch(`/cards/art/${i}.webp`)).headers.get('content-type')?.startsWith('image/'), id)
    }
    const url = await page.evaluate((i) => window.renderCard(i), id)
    const png = Buffer.from(url.split(',')[1], 'base64')
    await Promise.all([
      sharp(png).resize(400).webp({ quality: 82 }).toFile(`${out}/thumbs/${id}-400.webp`),
      sharp(png).resize(800).webp({ quality: 82 }).toFile(`${out}/thumbs/${id}-800.webp`),
      sharp(png).resize(864).jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/og/${id}.jpg`),
    ])
  }
  // מוחק תמונות של כרטיסים שהוסרו.
  const ids = new Set(cards.map((c) => c.id))
  for (const d of ['thumbs', 'og'])
    for (const f of await readdir(`${out}/${d}`))
      if (!ids.has(f.replace(/(-\d+)?\.(webp|jpg)$/, d === 'thumbs' ? '' : '$1'))) await rm(`${out}/${d}/${f}`)
  await writeFile(`${out}/manifest.json`, JSON.stringify(cards, null, 1))
  console.log(`${only.length || cards.length} cards rendered`)
} finally {
  await browser.close()
  await server.close()
}
