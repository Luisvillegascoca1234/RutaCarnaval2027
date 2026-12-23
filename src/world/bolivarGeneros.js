// Atlas de piezas para las tiendas de la calle Bolívar, a escala real: cada
// celda es un vano de 1,6 × 2,4 m (320 × 480 unidades) o de 3,2 × 2,4 m. Las
// tiendas se arman con estas piezas en bolivarTiendas.js; aquí sólo se pintan.
import { random } from './path'
import {
  TELA, VIVO, CUERO, una, caja2d, degradado, forma, elipse, trazo, redondo, rotulo, grano, resplandor, tubo, repisa,
  zapato, prenda, pantalon, maniqui, celular, blister, cajita, frasco, botella, lentes, camara, marco, mochila, cartera,
  gorra, libros, olla, silla, aviso, dibujoTela,
} from './bolivarObjetos'
import { masCuadros } from './bolivarGenerosMas'

export const LADO = 2880, ALTO = 3040
const A = 320, B = 480, FAJA = 2880
const filas = [
  ['phoneIn*', 'phoneA', 'phoneB', 'phoneC', 'optic', 'opticIn', 'photo'],
  ['shoeIn*', 'shoeA', 'shoeB', 'shoeC', 'bags', 'kids', 'hogar'],
  ['clothIn*', 'manA', 'manB', 'railA', 'suits', 'folded', 'telas'],
  ['pharmIn*', 'pharmA', 'paper', 'snacks', 'dinerIn', 'deskIn', 'lobby'],
  ['clothIn2*', 'clothIn3', 'sport', 'bags2', 'hogar2', 'paper2', 'railB'],
  ['shutA', 'shutB', 'shutC', 'doorWood', 'garage', 'gallery', 'plasterA', 'plasterB'],
]
export const celdas = {}
filas.forEach((f, j) => {
  let x = 0
  for (const s of f) {
    const doble = s.endsWith('*'), w = doble ? 2 * A : A
    celdas[doble ? s.slice(0, -1) : s] = [x, j * B, w, B]
    x += w
  }
})
// Faja inferior: afiches, zócalo de piedra, azulejo y colores lisos.
export const afiches = 10
for (let i = 0; i < afiches; i++) celdas['afiche' + i] = [i * 110, FAJA, 110, 160]
Object.assign(celdas, {
  piedra: [1100, FAJA, 480, 160],
  azulejo: [1580, FAJA, 320, 160],
  madera: [1900, FAJA, 160, 160],
  metal: [2060, FAJA, 100, 160],
  liso: [2160, FAJA, 100, 160],
  rollo: [2260, FAJA, 300, 160],
})
// Última columna: segundas versiones de lo que más se repite en la calle.
Object.assign(celdas, {
  photo: [2560, 3 * B, A, B],
  phoneIn2: [2240, 0, 2 * A, B],
  bankIn: [2560, B, A, B],
  phoneIn3: [2560, 2 * B, A, B],
  deskIn2: [2560, 4 * B, A, B],
  doorB: [2560, 5 * B, A, B],
  parlantes: [2560, FAJA, A, 160],
})
// Franja alta de la pared del fondo, [u0, u1, y0, y1] en la celda: ahí va el
// color de cada empresa.
const franja = (w, fondo, y1) => {
  const s = 760 / (760 + fondo * 200), l = w / 2 - (w / 2 + 26) * s
  return [l / w, 1 - l / w, (160 - 220 * s) / B, (160 - 220 * s + y1 * s) / B]
}
export const franjas = { shoeIn: franja(640, 5.4, 112), phoneIn: franja(640, 4.4, 138), phoneIn2: franja(640, 3.6, 116), phoneIn3: franja(320, 2.8, 110), bankIn: franja(320, 4.6, 120) }

const vidrio = (g, w = A) => {
  degradado(g, 0, 0, w, B, ['#26313e', '#222c38', '#2b3540'])
  degradado(g, 0, 0, w, 120, ['#0a0f1699', '#0a0f1600'])
}
const hoja = (w, h, k) => {
  const c = document.createElement('canvas')
  c.width = Math.max(2, Math.ceil(w * k))
  c.height = Math.max(2, Math.ceil(h * k))
  const g = c.getContext('2d')
  g.scale(k, k)
  return [c, g]
}
const TECHO = 540
// Interior en perspectiva de un punto. Las paredes, el fondo y el piso se
// pintan de frente y se proyectan por columnas y filas, así los estantes y la
// mercadería se achican como corresponde. El ojo queda a 1,6 m del piso.
function sala(g, k, w, { fondo = 4.4, ojo = 0.5, holgura = 26, izq, der, atras, piso = '#a99c88', junta = '#6f6455', techo = '#cfcabd', luces = 2, sombra = 0.4 } = {}) {
  const D = 760, P = fondo * 200, vx = w * ojo, vy = B - 320, l = -holgura, r = w + holgura, paso = 1 / k
  const s1 = D / (D + P)
  caja2d(g, 0, 0, w, B, '#1a1613')
  const suelo = (cv, u, v0, v1) => {
    for (let y = Math.max(0, Math.min(v0, v1)); y < Math.min(B, Math.max(v0, v1)); y += paso) {
      const s = (y + paso / 2 - vy) / u
      if (s <= s1 || s > 1.2) continue
      const p = D / s - D
      const f = Math.max(0, Math.min(cv.height - 1, p * k))
      g.drawImage(cv, 0, f, cv.width, 1, vx + (l - vx) * s, y, (r - l) * s, paso * 1.6)
    }
  }
  const [cp, gp] = hoja(r - l, P, k)
  caja2d(gp, 0, 0, r - l, P, piso)
  for (let y = 0; y < P; y += 60)
    for (let x = 0; x < r - l; x += 60) {
      if ((x + y) % 120 === 0) caja2d(gp, x, y, 60, 60, '#ffffff14')
      gp.strokeStyle = junta
      gp.lineWidth = 2
      gp.strokeRect(x, y, 60, 60)
    }
  degradado(gp, 0, 0, r - l, P, ['#ffffff2e', '#00000000', '#00000066'])
  suelo(cp, 320, vy + 320 * s1, B)
  const [ct, gt] = hoja(r - l, P, k)
  caja2d(gt, 0, 0, r - l, P, techo)
  degradado(gt, 0, 0, r - l, P, ['#00000080', '#00000026', '#00000066'])
  for (let i = 0; i < luces; i++) {
    const y = P * ((i + 0.75) / (luces + 0.3)), a = (r - l) * 0.24, b = (r - l) * 0.52
    resplandor(gt, a + b / 2, y, b * 0.8, 170, '#dfeeea8c')
    caja2d(gt, a, y - 13, b, 26, '#fdfff8')
  }
  suelo(ct, 320 - TECHO, 0, vy + (320 - TECHO) * s1)
  if (atras) {
    const [cb, gb] = hoja(r - l, TECHO, k)
    atras(gb, r - l, TECHO)
    g.drawImage(cb, vx + (l - vx) * s1, vy + (320 - TECHO) * s1, (r - l) * s1, TECHO * s1)
  }
  for (const [pinta, xw] of [[izq, l], [der, r]]) {
    const [cw, gw] = hoja(P, TECHO, k)
    if (pinta) pinta(gw, P, TECHO)
    const borde = vx + (xw - vx) * s1, desde = xw === l ? 0 : borde, hasta = xw === l ? borde : w
    for (let x = desde; x < hasta; x += paso) {
      const s = (x + paso / 2 - vx) / (xw - vx)
      if (s < s1 || s > 1.4) continue
      const p = D / s - D, q = D / ((x + paso / 2 + (xw === l ? paso : -paso) - vx) / (xw - vx)) - D
      if (p < 0) continue
      // La pared derecha se recorre al revés para que sus letreros se lean.
      const u = Math.max(0, Math.min(cw.width - 1, (xw === l ? p : P - Math.max(p, q)) * k))
      g.drawImage(cw, u, 0, Math.max(1, Math.abs(q - p) * k), cw.height, x, vy + (320 - TECHO) * s, paso * 1.5, TECHO * s)
    }
    // La luz se pierde hacia el fondo.
    const t = g.createLinearGradient(xw === l ? 0 : w, 0, borde, 0)
    t.addColorStop(0, '#00000000')
    t.addColorStop(1, `rgba(10,7,5,${sombra})`)
    const alto = (u) => [vy + (320 - TECHO) * u, vy + 320 * u]
    forma(g, t, [[xw, alto(1)[0]], [borde, alto(s1)[0]], [borde, alto(s1)[1]], [xw, alto(1)[1]]])
  }
  degradado(g, 0, 0, w, B, ['#0a070599', '#0a070526', '#00000000', '#00000000', '#ffffff12'])
}

