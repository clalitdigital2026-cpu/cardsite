import type { Design } from '../engine'
import { C, arches, base, blobs, block, ribbon, swirl, waves } from '../retro'

/** סרטים זורמים, גלים, קשתות ומערבולות. */

export function d03(d: Design) {
  d.bg(C.amber)
  ribbon(d, [[-120, 250], [240, 130], [520, 420], [250, 720], [420, 980], [800, 860], [820, 440], [1200, 200]], [C.brown, C.red, C.salmon], 92)
  block(d, ['ברכות', 'לרגל', 'שחרורך', 'המוקדם.'], { rot: -4 })
}

export function d05(d: Design) {
  swirl(d, 540, 560, [C.orange, C.pink, C.amber, C.burgundy, C.salmon], 25, 0.9)
  base(d, C.burgundy, 1120)
  block(d, [['גט', 1.5], 'שמח!'], { box: { y: 120, h: 900 }, lineW: 9, rot: -3, lead: 0.55 })
}

export function d07(d: Design) {
  d.bg(C.forest)
  ribbon(d, [[1200, 120], [820, 140], [760, 420], [380, 380], [180, 640], [420, 960], [820, 900], [1200, 1010]], [C.salmon, C.mustard, C.cream], 86)
  block(d, ['סוף סוף', 'סיבה טובה', 'לפתוח', 'שמפניה.'], { style: 'cooper', color: C.paper })
}

export function d10(d: Design) {
  d.bg(C.sky)
  arches(d, 540, 640, [C.navy, C.blue, C.cream, C.pink, C.red], 112, 1106)
  base(d, C.navy)
  block(d, ['ברוכה הבאה', 'לחיים שאחרי', 'ה״בסדר,', 'מה שתגיד״.'], { box: { y: 100, h: 940 }, lead: 0.58 })
}

export function d11(d: Design) {
  d.bg(C.blue)
  ribbon(d, [[330, -150], [300, 200], [760, 330], [800, 640], [360, 700], [280, 960], [620, 1010], [1220, 820]], [C.navy, C.red, C.butter], 96)
  block(d, ['בינינו,', 'אף פעם', 'לא עפתי', 'עליו.'], { style: 'bubble', rot: 3, jitter: 0.06 })
}

export function d12(d: Design) {
  d.bg(C.black)
  waves(d, 60, [C.burgundy, C.black, C.pink, C.black, C.salmon, C.black, C.burgundy, C.black], 135, 60, 760, 0.8)
  base(d, C.black, 1180)
  block(d, [['עכשיו כשמותר', 0.8], ['להגיד את זה...', 0.8], 'מה לעזאזל', ['חשבת?', 1.35]], { color: C.paper })
}

export function d15(d: Design) {
  d.bg(C.lilac)
  ribbon(d, [[-140, 900], [200, 960], [330, 640], [180, 330], [470, 130], [800, 330], [740, 760], [1220, 960]], [C.burgundy, C.orange, C.forest], 100)
  block(d, [['הפסד שלו.', 0.8], 'וחתיכת', ['הפסד.', 1.2]], { rot: -3, box: { y: 130, h: 880 }, lineW: 8 })
}

export function d17(d: Design) {
  d.bg(C.teal)
  blobs(d, 540, 560, [C.mint, C.teal, C.amber, C.teal, C.salmon, C.burgundy], 640, 100, 6, 0.09)
  base(d, C.teal, 1130)
  block(d, ['מאחלת לו', 'בדיוק', 'את מה', 'שמגיע לו.'], { style: 'cooper' })
}

export function d18(d: Design) {
  d.bg(C.salmon)
  // סרט אחד ארוך מדי, שלא נגמר
  ribbon(d, [[1220, 90], [860, 90], [200, 110], [170, 330], [560, 350], [900, 370], [900, 600], [540, 610], [180, 630], [180, 860], [540, 870], [1220, 890]], [C.black, C.olive, C.cream], 50)
  block(d, ['הוא היה', 'שיעור לחיים.', 'שיעור קצת', 'ארוך מדי.'], { box: { y: 90, h: 950 } })
}

