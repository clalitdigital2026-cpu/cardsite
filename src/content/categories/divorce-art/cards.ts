import type { Card } from '../../../lib/types'

/**
 * קואורדינטות: כרטיס של 1080x1350. לכל בלוק ב-typography יש מיקום תואם ב-textPosition.
 * שורה עם fit נמתחת לרוחב המדויק, שורה עם size מקבלת גודל קבוע.
 * חיבור כל השורות לפי הסדר חייב לתת בדיוק את originalText (נבדק ב-npm test).
 */
type Draft = Omit<Card, 'id' | 'category' | 'image'>

const card = (n: number, subcategory: string, draft: Omit<Draft, 'subcategory'>): Card => {
  const id = `divorce-${String(n).padStart(2, '0')}`
  return { id, category: 'divorce-art', image: `${id}.webp`, subcategory, ...draft }
}

const cards: Card[] = [
  // ───────── מזל טוב, השתחררת ─────────
  card(1, 'free', {
    originalText: 'מזל טוב! מעכשיו הוא בעיה של מישהי אחרת.',
    alt: 'גבר עטוף בניילון של מזוודות יושב על מסוע בשדה תעופה, עם תג משלוח על האוזן.',
    backgroundColor: '#1F8C8C',
    typography: [
      {
        font: 'karantina', color: '#FFFFFF',
        lines: [
          { text: 'מזל טוב!', size: 224, color: '#FFE229', gap: 36 },
          { text: 'מעכשיו הוא בעיה של מישהי אחרת.', fit: 980 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 48 }],
    personalTextArea: { x: 100, y: 1085, width: 880, height: 175, font: 'rubik', size: 50, colors: ['#FFFFFF', '#FFE229', '#0D2F33', '#FFD9C2'] },
    logo: { tone: 'light' },
    tags: ['מזוודה', 'שדה תעופה', 'משלוח', 'אקס', 'מסוע', 'טיסה'],
  }),
  card(2, 'free', {
    originalText: 'שתזכי לשנה הבאה בלי העצבים של השנה שעברה.',
    alt: 'לוח שנה נכנס למגרסת נייר אדומה ויוצא ממנה קונפטי צבעוני.',
    backgroundColor: '#0A4FE8',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#FFFFFF', align: 'right',
        lines: [
          { text: 'שתזכי', fit: 290, gap: 24 },
          { text: 'לשנה הבאה', fit: 390, gap: 30 },
          { text: 'בלי העצבים', fit: 390, color: '#FFE229', gap: 24 },
          { text: 'של השנה', size: 70, gap: 20 },
          { text: 'שעברה.', size: 70 },
        ],
      },
    ],
    textPosition: [{ x: 462, y: 56 }],
    personalTextArea: { x: 90, y: 1125, width: 900, height: 150, font: 'heebo', size: 48, colors: ['#FFFFFF', '#FFE229', '#FFB3C7', '#0A1B4D'] },
    logo: { tone: 'light' },
    tags: ['לוח שנה', 'מגרסה', 'קונפטי', 'שנה חדשה', 'עצבים', 'התחלה חדשה'],
  }),
  card(3, 'free', {
    originalText: 'ברכות לרגל שחרורך המוקדם.',
    alt: 'אישה בחליפת אסיר כתומה ומשקפי שמש יוצאת משערי הכלא עם בקבוק שמפניה.',
    backgroundColor: '#E8B56B',
    typography: [
      {
        font: 'karantina', color: '#2A1608',
        lines: [
          { text: 'ברכות לרגל', size: 104, gap: 30 },
          { text: 'שחרורך המוקדם.', fit: 860, color: '#D9480F' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 46 }],
    personalTextArea: { x: 90, y: 1135, width: 900, height: 140, font: 'frank', size: 48, colors: ['#FFE9C7', '#FFFFFF', '#FFB347', '#FF8A3D'] },
    logo: { tone: 'light' },
    tags: ['כלא', 'שחרור', 'חופש', 'שמפניה', 'סרט', 'אסירה'],
  }),
  card(4, 'free', {
    originalText: 'מזל טוב לרגל הסרת המפגע.',
    alt: 'מנוף מוציא מהבניין כורסה עם גבר בגופייה שמחזיק שלט ובירה.',
    backgroundColor: '#F2E8D3',
    typography: [
      {
        font: 'suez', color: '#1C1A17', align: 'right',
        lines: [
          { text: 'מזל טוב לרגל', size: 70, gap: 34 },
          { text: 'הסרת המפגע.', fit: 940, color: '#D5321E' },
        ],
      },
    ],
    textPosition: [{ x: 1010, y: 920 }],
    personalTextArea: { x: 70, y: 1165, width: 940, height: 115, align: 'right', font: 'rubik', size: 42, colors: ['#1C1A17', '#D5321E', '#8A5F00', '#5B5346'] },
    tags: ['מנוף', 'כורסה', 'טלוויזיה', 'עירייה', 'פינוי', 'בירה'],
  }),
  card(5, 'free', {
    originalText: 'גט שמח!',
    alt: 'פוסטר חגיגי עם טבעת נישואים שנשברה לשניים, זיקוקים ובקבוקי שמפניה.',
    backgroundColor: '#04291D',
    typography: [
      {
        font: 'suez', color: '#F2C666',
        lines: [
          { text: 'גט', fit: 270, gap: 38, offset: { x: 6, y: 7, color: '#C8402F' } },
          { text: 'שמח!', fit: 380, color: '#FFF1D0', offset: { x: 6, y: 7, color: '#C8402F' } },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 34 }],
    personalTextArea: { x: 90, y: 1178, width: 900, height: 105, font: 'frank', size: 46, colors: ['#F2C666', '#FFF1D0', '#FF8570', '#A8D5BE'] },
    logo: { tone: 'light' },
    tags: ['גט', 'רבנות', 'טבעת', 'זיקוקים', 'שמפניה', 'חגיגה'],
  }),
  card(6, 'free', {
    originalText: 'מזל טוב על הירידה במשקל. כמה הוא שקל?',
    alt: 'משקל אמבטיה בצבע מנטה שהמחוג והקפיץ שלו עפו באוויר.',
    backgroundColor: '#F6DA7C',
    typography: [
      {
        font: 'heebo', weight: 800, color: '#234038',
        lines: [
          { text: 'מזל טוב על', size: 84, gap: 34 },
          { text: 'הירידה במשקל.', fit: 760 },
        ],
      },
      { font: 'heebo', weight: 900, color: '#D92B2B', lines: [{ text: 'כמה הוא שקל?', fit: 620 }] },
    ],
    textPosition: [{ x: 540, y: 84 }, { x: 540, y: 1088, rotate: -2 }],
    personalTextArea: { x: 100, y: 1185, width: 880, height: 100, font: 'rubik', size: 42, colors: ['#234038', '#D92B2B', '#171717', '#7A5B00'] },
    tags: ['דיאטה', 'משקל', 'קילו', 'ירידה', 'אמבטיה'],
  }),
  card(7, 'free', {
    originalText: 'סוף סוף סיבה טובה לפתוח שמפניה.',
    alt: 'פקק שמפניה משוגר לחלל כמו טיל, ואסטרונאוט קטן מסתכל.',
    backgroundColor: '#0D0716',
    typography: [
      { font: 'karantina', color: '#FFD978', align: 'left', lines: [{ text: 'סוף סוף', size: 200 }] },
      {
        font: 'karantina', color: '#FFFFFF', align: 'right',
        lines: [
          { text: 'סיבה', size: 160, gap: 36 },
          { text: 'טובה', size: 160, dx: 70, gap: 36 },
          { text: 'לפתוח', size: 160, dx: 140, gap: 36 },
          { text: 'שמפניה.', size: 200, color: '#FFD978', dx: 235 },
        ],
      },
    ],
    textPosition: [{ x: 610, y: 78 }, { x: 330, y: 540 }],
    personalTextArea: { x: 50, y: 1165, width: 560, height: 110, align: 'right', font: 'heebo', size: 38, colors: ['#FFFFFF', '#FFD978', '#C9B6FF', '#FF9E7A'] },
    logo: { tone: 'light' },
    tags: ['שמפניה', 'חלל', 'טיל', 'פקק', 'חגיגה', 'אסטרונאוט'],
  }),
  card(8, 'free', {
    originalText: 'עד שהמוות יפריד ביניכם? מזל שלא חיכית.',
    alt: 'מלאך המוות יושב משועמם בחדר המתנה ורוד וקורא עיתון.',
    backgroundColor: '#F3B9BC',
    typography: [
      {
        font: 'frank', weight: 800, color: '#1E1416',
        lines: [
          { text: 'עד שהמוות יפריד ביניכם?', fit: 880, gap: 46 },
          { text: 'מזל שלא חיכית.', size: 104, weight: 500, color: '#A3202C' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 64 }],
    personalTextArea: { x: 100, y: 1200, width: 880, height: 86, font: 'frank', size: 42, colors: ['#1E1416', '#A3202C', '#FFFFFF', '#3E4A45'] },
    tags: ['מוות', 'חתונה', 'נדר', 'חדר המתנה', 'סבלנות', 'שחור'],
  }),
  card(9, 'free', {
    originalText: 'מזל טוב לרגל החזרה לשוק. אנחנו מתנצלות מראש על מצב השוק.',
    alt: 'דוכן שוק עלוב עם מלפפון עקום, עגבנייה מקומטת, תפוח אדמה מנביט ובננה חבולה.',
    backgroundColor: '#26301F',
    typography: [
      {
        font: 'secular', color: '#2B2A22',
        lines: [
          { text: 'מזל טוב לרגל', size: 76, gap: 28 },
          { text: 'החזרה לשוק.', fit: 780, color: '#B3261E', gap: 40 },
          { text: 'אנחנו מתנצלות מראש על מצב השוק.', fit: 800 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 818, rotate: -0.6 }],
    personalTextArea: { x: 130, y: 1130, width: 820, height: 100, font: 'heebo', size: 40, colors: ['#2B2A22', '#B3261E', '#3F5A24', '#6B4A1E'] },
    logo: { y: 1240 },
    tags: ['שוק', 'ירקות', 'דייטים', 'רווקים', 'טינדר', 'מלפפון', 'מבחר'],
  }),
  card(10, 'free', {
    originalText: 'ברוכה הבאה לחיים שאחרי ה״בסדר, מה שתגיד״.',
    alt: 'אישה משתזפת בחוף טרופי, ובועת דיבור סדוקה עם כנפיים מתעופפת ממנה.',
    backgroundColor: '#49A9AE',
    typography: [
      {
        font: 'suez', color: '#FFF6E0', align: 'right',
        lines: [
          { text: 'ברוכה הבאה', fit: 480, gap: 32 },
          { text: 'לחיים שאחרי', fit: 480, color: '#163F4A' },
        ],
      },
      {
        font: 'playpen', color: '#3A2A22',
        lines: [{ text: 'ה״בסדר,', size: 50, gap: 24 }, { text: 'מה שתגיד״.', size: 42 }],
      },
    ],
    textPosition: [{ x: 1028, y: 96 }, { x: 281, y: 172, rotate: -3 }],
    personalTextArea: { x: 90, y: 1180, width: 900, height: 105, font: 'rubik', size: 44, colors: ['#163F4A', '#C8392B', '#7A4A16', '#171717'] },
    tags: ['חוף', 'ים', 'חופשה', 'קוקטייל', 'בסדר', 'שקט'],
  }),

  // ───────── בינינו, אף פעם לא עפתי עליו ─────────
  card(11, 'honest', {
    originalText: 'בינינו, אף פעם לא עפתי עליו.',
    alt: 'פסל יווני של גבר יהיר, ומטוס נייר תקוע לו באף.',
    backgroundColor: '#0552D6',
    typography: [
      {
        font: 'rubik', weight: 900, color: '#FFFFFF',
        lines: [
          { text: 'בינינו,', size: 72, weight: 500, gap: 40 },
          { text: 'אף פעם', fit: 520, gap: 34 },
          { text: 'לא עפתי עליו.', fit: 820 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 62 }],
    personalTextArea: { x: 90, y: 1172, width: 900, height: 110, font: 'rubik', size: 44, colors: ['#FFFFFF', '#FFE229', '#A9CBFF', '#04194A'] },
    logo: { tone: 'light' },
    tags: ['מטוס', 'פסל', 'אף', 'סוד', 'אקס', 'יווני'],
  }),
  card(12, 'honest', {
    originalText: 'עכשיו כשמותר להגיד את זה... מה לעזאזל חשבת?',
    alt: 'אישה נבוכה במסיבת עיתונאים מול יער של מיקרופונים והבזקי מצלמות.',
    backgroundColor: '#0B0B0B',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#FFFFFF', align: 'right',
        lines: [
          { text: 'עכשיו כשמותר להגיד את זה...', size: 52, weight: 400, gap: 48 },
          { text: 'מה לעזאזל', fit: 880, gap: 48 },
          { text: 'חשבת?', fit: 560, color: '#FFE229' },
        ],
      },
    ],
    textPosition: [{ x: 1000, y: 78 }],
    personalTextArea: { x: 90, y: 1190, width: 900, height: 95, font: 'heebo', size: 42, colors: ['#FFFFFF', '#FFE229', '#C9C9C9', '#FF6B5E'] },
    logo: { tone: 'light' },
    tags: ['עיתונות', 'מיקרופון', 'שאלה', 'חדשות', 'מה חשבת', 'חברה'],
  }),
  card(13, 'honest', {
    originalText: 'לא רציתי להגיד לך אז, אבל עכשיו יש לי רשימה.',
    alt: 'רשימת נייר אינסופית מתגלגלת מהדלת במורד המדרגות ויוצאת לרחוב, מול כלב מבולבל.',
    backgroundColor: '#EFB58C',
    typography: [
      {
        font: 'gveret', color: '#2A2A2A', align: 'right',
        lines: [
          { text: 'לא רציתי', size: 68, gap: 40 },
          { text: 'להגיד לך אז,', size: 68, gap: 42 },
          { text: 'אבל עכשיו', size: 68, dx: 20, gap: 36 },
          { text: 'יש לי רשימה.', size: 132, dx: 35, color: '#B8321F' },
        ],
      },
    ],
    textPosition: [{ x: 965, y: 790, rotate: -3 }],
    personalTextArea: { x: 400, y: 1150, width: 600, height: 130, align: 'right', font: 'amatic', size: 42, colors: ['#2A2A2A', '#B8321F', '#1F6B6B', '#5A3E8C'] },
    tags: ['רשימה', 'נייר', 'מדרגות', 'כלב', 'תלונות', 'חברה'],
  }),
  card(14, 'honest', {
    originalText: 'תארי לך לקבל מישהי כמוך ולפשל. איזה אידיוט.',
    alt: 'שוער כדורגל משופם קופץ לצד הלא נכון, וגביע זהב מתגלגל לו בין הרגליים.',
    backgroundColor: '#2F4425',
    typography: [
      {
        font: 'secular', color: '#FFF7DF',
        lines: [
          { text: 'תארי לך לקבל מישהי', fit: 880, gap: 34 },
          { text: 'כמוך ולפשל.', size: 104 },
        ],
      },
      { font: 'secular', color: '#FFD84A', lines: [{ text: 'איזה אידיוט.', fit: 640 }] },
    ],
    textPosition: [{ x: 540, y: 54 }, { x: 540, y: 1084 }],
    personalTextArea: { x: 90, y: 1195, width: 900, height: 92, font: 'heebo', size: 42, colors: ['#FFF7DF', '#FFD84A', '#BFE3A0', '#FFFFFF'] },
    logo: { tone: 'light' },
    tags: ['כדורגל', 'שוער', 'גביע', 'פספוס', 'ספורט', 'אידיוט'],
  }),
  card(15, 'honest', {
    originalText: 'הפסד שלו. וחתיכת הפסד.',
    alt: 'לוח תוצאות ענק וחורג מכל פרופורציה באצטדיון, ואיש קטנטן עומד מולו.',
    backgroundColor: '#0D1118',
    typography: [
      {
        font: 'rubik', weight: 900, color: '#FFC247',
        lines: [
          { text: 'הפסד שלו.', fit: 500, gap: 60, glow: { color: '#FF9A1F', blur: 18 } },
          { text: 'וחתיכת', fit: 470, gap: 44, color: '#FFFFFF', glow: { color: '#FFC27A', blur: 14 } },
          { text: 'הפסד.', fit: 1010, color: '#FF4A2E', glow: { color: '#FF2A10', blur: 30 } },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 222 }],
    personalTextArea: { x: 262, y: 815, width: 556, height: 145, font: 'rubik', size: 42, colors: ['#FFC247', '#FFFFFF', '#FF7A5C', '#9FD0FF'] },
    logo: { tone: 'light' },
    tags: ['אצטדיון', 'כדורגל', 'תוצאה', 'הפסד', 'ספורט', 'לוח'],
  }),
  card(16, 'honest', {
    originalText: 'לפחות עכשיו את יודעת מה לא להזמין שוב.',
    alt: 'מלצר עם כפפה לבנה מרים מכסה כסף ומתחתיו דגל אדום נעוץ במנה.',
    backgroundColor: '#3A0712',
    typography: [
      {
        font: 'bellefair', color: '#F6E7D2',
        lines: [
          { text: 'לפחות עכשיו את יודעת', fit: 760, gap: 56 },
          { text: 'מה לא להזמין', fit: 860, gap: 44 },
          { text: 'שוב.', size: 150, color: '#FF4338' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 58 }],
    personalTextArea: { x: 100, y: 1160, width: 880, height: 120, font: 'frank', size: 46, colors: ['#F6E7D2', '#FF7A70', '#E3B76A', '#FFFFFF'] },
    logo: { tone: 'light' },
    tags: ['מסעדה', 'מלצר', 'דגל אדום', 'תפריט', 'הזמנה', 'אוכל'],
  }),
  card(17, 'honest', {
    originalText: 'מאחלת לו בדיוק את מה שמגיע לו.',
    alt: 'קופסת מתנה מפוארת ובתוכה, על כרית קטיפה, גרב אפורה רטובה עם חור.',
    backgroundColor: '#A5CB4B',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#6B0F3C',
        lines: [
          { text: 'מאחלת לו', size: 82, weight: 500, gap: 32 },
          { text: 'בדיוק', fit: 520, color: '#C3125F', gap: 66 },
          { text: 'את מה שמגיע לו.', size: 82, weight: 500 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 46 }],
    personalTextArea: { x: 90, y: 1180, width: 900, height: 105, font: 'heebo', size: 42, colors: ['#6B0F3C', '#171717', '#FFFFFF', '#2F4A0C'] },
    tags: ['מתנה', 'גרב', 'קופסה', 'איחולים', 'נקמה', 'כביסה'],
  }),
  card(18, 'honest', {
    originalText: 'הוא היה שיעור לחיים. שיעור קצת ארוך מדי.',
    alt: 'שלד עם תיק גב יושב בכיתה ישנה מול לוח, מכוסה קורי עכביש.',
    backgroundColor: '#17150F',
    typography: [
      { font: 'gveret', color: '#F1F1E6', lines: [{ text: 'הוא היה שיעור לחיים.', fit: 800 }] },
      {
        font: 'gveret', color: '#FFE98A', align: 'right',
        lines: [{ text: 'שיעור קצת', size: 78, gap: 36 }, { text: 'ארוך מדי.', size: 78 }],
      },
    ],
    textPosition: [{ x: 525, y: 180, rotate: -1.5 }, { x: 965, y: 345, rotate: -1.5 }],
    personalTextArea: { x: 90, y: 1185, width: 900, height: 100, font: 'amatic', size: 44, colors: ['#F1F1E6', '#FFE98A', '#FFB0A0', '#A9D8C2'] },
    logo: { tone: 'light' },
    tags: ['כיתה', 'שלד', 'בית ספר', 'לוח', 'שיעור', 'זמן'],
  }),
  card(19, 'honest', {
    originalText: 'מקווה שהוא ימצא מישהי בדיוק כמוהו.',
    alt: 'שני טווסים גב אל גב, כל אחד מתפעל מעצמו במראת יד מוזהבת.',
    backgroundColor: '#000000',
    typography: [
      {
        font: 'frank', weight: 800, color: '#F3D58A',
        lines: [
          { text: 'מקווה שהוא', size: 74, weight: 400, gap: 28 },
          { text: 'ימצא מישהי', size: 74, weight: 400, gap: 40 },
          { text: 'בדיוק', fit: 300, color: '#FFFFFF', gap: 34 },
          { text: 'כמוהו.', fit: 300, color: '#FFFFFF' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 26 }],
    personalTextArea: { x: 90, y: 1195, width: 900, height: 90, font: 'frank', size: 42, colors: ['#F3D58A', '#FFFFFF', '#5FD3A8', '#7FA8FF'] },
    logo: { tone: 'light' },
    tags: ['טווס', 'מראה', 'נרקיסיסט', 'אגו', 'חדשה', 'זוג'],
  }),
  card(20, 'honest', {
    originalText: 'גם לטעות יש תאריך תפוגה.',
    alt: 'קרטון חלב לבן עם טבעת יהלום במקום פקק, וחלב מקולקל שנשפך לידו.',
    backgroundColor: '#D7180F',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#1457C8',
        lines: [
          { text: 'גם לטעות', fit: 470, gap: 38 },
          { text: 'יש תאריך', fit: 470, gap: 62 },
          { text: 'תפוגה.', fit: 400, color: '#FFFFFF', rotate: -5, box: { color: '#D7180F', padX: 30, padY: 28, radius: 10 } },
        ],
      },
    ],
    textPosition: [{ x: 498, y: 370 }],
    personalTextArea: { x: 250, y: 870, width: 500, height: 210, font: 'rubik', size: 42, colors: ['#1457C8', '#D7180F', '#171717', '#5C6B7A'] },
    logo: { tone: 'light', align: 'right' },
    tags: ['חלב', 'טבעת', 'תפוגה', 'טעות', 'מקרר', 'סופר'],
  }),

  // ───────── החיים שאחרי ─────────
  card(21, 'after', {
    originalText: 'חצי ארון. מיטה שלמה. אפס תלונות.',
    alt: 'אישה עם כיסוי עיניים וחיוך ישנה פרושה כמו כוכב ים על מיטה זוגית צהובה.',
    backgroundColor: '#EBAA2C',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#4A2300',
        lines: [
          { text: 'חצי ארון.', size: 96, weight: 500, gap: 40 },
          { text: 'מיטה שלמה.', fit: 960, gap: 50 },
          { text: 'אפס תלונות.', size: 96, weight: 500 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 690 }],
    personalTextArea: { x: 90, y: 1110, width: 900, height: 165, font: 'heebo', size: 46, colors: ['#4A2300', '#FFFFFF', '#8C1D18', '#171717'] },
    tags: ['מיטה', 'שינה', 'ארון', 'שקט', 'חופש', 'נחירות'],
  }),
  card(22, 'after', {
    originalText: 'סוף סוף השלט שלך. גם החיים.',
    alt: 'ציור שמן מלכותי של שלט טלוויזיה על כס, עם כתר וגלימת קטיפה.',
    backgroundColor: '#1C150D',
    typography: [
      {
        font: 'frank', weight: 700, color: '#EBCB85',
        lines: [
          { text: 'סוף סוף השלט שלך.', fit: 880, gap: 46 },
          { text: 'גם החיים.', size: 80, weight: 400, color: '#FFF4DC' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 48 }],
    personalTextArea: { x: 100, y: 1205, width: 880, height: 82, font: 'frank', size: 42, colors: ['#EBCB85', '#FFF4DC', '#E88A78', '#FFFFFF'] },
    logo: { tone: 'light' },
    tags: ['שלט', 'טלוויזיה', 'מלכה', 'כתר', 'נטפליקס', 'שליטה'],
  }),
  card(23, 'after', {
    originalText: 'רווקה עם ניסיון. לא מקבלת מתלמדים.',
    alt: 'מנכ״לית כסופת שיער בוחנת קורות חיים דרך זכוכית מגדלת ענקית, בסגנון קומיקס.',
    backgroundColor: '#DD0000',
    typography: [
      {
        font: 'karantina', color: '#FFF3DC',
        lines: [
          { text: 'רווקה עם ניסיון.', fit: 860, gap: 62, offset: { x: 6, y: 6, color: '#171717' } },
          { text: 'לא מקבלת מתלמדים.', size: 108, color: '#171717' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 34 }],
    personalTextArea: { x: 340, y: 1186, width: 600, height: 90, rotate: 2.5, font: 'rubik', size: 38, colors: ['#171717', '#C40000', '#006E80', '#5A3A22'] },
    tags: ['עבודה', 'קורות חיים', 'מנכלית', 'רווקה', 'דייט', 'קומיקס', 'ראיון'],
  }),
  card(24, 'after', {
    originalText: 'פעם חיכית שהוא ישתנה. עכשיו את מחכה לשליח מוולט. שדרוג משמעותי.',
    alt: 'למעלה אישה אבודה במבוך אינסופי, למטה שליח על קטנוע שכבר מגיע לדלת.',
    backgroundColor: '#5BB8F5',
    typography: [
      {
        font: 'rubik', weight: 700, color: '#FFFFFF',
        lines: [{ text: 'פעם חיכית', size: 82, weight: 400, gap: 32 }, { text: 'שהוא ישתנה.', size: 104 }],
      },
      {
        font: 'rubik', weight: 700, color: '#10264F', align: 'right',
        lines: [
          { text: 'עכשיו את מחכה', size: 82, weight: 400, gap: 32 },
          { text: 'לשליח מוולט.', size: 104, weight: 800 },
        ],
      },
      { font: 'rubik', weight: 700, color: '#10264F', lines: [{ text: 'שדרוג משמעותי.', size: 50, box: { color: '#FFD52E', padX: 26, padY: 20, radius: 40 } }] },
    ],
    textPosition: [{ x: 540, y: 392 }, { x: 1010, y: 666 }, { x: 215, y: 880, rotate: -5 }],
    personalTextArea: { x: 80, y: 1185, width: 920, height: 98, font: 'rubik', size: 42, colors: ['#10264F', '#171717', '#0B6BB0', '#A33A00'] },
    tags: ['משלוח', 'וולט', 'אוכל', 'מבוך', 'שליח', 'לחכות', 'שדרוג'],
  }),
  card(25, 'after', {
    originalText: 'מעכשיו את יכולה לעשות מה שבא לך, בלי לשמוע כמה זה עלה.',
    alt: 'אישה בחליפה ורודה שרועה בניצחון על הר של שקיות קניות צבעוניות.',
    backgroundColor: '#FB7414',
    typography: [
      {
        font: 'heebo', weight: 900, color: '#FFFFFF', align: 'right',
        lines: [
          { text: 'מעכשיו את יכולה', size: 78, weight: 500, gap: 34 },
          { text: 'לעשות מה שבא לך,', fit: 940, gap: 44 },
          { text: 'בלי לשמוע כמה זה עלה.', size: 62, weight: 500, color: '#3B0A24' },
        ],
      },
    ],
    textPosition: [{ x: 1010, y: 82 }],
    personalTextArea: { x: 90, y: 1130, width: 900, height: 150, font: 'heebo', size: 46, colors: ['#FFFFFF', '#3B0A24', '#FFE9A8', '#171717'] },
    tags: ['קניות', 'כסף', 'שקיות', 'שופינג', 'אשראי', 'חופש'],
  }),
  card(26, 'after', {
    originalText: 'מי אמר שאי אפשר לחזור בתשובה על בחירת בן זוג?',
    alt: 'תמרור פניית פרסה עשוי מטבעת נישואים עם יהלום, על כביש מדברי ריק.',
    backgroundColor: '#E4E7EC',
    typography: [
      {
        font: 'secular', color: '#1D3557',
        lines: [
          { text: 'מי אמר שאי אפשר', size: 68, gap: 26 },
          { text: 'לחזור בתשובה', fit: 800, gap: 32 },
          { text: 'על בחירת בן זוג?', size: 68 },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 30 }],
    personalTextArea: { x: 90, y: 1192, width: 900, height: 95, font: 'heebo', size: 42, colors: ['#FFFFFF', '#FFE08A', '#171717', '#CFE0F5'] },
    logo: { tone: 'light' },
    tags: ['תמרור', 'פרסה', 'כביש', 'טבעת', 'תשובה', 'רבנות', 'חרטה'],
  }),
  card(27, 'after', {
    originalText: 'לא כל סיפור אהבה נגמר בחתונה. חלקם נגמרים אצל עורך דין.',
    alt: 'ספר אגדות נפתח ובמקום ארמון קופץ ממנו משרד עורכי דין אפור מנייר.',
    backgroundColor: '#B9A3CF',
    typography: [
      {
        font: 'suez', color: '#4B2A73',
        lines: [{ text: 'לא כל סיפור אהבה', fit: 840, gap: 38 }, { text: 'נגמר בחתונה.', size: 92 }],
      },
      { font: 'heebo', weight: 500, color: '#3C3C40', lines: [{ text: 'חלקם נגמרים אצל עורך דין.', size: 54 }] },
    ],
    textPosition: [{ x: 540, y: 52 }, { x: 540, y: 288 }],
    personalTextArea: { x: 100, y: 1165, width: 880, height: 118, font: 'frank', size: 44, colors: ['#4B2A73', '#FFFFFF', '#2E2E33', '#8C1D4F'] },
    tags: ['עורך דין', 'אגדה', 'ספר', 'חתונה', 'נסיכה', 'הסכם'],
  }),
  card(28, 'after', {
    originalText: 'פעם שנייה גלידה. לא בהכרח חתונה.',
    alt: 'גביע גלידה מפואר על כן שיש, ולידו זר כלה הפוך בתוך פח.',
    backgroundColor: '#F7C3B0',
    typography: [
      {
        font: 'bubbles', color: '#D6336C', align: 'right',
        lines: [{ text: 'פעם שנייה', size: 96, gap: 30 }, { text: 'גלידה.', fit: 540, gap: 50 }],
      },
      { font: 'frank', weight: 500, color: '#5A2A2A', align: 'right', lines: [{ text: 'לא בהכרח חתונה.', size: 74 }] },
    ],
    textPosition: [{ x: 1010, y: 62 }, { x: 1010, y: 336 }],
    personalTextArea: { x: 90, y: 1178, width: 900, height: 106, font: 'rubik', size: 44, colors: ['#5A2A2A', '#D6336C', '#3E6B3A', '#171717'] },
    tags: ['גלידה', 'זר', 'פח', 'חתונה', 'קינוח', 'פעם שנייה'],
  }),
  card(29, 'after', {
    originalText: 'נישואים זה לא לכולם. גם הוא לא.',
    alt: 'פאזל בצורת לב כמעט שלם, וחלק בצורת גבר עם עניבה שלא מתאים לחור.',
    backgroundColor: '#E8B53A',
    typography: [
      {
        font: 'secular', color: '#0F4552',
        lines: [{ text: 'נישואים זה לא לכולם.', fit: 920 }],
      },
      { font: 'secular', color: '#B3261E', lines: [{ text: 'גם הוא לא.', size: 104 }] },
    ],
    textPosition: [{ x: 540, y: 88 }, { x: 540, y: 1078 }],
    personalTextArea: { x: 90, y: 1178, width: 900, height: 106, font: 'rubik', size: 44, colors: ['#0F4552', '#B3261E', '#171717', '#FFFFFF'] },
    tags: ['פאזל', 'לב', 'לא מתאים', 'נישואים', 'חור'],
  }),

  // ───────── אני אביא יין ─────────
  card(30, 'wine', {
    originalText: 'את לא מתחילה מאפס. את מתחילה עם הרבה פחות בולשיט.',
    alt: 'קולאז׳ של אישה בכדור פורח שממריאה אחרי שזרקה נעלי גבר, גרביים, עניבות ומשקולת.',
    backgroundColor: '#B4BFBE',
    typography: [
      {
        font: 'suez', color: '#2B2320', align: 'right',
        lines: [
          { text: 'את לא', size: 84, gap: 30 },
          { text: 'מתחילה', size: 84, gap: 30 },
          { text: 'מאפס.', size: 124, gap: 90 },
          { text: 'את מתחילה', size: 72, gap: 28 },
          { text: 'עם הרבה', size: 72, gap: 34 },
          { text: 'פחות', fit: 420, color: '#A32A20', gap: 40 },
          { text: 'בולשיט.', fit: 440, color: '#A32A20' },
        ],
      },
    ],
    textPosition: [{ x: 528, y: 92 }],
    personalTextArea: { x: 60, y: 1090, width: 480, height: 180, align: 'right', font: 'frank', size: 42, colors: ['#2B2320', '#A32A20', '#1F4E63', '#5B4A1F'] },
    tags: ['כדור פורח', 'התחלה חדשה', 'בולשיט', 'גרביים', 'נעליים', 'חופש'],
  }),
  card(31, 'wine', {
    originalText: 'מגיע לך יותר. ובינינו, הרף לא מאוד גבוה.',
    alt: 'חילזון עם סרט ספורט עובר בקלות רף נמוך בתחרות קפיצה לגובה, מול שופטים משועממים.',
    backgroundColor: '#6CC1EE',
    typography: [
      {
        font: 'playpen', color: '#FFFFFF',
        lines: [
          { text: 'מגיע לך יותר.', fit: 860, gap: 96 },
          { text: 'ובינינו, הרף לא מאוד גבוה.', size: 62, font: 'secular', color: '#123A5C' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 70 }],
    personalTextArea: { x: 90, y: 1175, width: 900, height: 108, font: 'rubik', size: 44, colors: ['#FFFFFF', '#3A1206', '#FFE9A8', '#171717'] },
    logo: { tone: 'light' },
    tags: ['חילזון', 'ספורט', 'קפיצה', 'רף', 'סטנדרטים', 'עידוד'],
  }),
  card(32, 'wine', {
    originalText: 'מותר לך להתגעגע אליו. רק אל תעשי עם זה שטויות.',
    alt: 'טלפון נייד נעול במנעול בתוך ארון חירום אדום, והפטיש חסר.',
    backgroundColor: '#B7D3BD',
    typography: [
      {
        font: 'heebo', weight: 800, color: '#17372B',
        lines: [
          { text: 'מותר לך להתגעגע אליו.', fit: 880, gap: 46 },
          { text: 'רק אל תעשי עם זה שטויות.', size: 70, weight: 700, color: '#B8231C' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 104 }],
    personalTextArea: { x: 100, y: 1110, width: 880, height: 165, font: 'heebo', size: 46, colors: ['#17372B', '#B8231C', '#171717', '#FFFFFF'] },
    tags: ['טלפון', 'הודעות', 'געגוע', 'חירום', 'מנעול', 'וואטסאפ', 'שתויה'],
  }),
  card(33, 'wine', {
    originalText: 'הלוואי שיכולת לראות את עצמך כמו שאני רואה אותך. היית מבינה איזה מטומטם הוא.',
    alt: 'אישה עייפה בקפוצ׳ון מסתכלת במראה ורואה השתקפות של מלכה עם כתר.',
    backgroundColor: '#2A1230',
    typography: [
      {
        font: 'frank', weight: 500, color: '#F4E4C4',
        lines: [
          { text: 'הלוואי שיכולת', size: 74, gap: 30 },
          { text: 'לראות את עצמך', size: 74, gap: 30 },
          { text: 'כמו שאני רואה אותך.', size: 74, gap: 48 },
          { text: 'היית מבינה איזה מטומטם הוא.', fit: 800, weight: 900, color: '#F5B83D' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 70 }],
    personalTextArea: { x: 100, y: 1182, width: 880, height: 102, font: 'frank', size: 44, colors: ['#F4E4C4', '#F5B83D', '#E3A6D8', '#FFFFFF'] },
    logo: { tone: 'light' },
    tags: ['מראה', 'מלכה', 'ביטחון עצמי', 'חברה', 'עידוד', 'כתר'],
  }),
  card(34, 'wine', {
    originalText: 'אני מצטערת שהאיש שאיתו דמיינת את העתיד הפך לאיש שאת צריכה להתאושש ממנו.',
    alt: 'שתי כורסאות ושתי כוסות קפה מהבילות מול חלון גדול וזריחה מעל הרים.',
    backgroundColor: '#E9D7C3',
    typography: [
      {
        font: 'frank', weight: 500, color: '#3E4656',
        lines: [
          { text: 'אני מצטערת שהאיש', size: 64, gap: 32 },
          { text: 'שאיתו דמיינת את העתיד', size: 64, gap: 32 },
          { text: 'הפך לאיש שאת צריכה', size: 64, gap: 32 },
          { text: 'להתאושש ממנו.', size: 64 },
        ],
      },
    ],
    textPosition: [{ x: 547, y: 96 }],
    personalTextArea: { x: 100, y: 1190, width: 880, height: 95, font: 'frank', size: 42, colors: ['#3E4656', '#9A5B3C', '#5B6F8A', '#171717'] },
    tags: ['אמפתיה', 'חיבוק', 'קפה', 'זריחה', 'עצב', 'תמיכה', 'רגיש'],
  }),
  card(35, 'wine', {
    originalText: 'מותר לך לבכות עליו. אבל לא עם מסקרה יקרה.',
    alt: 'מסקרה יוקרתית בתיבת זכוכית במוזיאון, בין שני מאבטחים וחבלי קטיפה.',
    backgroundColor: '#12301F',
    typography: [
      {
        font: 'bellefair', color: '#F4EBD6',
        lines: [
          { text: 'מותר לך לבכות עליו.', fit: 860, gap: 54 },
          { text: 'אבל לא עם', size: 76, color: '#D9B65C', gap: 38 },
          { text: 'מסקרה יקרה.', size: 112, color: '#D9B65C' },
        ],
      },
    ],
    textPosition: [{ x: 540, y: 74 }],
    personalTextArea: { x: 338, y: 1025, width: 404, height: 250, font: 'frank', size: 38, colors: ['#26352C', '#7A5B12', '#7E1D24', '#171717'] },
    tags: ['מסקרה', 'איפור', 'מוזיאון', 'דמעות', 'בכי', 'אמנות'],
  }),
  card(36, 'wine', {
    originalText: 'הלב שלך שבור. חוש ההומור שלך עדיין עובד. יש תקווה.',
    alt: 'לוח מחוונים של רכב: נורת אזהרה בצורת לב שבור ומחוג שני שמגיע למקסימום ומתיז ניצוצות.',
    backgroundColor: '#050505',
    typography: [
      {
        font: 'rubik', weight: 700, color: '#FFFFFF',
        lines: [
          { text: 'הלב שלך שבור.', size: 84, color: '#FF4B3A', gap: 52, glow: { color: '#FF1F0F', blur: 16 } },
          { text: 'חוש ההומור שלך', size: 84, gap: 32 },
          { text: 'עדיין עובד.', size: 84 },
        ],
      },
      { font: 'rubik', weight: 900, color: '#FFA02E', lines: [{ text: 'יש תקווה.', size: 116, glow: { color: '#FF7A00', blur: 20 } }] },
    ],
    textPosition: [{ x: 540, y: 74 }, { x: 540, y: 1060 }],
    personalTextArea: { x: 90, y: 1182, width: 900, height: 102, font: 'rubik', size: 42, colors: ['#FFFFFF', '#FFA02E', '#FF6B5E', '#8FD0FF'] },
    logo: { tone: 'light' },
    tags: ['רכב', 'לב שבור', 'הומור', 'תקווה', 'נורת אזהרה', 'מוסך'],
  }),
  card(37, 'wine', {
    originalText: 'את תעברי את זה. אני אביא יין.',
    alt: 'משאית מכלית ענקית מלאה ביין אדום מחוברת בצינור לחלון של בית קטן בלילה.',
    backgroundColor: '#061B4E',
    typography: [
      {
        font: 'secular', color: '#FFFFFF', align: 'right',
        lines: [{ text: 'את תעברי', size: 112, gap: 38 }, { text: 'את זה.', size: 112, gap: 60 }],
      },
      { font: 'secular', color: '#FFC94D', align: 'right', lines: [{ text: 'אני אביא יין.', fit: 555 }] },
    ],
    textPosition: [{ x: 640, y: 74 }, { x: 640, y: 340 }],
    personalTextArea: { x: 90, y: 1135, width: 900, height: 145, font: 'heebo', size: 46, colors: ['#FFFFFF', '#FFC94D', '#FF9DB0', '#A9C4FF'] },
    logo: { tone: 'light' },
    tags: ['יין', 'משאית', 'חברה', 'לילה', 'תמיכה', 'כוס'],
  }),
]

export default cards
