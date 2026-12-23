// Mercadería dibujada pieza por pieza para las vitrinas de la calle Bolívar.
// Todas las medidas van en unidades de 5 mm (200 por metro), a escala real:
// un zapato ocupa 58, un celular 28 de alto, una chompa colgada unas 120.

export const TELA = [
  '#1e2638', '#7c2230', '#31506f', '#cfc7b5', '#3f5d49', '#d3a93f', '#b64a32', '#ebe5d8',
  '#51405c', '#8b98a3', '#d27c90', '#2b2b2f', '#5f7f95', '#8c6a4c', '#c5492f', '#33716f',
]
export const VIVO = ['#d8343b', '#f0b429', '#2d7fc1', '#3f9c56', '#e2662e', '#8a4fa3', '#e65d8b', '#1fa3a3']
export const CUERO = ['#241c1a', '#5a3423', '#7c4a2b', '#1c1d22', '#9a6438', '#6b2a24', '#3d2a22', '#b98a5c']
export const una = (r, a) => a[Math.floor(r() * a.length) % a.length]

export function caja2d(g, x, y, w, h, c) {
  g.fillStyle = c
  g.fillRect(x, y, w, h)
}
export function degradado(g, x, y, w, h, tonos, lado = false) {
  const t = lado ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h)
  tonos.forEach((c, i) => t.addColorStop(i / (tonos.length - 1), c))
  g.fillStyle = t
  g.fillRect(x, y, w, h)
}
export function forma(g, c, pasos, borde, grueso = 1) {
  g.beginPath()
  for (const p of pasos) {
    if (p.length === 2) (p === pasos[0] ? g.moveTo(...p) : g.lineTo(...p))
    else if (p.length === 4) g.quadraticCurveTo(...p)
    else g.bezierCurveTo(...p)
  }
  g.closePath()
  if (c) {
    g.fillStyle = c
    g.fill()
  }
  if (borde) {
    g.strokeStyle = borde
    g.lineWidth = grueso
    g.stroke()
  }
}
export function elipse(g, x, y, a, b, c, giro = 0) {
  g.fillStyle = c
  g.beginPath()
  g.ellipse(x, y, a, b, giro, 0, 7)
  g.fill()
}
export function trazo(g, c, grueso, puntos) {
  g.strokeStyle = c
  g.lineWidth = grueso
  g.lineCap = 'round'
  g.lineJoin = 'round'
  g.beginPath()
  puntos.forEach((p, i) => (p.length > 2 ? g.quadraticCurveTo(...p) : i ? g.lineTo(...p) : g.moveTo(...p)))
  g.stroke()
}
export function redondo(g, x, y, w, h, r, c, borde) {
  g.beginPath()
  g.roundRect(x, y, w, h, r)
  if (c) {
    g.fillStyle = c
    g.fill()
  }
  if (borde) {
    g.strokeStyle = borde
    g.lineWidth = 1
    g.stroke()
  }
}
// El ancho sólo se reduce: nunca se estira una letra para llenar el sitio.
export function rotulo(g, s, x, y, alto, c, { ancho = 1e4, peso = 'bold', letra = 'Arial', lado = 'center', giro = 0 } = {}) {
  g.save()
  g.translate(x, y)
  if (giro) g.rotate(giro)
  g.font = `${peso} ${alto}px ${letra}, "Liberation Sans", sans-serif`
  g.textAlign = lado
  g.textBaseline = 'middle'
  const real = g.measureText(s).width
  if (real > ancho) g.scale(ancho / real, ancho / real)
  g.fillStyle = c
  g.fillText(s, 0, 0)
  g.restore()
}
export function grano(g, r, x, y, w, h, n, tonos, lado = 3) {
  for (let i = 0; i < n; i++) caja2d(g, x + r() * w, y + r() * h, 0.6 + r() * lado, 0.6 + r() * lado, una(r, tonos))
}
export function resplandor(g, x, y, a, b, c) {
  g.save()
  g.globalCompositeOperation = 'lighter'
  g.translate(x, y)
  g.scale(1, b / a)
  const t = g.createRadialGradient(0, 0, 0, 0, 0, a)
  t.addColorStop(0, c)
  t.addColorStop(1, '#00000000')
  g.fillStyle = t
  g.fillRect(-a, -a, 2 * a, 2 * a)
  g.restore()
}
export function tubo(g, x, y, w, fuerza = '66') {
  resplandor(g, x, y, w * 0.8, 46, '#cfe2e0' + fuerza)
  caja2d(g, x - w / 2 - 3, y - 5, w + 6, 4, '#b9bdb8')
  caja2d(g, x - w / 2, y - 2, w, 4, '#fbfff8')
}
export function repisa(g, x, y, w, c = '#8d8a80', canto = 5) {
  degradado(g, x, y + canto, w, 12, ['#00000073', '#00000000'])
  caja2d(g, x, y, w, canto, c)
  caja2d(g, x, y, w, 1.3, '#ffffff70')
  caja2d(g, x, y + canto - 1, w, 1, '#00000055')
}

