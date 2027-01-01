// דף HTML לכל כרטיס, כדי שקישור לכרטיס ייפתח ישירות בכל אחסון סטטי
// ויציג את הכרטיס הנכון בתצוגה המקדימה של וואטסאפ ופייסבוק.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'

const SITE = (process.env.SITE_URL ?? '').replace(/\/$/, '')
const BASE = process.env.BASE_PATH ?? '/'
const html = await readFile('dist/index.html', 'utf8')
const cards = JSON.parse(await readFile('public/cards/manifest.json', 'utf8'))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page({ title, description, image, path }) {
  const abs = (p) => `${SITE}${BASE}${p}`
  const meta = [
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${abs(image)}" />`,
    '<meta property="og:image:width" content="864" />',
    '<meta property="og:image:height" content="1080" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(SITE ? [`<meta property="og:url" content="${abs(path)}" />`, `<link rel="canonical" href="${abs(path)}" />`] : []),
  ].join('\n    ')
  return html
    .replace('<!--meta-->', meta)
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
}

async function write(path, opts) {
  await mkdir(`dist/${path}`, { recursive: true })
  await writeFile(`dist/${path}index.html`, page({ path, ...opts }))
}

const home = {
  title: 'In Your Face | יש דברים שעדיף לשלוח',
  description: 'בוחרים כרטיס, מוסיפים כמה מילים ושולחים למי שתבין.',
  image: `cards/og/${cards[0].id}.jpg`,
}
await write('', home)
await writeFile('dist/404.html', page({ path: '', ...home }))
await write('favorites/', home)
// עמוד לכל סגנון, ולכל קטגוריה ראשית עם התמונה של הסגנון הראשון שלה.
const metas = await Promise.all(
  (await readdir('src/content/categories')).map(async (d) => JSON.parse(await readFile(`src/content/categories/${d}/category.json`, 'utf8'))),
)
const pages = metas.flatMap((m) => {
  const first = cards.find((c) => c.category === m.id) ?? cards.find((c) => metas.find((x) => x.id === c.category)?.parent === m.id)
  return first ? [[m.id, first.id]] : []
})
for (const [id, card] of pages) await write(`${id}/`, { ...home, image: `cards/og/${card}.jpg` })
for (const c of cards)
  await write(`c/${c.id}/`, { title: `${c.text} | In Your Face`, description: home.description, image: `cards/og/${c.id}.jpg` })

if (!SITE) console.warn('SITE_URL לא הוגדר: תצוגה מקדימה של קישורים לא תציג תמונה. ראו .env.example')
console.log(`${cards.length + 2 + pages.length} pages written`)
