import { H, W, poly, rng, type Design } from '../engine'

/** 11. "עפתי" עושה לולאה אחרי מטוס נייר, ו"לא" ענק על הקרקע. */
export function d11(d: Design) {
  d.bg('#7FD6FF')
  d.fill(d.t('בינינו,', 'gveret', { x: 1000, w: 330, y: 62, align: 'right' }), '#0A2A66')
  const a = d.t('אף פעם', 'fredokaW', { w: 960, h: 200, y: 250 }).envelope((u) => 300 - 60 * u, (u) => 470 - 30 * u)
  d.extrude(a, 0, 14, '#0A2A66', 14)
  d.fill(a, '#FFFFFF')
  const no = d.t('לא', 'rubik', { x: 1020, w: 440, h: 330, y: 570, align: 'right' })
  d.extrude(no, -12, 16, '#0A2A66', 14)
  d.fill(no, '#FF3B30')
  // עפתי: האותיות על מסלול טיסה
  const fly = d.t('עפתי', 'suez', { x: 40, w: 480, h: 160, y: 700, align: 'left' })
  const on = fly.each((g, i) => g.rotate([-8, 14, -14, 22][i]).move([0, -6, -14, -10][i], [46, 6, -20, -30][i]))
  d.line('M560 930C470 960 380 940 300 880C200 800 120 900 190 950C270 1000 330 860 230 740C180 680 130 620 110 560', '#FFFFFF', 7, [4, 20])
  d.extrude(on, 6, 10, '#0A2A66', 10)
  d.fill(on, '#FFE229')
  d.at(96, 572, -28, () => {
    d.g.scale(0.85, 0.85)
    d.poly([[0, -74], [58, 50], [8, 22]], '#FFFFFF')
    d.poly([[0, -74], [-52, 40], [-4, 22]], '#E4F3FF')
    d.poly([[0, -74], [8, 22], [0, 52], [-4, 22]], '#0A2A66')
  })
  d.rect(0, 1080, W, H, '#0A2A66')
  const b = d.t('עליו.', 'rubik', { x: 1000, w: 600, y: 958, h: 170, align: 'right' })
  d.extrude(b, 0, 0.1, '#7FD6FF', 0)
  d.stroke(b, '#0A2A66', 26)
  d.fill(b, '#FFFFFF')
}

/** 12. צעקה שגדלה, עם הדהוד צבעוני סביב כל מילה. */
export function d12(d: Design) {
  d.bg('#FF2F6D')
  d.fill(d.t('עכשיו כשמותר', 'heeboL', { x: 1000, w: 420, y: 52, align: 'right' }), '#FFFFFF')
  d.fill(d.t('להגיד את זה...', 'heeboL', { x: 1000, w: 420, y: 118, align: 'right' }), '#FFFFFF')
  const s = [
    d.t('מה', 'rubik', { x: 960, w: 330, h: 170, y: 300, align: 'right' }).rotate(4),
    d.t('לעזאזל', 'rubik', { w: 840, h: 200, y: 535 }).rotate(-4),
    d.t('חשבת?', 'rubik', { w: 870, h: 250, y: 780 }).envelope((u) => 800 - 30 * Math.sin(Math.PI * u), (u) => 1020 + 30 * Math.sin(Math.PI * u)),
  ]
  const all = s[0].plus(...s.slice(1))
  for (const [w, c] of [[186, '#FFD60A'], [142, '#FF2F6D'], [104, '#171717'], [66, '#FFFFFF'], [30, '#171717']] as const) d.stroke(all, c, w)
  s.forEach((x, i) => d.fill(x, ['#FFD60A', '#FFFFFF', '#FFD60A'][i]))
}

