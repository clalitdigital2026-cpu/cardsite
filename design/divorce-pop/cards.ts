import type { Design } from '../engine'

/**
 * פופ סוריאליזם: הדמות והאביזר נמצאים בתמונה (design/photos/divorce-pop), והמשפט יושב על המעיל.
 * הפונטים מעורבבים בתוך הכרטיס: בעיקר h (Heebo שחור) ו-k (Karantina גבוה), ולפעמים g (כתב יד).
 */
const FONTS = { h: 'heebo', k: 'karantina', g: 'gveret' } as const
type Line = [font: keyof typeof FONTS, text: string, color?: string, width?: number]

const WIDTH = 972
const BOTTOM = 1172

/** שורות ממורכזות, כל אחת נמתחת לרוחב המעיל עד הגובה max. הגוש נגמר ב-BOTTOM ומתכווץ אם הוא עולה מעל top. */
function lay(d: Design, top: number, color: string, lines: Line[], max = 150) {
  const shapes = lines.map(([f, text, , w = WIDTH]) => {
    const s = d.t(text, FONTS[f], { w })
    return s.box.h > max ? s.scale(max / s.box.h) : s
  })
  const gap = (i: number) => {
    const deep = /[קךןףץ,]/.test(lines[i][1]) ? 0.26 : 0.1
    const tall = lines[i + 1][1].includes('ל') ? 0.24 : 0.06
    return Math.max(24, shapes[i].box.h * deep + shapes[i + 1].box.h * tall + 10)
  }
  const total = shapes.reduce((n, s, i) => n + s.box.h + (i < shapes.length - 1 ? gap(i) : 0), 0)
  const last = shapes.length - 1
  const bottom = BOTTOM - (/[קךןףץ]/.test(lines[last][1]) ? shapes[last].box.h * 0.2 : 0)
  const k = Math.min(1, (bottom - top) / total)
  let y = bottom - total * k
  shapes.forEach((s, i) => {
    const b = s.scale(k)
    d.fill(b.move(540 - b.box.x - b.box.w / 2, y - b.box.y), lines[i][2] ?? color)
    y += b.box.h + (i < shapes.length - 1 ? gap(i) * k : 0)
  })
}

