import { H, Ink, Shape, W, poly, rng, type Box, type Design } from './engine'

/**
 * סגנון "מילים גדולות": אותיות עגולות ושמנות משנות השבעים עם קו מתאר דק,
 * על סרטים זורמים, פסים, גלים או תוויות נייר גזורות. צבעים שטוחים בלבד.
 */
type Pt = [number, number]

export const C = {
  pink: '#E8467F', burgundy: '#8E1F3A', olive: '#6E6420', black: '#161412', lilac: '#DDB8F0', salmon: '#F58F84',
  blue: '#86A9F0', forest: '#1F4A2A', red: '#D9301F', mustard: '#A8901C', hot: '#E45FB5', grey: '#A9B4C6',
  cream: '#FFF6EC', paper: '#FFE3EA', orange: '#F0702A', amber: '#F6A93B', teal: '#1F6F6B', navy: '#1E2A5A',
  brown: '#4A2118', mint: '#B9DCC0', sky: '#BFE0F5', butter: '#FFE08A',
}

// ───────── אותיות ─────────

/** grow, soft ו-ls ביחס לגובה האות. bell: המותניים צרות והרגליים מתרחבות. */
const STYLES = {
  groovy: { font: 'secular', grow: 0.11, soft: 0.04, ls: 0.075, bell: 0.8 },
  cooper: { font: 'serifC', grow: 0.06, soft: 0.032, ls: 0.055, bell: 0.75 },
  bubble: { font: 'fredoka', grow: 0.1, soft: 0.04, ls: 0.075, bell: 0 },
  plain: { font: 'fredoka', grow: 0, soft: 0.02, ls: 0.05, bell: 0 },
}
/** אותיות שהפתח שלהן נסגר כשהן משמינות (ט נראית ס, פ נראית ם). הן מקבלות פחות עובי ויותר רוחב. */
const SLIM: Record<string, [grow: number, wide: number]> = {
  ט: [0.05, 1.2], פ: [0.05, 1.12], נ: [0.55, 1.08], ש: [0.6, 1.06], מ: [0.6, 1.04], ע: [0.6, 1.04], צ: [0.5, 1.04], ף: [0.4, 1.06], א: [0.8, 1], ס: [0.7, 1], ה: [0.45, 1.06], ג: [0.3, 1.04], ת: [0.7, 1],
}
export type Style = keyof typeof STYLES
type Line = string | [text: string, size: number, color?: string]

export interface BlockOpts {
  style?: Style
  color?: string
  /** צבע קו המתאר. null בלי קו. */
  line?: string | null
  lineW?: number
  box?: Partial<Box>
  rot?: number
  /** כמה כל אות קופצת, ביחס לגובה. */
  jitter?: number
  /** השורות נעות על גל בגובה הזה. */
  wave?: number
  lead?: number
  /** עד כמה מותר למתוח שורה לרוחב כדי למלא את הבלוק. */
  stretch?: number
  seed?: number
}

export function block(d: Design, lines: Line[], o: BlockOpts = {}) {
  const st = STYLES[o.style ?? 'groovy']
  const b = { x: 70, y: 80, w: 940, h: 980, ...o.box }
  const lead = o.lead ?? 0.46
  const stretch = o.stretch ?? 1.18
  const r = rng(o.seed ?? 7)
  const rows = lines.map((l) => {
    const [text, k, color] = typeof l === 'string' ? [l, 1] as const : l
    const chars = [...text.replace(/ /g, '')]
    // אות רחבה דוחפת את מי שמשמאלה (הבאות אחריה), כדי שהרווחים יישארו שווים.
    let push = 0
    const raw = d.t(text, st.font, { x: 0, y: 0, h: 100, ls: st.ls, align: 'left' })
    const moved = raw.each((g, i) => {
      const extra = g.box.w * ((SLIM[chars[i]]?.[1] ?? 1) - 1)
      const at = g.box.x + g.box.w
      const out = g.map((px, py) => [at - push - (at - px) * (1 + extra / g.box.w), py])
      push += extra
      return out
    })
    const s = new Shape(moved.glyphs, { ...raw.box, x: raw.box.x - push, w: raw.box.w + push })
    return { s, chars, k, color: color ?? o.color ?? '#FFF8F2' }
  })
  // הגודל הכי גדול שבו כל השורות נכנסות לרוחב (שורה ארוכה נדחסת קצת) ולגובה.
  const squeeze = 0.78
  const unit = Math.min(
    b.h / rows.reduce((t, x, i) => t + x.k * (1 + (i ? lead : 0)), 0),
    ...rows.map((x) => (b.w / (x.s.box.w * squeeze * x.k)) * 100),
  )
  // פסיק או ך יורדים מתחת לשורה, ולכן השורה שאחרי פסיק מקבלת עוד קצת אוויר.
  const air = (i: number) => (i && rows[i - 1].chars.includes(',') ? rows[i - 1].k * unit * 0.2 : 0)
  const total = rows.reduce((t, x, i) => t + x.k * unit * (1 + (i ? lead : 0)) + air(i), 0)
  let y = b.y + (b.h - total) / 2
  const cx = b.x + b.w / 2
  const inks = rows.map((row, i) => {
    const h = row.k * unit
    if (i) y += h * lead + air(i)
    const nat = (row.s.box.w * h) / 100
    const w = Math.min(b.w, Math.max(nat * squeeze, nat * stretch))
    const sx = w / row.s.box.w
    let s = row.s.map((px, py) => [cx - w / 2 + (px - row.s.box.x) * sx, y + (py * h) / 100])
    if (st.bell)
      s = s.each((g) => {
        const c = g.box.x + g.box.w / 2
        return g.map((px, py) => [c + (px - c) * (1 + st.bell * (((py - g.box.y) / g.box.h - 0.42) ** 2 - 0.12)), py])
      })
    const j = o.jitter ?? 0
    if (j) s = s.each((g) => g.rotate((r() - 0.5) * j * 90, g.box.x + g.box.w / 2, y + h / 2).move(0, (r() - 0.5) * j * h))
    if (o.wave) s = s.map((px, py) => [px, py + o.wave! * Math.sin(((px - b.x) / b.w) * 2 * Math.PI + i * 0.5)])
    if (o.rot) s = s.rotate(o.rot, cx, b.y + b.h / 2)
    y += h
    return { ink: Ink.melt(s, st.grow * h, Math.max(1.5, st.soft * h), (i) => SLIM[row.chars[i]]?.[0] ?? 1), color: row.color }
  })
  if (o.line !== null) for (const x of inks) x.ink.swell(o.lineW ?? 6).draw(d, o.line ?? C.black)
  for (const x of inks) x.ink.draw(d, x.color)
}

