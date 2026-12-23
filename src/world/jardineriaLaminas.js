import * as T from 'three'
import { lazyCanvasTexture } from './gpuMemory'
import { random } from './path'

// Las dos láminas del jardín, dibujadas hoja a hoja: una con los follajes y
// otra repetible con césped, tierra y las manchas que los mezclan.
const { sin, cos, PI, floor, max, min, abs } = Math
const TAU = 2 * PI
const tono = (r, g, b, v) => `rgb(${floor(min(255, r * v))},${floor(min(255, g * v))},${floor(min(255, b * v))})`

// Hoja con nervio y una mitad más clara que la otra, como la ve el sol.
function hoja(c, x, y, giro, largo, ancho, v, r, seca = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(giro)
  const [R, G, B] = seca ? [214, 176, 118] : [196 + 26 * r(), 206 + 16 * r(), 132 + 34 * r()]
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(-ancho, -largo * 0.28, -ancho * 0.72, -largo * 0.78, 0, -largo)
  c.bezierCurveTo(ancho * 0.72, -largo * 0.78, ancho, -largo * 0.28, 0, 0)
  c.fillStyle = tono(R, G, B, v * 0.82)
  c.fill()
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(-ancho, -largo * 0.28, -ancho * 0.72, -largo * 0.78, 0, -largo)
  c.closePath()
  c.fillStyle = tono(R, G, B, v * 1.08)
  c.fill()
  c.strokeStyle = tono(244, 240, 186, v * 0.98)
  c.lineWidth = max(0.7, ancho * 0.14)
  c.beginPath()
  c.moveTo(0, -largo * 0.04)
  c.lineTo(0, -largo * 0.86)
  c.stroke()
  c.restore()
}

// Brote: tallo leñoso, ramillas y hojas por parejas, de atrás hacia delante.
function brote(c, r, { largo = 34, ancho = 7.5, pares = 10, ramas = 5, abierto = 1 } = {}) {
  const piezas = []
  const tallo = (x, y, a, l, n, nivel) => {
    const curva = (r() - 0.5) * 0.5, pts = [[x, y]]
    for (let k = 1; k <= 8; k++) {
      const g = a + curva * (k / 8), [px, py] = pts[k - 1]
      pts.push([px + (sin(g) * l) / 8, py - (cos(g) * l) / 8])
    }
    c.strokeStyle = nivel ? '#9a8a5c' : '#84704c'
    c.lineWidth = nivel ? 2 : 3.4
    c.lineCap = 'round'
    c.beginPath()
    pts.forEach(([X, Y], k) => (k ? c.lineTo(X, Y) : c.moveTo(X, Y)))
    c.stroke()
    for (let k = 0; k < n; k++) {
      const t = 0.12 + 0.88 * (k / (n - 1)), q = min(7, floor(t * 8)), f = t * 8 - q
      const X = pts[q][0] + (pts[q + 1][0] - pts[q][0]) * f, Y = pts[q][1] + (pts[q + 1][1] - pts[q][1]) * f
      const g = a + curva * t, talla = (1.05 - 0.45 * t) * (0.8 + 0.4 * r())
      for (const s of k === n - 1 ? [0] : [-1, 1])
        piezas.push([X, Y, g + s * (0.62 + 0.5 * r()) * abierto, largo * talla, ancho * talla, (0.5 + 0.34 * t + 0.26 * r()) * (nivel ? 1 : 0.94), r() < 0.035])
    }
  }
  for (let k = 0; k < ramas; k++) {
    const s = k % 2 ? 1 : -1, t = 0.1 + (0.5 * k) / ramas
    tallo(128 + s * 2, 252 - 205 * t, s * (0.42 + 0.36 * r()) * abierto, 92 - 58 * t + 16 * r(), floor(pares * 0.62), 1)
  }
  tallo(128, 253, (r() - 0.5) * 0.16, 218, pares + 3, 0)
  piezas.sort((a, b) => a[5] - b[5])
  for (const [x, y, g, l, w, v, s] of piezas) hoja(c, x, y, g, l, w, v, r, s)
}

