import type { Design } from '../engine'
import { C, label } from '../retro'

/** מילים על תוויות נייר גזורות. סדר הקריאה הוא מלמעלה למטה. */

export function d01(d: Design) {
  d.bg(C.salmon)
  label(d, 'wave', [610, 235, 740, 270], -5, C.burgundy, C.paper, ['מזל טוב!'])
  label(d, 'rect', [490, 480, 820, 170], 2, C.butter, C.black, ['מעכשיו הוא'])
  label(d, 'pill', [620, 700, 800, 240], -4, C.olive, C.paper, ['בעיה'], { stretch: 1.4 })
  label(d, 'cut', [500, 940, 880, 200], 2, C.red, C.paper, ['של מישהי אחרת.'])
}

export function d06(d: Design) {
  d.bg(C.mint)
  label(d, 'rect', [660, 160, 680, 150], 3, C.pink, C.cream, ['מזל טוב על'])
  label(d, 'oval', [520, 410, 900, 330], -5, C.forest, C.butter, ['הירידה'])
  label(d, 'zig', [620, 660, 700, 180], 3, C.salmon, C.burgundy, ['במשקל.'])
  label(d, 'wave', [530, 925, 850, 230], -3, C.red, C.paper, ['כמה הוא שקל?'])
}

export function d09(d: Design) {
  d.bg(C.butter)
  label(d, 'ticket', [600, 180, 780, 190], -3, C.teal, C.cream, ['מזל טוב לרגל'])
  label(d, 'wave', [500, 455, 830, 270], 3, C.orange, C.black, ['החזרה', 'לשוק.'])
  label(d, 'pill', [560, 730, 960, 200], -2, C.burgundy, C.paper, ['אנחנו מתנצלות מראש'])
  label(d, 'cut', [560, 960, 820, 190], 2, C.blue, C.navy, ['על מצב השוק.'])
}

export function d14(d: Design) {
  d.bg(C.sky)
  label(d, 'pill', [580, 175, 860, 190], 3, C.navy, C.butter, ['תארי לך לקבל'])
  label(d, 'wave', [510, 435, 840, 250], -5, C.pink, C.cream, ['מישהי כמוך'])
  label(d, 'cut', [660, 690, 620, 200], 5, C.mustard, C.black, ['ולפשל.'])
  label(d, 'rect', [500, 930, 880, 200], -2, C.red, C.paper, ['איזה אידיוט.'])
}

export function d20(d: Design) {
  d.bg(C.olive)
  label(d, 'cut', [600, 240, 820, 280], -4, C.lilac, C.burgundy, ['גם לטעות'])
  label(d, 'ticket', [500, 540, 800, 240], 4, C.cream, C.black, ['יש תאריך'])
  label(d, 'zig', [560, 880, 880, 310], -4, C.orange, C.cream, ['תפוגה.'])
}

export function d21(d: Design) {
  d.bg(C.burgundy)
  label(d, 'flag', [640, 200, 700, 220], 3, C.blue, C.navy, ['חצי ארון.'])
  label(d, 'wave', [540, 550, 900, 380], -3, C.butter, C.red, ['מיטה', 'שלמה.'])
  label(d, 'pill', [520, 910, 880, 240], 3, C.pink, C.cream, ['אפס תלונות.'])
}

export function d24(d: Design) {
  d.bg(C.lilac)
  label(d, 'rect', [640, 145, 700, 140], -2, C.grey, C.black, ['פעם חיכית'])
  label(d, 'cut', [470, 310, 760, 160], 3, C.brown, C.paper, ['שהוא ישתנה.'])
  label(d, 'wave', [570, 545, 860, 230], -4, C.orange, C.cream, ['עכשיו את', 'מחכה'])
  label(d, 'pill', [520, 780, 880, 190], 2, C.forest, C.butter, ['לשליח מוולט.'])
  label(d, 'zig', [560, 980, 860, 150], -2, C.hot, C.black, ['שדרוג משמעותי.'])
}

export function d27(d: Design) {
  d.bg(C.paper)
  label(d, 'oval', [560, 250, 960, 380], -4, C.red, C.paper, ['לא כל', 'סיפור אהבה'], { pad: 0.7, stretch: 1 })
  label(d, 'cut', [580, 535, 820, 170], 3, C.lilac, C.burgundy, ['נגמר בחתונה.'])
  label(d, 'wave', [500, 745, 800, 170], -2, C.teal, C.cream, ['חלקם נגמרים'])
  label(d, 'rect', [540, 960, 900, 190], 2, C.black, C.butter, ['אצל עורך דין.'])
}

export function d29(d: Design) {
  d.bg(C.orange)
  label(d, 'pill', [560, 200, 900, 250], -3, C.cream, C.red, ['נישואים'])
  label(d, 'zig', [500, 470, 820, 200], 3, C.navy, C.salmon, ['זה לא לכולם.'])
  label(d, 'rect', [680, 710, 600, 180], -3, C.butter, C.black, ['גם הוא'])
  label(d, 'wave', [440, 940, 620, 230], 5, C.burgundy, C.paper, ['לא.'], { stretch: 1.5 })
}

export function d35(d: Design) {
  d.bg(C.black)
  label(d, 'ticket', [660, 180, 660, 190], 3, C.salmon, C.black, ['מותר לך'])
  label(d, 'oval', [510, 440, 900, 310], -4, C.lilac, C.burgundy, ['לבכות עליו.'])
  label(d, 'rect', [640, 695, 680, 160], 2, C.cream, C.black, ['אבל לא עם'])
  label(d, 'wave', [530, 935, 870, 210], -3, C.mustard, C.cream, ['מסקרה יקרה.'])
}