/** 13. הרשימה נמתחת עד הסוף. */
export function d13(d: Design) {
  d.bg('#FF6F3C')
  const r = rng(5)
  d.at(0, 0, 0, () => {
    const pts: [number, number][] = [[96, -10], [984, -10], [984, 1230]]
    for (let x = 984; x > 96; x -= 37) pts.push([x - 18, 1230 + (r() * 6 + 18)], [x - 37, 1230])
    d.poly(pts.map(([x, y]) => [x + 18, y + 18]), '#B93A10')
    d.poly(pts, '#FFFDF5')
  })
  for (let i = 0; i < 9; i++) d.rect(96, 118 + i * 124, 888, 3, '#BFD9F2')
  d.rect(886, 0, 4, 1230, '#FF9FA8')
  const note = (t: string, y: number, w: number) => {
    d.fill(d.t(t, 'gveret', { x: 850, w, y, align: 'right' }), '#1D2B6B')
    d.line(`M912 ${y + 14}h44v44h-44z`, '#1D2B6B', 6)
    d.line(`M920 ${y + 34}l14 16l34 -48`, '#E3262E', 9)
  }
  note('לא רציתי', 62, 380)
  note('להגיד לך אז,', 186, 540)
  note('אבל עכשיו', 310, 420)
  d.fill(d.t('יש לי', 'karantina', { x: 850, w: 230, y: 424, align: 'right' }), '#171717')
  const s = d.t('רשימה.', 'karantina', { x: 540, w: 800, h: 480, y: 570 })
  d.fill(s, '#E3262E')
  d.inside(s, () => { for (let y = 590; y < 1056; y += 30) d.rect(96, y, 888, 7, '#FFFDF5') })
}

/** 14. "ולפשל" מועדת על הדשא. */
export function d14(d: Design) {
  for (let i = 0; i < 8; i++) d.rect(0, i * 180, W, 180, i % 2 ? '#1E9E4A' : '#23B255')
  d.line('M540 1000m-330 0a330 330 0 1 0 660 0a330 330 0 1 0 -660 0', '#FFFFFF55', 10)
  d.fill(d.t('תארי לך לקבל', 'secular', { w: 900, y: 74 }), '#FFFFFF')
  const k = d.t('מישהי כמוך', 'suez', { w: 980, h: 190, y: 258 })
  d.extrude(k, 0, 22, '#7A4B00', 12)
  d.fill(k, '#FFD43B')
  d.inside(k, () => d.rect(0, 258, W, 74, '#FFE98A'))
  const f = d.t('ולפשל.', 'rubik', { x: 600, w: 840, h: 230, y: 580 })
  const fall = f.each((g, i) => g.rotate([0, -4, 5, -9, -16, 0][i]).move([14, 6, 0, -8, -34, -74][i], [0, 4, 6, 24, 84, 90][i]))
  d.extrude(fall, 8, 14, '#0B4A20', 12)
  d.fill(fall, '#FFFFFF')
  d.rect(0, 985, W, H, '#0B4A20')
  d.fill(d.t('איזה אידיוט.', 'rubik', { w: 960, y: 1020, h: 150 }), '#FFD43B')
}

/** 15. הפסד קטן, ואז חתיכת הפסד שלא נכנסת לכרטיס. */
export function d15(d: Design) {
  d.bg('#C8B5FF')
  d.fill(d.t('הפסד שלו.', 'heebo', { x: 1010, h: 58, y: 70, align: 'right' }), '#1A1040')
  const a = d.t('וחתיכת', 'suez', { x: 1010, w: 900, h: 250, y: 230, align: 'right' })
  const b = d.t('הפסד.', 'suez', { x: 1010, w: 930, h: 400, y: 590, align: 'right' })
  const both = a.plus(b)
  d.extrude(both, -900, 900, '#1A1040', 34)
  d.fill(both, '#FF4D2E')
  d.inside(both, () => d.dots('#FFB199', 6, 26, { x: 0, y: 200, w: W, h: 900 }))
}

