/**
 * מנוע האותיות. הופך טקסט עברי לקווי מתאר ואז מעוות, מבליט, חותך וממלא אותם על קנבס.
 * רץ רק בזמן העיצוב (npm run cards). האתר מקבל את התוצאה כתמונה.
 */
import opentype from 'opentype.js'

export const W = 1080
export const H = 1350

type Pt = [number, number]
type Fill = string | CanvasPattern | CanvasGradient
export type Warp = (x: number, y: number) => Pt
export interface Box { x: number; y: number; w: number; h: number }

const files = import.meta.glob<string>('./fonts/*.ttf', { eager: true, query: '?url', import: 'default' })
const fonts = new Map<string, opentype.Font>()
export async function loadFonts() {
  await Promise.all(
    Object.entries(files).map(async ([path, url]) => {
      const buf = await (await fetch(url)).arrayBuffer()
      fonts.set(path.replace(/.*\/(.*)\.ttf/, '$1'), opentype.parse(buf))
    }),
  )
}

const STEP = 3
function line(a: Pt, b: Pt, out: Pt[]) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / STEP))
  for (let i = 1; i <= n; i++) out.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])
}
function flatten(cmds: opentype.PathCommand[], sx: number, sy: number, ox: number, oy: number): Pt[][] {
  const out: Pt[][] = []
  let cur: Pt[] = []
  let p: Pt = [0, 0]
  const t = (x: number, y: number): Pt => [ox + x * sx, oy + y * sy]
  for (const c of cmds) {
    if (c.type === 'M') {
      cur = [(p = t(c.x, c.y))]
      out.push(cur)
    } else if (c.type === 'L') {
      const q = t(c.x, c.y)
      line(p, q, cur)
      p = q
    } else if (c.type === 'Q' || c.type === 'C') {
      const a = p
      const b = t(c.x1, c.y1)
      const d = t(c.x, c.y)
      const e = c.type === 'C' ? t(c.x2, c.y2) : null
      for (let i = 1; i <= 14; i++) {
        const u = i / 14
        const v = 1 - u
        cur.push(
          e
            ? [v ** 3 * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * e[0] + u ** 3 * d[0], v ** 3 * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * e[1] + u ** 3 * d[1]]
            : [v * v * a[0] + 2 * v * u * b[0] + u * u * d[0], v * v * a[1] + 2 * v * u * b[1] + u * u * d[1]],
        )
      }
      p = d
    } else if (c.type === 'Z' && cur.length) {
      line(p, cur[0], cur)
      p = cur[0]
    }
  }
  return out
}

/** צורה: רשימת אותיות, וכל אות היא רשימת מצולעים. box הוא התיבה מראש ה״ה״ ועד קו הבסיס. */
export class Shape {
  constructor(public glyphs: Pt[][][], public box: Box) {}

  map(fn: Warp) {
    const glyphs = this.glyphs.map((g) => g.map((c) => c.map(([x, y]) => fn(x, y))))
    const { x, y, w, h } = this.box
    const cs = [fn(x, y), fn(x + w, y), fn(x, y + h), fn(x + w, y + h)]
    const xs = cs.map((c) => c[0])
    const ys = cs.map((c) => c[1])
    const bx = Math.min(...xs)
    const by = Math.min(...ys)
    return new Shape(glyphs, { x: bx, y: by, w: Math.max(...xs) - bx, h: Math.max(...ys) - by })
  }
  move(dx: number, dy: number) { return this.map((x, y) => [x + dx, y + dy]) }
  rotate(deg: number, cx = this.box.x + this.box.w / 2, cy = this.box.y + this.box.h / 2) {
    const a = (deg * Math.PI) / 180
    const [c, s] = [Math.cos(a), Math.sin(a)]
    return this.map((x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c])
  }
  scale(k: number, ky = k, cx = this.box.x + this.box.w / 2, cy = this.box.y + this.box.h / 2) {
    return this.map((x, y) => [cx + (x - cx) * k, cy + (y - cy) * ky])
  }
  skew(k: number) { const b = this.box.y + this.box.h; return this.map((x, y) => [x - (y - b) * k, y]) }