// Estanterías de frente: sirven tanto de vitrina como de pared del interior.
function estante(g, r, x, y, w, h, n, tabla, pinta) {
  const paso = h / n
  for (let i = 0; i < n; i++) {
    const base = y + paso * (i + 1) - 6
    pinta(x + 3, base, w - 6, paso - 8, i)
    repisa(g, x, base, w, tabla)
  }
}
const filaZapatos = (g, r, tipos, tonos) => (x, y, w) => {
  const l = 50 + r() * 6, n = Math.floor(w / (l + 9)), aire = (w - n * l) / n
  for (let i = 0; i < n; i++) {
    const t = una(r, tipos), c = una(r, tonos), a = x + aire / 2 + i * (l + aire)
    zapato(g, a + 4, y - 3, l, t, c, true)
    zapato(g, a, y, l, t, c, true)
    caja2d(g, a + l * 0.32, y - 0.5, 15, 7, '#fbf6d8')
    caja2d(g, a + l * 0.32 + 2, y + 2, 9, 1.6, '#b3202a')
  }
}
const filaCajas = (g, r, tonos) => (x, y, w, h) => {
  for (let a = x; a < x + w - 12; ) {
    const b = 15 + r() * 19, t = h * (0.42 + r() * 0.43), c = una(r, tonos)
    const veces = Math.min(1 + Math.floor(r() * 3), Math.floor((x + w - a) / (b + 0.7)))
    for (let j = 0; j < veces; j++, a += b + 0.7) cajita(g, r, a, y, b, t, c)
    if (!veces) break
    a += 1 + r() * 4
  }
}
const filaFrascos = (g, r) => (x, y, w, h) => {
  for (let a = x; a < x + w - 14; ) {
    const b = 11 + r() * 7, t = h * (0.48 + r() * 0.35), c = una(r, ['#f3f0e6', '#c8dbe6', '#e3a94f', '#7fae8c', '#d9707f', '#5a8fbd', '#e9e3cf', '#874f2a'])
    for (let j = 0; j < 3 && a < x + w - 14; j++, a += b + 1) frasco(g, a, y, b, t, c, una(r, ['#eceae2', '#2f5f9a', '#c03a35']))
    a += 2
  }
}
const filaLibros = (g, r) => (x, y, w, h) => libros(g, r, x, y, w, h * 0.92)
const filaCelulares = (g, r) => (x, y, w) => {
  for (let a = x + 4; a < x + w - 16; a += 23 + r() * 4) {
    caja2d(g, a - 2, y - 4, 19, 4, '#d8dde0')
    celular(g, r, a, y - 3, 29 + r() * 5, una(r, ['#17181c', '#17181c', '#e9e9e6', '#8f1d2b', '#24427d']))
    caja2d(g, a + 1, y + 1, 13, 6, '#ffe96b')
  }
}
function pared(g, w, h, c, zocalo = '#5c5148') {
  caja2d(g, 0, 0, w, h, c)
  degradado(g, 0, 0, w, h, ['#00000047', '#00000000', '#0000001a'])
  caja2d(g, 0, h - 22, w, 22, zocalo)
}
function clavijero(g, r, x, y, w, h, tonos = VIVO) {
  caja2d(g, x, y, w, h, '#c9ced0')
  for (let a = x + 5; a < x + w; a += 11) for (let b = y + 5; b < y + h; b += 11) caja2d(g, a, b, 1.6, 1.6, '#7e868b')
  let c = una(r, tonos)
  for (let b = y + 6; b < y + h - 42; b += 49) {
    for (let a = x + 5; a < x + w - 27; a += 32) {
      if (r() > 0.62) c = una(r, tonos)
      if (r() > 0.05) blister(g, r, a, b, 27, 43, c)
    }
  }
}
// Mostrador de aluminio y vidrio con tres bandejas.
function mostrador(g, r, x, y, w, h, llena, c = '#c8ccca') {
  caja2d(g, x, y, w, h, '#232c36')
  degradado(g, x, y, w, h * 0.6, ['#dcebea59', '#dcebea14'])
  const n = 2, alto = h * 0.62
  for (let i = 0; i < n; i++) {
    const base = y + (alto * (i + 1)) / n - 3
    llena(x + 5, base, w - 10, alto / n - 9)
    caja2d(g, x, base, w, 2.4, '#dfe9e8')
  }
  caja2d(g, x, y + alto + 4, w, h - alto - 4, '#93a0a8')
  degradado(g, x, y + alto + 4, w, h - alto - 4, ['#ffffff2e', '#00000040'])
  for (let a = x; a <= x + w; a += w / Math.max(1, Math.round(w / 150))) caja2d(g, Math.min(a, x + w - 5), y, 5, h, c)
  caja2d(g, x - 3, y - 5, w + 6, 7, c)
  caja2d(g, x - 3, y - 5, w + 6, 2, '#ffffffa6')
  caja2d(g, x, y + h - 9, w, 9, '#2c2f33')
}
function colgadas(g, r, x, y, w, h, { tipos = ['polera', 'camisa', 'casaca', 'chompa'], tonos = TELA, paso = 46, ancho = 88 } = {}) {
  caja2d(g, x, y - 11, w, 4.5, '#aeb3b3')
  caja2d(g, x, y - 11, w, 1.5, '#f3f5f2')
  const n = Math.round(w / paso)
  for (let i = 0; i < n; i++) {
    const t = una(r, tipos)
    prenda(g, r, x + (w * (i + 0.5)) / n, y + r() * 2, Math.min(ancho, (w / n) * 1.9) * (0.93 + r() * 0.12), h * (0.88 + r() * 0.17), una(r, tonos), { tipo: t, clase: t === 'saco' ? '' : una(r, ['', '', 'rayas', 'cuadros', 'estampa', 'pecho']), c2: una(r, ['#ece6d9', '#1c2433', '#c43b35', '#dfae45']) })
  }
}
// Percheros vistos de canto, para las paredes laterales.
function canto(g, r, x, y, w, h, tonos = TELA) {
  caja2d(g, x, y - 9, w, 5, '#aeb3b3')
  for (let a = x + 4; a < x + w - 10; ) {
    const b = 11 + r() * 11, t = h * (0.74 + r() * 0.26), c = una(r, tonos)
    trazo(g, '#cfcac0', 1.5, [[a + b / 2, y + 4], [a + b / 2 + 2, y - 6, a + b / 2 + 4, y - 7]])
    forma(g, c, [[a, y + 9], [a + b / 2, y + 1, a + b, y + 9], [a + b * 1.12, y + t], [a + b * 0.4, y + t + 5, a - b * 0.1, y + t - 3]])
    degradado(g, a, y + 6, b, t - 7, ['#00000059', '#ffffff30', '#00000066'], true)
    a += b * 0.9
  }
}
function doblada(g, r, x, y, w, h, tonos = TELA) {
  const n = Math.max(2, Math.round(h / 8.5))
  for (let i = 0; i < n; i++) {
    const c = una(r, tonos), b = y - i * 8.5, d = r() * 3
    redondo(g, x + d, b - 8.2, w - 2 * d, 8, 3, c)
    caja2d(g, x + d + 2, b - 7.6, w - 2 * d - 4, 1.8, '#ffffff38')
    caja2d(g, x + d, b - 1.4, w - 2 * d, 1.4, '#0000006b')
    if (r() > 0.6) caja2d(g, x + w * 0.4, b - 6.6, 9, 4.6, '#f4f0e2')
  }
}
function gondola(g, x, y, w, h, c = '#6d4a31') {
  caja2d(g, x, y, w, h, c)
  degradado(g, x, y, w, h, ['#ffffff2b', '#00000059'])
  caja2d(g, x, y, w, 3, '#ffffff66')
  caja2d(g, x, y + h - 10, w, 10, '#1f1713')
}
function cortinaMetalica(g, r, w, h, c, { alto = 15, uso = 0.5 } = {}) {
  caja2d(g, 0, 0, w, h, c)
  for (let y = 0; y < h; y += alto) {
    degradado(g, 0, y, w, alto, ['#0000008c', '#00000026', '#ffffff40', '#ffffff14', '#0000004d'])
    caja2d(g, 0, y, w, 1.6, '#00000094')
  }
  for (let i = 0; i < 46 * uso; i++) {
    const x = r() * w, y = r() * h, l = 20 + r() * 120
    const c = una(r, ['#5b341c', '#2a211b', '#efe5cf'])
    degradado(g, x, y, 1 + r() * 5, l, [c + '00', c + '52', c + '2e', c + '00'])
  }
  for (let i = 0; i < 150 * uso; i++) {
    const y = Math.floor((r() * h) / alto) * alto + alto * (0.35 + r() * 0.4)
    elipse(g, r() * w, y, 1.5 + r() * 6, 0.5 + r() * 1.1, una(r, ['#ffffff40', '#4a2c1a66', '#00000040']))
  }
  degradado(g, 0, h * 0.72, w, h * 0.28, ['#3a2c2100', '#3a2c218c'])
}
function revoque(g, r, w, h, viejo) {
  caja2d(g, 0, 0, w, h, '#ebe8e2')
  // Mano de cal sobre mano de cal: manchas grandes y muy suaves.
  for (let i = 0; i < 46; i++) {
    const x = r() * w, y = r() * h, a = 26 + r() * 80
    const t = g.createRadialGradient(x, y, 0, x, y, a)
    t.addColorStop(0, una(r, ['#ffffff52', '#bcb1a033', '#d7cdbd4a', '#9a8f7e24']))
    t.addColorStop(1, '#ffffff00')
    g.fillStyle = t
    g.fillRect(x - a, y - a, 2 * a, 2 * a)
  }
  // Brocha y grano del revoque.
  for (let i = 0; i < 620; i++) caja2d(g, r() * w, r() * h, 5 + r() * 34, 0.7, una(r, ['#ffffff2e', '#8c806f1c']))
  grano(g, r, 0, 0, w, h, 5200, ['#ffffff3d', '#7a6e5d24', '#5b51431f', '#fff9ec33'], 1.5)
  // Fisuras finas que se ramifican.
  for (let i = 0; i < (viejo ? 9 : 4); i++) {
    let x = r() * w, y = r() * h
    const p = [[x, y]]
    for (let j = 0; j < 13; j++) p.push([(x += (r() - 0.5) * 17), (y += 5 + r() * 12)])
    trazo(g, '#5a4f4259', 0.9, p)
  }
  if (viejo)
    for (let i = 0; i < 7; i++) {
      // Pintura saltada con canto claro y revoque de tierra debajo.
      const x = r() * w, y = h * (0.45 + r() * 0.52), a = 8 + r() * 24, n = 13, p = []
      for (let j = 0; j < n; j++) {
        const q = a * (0.55 + r() * 0.6)
        p.push([x + q * Math.cos((j * 6.283) / n), y + q * 0.8 * Math.sin((j * 6.283) / n)])
      }
      forma(g, '#a8937566', p, '#ffffff80', 1.6)
      g.save()
      g.clip()
      grano(g, r, x - a, y - a, 2 * a, 2 * a, 90, ['#7d694e66', '#cbb99a66'], 2)
      g.restore()
    }
  // Salpicadura y humedad que suben del piso; el resto queda limpio.
  degradado(g, 0, h * 0.74, w, h * 0.26, ['#4d413300', '#4d413326', '#3b312752'])
  for (let i = 0; i < 90; i++) {
    const x = r() * w, a = 8 + r() * r() * 70
    elipse(g, x, h - a * 0.4, 5 + r() * 13, a, '#3f34270d')
  }
  grano(g, r, 0, h - 60, w, 60, 700, ['#3f342933', '#2b231c33'], 2)
}

