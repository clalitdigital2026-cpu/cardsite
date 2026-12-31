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
  each(fn: (g: Shape, i: number, n: number) => Shape) {
    const n = this.glyphs.length
    return new Shape(this.glyphs.flatMap((g, i) => fn(new Shape([g], glyphBox(g, this.box)), i, n).glyphs), this.box)
  }
  glyph(i: number) { return new Shape([this.glyphs[i]], glyphBox(this.glyphs[i], this.box)) }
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
  poly(pts: Pt[], c: Fill) { this.fill(poly(pts), c) }
  svg(d: string, c: Fill, x = 0, y = 0, k = 1, rot = 0) {
    this.at(x, y, rot, () => {
      this.g.scale(k, k)
      this.g.fillStyle = c
      this.g.fill(new Path2D(d))
    })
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
  /** מצייר בתוך הצורה בלבד. */
  inside(s: Shape | Path2D, fn: () => void) {
    this.g.save()
    this.g.clip(s instanceof Shape ? s.path : s)
    fn()
    this.g.restore()
  }
}

export const poly = (pts: Pt[]) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const x = Math.min(...xs), y = Math.min(...ys)
  return new Shape([[pts]], { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y })
}
/** מספרים אקראיים קבועים, כדי שכל הרצה תיתן אותה תמונה. */
export function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

/** שכבת דיו ברזולוציה כפולה. ממיסים בה אותיות כדי שיהיו עגולות ושמנות כמו בשנות השבעים. */
export class Ink {
  constructor(public c: HTMLCanvasElement, public box: Box) {}

  /** grow מעבה את האות, soft מעגל את הפינות וממלא את הזוויות הפנימיות. slim מפחית עובי לאות מסוימת. */
  static melt(s: Shape, grow: number, soft: number, slim: (i: number) => number = () => 1) {
    const pts = s.glyphs.flat(2)
    const xs = pts.map((p) => p[0])
    const ys = pts.map((p) => p[1])
    const pad = Math.ceil(grow + soft * 3 + 30)
    const x = Math.floor(Math.min(...xs)) - pad
    const y = Math.floor(Math.min(...ys)) - pad
    const box = { x, y, w: Math.ceil(Math.max(...xs)) + pad - x, h: Math.ceil(Math.max(...ys)) + pad - y }
    const [c, g] = layer(box)
    const [m, mg] = layer(box)
    g.scale(2, 2)
    g.translate(-x, -y)
    g.lineJoin = 'round'
    s.glyphs.forEach((_, i) => {
      const p = s.glyph(i).path
      g.fill(p)
      g.lineWidth = grow * slim(i)
      if (g.lineWidth && grow > 0) g.stroke(p)
    })
    mg.filter = `blur(${soft * 2}px)`
    mg.drawImage(c, 0, 0)
    const img = mg.getImageData(0, 0, m.width, m.height)
    const k = soft * 2 * 1.7
    for (let i = 3; i < img.data.length; i += 4) img.data[i] = (img.data[i] - 128) * k + 128
    mg.putImageData(img, 0, 0)
    return new Ink(m, box)
  }
  /** מעבה את השכבה ב-r פיקסלים לכל כיוון (עד 25). */
  swell(r: number) {
    const [c, g] = layer(this.box)
    const n = Math.max(24, Math.ceil(r * 4))
    for (const k of r > 10 ? [0.5, 1] : [1])
      for (let i = 0; i < n; i++) g.drawImage(this.c, 2 * r * k * Math.cos((i / n) * 2 * Math.PI), 2 * r * k * Math.sin((i / n) * 2 * Math.PI))
    g.drawImage(this.c, 0, 0)
    return new Ink(c, this.box)
  }
  draw(d: Design, color: Fill) {
    const [c, g] = layer(this.box)
    g.drawImage(this.c, 0, 0)
    g.globalCompositeOperation = 'source-in'
    g.fillStyle = color
    g.fillRect(0, 0, c.width, c.height)
    d.g.imageSmoothingQuality = 'high'
    d.g.drawImage(c, this.box.x, this.box.y, this.box.w, this.box.h)
  }
}
function layer(b: Box): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas')
  c.width = b.w * 2
  c.height = b.h * 2
  return [c, c.getContext('2d', { willReadFrequently: true })!]
}