export function zapato(g, x, y, l, tipo, c, espejo = false) {
  g.save()
  g.translate(x + (espejo ? l : 0), y)
  g.scale((espejo ? -l : l) / 60, l / 60)
  elipse(g, 31, 0.5, 31, 2.8, '#00000066')
  if (tipo === 'taco') {
    forma(g, c, [[4, -31], [1, -20, 6, -10, 5, 0], [8, 0], [12, -15], [22, -9, 32, -3, 40, 0], [57, 0], [60, -4, 55, -8, 49, -9], [38, -12, 26, -26, 15, -33]])
    forma(g, '#00000059', [[13, -29], [25, -22, 36, -12, 47, -9], [38, -9, 24, -17, 13, -25]])
    trazo(g, '#ffffff6b', 1.4, [[7, -25], [18, -16, 38, -4], [51, -4]])
  } else if (tipo === 'bota') {
    forma(g, c, [[5, -58], [4, -40, 6, -24, 3, -12], [3, -5], [58, -5], [60, -13, 48, -17, 38, -21], [30, -26, 30, -44, 30, -58]])
    caja2d(g, 2, -5.5, 57, 5.5, '#221b18')
    caja2d(g, 2, -5.5, 12, 6, '#171211')
    degradado(g, 7, -57, 21, 36, ['#ffffff00', '#ffffff3d', '#00000030'], true)
    trazo(g, '#ffffff45', 1.5, [[33, -20], [45, -15, 54, -11]])
    trazo(g, '#0000006b', 1, [[4, -52], [30, -52]])
  } else if (tipo === 'deporte') {
    forma(g, c, [[3, -8], [1, -18, 3, -26, 6, -29], [11, -31, 16, -26, 21, -28], [27, -27, 33, -17, 47, -15], [57, -13, 59, -9, 58, -7]])
    forma(g, '#f4f1ea', [[1, -8], [10, -9, 30, -6, 59, -8], [61, -2, 57, 0, 53, 0], [5, 0], [1, -1, 0, -4, 1, -8]])
    caja2d(g, 6, -2.4, 48, 1.4, '#00000040')
    forma(g, '#f7f4ee', [[13, -10], [18, -20], [22, -20], [19, -10]])
    forma(g, '#f7f4ee', [[21, -10], [26, -20], [30, -18], [27, -10]])
    for (let i = 0; i < 4; i++) trazo(g, '#ffffffd9', 1.7, [[25 + i * 4, -26 + i * 2.6], [30 + i * 4, -20 + i * 1.8]])
    forma(g, '#00000040', [[45, -15], [57, -13, 59, -9, 58, -8], [48, -9]])
  } else {
    forma(g, c, [[3, -5], [1, -16, 3, -22, 6, -25], [12, -27, 17, -23, 22, -24], [28, -18, 38, -15, 49, -13], [58, -11, 60, -7, 59, -4]])
    caja2d(g, 2, -4.6, 57, 3, '#2a1d17')
    caja2d(g, 2, -4.6, 15, 4.8, '#1b1310')
    forma(g, '#120d0c', [[6, -24], [12, -26, 17, -22, 21, -23], [18, -19, 10, -20, 6, -22]])
    trazo(g, '#ffffff57', 1.6, [[33, -15], [46, -11, 55, -9]])
    trazo(g, '#0000006b', 1, [[41, -14], [38, -9, 40, -5]])
    if (tipo === 'cordon') for (let i = 0; i < 3; i++) trazo(g, '#e9e1d36b', 1.2, [[23 + i * 4, -22 + i * 2], [27 + i * 4, -18 + i * 1.6]])
  }
  g.restore()
}

