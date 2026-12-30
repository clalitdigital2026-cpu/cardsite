import { expect, test, vi } from 'vitest'

vi.mock('../src/lib/fonts', () => ({ FONTS: {}, PERSONAL_FONTS: [], fontString: () => '', loadFont: async () => {} }))
const { layoutPersonal, wrapText } = await import('../src/lib/render')

const measureAt = (size: number) => (t: string) => t.length * size * 0.5
const area = { width: 900, height: 100 }

test('ההקדשה תמיד נכנסת לאזור', () => {
  for (const text of ['קצר', 'מילה '.repeat(44), 'א'.repeat(220), 'א\nב\nג\nד\nה\nו']) {
    const { size, lines } = layoutPersonal(text, area, 70, measureAt)
    expect(lines.length * size * 1.22).toBeLessThanOrEqual(area.height)
    for (const l of lines) expect(measureAt(size)(l)).toBeLessThanOrEqual(area.width)
  }
})

test('שבירת שורות שומרת ירידות שורה ולא מאבדת תווים', () => {
  expect(wrapText('אחת\n\nשתיים', 1000, measureAt(10))).toEqual(['אחת', '', 'שתיים'])
  expect(wrapText('א'.repeat(50), 100, measureAt(20)).join('')).toBe('א'.repeat(50))
})