// Ciprés de tijera: ramillas de escamas apretadas, sin hojas sueltas.
function escamas(c, x, y, a, l, r, v, grueso = 1) {
  let g = a
  const n = max(4, floor(l / 3.1))
  for (let k = 0; k < n; k++) {
    const t = k / n, w = (3.9 - 2.4 * t) * grueso
    g += (r() - 0.5) * 0.09
    x += sin(g) * 3.1
    y -= cos(g) * 3.1
    const f = v * (0.72 + 0.42 * t + 0.22 * r())
    for (const s of [-1, 1]) {
      c.fillStyle = tono(192, 206, 138, f * (s < 0 ? 1.12 : 0.84))
      c.beginPath()
      c.ellipse(x + s * w * 0.42, y, w * 0.52, w * 0.92, g + s * 0.52, 0, TAU)
      c.fill()
    }
  }
}
// Borde de ciprés podado: muchas puntas cortas y desiguales, a lo ancho.
function flecoCipres(c, r, { puntas = 15, alto = 150 } = {}) {
  c.lineCap = 'round'
  for (let k = 0; k < puntas; k++) {
    const t = k / puntas, x = 24 + 208 * r(), lado = (x - 128) / 128, a = lado * 0.75 + (r() - 0.5) * 0.7
    const l = alto * (0.5 + 0.6 * r()) * (1 - 0.35 * lado * lado), v = 0.5 + 0.42 * t + 0.14 * r(), y = 256
    const n = max(3, floor(l / 9))
    for (let q = 1; q < n; q++) {
      const s = q % 2 ? 1 : -1, f = q / n
      escamas(c, x + sin(a) * l * f, y - cos(a) * l * f, a + s * (0.55 + 0.3 * r()), (30 - 18 * f) * (0.7 + 0.5 * r()), r, v * 0.92, 1)
    }
    escamas(c, x, y, a, l, r, v, 1.15)
  }
}
function ramaCipres(c, r, { puntas = 5, abre = 0.5 } = {}) {
  // Plumas de ciprés en abanico estrecho, con aire entre ellas.
  c.lineCap = 'round'
  for (let k = 0; k < puntas; k++) {
    const t = k / puntas, lado = k === puntas - 1 ? 0 : (k % 2 ? 1 : -1) * (0.35 + 0.65 * r())
    const a = lado * abre, l = (k === puntas - 1 ? 226 : 128 + 62 * r()) * (1 - 0.18 * abs(lado)), x = 128 + lado * 12, y = 254
    c.strokeStyle = tono(120, 108, 66, 0.9)
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(128, 256)
    c.lineTo(x + sin(a) * l * 0.7, y - cos(a) * l * 0.7)
    c.stroke()
    const n = floor(l / 7.5)
    for (let q = 2; q < n; q++) {
      const s = q % 2 ? 1 : -1, f = q / n
      escamas(c, x + sin(a) * l * f, y - cos(a) * l * f, a + s * (0.5 + 0.3 * r()), (44 - 30 * f) * (0.7 + 0.5 * r()), r, 0.58 + 0.24 * t + 0.26 * f, 1.15)
    }
    escamas(c, x, y, a, l, r, 0.7 + 0.3 * t, 1.35)
  }
}