export function dibujoTela(g, r, x, y, w, h, clase, c2) {
  if (clase === 'rayas') for (let k = y + 6; k < y + h; k += 13) caja2d(g, x, k, w, 5, c2)
  else if (clase === 'cuadros') {
    for (let k = x; k < x + w; k += 14) caja2d(g, k, y, 6, h, c2 + '80')
    for (let k = y; k < y + h; k += 14) caja2d(g, x, k, w, 6, c2 + '80')
  } else if (clase === 'flores')
    for (let k = 0; k < 34; k++) {
      const a = x + r() * w, b = y + r() * h
      for (let i = 0; i < 5; i++) elipse(g, a + 2.6 * Math.cos(i * 1.26), b + 2.6 * Math.sin(i * 1.26), 1.9, 1.9, c2)
      elipse(g, a, b, 1.3, 1.3, '#f3d25b')
    }
  else if (clase === 'pecho') caja2d(g, x, y + h * 0.3, w, h * 0.13, c2)
  else if (clase === 'estampa') {
    redondo(g, x + w * 0.29, y + h * 0.24, w * 0.42, h * 0.27, 4, c2)
    elipse(g, x + w * 0.5, y + h * 0.36, w * 0.12, h * 0.08, '#ffffffb0')
    caja2d(g, x + w * 0.34, y + h * 0.455, w * 0.32, 3, '#00000066')
  }
}
// Prenda colgada. x es el centro y la percha queda en y.
export function prenda(g, r, x, y, w, h, c, { tipo = 'polera', clase = '', c2 = '#ece6d9', percha = true } = {}) {
  g.save()
  g.translate(x, y)
  const s = w / 2, larga = tipo !== 'polera' && tipo !== 'vestido'
  if (percha) {
    trazo(g, '#b9b4a8', 1.5, [[0, 0], [5, -8, 0, -9], [-3, -8]])
    trazo(g, '#8d7252', 2.4, [[-s * 0.7, 9], [0, 1], [s * 0.7, 9]])
  }
  const brazo = larga ? h * 0.72 : h * 0.31, ancho = larga ? s * 0.27 : s * 0.42
  const manga = (k) => [
    [k * s * 0.62, 8],
    [k * s * 0.97, 14],
    [k * s * (larga ? 1.07 : 1.12), brazo],
    [k * (s * (larga ? 1.07 : 1.12) - ancho), brazo + 4],
    [k * s * 0.66, h * 0.27],
  ]
  for (const k of [-1, 1]) {
    forma(g, c, manga(k))
    forma(g, k < 0 ? '#ffffff14' : '#00000038', manga(k))
  }
  const falda = tipo === 'vestido' ? 1.02 : tipo === 'chompa' ? 0.69 : 0.74
  const cuerpo = [
    [-s * 0.3, 5],
    [-s * 0.7, 9],
    [-s * (tipo === 'vestido' ? 0.56 : 0.72), h * 0.42],
    [-s * falda, h - 3],
    [0, h + 3, s * falda, h - 3],
    [s * (tipo === 'vestido' ? 0.56 : 0.72), h * 0.42],
    [s * 0.7, 9],
    [s * 0.3, 5],
    [0, tipo === 'camisa' || tipo === 'saco' ? 9 : 18, -s * 0.3, 5],
  ]
  forma(g, c, cuerpo)
  g.save()
  g.clip()
  if (clase) dibujoTela(g, r, -s, 0, w, h, clase, c2)
  // Pliegues verticales y sombra lateral.
  for (let i = 0; i < 4; i++) {
    const a = s * (-0.55 + i * 0.33 + r() * 0.12)
    forma(g, '#00000026', [[a, h * 0.28], [a + s * 0.12, h], [a - s * 0.06, h]])
    forma(g, '#ffffff17', [[a + s * 0.13, h * 0.24], [a + s * 0.25, h], [a + s * 0.12, h]])
  }
  degradado(g, -s, 0, w, h, ['#00000038', '#ffffff1f', '#ffffff08', '#0000004d'], true)
  degradado(g, -s, h * 0.7, w, h * 0.3, ['#00000000', '#00000033'])
  if (tipo === 'casaca') {
    trazo(g, '#d9d4c8', 1.6, [[0, 8], [0, h]])
    for (let k = h * 0.2; k < h; k += h * 0.16) caja2d(g, -s, k, w, 1.5, '#00000047')
    for (const k of [-1, 1]) trazo(g, '#0000006e', 1.5, [[k * s * 0.35, h * 0.66], [k * s * 0.52, h * 0.82]])
  } else if (tipo === 'camisa') {
    caja2d(g, -2.5, 8, 5, h, '#ffffff2e')
    for (let k = 16; k < h; k += 14) elipse(g, 0, k, 1.3, 1.3, '#f6f2e8')
  } else if (tipo === 'saco') {
    forma(g, '#ece7db', [[-s * 0.25, 4], [0, h * 0.44], [s * 0.25, 4]])
    forma(g, '#7a2030', [[-3, 10], [3, 10], [4.5, h * 0.36], [0, h * 0.42], [-4.5, h * 0.36]])
    for (const k of [-1, 1]) forma(g, c, [[k * s * 0.3, 4], [k * s * 0.45, h * 0.2], [0, h * 0.47], [k * s * 0.13, h * 0.16]], '#00000080')
    for (const k of [0.55, 0.68]) elipse(g, s * 0.07, h * k, 2, 2, '#151518')
    caja2d(g, s * 0.24, h * 0.33, s * 0.26, 1.6, '#e8e2d5')
  } else if (tipo === 'chompa') {
    for (let k = -s; k < s; k += 5) caja2d(g, k, h * 0.92, 2, h * 0.08, '#00000040')
  } else if (tipo === 'vestido') caja2d(g, -s, h * 0.42, w, 4, '#0000004d')
  g.restore()
  trazo(g, '#00000059', 2, [[-s * 0.3, 5], [0, tipo === 'camisa' ? 10 : 19, s * 0.3, 5]])
  if (tipo === 'camisa') for (const k of [-1, 1]) forma(g, '#ffffff33', [[0, 9], [k * s * 0.3, 4], [k * s * 0.34, 13], [k * 4, 16]])
  g.restore()
}
export function pantalon(g, x, y, w, h, c) {
  g.save()
  g.translate(x, y)
  const s = w / 2
  for (const k of [-1, 1]) {
    const p = [[0, 0], [k * s * 0.86, 0], [k * s * 1.02, h * 0.3], [k * s * 0.82, h], [k * s * 0.18, h], [0, h * 0.27]]
    forma(g, c, p)
    g.save()
    g.clip()
    degradado(g, k < 0 ? -s : 0, 0, s * 1.05, h, ['#00000040', '#ffffff2e', '#0000003d'], true)
    g.restore()
    trazo(g, '#c99a5a80', 1, [[k * s * 0.88, 5], [k * s * 0.98, h * 0.3], [k * s * 0.78, h - 2]])
    trazo(g, '#c99a5a80', 1, [[k * s * 0.35, 6], [k * s * 0.6, 17, k * s * 0.85, 15]])
  }
  caja2d(g, -s * 0.87, -2, s * 1.74, 6, c)
  caja2d(g, -s * 0.87, -2, s * 1.74, 6, '#00000038')
  g.restore()
}
export function maniqui(g, r, x, piso, h, { arriba = '#30455f', abajo = '#22242b', tipo = 'casaca', clase = '', c2, piel = '#d9c2a5', cabeza = true, falda = false } = {}) {
  const u = h / 340
  g.save()
  g.translate(x, piso)
  g.scale(u, u)
  elipse(g, 0, 0, 44, 5, '#00000080')
  elipse(g, 0, -2, 30, 4, '#a7a69f')
  const luz = (k) => ['#00000033', '#ffffff33', '#00000055'][k]
  for (const k of [-1, 1]) {
    forma(g, piel, [[k * 5, -165], [k * 26, -165], [k * 21, -60], [k * 17, -5], [k * 9, -5], [k * 8, -80]])
    if (!falda) {
      const p = [[0, -178], [k * 31, -178], [k * 30, -110], [k * 23, -14], [k * 7, -14], [k * 5, -110]]
      forma(g, abajo, p)
      g.save()
      g.clip()
      degradado(g, k < 0 ? -31 : 0, -178, 31, 170, [luz(0), luz(1), luz(2)], true)
      g.restore()
      forma(g, '#191514', [[k * 5, -12], [k * 22, -12], [k * 27, -1], [k * 5, -1]])
    }
    // Brazos: uno pegado al cuerpo y el otro con la mano en la cadera.
    trazo(g, piel, 9, k < 0 ? [[-34, -255], [-41, -205], [-35, -160]] : [[34, -255], [50, -212], [30, -186]])
  }
  if (falda) {
    const p = [[-25, -200], [25, -200], [43, -92], [0, -84, -43, -92]]
    forma(g, abajo, p)
    for (let i = -3; i < 4; i++) trazo(g, '#00000040', 2, [[i * 6, -192], [i * 11.5, -92]])
  }
  caja2d(g, -7, -298, 14, 24, piel)
  if (cabeza) {
    elipse(g, 0, -313, 15, 20, piel)
    elipse(g, -5, -318, 5, 10, '#ffffff4f')
    elipse(g, 7, -308, 7, 14, '#0000001f')
  } else elipse(g, 0, -298, 7, 2.5, '#00000060')
  prenda(g, r, 0, -286, 88, tipo === 'vestido' ? 176 : 122, arriba, { tipo, clase, c2, percha: false })
  g.restore()
}

