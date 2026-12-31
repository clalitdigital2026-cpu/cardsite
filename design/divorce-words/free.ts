import { H, Shape, W, poly, rng, type Design } from '../engine'

/** 01. תווית משלוח: הבעיה יוצאת מהכרטיס אל מישהי אחרת. */
export function d01(d: Design) {
  d.bg('#FF5B2E')
  const hi = d.t('מזל טוב!', 'suez', { w: 760, y: 70, h: 120 }).envelope((u) => 150 - 90 * Math.sin(Math.PI * u), (u) => 270 - 60 * Math.sin(Math.PI * u))
  d.extrude(hi, -10, 14, '#7A1200', 6)
  d.fill(hi, '#FFF3D6')
  const a = d.t('מעכשיו הוא', 'heebo', { x: 980, y: 330, h: 74, align: 'right' })
  d.fill(a, '#171717')
  const big = d.t('בעיה', 'rubik', { x: 545, y: 0, w: 900, h: 330 }).quad([60, 520], [1010, 430], [1010, 760], [60, 800])
  d.extrude(big, -130, 640, '#171717', 14)
  d.stroke(big, '#171717', 22)
  d.fill(big, '#FFE229')
  // תווית מזוודה קשורה לאות
  d.line('M205 560C150 470 120 440 110 400', '#FFF3D6', 7)
  d.at(120, 350, -24, () => {
    d.poly([[-46, 60], [-46, -90], [0, -130], [46, -90], [46, 60]], '#FFF3D6')
    d.circle(0, -88, 11, '#FF5B2E')
    for (let i = 0; i < 4; i++) d.rect(-28, -50 + i * 22, i % 2 ? 40 : 56, 9, '#171717')
  })
  const b = d.t('של מישהי', 'heebo', { x: 1000, y: 850, h: 72, align: 'right' })
  d.fill(b, '#FFFFFF')
  const c = d.t('אחרת.', 'rubik', { x: 1000, y: 962, w: 560, align: 'right' })
  d.fill(c, '#FFFFFF')
  d.line('M395 1012H110M190 930L108 1012L190 1094', '#FFFFFF', 34)
}

/** 02. המגרסה: "העצבים" יורדים לרצועות. */
export function d02(d: Design) {
  d.bg('#1B2BFF')
  d.fill(d.t('שתזכי', 'fredokaW', { x: 1000, y: 70, w: 640, align: 'right' }), '#FFFFFF')
  d.fill(d.t('לשנה הבאה', 'fredokaW', { x: 1000, y: 258, w: 920, align: 'right' }), '#FFE229')
  d.fill(d.t('בלי', 'fredokaW', { x: 1000, y: 440, h: 96, align: 'right' }), '#FFFFFF')
  const nerve = d.t('העצבים', 'rubik', { x: 540, y: 560, w: 940, h: 300 })
  d.inside(new Path2D('M0 0H1080V760H0Z'), () => { d.extrude(nerve, -8, 10, '#8E0026', 8); d.fill(nerve, '#FF2E63') })
  d.rect(30, 745, 1020, 46, '#0A0F66', 23)
  const r = rng(7)
  const n = 34
  for (let i = 0; i < n; i++) {
    const x = 66 + (i * 950) / n
    const drop = 34 + r() * 74 + (i % 5 === 0 ? 40 : 0)
    d.g.save()
    d.g.translate(0, drop)
    d.g.translate(x, 860)
    d.g.rotate((r() - 0.5) * 0.09)
    d.g.translate(-x, -860)
    d.g.beginPath()
    d.g.rect(x, 752, 950 / n - 5, 150)
    d.g.clip()
    d.rect(x, 752, 40, 150, i % 2 ? '#2F3FFF' : '#0F1CCB')
    d.fill(nerve, '#FF2E63')
    d.g.restore()
  }
  d.rect(30, 745, 1020, 46, '#0A0F66', 23)
  d.fill(d.t('של השנה שעברה.', 'fredoka', { x: 540, y: 1096, w: 800 }), '#FFFFFF')
}