export function d01(d: Design) { lay(d, 1000, '#0A36B8', [['h', 'מזל טוב! מעכשיו הוא', undefined, 760], ['k', 'בעיה של מישהי אחרת.']]) }
export function d02(d: Design) { lay(d, 830, '#FFFFFF', [['h', 'שתזכי לשנה הבאה'], ['k', 'בלי העצבים'], ['h', 'של השנה שעברה.']]) }
export function d03(d: Design) { lay(d, 850, '#FFD21F', [['k', 'ברכות לרגל'], ['h', 'שחרורך המוקדם.']]) }
export function d04(d: Design) { lay(d, 850, '#141414', [['h', 'מזל טוב לרגל'], ['k', 'הסרת המפגע.']]) }
export function d05(d: Design) { lay(d, 950, '#FFFFFF', [['h', 'גט שמח!']], 200) }
export function d06(d: Design) { lay(d, 972, '#DCC6F7', [['h', 'מזל טוב על הירידה במשקל.'], ['k', 'כמה הוא שקל?']]) }
export function d07(d: Design) { lay(d, 950, '#FFC4D2', [['k', 'סוף סוף סיבה טובה'], ['h', 'לפתוח שמפניה.']]) }
export function d08(d: Design) { lay(d, 850, '#FFFFFF', [['h', 'עד שהמוות יפריד ביניכם?'], ['k', 'מזל שלא חיכית.', '#C77DFF']]) }
export function d09(d: Design) { lay(d, 900, '#FFFFFF', [['k', 'מזל טוב לרגל החזרה לשוק.'], ['h', 'אנחנו מתנצלות מראש'], ['h', 'על מצב השוק.']], 120) }
export function d10(d: Design) { lay(d, 880, '#FFE22E', [['h', 'ברוכה הבאה לחיים שאחרי'], ['k', 'ה״בסדר, מה שתגיד״.']]) }
export function d11(d: Design) { lay(d, 920, '#3B1A08', [['h', 'בינינו, אף פעם'], ['k', 'לא עפתי עליו.']]) }
export function d12(d: Design) { lay(d, 920, '#0A2FC0', [['g', 'עכשיו כשמותר להגיד את זה...'], ['k', 'מה לעזאזל חשבת?']]) }
export function d13(d: Design) { lay(d, 745, '#FFFFFF', [['h', 'לא רציתי'], ['h', 'להגיד לך אז,'], ['k', 'אבל עכשיו יש לי רשימה.']], 125) }
export function d14(d: Design) { lay(d, 880, '#FF8F26', [['h', 'תארי לך לקבל מישהי'], ['h', 'כמוך ולפשל.'], ['k', 'איזה אידיוט.']], 130) }
export function d15(d: Design) { lay(d, 830, '#F7CB63', [['h', 'הפסד שלו.'], ['k', 'וחתיכת הפסד.']], 170) }
export function d16(d: Design) { lay(d, 850, '#9C2A00', [['h', 'לפחות עכשיו את יודעת'], ['k', 'מה לא להזמין שוב.']], 170) }
export function d17(d: Design) { lay(d, 870, '#FFA9D1', [['h', 'מאחלת לו בדיוק את'], ['k', 'מה שמגיע לו.']], 170) }
export function d18(d: Design) { lay(d, 930, '#F8D3D0', [['k', 'הוא היה שיעור לחיים.'], ['h', 'שיעור קצת ארוך מדי.']]) }
export function d19(d: Design) { lay(d, 880, '#C4130F', [['h', 'מקווה שהוא ימצא מישהי'], ['k', 'בדיוק כמוהו.']], 170) }
export function d20(d: Design) { lay(d, 880, '#C4130F', [['h', 'גם לטעות יש'], ['k', 'תאריך תפוגה.']]) }
export function d21(d: Design) { lay(d, 890, '#5A2A9C', [['k', 'חצי ארון. מיטה שלמה.'], ['h', 'אפס תלונות.']]) }
export function d22(d: Design) { lay(d, 935, '#FFFFFF', [['h', 'סוף סוף השלט שלך.'], ['k', 'גם החיים.']], 170) }
export function d23(d: Design) { lay(d, 890, '#FFDF57', [['k', 'רווקה עם ניסיון.'], ['h', 'לא מקבלת מתלמדים.']]) }
export function d24(d: Design) { lay(d, 890, '#47106E', [['h', 'פעם חיכית שהוא ישתנה.'], ['h', 'עכשיו את מחכה לשליח מוולט.'], ['k', 'שדרוג משמעותי.']]) }
export function d25(d: Design) { lay(d, 950, '#FFFFFF', [['h', 'מעכשיו את יכולה לעשות'], ['k', 'מה שבא לך,'], ['h', 'בלי לשמוע כמה זה עלה.']], 120) }
export function d26(d: Design) { lay(d, 950, '#122F9E', [['h', 'מי אמר שאי אפשר לחזור בתשובה'], ['k', 'על בחירת בן זוג?']]) }
export function d27(d: Design) { lay(d, 960, '#FF927D', [['h', 'לא כל סיפור אהבה נגמר בחתונה.', '#FFFFFF'], ['k', 'חלקם נגמרים אצל עורך דין.']]) }
export function d28(d: Design) { lay(d, 950, '#FFB6C9', [['k', 'פעם שנייה גלידה.'], ['h', 'לא בהכרח חתונה.']]) }
export function d29(d: Design) { lay(d, 850, '#FFFFFF', [['h', 'נישואים זה לא לכולם.'], ['k', 'גם הוא לא.']], 190) }
export function d30(d: Design) { lay(d, 830, '#FFFFFF', [['h', 'את לא מתחילה מאפס.'], ['h', 'את מתחילה עם'], ['k', 'הרבה פחות בולשיט.']], 130) }
export function d31(d: Design) { lay(d, 962, '#FFD90A', [['k', 'מגיע לך יותר.'], ['h', 'ובינינו, הרף לא מאוד גבוה.']]) }
export function d32(d: Design) { lay(d, 890, '#FFC4D7', [['g', 'מותר לך להתגעגע אליו.'], ['k', 'רק אל תעשי עם זה שטויות.']]) }
export function d33(d: Design) {
  // הזהב מבריק מדי לאותיות, לכן הוא מתכהה כלפי מטה.
  const shade = d.g.createLinearGradient(0, 860, 0, 1060)
  shade.addColorStop(0, 'rgba(58,4,24,0)')
  shade.addColorStop(1, 'rgba(58,4,24,0.84)')
  d.g.fillStyle = shade
  d.g.fillRect(0, 860, 1080, 490)
  lay(d, 880, '#FFE9B0', [['h', 'הלוואי שיכולת לראות את עצמך'], ['h', 'כמו שאני רואה אותך.'], ['k', 'היית מבינה איזה מטומטם הוא.']], 100)
}
export function d34(d: Design) { lay(d, 850, '#F9CBA7', [['k', 'אני מצטערת שהאיש שאיתו'], ['k', 'דמיינת את העתיד הפך לאיש'], ['k', 'שאת צריכה להתאושש ממנו.']]) }
export function d35(d: Design) { lay(d, 930, '#FFFFFF', [['h', 'מותר לך לבכות עליו.'], ['k', 'אבל לא עם מסקרה יקרה.']]) }
export function d36(d: Design) { lay(d, 850, '#2A0A5A', [['k', 'הלב שלך שבור.'], ['h', 'חוש ההומור שלך עדיין עובד.'], ['k', 'יש תקווה.']], 120) }
export function d37(d: Design) {
  d.fill(d.t('את תעברי את זה.', 'heebo', { x: 1026, y: 940, w: 590, align: 'right' }), '#6B0018')
  d.fill(d.t('אני אביא יין.', 'karantina', { x: 1026, y: 1072, w: 740, h: 104, align: 'right' }), '#6B0018')
}
