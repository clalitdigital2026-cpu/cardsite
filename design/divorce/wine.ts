import { W, H, rng, type Design } from '../engine'

const { sin, abs, PI, sqrt } = Math

/** 30. בלון שממריא כי זרק את המשקולת. */
export function d30(d: Design) {
  d.bg('#5CC8FF')
  const [cx, cy, R] = [540, 340, 320]
  d.line(`M${cx - 60} 650L500 800M${cx + 60} 650L580 800`, '#0B2545', 6)
  d.g.beginPath(); d.g.ellipse(cx, cy, 430, R, 0, 0, 7); d.g.fillStyle = '#FF4D6D'; d.g.fill()
  const at = (y: number) => 400 * sqrt(Math.max(0, 1 - ((y - cy) / R) ** 2))
  const row = (t: string, a: number, b: number, bend: number) =>
    d.fill(d.t(t, 'rubik', { w: 100, h: 100 }).envelope((u) => a - bend * sin(PI * u), (u) => b - bend * 0.6 * sin(PI * u), (u, v) => cx + (u * 2 - 1) * at(a + (b - a) * v) * 0.93), '#FFFFFF')
  row('את לא', 120, 238, 42)
  row('מתחילה', 270, 420, 14)
  row('מאפס.', 450, 580, -26)
  d.fill(d.t('את מתחילה עם', 'heebo', { x: 1020, w: 400, y: 712, align: 'right' }), '#0B2545')
  d.fill(d.t('הרבה פחות', 'heebo', { x: 440, w: 380, y: 712, align: 'right' }), '#0B2545')
  d.svg('M0 1000C220 960 420 1090 560 1086C760 1080 900 980 1080 1004V1350H0Z', '#0B2545')
  const b = d.t('בולשיט.', 'rubik', { w: 900, h: 210, y: 838 }).rotate(-5)
  d.extrude(b, 0, 22, '#5B3A1E', 18)
  d.fill(b, '#FFB703')
}

/** 31. "יותר" מתוח לשמיים. הרף ממש על הרצפה. */
export function d31(d: Design) {
  d.bg('#6A2BFF')
  d.fill(d.t('מגיע לך', 'heebo', { x: 1020, w: 440, y: 60, align: 'right' }), '#FFFFFF')
  const s = d.t('יותר.', 'rubik', { w: 1000, h: 700, y: 214 })
  d.fill(s, '#CBFF3D')
  d.rect(0, 1080, W, H, '#2A0E73')
  d.fill(d.t('ובינינו, הרף', 'heebo', { x: 1020, h: 38, y: 966, align: 'right' }), '#FFFFFF')
  d.fill(d.t('לא מאוד גבוה.', 'heebo', { x: 1020, h: 38, y: 1022, align: 'right' }), '#FFFFFF')
  for (let i = 0; i < 12; i++) d.rect(70 + i * 40, 1040, 40, 14, i % 2 ? '#FFFFFF' : '#FF4D2E')
  d.rect(60, 1024, 14, 58, '#FFFFFF', 4)
  d.rect(546, 1024, 14, 58, '#FFFFFF', 4)
}

/** 32. הגעגוע מהדהד, ואז סרטי אזהרה. */
export function d32(d: Design) {
  d.bg('#20344F')
  d.fill(d.t('מותר לך', 'playpen', { w: 420, y: 70 }), '#FFFFFF')
  const m = d.t('להתגעגע', 'fredokaW', { w: 900, h: 190, y: 250 }).rotate(-3)
  ;['#29405F', '#335072', '#426489', '#5B80A8', '#86A8CC'].forEach((c, i) => d.fill(m.move((5 - i) * -10, (5 - i) * 46), c))
  d.fill(m, '#FFFFFF')
  d.fill(d.t('אליו.', 'playpen', { x: 1000, w: 270, y: 600, align: 'right' }), '#FFFFFF')
  const tape = (x: number, y: number, rot: number, t: string, w: number) =>
    d.at(x, y, rot, () => {
      d.rect(-760, -84, 1520, 180, '#0E1A2A')
      d.rect(-760, -92, 1520, 176, '#FFD400')
      for (const yy of [-92, 62]) d.inside(new Path2D(`M-760 ${yy}H760V${yy + 22}H-760Z`), () => { for (let i = -20; i < 21; i++) d.svg('M0 0H26L4 22H-22Z', '#171717', i * 44, yy) })
      d.fill(d.t(t, 'rubik', { x: 0, w, h: 92, y: -50 }), '#171717')
    })
  tape(540, 786, 4, 'רק אל תעשי', 880)
  tape(540, 1032, -4, 'עם זה שטויות.', 940)
}