/** 03. סורגים כפופים, והמילה יוצאת ביניהם. */
export function d03(d: Design) {
  d.bg('#FF7A00')
  const a = d.t('ברכות לרגל', 'cond', { w: 900, y: 84, h: 170 })
  d.fill(a, '#171717')
  const b = d.t('שחרורך', 'rubik', { w: 1040, y: 330, h: 330 }).envelope((u) => 380 - 70 * Math.sin(Math.PI * u), (u) => 660 + 60 * Math.sin(Math.PI * u))
  const c = d.t('המוקדם.', 'cond', { w: 1000, y: 800, h: 250 })
  d.fill(c, '#171717')
  const bars = (i: number) => {
    const x = 60 + i * 120
    const side = x < 540 ? -1 : 1
    const bend = side * Math.max(0, 210 - Math.abs(x - 540)) * 0.95
    return `M${x} 290C${x} 400 ${x + bend} 420 ${x + bend} 520C${x + bend} 620 ${x} 640 ${x} 770`
  }
  d.rect(0, 280, W, 26, '#171717')
  d.rect(0, 756, W, 26, '#171717')
  for (let i = 0; i < 9; i++) d.line(bars(i), '#171717', 26, [], 'butt')
  d.extrude(b, 12, 16, '#171717', 20)
  d.fill(b, '#FFFFFF')
  for (const i of [0, 8]) d.line(bars(i), '#171717', 26, [], 'butt')
}

/** 04. סרט סימון ומנוף: "המפגע" תלוי באוויר. */
export function d04(d: Design) {
  d.bg('#FFD400')
  d.line('M180 0V330', '#171717', 14)
  d.line('M180 330C180 330 222 340 222 378C222 424 142 428 142 384', '#171717', 28)
  d.line('M190 412L90 700M190 412L960 560', '#171717', 10)
  d.fill(d.t('מזל טוב לרגל', 'secular', { x: 1010, w: 720, y: 80, h: 116, align: 'right' }), '#171717')
  const hs = d.t('הסרת', 'rubik', { x: 1010, y: 252, w: 690, h: 220, align: 'right' })
  d.stroke(hs, '#FFD400', 26)
  d.fill(hs, '#171717')
  const m = d.t('המפגע.', 'rubik', { w: 1000, h: 330, y: 620 }).rotate(-9).move(0, 10)
  d.extrude(m, -16, 22, '#171717', 30)
  d.fill(m, '#FFFFFF')
  d.inside(m, () => d.stripes('#FF3D00', 54, 54, 38))
  d.inside(new Path2D('M0 1080H1080V1110H0Z'), () => { d.rect(0, 1080, W, 30, '#171717'); d.stripes('#FFD400', 30, 30, 38) })
}

/** 05. "גט" ענק שנחצה לשניים. */
export function d05(d: Design) {
  d.bg('#FF3E8A')
  d.rays(540, 470, 22, '#FF5D9E')
  const g = d.t('גט', 'suez', { w: 900, h: 560, y: 110 })
  const gimel = g.glyph(0).rotate(9).move(6, -6)
  const tet = g.glyph(1).rotate(-6).move(-14, 22)
  for (const x of [tet, gimel]) { d.extrude(x, 16, 24, '#5A0030', 14); d.fill(x, '#FFE229') }
  const s = d.t('שמח!', 'suez', { w: 880, h: 270, y: 790 }).envelope((u) => 800 + 40 * Math.sin(u * Math.PI * 2), (u) => 1070 + 40 * Math.sin(u * Math.PI * 2))
  d.extrude(s, 10, 16, '#5A0030', 12)
  d.fill(s, '#FFFFFF')
  const r = rng(11)
  for (let i = 0; i < 70; i++) {
    const [x, y] = [r() * W, r() * H]
    if (x > 90 && x < 990 && y > 90 && y < 1290) continue
    d.at(x, y, r() * 180, () => d.rect(-14, -6, 28, 12, ['#FFE229', '#FFFFFF', '#5A0030'][i % 3], 3))
  }
}

