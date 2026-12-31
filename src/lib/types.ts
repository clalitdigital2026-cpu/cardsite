export const CARD_W = 1080
export const CARD_H = 1350

export type FontKey =
  | 'heebo' | 'rubik' | 'frank' | 'amatic'
  | 'karantina' | 'secular' | 'suez' | 'bellefair'
  | 'playpen' | 'gveret'
  | 'bubbles'

/** ארבעת הגופנים שהמשתמש יכול לבחור להקדשה. */
export type PersonalFontKey = 'heebo' | 'rubik' | 'frank' | 'amatic'

export type Align = 'right' | 'center' | 'left'

export interface TextLine {
  text: string
  /** גודל קבוע ביחידות הכרטיס (1080 רוחב). */
  size?: number
  /** לחלופין: מתיחת השורה לרוחב מדויק. */
  fit?: number
  font?: FontKey
  weight?: number
  color?: string
  align?: Align
  /** הזזה אופקית ואנכית ביחס למיקום הרגיל. */
  dx?: number
  dy?: number
  rotate?: number
  /** רווח מתחת לשורה. ברירת המחדל נגזרת מגודל השורה. */
  gap?: number
  stroke?: { color: string; width: number }
  /** צל קשיח (בלי טשטוש), בסגנון דפוס. */
  offset?: { x: number; y: number; color: string }
  /** זוהר מטושטש, לשלטי תאורה. */
  glow?: { color: string; blur: number }
  /** מלבן מלא מאחורי השורה. */
  box?: { color: string; padX: number; padY: number; radius?: number }
  strike?: { color: string; width: number }
}

export interface TextBlock {
  font: FontKey
  weight?: number
  color: string
  align?: Align
  lines: TextLine[]
}

export interface TextPosition {
  /** נקודת העוגן האופקית, לפי היישור של הבלוק. */
  x: number
  /** ראש האותיות של השורה הראשונה. */
  y: number
  rotate?: number
}

export interface PersonalTextArea {
  x: number
  y: number
  width: number
  height: number
  align?: Align
  rotate?: number
  font: PersonalFontKey
  size: number
  /** צבעים שנבחרו לכרטיס הזה. הראשון הוא ברירת המחדל. */
  colors: string[]
}

export interface Card {
  id: string
  category: string
  subcategory: string
  originalText: string
  /** שם הקובץ בתוך public/cards/art */
  image: string
  /** תיאור האיור, לקוראי מסך ולחיפוש. */
  alt: string
  backgroundColor: string
  typography: TextBlock[]
  /** מיקום לכל בלוק טקסט, באותו סדר. */
  textPosition: TextPosition[]
  personalTextArea: PersonalTextArea
  logo?: { tone?: 'dark' | 'light'; align?: Align; y?: number }
  tags: string[]
}

export interface Subcategory { id: string; title: string }

export interface CategoryMeta {
  id: string
  title: string
  subtitle: string
  /** מזהה הקטגוריה הראשית. קטגוריה עם parent מופיעה עם כותרת משלה בתוך העמוד שלה. */
  parent?: string
  /** כותרת לכרטיסים של הקטגוריה עצמה, כשיש לידם תת-קטגוריות. */
  cardsTitle?: string
  order: number
  subcategories: Subcategory[]
}

export interface Category extends CategoryMeta { cards: Card[] }

export interface Personal {
  text: string
  font: PersonalFontKey
  /** מכפיל לגודל ברירת המחדל של הכרטיס. */
  scale: number
  color: string
}
