import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { allCards, categories, resolveCategory, searchCards, stylesOf, topCategories } from '../src/content'
import { CARD_H, CARD_W } from '../src/lib/types'

// המשפטים כפי שנמסרו בבריף. לא משנים כאן כדי לגרום לבדיקה לעבור.
const BRIEF = `מזל טוב! מעכשיו הוא בעיה של מישהי אחרת.
שתזכי לשנה הבאה בלי העצבים של השנה שעברה.
ברכות לרגל שחרורך המוקדם.
מזל טוב לרגל הסרת המפגע.
גט שמח!
מזל טוב על הירידה במשקל. כמה הוא שקל?
סוף סוף סיבה טובה לפתוח שמפניה.
עד שהמוות יפריד ביניכם? מזל שלא חיכית.
מזל טוב לרגל החזרה לשוק. אנחנו מתנצלות מראש על מצב השוק.
ברוכה הבאה לחיים שאחרי ה״בסדר, מה שתגיד״.
בינינו, אף פעם לא עפתי עליו.
עכשיו כשמותר להגיד את זה... מה לעזאזל חשבת?
לא רציתי להגיד לך אז, אבל עכשיו יש לי רשימה.
תארי לך לקבל מישהי כמוך ולפשל. איזה אידיוט.
הפסד שלו. וחתיכת הפסד.
לפחות עכשיו את יודעת מה לא להזמין שוב.
מאחלת לו בדיוק את מה שמגיע לו.
הוא היה שיעור לחיים. שיעור קצת ארוך מדי.
מקווה שהוא ימצא מישהי בדיוק כמוהו.
גם לטעות יש תאריך תפוגה.
חצי ארון. מיטה שלמה. אפס תלונות.
סוף סוף השלט שלך. גם החיים.
רווקה עם ניסיון. לא מקבלת מתלמדים.
פעם חיכית שהוא ישתנה. עכשיו את מחכה לשליח מוולט. שדרוג משמעותי.
מעכשיו את יכולה לעשות מה שבא לך, בלי לשמוע כמה זה עלה.
מי אמר שאי אפשר לחזור בתשובה על בחירת בן זוג?
לא כל סיפור אהבה נגמר בחתונה. חלקם נגמרים אצל עורך דין.
פעם שנייה גלידה. לא בהכרח חתונה.
נישואים זה לא לכולם. גם הוא לא.
את לא מתחילה מאפס. את מתחילה עם הרבה פחות בולשיט.
מגיע לך יותר. ובינינו, הרף לא מאוד גבוה.
מותר לך להתגעגע אליו. רק אל תעשי עם זה שטויות.
הלוואי שיכולת לראות את עצמך כמו שאני רואה אותך. היית מבינה איזה מטומטם הוא.
אני מצטערת שהאיש שאיתו דמיינת את העתיד הפך לאיש שאת צריכה להתאושש ממנו.
מותר לך לבכות עליו. אבל לא עם מסקרה יקרה.
הלב שלך שבור. חוש ההומור שלך עדיין עובד. יש תקווה.
את תעברי את זה. אני אביא יין.`.split('\n')

// design/<קטגוריה>/*.ts, פונקציה dNN לכל כרטיס
const designs = readdirSync('design', { withFileTypes: true })
  .filter((d) => d.isDirectory() && !['fonts', 'photos'].includes(d.name))
  .flatMap((d) => readdirSync(`design/${d.name}`).flatMap((f) =>
    [...readFileSync(`design/${d.name}/${f}`, 'utf8').matchAll(/export function (d\d+)/g)].map((m) => `${d.name}:${m[1]}`)))

const sets = ['divorce-pop', 'divorce-words', 'divorce-art'].map((id) => categories.find((c) => c.id === id)!)

test.each(sets.map((s) => [s.id, s] as const))('%s: כל 37 המשפטים קיימים, מדויקים ולפי הסדר', (_, s) => {
  expect(s.cards.map((c) => c.originalText)).toEqual(BRIEF)
})

test.each(sets.map((s) => [s.id, s] as const))('%s: חלוקה לתת-קטגוריות 10, 10, 9, 8', (_, cat) => {
  expect(cat.subcategories.map((s) => cat.cards.filter((c) => c.subcategory === s.id).length)).toEqual([10, 10, 9, 8])
})

test('מזהים ייחודיים', () => {
  expect(new Set(allCards.map((c) => c.id)).size).toBe(allCards.length)
})

test.each(allCards.map((c) => [c.id, c] as const))('%s: הטקסט המעוצב, האיור והאזור האישי תקינים', (_, c) => {
  // כרטיס בלי typography מצויר ב-design/, ושם npm run cards משווה את הטקסט למקור.
  if (c.typography.length) expect(c.typography.flatMap((b) => b.lines.map((l) => l.text)).join(' ')).toBe(c.originalText)
  else expect(designs, `אין עיצוב ל-${c.id}`).toContain(`${c.category}:d${c.id.slice(-2)}`)
  expect(c.textPosition).toHaveLength(c.typography.length)
  expect(existsSync(`public/cards/art/${c.image}`)).toBe(true)
  for (const f of [`thumbs/${c.id}-400.webp`, `thumbs/${c.id}-800.webp`, `og/${c.id}.jpg`])
    expect(existsSync(`public/cards/${f}`), `${f} חסר, להריץ npm run cards`).toBe(true)
  const a = c.personalTextArea
  expect(a.x).toBeGreaterThanOrEqual(0)
  expect(a.x + a.width).toBeLessThanOrEqual(CARD_W)
  expect(a.y).toBeGreaterThan(CARD_H / 2)
  expect(a.y + a.height).toBeLessThanOrEqual(c.logo?.y ?? 1290)
  expect(a.colors.length).toBeGreaterThanOrEqual(4)
  expect(new Set(a.colors).size).toBe(a.colors.length)
})

test('כתובות ישנות וחדשות נפתחות על הסגנון הנכון', () => {
  expect(stylesOf('divorce').map((s) => s.id)).toEqual(['divorce-pop', 'divorce-words', 'divorce-art'])
  for (const [url, shown] of [[undefined, 'divorce-pop'], ['divorce', 'divorce-pop'], ['divorce-words', 'divorce-words'], ['divorce-art', 'divorce-art']])
    expect(resolveCategory(url)).toMatchObject({ top: { id: 'divorce' }, shown: { id: shown } })
})

test('כל parent מצביע על קטגוריה ראשית קיימת', () => {
  for (const c of categories) if (c.parent) expect(topCategories.map((t) => t.id)).toContain(c.parent)
})

test('חיפוש לפי טקסט, תגית וגרשיים', () => {
  expect(searchCards('יין').map((c) => c.id)).toContain('divorce-37')
  expect(searchCards('שמפניה').map((c) => c.id)).toContain('divorce-07')
  expect(searchCards('בסדר מה שתגיד').map((c) => c.id)).toEqual(['divorce-pop-10', 'divorce-words-10', 'divorce-10'])
  expect(searchCards('קרוקודיל')).toEqual([])
})
