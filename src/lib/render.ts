import { FONTS, PERSONAL_FONTS, fontString, loadFont } from './fonts'
import { LOGO } from './logo'
import { artUrl } from './urls'
import {
  CARD_H, CARD_W,
  type Align, type Card, type Personal, type PersonalTextArea, type TextBlock, type TextPosition,
} from './types'

type Ctx = CanvasRenderingContext2D
export type CardArt = HTMLImageElement

const images = new Map<string, Promise<CardArt>>()

function loadImage(src: string) {
  let p = images.get(src)
  if (!p) {
    p = new Promise<CardArt>((resolve, reject) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => resolve(img)
      img.onerror = () => {
        images.delete(src)
        reject(new Error(`טעינת האיור נכשלה: ${src}`))
      }
      img.src = src
    })
    images.set(src, p)
  }
  return p
}

/** טוען את האיור ואת כל הגופנים שהכרטיס צריך. */
export async function loadCard(card: Card): Promise<CardArt> {
  const fonts = card.typography.flatMap((b) =>
    b.lines.map((l) => loadFont(l.font ?? b.font, l.weight ?? (l.font ? undefined : b.weight))),
  )
  const [art] = await Promise.all([loadImage(artUrl(card)), ...fonts])
  return art
}

export const loadPersonalFont = (p: Pick<Personal, 'font'>) => loadFont(p.font)

/** קו העיגון האופקי של שורה בתוך תיבה. */
const anchor = (align: Align, x: number, w: number) =>
  align === 'center' ? x + w / 2 : align === 'right' ? x + w : x

function drawBlock(ctx: Ctx, block: TextBlock, pos: TextPosition) {
  ctx.save()
  ctx.translate(pos.x, pos.y)
  if (pos.rotate) ctx.rotate((pos.rotate * Math.PI) / 180)
  let y = 0
  for (const line of block.lines) {
    const font = line.font ?? block.font
    const weight = line.weight ?? (line.font ? undefined : block.weight)
    const align = line.align ?? block.align ?? 'center'
    let size = line.size ?? 100
    if (line.fit) {
      ctx.font = fontString(font, 100, weight)
      size = (100 * line.fit) / ctx.measureText(line.text).width
    }
    ctx.font = fontString(font, size, weight)
    ctx.textAlign = align
    ctx.textBaseline = 'alphabetic'
    const cap = ctx.measureText('ה').actualBoundingBoxAscent
    const width = ctx.measureText(line.text).width

    ctx.save()
    ctx.translate(line.dx ?? 0, y + cap + (line.dy ?? 0))
    if (line.rotate) ctx.rotate((line.rotate * Math.PI) / 180)
    const left = align === 'center' ? -width / 2 : align === 'right' ? -width : 0
    if (line.box) {
      const { padX, padY, radius = 0, color } = line.box
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.roundRect(left - padX, -cap - padY, width + padX * 2, cap + padY * 2, radius)
      ctx.fill()
    }
    ctx.lineJoin = 'round'
    if (line.offset) {
      ctx.fillStyle = line.offset.color
      ctx.fillText(line.text, line.offset.x, line.offset.y)
    }
    if (line.stroke) {
      ctx.strokeStyle = line.stroke.color
      ctx.lineWidth = line.stroke.width
      ctx.strokeText(line.text, 0, 0)
    }
    ctx.fillStyle = line.color ?? block.color
    if (line.glow) {
      ctx.shadowColor = line.glow.color
      ctx.shadowBlur = line.glow.blur * ctx.getTransform().a
    }
    ctx.fillText(line.text, 0, 0)
    ctx.shadowBlur = 0
    if (line.strike) {
      ctx.strokeStyle = line.strike.color
      ctx.lineWidth = line.strike.width
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(left - 12, -cap * 0.42)
      ctx.lineTo(left + width + 12, -cap * 0.58)
      ctx.stroke()
    }
    ctx.restore()
    y += cap + (line.gap ?? size * 0.3)
  }
  ctx.restore()
}

type Measure = (text: string) => number

