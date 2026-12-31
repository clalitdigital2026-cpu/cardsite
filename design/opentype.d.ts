declare module 'opentype.js' {
  export type PathCommand =
    | { type: 'M' | 'L'; x: number; y: number }
    | { type: 'Q'; x: number; y: number; x1: number; y1: number }
    | { type: 'C'; x: number; y: number; x1: number; y1: number; x2: number; y2: number }
    | { type: 'Z' }
  export interface Glyph {
    index: number
    advanceWidth?: number
    getBoundingBox(): { x1: number; y1: number; x2: number; y2: number }
    getPath(x: number, y: number, size: number): { commands: PathCommand[] }
  }
  export interface Font { unitsPerEm: number; charToGlyph(c: string): Glyph }
  const _default: { parse(b: ArrayBuffer): Font }
  export default _default
  export { _default as opentype }
}
declare namespace opentype {
  type Font = import('opentype.js').Font
  type PathCommand = import('opentype.js').PathCommand
}