// Mata de láminas finas que nacen juntas y se abren con su peso.
function briznas(c, r, { n, alto, abre, grueso, tonos, base = 60 }) {
  for (let k = 0; k < n; k++) {
    const t = k / n, x = 128 + (r() - 0.5) * base, lado = ((x - 128) / base) * 1.4 + (r() - 0.5) * 1.2
    const h = alto * (0.45 + 0.55 * r()) * (1 - 0.25 * abs(lado)), X = x + lado * abre * (0.5 + 0.7 * r()), Y = 255 - h
    const [R, G, B] = tonos[floor(r() * tonos.length)], v = 0.46 + 0.42 * t + 0.22 * r(), w = grueso * (0.7 + 0.6 * r())
    const mx = x + (X - x) * 0.32, my = 255 - h * 0.66
    const g = c.createLinearGradient(0, 255, 0, Y)
    g.addColorStop(0, tono(R, G, B, v * 0.66))
    g.addColorStop(0.45, tono(R, G, B, v))
    g.addColorStop(1, tono(R, G, B, v * 1.2))
    c.fillStyle = g
    c.beginPath()
    c.moveTo(x - w, 256)
    c.quadraticCurveTo(mx - w * 0.8, my, X, Y)
    c.quadraticCurveTo(mx + w * 0.8, my, x + w, 256)
    c.fill()
  }
}

// Follaje cerrado para el cuerpo del arbusto: los mismos brotes, en capas,
// desde el hueco oscuro hasta las hojas que dan al sol. Cada brote se dibuja
// una vez por grado de luz y luego se estampa girado.
function tupido(c, r, dibujar, n, talla) {
  const grados = 5, sellos = []
  for (let f = 0; f < 3; f++) for (let g = 0; g < grados; g++) {
    const el = document.createElement('canvas'), q = el.getContext('2d')
    el.width = el.height = 104
    q.scale(104 / 256, 104 / 256)
    dibujar(q, random(900 + f))
    q.globalCompositeOperation = 'source-atop'
    q.fillStyle = `rgba(27,30,18,${(0.66 * (1 - g / (grados - 1))).toFixed(2)})`
    q.fillRect(0, 0, 256, 256)
    sellos.push(el)
  }
  c.fillStyle = '#25281a'
  c.fillRect(0, 0, 256, 256)
  for (let k = 0; k < n; k++) {
    const e = 256 * talla * (0.75 + 0.5 * r()), g = max(0, min(grados - 1, floor((k / n) * grados + r() * 0.9 - 0.3)))
    c.save()
    c.translate(r() * 276 - 10, r() * 276 - 10)
    c.rotate((r() - 0.5) * 3.6)
    c.drawImage(sellos[floor(r() * 3) * grados + g], -e / 2, -e * 0.58, e, e)
    c.restore()
  }
  for (const el of sellos) el.width = el.height = 0
}