/** 16. תפריט: הדגל האדום מתנוסס על הלמד של "לא". */
export function d16(d: Design) {
  d.bg('#F7E7CE')
  d.checks('#E8C9A8', 60)
  d.rect(60, 60, 960, 1230, '#F7E7CE', 12)
  d.line('M84 84H996V1266H84Z', '#8E0F22', 6)
  d.line('M98 98H982V1252H98Z', '#8E0F22', 2)
  d.fill(d.t('לפחות עכשיו את יודעת', 'frankL', { w: 760, y: 134 }), '#4A0A14')
  d.fill(d.t('מה', 'serifC', { x: 930, w: 190, y: 330, h: 170, align: 'right' }), '#8E0F22')
  const no = d.t('לא', 'serifC', { x: 640, w: 460, y: 430, h: 280, align: 'center' }).move(-200, 0)
  d.fill(no, '#D90429')
  const l = no.glyph(0).glyphs[0].flat()
  const top = l.reduce((m, p) => (p[1] < m[1] ? p : m))
  d.rect(top[0] - 5, top[1] - 100, 14, 160, '#4A0A14')
  d.svg('M0 0C60 -26 90 26 170 0V92C90 118 60 66 0 92Z', '#D90429', top[0] + 9, top[1] - 98)
  const z = d.t('להזמין', 'serifC', { w: 820, h: 200, y: 768 })
  d.fill(z, '#4A0A14')
  d.fill(d.t('שוב.', 'frank', { w: 250, y: 1010 }), '#D90429')
}

/** 17. קופסת מתנה איזומטרית. כל פאה היא חלק מהמשפט. */
export function d17(d: Design) {
  d.bg('#B8F23A')
  const c: [number, number] = [540, 560]
  const [T, L, R, TL, TR, B, BL, BR]: [number, number][] = [[540, 130], [70, 345], [1010, 345], [70, 345], [1010, 345], [540, 1140], [70, 905], [1010, 905]]
  d.poly([T, R, c, L], '#FF9AD1')
  d.poly([L, c, B, BL], '#E0218A')
  d.poly([c, R, BR, B], '#A30F63')
  const mid = (a: [number, number], b: [number, number], k: number): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  void TL
  void TR
  // פאה עליונה: שתי שורות שמקבילות לצלע הימנית הקדמית
  const top = (s: ReturnType<Design['t']>, v1: number, v2: number) => {
    const P = (u: number, v: number): [number, number] => { const a = mid(L, T, u), b = mid(c, R, u); return mid(a, b, v) }
    return s.quad(P(0.1, v1), P(0.9, v1), P(0.9, v2), P(0.1, v2))
  }
  d.fill(top(d.t('מאחלת', 'rubik', { w: 100, h: 100 }), 0.12, 0.45), '#5C0636')
  d.fill(top(d.t('לו', 'rubik', { w: 100, h: 100 }), 0.58, 0.9), '#FFFFFF')
  const face = (s: ReturnType<Design['t']>, a: [number, number], b: [number, number], b2: [number, number], a2: [number, number], v1: number, v2: number, c1: string) => {
    const P = (u: number, v: number) => mid(mid(a, b, u), mid(a2, b2, u), v)
    d.fill(s.quad(P(0.08, v1), P(0.92, v1), P(0.92, v2), P(0.08, v2)), c1)
  }
  face(d.t('בדיוק', 'rubik', { w: 100, h: 100 }), c, R, BR, B, 0.12, 0.5, '#FFE229')
  face(d.t('את מה', 'rubik', { w: 100, h: 100 }), c, R, BR, B, 0.62, 0.88, '#FFFFFF')
  face(d.t('שמגיע', 'rubik', { w: 100, h: 100 }), L, c, B, BL, 0.12, 0.42, '#FFFFFF')
  face(d.t('לו.', 'rubik', { w: 100, h: 100 }), L, c, B, BL, 0.6, 0.9, '#FFE229')
  // סרט
  d.svg('M0 0C-70 -110 -190 -110 -170 -40C-155 10 -60 12 0 0C70 -110 190 -110 170 -40C155 10 60 12 0 0Z', '#FFE229', 540, 134, 1)
  d.circle(540, 128, 26, '#FFC400')
}