/** 06. האותיות יורדות במדרגות ונהיות רזות, ואז השאלה הכבדה נופלת בסוף. */
export function d06(d: Design) {
  d.bg('#BDF5D8')
  d.fill(d.t('מזל טוב על', 'rubik', { x: 1010, y: 80, w: 720, align: 'right' }), '#0B3B2E')
  const word = 'הירידה'
  const said = d.said.length
  let x = 1010
  ;[...word].forEach((ch, i) => {
    const w = (ch === 'י' ? 74 : 178) - i * 15
    const h = 240 - i * 22
    const s = d.t(ch, i < 2 ? 'rubik' : i < 4 ? 'heebo' : i < 5 ? 'rubikL' : 'heeboL', { x, y: 240 + i * 66, w: ch === 'י' ? w * 0.8 : w, h, align: 'right' })
    d.fill(s, i % 2 ? '#0B3B2E' : '#FF4B2B')
    x -= w + 22
  })
  d.said.splice(said, word.length, word)
  d.fill(d.t('במשקל.', 'heeboL', { x: 70, y: 742, w: 390, align: 'left' }), '#0B3B2E')
  const q = d.t('כמה הוא שקל?', 'rubik', { w: 1040, h: 230, y: 890 }).envelope((u) => 862 + 56 * Math.sin(Math.PI * u), (u) => 1046 + 74 * Math.sin(Math.PI * u))
  d.fill(poly([[0, 1088], ...Array.from({ length: 41 }, (_, i): [number, number] => [(i / 40) * W, 1066 + 76 * Math.sin((Math.PI * i) / 40)]), [W, H], [0, H]]), '#0B3B2E')
  d.fill(q, '#FF4B2B')
}

/** 07. בקבוק שלם מאותיות. */
export function d07(d: Design) {
  d.bg('#FF9DBB')
  d.rays(540, 210, 18, '#FFB0C8', 1700, 0.1)
  // פקק
  d.at(700, 92, 24, () => { d.rect(-62, -58, 124, 66, '#E8B96A', 14); d.rect(-44, 0, 88, 62, '#D39B45', 8) })
  const r = rng(3)
  for (let i = 0; i < 26; i++) d.circle(420 + r() * 300, 20 + r() * 170, 6 + r() * 14, i % 3 ? '#FFE9A8' : '#FFFFFF')
  const y0 = 215
  const edge = (y: number) => (y < 420 ? 140 : y < 520 ? 140 + 260 * Math.sin(((y - 420) / 100) * (Math.PI / 2)) : 400)
  const row = (text: string, font: string, y1: number, y2: number, c: string, pad = 0) => {
    const s = d.t(text, font, { w: 100, h: 100 })
    const out = s.envelope(() => y1, () => y2, (u, v) => 540 + (u * 2 - 1) * (edge(y1 + (y2 - y1) * v) - pad))
    d.fill(out, c)
  }
  const pts: [number, number][] = []
  for (let y = y0 - 24; y <= 1140; y += 6) pts.push([540 + edge(y) + 34, y])
  for (let y = 1140; y >= y0 - 24; y -= 6) pts.push([540 - edge(y) - 34, y])
  d.poly(pts, '#07241A')
  row('סוף', 'cond', y0, y0 + 88, '#FFE229')
  row('סוף', 'cond', y0 + 106, y0 + 194, '#FFE229')
  row('סיבה', 'rubik', 486, 600, '#FFFFFF', 0)
  row('טובה', 'rubik', 632, 752, '#FFFFFF')
  row('לפתוח', 'rubik', 786, 896, '#FFFFFF')
  d.rect(106, 922, 868, 190, '#FFE229', 10)
  row('שמפניה.', 'suez', 948, 1078, '#0E3B2C', 26)
}

/** 08. מצבה שנקרעת בדיוק ב"יפריד". */
export function d08(d: Design) {
  d.bg('#C9B6FF')
  const tomb = 'M150 1010V430C150 190 320 70 540 70C760 70 930 190 930 430V1010Z'
  const cut = 'M700 0L655 200L700 380L640 420L610 690L699 745L694 1100'
  const rows = [
    [d.t('עד שהמוות', 'frank', { w: 560, y: 216 }), 2, '#C9B6FF'],
    [d.t('יפריד', 'frank', { w: 700, h: 250, y: 420 }), 2, '#FFFFFF'],
    [d.t('ביניכם?', 'frank', { w: 640, h: 170, y: 760 }), 2, '#C9B6FF'],
  ] as const
  for (const [right, dx, rot] of [[true, 44, 5], [false, -44, -4]] as const)
    d.at(540 + dx, 1010, rot, () => {
      d.g.translate(-540, -1010)
      d.inside(new Path2D(`${cut}${right ? 'H1300V0Z' : 'H-300V0Z'}`), () => d.svg(tomb, '#19122B'))
      for (const [s, k, c] of rows) d.fill(new Shape(right ? s.glyphs.slice(0, k) : s.glyphs.slice(k), s.box), c)
    })
  d.rect(0, 990, W, H, '#19122B')
  const m = d.t('מזל שלא חיכית.', 'frank', { w: 980, h: 150, y: 1022 })
  d.fill(m, '#FF6A3D')
}