  /** מעטפת: top ו-bottom מחזירות y לפי u (0 משמאל, 1 מימין). כך אותיות ממלאות כל צורה. */
  envelope(top: (u: number) => number, bottom: (u: number) => number, side?: (u: number, v: number) => number) {
    const { x, y, w, h } = this.box
    return this.map((px, py) => {
      const u = (px - x) / w
      const v = (py - y) / h
      return [side ? side(u, v) : px, top(u) + (bottom(u) - top(u)) * v]
    })
  }
  /** ארבע פינות: שמאל-עליון, ימין-עליון, ימין-תחתון, שמאל-תחתון. */
  quad(a: Pt, b: Pt, c: Pt, d: Pt) {
    const { x, y, w, h } = this.box
    return this.map((px, py) => {
      const u = (px - x) / w
      const v = (py - y) / h
      const m = (i: 0 | 1) => (1 - v) * ((1 - u) * a[i] + u * b[i]) + v * ((1 - u) * d[i] + u * c[i])
      return [m(0), m(1)]
    })
  }
  /** כיפוף לקשת. r0 הוא רדיוס קו הבסיס, from/to זוויות במעלות (0 למעלה, חיובי ימינה). */
  arc(cx: number, cy: number, r0: number, from: number, to: number, height = this.box.h) {
    const { x, y, w, h } = this.box
    return this.map((px, py) => {
      const a = ((from + (to - from) * ((px - x) / w)) * Math.PI) / 180
      const r = r0 + ((y + h - py) / h) * height
      return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
    })
  }
  each(fn: (g: Shape, i: number, n: number) => Shape) {
    const n = this.glyphs.length
    return new Shape(this.glyphs.flatMap((g, i) => fn(new Shape([g], glyphBox(g, this.box)), i, n).glyphs), this.box)
  }
  glyph(i: number) { return new Shape([this.glyphs[i]], glyphBox(this.glyphs[i], this.box)) }
  plus(...o: Shape[]) { return new Shape([this, ...o].flatMap((s) => s.glyphs), this.box) }
  get path() {
    const p = new Path2D()
    for (const g of this.glyphs) for (const c of g) {
      c.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)))
      p.closePath()
    }
    return p
  }
}
function glyphBox(g: Pt[][], fallback: Box): Box {
  const xs = g.flat().map((p) => p[0])
  if (!xs.length) return fallback
  const x = Math.min(...xs)
  return { x, w: Math.max(...xs) - x, y: fallback.y, h: fallback.h }
}

export interface TextOpts {
  x?: number
  y?: number
  /** רוחב הדיו. בלי h הגובה נגזר ביחס המקורי. */
  w?: number
  /** גובה האות (ראש ה״ה״ עד קו הבסיס). */
  h?: number
  align?: 'right' | 'center' | 'left'
  /** ריווח בין אותיות, ביחס לגודל הגופן. */
  ls?: number
}

export class Design {
  said: string[] = []
  constructor(public g: CanvasRenderingContext2D) {}

  /** יוצר מילה או שורה. y הוא ראש האותיות. הטקסט נרשם לפי סדר הקריאות, לבדיקה מול המקור. */
  t(text: string, font: string, o: TextOpts = {}) {
    this.said.push(text)
    const f = fonts.get(font)
    if (!f) throw new Error(`אין גופן ${font}`)
    const em = f.unitsPerEm
    const cap = f.charToGlyph('ה').getBoundingBox().y2
    let pen = 0
    const placed = [...text].reverse().map((ch) => {
      const gl = f.charToGlyph(ch)
      if (ch !== ' ' && gl.index === 0) throw new Error(`בגופן ${font} חסר התו ${ch}`)
      const b = gl.getBoundingBox()
      const at = pen
      pen += (gl.advanceWidth ?? 0) + (o.ls ?? 0) * em
      return { gl, at, x1: at + b.x1, x2: at + b.x2, blank: ch === ' ' }
    })
    const ink = placed.filter((p) => !p.blank)
    const x1 = Math.min(...ink.map((p) => p.x1))
    const x2 = Math.max(...ink.map((p) => p.x2))
    const sx = o.w ? o.w / (x2 - x1) : (o.h ?? 100) / cap
    const sy = o.h ? o.h / cap : sx
    const w = (x2 - x1) * sx
    const h = cap * sy
    const align = o.align ?? 'center'
    const ax = o.x ?? W / 2
    const left = align === 'center' ? ax - w / 2 : align === 'right' ? ax - w : ax
    const y = o.y ?? 0
    // סדר האותיות חוזר להיות סדר הקריאה: glyph(0) היא האות הראשונה.
    const glyphs = ink.map((p) => flatten(p.gl.getPath(0, 0, em).commands, sx, sy, left + (p.at - x1) * sx, y + h)).reverse()
    return new Shape(glyphs, { x: left, y, w, h })
  }

