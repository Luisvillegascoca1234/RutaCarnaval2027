// Lámina del mercado de la Bolívar, entre Pagador y 6 de Agosto: lo que se ve
// detrás de cada puesto, las cortinas, los muros y los letreros. Son 24
// cuadros de 2,5 × 2,67 m; la quinta fila va en franjas de 5 × 0,67 m para que
// las letras de los letreros conserven su forma.
import { random } from './path'
import {
  TELA, VIVO, una, caja2d, degradado, forma, elipse, trazo, redondo, rotulo, grano, tubo, olla,
  mochila, gorra, botella, dibujoTela, aviso,
} from './bolivarObjetos'
import { cuadros, vidrio, estante, colgadas, doblada, gondola, cortinaMetalica, revoque, filaCajas, filaFrascos } from './bolivarGeneros'

const A = 500, B = 534
export const FRANJA = 32
// Rectángulo de cada cuadro en la lámina: [izquierda, derecha, abajo, arriba].
export function recuadro(id) {
  const m = 0.0006
  if (id >= FRANJA) {
    const n = id - FRANJA, u = (n % 2) / 2, v = 1 - 4 / 6 - Math.floor(n / 2) / 24
    return [u + m, u + 0.5 - m, v - 1 / 24 + m, v - m]
  }
  const u = (id % 4) / 4, v = 1 - (1 + Math.floor(id / 4)) / 6
  return [u + m, u + 0.25 - m, v + m, v + 1 / 6 - m]
}