export function d23(d: Design) {
  swirl(d, 200, 1000, [C.red, C.cream, C.blue, C.cream], 28, -0.7)
  base(d, C.red)
  block(d, [['רווקה', 1.35], 'עם ניסיון.', 'לא מקבלת', 'מתלמדים.'], { style: 'groovy', color: C.butter, rot: -3, lineW: 9, box: { y: 90, h: 950 } })
}

export function d25(d: Design) {
  d.bg(C.butter)
  waves(d, 150, [C.amber, C.orange, C.red, C.burgundy, C.brown], 200, 90, 1300, 2.4)
  block(d, [['מעכשיו את יכולה', 0.85], 'לעשות', ['מה שבא לך,', 1.05], ['בלי לשמוע', 0.8], ['כמה זה עלה.', 0.8]], { wave: 22 })
}

export function d26(d: Design) {
  d.bg(C.olive)
  // פרסה
  ribbon(d, [[230, 1500], [230, 900], [230, 480], [330, 230], [540, 150], [750, 230], [850, 480], [850, 900], [850, 1500]], [C.salmon, C.cream, C.pink], 84)
  base(d, C.olive)
  block(d, [['מי אמר', 0.9], ['שאי אפשר', 0.9], ['לחזור בתשובה', 1.05], ['על בחירת', 0.9], ['בן זוג?', 1.15]], { style: 'cooper' })
}

export function d28(d: Design) {
  d.bg(C.paper)
  waves(d, 230, [C.salmon, C.cream, C.pink, C.mint], 215, 58, 270, 0)
  waves(d, 1110, [C.brown], 0, 14, 90, 0)
  block(d, ['פעם שנייה', ['גלידה.', 1.25], 'לא בהכרח', 'חתונה.'], { style: 'bubble', rot: -3, jitter: 0.05 })
}

export function d30(d: Design) {
  d.bg(C.black)
  ribbon(d, [[-150, 520], [160, 420], [300, 140], [640, 170], [700, 520], [440, 760], [560, 1010], [900, 930], [960, 600], [1240, 480]], [C.amber, C.orange, C.teal], 84)
  block(d, ['את לא מתחילה', 'מאפס.', 'את מתחילה', 'עם הרבה פחות', ['בולשיט.', 1.2]], { color: C.cream })
}

export function d32(d: Design) {
  d.bg(C.navy)
  blobs(d, 330, 420, [C.blue, C.lilac, C.pink, C.navy], 560, 120, 5, 0.12)
  blobs(d, 960, 900, [C.lilac, C.pink, C.navy], 330, 95, 4, 0.12)
  base(d, C.navy, 1130)
  block(d, ['מותר לך', 'להתגעגע', 'אליו.', 'רק אל תעשי', 'עם זה שטויות.'], { color: C.paper, box: { y: 110, h: 920 } })
}

export function d34(d: Design) {
  d.bg(C.blue)
  waves(d, 260, [C.lilac, C.teal, C.navy], 270, 80, 1500, 1)
  block(d, ['אני מצטערת', ['שהאיש שאיתו', 0.85], ['דמיינת את העתיד', 0.85], ['הפך לאיש', 0.85], ['שאת צריכה', 0.85], 'להתאושש ממנו.'], { style: 'cooper', line: C.navy })
}

export function d37(d: Design) {
  d.bg(C.paper)
  ribbon(d, [[1230, 300], [900, 180], [660, 380], [800, 660], [560, 900], [240, 740], [330, 380], [120, 90], [-160, 160]], [C.salmon, C.burgundy, C.brown], 98)
  base(d, C.paper, 1110)
  block(d, ['את תעברי', 'את זה.', 'אני אביא', ['יין.', 1.5]], { color: C.cream, line: C.brown })
}