const pintores = [
  // Fila 0: ciprés recortado
  (c, r) => tupido(c, r, (c, r) => ramaCipres(c, r, { puntas: 3 }), 1150, 0.155),
  (c, r) => tupido(c, r, (c, r) => brote(c, r, { pares: 7, ramas: 2, largo: 40, ancho: 9.5 }), 330, 0.33),
  (c, r) => flecoCipres(c, r), (c, r) => flecoCipres(c, r, { puntas: 19, alto: 118 }),
  // Fila 1: brotes
  (c, r) => brote(c, r), (c, r) => brote(c, r, { largo: 30, ancho: 6.6, pares: 12, ramas: 6 }),
  (c, r) => brote(c, r, { largo: 38, ancho: 8.6, pares: 8, ramas: 6, abierto: 1.15 }),
  (c, r) => brote(c, r, { largo: 21, ancho: 5.4, pares: 15, ramas: 8, abierto: 1.05 }),
  // Fila 2: césped y paja brava
  (c, r) => briznas(c, r, { n: 120, alto: 235, abre: 58, grueso: 2.7, base: 128, tonos: [[196, 214, 122], [178, 200, 108], [214, 214, 138], [222, 200, 130]] }),
  (c, r) => briznas(c, r, { n: 150, alto: 175, abre: 62, grueso: 2.5, base: 168, tonos: [[190, 210, 118], [204, 214, 132], [226, 206, 140]] }),
  (c, r) => briznas(c, r, { n: 170, alto: 246, abre: 100, grueso: 1.75, base: 46, tonos: [[230, 214, 158], [208, 200, 132], [240, 226, 178], [192, 192, 118]] }),
  (c, r) => briznas(c, r, { n: 140, alto: 224, abre: 118, grueso: 1.9, base: 40, tonos: [[236, 218, 160], [214, 200, 136], [226, 206, 150]] }),
  // Fila 3: corolas, rosas, piel de cactus y maderas
  (c, r) => {
    const flores = Array.from({ length: 11 }, () => [38 + 180 * r(), 38 + 180 * r(), 26 + 11 * r()])
    for (const [x, y, s] of flores) for (let k = 0; k < 3; k++) hoja(c, x, y, r() * TAU, s * 1.9, s * 0.42, 0.6 + 0.2 * r(), r)
    for (const [x, y, s] of flores) {
      const giro = r() * 6, n = 9
      for (let vuelta = 0; vuelta < 2; vuelta++) for (let k = 0; k < n; k++) {
        const a = giro + ((k + vuelta * 0.5) * TAU) / n, l = s * (vuelta ? 0.66 : 1), v = floor(188 + 40 * r() + 24 * vuelta)
        c.fillStyle = `rgb(${v},${v},${v})`
        c.beginPath()
        c.ellipse(x + cos(a) * l * 0.55, y + sin(a) * l * 0.55, l * 0.5, l * 0.24, a, 0, TAU)
        c.fill()
      }
      c.fillStyle = '#e8b63a'
      c.beginPath()
      c.arc(x, y, s * 0.23, 0, TAU)
      c.fill()
    }
  },
  (c, r) => {
    for (const [x, y, s] of [[82, 84, 60], [176, 104, 54], [108, 182, 56]]) {
      for (let k = 0; k < 5; k++) hoja(c, x, y, r() * TAU, s * 1.2, s * 0.26, 0.55 + 0.2 * r(), r)
      for (let k = 0; k < 30; k++) {
        const t = 1 - k / 30, a = k * 2.4 + r() * 0.4, v = floor(150 + 92 * t * (0.75 + 0.25 * r()) + (k % 3) * 8)
        c.fillStyle = `rgb(${v},${v},${v})`
        c.beginPath()
        c.ellipse(x + cos(a) * s * 0.46 * t, y + sin(a) * s * 0.46 * t, s * (0.15 + 0.3 * t), s * (0.1 + 0.2 * t), a + PI / 2, 0, TAU)
        c.fill()
      }
    }
  },
  (c, r) => {
    c.fillStyle = '#b6bba2'
    c.fillRect(0, 0, 256, 256)
    for (let k = 0; k < 9; k++) {
      const x = ((k + 0.5) * 256) / 9, g = c.createLinearGradient(x - 14.2, 0, x + 14.2, 0)
      g.addColorStop(0, '#d2d4bb')
      g.addColorStop(0.5, '#6f7762')
      g.addColorStop(1, '#d2d4bb')
      c.fillStyle = g
      c.fillRect(x - 14.4, 0, 29, 256)
    }
    for (let k = 0; k < 900; k++) {
      c.fillStyle = r() < 0.5 ? '#8f957a2e' : '#ecebd52a'
      c.fillRect(r() * 256, r() * 256, 3 + 6 * r(), 2)
    }
    for (let k = 0; k <= 9; k++) for (let j = 0; j < 17; j++) {
      const x = (k * 256) / 9, y = j * 15.5 + (k % 2) * 7 + 3
      c.fillStyle = '#efe6c6'
      c.beginPath()
      c.arc(x, y, 2.6, 0, TAU)
      c.fill()
      c.strokeStyle = '#fff8e2ee'
      c.lineWidth = 1.3
      for (let q = 0; q < 7; q++) {
        const a = r() * TAU, l = 6 + 7 * r()
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x + cos(a) * l, y + sin(a) * l)
        c.stroke()
      }
    }
  },
  (c, r) => {
    // Corteza, penca viva, penca seca y liso, en cuartos.
    const vetas = (x0, y0, fondo, tonos, n) => {
      c.save()
      c.beginPath()
      c.rect(x0, y0, 128, 128)
      c.clip()
      c.fillStyle = fondo
      c.fillRect(x0, y0, 128, 128)
      for (let k = 0; k < n; k++) {
        const x = x0 + r() * 128, y = y0 + r() * 128, l = 12 + 50 * r()
        c.strokeStyle = tonos[k % tonos.length]
        c.lineWidth = 0.8 + 2 * r()
        c.beginPath()
        c.moveTo(x, y)
        c.quadraticCurveTo(x + r() * 6 - 3, y + l / 2, x + r() * 5 - 2.5, y + l)
        c.stroke()
      }
      c.restore()
    }
    vetas(0, 0, '#c4b69c', ['#6a563b88', '#efe4c877', '#8f7a5a77'], 260)
    vetas(128, 0, '#c9d6bd', ['#aebfa455', '#e7f0d855'], 90)
    vetas(0, 128, '#c8a878', ['#8d6f4677', '#ecd2a277'], 160)
    c.fillStyle = '#ffffff'
    c.fillRect(128, 128, 128, 128)
    for (const x of [134, 250]) {
      c.fillStyle = '#efe9c4'
      c.fillRect(x - 5, 0, 10, 128)
      for (let y = 4; y < 128; y += 9) {
        c.fillStyle = '#7d5a3a'
        c.fillRect(x < 200 ? 129 : 251, y, 5, 3)
      }
    }
    c.fillStyle = '#6b4a30'
    c.fillRect(182, 0, 20, 5)
  },
]