/** 33. "עצמך" עם כתר, ו"מטומטם" בגודל שמגיע לו. */
export function d33(d: Design) {
  d.bg('#FFC21A')
  d.rays(540, 330, 20, '#FFD04F')
  d.fill(d.t('הלוואי שיכולת', 'secular', { w: 540, y: 56 }), '#4B0E8A')
  d.fill(d.t('לראות את', 'secular', { w: 360, y: 150 }), '#4B0E8A')
  const zig = (u: number) => 440 - 130 * (1 - abs(((u * 3) % 1) * 2 - 1))
  const c = d.t('עצמך', 'rubik', { w: 900, h: 220, y: 330 }).envelope((u) => zig(u), () => 560)
  d.extrude(c, 0, 16, '#4B0E8A', 20)
  d.fill(c, '#FF3D9A')
  for (const u of [1 / 6, 0.5, 5 / 6]) d.circle(90 + 900 * u, 266, 21, '#4B0E8A')
  d.rect(0, 690, W, H, '#4B0E8A')
  d.at(0, 0, 0, () => {
    d.rect(60, 652, 960, 84, '#FFFFFF', 42)
    d.fill(d.t('כמו שאני רואה אותך.', 'secular', { w: 720, y: 672 }), '#4B0E8A')
  })
  d.fill(d.t('היית מבינה איזה', 'secular', { w: 600, y: 776 }), '#FFC21A')
  const m = d.t('מטומטם', 'rubik', { x: 1050, w: 1020, h: 180, y: 858, align: 'right' })
  d.fill(m, '#FFFFFF')
  d.fill(d.t('הוא.', 'rubik', { x: 1050, w: 250, h: 82, y: 1068, align: 'right' }), '#FF3D9A')
}

/** 34. שקט. אותיות סריף וזריחה. */
export function d34(d: Design) {
  d.bg('#F6E9DC')
  ;[[520, '#F9DCC0'], [420, '#F9C99F'], [320, '#F7B07B'], [220, '#F2935C']].forEach(([r, c]) => {
    d.g.beginPath(); d.g.arc(540, 1100, r as number, PI, 0); d.g.fillStyle = c as string; d.g.fill()
  })
  const ink = '#2E2A4F'
  d.fill(d.t('אני מצטערת', 'frankL', { x: 1000, w: 720, y: 96, align: 'right' }), ink)
  d.fill(d.t('שהאיש שאיתו דמיינת', 'frankL', { x: 1000, w: 660, y: 270, align: 'right' }), ink)
  const f = d.t('את העתיד', 'frank', { x: 1000, w: 720, h: 128, y: 372, align: 'right' })
  d.fill(f, ink)
  // העתיד מתפוגג
  for (let i = 0; i < 9; i++) d.rect(0, 372 + i * 15, 640, 2 + i * 0.9, '#F6E9DC')
  d.fill(d.t('הפך לאיש שאת צריכה', 'frankL', { x: 1000, w: 660, y: 570, align: 'right' }), ink)
  const g = d.t('להתאושש', 'frank', { w: 900, h: 190, y: 720 }).envelope((u) => 760 - 70 * sin(PI * u), (u) => 960 - 60 * sin(PI * u))
  d.fill(g, ink)
  d.fill(d.t('ממנו.', 'frankL', { w: 250, y: 962 }), ink)
  d.rect(0, 1096, W, H, '#2E2A4F')
}