const fondo = (g, c = ['#1f2731', '#222c37', '#29323c']) => {
  degradado(g, 0, 0, A, B, c)
  degradado(g, 0, 0, A, 150, ['#07090ec0', '#07090e00'])
}
// Medio cuadro con una vitrina de la calle, recortada por sus lados.
function medio(g, r, x, nombre, desde = 47) {
  g.save()
  g.beginPath()
  g.rect(x, 0, A / 2, B)
  g.clip()
  g.translate(x, 0)
  g.scale(B / 480, B / 480)
  g.translate(-desde, 0)
  cuadros[nombre](g, r, 320, 1)
  g.restore()
}
function oso(g, x, y, s, c, claro) {
  g.save()
  g.translate(x, y)
  g.scale(s / 60, s / 60)
  elipse(g, 0, 0, 27, 4, '#00000066')
  for (const k of [-1, 1]) {
    elipse(g, k * 17, -7, 11, 8, c, k * 0.4)
    elipse(g, k * 20, -7, 5, 5, claro)
    elipse(g, k * 21, -29, 7, 13, c, k * -0.5)
    elipse(g, k * 12, -66, 7.5, 7.5, c)
    elipse(g, k * 12, -66, 4, 4, claro)
  }
  elipse(g, 0, -23, 19, 21, c)
  elipse(g, 0, -20, 11, 13, claro + 'b0')
  elipse(g, 0, -53, 17, 15, c)
  elipse(g, -5, -58, 7, 5, '#ffffff2e')
  elipse(g, 0, -48, 8, 6, claro)
  elipse(g, 0, -51, 3, 2.2, '#231a18')
  for (const k of [-1, 1]) elipse(g, k * 6.5, -56, 1.9, 2.2, '#17110f')
  forma(g, una(() => (s * 7.3) % 1, VIVO), [[-10, -38], [0, -34], [10, -38], [10, -30], [0, -34], [-10, -30]])
  g.restore()
}
function muñeca(g, r, x, y, s) {
  g.save()
  g.translate(x, y)
  g.scale(s / 100, s / 100)
  // Caja con ventana de acetato.
  const c = una(r, ['#e65d8b', '#8a4fa3', '#f08ab0', '#4aa7c9'])
  caja2d(g, -25, -100, 53, 103, '#00000059')
  caja2d(g, -27, -102, 54, 102, c)
  caja2d(g, -21, -84, 42, 68, '#f7dbe5')
  rotulo(g, '★ ★', 0, -93, 10, '#fff3c9')
  elipse(g, 0, -66, 11, 13, una(r, ['#e8b84a', '#5a3423', '#2a1c17', '#c25a2c']))
  elipse(g, 0, -66, 7, 8.5, '#f0c8a8')
  forma(g, una(r, VIVO), [[-5, -56], [5, -56], [17, -22], [-17, -22]])
  for (const k of [-1, 1]) caja2d(g, k * 4 - 1.5, -22, 3, 6, '#f0c8a8')
  caja2d(g, -21, -84, 7, 68, '#ffffff52')
  caja2d(g, -22, -11, 44, 5, '#fff3c9')
  g.restore()
}
function pelota(g, x, y, R, c) {
  elipse(g, x, y, R, R, c)
  for (const k of [-0.5, 0.5]) trazo(g, '#ffffffb0', R * 0.16, [[x - R * 0.9, y + k * R], [x, y + k * R * 1.7, x + R * 0.9, y + k * R]])
  elipse(g, x - R * 0.35, y - R * 0.4, R * 0.3, R * 0.2, '#ffffff80')
  elipse(g, x + R * 0.2, y + R * 0.45, R * 0.7, R * 0.45, '#00000024')
}
// Bolsa de fideo, azúcar o detergente parada en el estante.
function bolsita(g, r, x, y, w, h, c) {
  forma(g, c, [[x + 1, y], [x - 1, y - h * 0.5, x + 2, y - h * 0.9], [x, y - h], [x + w, y - h], [x + w - 2, y - h * 0.9], [x + w + 1, y - h * 0.5, x + w - 1, y]])
  caja2d(g, x, y - h, w, h * 0.09, '#ffffff66')
  elipse(g, x + w / 2, y - h * 0.5, w * 0.36, h * 0.2, una(r, ['#fbf3dc', '#f6d33c', '#d8343b', '#2d5fa8']))
  caja2d(g, x + w * 0.26, y - h * 0.53, w * 0.48, h * 0.07, '#22252b8c')
  degradado(g, x, y - h, w, h, ['#ffffff4d', '#00000000', '#00000040'], true)
}
const filaBolsas = (g, r, tonos = VIVO) => (x, y, w, h) => {
  for (let a = x; a < x + w - 30; ) {
    const c = una(r, tonos), b = 24 + r() * 10, n = 2 + Math.floor(r() * 3), t = h * (0.62 + r() * 0.2)
    for (let i = 0; i < n && a < x + w - b; i++, a += b + 1) bolsita(g, r, a, y, b, t, c)
    a += 3
  }
}
// Costal abierto con el borde doblado y su grano en montón.
function costal(g, r, x, y, w, h, grano1, tela = '#e4dcc4') {
  elipse(g, x + w / 2, y, w * 0.52, 6, '#00000073')
  forma(g, tela, [[x + 4, y], [x - 5, y - h * 0.5, x + 2, y - h + 12], [x + w - 2, y - h + 12], [x + w + 5, y - h * 0.5, x + w - 4, y]])
  degradado(g, x, y - h + 12, w, h - 12, ['#00000052', '#ffffff2b', '#00000000', '#0000005e'], true)
  for (let i = 0; i < 9; i++) caja2d(g, x + 3 + (i * (w - 6)) / 9, y - h + 14, 0.8, h - 16, '#6b5b3a3d')
  redondo(g, x - 3, y - h + 2, w + 6, 15, 7, tela)
  caja2d(g, x - 1, y - h + 14, w + 2, 3, '#00000040')
  elipse(g, x + w / 2, y - h + 4, w * 0.46, 8, '#3a2c1c')
  forma(g, grano1, [[x + 5, y - h + 5], [x + w * 0.3, y - h - 16, x + w * 0.52, y - h - 17], [x + w * 0.75, y - h - 15, x + w - 5, y - h + 5], [x + w / 2, y - h + 12, x + 5, y - h + 5]])
  for (let i = 0; i < 90; i++) {
    const a = r() * 2 - 1, b = r()
    elipse(g, x + w / 2 + a * w * 0.4 * (1 - b * 0.7), y - h + 5 - b * 17, 1.6, 1.1, una(r, ['#ffffff66', '#0000003d', '#ffffff33']))
  }
}
// Cobija doblada en su bolsa de plástico con cierre.
function cobija(g, r, x, y, w, h) {
  const c = una(r, ['#8f2b46', '#2d4f86', '#c47a3a', '#3f6d59', '#6b3a78', '#b9394a', '#d9a7b5', '#5b88a8']), c2 = una(r, ['#f3e3c8', '#f0b429', '#e8a5b8', '#1c2433'])
  redondo(g, x + 2, y - h + 3, w, h, 7, '#00000066')
  redondo(g, x, y - h, w, h, 7, c)
  g.save()
  g.clip()
  dibujoTela(g, r, x, y - h, w, h, una(r, ['flores', 'cuadros', 'rayas']), c2)
  for (let i = 1; i < 4; i++) caja2d(g, x, y - (h * i) / 4, w, 2, '#00000052')
  forma(g, '#ffffff5e', [[x + w * 0.12, y - h], [x + w * 0.3, y - h], [x + w * 0.16, y], [x, y]])
  forma(g, '#ffffff30', [[x + w * 0.62, y - h], [x + w * 0.7, y - h], [x + w * 0.58, y], [x + w * 0.5, y]])
  g.restore()
  redondo(g, x, y - h, w, h, 7, null, '#ffffff8c')
  caja2d(g, x + w * 0.33, y - h * 0.62, w * 0.3, h * 0.3, '#f7f2df')
  caja2d(g, x + w * 0.36, y - h * 0.54, w * 0.24, 3, '#b3202a')
}
function pollera(g, r, x, y, w, h, c, c2) {
  trazo(g, '#aeb3b3', 2, [[x, y - 14], [x, y]])
  forma(g, c, [[x - w * 0.27, y], [x + w * 0.27, y], [x + w * 0.52, y + h], [x, y + h + 8, x - w * 0.52, y + h]])
  for (let i = -5; i <= 5; i++) {
    const a = x + i * w * 0.05, b = x + i * w * 0.095
    forma(g, i % 2 ? '#00000047' : '#ffffff24', [[a, y + 6], [b, y + h + 3], [b + w * 0.05, y + h + 3]])
  }
  for (const t of [0.56, 0.72, 0.88]) trazo(g, c2, 3.4, [[x - w * (0.27 + 0.25 * t), y + h * t], [x, y + h * t + 8, x + w * (0.27 + 0.25 * t), y + h * t]])
  caja2d(g, x - w * 0.28, y - 3, w * 0.56, 8, '#1c1a1f')
}