// ───────── רקעים ─────────

/** האזור השקט שבו מופיעה ההקדשה. */
export function base(d: Design, color: string, y = 1106) { d.rect(0, y, W, H - y, color) }

/** סרט של כמה פסים צמודים שזורם דרך הנקודות. */
export function ribbon(d: Design, pts: Pt[], colors: string[], bw: number) {
  const P = [pts[0], ...pts, pts[pts.length - 1]]
  const path: Pt[] = []
  for (let i = 1; i < P.length - 2; i++)
    for (let k = 0; k < 40; k++) {
      const t = k / 40
      path.push([0, 1].map((a) => {
        const [p0, p1, p2, p3] = [P[i - 1][a], P[i][a], P[i + 1][a], P[i + 2][a]]
        return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)
      }) as Pt)
    }
  path.push(pts[pts.length - 1])
  colors.forEach((c, i) => {
    const off = (i - (colors.length - 1) / 2) * bw
    const { g } = d
    g.beginPath()
    path.forEach((p, k) => {
      const a = path[Math.max(0, k - 1)]
      const b = path[Math.min(path.length - 1, k + 1)]
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      g.lineTo(p[0] - ((b[1] - a[1]) / n) * off, p[1] + ((b[0] - a[0]) / n) * off)
    })
    g.strokeStyle = c
    g.lineWidth = bw + 1.5
    g.lineJoin = 'round'
    g.stroke()
  })
}

/** מקטעים של פסים אנכיים. כל מקטע מחליף צבעים. */
export function stripes(d: Design, rows: [y: number, h: number, a: string, b: string][], n: number) {
  const w = W / n
  for (const [y, h, a, b] of rows) for (let i = 0; i < n; i++) d.rect(i * w, y, w + 1, h, i % 2 ? b : a)
}

export function diagonal(d: Design, colors: string[], bw: number, deg: number) {
  d.at(W / 2, H / 2, deg, () => { for (let i = 0, x = -1500; x < 1500; x += bw, i++) d.rect(x, -1500, bw + 1, 3000, colors[i % colors.length]) })
}

/** קרניים מתפתלות ממרכז אחד. */
export function swirl(d: Design, cx: number, cy: number, colors: string[], n: number, twist: number) {
  const R = 1500
  const edge = (a: number) => Array.from({ length: 50 }, (_, k): Pt => {
    const r = (k / 49) * R
    const t = a + twist * Math.sin((r / R) * Math.PI * 1.2)
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)]
  })
  for (let i = 0; i < n; i++) {
    const [a, b] = [(i / n) * 2 * Math.PI, ((i + 1.02) / n) * 2 * Math.PI]
    d.poly([...edge(a), ...edge(b).reverse()], colors[i % colors.length])
  }
}

/** גלים אופקיים, אחד מתחת לשני. */
export function waves(d: Design, y0: number, colors: string[], bh: number, amp: number, len: number, shift = 0) {
  colors.forEach((c, i) => {
    const pts: Pt[] = []
    for (let x = -10; x <= W + 10; x += 6) pts.push([x, y0 + i * bh + amp * Math.sin((x / len) * 2 * Math.PI + shift)])
    d.poly([...pts, [W + 10, H], [-10, H]], c)
  })
}

/** קשתות זו בתוך זו, עם רגליים ישרות. */
export function arches(d: Design, cx: number, cy: number, colors: string[], bw: number, bottom: number) {
  colors.forEach((c, i) => {
    const r = (colors.length - i) * bw
    d.svg(`M${cx - r} ${bottom}V${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}V${bottom}Z`, c)
  })
}