export function laminaHojas(escala) {
  return lazyCanvasTexture(() => {
    const el = document.createElement('canvas'), lado = 1024 * escala
    el.width = el.height = lado
    const c = el.getContext('2d', { willReadFrequently: true })
    c.scale(escala, escala)
    pintores.forEach((pintar, k) => {
      c.save()
      c.translate((k % 4) * 256, floor(k / 4) * 256)
      c.beginPath()
      c.rect(0, 0, 256, 256)
      c.clip()
      pintar(c, random(4021 + k * 77))
      c.restore()
    })
    // Fuera de la hoja queda su color medio casi transparente: así el
    // filtrado no dibuja un reborde negro alrededor de cada una.
    const t = lado / 4, img = c.getImageData(0, 0, lado, lado), d = img.data
    for (let q = 0; q < 16; q++) {
      const X = (q % 4) * t, Y = floor(q / 4) * t, s = [0, 0, 0]
      let n = 0
      for (let y = Y; y < Y + t; y++) for (let x = X; x < X + t; x++) {
        const k = (y * lado + x) * 4
        if (d[k + 3] < 200) continue
        n++
        for (let j = 0; j < 3; j++) s[j] += d[k + j]
      }
      if (!n || n > t * t * 0.99) continue
      for (let y = Y; y < Y + t; y++) for (let x = X; x < X + t; x++) {
        const k = (y * lado + x) * 4
        if (d[k + 3] >= 12) continue
        for (let j = 0; j < 3; j++) d[k + j] = (s[j] / n) * 0.9
        d[k + 3] = 12
      }
    }
    c.putImageData(img, 0, 0)
    return el
  }, (tex) => {
    tex.colorSpace = T.SRGBColorSpace
    tex.anisotropy = 4
  })
}

// Ruido suave y repetible que reparte césped y tierra. Lo leen igual el
// fragmento y el sembrador de hierba.
const redes = {}
function red(n, s) {
  const r = random(5000 + n * 31 + s)
  return (redes[n * 10 + s] ??= Float32Array.from({ length: n * n }, () => r()))
}
function valor(u, v, n, s) {
  const x = u * n, y = v * n, i = floor(x), j = floor(y)
  let a = x - i, b = y - j
  a = a * a * (3 - 2 * a)
  b = b * b * (3 - 2 * b)
  const q = red(n, s), i0 = ((i % n) + n) % n, j0 = (((j % n) + n) % n) * n, i1 = (i0 + 1) % n, j1 = (j0 + n) % (n * n)
  return (q[i0 + j0] * (1 - a) + q[i1 + j0] * a) * (1 - b) + (q[i0 + j1] * (1 - a) + q[i1 + j1] * a) * b
}
export const manchaSuelo = (u, v) => {
  const m = valor(u, v, 4, 1) * 0.46 + valor(u, v, 9, 2) * 0.32 + valor(u, v, 21, 3) * 0.22
  return max(0, min(1, (m - 0.5) * 1.7 + 0.5))
}