const goma = ['#d8343b', '#2d7fc1', '#3f9c56', '#f0b429', '#e65d8b', '#1fa3a3', '#ece6d9']
const cuadro = {
  0(g, r) {
    fondo(g, ['#2a2230', '#2c2733', '#332b33'])
    tubo(g, 250, 14, 380)
    const pelo = [['#b9814c', '#efd9b4'], ['#efe6d4', '#f7c6d0'], ['#7a4a2c', '#d9b588'], ['#e58aa6', '#fbe0e6'], ['#8fb9cf', '#eaf4f6'], ['#d9a04a', '#fbecc4']]
    estante(g, r, 0, 24, A, 392, 3, '#cfc9ba', (x, y, w, h, i) => {
      if (i === 1) for (let a = x + 32; a < x + w - 20; a += 61) muñeca(g, r, a, y, h * 0.92)
      else for (let a = x + 32; a < x + w - 24; a += 53 + r() * 10) oso(g, a, y, (i ? 84 : 78) + r() * 14, ...una(r, pelo))
    })
    gondola(g, 0, 420, A, 114, '#5b88a8')
    for (let i = 0; i < 8; i++) pelota(g, 34 + i * 62, 452 + (i % 2) * 12, 27, goma[i % 7])
    for (let y = 424; y < 534; y += 15) for (let x = -30; x < A; x += 15) trazo(g, '#e9e6da70', 0.9, [[x, y], [x + 15, y + 15]]), trazo(g, '#e9e6da70', 0.9, [[x + 15, y], [x, y + 15]])
  },
  1(g, r) {
    fondo(g)
    tubo(g, 250, 12, 380)
    // Tablero con herramienta colgada y, abajo, focos, candados y pintura.
    caja2d(g, 0, 26, A, 236, '#9c8a68')
    for (let a = 8; a < A; a += 14) for (let b = 34; b < 260; b += 14) caja2d(g, a, b, 2, 2, '#5b4c33')
    for (let i = 0; i < 11; i++) {
      const x = 24 + i * 45, y = 42, k = i % 5, c = una(r, goma)
      if (k === 0) { caja2d(g, x - 3, y + 18, 7, 74, '#b98a52'); redondo(g, x - 18, y + 4, 38, 17, 3, '#6d7378'); caja2d(g, x - 18, y + 6, 38, 3, '#ffffff66') }
      else if (k === 1) { for (const s of [-1, 1]) trazo(g, c, 7, [[x, y + 34], [x + s * 13, y + 62, x + s * 8, y + 96]]); redondo(g, x - 8, y, 16, 36, 6, '#7f878b'); caja2d(g, x - 0.7, y, 1.6, 26, '#22252b') }
      else if (k === 2) { caja2d(g, x - 2, y, 4.5, 52, '#a9b0b3'); redondo(g, x - 7, y + 50, 14, 42, 5, c); caja2d(g, x - 4, y + 54, 3, 34, '#ffffff66') }
      else if (k === 3) { redondo(g, x - 16, y, 32, 24, 5, '#8d9599'); caja2d(g, x - 4, y + 20, 9, 66, '#8d9599'); redondo(g, x - 13, y + 78, 27, 20, 9, '#8d9599'); elipse(g, x, y + 88, 6, 5, '#3a3327'); elipse(g, x, y + 6, 8, 7, '#3a3327') }
      else { trazo(g, '#c9cdca', 3, [[x - 14, y + 4], [x + 15, y + 92]]); caja2d(g, x - 17, y, 31, 4, c); for (let j = 0; j < 9; j++) caja2d(g, x - 12 + j * 3, y + 10 + j * 9, 7, 1.4, '#6d7378') }
    }
    for (let i = 0; i < 9; i++) {
      const x = 28 + i * 56, c = una(r, ['#2f7d45', '#e2662e', '#22252b', '#f0b429', '#2d7fc1'])
      for (const R of [24, 19, 14]) { g.strokeStyle = c; g.lineWidth = 4.4; g.beginPath(); g.arc(x, 208, R, 0, 6.3); g.stroke(); g.strokeStyle = '#ffffff4a'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, 208, R + 1, 3.4, 5.4); g.stroke() }
      caja2d(g, x - 5, 180, 10, 16, '#f3ecd6')
    }
    estante(g, r, 0, 268, A, 266, 3, '#8a6a49', (x, y, w, h, i) => {
      if (i === 2) for (let a = x + 4; a < x + w - 44; a += 50) {
        const c = una(r, ['#e9e4d8', '#2d7fc1', '#c03a35', '#3f9c56'])
        olla(g, a, y, 42, h * 0.66, '#b9bcbd'); caja2d(g, a, y - h * 0.5, 42, h * 0.34, c); caja2d(g, a + 6, y - h * 0.4, 30, h * 0.12, '#f7f2df')
      } else filaCajas(g, r, ['#f0b429', '#d8343b', '#e9e4d8', '#2d5fa8', '#e2662e'])(x, y, w, h)
    })
  },
  2(g, r) {
    fondo(g)
    tubo(g, 250, 12, 380)
    for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) {
      const x = 30 + i * 55 - (j % 2) * 6, y = 70 + j * 56
      gorra(g, x, y, 47, una(r, [...VIVO, '#1c1d22', '#ece6d9', '#24395c', '#7c2230']))
      if (!i) trazo(g, '#aeb3b3', 1.6, [[0, y - 40], [A, y - 40]])
    }
    estante(g, r, 0, 262, A, 170, 2, '#cbb68f', (x, y, w, h, i) => {
      for (let a = x + 36; a < x + w - 24; a += 70) mochila(g, a, y, i ? 66 : 60, una(r, [...VIVO, '#2b2b2f', '#31506f']))
    })
    gondola(g, 0, 436, A, 98, '#3b5f8a')
    for (let i = 0; i < 6; i++) {
      // Guantes, medias y bufandas en atados.
      const x = 14 + i * 82, c = una(r, TELA)
      doblada(g, r, x, 484, 66, 44, [c, una(r, VIVO), c])
      caja2d(g, x + 26, 440, 12, 44, '#f4f0e2b0')
    }
  },
  3(g, r) {
    fondo(g, ['#28313a', '#2b353e', '#313a42'])
    tubo(g, 250, 13, 400)
    estante(g, r, 0, 26, A, 372, 6, '#e9ece8', (x, y, w, h, i) => (i % 2 ? filaFrascos(g, r) : filaCajas(g, r, ['#f6f5ee', '#5a8fbd', '#d9707f', '#7fae8c', '#f6f5ee', '#f0b429', '#e65d8b']))(x, y, w, h))
    gondola(g, 0, 402, A, 132, '#eceee9')
    for (let i = 0; i < 14; i++) {
      // Champús y cremas sobre el mostrador.
      const x = 14 + i * 35, c = una(r, ['#e65d8b', '#1fa3a3', '#8a4fa3', '#f3f0e6', '#2d7fc1', '#7fae3b'])
      redondo(g, x, 356, 22, 46, 6, c); caja2d(g, x + 5, 345, 12, 13, '#f3f0e6'); caja2d(g, x + 3, 372, 16, 16, '#ffffffc0'); caja2d(g, x + 3, 360, 3, 38, '#ffffff66')
    }
    caja2d(g, 238, 424, 24, 82, '#1f8a5b')
    caja2d(g, 209, 453, 82, 24, '#1f8a5b')
  },
  4(g, r) {
    cortinaMetalica(g, r, A, B, '#cdbfa6', { alto: 17, uso: 0.8 })
    for (const x of [0, A - 11]) degradado(g, x, 0, 11, B, ['#5b5144', '#b8ab94', '#5b5144'], true)
    redondo(g, 226, 330, 48, 15, 3, '#4a443c')
    caja2d(g, 240, 334, 20, 6, '#14110f')
    caja2d(g, 0, B - 15, A, 15, '#6a5e4e')
    for (const x of [96, 392]) redondo(g, x, B - 24, 24, 15, 3, '#47413a')
  },
  5(g, r) {
    // Muro de cristal verde: cada paño refleja un cielo distinto.
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
      const x = i * 100, y = j * 178, t = r()
      degradado(g, x, y, 100, 178, [['#3c7a72', '#2a5a58'], ['#4d8a84', '#24504e'], ['#2f6a64', '#1f4646']][Math.floor(t * 3)])
      forma(g, '#cfeae41f', [[x + 12 + t * 30, y], [x + 46 + t * 30, y], [x + 10 + t * 20, y + 178], [x - 10, y + 178]])
      if (t > 0.62) degradado(g, x + 8, y + 30, 84, 148, ['#0c1f1f00', '#0c1f1f80'])
      caja2d(g, x, y, 5, 178, '#8fa39c')
      caja2d(g, x + 5, y, 2, 178, '#12292b')
      caja2d(g, x, y, 100, 5, '#8fa39c')
      caja2d(g, x, y + 5, 100, 2, '#12292b')
    }
  },
  6(g, r) {
    ladrillo(g, r, ['#c27153', '#b96a4e', '#c97d5e', '#b2634a', '#bd7458'], 36, '#cbb79b')
  },
  7(g, r) {
    revoque(g, r, A, B, true)
  },
  8(g, r) {
    degradado(g, 0, 0, A, B, ['#fffdf4', '#f1ede0'], true)
    g.save()
    g.scale(A / 172, B / 938)
    redondo(g, 5, 5, 162, 928, 8, null, '#c12740')
    ;[...'FARMACIA'].forEach((l, i) => rotulo(g, l, 86, 72 + i * 114, 124, '#c12740'))
    g.restore()
  },
  9(g, r) {
    fondo(g)
    tubo(g, 250, 10, 400)
    trazo(g, '#aeb3b3', 5, [[0, 28], [A, 28]])
    for (let i = 0; i < 5; i++) pollera(g, r, 52 + i * 99, 42, 112, 178, una(r, ['#7d2f86', '#c4283a', '#1f6e6a', '#2b57a3', '#d9762c', '#8f2b46']), una(r, ['#f0c64a', '#efe3c4', '#d9dde0']))
    trazo(g, '#aeb3b3', 5, [[0, 262], [A, 262]])
    colgadas(g, r, 0, 276, A, 122, { tipos: ['chompa', 'chompa', 'casaca'], tonos: ['#8f2b46', '#d27c90', '#33716f', '#ece6d9', '#6b3a78', '#c5492f'], paso: 62, ancho: 104 })
    estante(g, r, 0, 418, A, 116, 1, '#7a5638', (x, y, w, h) => { for (let a = x + 6; a < x + w - 70; a += 78) doblada(g, r, a, y, 70, h * 0.86, ['#c4283a', '#f0b429', '#2b57a3', '#7d2f86', '#1c1d22', '#3f9c56']) })
  },
  10(g, r) {
    fondo(g)
    tubo(g, 250, 12, 380)
    // Limpieza y plásticos: baldes en torre, palanganas y botellones.
    estante(g, r, 0, 24, A, 268, 3, '#d3d6d2', (x, y, w, h, i) => {
      if (i === 1) return filaBolsas(g, r, ['#2d7fc1', '#f0b429', '#3f9c56', '#e65d8b', '#f4f1e8'])(x, y, w, h)
      for (let a = x + 4; a < x + w - 34; a += 39) {
        const c = una(r, goma), t = h * 0.74
        redondo(g, a, y - t, 32, t, 7, c); caja2d(g, a + 9, y - t - 9, 14, 12, una(r, goma)); caja2d(g, a + 4, y - t * 0.72, 24, t * 0.42, '#f7f4ea'); caja2d(g, a + 7, y - t * 0.6, 18, t * 0.09, c); caja2d(g, a + 4, y - t * 0.95, 4, t * 0.9, '#ffffff66')
      }
    })
    for (let i = 0; i < 6; i++) {
      const x = 6 + i * 83, c = goma[(i * 3) % 7], c2 = goma[(i * 3 + 2) % 7]
      for (let j = 0; j < 7; j++) {
        const y = 312 + j * 21, k = j % 2 ? c2 : c
        forma(g, k, [[x, y], [x + 74, y], [x + 64, y + 78], [x + 10, y + 78]])
        redondo(g, x - 3, y - 4, 80, 8, 3, k)
        caja2d(g, x - 2, y - 3, 78, 2, '#ffffff80')
        caja2d(g, x, y + 4, 74, 3, '#0000004a')
      }
      degradado(g, x, 316, 74, 218, ['#0000004a', '#ffffff2e', '#00000000', '#00000059'], true)
    }
    degradado(g, 0, 470, A, 64, ['#00000000', '#00000099'])
  },
  11(g, r) {
    fondo(g, ['#2b2230', '#2a2831', '#332d30'])
    tubo(g, 250, 10, 400)
    // Golosinas en ristras, serpentinas y globos para fiestas.
    for (let i = 0; i < 13; i++) {
      const x = 8 + i * 38, c = una(r, VIVO)
      caja2d(g, x + 14, 22, 2, 12, '#d9d2c0')
      for (let j = 0; j < 4; j++) bolsita(g, r, x, 88 + j * 50, 31, 54, j % 2 ? c : una(r, VIVO))
    }
    estante(g, r, 0, 262, A, 166, 2, '#c79f63', (x, y, w, h, i) => (i ? filaBolsas(g, r) : filaCajas(g, r, VIVO))(x, y, w, h))
    gondola(g, 0, 432, A, 102, '#a8433a')
    for (let i = 0; i < 8; i++) {
      // Frascos de vidrio con caramelos.
      const x = 10 + i * 62
      redondo(g, x, 392, 48, 60, 9, '#dfe9e659', '#eef4f2b0')
      for (let j = 0; j < 34; j++) elipse(g, x + 6 + r() * 36, 404 + r() * 42, 4, 3.4, una(r, VIVO))
      caja2d(g, x + 5, 396, 5, 50, '#ffffff80')
      redondo(g, x + 3, 384, 42, 10, 3, una(r, ['#c03a35', '#2d5fa8', '#d9d6cc']))
    }
  },
  12(g, r) {
    medio(g, r, 0, 'railA', 20)
    medio(g, r, A / 2, 'manB')
  },
  13(g, r) {
    medio(g, r, 0, 'telas', 4)
    g.save()
    g.beginPath()
    g.rect(A / 2, 0, A / 2, B)
    g.clip()
    g.translate(A / 2, 0)
    vidrio(g, A / 2)
    caja2d(g, 0, 480, A / 2, 60, '#2b3540')
    estante(g, r, 0, 12, A / 2, 522, 6, '#8a6a49', (x, y, w, h) => { for (let i = 0; i < 3; i++) cobija(g, r, x + 2 + i * 81, y, 77, h * 0.94) })
    g.restore()
  },
  14(g, r) {
    medio(g, r, 0, 'folded')
    medio(g, r, A / 2, 'manA', 30)
  },
  15(g, r) {
    medio(g, r, 0, 'shoeB', 2)
    medio(g, r, A / 2, 'shoeA')
  },
  20(g, r) {
    // Ventana de corredera con visillo, a medio abrir.
    degradado(g, 0, 0, A, B, ['#3a4a55', '#2a363f', '#35424a'])
    for (let i = 0; i < 4; i++) {
      const x = i * 125
      forma(g, '#d5e6ec17', [[x + 30, 0], [x + 80, 0], [x + 30, B], [x - 15, B]])
      if (i !== 2) for (let k = 0; k < 12; k++) degradado(g, x + 6 + k * 9.7, 26, 9.7, B - 26, ['#efe6d2a6', '#b9ad96a6', '#efe6d280'], true)
      else degradado(g, x + 6, 200, 113, B - 200, ['#10151a00', '#10151acc'])
      caja2d(g, x, 0, 6, B, '#22262a')
      caja2d(g, x + 6, 0, 2, B, '#7f8a90')
    }
    degradado(g, 0, 0, A, 60, ['#0b0e11d0', '#0b0e1100'])
  },
  21(g, r) {
    fondo(g, ['#33261f', '#35281f', '#3b2e24'])
    tubo(g, 250, 10, 400, '4d')
    estante(g, r, 0, 18, A, 330, 4, '#b98a55', (x, y, w, h, i) => {
      if (i === 2) for (let a = x + 6; a < x + w - 22; a += 25) botella(g, a, y, h * 0.86, una(r, ['#e0a92e', '#e8c04a', '#5a2413', '#d9b23a']), '#f7f2df', una(r, ['#c93a34', '#2f7d45', '#f0b429']))
      else if (i === 1) filaCajas(g, r, ['#d8343b', '#f0b429', '#e9e3cf', '#2d5fa8', '#7a4420', '#3f9c56'])(x, y, w, h)
      else filaBolsas(g, r, ['#e9d9a8', '#d8343b', '#f0b429', '#f4efe2', '#2d5fa8', '#c79a4a'])(x, y, w, h)
    })
    const granos = ['#c23a22', '#e3b23a', '#8a5a34', '#efe6cf', '#6b3a24', '#d98a2b', '#c9b06a', '#5b6b34']
    for (let i = 0; i < 5; i++) costal(g, r, 8 + i * 99, 526, 86, 132, granos[(i * 3) % 8], una(r, ['#e4dcc4', '#d8cba8', '#e9e6da', '#cfd9dc']))
    for (let i = 0; i < 5; i++) aviso(g, r, 26 + i * 99, 452, 46, 26, [['Bs. 8'], ['Bs. 12'], ['Bs. 5'], ['Bs. 15'], ['Bs. 9']][i], '#f7f2df', '#b3202a')
  },
  22(g, r) {
    // Calamina parada, con óxido desde los clavos.
    for (let i = 0; i < 26; i++) {
      const x = i * 19.3
      degradado(g, x, 0, 19.4, B, ['#6f6c66', '#b9b7ae', '#d3d1c8', '#a19e95', '#67645e'], true)
      if (r() > 0.45) degradado(g, x + 3, r() * 160, 4 + r() * 11, 90 + r() * 250, ['#6b3a1f00', '#6b3a1f5e', '#6b3a1f38', '#6b3a1f00'])
    }
    for (let j = 0; j < 4; j++) {
      const y = 30 + j * 150
      caja2d(g, 0, y, A, 2, '#4a474266')
      for (let i = 0; i < 13; i++) elipse(g, 10 + i * 38.6, y - 5, 3, 3, '#5b4030')
    }
    degradado(g, 0, 380, A, 154, ['#3a2c2100', '#3a2c217a'])
  },
  23(g, r) {
    ladrillo(g, r, ['#b9694c', '#c07253', '#ad6046', '#c67c5c', '#a85c44'], 34, '#c4b296')
  },
}
// Ladrillo gambote con junta de cemento sucia; ninguna pieza sale igual.
function ladrillo(g, r, tonos, largo, junta) {
  caja2d(g, 0, 0, A, B, junta)
  grano(g, r, 0, 0, A, B, 2600, ['#7a6a5233', '#fff6e033'], 2)
  const alto = B / 34, n = Math.round(A / largo), b = A / n
  for (let j = 0; j < 34; j++)
    for (let i = -1; i <= n; i++) {
      const x = i * b + (j % 2) * b * 0.5, y = j * alto, c = una(r, tonos)
      for (const dx of x < 0 ? [0, A] : [0]) {
        caja2d(g, x + 1.2 + dx, y + 1.2, b - 2.4, alto - 2.6, c)
        caja2d(g, x + 1.2 + dx, y + 1.2, b - 2.4, 1.3, '#ffffff2b')
        caja2d(g, x + 1.2 + dx, y + alto - 2.8, b - 2.4, 1.4, '#3a1a0f59')
      }
      if (r() > 0.55) caja2d(g, x + 4 + r() * 12, y + 3 + r() * 5, 3 + r() * 14, 2 + r() * 4, una(r, ['#00000024', '#ffe9cf26', '#5a2a1a3d']))
    }
}