/** כתמים נוזליים זה בתוך זה. */
export function blobs(d: Design, cx: number, cy: number, colors: string[], r: number, step: number, lobes: number, wob: number) {
  colors.forEach((c, i) => {
    const R = r - i * step
    d.poly(Array.from({ length: 240 }, (_, k): Pt => {
      const a = (k / 240) * 2 * Math.PI
      const q = R * (1 + wob * Math.sin(lobes * a + i * 0.35))
      return [cx + q * Math.cos(a), cy + q * 1.08 * Math.sin(a)]
    }), c)
  })
}

/** לוח שחמט שמתפתל. */
export function wavyChecks(d: Design, a: string, b: string, n: number, bottom: number) {
  d.rect(0, 0, W, bottom, a)
  const s = W / n
  const f = (x: number, y: number): Pt => [x + 34 * Math.sin(y / 120), y + 34 * Math.sin(x / 130)]
  d.inside(new Path2D(`M0 0H${W}V${bottom}H0Z`), () => {
    for (let j = -1; j * s < bottom + s; j++) for (let i = -1; i <= n; i++) {
      if ((i + j) & 1) continue
      const e: Pt[] = []
      for (let k = 0; k < 10; k++) e.push(f((i + k / 10) * s, j * s))
      for (let k = 0; k < 10; k++) e.push(f((i + 1) * s, (j + k / 10) * s))
      for (let k = 0; k < 10; k++) e.push(f((i + 1 - k / 10) * s, (j + 1) * s))
      for (let k = 0; k < 10; k++) e.push(f(i * s, (j + 1 - k / 10) * s))
      d.poly(e, b)
    }
  })
}

// ───────── תוויות נייר ─────────

export type Cut = 'wave' | 'rect' | 'pill' | 'zig' | 'oval' | 'ticket' | 'cut' | 'flag'

export function label(
  d: Design, cut: Cut, [cx, cy, w, h]: [number, number, number, number], rot: number,
  paper: string, ink: string, lines: Line[], o: BlockOpts & { pad?: number } = {},
) {
  const [x, y] = [-w / 2, -h / 2]
  /** הולך סביב המלבן ומזיז כל נקודה החוצה לפי פונקציה מחזורית. */
  const around = (unit: number, off: (t: number) => number) => {
    const pts: Pt[] = []
    const side = (ax: number, ay: number, bx: number, by: number, nx: number, ny: number) => {
      const len = Math.hypot(bx - ax, by - ay)
      const n = Math.max(1, Math.round(len / unit))
      for (let k = 0; k < n * 16; k++) {
        const t = k / (n * 16)
        const q = off((t * n) % 1)
        pts.push([ax + (bx - ax) * t + nx * q, ay + (by - ay) * t + ny * q])
      }
    }
    side(x, y, -x, y, 0, -1)
    side(-x, y, -x, -y, 1, 0)
    side(-x, -y, x, -y, 0, 1)
    side(x, -y, x, y, -1, 0)
    return pts
  }
  d.at(cx, cy, rot, () => {
    if (cut === 'wave') {
      const p = poly(around(76, (t) => 13 * Math.sin(t * 2 * Math.PI - Math.PI / 2)))
      d.stroke(p, paper, 26)
      d.fill(p, paper)
    } else if (cut === 'zig') d.poly(around(38, (t) => 24 * (1 - Math.abs(t * 2 - 1)) - 6), paper)
    else if (cut === 'rect') d.rect(x, y, w, h, paper)
    else if (cut === 'pill') d.rect(x, y, w, h, paper, h / 2)
    else if (cut === 'oval') { d.g.beginPath(); d.g.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); d.g.fillStyle = paper; d.g.fill() }
    else if (cut === 'cut') d.poly([[x + 6, y + 16], [-x - 14, y - 10], [-x + 8, -y - 12], [x - 6, -y + 8]], paper)
    else if (cut === 'flag') d.poly([[x, y], [-x, y], [-x, -y], [x, -y], [x + h * 0.32, 0]], paper)
    else {
      const r = Math.min(46, h * 0.2)
      d.svg(`M${x + r} ${y}H${-x - r}A${r} ${r} 0 0 0 ${-x} ${y + r}V${-y - r}A${r} ${r} 0 0 0 ${-x - r} ${-y}H${x + r}A${r} ${r} 0 0 0 ${x} ${-y - r}V${y + r}A${r} ${r} 0 0 0 ${x + r} ${y}Z`, paper)
    }
    const pw = w * (o.pad ?? (cut === 'oval' || cut === 'pill' ? 0.8 : 0.86))
    const ph = h * (lines.length > 1 ? 0.68 : 0.5)
    block(d, lines, { style: 'plain', color: ink, line: null, stretch: 1.12, ...o, box: { x: -pw / 2 + (cut === 'flag' ? h * 0.1 : 0), y: -ph / 2, w: pw, h: ph } })
  })
}
