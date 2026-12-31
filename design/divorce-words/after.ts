import { type Shape, W, H, type Design } from '../engine'

const sin = Math.sin
const PI = Math.PI

/** 21. חצי ארון (חצי מלא), מיטה ענקית, אפס תלונות. */
export function d21(d: Design) {
  d.bg('#FF7F2A')
  d.rect(0, 0, W, 330, '#D9C7FF')
  const a = d.t('חצי ארון.', 'rubik', { w: 960, h: 170, y: 66 })
  d.stroke(a, '#2B1160', 7)
  d.inside(new Path2D('M530 0H1080V330H530Z'), () => d.fill(a, '#2B1160'))
  const b = d.t('מיטה שלמה.', 'rubik', { w: 1010, h: 400, y: 410 }).envelope((u) => 500 - 50 * sin(PI * u), (u) => 806 + 40 * sin(PI * u))
  d.extrude(b, 0, 26, '#2B1160', 18)
  d.fill(b, '#FFFFFF')
  d.rect(0, 910, W, H, '#2B1160')
  d.fill(d.t('אפס תלונות.', 'rubik', { w: 900, h: 120, y: 962 }), '#FF7F2A')
}

/** 22. הכרטיס הוא שלט, וכל אות היא כפתור. */
export function d22(d: Design) {
  d.bg('#00C2B2')
  d.rect(104, 64, 900, 1060, '#00796F', 90)
  d.rect(90, 40, 900, 1060, '#1C1C22', 90)
  d.circle(150, 96, 13, '#FF3B30')
  const keys = (t: string, font: string, y: number, size: number, gap: number, color: (i: number) => string, spaces: number[] = []) => {
    const s = d.t(t, font, { h: size * 0.46, y })
    const dot = t.endsWith('.')
    const n = s.glyphs.length - (dot ? 1 : 0)
    const width = n * size + (n - 1) * gap + spaces.length * size * 0.35 + (dot ? size * 0.34 : 0)
    let x = 540 + width / 2
    s.glyphs.forEach((_, i) => {
      const g = s.glyph(i)
      if (dot && i === n) {
        d.circle(x + gap - size * 0.2, y + size * 0.82, size * 0.12, '#FFFFFF')
        return
      }
      if (spaces.includes(i)) x -= size * 0.35
      const c = color(i)
      d.rect(x - size, y + 12, size, size, '#000000', size * 0.3)
      d.rect(x - size, y, size, size, c, size * 0.3)
      const long = t === 'שלך.' && i === 2 // ך צריכה רגל ארוכה כדי שלא תיראה כמו ר
      d.fill((long ? g.scale(1, 1.34, 0, y - size * 0.06) : g).move(x - size / 2 - (g.box.x + g.box.w / 2), size * (long ? 0.22 : 0.27)), c === '#FFFFFF' || c === '#FFE229' ? '#1C1C22' : '#FFFFFF')
      x -= size + gap
    })
  }
  keys('סוף סוף', 'fredoka', 126, 112, 14, () => '#3A3A46', [3])
  keys('השלט', 'fredoka', 268, 196, 16, () => '#FFFFFF')
  keys('שלך.', 'rubik', 498, 236, 18, (i) => ['#FF3B30', '#FFE229', '#1FA2FF'][i])
  keys('גם החיים.', 'fredoka', 776, 100, 10, (i) => (i < 2 ? '#3A3A46' : '#00A896'), [2])
  d.line('M250 960H430M340 960v0', '#3A3A46', 44)
  d.line('M650 960H830', '#3A3A46', 44)
  d.line('M322 960h36M722 960h36M740 942v36', '#FFFFFF', 8)
}

/** 23. פיצוץ קומיקס ושלט ל׳ אדום מחוק. */
export function d23(d: Design) {
  d.bg('#FF3B30')
  d.dots('#C9150C', 13, 44, undefined, (_, y) => Math.max(0.15, 1 - y / 1000))
  d.burst(556, 466, 700, 18, 0.24, '#171717', 0.1)
  d.burst(540, 450, 670, 18, 0.24, '#FFE229', 0.1)
  const a = d.t('רווקה', 'rubik', { w: 860, h: 270, y: 210 }).envelope((u) => 250 - 90 * sin(PI * u), (u) => 480 - 60 * sin(PI * u))
  d.extrude(a, -14, 20, '#171717', 22)
  d.fill(a, '#FFFFFF')
  const b = d.t('עם ניסיון.', 'rubik', { w: 800, h: 190, y: 530 }).rotate(-4)
  d.extrude(b, -10, 14, '#171717', 18)
  d.fill(b, '#FF3B30')
  d.at(540, 900, -3, () => {
    d.rect(-560, -104, 1120, 212, '#171717')
    d.fill(d.t('לא מקבלת', 'heebo', { x: 490, w: 470, h: 88, y: -44, align: 'right' }), '#FFFFFF')
    d.fill(d.t('מתלמדים.', 'heebo', { x: -10, w: 450, h: 88, y: -44, align: 'right' }), '#FFE229')
  })
}