// Letreros de las franjas: [texto, segunda línea, fondo, tinta, letra, ancho en m].
const letreros = [
  ['MODAS KARHMIN', '', '#542041', '#ffe6cc', 'Georgia', 5.748, 0.681],
  ['ABARROTES · ESPECIAS', '', '#e7be5a', '#421a12', 'Arial', 4.027, 0.681],
  ['MODAS JULIET', '', '#242d47', '#f9f0dd', 'Georgia', 4.36, 0.681],
  ['API Y PASTELES', '', '#f0dec9', '#853417', 'Georgia', 2.78, 0.681],
  ['ORUMIX', 'DISTRIBUIDORA', '#24674f', '#ffe78a', 'Arial', 2.45, 0.79],
  ['FARMACIA', '', '#913737', '#fff4ee', 'Arial', 4.5, 0.78],
  ['PAN MOLDE', 'PRECIO DE PROMOCIÓN', '#f0e7dc', '#922326', 'Arial', 3.2, 0.92],
]
function letrero(g, r, i) {
  const [t, sub, fondo, tinta, letra, w, h] = letreros[i]
  // 1000 × 133 unidades cubren el letrero: se dibuja a 200 por metro.
  g.scale(1000 / (w * 200), 133.5 / (h * 200))
  const W = w * 200, H = h * 200
  degradado(g, 0, 0, W, H, ['#ffffff', '#ffffff'])
  caja2d(g, 0, 0, W, H, fondo)
  degradado(g, 0, 0, W, H, ['#00000040', '#ffffff1f', '#00000000', '#00000030'])
  redondo(g, 7, 7, W - 14, H - 14, 5, null, tinta)
  if (i === 6) {
    // Pan de molde y el precio en su recuadro rojo.
    redondo(g, 26, 44, 128, 100, 16, '#c98a4c')
    redondo(g, 34, 52, 100, 88, 13, '#f0d9ad')
    for (let k = 0; k < 5; k++) caja2d(g, 134 + k * 4, 54, 1.6, 82, '#8a5a2c80')
    rotulo(g, t, 320, 66, 58, '#2a2722', { ancho: 290 })
    rotulo(g, sub, 320, 126, 27, tinta, { ancho: 290 })
    redondo(g, 484, 26, 138, 132, 8, '#b4302c')
    rotulo(g, 'Bs. 5.50', 553, 92, 40, '#fff3de', { ancho: 122 })
    return
  }
  if (i === 1) for (const x of [30, W - 112]) costal(g, r, x, H - 14, 78, 84, x < 99 ? '#c23a22' : '#e3b23a')
  const alto = sub ? H * 0.44 : H * 0.56
  rotulo(g, t, W / 2, sub ? H * 0.37 : H * 0.52, alto, tinta, { ancho: W * (i === 1 ? 0.66 : 0.86), letra })
  if (sub) rotulo(g, sub, W / 2, H * 0.74, H * 0.2, '#f7efe1', { ancho: W * 0.84 })
}

export function pintarMercado(ctx, size) {
  const lienzo = (x, y, w, h, u, v, dibuja) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.beginPath()
    ctx.rect(0, 0, w, h)
    ctx.clip()
    ctx.scale(w / u, h / v)
    dibuja()
    ctx.restore()
  }
  for (const id in cuadro) {
    const r = random(4177 + id * 911)
    lienzo((id % 4) * size, Math.floor(id / 4) * size, size, size, A, B, () => {
      cuadro[id](ctx, r)
      // La sombra del alero y el polvo del zócalo, en lo que es puesto.
      if (id < 4 || (id > 8 && id < 16) || +id === 21) degradado(ctx, 0, 0, A, 70, ['#0503028c', '#05030200'])
    })
  }
  letreros.forEach((_, i) => lienzo((i % 2) * size * 2, size * 4 + (Math.floor(i / 2) * size) / 4, size * 2, size / 4, 1000, 133.5, () => letrero(ctx, random(77 + i), i)))
}