const pinta = {
  phoneIn(g, r, w, k) {
    const muro = (tonos) => (q, a, h) => {
      pared(q, a, h, '#dfe5e6')
      clavijero(q, r, 0, 120, a, 200, tonos)
      for (let x = 20; x < a; x += 210) aviso(q, r, x, 40, 120, 66, una(r, [['RECARGA', 'AQUÍ'], ['CHIP', 'GRATIS'], ['VENTA DE', 'CELULARES']]), una(r, ['#f6d33c', '#f7f2df', '#cfe6ef']))
      mostrador(q, r, 10, 332, a - 20, 200, filaCelulares(q, r))
    }
    sala(g, k, w, {
      izq: muro(['#2d5fa8', '#24427d', '#3f8fc7']),
      der: muro(['#7fae3b', '#d8343b', '#2d7fc1']),
      atras(q, a, h) {
        pared(q, a, h, '#2f5aa0')
        clavijero(q, r, 60, 150, a - 120, 190)
        rotulo(q, 'ACCESORIOS', a / 2, 110, 46, '#f6f3e8', { ancho: a - 160 })
        mostrador(q, r, 90, 352, a - 180, 180, filaCelulares(q, r))
      },
      piso: '#b9b2a6',
    })
    mostrador(g, r, 408, 318, 214, 162, filaCelulares(g, r))
    aviso(g, r, 430, 268, 62, 42, ['CHIPS', 'Bs. 10'], '#f6d33c')
  },
  phoneA(g, r) {
    vidrio(g)
    tubo(g, 160, 18, 220)
    clavijero(g, r, 0, 34, A, 106, ['#2d5fa8', '#d8343b', '#3f8fc7', '#1fa3a3'])
    estante(g, r, 0, 144, A, 214, 4, '#cfdcdd', (x, y, w, h, i) => (i === 3 ? filaCajas(g, r, ['#e9ecec', '#2d5fa8', '#202329', '#f0b429', '#e9ecec'])(x, y, w, h) : filaCelulares(g, r)(x, y, w)))
    gondola(g, 0, 362, A, 118, '#29508f')
    rotulo(g, 'VENTA DE CELULARES', 160, 402, 25, '#f7f4e9', { ancho: 290 })
    rotulo(g, 'ACCESORIOS · RECARGAS', 160, 434, 16, '#f6d33c', { ancho: 280 })
  },
  phoneB(g, r) {
    vidrio(g)
    clavijero(g, r, 0, 0, A, 306, ['#7fae3b', '#e2662e', '#2d7fc1', '#8a4fa3', '#d8343b'])
    aviso(g, r, 96, 62, 130, 104, ['TARJETAS', 'RECARGA', 'SE CORTA', 'CHIP'], '#f8f4e4')
    aviso(g, r, 14, 196, 84, 56, ['SERVICIO', 'TÉCNICO'], '#f6d33c')
    mostrador(g, r, 0, 312, A, 168, filaCelulares(g, r))
  },
  phoneC(g, r) {
    vidrio(g)
    tubo(g, 160, 16, 250)
    estante(g, r, 0, 40, A, 330, 5, '#e4e8e6', (x, y, w, h, i) => {
      if (i % 2) return filaCelulares(g, r)(x, y, w)
      for (let a = x + 3; a < x + w - 24; a += 27) {
        // Fundas de goma en su gancho.
        const c = una(r, VIVO)
        redondo(g, a, y - h + 4, 21, h - 6, 4, c)
        redondo(g, a + 3, y - h + 7, 7, 7, 2, '#00000080')
        caja2d(g, a + 2, y - h + 5, 2.4, h - 10, '#ffffff73')
        if (r() > 0.5) dibujoTela(g, r, a + 2, y - h + 18, 17, h - 23, 'rayas', '#ffffff80')
      }
    })
    gondola(g, 0, 374, A, 106, '#e6e8e5')
    for (const [i, c] of ['#d8343b', '#2d5fa8', '#7fae3b'].entries()) {
      elipse(g, 64 + i * 96, 424, 36, 27, c)
      rotulo(g, ['3G', 'CHIP', '4G'][i], 64 + i * 96, 425, 21, '#fffdf2')
    }
  },
  optic(g, r) {
    vidrio(g)
    tubo(g, 160, 16, 240)
    for (let c = 0; c < 4; c++) {
      const x = 6 + c * 79
      caja2d(g, x, 36, 71, 300, '#e9e8e0')
      degradado(g, x, 36, 71, 300, ['#ffffff80', '#00000000', '#00000029'], true)
      for (let i = 0; i < 11; i++) {
        caja2d(g, x + 4, 65 + i * 25.5, 63, 2, '#9fa5a4')
        lentes(g, x + 36, 55 + i * 25.5, 47, una(r, ['#1b1a1c', '#6a3421', '#94262f', '#2c4b78', '#b8914a', '#3a3d42']), una(r, ['#c9dbe480', '#c9dbe480', '#2b3138e6', '#6c4a2ed9']))
      }
    }
    gondola(g, 0, 342, A, 138, '#f0eee6')
    // Tabla de agudeza visual.
    caja2d(g, 20, 352, 70, 108, '#fbfaf3')
    ;['E', 'F P', 'T O Z', 'L P E D', 'P E C F D'].forEach((s, i) => rotulo(g, s, 55, 366 + i * 19, 17 - i * 2.6, '#16171a'))
    caja2d(g, 108, 360, 196, 92, '#a81f2d')
    lentes(g, 206, 390, 120, '#fbf4e2', '#7ba6bf')
    rotulo(g, 'LENTES EN EL DÍA', 206, 433, 18, '#fbf4e2', { ancho: 180 })
  },
  opticIn(g, r, w, k) {
    const muro = (q, a, h) => {
      pared(q, a, h, '#efece2', '#7a1b26')
      caja2d(q, 0, 84, a, 22, '#a81f2d')
      for (let x = 14; x < a - 60; x += 82)
        for (let y = 128; y < 380; y += 27) {
          caja2d(q, x, y + 10, 68, 2, '#a3a7a4')
          lentes(q, x + 34, y, 50, una(r, ['#1b1a1c', '#6a3421', '#94262f', '#2c4b78']), '#c2d4dccc')
        }
      gondola(q, 0, 400, a, 140, '#d8d3c6')
    }
    sala(g, k, w, {
      fondo: 4.8, izq: muro, der: muro,
      atras(q, a, h) {
        pared(q, a, h, '#b3222f')
        caja2d(q, a / 2 - 70, 130, 140, 200, '#fbfaf3')
        ;['E', 'F P', 'T O Z', 'L P E D'].forEach((s, i) => rotulo(q, s, a / 2, 164 + i * 44, 40 - i * 7, '#16171a'))
        mostrador(q, r, 40, 380, a - 80, 150, (x, y, b) => { for (let z = x + 26; z < x + b - 20; z += 52) lentes(q, z, y - 12, 44, '#1b1a1c', '#c9dbe4b0') })
      },
      piso: '#8f4a3c', junta: '#5a2c25',
    })
  },
  photo(g, r) {
    vidrio(g)
    tubo(g, 160, 15, 250)
    for (let i = 0; i < 6; i++) marco(g, r, 10 + (i % 3) * 104, 32 + Math.floor(i / 3) * 92, 92, 78, una(r, ['#5a3423', '#b8914a', '#1f1c1b', '#d9d5cb', '#7c2230']))
    estante(g, r, 0, 218, A, 150, 2, '#d8d6cb', (x, y, b, h, i) => {
      if (!i) for (let a = x + 5; a < x + b - 40; a += 60) camara(g, a, y, 45, una(r, ['#1b1c20', '#1b1c20', '#8f979c', '#9b2a30']))
      else filaCajas(g, r, ['#2e8550', '#f0b429', '#2e8550', '#f4f1e8', '#c03a35'])(x, y, b, h)
    })
    gondola(g, 0, 372, A, 108, '#2c7a4b')
    rotulo(g, 'FOTOS AL INSTANTE', 160, 408, 25, '#fdf6df', { ancho: 290 })
    rotulo(g, 'CARNET · AMPLIACIONES', 160, 442, 16, '#f0d264', { ancho: 270 })
  },
  shoeIn(g, r, w, k) {
    const muro = (tipos, tonos) => (q, a, h) => {
      pared(q, a, h, '#e7e3d8')
      estante(q, r, 0, 112, a, 360, 6, '#f3f0e7', filaZapatos(q, r, tipos, tonos))
      gondola(q, 0, 478, a, 62, '#b7ab96')
    }
    sala(g, k, w, {
      fondo: 5.4,
      izq: muro(['formal', 'cordon', 'bota'], CUERO),
      der: muro(['taco', 'formal', 'taco'], [...CUERO, '#8f1d2b', '#1c1d22', '#c9a37a', '#7d8a95']),
      atras(q, a, h) {
        pared(q, a, h, '#f1eee5')
        estante(q, r, 40, 130, a - 80, 330, 6, '#ffffff', filaZapatos(q, r, ['deporte', 'formal'], [...VIVO, ...CUERO]))
      },
      piso: '#c4b79f', junta: '#8e8068', luces: 3,
    })
    // Mesa baja de ofertas y dos banquetas en el centro.
    gondola(g, 226, 374, 190, 62, '#efeadd')
    for (let i = 0; i < 3; i++) zapato(g, 234 + i * 60, 373, 54, una(r, ['cordon', 'taco', 'deporte']), una(r, CUERO))
    aviso(g, r, 292, 382, 56, 42, ['%'], '#d8343b', '#fff8e4')
    for (const x of [142, 448]) {
      elipse(g, x + 26, 470, 34, 6, '#00000066')
      redondo(g, x, 430, 52, 17, 6, '#7a2230')
      for (const d of [6, 42]) caja2d(g, x + d, 446, 4, 23, '#2a2422')
    }
  },
  shoeA(g, r) {
    vidrio(g)
    tubo(g, 160, 14, 260)
    estante(g, r, 0, 28, A, 372, 6, '#dcd5c4', filaZapatos(g, r, ['taco', 'taco', 'formal', 'bota'], ['#1c1d22', '#8f1d2b', '#5a3423', '#b98a5c', '#d9c7a8', '#2b2b2f', '#31506f']))
    gondola(g, 0, 402, A, 78, '#7b4a30')
    rotulo(g, 'CALZADOS', 160, 440, 27, '#f4e3bd', { letra: 'Georgia' })
  },
  shoeB(g, r) {
    vidrio(g)
    tubo(g, 160, 14, 260)
    estante(g, r, 0, 26, A, 330, 5, '#c5cacb', filaZapatos(g, r, ['deporte'], ['#d8343b', '#22355c', '#1c1d22', '#f0eee8', '#3f9c56', '#e2662e', '#7f8b95', '#2d7fc1']))
    // Cajas apiladas detrás del vidrio.
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 4; j++) {
        const c = una(r, ['#d9662c', '#1d2230', '#b7312f', '#e8e3d6'])
        caja2d(g, 3 + j * 79, 362 + i * 38, 77, 36, c)
        caja2d(g, 3 + j * 79, 362 + i * 38, 77, 9, '#ffffff2e')
        caja2d(g, 3 + j * 79, 371 + i * 38, 77, 1.5, '#00000059')
        caja2d(g, 48 + j * 79, 377 + i * 38, 26, 14, '#f4f1e8')
        for (let l = 0; l < 3; l++) caja2d(g, 51 + j * 79, 379.5 + i * 38 + l * 3.6, 18 - l * 3, 1.4, '#3a3d42')
      }
  },
  shoeC(g, r) {
    vidrio(g)
    estante(g, r, 0, 10, A, 250, 4, '#8a6a49', filaZapatos(g, r, ['cordon', 'formal', 'bota'], CUERO))
    estante(g, r, 0, 262, A, 124, 2, '#8a6a49', filaZapatos(g, r, ['deporte', 'formal'], [...VIVO, '#f0eee8']))
    gondola(g, 0, 388, A, 92, '#5a3826')
    aviso(g, r, 24, 402, 120, 56, ['OFERTAS', 'DESDE Bs. 80'], '#f6d33c')
    aviso(g, r, 180, 400, 112, 58, ['DAMA', 'VARÓN · NIÑO'], '#f8f4e4')
  },
  bags(g, r) {
    vidrio(g)
    caja2d(g, 0, 26, A, 4, '#b7bcbb')
    for (let i = 0; i < 5; i++) {
      trazo(g, '#c7ccca', 1.5, [[34 + i * 63, 30], [34 + i * 63, 44]])
      ;(i % 2 ? cartera : mochila)(g, 34 + i * 63, 112, 56, una(r, i % 2 ? CUERO : [...VIVO, '#1c1d22', '#31506f']))
    }
    estante(g, r, 0, 124, A, 250, 3, '#c9b28c', (x, y, w, h, i) => {
      for (let a = x + 34; a < x + w - 20; a += 66 + r() * 5) i === 1 ? mochila(g, a, y, 62, una(r, [...VIVO, '#2b2b2f'])) : cartera(g, a, y, 60, una(r, [...CUERO, '#8f1d2b', '#d8c3a0', '#33716f']))
    })
    gondola(g, 0, 378, A, 102, '#8e2f5b')
    for (let i = 0; i < 5; i++) gorra(g, 34 + i * 62, 378, 46, una(r, [...VIVO, '#1c1d22', '#ece6d9']))
    rotulo(g, 'MOCHILAS · CARTERAS', 160, 430, 21, '#fdeedd', { ancho: 288 })
  },
  kids(g, r) {
    vidrio(g)
    tubo(g, 160, 15, 240)
    const claro = ['#f1a7b8', '#8cc7e3', '#f3d56b', '#9bd19c', '#e8625c', '#f4f0e6', '#7a86cf']
    for (const y of [48, 168]) colgadas(g, r, 6, y, A - 12, 88, { tonos: claro, paso: 44, ancho: 66, tipos: ['polera', 'vestido', 'chompa', 'polera'] })
    estante(g, r, 0, 282, A, 84, 1, '#f0ece1', (x, y, w) => {
      for (let a = x + 4; a < x + w - 34; a += 40) zapato(g, a, y, 34, 'deporte', una(r, claro))
      for (let a = x + 20; a < x + w - 20; a += 62) gorra(g, a, y - 30, 34, una(r, claro))
    })
    gondola(g, 0, 370, A, 110, '#f0c23e')
    for (const [i, c] of ['#d8343b', '#2d7fc1', '#3f9c56', '#8a4fa3', '#e2662e'].entries()) {
      elipse(g, 40 + i * 60, 424, 23, 23, c)
      elipse(g, 33 + i * 60, 416, 7, 5, '#ffffff73')
    }
  },
  hogar(g, r) {
    vidrio(g)
    tubo(g, 160, 14, 250)
    for (let i = 0; i < 6; i++) {
      // Sartenes y cucharones colgados.
      const x = 30 + i * 52
      caja2d(g, x - 2, 26, 4, 34, '#2a2523')
      elipse(g, x, 78, 21, 21, '#7f8587')
      elipse(g, x, 78, 17, 17, '#22262b')
      elipse(g, x - 5, 71, 6, 4, '#ffffff4d')
    }
    estante(g, r, 0, 104, A, 270, 3, '#cbb68f', (x, y, w, h, i) => {
      for (let a = x + 8; a < x + w - 40; ) {
        const b = 38 + r() * 26
        if (a + b > x + w - 4) break
        i === 1 ? cajita(g, r, a, y, b, h * 0.74, una(r, VIVO)) : olla(g, a, y, b, h * (0.4 + r() * 0.2), una(r, ['#b9bcbd', '#b9bcbd', '#b7312f', '#2d5fa8', '#d9b45b']))
        a += b + 11
      }
    })
    for (let i = 0; i < 4; i++) {
      // Baldes y fuentes de plástico en el piso.
      const x = 6 + i * 79, c = una(r, VIVO)
      for (let j = 0; j < 4; j++) {
        forma(g, c, [[x, 384 + j * 14], [x + 72, 384 + j * 14], [x + 64, 470], [x + 8, 470]])
        caja2d(g, x - 2, 383 + j * 14, 76, 5, '#ffffff59')
        caja2d(g, x - 1, 388 + j * 14, 74, 2, '#00000059')
      }
    }
    degradado(g, 0, 440, A, 40, ['#00000000', '#00000080'])
  },
  clothIn(g, r, w, k) {
    const muro = (tonos) => (q, a, h) => {
      pared(q, a, h, '#e3ddd0')
      canto(q, r, 6, 122, a - 12, 150, tonos)
      canto(q, r, 6, 316, a - 12, 190, tonos)
    }
    sala(g, k, w, {
      fondo: 5,
      izq: muro(['#1e2638', '#31506f', '#2b2b2f', '#5f7f95', '#8b98a3', '#7c2230']),
      der: muro(TELA),
      atras(q, a, h) {
        pared(q, a, h, '#b9a487')
        colgadas(q, r, 40, 140, a - 80, 150, { paso: 58, ancho: 104 })
        estante(q, r, 40, 320, a - 80, 190, 3, '#7a5638', (x, y, b, t) => { for (let z = x + 4; z < x + b - 50; z += 60) doblada(q, r, z, y, 52, t * 0.8) })
      },
      piso: '#9a6b46', junta: '#6b472d', luces: 3,
    })
    // Exhibidor circular al centro y un maniquí junto a la entrada.
    elipse(g, 332, 466, 84, 10, '#00000073')
    caja2d(g, 329, 330, 5, 134, '#aeb3b3')
    canto(g, r, 252, 326, 160, 104)
    maniqui(g, r, 562, 474, 330, { arriba: '#7c2230', abajo: '#24314a', tipo: 'casaca' })
  },
  manA(g, r) {
    vidrio(g)
    tubo(g, 160, 13, 230)
    caja2d(g, 0, 420, A, 60, '#8a6f55')
    degradado(g, 0, 420, A, 60, ['#ffffff3b', '#00000059'])
    maniqui(g, r, 62, 440, 372, { arriba: '#25344e', abajo: '#1f2127', tipo: 'casaca' })
    maniqui(g, r, 160, 448, 378, { arriba: '#c3b28f', abajo: '#33507c', tipo: 'chompa', clase: 'rayas', c2: '#7c2230', piel: '#e8dfd0' })
    maniqui(g, r, 260, 440, 370, { arriba: '#8f2b33', abajo: '#2a2c33', tipo: 'camisa', clase: 'cuadros', c2: '#1f2433' })
    aviso(g, r, 96, 398, 50, 30, ['Bs. 120'], '#f6d33c')
    aviso(g, r, 196, 402, 50, 30, ['Bs. 95'], '#f8f4e4')
  },
  manB(g, r) {
    vidrio(g)
    degradado(g, 0, 0, A, 430, ['#7a2c4a5e', '#7a2c4a1f'])
    tubo(g, 160, 13, 230)
    caja2d(g, 0, 424, A, 56, '#e9e4d8')
    degradado(g, 0, 424, A, 56, ['#ffffff66', '#00000040'])
    maniqui(g, r, 60, 440, 356, { arriba: '#c13a58', abajo: '#c13a58', tipo: 'vestido', falda: true, clase: 'flores', c2: '#f7e6d0' })
    maniqui(g, r, 160, 448, 362, { arriba: '#ece6da', abajo: '#1f2430', tipo: 'camisa', falda: true })
    maniqui(g, r, 260, 440, 356, { arriba: '#2f7a74', abajo: '#2f7a74', tipo: 'vestido', falda: true })
    for (let i = 0; i < 4; i++) cartera(g, 34 + i * 84, 470, 34, una(r, CUERO))
  },
  railA(g, r) {
    vidrio(g)
    colgadas(g, r, 0, 28, A, 130, { paso: 52 })
    colgadas(g, r, 0, 196, A, 134, { paso: 50, tonos: ['#1e2638', '#c5492f', '#3f5d49', '#cfc7b5', '#7c2230', '#5f7f95', '#d3a93f'] })
    estante(g, r, 0, 346, A, 134, 2, '#80603f', (x, y, w, h) => { for (let a = x + 3; a < x + w - 44; a += 52) doblada(g, r, a, y - 1, 46, h * 0.78) })
  },
  suits(g, r) {
    vidrio(g)
    tubo(g, 160, 13, 240)
    const oscuro = ['#1b1e28', '#2b2b2f', '#3a4252', '#4d3d34', '#5d6166', '#23314b']
    colgadas(g, r, 0, 34, A, 158, { tipos: ['saco', 'saco', 'camisa'], tonos: oscuro, paso: 72, ancho: 108 })
    maniqui(g, r, 84, 470, 266, { arriba: '#20283a', abajo: '#20283a', tipo: 'saco', cabeza: false })
    maniqui(g, r, 234, 470, 266, { arriba: '#4b4d52', abajo: '#33353a', tipo: 'saco', cabeza: false })
    for (let i = 0; i < 5; i++) trazo(g, una(r, ['#7a2030', '#24427d', '#b8914a']), 7, [[136 + i * 12, 292], [137 + i * 12, 372]])
    caja2d(g, 128, 286, 66, 6, '#8a6a49')
    gondola(g, 126, 402, 70, 72, '#5a3826')
    for (let i = 0; i < 3; i++) doblada(g, r, 129 + i * 22, 402, 20, 24, ['#f4f0e6', '#cddbe6', '#e6d9c4'])
  },
  folded(g, r) {
    vidrio(g)
    estante(g, r, 0, 14, A, 210, 3, '#8f6b45', (x, y, w, h) => { for (let a = x + 4; a < x + w - 58; a += 62) doblada(g, r, a, y, 56, h * 0.84, ['#24395c', '#31506f', '#1e2638', '#5f7f95', '#6d7a86']) })
    caja2d(g, 0, 234, A, 5, '#aeb3b3')
    for (let i = 0; i < 6; i++) {
      trazo(g, '#cfcac0', 2, [[29 + i * 52, 236], [29 + i * 52, 246]])
      pantalon(g, 29 + i * 52, 250, 47, 176, una(r, ['#24395c', '#3b5f8a', '#1e2638', '#6f8fae', '#2b2b2f']))
    }
    gondola(g, 0, 440, A, 40, '#5a3826')
    aviso(g, r, 108, 236, 104, 40, ['JEANS'], '#c03a35', '#fff8e4')
  },
  telas(g, r) {
    vidrio(g)
    // Aguayos tejidos: franjas de color con filetes y rombos.
    const franja = (x, y, w, h) => {
      let a = y
      while (a < y + h) {
        const b = 4 + r() * 13, c = una(r, ['#c4283a', '#e7772d', '#3f9c56', '#2b57a3', '#7d2f86', '#e65d8b', '#1c1d22', '#f0b429'])
        caja2d(g, x, a, w, Math.min(b, y + h - a), c)
        if (b > 11) for (let i = x + 3; i < x + w - 4; i += 9) forma(g, '#f7ead0', [[i, a + b / 2], [i + 3.4, a + b / 2 - 3.6], [i + 6.8, a + b / 2], [i + 3.4, a + b / 2 + 3.6]])
        else caja2d(g, x, a + b * 0.4, w, 1.2, '#f7ead0b0')
        a += b
      }
      degradado(g, x, y, w, h, ['#00000059', '#ffffff29', '#0000001f', '#ffffff1f', '#00000059'], true)
    }
    for (let i = 0; i < 4; i++) {
      caja2d(g, 5 + i * 79, 16, 73, 5, '#8a6a49')
      franja(8 + i * 79, 21, 67, 188 + r() * 20)
    }
    estante(g, r, 0, 236, A, 160, 3, '#7a5638', (x, y, w, h) => {
      for (let a = x + 2; a < x + w - 40; a += 45) {
        franja(a, y - h * 0.82, 41, h * 0.82)
        for (let j = 1; j < 4; j++) caja2d(g, a, y - h * 0.205 * j, 41, 1.6, '#00000080')
      }
    })
    gondola(g, 0, 400, A, 80, '#5a3826')
    for (let i = 0; i < 6; i++) {
      // Ovillos de lana.
      const c = una(r, VIVO), x = 30 + i * 52
      elipse(g, x, 388, 20, 14, c)
      for (let j = -2; j < 3; j++) trazo(g, '#ffffff4d', 1, [[x - 16, 388 + j * 4], [x, 382 + j * 5, x + 16, 390 + j * 3]])
    }
  },
  pharmIn(g, r, w, k) {
    const muro = (q, a, h) => {
      pared(q, a, h, '#f2f3ee', '#2c7a6b')
      estante(q, r, 0, 96, a, 340, 6, '#fbfbf6', (x, y, b, t, i) => (i % 2 ? filaFrascos(q, r) : filaCajas(q, r, ['#f6f5ee', '#f6f5ee', '#5a8fbd', '#d9707f', '#7fae8c', '#f0b429', '#e9e3cf']))(x, y, b, t))
      gondola(q, 0, 440, a, 100, '#dfe5e0')
    }
    sala(g, k, w, {
      fondo: 4.2, izq: muro, der: muro, atras(q, a, h) { muro(q, a, h); caja2d(q, 0, 40, a, 44, '#c02a33'); rotulo(q, 'FARMACIA', a / 2, 63, 32, '#fdfaf0') },
      piso: '#d3cfc3', junta: '#9b9689', luces: 3, sombra: 0.26,
    })
    // Mostrador al frente, con cajitas a la mano y la balanza.
    mostrador(g, r, 170, 322, 330, 158, filaCajas(g, r, ['#f6f5ee', '#5a8fbd', '#d9707f', '#7fae8c', '#e2662e']), '#eef0ec')
    filaCajas(g, r, ['#f0b429', '#d8343b', '#2d7fc1'])(186, 317, 120, 34)
    caja2d(g, 408, 296, 62, 21, '#d6d9d6')
    caja2d(g, 414, 301, 26, 9, '#22352c')
    // Cruz verde.
    caja2d(g, 47, 86, 18, 54, '#1f8a5b')
    caja2d(g, 29, 104, 54, 18, '#1f8a5b')
  },
  pharmA(g, r) {
    vidrio(g)
    tubo(g, 160, 14, 250)
    estante(g, r, 0, 26, A, 340, 6, '#eef1ee', (x, y, w, h, i) => ([1, 4].includes(i) ? filaFrascos(g, r) : filaCajas(g, r, ['#f6f5ee', '#f6f5ee', '#5a8fbd', '#d9707f', '#7fae8c', '#f0b429', '#e9e3cf']))(x, y, w, h))
    gondola(g, 0, 370, A, 110, '#f3f4ef')
    caja2d(g, 28, 386, 22, 74, '#1f8a5b')
    caja2d(g, 2, 412, 74, 22, '#1f8a5b')
    rotulo(g, 'FARMACIA', 196, 412, 34, '#c02a33', { ancho: 210 })
    rotulo(g, 'PERFUMERÍA', 196, 444, 17, '#2c7a6b')
  },
  paper(g, r) {
    vidrio(g)
    tubo(g, 160, 13, 250)
    estante(g, r, 0, 24, A, 168, 3, '#b48a56', filaLibros(g, r))
    estante(g, r, 0, 194, A, 168, 3, '#b48a56', (x, y, w, h, i) => {
      if (i === 0) {
        // Lápices y marcadores en vasos.
        for (let a = x + 10; a < x + w - 24; a += 37) {
          for (let j = 0; j < 7; j++) {
            caja2d(g, a + j * 3.4, y - 36 - r() * 5, 2.6, 26, una(r, VIVO))
          }
          redondo(g, a - 2, y - 19, 28, 19, 3, una(r, ['#d9d6cc', '#2d5fa8', '#c03a35']))
        }
      } else if (i === 1) filaCajas(g, r, VIVO)(x, y, w, h)
      else
        for (let a = x + 3; a < x + w - 40; a += 44) {
          // Cuadernos de frente.
          const c = una(r, VIVO)
          caja2d(g, a, y - 45, 38, 45, c)
          caja2d(g, a, y - 45, 5, 45, '#22222259')
          for (let j = 0; j < 8; j++) caja2d(g, a + 1, y - 42 + j * 5.4, 4, 2, '#e8e8e4')
          caja2d(g, a + 10, y - 34, 22, 11, '#f6f3e6')
          elipse(g, a + 21, y - 12, 7, 6, '#ffffff80')
        }
    })
    gondola(g, 0, 366, A, 114, '#d9812c')
    rotulo(g, 'ÚTILES ESCOLARES', 160, 404, 26, '#fff6dd', { ancho: 290 })
    rotulo(g, 'FOTOCOPIAS · ANILLADOS', 160, 440, 16, '#3a1f14', { ancho: 280 })
  },
  snacks(g, r) {
    vidrio(g)
    // Heladera de bebidas y, al lado, estantes de galletas y cajones.
    redondo(g, 6, 40, 142, 428, 5, '#b8242c')
    caja2d(g, 14, 48, 126, 46, '#f3efe2')
    rotulo(g, 'BEBIDAS', 77, 71, 24, '#b8242c')
    caja2d(g, 16, 102, 122, 336, '#17222c')
    resplandor(g, 77, 200, 90, 180, '#cfe8f073')
    for (let i = 0; i < 5; i++) {
      const y = 164 + i * 65
      for (let j = 0; j < 7; j++) botella(g, 19 + j * 17, y, 52, una(r, ['#4b2413', '#7a3d17', '#c9551f', '#2f6b38', '#d9e2e0', '#4b2413']), una(r, ['#c9322f', '#f2ecdc', '#f0b429', '#2d7fc1']))
      caja2d(g, 16, y, 122, 3, '#dfe6e6')
    }
    caja2d(g, 24, 104, 5, 330, '#ffffff40')
    caja2d(g, 128, 230, 6, 70, '#dcdfdd')
    estante(g, r, 156, 30, 164, 250, 5, '#c79f63', filaCajas(g, r, ['#d8343b', '#f0b429', '#7a4420', '#2d7fc1', '#e2662e', '#f4e7c4']))
    for (let i = 0; i < 4; i++) {
      // Cajones de cerveza.
      const y = 300 + i * 45, c = i % 2 ? '#c9a52c' : '#a8242b'
      redondo(g, 162, y, 150, 43, 3, c)
      for (let j = 0; j < 5; j++) caja2d(g, 169 + j * 28.5, y + 6, 23, 15, '#1d1512')
      for (let j = 0; j < 5; j++) caja2d(g, 176 + j * 28.5, y + 5, 9, 9, '#7a3d17')
      caja2d(g, 162, y + 24, 150, 2, '#00000052')
      rotulo(g, 'HUARI', 237, y + 33, 13, '#fbf3dc')
    }
  },
  dinerIn(g, r, w, k) {
    const muro = (q, a, h) => {
      pared(q, a, h, '#e8d3b2', '#7c3b2a')
      caja2d(q, 0, 330, a, 210, '#a4573a')
      caja2d(q, 0, 326, a, 7, '#e9dcc0')
      for (let x = 60; x < a - 100; x += 230) marco(q, r, x, 150, 118, 92, '#5a3423')
    }
    sala(g, k, w, {
      fondo: 5.6, izq: muro, der: muro,
      atras(q, a, h) {
        pared(q, a, h, '#c9824f')
        caja2d(q, 20, 110, a - 40, 120, '#2a2320')
        rotulo(q, 'HELADOS · JUGOS', a / 2, 140, 30, '#f6e4bd', { ancho: a - 70 })
        for (let i = 0; i < 4; i++) caja2d(q, 50, 166 + i * 14, a * 0.36, 5, '#f6e4bdb0'), caja2d(q, a * 0.6, 166 + i * 14, a * 0.18, 5, '#f0b429b0')
        mostrador(q, r, 20, 330, a - 40, 200, (x, y, b) => { for (let z = x + 14; z < x + b - 20; z += 32) elipse(q, z, y - 9, 13, 9, una(r, ['#f3e2c0', '#e58ea0', '#7a4420', '#b9d69a'])) })
      },
      piso: '#d9c39c', junta: '#8a5a3a',
    })
    for (const [x, y, s] of [[60, 470, 118], [256, 470, 118], [132, 400, 78], [212, 402, 78]]) silla(g, x, y, s, '#8a2b22')
    caja2d(g, 108, 388, 100, 6, '#f1e8d4')
    caja2d(g, 108, 393, 100, 5, '#8a6a49')
    caja2d(g, 154, 398, 7, 70, '#2a2422')
    elipse(g, 158, 470, 34, 6, '#2a2422')
    caja2d(g, 132, 368, 10, 20, '#c9322f')
    caja2d(g, 148, 372, 10, 16, '#f0b429')
  },
  deskIn(g, r, w, k) {
    const muro = (q, a, h) => {
      pared(q, a, h, '#dcd8cb', '#6b665c')
      for (let x = 70; x < a - 100; x += 240) {
        caja2d(q, x, 140, 110, 150, '#fbf9f0')
        caja2d(q, x, 140, 110, 34, una(r, ['#2d5fa8', '#c03a35', '#2c7a6b']))
        for (let i = 0; i < 6; i++) caja2d(q, x + 12, 190 + i * 14, 60 + r() * 26, 4, '#8b9298')
      }
    }
    sala(g, k, w, {
      fondo: 5.2, izq: muro, der: muro,
      atras(q, a, h) {
        pared(q, a, h, '#c6c9c4', '#6b665c')
        caja2d(q, 30, 150, 120, 150, '#8fa6b0')
        caja2d(q, a - 130, 130, 92, 390, '#7a5638')
      },
      piso: '#c9c3b4', junta: '#8f897b',
    })
    // Escritorio con papeles, monitor y silla de espera.
    silla(g, 262, 474, 118, '#2c3f63')
    caja2d(g, 60, 346, 158, 9, '#b58a5a')
    degradado(g, 66, 355, 146, 104, ['#8a5f3a', '#5a3b24'])
    caja2d(g, 72, 366, 56, 80, '#00000033')
    caja2d(g, 90, 296, 58, 40, '#1d2025')
    caja2d(g, 94, 300, 50, 31, '#7fa7bd')
    caja2d(g, 113, 336, 12, 10, '#1d2025')
    for (let i = 0; i < 4; i++) caja2d(g, 168 + i, 342 - i * 3, 38, 3, i % 2 ? '#f6f3e8' : '#d9d3c2')
  },
  lobby(g, r, w, k) {
    const muro = (q, a, h) => {
      pared(q, a, h, '#d5c8ad', '#54402f')
      caja2d(q, 0, 300, a, 240, '#8d6a4c')
      for (let x = 0; x < a; x += 92) degradado(q, x, 312, 84, 210, ['#ffffff24', '#0000002e'])
      caja2d(q, 0, 296, a, 6, '#e7d9b8')
      for (let y = 210; y < 300; y += 42) for (let x = 40; x < 260; x += 46) caja2d(q, x, y - 60, 38, 32, '#b8bcb8'), caja2d(q, x + 6, y - 50, 24, 3, '#3a3d42')
    }
    sala(g, k, w, {
      fondo: 6.2, izq: muro, der: muro,
      atras(q, a, h) {
        // Escalera al fondo, vista de frente.
        pared(q, a, h, '#a3937a')
        for (let i = 0; i < 12; i++) {
          caja2d(q, 60, 522 - i * 32, a - 120, 32, '#6f6253')
          caja2d(q, 60, 522 - i * 32, a - 120, 9, '#d6c9b0')
        }
        for (const x of [52, a - 60]) caja2d(q, x, 60, 8, 470, '#2b2320')
        degradado(q, 0, 0, a, 200, ['#120d0ae6', '#120d0a00'])
      },
      piso: '#8f3f33', junta: '#4f211b', luces: 3, sombra: 0.55,
    })
    redondo(g, 206, 120, 74, 56, 2, '#d9b45b')
    redondo(g, 210, 124, 66, 48, 1, '#2a2320')
    for (let i = 0; i < 4; i++) caja2d(g, 217, 131 + i * 10, 40 - (i % 2) * 9, 3.4, '#ead9a4')
  },
  gallery(g, r, w, k) {
    // Pasaje comercial: puestos a ambos lados y el patio iluminado al fondo.
    const muro = (q, a, h) => {
      pared(q, a, h, '#d9cfba', '#4a3b30')
      for (let i = 0; i < 4; i++) {
        const x = 16 + i * (a / 4), b = a / 4 - 28
        caja2d(q, x, 128, b, 412, '#241d1a')
        caja2d(q, x, 96, b, 40, una(r, ['#2d5fa8', '#8f1d2b', '#2c7a6b', '#d9812c']))
        rotulo(q, una(r, ['BAZAR', 'CELULARES', 'ROPA', 'TELAS', 'CALZADOS']), x + b / 2, 117, 25, '#fdf6e2', { ancho: b - 20 })
        if (i % 2) canto(q, r, x + 6, 176, b - 12, 150)
        else estante(q, r, x + 4, 146, b - 8, 220, 4, '#c79f63', filaCajas(q, r, VIVO))
        gondola(q, x, 390, b, 150, '#8a6a49')
      }
    }
    sala(g, k, w, {
      fondo: 9, izq: muro, der: muro,
      atras(q, a, h) {
        pared(q, a, h, '#efe9d8')
        degradado(q, 60, 60, a - 120, 480, ['#dfe9ea', '#f8f3e2'])
        resplandor(q, a / 2, 260, 240, 260, '#fff6dc80')
      },
      piso: '#b7a88d', junta: '#77684f', luces: 5, sombra: 0.35,
    })
  },
  shutA(g, r) {
    cortinaMetalica(g, r, A, B, '#dedcd6', { uso: 0.55 })
    for (const x of [92, 228]) redondo(g, x - 15, 452, 30, 9, 3, '#4e4c49')
    redondo(g, 146, 300, 28, 12, 3, '#6e6b66')
    elipse(g, 160, 306, 3, 3, '#1c1b1a')
  },
  shutB(g, r) {
    cortinaMetalica(g, r, A, B, '#d6d3cb', { uso: 1.6, alto: 19 })
    // Restos de afiches arrancados, una firma con aerosol y el candado.
    for (let i = 0; i < 9; i++) {
      const x = r() * 260, y = 120 + r() * 210, w = 24 + r() * 42, h = 22 + r() * 48
      forma(g, una(r, ['#f3efe2c9', '#e6dcc2b8', '#cfdbe2b8']), [[x, y], [x + w * 0.7, y - 3], [x + w, y + h * 0.3], [x + w * 0.8, y + h], [x + w * 0.3, y + h * 0.8], [x - 3, y + h * 0.9]])
      if (i % 2) for (let j = 0; j < 4; j++) caja2d(g, x + 5, y + 8 + j * 7, w * 0.5, 2, '#33333980')
    }
    g.globalAlpha = 0.72
    trazo(g, '#26345c', 5, [[62, 262], [84, 206, 100, 262], [112, 226], [126, 212, 132, 262], [150, 214, 170, 258], [188, 206], [196, 262, 236, 236]])
    trazo(g, '#26345c', 3, [[60, 280], [150, 270, 240, 282]])
    g.globalAlpha = 1
    for (let y = 0; y < B; y += 19) caja2d(g, 0, y, A, 2, '#00000066')
    redondo(g, 144, 448, 32, 10, 3, '#3e3c3a')
  },
  shutC(g, r) {
    // Persiana de tablillas con puerta de escape recortada.
    cortinaMetalica(g, r, A, B, '#d9d5cd', { uso: 1, alto: 10 })
    g.strokeStyle = '#00000099'
    g.lineWidth = 3
    g.strokeRect(172, 190, 104, 284)
    g.strokeStyle = '#ffffff4d'
    g.lineWidth = 1.4
    g.strokeRect(175, 193, 98, 278)
    for (const y of [214, 330, 440]) redondo(g, 168, y, 9, 20, 2, '#57534e')
    redondo(g, 252, 326, 15, 24, 2, '#57534e')
    elipse(g, 259, 334, 3, 3, '#15141480')
  },
  doorWood(g, r) {
    // Puerta de dos hojas con tableros en relieve y montante de vidrio.
    const veta = (x, y, w, h, c) => {
      caja2d(g, x, y, w, h, c)
      for (let i = 0; i < w * 0.8; i++) {
        const a = x + r() * w
        caja2d(g, a, y, 0.5 + r() * 1.6, h, una(r, ['#00000017', '#00000024', '#ffffff14', '#5a2c1024']))
      }
    }
    veta(0, 0, A, B, '#c89b72')
    degradado(g, 0, 0, 22, B, ['#00000080', '#00000000', '#0000004d'], true)
    degradado(g, A - 22, 0, 22, B, ['#0000004d', '#00000000', '#00000080'], true)
    caja2d(g, 22, 16, 276, 84, '#222c38')
    for (let i = 0; i < 4; i++) {
      forma(g, '#dfeaf02e', [[30 + i * 69, 94], [54 + i * 69, 22], [70 + i * 69, 22], [46 + i * 69, 94]])
      veta(20 + i * 69, 14, 7, 88, '#b98a60')
    }
    veta(16, 98, 288, 14, '#b98a60')
    caja2d(g, 16, 110, 288, 3, '#00000080')
    const tablero = (x, y, w, h) => {
      caja2d(g, x, y, w, h, '#00000080')
      veta(x + 3, y + 3, w - 4, h - 4, '#bd8d62')
      degradado(g, x + 3, y + 3, 6, h - 6, ['#0000006b', '#00000000'], true)
      degradado(g, x + 3, y + 3, w - 6, 6, ['#00000073', '#00000000'])
      caja2d(g, x + 11, y + 11, w - 22, h - 22, '#00000047')
      veta(x + 12, y + 12, w - 25, h - 25, '#d3a67c')
      caja2d(g, x + 12, y + 12, w - 25, 2, '#ffffff59')
      caja2d(g, x + 12, y + 12, 2, h - 25, '#ffffff40')
    }
    for (const x of [28, 164]) {
      tablero(x, 126, 128, 92)
      tablero(x, 230, 128, 124)
      tablero(x, 366, 128, 86)
    }
    caja2d(g, 157, 112, 6, 368, '#00000073')
    caja2d(g, 158, 112, 1.5, 368, '#ffffff4d')
    for (const [x, y] of [[146, 292], [174, 292]]) {
      elipse(g, x, y, 7, 7, '#7a5a26')
      elipse(g, x - 1, y - 1, 5, 5, '#d9b45b')
      elipse(g, x - 2, y - 3, 2, 1.6, '#fff3c9')
    }
    caja2d(g, 166, 312, 12, 18, '#c79f4a')
    degradado(g, 0, 430, A, 50, ['#2a1a1000', '#2a1a1099'])
  },
  garage(g, r) {
    // Portón de plancha con tubos soldados, mirilla y aviso de no estacionar.
    caja2d(g, 0, 0, A, B, '#d8d9d6')
    for (let x = 0; x < A; x += 160) {
      for (let i = 0; i < 5; i++) degradado(g, x + i * 32, 0, 32, B, ['#00000038', '#ffffff40', '#00000008', '#0000001f'], true)
      for (const y of [4, 158, 312, 466]) {
        caja2d(g, x, y, 160, 11, '#c4c5c1')
        caja2d(g, x, y, 160, 2, '#ffffff94')
        caja2d(g, x, y + 11, 160, 4, '#00000059')
      }
      caja2d(g, x, 0, 9, B, '#c4c5c1')
      caja2d(g, x + 9, 0, 3, B, '#0000004d')
    }
    caja2d(g, 157, 0, 6, B, '#00000099')
    for (let i = 0; i < 60; i++) degradado(g, r() * A, r() * B, 1 + r() * 4, 20 + r() * 80, [una(r, ['#6b3a1c73', '#3a2c2147']), '#00000000'])
    redondo(g, 140, 250, 16, 30, 2, '#4a4a48')
    elipse(g, 148, 260, 3, 3, '#111')
    elipse(g, 78, 226, 40, 40, '#f8f5ec')
    g.strokeStyle = '#c0272d'
    g.lineWidth = 9
    g.beginPath()
    g.arc(78, 226, 34, 0, 7)
    g.stroke()
    rotulo(g, 'E', 78, 228, 48, '#17181c')
    trazo(g, '#c0272d', 8, [[55, 203], [101, 249]])
    rotulo(g, 'GARAJE', 240, 226, 32, '#26355e', { ancho: 130 })
    degradado(g, 0, 400, A, 80, ['#3a2c2100', '#3a2c2199'])
  },
  plasterA: (g, r, w) => revoque(g, r, w, B, false),
  plasterB: (g, r, w) => revoque(g, r, w, B, true),
  piedra(g, r, w) {
    // Sillares de granito gris: canto labrado y cara picada.
    caja2d(g, 0, 0, w, 160, '#6d675f')
    for (let j = 0; j < 2; j++)
      for (let x = j ? -60 : 0; x < w; ) {
        const b = 92 + r() * 58, y = j * 80, c = una(r, ['#b3aca0', '#a8a196', '#bab2a4', '#9f998f'])
        caja2d(g, x + 1.5, y + 1.5, b - 3, 77, c)
        g.save()
        g.beginPath()
        g.rect(x + 1.5, y + 1.5, b - 3, 77)
        g.clip()
        grano(g, r, x, y, b, 80, 560, ['#ffffff3d', '#3d383240', '#5e564c40', '#d9cfbd52', '#2b272357'], 2.4)
        for (let i = 0; i < 26; i++) trazo(g, una(r, ['#0000002b', '#ffffff2b']), 1.3, [[x + r() * b, y + r() * 80], [x + r() * b, y + r() * 80]].map((p, q, a) => (q ? [a[0][0] + 5, a[0][1] + 7] : p)))
        g.restore()
        caja2d(g, x + 1.5, y + 1.5, b - 3, 3, '#ffffff59')
        caja2d(g, x + 1.5, y + 1.5, 3, 77, '#ffffff33')
        caja2d(g, x + 1.5, y + 74, b - 3, 4.5, '#0000004d')
        x += b
      }
    degradado(g, 0, 90, w, 70, ['#2a231c00', '#2a231c80'])
  },
  azulejo(g, r, w) {
    caja2d(g, 0, 0, w, 160, '#9a958b')
    for (let y = 0; y < 160; y += 40)
      for (let x = 0; x < w; x += 40) {
        caja2d(g, x + 1, y + 1, 38, 38, una(r, ['#e6e4de', '#dfddd6', '#e9e7e0', '#d9d6ce']))
        forma(g, '#ffffff73', [[x + 3, y + 34], [x + 3, y + 3], [x + 30, y + 3]])
        caja2d(g, x + 1, y + 36, 38, 3, '#0000001f')
      }
    degradado(g, 0, 100, w, 60, ['#2a231c00', '#2a231c66'])
  },
  madera(g, r, w) {
    caja2d(g, 0, 0, w, 160, '#d1ab84')
    for (let i = 0; i < 260; i++) caja2d(g, r() * w, 0, 0.6 + r() * 2, 160, una(r, ['#0000001f', '#5a2c1033', '#ffffff1f']))
    for (let i = 0; i < 60; i++) caja2d(g, r() * w, r() * 160, 0.8, 10 + r() * 40, '#3b1f1040')
  },
  metal(g, r, w) {
    caja2d(g, 0, 0, w, 160, '#d3d5d3')
    for (let i = 0; i < 160; i++) caja2d(g, 0, r() * 160, w, 0.6, una(r, ['#ffffff33', '#0000001c']))
    degradado(g, 0, 0, w, 160, ['#ffffff33', '#0000001f'])
  },
  liso(g, r, w) {
    caja2d(g, 0, 0, w, 160, '#f4f2ee')
    grano(g, r, 0, 0, w, 160, 420, ['#ffffff66', '#0000000f'], 2)
  },
  rollo(g, r, w) {
    // Caja del rollo de la cortina.
    degradado(g, 0, 0, w, 160, ['#8d8a84', '#e2dfd8', '#c9c5bc', '#7d7972'])
    for (let y = 12; y < 160; y += 20) caja2d(g, 0, y, w, 2, '#00000033')
    for (let i = 0; i < 40; i++) degradado(g, r() * w, r() * 100, 2 + r() * 5, 30 + r() * 50, ['#5b341c59', '#00000000'])
    caja2d(g, 0, 150, w, 10, '#00000066')
  },
}
Object.assign(pinta, masCuadros({ sala, pared, canto, colgadas, doblada, estante, gondola, vidrio, mostrador, clavijero, filaCelulares }))
const hojas = [
  ['#f7f3e4', '#1c2d5a', ['VENTA DE', 'CELULARES'], '#c0272d'],
  ['#f0c22c', '#1d1a18', ['OFERTA'], '#c0272d'],
  ['#d4312f', '#fdf5e0', ['LIQUIDACIÓN', 'TOTAL'], '#f6d33c'],
  ['#f8f6ee', '#1f2226', ['ALQUILER', 'TIENDA'], '#1f2226'],
  ['#2b66ad', '#fbf8ec', ['SERVICIO', 'TÉCNICO'], '#f6d33c'],
  ['#fbf4d8', '#7d1f3f', ['GRAN', 'BAILE'], '#2c7a6b'],
  ['#e8efe9', '#22563e', ['CURSOS', 'INGLÉS'], '#c0272d'],
  ['#26262b', '#f4efdf', ['FERIA'], '#e2662e'],
  ['#f6f1e6', '#24427d', ['ANTICRÉTICO'], '#c0272d'],
  ['#8a2f6b', '#fdf1da', ['MODA'], '#f0b429'],
]
function afiche(g, r, i) {
  const [fondo, tinta, texto, viva] = hojas[i]
  caja2d(g, 0, 0, 110, 160, fondo)
  caja2d(g, 7, 7, 96, 4, viva)
  texto.forEach((s, j) => rotulo(g, s, 55, 28 + j * 23, 23, tinta, { ancho: 96 }))
  const y = 28 + texto.length * 23 - 6
  if (i % 3 === 0) for (let j = 0; j < 3; j++) celular(g, r, 14 + j * 30, y + 52, 46)
  else if (i % 3 === 1) {
    for (let j = 0; j < 12; j++) forma(g, viva, [[55, y + 34], [55 + 46 * Math.cos(j * 0.524), y + 34 + 30 * Math.sin(j * 0.524)], [55 + 46 * Math.cos(j * 0.524 + 0.24), y + 34 + 30 * Math.sin(j * 0.524 + 0.24)]])
    elipse(g, 55, y + 34, 21, 15, fondo)
  } else {
    degradado(g, 10, y + 4, 90, 58, [viva, tinta])
    forma(g, fondo, [[10, y + 62], [34, y + 26], [55, y + 46], [78, y + 18], [100, y + 62]])
  }
  for (let j = y + 70; j < 150; j += 8) caja2d(g, 14, j, 50 + r() * 34, 3, tinta + '99')
  // Dobleces, engrudo y una esquina rota.
  caja2d(g, 0, 79, 110, 1.4, '#00000026')
  caja2d(g, 54, 0, 1.4, 160, '#ffffff33')
  degradado(g, 0, 0, 110, 160, ['#ffffff1f', '#5a462a24'])
}

export function pintarGeneros(g, lado) {
  const k = lado / LADO
  g.save()
  g.scale(k, k)
  Object.entries(celdas).forEach(([s, [x, y, w, h]], i) => {
    const r = random(9001 + i * 733)
    g.save()
    g.translate(x, y)
    g.beginPath()
    g.rect(0, 0, w, h)
    g.clip()
    if (s.startsWith('afiche')) afiche(g, r, +s.slice(6))
    else pinta[s](g, r, w, k)
    g.restore()
  })
  g.restore()
}
export { hoja, pinta as cuadros, vidrio, estante, colgadas, doblada, gondola, clavijero, cortinaMetalica, revoque, filaCajas, filaFrascos, filaZapatos }