/** 24. האותיות של פעם עשויות מפסים איטיים. של עכשיו טסות. */
export function d24(d: Design) {
  d.bg('#EDE6DA')
  const slow = (t: string, y: number, w: number, h: number) => {
    const s = d.t(t, 'rubik', { w, h, y })
    d.inside(s, () => { for (let k = 0; k < 900; k += 15) d.line(`M540 ${y + h / 2}m-${k} 0a${k} ${k} 0 1 0 ${2 * k} 0a${k} ${k} 0 1 0 -${2 * k} 0`, '#8C8272', 8) })
    d.stroke(s, '#8C8272', 5)
  }
  slow('פעם חיכית', 64, 920, 140)
  slow('שהוא ישתנה.', 256, 940, 120)
  d.poly([[0, 480], [W, 420], [W, H], [0, H]], '#101828')
  const fast = (t: string, font: string, y: number, w: number, h: number, c: string) => {
    const s = d.t(t, font, { x: 990, w, h, y, align: 'right' }).skew(-0.28).move(20, 0)
    for (let i = 0; i < 6; i++) d.rect(s.box.x - 330 + ((i * 97) % 170), y + (i + 0.3) * (h / 6), 420, h / 14, i % 2 ? '#FF5CA8' : '#2EE6A6', 6)
    d.stroke(s, '#101828', 34)
    d.fill(s, c)
  }
  fast('עכשיו את מחכה', 'heebo', 500, 740, 88, '#FFFFFF')
  fast('לשליח', 'rubik', 630, 640, 140, '#2EE6A6')
  fast('מוולט.', 'rubik', 816, 760, 150, '#2EE6A6')
  d.at(430, 1064, -3, () => {
    d.rect(-370, -62, 740, 124, '#FF5CA8', 62)
    d.fill(d.t('שדרוג משמעותי.', 'heebo', { x: 0, w: 620, y: -34 }), '#101828')
  })
}

/** 25. גרובי: "מה שבא לך" מתנדנד על גלים. */
export function d25(d: Design) {
  d.bg('#FFB000')
  const cs = ['#FF5A1F', '#E11D74', '#7A1FA2']
  cs.forEach((c, i) => {
    const y = 760 + i * 74
    d.svg(`M0 ${y}C270 ${y - 190} 540 ${y + 150} 1080 ${y - 90}V1350H0Z`, c)
  })
  d.fill(d.t('מעכשיו את יכולה', 'fredoka', { w: 760, y: 74 }), '#7A1FA2')
  const wave = (t: string, y: number, h: number, w: number, k: number, c: string) => {
    const s = d.t(t, 'fredokaW', { w, h, y }).envelope((u) => y + k * sin(2 * PI * u + 0.6), (u) => y + h + k * sin(2 * PI * u + 1.5))
    d.extrude(s, 0, 16, '#7A1FA2', 26)
    d.fill(s, c)
  }
  wave('לעשות מה', 222, 170, 920, 26, '#FFF4D6')
  wave('שבא לך,', 500, 280, 960, 44, '#FFFFFF')
  d.at(560, 990, -5, () => {
    d.line('M-430 0C-520 -40 -560 -90 -540 -160', '#FFFFFF', 7)
    d.svg('M-470 0L-390 -112H470V112H-390Z', '#FFFFFF')
    d.circle(-410, 0, 18, '#7A1FA2')
    d.fill(d.t('בלי לשמוע', 'heeboL', { x: 430, w: 330, h: 52, y: -76, align: 'right' }), '#7A1FA2')
    const s = d.t('כמה זה עלה.', 'rubik', { x: 430, w: 740, h: 78, y: 6, align: 'right' })
    d.fill(s, '#7A1FA2')
  })
}

/** 26. "לחזור בתשובה" עושה פרסה על הכביש. */
export function d26(d: Design) {
  d.bg('#18A558')
  d.fill(d.t('מי אמר שאי אפשר', 'heebo', { w: 900, y: 70 }), '#FFFFFF')
  const [cx, cy] = [540, 690]
  d.line(`M${cx + 350} 1090V${cy}A350 350 0 0 0 ${cx - 350} ${cy}V950`, '#171717', 240, [], 'butt')
  d.svg('M-190 -10H190L0 170Z', '#171717', cx - 350, 940)
  d.line(`M${cx + 350} 1090V${cy + 30}`, '#FFFFFF', 12, [36, 30], 'butt')
  const s = d.t('לחזור בתשובה', 'rubik', { w: 1000, h: 130, y: 0 }).arc(cx, cy, 288, -84, 84, 130)
  d.fill(s, '#FFD400')
  d.fill(d.t('על בחירת', 'heebo', { w: 360, y: 610 }), '#FFFFFF')
  d.fill(d.t('בן', 'rubik', { x: 730, w: 170, h: 150, y: 750, align: 'right' }), '#FFFFFF')
  d.fill(d.t('זוג?', 'rubik', { x: 535, w: 210, h: 150, y: 750, align: 'right' }), '#FFFFFF')
}