  bg(c: Fill) { this.g.fillStyle = c; this.g.fillRect(0, 0, W, H) }
  rect(x: number, y: number, w: number, h: number, c: Fill, r = 0) {
    this.g.fillStyle = c
    this.g.beginPath()
    this.g.roundRect(x, y, w, h, r)
    this.g.fill()
  }
  circle(x: number, y: number, r: number, c: Fill) {
    this.g.fillStyle = c
    this.g.beginPath()
    this.g.arc(x, y, r, 0, Math.PI * 2)
    this.g.fill()
  }
  poly(pts: Pt[], c: Fill) { this.fill(poly(pts), c) }
  svg(d: string, c: Fill, x = 0, y = 0, k = 1, rot = 0) {
    this.at(x, y, rot, () => {
      this.g.scale(k, k)
      this.g.fillStyle = c
      this.g.fill(new Path2D(d))
    })
  }
  line(d: string, c: Fill, w: number, dash: number[] = [], cap: CanvasLineCap = 'round') {
    const { g } = this
    g.save()
    g.strokeStyle = c
    g.lineWidth = w
    g.lineCap = cap
    g.lineJoin = 'round'
    g.setLineDash(dash)
    g.stroke(new Path2D(d))
    g.restore()
  }
  at(x: number, y: number, rot: number, fn: () => void) {
    this.g.save()
    this.g.translate(x, y)
    this.g.rotate((rot * Math.PI) / 180)
    fn()
    this.g.restore()
  }
  fill(s: Shape, c: Fill) { this.g.fillStyle = c; this.g.fill(s.path) }
  stroke(s: Shape, c: Fill, w: number) {
    const { g } = this
    g.strokeStyle = c
    g.lineWidth = w
    g.lineJoin = 'round'
    g.stroke(s.path)
  }
  /** הבלטה: גורר את הצורה לאורך וקטור. outline מעבה אותה כדי שתיראה כמו גוש. */
  extrude(s: Shape, dx: number, dy: number, c: Fill, outline = 0) {
    const { g } = this
    const p = s.path
    const n = Math.ceil(Math.hypot(dx, dy) / 1.5)
    g.fillStyle = c
    g.strokeStyle = c
    g.lineWidth = outline
    g.lineJoin = 'round'
    for (let i = n; i >= 0; i--) {
      g.save()
      g.translate((dx * i) / n, (dy * i) / n)
      g.fill(p)
      if (outline) g.stroke(p)
      g.restore()
    }
  }
  /** מצייר בתוך הצורה בלבד. */
  inside(s: Shape | Path2D, fn: () => void) {
    this.g.save()
    this.g.clip(s instanceof Shape ? s.path : s)
    fn()
    this.g.restore()
  }
  rays(cx: number, cy: number, n: number, c: Fill, r = 1800, spin = 0) {
    this.g.fillStyle = c
    for (let i = 0; i < n; i++) {
      const a = ((i * 2) / (n * 2)) * Math.PI * 2 + spin
      const b = a + Math.PI / n
      this.g.beginPath()
      this.g.moveTo(cx, cy)
      this.g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a))
      this.g.lineTo(cx + r * Math.cos(b), cy + r * Math.sin(b))
      this.g.fill()
    }
  }
  stripes(c: Fill, w: number, gap: number, deg: number) {
    this.at(W / 2, H / 2, deg, () => {
      this.g.fillStyle = c
      for (let x = -1400; x < 1400; x += w + gap) this.g.fillRect(x, -1400, w, 2800)
    })
  }
  dots(c: Fill, r: number, gap: number, box: Box = { x: 0, y: 0, w: W, h: H }, size?: (x: number, y: number) => number) {
    let row = 0
    for (let y = box.y; y <= box.y + box.h; y += gap * 0.87, row++)
      for (let x = box.x + (row % 2 ? gap / 2 : 0); x <= box.x + box.w; x += gap) {
        const k = size ? size(x, y) : 1
        if (k > 0) this.circle(x, y, r * k, c)
      }
  }
  checks(a: Fill, size: number, box: Box = { x: 0, y: 0, w: W, h: H }) {
    this.g.fillStyle = a
    for (let j = 0; j * size < box.h; j++)
      for (let i = j % 2; i * size < box.w; i += 2) this.g.fillRect(box.x + i * size, box.y + j * size, size, size)
  }
  burst(cx: number, cy: number, r: number, n: number, depth: number, c: Fill, spin = 0) {
    this.fill(star(cx, cy, r, n, depth, spin), c)
  }
}

export const poly = (pts: Pt[]) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const x = Math.min(...xs), y = Math.min(...ys)
  return new Shape([[pts]], { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y })
}
export const star = (cx: number, cy: number, r: number, n: number, depth: number, spin = 0) =>
  poly(Array.from({ length: n * 2 }, (_, i): Pt => {
    const a = (i / n) * Math.PI + spin
    const k = i % 2 ? r * (1 - depth) : r
    return [cx + k * Math.cos(a), cy + k * Math.sin(a)]
  }))

/** מספרים אקראיים קבועים, כדי שכל הרצה תיתן אותה תמונה. */
export function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}
export const HEART = 'M0 30C-60 -15 -50 -60 -20 -60C-8 -60 0 -50 0 -42C0 -50 8 -60 20 -60C50 -60 60 -15 0 30Z'