/** 09. שלטי מחיר של שוק, והסוף כבר נבול. */
export function d09(d: Design) {
  d.bg('#FFF4DC')
  for (let i = 0; i < 9; i++) {
    d.rect(i * 120, 0, 120, 110, i % 2 ? '#FFFFFF' : '#0C8F4D')
    d.circle(i * 120 + 60, 110, 60, i % 2 ? '#FFFFFF' : '#0C8F4D')
  }
  d.burst(280, 340, 250, 18, 0.16, '#FF2D20', 0.1)
  const a = d.t('מזל טוב', 'playpen', { x: 280, w: 340, y: 262 }).rotate(-10, 280, 340)
  const b = d.t('לרגל', 'playpen', { x: 280, w: 220, y: 372 }).rotate(-10, 280, 340)
  d.fill(a, '#FFFFFF')
  d.fill(b, '#FFE229')
  d.fill(d.t('החזרה', 'secular', { x: 1020, w: 450, y: 330, h: 150, align: 'right' }), '#171717')
  const m = d.t('לשוק.', 'suez', { w: 960, h: 300, y: 580 }).envelope((u) => 610 - 50 * u, (u) => 900 + 10 * u)
  d.extrude(m, -14, 18, '#075E32', 8)
  d.fill(m, '#0FBF63')
  d.poly([[0, 960], [W, 935], [W, H], [0, H]], '#FF2D20')
  d.fill(d.t('אנחנו מתנצלות מראש', 'secular', { w: 740, y: 976 }), '#FFE229')
  const s = d.t('על מצב השוק.', 'playpen', { w: 900, h: 110, y: 1080 }).envelope((u) => 1058 + 10 * (1 - u) ** 2, (u) => 1136 + 14 * (1 - u) ** 3)
  d.fill(s, '#FFFFFF')
}

/** 10. שקיעה של שנות ה-70, והמשפט הישן מתעופף בבועה. */
export function d10(d: Design) {
  d.bg('#0F4C5C')
  const cs = ['#FFE8C2', '#FFC145', '#FF8A3D', '#F0533A', '#B9264F']
  ;[620, 540, 460, 380, 300].forEach((r, i) => d.circle(540, 760, r, cs[4 - i]))
  d.rect(0, 1100, W, H, '#0F4C5C')
  const w = (text: string, y: number, h: number, c: string, amp: number) => {
    const s = d.t(text, 'fredokaW', { w: 980, h, y }).envelope((u) => y + amp * Math.sin(u * 6.28 + 0.6), (u) => y + h + amp * Math.sin(u * 6.28 + 0.6))
    d.extrude(s, 0, 16, '#0A303B', 16)
    d.fill(s, c)
  }
  w('ברוכה הבאה', 96, 150, '#FFFFFF', 26)
  w('לחיים', 320, 270, '#FFE8C2', 34)
  w('שאחרי', 660, 190, '#FFFFFF', 26)
  d.at(540, 992, -5, () => {
    d.g.beginPath()
    d.g.roundRect(-440, -86, 880, 158, 79)
    d.g.fillStyle = '#FFFFFF'
    d.g.fill()
    d.poly([[-300, 60], [-220, 60], [-330, 128]], '#FFFFFF')
    d.fill(d.t('ה״בסדר, מה שתגיד״.', 'gveret', { x: 0, w: 800, y: -44 }), '#0F4C5C')
    // כנפיים
    for (const k of [1, -1]) {
      d.g.save()
      d.g.scale(k, 1)
      d.svg('M430 -20C500 -120 560 -130 600 -110C570 -90 590 -80 600 -60C570 -56 580 -40 580 -24C540 -20 520 10 430 10Z', '#FFE8C2')
      d.g.restore()
    }
  })
}
