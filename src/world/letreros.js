import * as T from 'three'
import { isCoarse, isPhone } from './gpuMemory'

// Stencilled relief signs are drawn into one reusable sheet. Each character
// retains its own 3D plane, including lettering on projecting shop signs.
const fonts = [
  'bold 96px Arial, sans-serif',
  '900 89px "Arial Black", Arial, sans-serif',
  'bold 96px Georgia, serif',
  'italic bold 88px Arial, sans-serif',
]
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ÁÉÍÓÚÑÜº.-+&/()’¿?\','
// Cada letra se guarda como distancia a su contorno, no como dibujo: el borde
// se recalcula en pantalla y sigue nítido pegado al letrero. Un solo canal.
const side = 16,
  halo = 4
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

// Distancia al contorno a partir del borde suavizado que pinta el lienzo
// (transformada de Felzenszwalb y Huttenlocher, una pasada por eje).
function distancias(rgba, cols, x0, w, h, out, outCols, ox, oy) {
  const INF = 1e12,
    n = Math.max(w, h)
  const f = new Float64Array(n),
    v = new Int32Array(n),
    z = new Float64Array(n + 1)
  function linea(d, ini, paso, largo) {
    v[0] = 0
    z[0] = -INF
    z[1] = INF
    f[0] = d[ini]
    for (let q = 1, k = 0, s = 0; q < largo; q++) {
      f[q] = d[ini + q * paso]
      do {
        const r = v[k]
        s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2
      } while (s <= z[k] && --k > -1)
      v[++k] = q
      z[k] = s
      z[k + 1] = INF
    }
    for (let q = 0, k = 0; q < largo; q++) {
      while (z[k + 1] < q) k++
      const r = v[k]
      d[ini + q * paso] = f[r] + (q - r) * (q - r)
    }
  }
  const fuera = new Float64Array(w * h),
    dentro = new Float64Array(w * h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const a = rgba[(y * cols + x0 + x) * 4 + 3] / 255,
        d = 0.5 - a,
        i = y * w + x
      fuera[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.max(0, d) ** 2
      dentro[i] = a >= 1 ? INF : a <= 0 ? 0 : Math.max(0, -d) ** 2
    }
  for (const d of [fuera, dentro]) {
    for (let x = 0; x < w; x++) linea(d, x, w, h)
    for (let y = 0; y < h; y++) linea(d, y * w, 1, w)
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x,
        d = Math.sqrt(fuera[i]) - Math.sqrt(dentro[i])
      out[(oy + y) * outCols + ox + x] = Math.max(0, Math.min(255, Math.round(127.5 - (d * 127.5) / halo)))
    }
}

export function crearLetras() {
  const cell = isPhone() ? 64 : isCoarse() ? 72 : 96,
    k = cell / 128,
    ancho = cell * side,
    filas = Math.ceil((fonts.length * alphabet.length) / side),
    alto = cell * filas
  let sheet = null
  function ensureSheet() {
    if (sheet) return sheet
    const pixels = new Uint8Array(ancho * alto)
    const canvas = document.createElement('canvas')
    canvas.width = ancho
    canvas.height = cell
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const letras = [...alphabet],
      rows = fonts.map(() => ({}))
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = 'white'
    ctx.setTransform(k, 0, 0, k, 0, 0)
    const caps = fonts.map((font) => {
      ctx.font = font
      return ctx.measureText('H').actualBoundingBoxAscent
    })
    for (let fila = 0; fila < filas; fila++) {
      ctx.clearRect(0, 0, 128 * side, 128)
      const piezas = []
      for (let col = 0; col < side; col++) {
        const tile = fila * side + col,
          f = Math.floor(tile / letras.length),
          char = letras[tile % letras.length]
        if (f >= fonts.length) break
        ctx.font = fonts[f]
        const cap = caps[f],
          metrics = ctx.measureText(char),
          x = col * 128
        const l = Math.min(0, -metrics.actualBoundingBoxLeft)
        const w = Math.max(metrics.width, metrics.actualBoundingBoxRight) - l
        ctx.fillText(char, x + 10 - l, 102)
        piezas.push([col * cell, Math.min(cell, Math.ceil((w + 20) * k))])
        rows[f][char] = {
          width: metrics.width / cap,
          left: (l - 3) / cap,
          right: (l + w + 3) / cap,
          u: (x + 7) / (128 * side),
          v: (x + 13 + w) / (128 * side),
          bottom: (fila * 128 + 112) / (128 * filas),
          top: (fila * 128 + 2) / (128 * filas),
          ascent: 100 / cap,
          descent: 10 / cap,
        }
      }
      const { data } = ctx.getImageData(0, 0, ancho, cell)
      for (const [x, w] of piezas) distancias(data, ancho, x, w, cell, pixels, ancho, x, fila * cell)
    }
    canvas.width = canvas.height = 0
    sheet = { pixels, rows }
    return sheet
  }
  const map = new T.DataTexture(null, ancho, alto, T.RedFormat, T.UnsignedByteType)
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 8
  map.needsUpdate = true
  let subida = false
  Object.defineProperty(map.source, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      return { data: subida ? null : ensureSheet().pixels, width: ancho, height: alto }
    },
    set() {},
  })
  map.onUpdate = () => {
    subida = true
    sheet.pixels = null
  }
  const mat = new T.MeshLambertMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.5,
    // Con dos muestras por punto la cobertura saldría punteada.
    alphaToCoverage: !isCoarse(),
    polygonOffset: true,
    polygonOffsetFactor: -0.16,
    polygonOffsetUnits: -0.35,
  })
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <map_fragment>', 'diffuseColor.a = texture2D(map, vMapUv).r;')
      .replace(
        '#include <alphatest_fragment>',
        // De lejos el trazo es más fino que un punto: se engorda para que se lea.
        `float borde = max(fwidth(diffuseColor.a), .006);
        float corte = mix(.5, .37, smoothstep(.09, .4, borde));
        diffuseColor.a = clamp((diffuseColor.a - corte) / borde + .5, 0., 1.);
        #ifdef ALPHA_TO_COVERAGE
          if (diffuseColor.a < .05) discard;
        #else
          if (diffuseColor.a < .5) discard;
        #endif`,
      )
  }
  mat.customProgramCacheKey = () => 'letras-contorno'
  const rgb = new T.Color()
  function medir(word, f = fontFor(word)) {
    const { rows } = ensureSheet()
    const chars = [...(accents.get(word) || word).toUpperCase()].map((c) => rows[f][c])
    const tracking = f === 2 ? 0.089 : 0.068
    const total = chars.reduce((s, c) => s + (c?.width ?? 0.489) + tracking, 0) - tracking
    return { chars, tracking, total }
  }
  function texto(batch, word, width, height, pt, color, project, cursiva = false) {
    const { chars, tracking, total } = medir(word, cursiva ? 2 : undefined)
    if (!total || width <= 0 || height <= 0) return
    const pitch = width / total
    const point = (a, b) => project(...pt(cursiva ? a + b * 0.22 : a, b))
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
  // Ancho natural de una palabra, en alturas de mayúscula.
  texto.ancho = (word, cursiva) => medir(word, cursiva ? 2 : undefined).total
  return {
    texto,
    mat,
    dispose() {
      map.dispose()
      mat.dispose()
      sheet = null
    },
  }
}