/** שבירת שורות. מילה שארוכה מהרוחב נשברת לפי תווים, כך ששום דבר לא יוצא מהכרטיס. */
export function wrapText(text: string, maxWidth: number, measure: Measure): string[] {
  const out: string[] = []
  for (const para of text.replace(/\r/g, '').split('\n')) {
    let line = ''
    for (const word of para.split(/[ \t]+/)) {
      const next = line ? `${line} ${word}` : word
      if (measure(next) <= maxWidth) {
        line = next
        continue
      }
      if (line) out.push(line)
      line = ''
      for (const ch of Array.from(word)) {
        if (line && measure(line + ch) > maxWidth) {
          out.push(line)
          line = ch
        } else line += ch
      }
    }
    out.push(line)
  }
  return out
}

const LINE_HEIGHT = 1.22
const MIN_SIZE = 12

/** מקטין את ההקדשה עד שהיא נכנסת בשלמותה לאזור שלה. */
export function layoutPersonal(
  text: string,
  area: Pick<PersonalTextArea, 'width' | 'height'>,
  wanted: number,
  measureAt: (size: number) => Measure,
) {
  let size = wanted
  for (;;) {
    const lines = wrapText(text, area.width, measureAt(size))
    if (lines.length * size * LINE_HEIGHT <= area.height || size <= MIN_SIZE) {
      return { size, lines, shrunk: size < wanted }
    }
    size = Math.max(MIN_SIZE, size - 2)
  }
}

function drawPersonal(ctx: Ctx, area: PersonalTextArea, p: Personal) {
  const text = p.text.replace(/^\s*\n|\s+$/g, '')
  if (!text.trim()) return false
  const optical = PERSONAL_FONTS.find((f) => f.key === p.font)!.optical
  const { size, lines, shrunk } = layoutPersonal(text, area, area.size * optical * p.scale, (s) => {
    ctx.font = fontString(p.font, s)
    return (t) => ctx.measureText(t).width
  })
  const align = area.align ?? 'center'
  ctx.save()
  ctx.translate(area.x + area.width / 2, area.y + area.height / 2)
  if (area.rotate) ctx.rotate((area.rotate * Math.PI) / 180)
  ctx.font = fontString(p.font, size)
  ctx.fillStyle = p.color
  ctx.textAlign = align
  ctx.textBaseline = 'middle'
  const lh = size * LINE_HEIGHT
  const x = anchor(align, -area.width / 2, area.width)
  lines.forEach((l, i) => ctx.fillText(l, x, (i - (lines.length - 1) / 2) * lh))
  ctx.restore()
  return shrunk
}

function drawLogo(ctx: Ctx, logo: Card['logo']) {
  const { tone = 'dark', align = 'center', y = 1290 } = logo ?? {}
  const h = 42
  const s = h / LOGO.height
  const w = LOGO.width * s
  ctx.save()
  ctx.translate(align === 'center' ? (CARD_W - w) / 2 : align === 'right' ? CARD_W - w - 48 : 48, y)
  ctx.scale(s, s)
  for (const l of LOGO.layers) {
    ctx.fillStyle = l.fill
    ctx.fill(new Path2D(l.d))
  }
  ctx.fillStyle = tone === 'light' ? '#FFFFFF' : '#171717'
  ctx.fill(new Path2D(LOGO.word))
  ctx.restore()
}

/**
 * מצייר כרטיס שלם. זו הפונקציה היחידה שמציירת כרטיסים: גם התצוגה המקדימה,
 * גם הקובץ שנשלח וגם התמונות בגלריה עוברים דרכה, ולכן הם תמיד זהים.
 */
export function drawCard(canvas: HTMLCanvasElement, card: Card, art: CardArt, personal?: Personal, width = CARD_W) {
  const height = Math.round((width * CARD_H) / CARD_W)
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(width / CARD_W, 0, 0, height / CARD_H, 0, 0)
  ctx.direction = 'rtl'
  ctx.imageSmoothingQuality = 'high'
  ctx.fillStyle = card.backgroundColor
  ctx.fillRect(0, 0, CARD_W, CARD_H)
  ctx.drawImage(art, 0, 0, CARD_W, CARD_H)
  card.typography.forEach((b, i) => drawBlock(ctx, b, card.textPosition[i]))
  const shrunk = personal ? drawPersonal(ctx, card.personalTextArea, personal) : false
  drawLogo(ctx, card.logo)
  return { shrunk }
}

export async function renderPng(card: Card, personal?: Personal): Promise<Blob> {
  const [art] = await Promise.all([loadCard(card), personal && loadPersonalFont(personal)])
  const canvas = document.createElement('canvas')
  drawCard(canvas, card, art, personal)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('יצירת התמונה נכשלה'))), 'image/png'),
  )
}

export { FONTS }