/** 18. שיעור שלא נגמר, זוחל לאינסוף. */
export function d18(d: Design) {
  d.bg('#0B0B1E')
  const r = rng(9)
  for (let i = 0; i < 120; i++) d.circle(r() * W, r() * 900, 1 + r() * 2.6, '#FFFFFF')
  const lines = [['הוא היה', 'heebo'], ['שיעור לחיים.', 'heebo'], ['שיעור', 'rubik'], ['קצת', 'rubik'], ['ארוך', 'rubik'], ['מדי.', 'rubik']] as const
  const ys = [60, 128, 160, 236, 262, 392, 426, 592, 640, 856, 908, 1130]
  lines.forEach(([t, f], i) => {
    const [a, b] = [ys[i * 2], ys[i * 2 + 1]]
    const half = (y: number) => 118 + ((y - 60) / 1070) * 400
    const s = d.t(t, f, { w: 100, h: 100 }).envelope(() => a, () => b, (u, v) => 540 + (u * 2 - 1) * half(a + (b - a) * v))
    d.fill(s, i > 1 ? '#FFD91A' : '#FFF3B0')
  })
}

/** 19. מראה: "בדיוק כמוהו" מתפעל מההשתקפות של עצמו. */
export function d19(d: Design) {
  d.bg('#0B6E63')
  for (let i = 0; i < 9; i++) {
    const a = ((-80 + i * 20) * Math.PI) / 180
    const [x, y] = [540 + 660 * Math.sin(a), 640 - 640 * Math.cos(a)]
    d.at(x, y, (a * 180) / Math.PI, () => {
      d.svg('M0 -120C70 -90 80 20 0 110C-80 20 -70 -90 0 -120Z', '#C6E635')
      d.circle(0, -20, 44, '#1B2A9B')
      d.circle(0, -20, 22, '#12C2B0')
    })
  }
  d.fill(d.t('מקווה שהוא ימצא', 'secular', { w: 620, y: 232 }), '#FFFFFF')
  d.fill(d.t('מישהי', 'secular', { w: 360, y: 330, h: 104 }), '#FFFFFF')
  const a = d.t('בדיוק', 'suez', { w: 720, h: 150, y: 486 })
  const b = d.t('כמוהו.', 'suez', { w: 940, h: 190, y: 700 })
  const both = a.plus(b)
  const y0 = 912
  d.rect(0, y0, W, H, '#1B2A9B')
  d.inside(new Path2D(`M0 ${y0}H1080V1350H0Z`), () => d.fill(b.map((x, y) => [x + 10 * Math.sin(y / 14), 2 * y0 - y]), '#3F55E8'))
  d.extrude(a, 0, 12, '#053B35', 8)
  d.fill(both, '#FFD23F')
}

/** 20. אריזת סופר, עם חותמת תפוגה. */
export function d20(d: Design) {
  d.bg('#FFFFFF')
  d.poly([[0, 0], [W, 0], [W, 490], [0, 625]], '#0057FF')
  const a = d.t('גם', 'fredokaW', { x: 1000, w: 330, h: 130, y: 56, align: 'right' })
  d.fill(a, '#FFE229')
  const b = d.t('לטעות', 'fredokaW', { w: 940, h: 220, y: 330 }).rotate(-7)
  d.extrude(b, 0, 18, '#00227A', 26)
  d.fill(b, '#FFFFFF')
  d.fill(d.t('יש תאריך', 'heebo', { x: 1000, w: 620, y: 636, align: 'right' }), '#171717')
  const r = rng(21)
  for (let i = 0, x = 70; x < 330; i++) { const w = 4 + r() * 9; d.rect(x, 640, w, 116, '#171717'); x += w + 3 + r() * 6 }
  d.at(540, 960, -8, () => {
    d.line('M-440 -120H440V120H-440Z', '#E8112D', 20)
    d.line('M-412 -92H412V92H-412Z', '#E8112D', 6)
    d.fill(d.t('תפוגה.', 'handjet', { x: 0, y: -62, w: 740, h: 124 }), '#E8112D')
  })
  void poly
}