/** 27. חצי מכתב אהבה בצורת לב, חצי טופס משפטי. */
export function d27(d: Design) {
  d.bg('#FFC2D4')
  const v = (u: number) => 1 - Math.abs(2 * u - 1)
  const a = d.t('לא כל סיפור', 'suez', { w: 940, h: 180, y: 160 }).envelope((u) => 210 - 130 * Math.abs(sin(2 * PI * u)) , () => 340)
  const b = d.t('אהבה', 'suez', { w: 960, h: 200, y: 372 })
  const c = d.t('נגמר בחתונה.', 'suez', { w: 860, h: 200, y: 604 }).envelope(() => 606, (u) => 690 + 190 * v(u))
  for (const s of [a, b, c]) { d.extrude(s, 0, 12, '#8A0F2E', 8); d.fill(s, '#E4002B') }
  d.rect(0, 916, W, H, '#ECECEA')
  d.line('M0 916H1080', '#6B6B68', 5, [18, 14], 'butt')
  d.fill(d.t('חלקם נגמרים', 'david', { x: 1000, w: 420, y: 966, align: 'right' }), '#3B3B39')
  d.fill(d.t('אצל עורך דין.', 'david', { x: 540, w: 460, y: 966, align: 'right' }), '#3B3B39')
  d.line('M80 1062H1000', '#A5A5A0', 3)
}

/** 28. גלידה עשויה ממילים. */
export function d28(d: Design) {
  d.bg('#A8F0DC')
  d.svg('M250 690H830L540 1134Z', '#E9A04B')
  d.inside(new Path2D('M250 690H830L540 1134Z'), () => d.stripes('#D98A30', 8, 52, 30))
  d.inside(new Path2D('M250 690H830L540 1134Z'), () => d.stripes('#D98A30', 8, 52, -30))
  const scoop = (cx: number, cy: number, rx: number, ry: number, c: string) => {
    d.g.beginPath(); d.g.ellipse(cx, cy, rx, ry, 0, 0, 7); d.g.fillStyle = c; d.g.fill()
    for (let i = -3; i <= 3; i++) d.circle(cx + (i * rx) / 3.4, cy + ry * 0.72, rx * 0.19, c)
  }
  scoop(540, 530, 350, 200, '#FF7AB0')
  scoop(540, 260, 290, 200, '#FFF6E0')
  const lens = (s: Shape, cx: number, cy: number, rx: number, ry: number) =>
    s.envelope((u) => cy - ry * (0.55 + 0.45 * sin(PI * u)), (u) => cy + ry * (0.55 + 0.45 * sin(PI * u)), (u) => cx + (u * 2 - 1) * rx)
  d.fill(lens(d.t('פעם', 'fredokaW', { w: 100, h: 100 }), 540, 236, 224, 120), '#5B2A1A')
  d.fill(lens(d.t('שנייה', 'fredokaW', { w: 100, h: 100 }), 540, 578, 290, 98), '#FFFFFF')
  const g = d.t('גלידה.', 'rubik', { w: 100, h: 100, ls: 0.12 }).quad([272, 752], [808, 752], [716, 906], [364, 906])
  d.extrude(g, 0, 8, '#5B2A1A', 14)
  d.fill(g, '#FFFFFF')
  d.fill(d.t('לא בהכרח', 'heebo', { x: 1030, w: 340, y: 1006, align: 'right' }), '#5B2A1A')
  d.fill(d.t('חתונה.', 'heebo', { x: 390, w: 290, y: 1000, align: 'right' }), '#5B2A1A')
  d.circle(560, 52, 38, '#E4002B')
  d.line('M560 30C566 6 590 -4 620 -10', '#5B2A1A', 7)
}

/** 29. בלוקים שמתחברים יפה, חוץ מאחד. */
export function d29(d: Design) {
  d.bg('#F4F1EA')
  const block = (t: string, x: number, y: number, w: number, h: number, c: string, f: string) => {
    d.rect(x, y, w, h, c, 26)
    d.fill(d.t(t, 'rubik', { x: x + w / 2, y: y + h * 0.2, w: w - 64, h: h * 0.6 }), f)
  }
  block('נישואים', 40, 40, 1000, 270, '#1746D1', '#FFFFFF')
  block('זה', 700, 322, 340, 230, '#FF9E1B', '#171717')
  block('לא', 370, 322, 318, 230, '#171717', '#FFFFFF')
  block('לכולם.', 40, 564, 1000, 220, '#12B76A', '#171717')
  d.rect(40, 322, 318, 230, '#E3DED3', 26)
  d.line('M56 338H342V536H56Z', '#B9B1A0', 5, [16, 14])
  block('גם הוא', 480, 796, 560, 250, '#FFB8D9', '#171717')
  d.at(236, 950, -14, () => {
    d.rect(-176, -124, 372, 268, '#7A0C14', 26)
    block('לא.', -190, -140, 372, 268, '#FF3B30', '#FFFFFF')
  })
}
