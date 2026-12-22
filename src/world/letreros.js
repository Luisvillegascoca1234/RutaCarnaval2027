import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'

// Stencilled relief signs are drawn into one reusable sheet. Each character
// retains its own 3D plane, including lettering on projecting shop signs.
const fonts = [
  'bold 96px Arial, sans-serif',
  '900 89px "Arial Black", Arial, sans-serif',
  'bold 96px Georgia, serif',
  'italic bold 88px Arial, sans-serif',
]
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ÁÉÍÓÚÑÜº.-+&/()’¿?'
const side = 16,
  cell = 128
function fontFor(word) {
  if (/^(?:TIGO|MANACO|FOTO EXPRESS|ATHLETIC|YUMI|VIVA|FEDE)/.test(word)) return 3
  if (
    /(?:HOTEL|BANCO|FRANCISCO|REGAL|PALACIO|PLAZA|CENTRAL|REPUBLICA|NACIONAL|SANTA MARIA|FARMACIA|PLATA|UNION)/.test(
      word,
    )
  )
    return 2
  if (/(?:ENTEL|OPTICA|FELCC|SHOP|DEPORT|FOTO|CENTRO|MEGA|CEL|POLICIA|RADIO)/.test(word)) return 1
  return 0
}
const accents = new Map([
  ['OPTICA', 'ÓPTICA'],
  ['NUEVA VISION', 'NUEVA VISIÓN'],
  ['POLICIA', 'POLICÍA'],
  ['BOLIVAR', 'BOLÍVAR'],
  ['FARMACIA SANTA MARIA', 'FARMACIA SANTA MARÍA'],
  ['CTI MOVIL', 'CTI MÓVIL'],
  ['MOVIL', 'MÓVIL'],
  ['TELEFONIA', 'TELEFONÍA'],
  ['FOTOGRAFIA', 'FOTOGRAFÍA'],
])
export function crearLetras() {
  const scale = isPhone() ? 0.375 : isCoarse() ? 0.5 : 1
  let sheet = null
  function ensureSheet() {
    if (sheet) return sheet
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = cell * side * scale
    const ctx = canvas.getContext('2d')
    ctx.scale(scale, scale)
    const rows = []
    for (const [f, font] of fonts.entries()) {
      ctx.font = font
      ctx.textBaseline = 'alphabetic'
      ctx.fillStyle = 'white'
      const cap = ctx.measureText('H').actualBoundingBoxAscent
      let row = (rows[f] = {})
      for (const [i, char] of [...alphabet].entries()) {
        const tile = f * alphabet.length + i
        const x = (tile % side) * cell,
          y = Math.floor(tile / side) * cell
        const metrics = ctx.measureText(char)
        const l = Math.min(0, -metrics.actualBoundingBoxLeft)
        const w = Math.max(metrics.width, metrics.actualBoundingBoxRight) - l
        const base = y + 102
        ctx.fillText(char, x + 10 - l, base)
        row[char] = {
          width: metrics.width / cap,
          left: (l - 3) / cap,
          right: (l + w + 3) / cap,
          u: (x + 7) / (cell * side),
          v: (x + 13 + w) / (cell * side),
          bottom: 1 - (base + 10) / (cell * side),
          top: 1 - (y + 2) / (cell * side),
          ascent: 100 / cap,
          descent: 10 / cap,
        }
      }
    }
    sheet = { canvas, rows }
    return sheet
  }
  const map = new T.CanvasTexture(null)
  map.anisotropy = 4
  Object.defineProperty(map.source, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      return ensureSheet().canvas
    },
    set(v) {
      if (sheet) sheet.canvas = v
    },
  })
  releaseCanvasOnUpload(map)
  const mat = new T.MeshLambertMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.32,
    polygonOffset: true,
    polygonOffsetFactor: -0.16,
    polygonOffsetUnits: -0.35,
  })
  const rgb = new T.Color()
  function texto(batch, word, width, height, pt, color, project) {
    const { rows } = ensureSheet()
    const f = fontFor(word)
    const chars = [...(accents.get(word) || word).toUpperCase()].map((c) => rows[f][c])
    const tracking = f === 2 ? 0.089 : 0.068
    const total = chars.reduce((s, c) => s + (c?.width ?? 0.489) + tracking, 0) - tracking
    if (!total || width <= 0 || height <= 0) return
    const pitch = width / total
    const point = (a, b) => project(...pt(a, b))
    let start = -0.5 * width
    for (const c of chars) {
      if (c) {
        const a = start + c.left * pitch,
          b = start + c.right * pitch
        const lo = (-0.5 - c.descent) * height,
          hi = (c.ascent - 0.5) * height
        batch.quad(
          point(a, lo),
          point(b, lo),
          point(b, hi),
          point(a, hi),
          rgb.set(color),
          c.u,
          c.v,
          c.bottom,
          c.top,
        )
      }
      start += ((c?.width ?? 0.489) + tracking) * pitch
    }
  }
  return {
    texto,
    mat,
    dispose() {
      if (sheet?.canvas) {
        sheet.canvas.width = 0
        sheet.canvas.height = 0
      }
      map.dispose()
      mat.dispose()
      sheet = null
    },
  }
}
