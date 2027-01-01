// בדיקות קצה לקצה על ה-build. שימוש: npm run build && npm run e2e
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import sharp from 'sharp'
import { preview } from 'vite'

const { chromium, devices } = createRequire(import.meta.url)('playwright')
await mkdir('shots', { recursive: true })
const server = await preview({ preview: { port: 4199 } })
const URL_ = 'http://localhost:4199'
const browser = await chromium.launch()
const errors = []
const check = async (name, fn) => {
  await fn()
  console.log('✓', name)
}
const open = async (opts, path = '/') => {
  const ctx = await browser.newContext({ locale: 'he-IL', acceptDownloads: true, ...opts })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(URL_ + path)
  return page
}
const tiles = (p) => p.locator('main li')
const ready = (p) => p.locator('canvas[data-ready=true]').waitFor()
const raw = (buf) => sharp(buf).removeAlpha().raw().toBuffer()
const canvasPng = async (p) =>
  Buffer.from((await p.locator('canvas').evaluate((c) => c.toDataURL('image/png'))).split(',')[1], 'base64')
const save = async (p) => {
  const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'הורדה' }).click()])
  return readFile(await d.path())
}

try {
  const desktop = await open({ viewport: { width: 1440, height: 900 } })
  await check('12 פרצופים, 12 טיפוגרפיים ו-37 מאוירים, 4 בשורה במחשב, 3 בטאבלט, 2 בטלפון, ביחס 4:5', async () => {
    await tiles(desktop).first().waitFor()
    assert.equal(await tiles(desktop).count(), 12 + 12 + 37)
    assert.deepEqual(await desktop.locator('main h1, main h2').allTextContents(), ['גירושין', 'פרצופים', 'מילים גדולות', 'הכרטיסים המאוירים'])
    for (const [w, cols] of [[1440, 4], [820, 3], [390, 2]]) {
      await desktop.setViewportSize({ width: w, height: 900 })
      const boxes = await tiles(desktop).evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top))
      assert.equal(boxes.filter((t) => Math.abs(t - boxes[0]) < 2).length, cols, `רוחב ${w}`)
      const overflow = await desktop.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      assert.ok(overflow <= 0, `גלישה לרוחב ב-${w}`)
    }
    const r = await desktop.locator('main li img').first().evaluate((i) => i.clientWidth / i.clientHeight)
    assert.ok(Math.abs(r - 0.8) < 0.01)
    await desktop.setViewportSize({ width: 1440, height: 900 })
    await desktop.waitForTimeout(500)
    await desktop.screenshot({ path: 'shots/desktop.png' })
  })

  await check('פילטרים', async () => {
    for (const [name, n] of [['מזל טוב, השתחררת', 10], ['בינינו, אף פעם', 10], ['החיים שאחרי', 9], ['אני אביא יין', 8], ['הכול', 37]]) {
      const b = desktop.getByRole('button', { name })
      await b.click()
      assert.ok((await b.textContent()).includes(String(n)))
      await desktop.waitForFunction((k) => document.querySelectorAll('[data-cards] li').length === k, n)
    }
  })

  await check('חיפוש', async () => {
    const s = desktop.getByRole('searchbox', { name: 'חיפוש כרטיסים' })
    await s.fill('שמפניה')
    await desktop.waitForFunction(() => { const n = document.querySelectorAll('main li').length; return n > 0 && n < 30 })
    await s.fill('קרוקודיל')
    await desktop.getByText('לא מצאנו').waitFor()
    await s.fill('')
    await desktop.waitForFunction(() => document.querySelectorAll('main li').length === 61)
  })

  await check('עמוד נפרד למילים גדולות, וסגירת כרטיס חוזרת אליו', async () => {
    await desktop.locator('section', { has: desktop.getByRole('heading', { name: 'מילים גדולות' }) }).getByRole('link', { name: 'לכל 37 הכרטיסים' }).click()
    await desktop.waitForFunction(() => document.querySelectorAll('main li').length === 37)
    assert.match(desktop.url(), /\/divorce-words\/$/)
    assert.equal(await desktop.evaluate(() => scrollY), 0, 'העמוד החדש לא מתחיל מלמעלה')
    await desktop.screenshot({ path: 'shots/words.png' })
    const p = await open({ viewport: { width: 390, height: 844 } }, '/c/divorce-words-05/')
    await ready(p)
    await p.keyboard.press('Escape')
    await p.getByRole('heading', { level: 1, name: 'מילים גדולות' }).waitFor()
    await p.screenshot({ path: 'shots/words-mobile.png' })
    await p.getByRole('link', { name: 'גירושין', exact: true }).first().click()
    await p.getByRole('heading', { name: 'הכרטיסים המאוירים' }).waitFor()
    await p.screenshot({ path: 'shots/home-mobile.png' })
    await p.context().close()
    await desktop.goBack()
    await desktop.waitForFunction(() => document.querySelectorAll('main li').length === 61)
  })

  await check('מועדפים נשמרים אחרי רענון', async () => {
    await tiles(desktop).nth(2).hover()
    await desktop.waitForTimeout(400)
    await desktop.screenshot({ path: 'shots/hover.png' })
    await tiles(desktop).nth(2).getByRole('button').click()
    await desktop.reload()
    await desktop.getByRole('link', { name: 'כרטיסים שאהבתי, 1' }).click()
    await desktop.waitForFunction(() => document.querySelectorAll('main li').length === 1)
  })

  await check('תפתיעו אותי, Escape וחזרה', async () => {
    await desktop.getByRole('button', { name: 'תפתיעו אותי' }).click()
    await ready(desktop)
    assert.match(desktop.url(), /\/c\/divorce-(pop-|words-)?\d\d\//)
    await desktop.keyboard.press('Escape')
    await desktop.waitForFunction(() => !document.querySelector('[role=dialog]'))
    assert.match(desktop.url(), /favorites/)
  })

  const ed = await open({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] }, '/c/divorce-08/')
  await check('עורך: הקובץ המיוצא זהה לתצוגה, 1080x1350, בכל 4 הגופנים', async () => {
    await ready(ed)
    await ed.waitForTimeout(400)
    const blank = await raw(await save(ed))
    const seen = []
    await ed.getByRole('textbox', { name: 'טקסט אישי' }).fill('לדנה,\nבאהבה ובהקלה גדולה.')
    for (const f of ['Heebo', 'Rubik', 'Frank Ruhl Libre', 'Amatic SC']) {
      await ed.getByRole('radio', { name: f }).click()
      await ed.waitForTimeout(500)
      const file = await save(ed)
      const m = await sharp(file).metadata()
      assert.deepEqual([m.format, m.width, m.height], ['png', 1080, 1350])
      const px = await raw(file)
      assert.ok(px.equals(await raw(await canvasPng(ed))), `${f}: הקובץ שונה מהתצוגה`)
      assert.ok(!px.equals(blank), `${f}: ההקדשה חסרה`)
      assert.ok(!seen.some((s) => s.equals(px)), `${f}: הגופן לא השתנה`)
      seen.push(px)
    }
    await ed.screenshot({ path: 'shots/editor-desktop.png' })
    const before = await canvasPng(ed)
    await ed.getByRole('radio', { name: 'צבע 2' }).click()
    await ed.waitForTimeout(100)
    const colored = await canvasPng(ed)
    assert.ok(!before.equals(colored), 'צבע')
    await ed.getByRole('slider').fill('1.4')
    await ed.waitForTimeout(100)
    assert.ok(!colored.equals(await canvasPng(ed)), 'גודל')
    await ed.getByRole('button', { name: 'למחוק הכול' }).click()
    await ed.waitForTimeout(400)
    assert.ok((await raw(await save(ed))).equals(blank), 'מחיקה')
  })

  await check('העתקת קישור, וואטסאפ במחשב מעתיק תמונה ללוח', async () => {
    await ed.getByRole('button', { name: 'העתקת קישור' }).click()
    await ed.getByText('הקישור לכרטיס המקורי הועתק').waitFor()
    assert.equal(await ed.evaluate(() => navigator.clipboard.readText()), `${URL_}/c/divorce-08/`)
    await ed.evaluate(() => { window.open = (u) => ((window.opened = u), null) })
    await ed.getByRole('button', { name: 'יאללה, לשלוח!' }).click()
    await ed.getByText('התמונה הועתקה').waitFor()
    assert.equal(await ed.evaluate(() => window.opened), 'https://web.whatsapp.com/')
    assert.deepEqual(await ed.evaluate(async () => (await navigator.clipboard.read())[0].types), ['image/png'])
  })

  await check('בכל הכרטיסים הקדשה ארוכה נשארת בתוך האזור שלה', async () => {
    const cards = JSON.parse(await readFile('public/cards/manifest.json', 'utf8'))
    const long = 'את יודעת שאני לא אומרת את זה הרבה, אבל הפעם זה מגיע לך: את חזקה, מצחיקה, ויש לך טעם מצוין בחברות. '.repeat(3).slice(0, 220)
    const areas = await loadAreas()
    const work = async (list) => {
      const p = await open({ viewport: { width: 1200, height: 900 } }, '/')
      for (const { id } of list) {
        await p.goto(`${URL_}/c/${id}/`)
        await ready(p)
        await p.waitForTimeout(120)
        const a = await raw(await canvasPng(p))
        await p.getByRole('textbox', { name: 'טקסט אישי' }).fill(long)
        await p.waitForTimeout(150)
        const png = await canvasPng(p)
        const b = await raw(png)
        await sharp(png).resize(540).jpeg().toFile(`shots/long-${id}.jpg`)
        let [x0, y0, x1, y1] = [1e9, 1e9, 0, 0]
        for (let i = 0; i < a.length; i += 3)
          if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) {
            const x = (i / 3) % 1080, y = Math.floor(i / 3 / 1080)
            x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
          }
        const r = areas[id], pad = r.rotate ? 34 : 8
        assert.ok(x1 > 0, `${id}: ההקדשה לא מופיעה`)
        assert.ok(x0 >= r.x - pad && x1 <= r.x + r.width + pad && y0 >= r.y - pad && y1 <= r.y + r.height + pad, `${id}: ${[x0, y0, x1, y1]}`)
      }
      await p.context().close()
    }
    await Promise.all([0, 1, 2, 3].map((k) => work(cards.filter((_, i) => i % 4 === k))))
  })

  await check('טלפון: מגלריה לשליחה בתפריט השיתוף, עם קובץ PNG', async () => {
    const m = await open({ ...devices['iPhone 14'], defaultBrowserType: undefined })
    await m.evaluate(() => {
      navigator.canShare = (d) => !!d?.files?.length
      navigator.share = async (d) => { window.shared = d.files.map((f) => [f.name, f.type, f.size]) }
    })
    await tiles(m).first().waitFor()
    await m.waitForTimeout(600)
    await m.screenshot({ path: 'shots/mobile.png' })
    await tiles(m).nth(3).getByRole('link').tap()
    await ready(m)
    await m.waitForTimeout(400)
    await m.screenshot({ path: 'shots/editor-mobile.png' })
    await m.getByRole('textbox', { name: 'טקסט אישי' }).fill('סוף סוף אפשר לראות את הסלון.')
    await m.waitForTimeout(500)
    await m.getByRole('button', { name: 'יאללה, לשלוח!' }).tap()
    await m.getByText('יצא לדרך').waitFor()
    const [[name, type, size]] = await m.evaluate(() => window.shared)
    assert.equal(name, 'in-your-face-divorce-pop-04.png')
    assert.equal(type, 'image/png')
    assert.ok(size > 200_000)
    const overflow = await m.evaluate(() => { const d = document.querySelector('[role=dialog]'); return d.scrollWidth - d.clientWidth })
    assert.ok(overflow <= 0)
    await m.locator('[role=dialog]').evaluate((d) => d.scrollTo(0, 9999))
    await m.waitForTimeout(200)
    await m.screenshot({ path: 'shots/editor-mobile-filled.png' })
  })
  assert.deepEqual(errors, [])
  console.log('הכול עבר')
} finally {
  await browser.close()
  await server.close()
}

async function loadAreas() {
  const { createServer } = await import('vite')
  const s = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  const { allCards } = await s.ssrLoadModule('/src/content/index.ts')
  await s.close()
  return Object.fromEntries(allCards.map((c) => [c.id, c.personalTextArea]))
}