export function laminaSuelo(lado) {
  return lazyCanvasTexture(() => {
    const lienzo = () => {
      const el = document.createElement('canvas')
      el.width = el.height = lado
      return [el, el.getContext('2d', { willReadFrequently: true })]
    }
    const esc = lado / 512
    const [, h] = lienzo(), [el, c] = lienzo(), r = random(5501)
    // Césped visto desde arriba: matas de briznas que salen de un centro.
    h.scale(esc, esc)
    h.fillStyle = '#2c2c2c'
    h.fillRect(0, 0, 512, 512)
    h.lineCap = 'round'
    for (let k = 0; k < 2300; k++) {
      const x = r() * 512, y = r() * 512, t = k / 2300, giro = r() * TAU
      for (let b = 0; b < 9; b++) {
        const a = giro + (r() - 0.5) * 2.6, l = 9 + 17 * r(), v = floor(44 + 118 * t * (0.6 + 0.4 * r()) + 74 * r() * t)
        const x1 = x + cos(a) * l, y1 = y + sin(a) * l, cx = x + cos(a + 0.3) * l * 0.55, cy = y + sin(a + 0.3) * l * 0.55
        h.strokeStyle = `rgb(${v},${v},${v})`
        h.lineWidth = 1.1 + 1.1 * r()
        for (const dx of x1 < 30 ? [0, 512] : x1 > 482 ? [0, -512] : [0]) for (const dy of y1 < 30 ? [0, 512] : y1 > 482 ? [0, -512] : [0]) {
          h.beginPath()
          h.moveTo(x + dx, y + dy)
          h.quadraticCurveTo(cx + dx, cy + dy, x1 + dx, y1 + dy)
          h.stroke()
        }
      }
    }
    // Tierra apisonada: grano, piedrecillas con su sombra y hojarasca.
    c.scale(esc, esc)
    c.fillStyle = '#7c7c7c'
    c.fillRect(0, 0, 512, 512)
    for (let k = 0; k < 5200; k++) {
      const x = r() * 512, y = r() * 512, s = 0.6 + 3.4 * r() ** 5, v = floor(80 + 120 * r())
      for (const dx of [0, x < 12 ? 512 : -512]) for (const dy of [0, y < 12 ? 512 : -512]) {
        if (s > 1.5) {
          c.fillStyle = '#3a3a3a88'
          c.beginPath()
          c.ellipse(x + dx + s * 0.5, y + dy + s * 0.5, s * 1.1, s * 0.9, k, 0, TAU)
          c.fill()
        }
        c.fillStyle = `rgba(${v},${v},${v},${s > 1.5 ? 1 : 0.55})`
        c.beginPath()
        c.ellipse(x + dx, y + dy, s, s * 0.76, k, 0, TAU)
        c.fill()
      }
    }
    const hierba = h.getImageData(0, 0, lado, lado).data, img = c.getImageData(0, 0, lado, lado), d = img.data
    for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) {
      const k = (y * lado + x) * 4, u = x / lado, v = y / lado
      const terrón = (valor(u, v, 26, 7) - 0.5) * 60 + (valor(u, v, 70, 8) - 0.5) * 46
      d[k + 1] = max(0, min(255, d[k] + terrón))
      d[k] = hierba[k]
      d[k + 2] = manchaSuelo(u, v) * 255
      d[k + 3] = 255
    }
    c.putImageData(img, 0, 0)
    return el
  }, (tex) => {
    tex.colorSpace = T.NoColorSpace
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.anisotropy = 4
    tex.flipY = false
  })
}