/** 35. המסקרה נוזלת מהאותיות. */
export function d35(d: Design) {
  d.bg('#FFE1E6')
  d.fill(d.t('מותר לך', 'heebo', { x: 1000, w: 420, y: 74, align: 'right' }), '#171717')
  const s = d.t('לבכות', 'rubik', { w: 960, h: 300, y: 262 })
  const r = rng(4)
  s.glyphs.forEach((_, i) => {
    const pts = s.glyph(i).glyphs[0].flat().filter((p) => p[1] > 552)
    const xs = pts.map((p) => p[0])
    if (!xs.length) return
    for (const u of [0.2, 0.75]) {
      const x = Math.min(...xs) + (Math.max(...xs) - Math.min(...xs)) * u
      const y = pts.filter((p) => abs(p[0] - x) < 12).length ? 545 : 0
      if (!y) continue
      const len = 60 + r() * 190
      d.line(`M${x} ${y}V${y + len}`, '#171717', 14 + r() * 10)
      d.circle(x, y + len, 13, '#171717')
    }
  })
  d.fill(s, '#171717')
  const w = d.t('עליו.', 'heebo', { x: 1000, w: 260, y: 640, align: 'right' })
  d.stroke(w, '#FFE1E6', 34)
  d.fill(w, '#171717')
  d.rect(0, 850, W, H, '#171717')
  d.fill(d.t('אבל לא עם', 'heeboL', { x: 1000, w: 330, y: 892, align: 'right' }), '#FFFFFF')
  const m = d.t('מסקרה יקרה.', 'frank', { w: 940, h: 130, y: 990 })
  d.fill(m, '#E8B64C')
  d.inside(m, () => d.stripes('#FFE3A1', 16, 150, 24))
}

/** 36. "שבור" שבור, ההומור קופץ, התקווה ניאון. */
export function d36(d: Design) {
  d.bg('#FF5C39')
  d.fill(d.t('הלב שלך', 'heebo', { x: 1000, w: 430, y: 66, align: 'right' }), '#FFFFFF')
  const s = d.t('שבור.', 'rubik', { w: 920, h: 280, y: 236, ls: 0.07 })
  const crack = 'L700 350L560 300L420 420L250 350L-200 400'
  for (const [up, dx, dy, rot] of [[true, 12, -16, 1], [false, -12, 18, -2]] as const)
    d.at(540 + dx, 370 + dy, rot, () => {
      d.g.translate(-540, -370)
      d.inside(new Path2D(`M1300 400${crack}${up ? 'V-200H1300Z' : 'V900H1300Z'}`), () => d.fill(s, '#171717'))
    })
  d.rect(0, 610, W, 280, '#FFD9CC')
  const h = d.t('חוש ההומור שלך', 'fredokaW', { w: 980, h: 110, y: 660 })
  const hop = h.each((g, i) => g.move(0, i % 2 ? -14 : 14).rotate(i % 2 ? 3 : -3))
  d.fill(hop, '#C2185B')
  d.fill(d.t('עדיין עובד.', 'heebo', { w: 420, y: 804 }), '#171717')
  d.rect(0, 890, W, H, '#171717')
  const n = d.t('יש תקווה.', 'fredoka', { w: 800, h: 130, y: 950 })
  for (const [w, c] of [[70, '#1F2A1F'], [48, '#23402A'], [30, '#2B6B3C'], [16, '#46E07A']] as const) d.stroke(n, c, w)
  d.fill(n, '#EFFFF3')
}

/** 37. "יין" הוא הכוס, ומתמלא. */
export function d37(d: Design) {
  d.bg('#FFF3E3')
  d.fill(d.t('את תעברי את זה.', 'secular', { w: 920, y: 76 }), '#5E0B27')
  d.fill(d.t('אני אביא', 'secular', { x: 1000, w: 440, y: 246, align: 'right' }), '#5E0B27')
  const y = d.t('יין.', 'suez', { w: 940, h: 480, y: 420 })
  d.stroke(y, '#5E0B27', 34)
  d.fill(y, '#FFFFFF')
  d.inside(y, () => {
    d.svg('M0 600C180 520 300 660 540 590C760 530 900 650 1080 570V1350H0Z', '#E0457B')
    d.svg('M0 640C200 700 340 570 560 640C780 700 920 590 1080 640V1350H0Z', '#A4123F')
    const r = rng(8)
    for (let i = 0; i < 46; i++) d.circle(r() * W, 690 + r() * 420, 4 + r() * 11, '#D13A68')
  })
}