export function celular(g, r, x, y, h, c = '#17181c') {
  const w = h * 0.52
  g.save()
  g.translate(x, y - h)
  redondo(g, 1.5, 1.5, w, h, 3, '#00000066')
  redondo(g, 0, 0, w, h, 3, c)
  const t = g.createLinearGradient(0, 0, w, h)
  const [a, b] = una(r, [['#3da5d9', '#1b3a6b'], ['#e2574c', '#5b1b45'], ['#58b368', '#123a3a'], ['#f2a33a', '#7c2a1c'], ['#8d79d6', '#1f1b45'], ['#dfe8ee', '#6d8ba0']])
  t.addColorStop(0, a)
  t.addColorStop(1, b)
  g.fillStyle = t
  g.fillRect(1.6, h * 0.11, w - 3.2, h * 0.75)
  for (let i = 0; i < 6; i++) caja2d(g, 3 + (i % 3) * (w * 0.27), h * (0.5 + 0.15 * Math.floor(i / 3)), w * 0.17, h * 0.09, una(r, ['#ffffffd0', '#ffd76bd0', '#8fe0a8d0', '#ff9c8bd0']))
  caja2d(g, 3, h * 0.2, w * 0.55, h * 0.06, '#ffffffc0')
  elipse(g, w / 2, h * 0.93, 1.2, 1.2, '#8f949b')
  g.restore()
}
export function blister(g, r, x, y, w, h, c) {
  caja2d(g, x + 1.5, y + 2, w, h, '#00000059')
  redondo(g, x, y, w, h, 2, '#f1efe8')
  caja2d(g, x, y, w, h * 0.27, c)
  redondo(g, x + w / 2 - 4, y + 2, 8, 2.4, 1.2, '#2a2c30')
  rotulo(g, una(r, ['USB', 'CARGADOR', 'MP3', 'AUDIO', 'MICRO', 'BATERÍA', 'HD', 'LED']), x + w / 2, y + h * 0.19, h * 0.115, '#fffdf4', { ancho: w * 0.86 })
  redondo(g, x + w * 0.13, y + h * 0.33, w * 0.74, h * 0.56, 4, '#cfd6da')
  const k = Math.floor(r() * 4), a = x + w / 2, b = y + h * 0.61
  if (k === 0) {
    g.strokeStyle = '#1c1e24'
    g.lineWidth = 2
    for (const j of [4, 7.5]) {
      g.beginPath()
      g.arc(a, b, j * (w / 26), 0, 6.3)
      g.stroke()
    }
  } else if (k === 1) {
    redondo(g, a - w * 0.13, b - h * 0.17, w * 0.26, h * 0.3, 2, '#1e2127')
    caja2d(g, a - w * 0.07, b + h * 0.13, w * 0.14, h * 0.07, '#a6abb0')
  } else if (k === 2) {
    trazo(g, '#22252b', 1.8, [[a - w * 0.2, b + h * 0.16], [a - w * 0.25, b - h * 0.2], [a, b - h * 0.26, a + w * 0.2, b - h * 0.14], [a + w * 0.2, b + h * 0.16]])
    for (const j of [-1, 1]) redondo(g, a + j * w * 0.2 - 3, b + h * 0.04, 6, h * 0.16, 2, c)
  } else redondo(g, a - w * 0.22, b - h * 0.2, w * 0.44, h * 0.4, 3, una(r, VIVO))
  caja2d(g, x + w * 0.17, y + h * 0.36, w * 0.08, h * 0.48, '#ffffff99')
}
export function cajita(g, r, x, y, w, h, c, claro = '#f4f1e8') {
  caja2d(g, x + 1.5, y - h + 1.5, w, h, '#00000059')
  caja2d(g, x, y - h, w, h, c)
  degradado(g, x, y - h, w, h, ['#ffffff24', '#00000000', '#0000002e'], true)
  caja2d(g, x, y - h, w, 1.2, '#ffffff66')
  const k = Math.floor(r() * 4)
  if (k === 0) {
    caja2d(g, x, y - h * 0.62, w, h * 0.3, claro)
    caja2d(g, x + w * 0.14, y - h * 0.52, w * 0.72, h * 0.1, c)
  } else if (k === 1) {
    caja2d(g, x, y - h, w * 0.26, h, claro)
    for (let i = 0; i < 3; i++) caja2d(g, x + w * 0.36, y - h * (0.8 - i * 0.18), w * (0.5 - i * 0.09), h * 0.07, '#ffffffbf')
  } else if (k === 2) {
    elipse(g, x + w / 2, y - h * 0.4, Math.min(w, h) * 0.27, Math.min(w, h) * 0.27, claro)
    caja2d(g, x + w * 0.16, y - h * 0.88, w * 0.68, h * 0.12, '#ffffffd0')
  } else {
    forma(g, claro, [[x, y - h * 0.34], [x + w, y - h * 0.62], [x + w, y - h * 0.4], [x, y - h * 0.12]])
    caja2d(g, x + w * 0.15, y - h * 0.86, w * 0.7, h * 0.13, '#ffffffc4')
  }
}
export function frasco(g, x, y, w, h, c, tapa = '#eceae2') {
  redondo(g, x + 1.4, y - h + 1.5, w, h, 2.5, '#00000059')
  redondo(g, x, y - h * 0.8, w, h * 0.8, 2.5, c)
  caja2d(g, x + w * 0.18, y - h, w * 0.64, h * 0.21, tapa)
  caja2d(g, x + w * 0.05, y - h * 0.58, w * 0.9, h * 0.34, '#f5f2e8')
  caja2d(g, x + w * 0.17, y - h * 0.5, w * 0.62, h * 0.07, c)
  caja2d(g, x + w * 0.17, y - h * 0.38, w * 0.46, h * 0.05, '#6d7378')
  caja2d(g, x + w * 0.09, y - h * 0.77, w * 0.14, h * 0.74, '#ffffff70')
}
export function botella(g, x, y, h, c, etiqueta = '#f2ecdc', tapa = '#c93a34') {
  const w = h * 0.29
  forma(g, c, [[x, y], [x, y - h * 0.6], [x + w * 0.32, y - h * 0.78], [x + w * 0.34, y - h * 0.95], [x + w * 0.66, y - h * 0.95], [x + w * 0.68, y - h * 0.78], [x + w, y - h * 0.6], [x + w, y]])
  caja2d(g, x + w * 0.31, y - h, w * 0.38, h * 0.07, tapa)
  caja2d(g, x, y - h * 0.52, w, h * 0.3, etiqueta)
  caja2d(g, x + w * 0.12, y - h * 0.42, w * 0.76, h * 0.09, tapa)
  caja2d(g, x + w * 0.12, y - h * 0.58, w * 0.13, h * 0.54, '#ffffff7a')
}
export function lentes(g, x, y, w, c, vidrio = '#39464fd9') {
  const a = w * 0.23, b = a * 0.68
  for (const k of [-1, 1]) {
    forma(g, vidrio, [[x + k * w * 0.05, y - b * 0.7], [x + k * w * 0.28, y - b * 1.1, x + k * w * 0.49, y - b * 0.7], [x + k * w * 0.5, y + b * 0.4, x + k * w * 0.36, y + b], [x + k * w * 0.1, y + b * 1.1, x + k * w * 0.05, y - b * 0.7]], c, 1.8)
    trazo(g, '#ffffff8c', 1.1, [[x + k * w * 0.27 - 3, y + b * 0.3], [x + k * w * 0.27 + 2, y - b * 0.5]])
  }
  trazo(g, c, 1.8, [[x - w * 0.06, y - b * 0.6], [x, y - b, x + w * 0.06, y - b * 0.6]])
}
export function camara(g, x, y, w, c = '#1b1c20') {
  const h = w * 0.62
  redondo(g, x + 2, y - h + 2, w, h, 3, '#00000066')
  redondo(g, x, y - h, w, h, 3, c)
  forma(g, c, [[x + w * 0.32, y - h], [x + w * 0.38, y - h * 1.22], [x + w * 0.62, y - h * 1.22], [x + w * 0.68, y - h]])
  caja2d(g, x, y - h * 0.8, w, h * 0.13, '#8e9298')
  elipse(g, x + w / 2, y - h * 0.42, h * 0.37, h * 0.37, '#4b4f56')
  elipse(g, x + w / 2, y - h * 0.42, h * 0.29, h * 0.29, '#0d1016')
  elipse(g, x + w / 2 - h * 0.08, y - h * 0.5, h * 0.09, h * 0.07, '#8fb3dd')
  caja2d(g, x + w * 0.09, y - h * 1.07, w * 0.13, h * 0.1, '#b9342f')
}
export function marco(g, r, x, y, w, h, c) {
  caja2d(g, x + 2, y + 2.5, w, h, '#00000066')
  caja2d(g, x, y, w, h, c)
  caja2d(g, x, y, w, 1.4, '#ffffff66')
  const m = Math.min(w, h) * 0.11
  caja2d(g, x + m, y + m, w - 2 * m, h - 2 * m, '#f3efe4')
  const X = x + 1.7 * m, Y = y + 1.7 * m, W = w - 3.4 * m, H = h - 3.4 * m
  g.save()
  g.beginPath()
  g.rect(X, Y, W, H)
  g.clip()
  degradado(g, X, Y, W, H, una(r, [['#6fa8d6', '#e8d9b4'], ['#e58a55', '#5b3f66'], ['#9cc7dd', '#dfe6e2'], ['#41679b', '#c9b58d']]))
  forma(g, una(r, ['#7a5b46', '#58684f', '#6b6f86']), [[X, Y + H], [X, Y + H * 0.7], [X + W * 0.35, Y + H * (0.35 + r() * 0.2)], [X + W * 0.6, Y + H * 0.62], [X + W * 0.8, Y + H * 0.45], [X + W, Y + H * 0.7], [X + W, Y + H]])
  caja2d(g, X, Y + H * 0.83, W, H, una(r, ['#b9a36f', '#4d7a83', '#8a9a57']))
  g.restore()
}
export function mochila(g, x, y, s, c, c2 = '#1b1c20') {
  g.save()
  g.translate(x, y)
  g.scale(s / 60, s / 60)
  elipse(g, 0, 1, 31, 3, '#00000066')
  trazo(g, c2, 3, [[-7, -70], [0, -82, 7, -70]])
  forma(g, c, [[-28, 0], [-32, -36, -27, -66, -13, -72], [0, -76, 13, -72], [27, -66, 32, -36, 28, 0]])
  forma(g, '#ffffff26', [[-24, -2], [-28, -36, -22, -60, -12, -68], [-15, -36, -14, -10, -13, -2]])
  forma(g, '#00000033', [[28, 0], [32, -36, 27, -66, 13, -72], [21, -40, 19, -14, 18, 0]])
  redondo(g, -21, -36, 42, 32, 6, c, '#0000006b')
  trazo(g, c2, 2, [[-19, -30], [19, -30]])
  trazo(g, c2, 2, [[-22, -52], [0, -58, 22, -52]])
  redondo(g, -8, -24, 16, 9, 2, '#f1eee6')
  g.restore()
}
export function cartera(g, x, y, s, c) {
  g.save()
  g.translate(x, y)
  g.scale(s / 60, s / 60)
  elipse(g, 0, 1, 32, 3, '#00000066')
  trazo(g, c, 3.4, [[-15, -36], [-13, -72, 13, -72], [15, -36]])
  forma(g, c, [[-31, 0], [-26, -38], [26, -38], [31, 0]])
  forma(g, '#ffffff29', [[-29, -2], [-25, -36], [-14, -36], [-15, -2]])
  forma(g, '#00000030', [[-27, -36], [27, -36], [22, -18], [0, -11, -22, -18]])
  elipse(g, 0, -16, 3.2, 3.2, '#d9b45b')
  g.restore()
}
export function gorra(g, x, y, s, c) {
  g.save()
  g.translate(x, y)
  g.scale(s / 50, s / 50)
  elipse(g, 4, 1, 30, 3, '#00000059')
  forma(g, c, [[-20, 0], [-22, -26, 18, -30, 19, 0]])
  forma(g, '#00000040', [[8, 0], [14, -9, 40, -4, 40, 1], [26, 3, 14, 2, 8, 0]])
  forma(g, c, [[8, -2], [16, -10, 38, -5, 39, -1], [26, 0, 14, 0, 8, -2]])
  trazo(g, '#ffffff4d', 1.4, [[-14, -6], [-10, -19, 0, -22]])
  elipse(g, -1, -11, 5, 5, '#f2eee3')
  g.restore()
}
export function libros(g, r, x, y, w, h) {
  for (let a = x; a < x + w - 5; ) {
    const b = 4 + r() * 9, t = h * (0.72 + r() * 0.28), c = una(r, [...VIVO, ...TELA])
    caja2d(g, a, y - t, b, t, c)
    degradado(g, a, y - t, b, t, ['#00000040', '#ffffff33', '#0000004d'], true)
    caja2d(g, a + 1, y - t * 0.8, b - 2, t * 0.13, '#f3ecd6d0')
    caja2d(g, a + 1, y - t * 0.22, b - 2, 2, '#f3ecd6a0')
    a += b + 0.6
  }
}
export function olla(g, x, y, w, h, c = '#b9bcbd') {
  elipse(g, x + w / 2, y, w * 0.52, 3, '#00000066')
  redondo(g, x, y - h, w, h, [2, 2, h * 0.22, h * 0.22], c)
  degradado(g, x + 1, y - h, w - 2, h - 2, ['#00000059', '#ffffff94', '#ffffff10', '#00000052'], true)
  elipse(g, x + w / 2, y - h, w * 0.53, h * 0.14, '#d9dbd9')
  elipse(g, x + w / 2, y - h * 1.08, w * 0.42, h * 0.12, '#eef0ee')
  elipse(g, x + w / 2, y - h * 1.22, 4, 3, '#23211f')
  for (const k of [-1, 1]) redondo(g, x + (k < 0 ? -6 : w - 1), y - h * 0.78, 7, 5, 2, '#23211f')
}
export function silla(g, x, y, s, c) {
  g.save()
  g.translate(x, y)
  g.scale(s / 90, s / 90)
  elipse(g, 0, 0, 30, 4, '#00000059')
  for (const [a, b] of [[-20, -24], [20, 24], [-14, -15], [14, 15]]) trazo(g, '#2d2a29', 3, [[a, -44], [b, 0]])
  redondo(g, -22, -90, 44, 34, 6, c)
  redondo(g, -22, -90, 44, 9, 5, '#ffffff30')
  forma(g, c, [[-22, -48], [22, -48], [25, -40], [-25, -40]])
  forma(g, '#00000040', [[-25, -40], [25, -40], [24, -36], [-24, -36]])
  g.restore()
}
// Papeles pegados: precios, recargas y avisos escritos a mano.
export function aviso(g, r, x, y, w, h, texto, fondo = '#f7f2df', tinta = '#1d2430') {
  g.save()
  g.translate(x + w / 2, y + h / 2)
  g.rotate((r() - 0.5) * 0.07)
  caja2d(g, -w / 2 + 1.5, -h / 2 + 2, w, h, '#00000055')
  caja2d(g, -w / 2, -h / 2, w, h, fondo)
  const n = texto.length
  texto.forEach((s, i) => rotulo(g, s, 0, h * ((i + 0.5) / n - 0.5) * 0.9, (h / n) * 0.7, i % 2 && tinta === '#1d2430' ? '#b3202a' : tinta, { ancho: w * 0.88 }))
  g.restore()
}
