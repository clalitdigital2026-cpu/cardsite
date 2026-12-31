import type { Design } from '../engine'
import { C, base, block, diagonal, stripes, wavyChecks } from '../retro'

/** פסים, אלכסונים ומשבצות. */

export function d02(d: Design) {
  stripes(d, [[0, 400, C.navy, C.salmon], [400, 330, C.red, C.sky], [730, 380, C.navy, C.butter]], 18)
  base(d, C.navy)
  block(d, ['שתזכי', 'לשנה הבאה', 'בלי העצבים', 'של השנה', 'שעברה.'], { style: 'bubble', rot: -4, jitter: 0.05 })
}

export function d04(d: Design) {
  diagonal(d, [C.amber, C.black], 92, 32)
  base(d, C.black)
  block(d, ['מזל טוב', 'לרגל', 'הסרת', ['המפגע.', 1.2]], { lineW: 11, box: { y: 90, h: 950 } })
}

export function d08(d: Design) {
  stripes(d, [[0, 553, C.lilac, C.burgundy], [553, 553, C.burgundy, C.lilac]], 14)
  base(d, C.burgundy)
  block(d, ['עד שהמוות', 'יפריד ביניכם?', 'מזל שלא', 'חיכית.'], { style: 'cooper', lineW: 9, box: { y: 110, h: 920 } })
}

export function d13(d: Design) {
  // שורות של רשימה
  const cs = [C.mint, C.forest]
  for (let i = 0; i < 17; i++) d.rect(0, i * 65.1, 1080, 66, cs[i % 2])
  base(d, C.mint, 1106)
  block(d, [['לא רציתי להגיד', 0.8], ['לך אז,', 0.8], 'אבל עכשיו', 'יש לי', ['רשימה.', 1.3]], { color: C.paper, rot: -2, lineW: 9, lead: 0.58 })
}

export function d16(d: Design) {
  wavyChecks(d, C.red, C.salmon, 8, 1106)
  base(d, C.red, 1106)
  block(d, [['לפחות עכשיו', 0.9], ['את יודעת', 0.9], 'מה לא', 'להזמין', ['שוב.', 1.1]], { lineW: 9 })
}

export function d19(d: Design) {
  // חצי שמאל הוא ראי של חצי ימין
  const cs = [C.teal, C.lilac, C.navy, C.salmon, C.teal, C.lilac, C.navy]
  cs.forEach((c, i) => { const w = 540 - i * 80; d.rect(540 - w, 0, w * 2, 1106, c) })
  base(d, C.teal)
  block(d, [['מקווה שהוא', 0.85], ['ימצא מישהי', 0.85], ['בדיוק', 1.15], ['כמוהו.', 1.15]], { style: 'groovy', color: C.butter, box: { y: 100, h: 940 } })
}

export function d22(d: Design) {
  stripes(d, [[0, 370, C.blue, C.brown], [370, 370, C.orange, C.brown], [740, 370, C.pink, C.brown]], 12)
  base(d, C.brown)
  block(d, ['סוף סוף', 'השלט', 'שלך.', ['גם החיים.', 0.9]], { style: 'bubble', rot: 4, jitter: 0.03, color: C.cream })
}

export function d31(d: Design) {
  diagonal(d, [C.hot, C.cream, C.orange, C.burgundy], 80, -24)
  base(d, C.burgundy)
  block(d, [['מגיע לך', 0.8], ['יותר.', 1.6], ['ובינינו, הרף', 0.7], ['לא מאוד גבוה.', 0.7]], { lineW: 9, lead: 0.62, box: { y: 80, h: 980 } })
}

export function d33(d: Design) {
  stripes(d, [[0, 700, C.olive, C.lilac], [700, 410, C.burgundy, C.pink]], 15)
  base(d, C.burgundy)
  block(d, [['הלוואי שיכולת', 0.85], ['לראות את עצמך', 0.85], ['כמו שאני', 0.85], ['רואה אותך.', 0.85], ['היית מבינה', 0.85], ['איזה מטומטם', 1], ['הוא.', 1]], { style: 'cooper', box: { y: 70, h: 1000 }, lineW: 8 })
}

export function d36(d: Design) {
  wavyChecks(d, C.pink, C.orange, 6, 1106)
  base(d, C.pink)
  block(d, [['הלב שלך', 0.9], ['שבור.', 1.1], ['חוש ההומור שלך', 0.8], ['עדיין עובד.', 0.9], ['יש תקווה.', 1.1]], { lineW: 9 })
}
