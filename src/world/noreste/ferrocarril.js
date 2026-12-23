// Patio ferroviario de la Av. Héroes del Chaco: vías, coches estacionados,
// galpones y la locomotora azul y amarilla. Trazado del satélite; colores y
// alturas, de las panorámicas de agosto de 2015.
import { moverEntero } from '../moverEntero'
import { seguirTrazado } from '../seguirMuro'

const { cos, sin, PI, hypot, atan2 } = Math
const lados = [-1, 1]
const riel = 0x5f4d42, azul = 0x24365c, amarillo = 0xd8b13a, crema = 0xe2ddcf, chapa = 0x5a4238

// Cada vía es una poligonal; los rieles se reparten en conjuntos cortos para
// que se dibujen con su celda.
const vias = [
  [[84.6, -447], [86.6, -420], [88.2, -392], [85.4, -372], [79.4, -345], [72, -315], [63, -284], [55.6, -262], [47.6, -243]],
  [[88, -447], [89.8, -420], [91, -393], [88, -372], [81, -343], [75, -315], [66.6, -284], [59, -258], [50, -232]],
  [[47.6, -243], [42, -232], [32.5, -216], [11, -192], [-16, -163.5], [-38, -139]],
  [[50, -232], [42.5, -224], [37, -205], [29, -183.6], [21, -142], [13.8, -104.6]],
  [[-38, -139], [-55, -120], [-72, -92]],
]
// Las dos vías paralelas comparten franja: acompañan al arrastre medio de sus dos
// bordes, sin abrirse una hacia cada uno. Al sur del paso a nivel cada cual sigue al suyo.
const sentadas = vias.map((linea, n) => linea.map(([x, z], i) => {
  const pares = n < 2 && z < -335 ? [vias[0][i], vias[1][i]] : [[x, z]]
  const [u, v] = pares.reduce(([u, v], p) => { const [a, b] = seguirTrazado(...p); return [u + (a - p[0]) / pares.length, v + (b - p[1]) / pares.length] }, [0, 0])
  return [x + u, z + v]
}))
const largo = 17.4
// Coches: [x, z, rumbo del eje, tipo]. 0 coche azul de techo blanco, 1 locomotora, 2 bodega.
const fila = (a, b, n, tipo) => Array.from({ length: n }, (_, i) => [a[0] + (b[0] - a[0]) * (i + .5) / n, a[1] + (b[1] - a[1]) * (i + .5) / n, atan2(b[1] - a[1], b[0] - a[0]), tipo])
const coches = [
  ...fila([36.2, -220], [24.4, -207.2], 1, 2), ...fila([24.4, -207.2], [-30, -148], 4, 0),
  ...fila([29, -183.6], [14.4, -108], 4, 0), ...fila([-19, -96], [-29.5, -62], 2, 0),
  ...fila([-51, -118], [-62, -62], 3, 2), ...fila([-88, -92], [-120, -60], 2, 0), ...fila([-48, 52], [-57, 92], 2, 0), ...fila([-37, 54], [-54, 116], 3, 0),
  [57.6, -262.4, atan2(-14, 4.6), 1],
]

function coche({ caja, tubo }, tipo) {
  const L = tipo === 1 ? 13.6 : largo - .7, y0 = 1.05
  for (const s of [-L * .32, L * .32]) { caja(s, .62, 0, 2.7, .55, 1.7, 0x2b2927); for (const k of lados) for (const r of [-.85, .85]) caja(s + r, .5, k * .62, .72, .72, .14, 0x3a3735) }
  if (tipo === 2) {
    caja(0, y0 + 1.1, 0, L, 2.3, 2.6, 0x7a4a3c); caja(0, y0 + 2.42, 0, L + .2, .3, 2.3, 0x9a8a80); caja(0, y0 + 2.62, 0, L, .14, 1.2, 0x8d7d74)
    for (const k of lados) { caja(0, y0 + 1.1, k * 1.33, 2.4, 2, .06, 0x643a30); for (let j = -3; j <= 3; j++) if (j) caja(j * L / 7.4, y0 + 1.1, k * 1.32, .1, 2.2, .05, 0x5a332a) }
    return
  }
  if (tipo === 0) {
    caja(0, y0 + 1.05, 0, L, 2.1, 2.7, azul); caja(0, y0 + 2.26, 0, L, .36, 2.6, crema); caja(0, y0 + 2.52, 0, L - .3, .26, 1.7, 0xefece2)
    for (const k of lados) {
      caja(0, y0 + 1.42, k * 1.36, L - 1.6, .74, .04, 0x1b2230); caja(0, y0 + .72, k * 1.36, L, .13, .05, amarillo)
      for (let j = 0; j < 9; j++) caja(-L / 2 + 1.6 + j * (L - 3.2) / 8, y0 + 1.42, k * 1.38, .22, .8, .04, azul)
    }
    return
  }
  // Locomotora: capó largo, cabina en un extremo y franjas en damero.
  caja(0, y0 + .1, 0, L, .4, 2.7, 0x2b2927); caja(-1.2, y0 + 1.25, 0, L - 3.4, 1.9, 2.1, azul); caja(L / 2 - 1.5, y0 + 1.5, 0, 2.6, 2.4, 2.6, azul)
  caja(L / 2 - 1.5, y0 + 2.76, 0, 2.9, .16, 2.8, 0x3a4a6a); caja(-1.2, y0 + 2.26, 0, L - 3.6, .14, 1.7, 0x38404e)
  for (const k of lados) {
    for (const [h, t] of [[.7, .28], [1.5, .3], [2, .16]]) { caja(-1.2, y0 + h, k * 1.07, L - 3.4, t, .04, amarillo); caja(L / 2 - 1.5, y0 + h, k * 1.32, 2.6, t, .04, amarillo) }
    for (let j = 0; j < 5; j++) caja(-L / 2 + 2 + j * 1.7, y0 + 1.72, k * 1.09, 1.1, .5, .04, 0x20252e)
    caja(L / 2 - 1.5, y0 + 2.2, k * 1.33, 1.5, .6, .04, 0x1b2230)
    caja(-1.2, y0 + .95, k * 1.34, L - 3.4, .05, .05, 0x8b8f92)
  }
  caja(L / 2 - .18, y0 + 2.2, 0, .06, .6, 1.9, 0x1b2230); tubo(-3, y0 + 2.6, 0, .22, .5, 0x2b2927)
}

// Galpón a dos aguas; n naves iguales pegadas a lo ancho.
function galpon({ caja, paño }, L, W, h, sube, muro, techo, n = 1) {
  const w = W / n
  for (let k = 0; k < n; k++) {
    const d = -W / 2 + (k + .5) * w
    caja(0, h / 2, d, L, h, w - .05, muro)
    for (const j of lados) {
      paño([-L / 2 - .4, h, d + j * w / 2], [L / 2 + .4, h, d + j * w / 2], [L / 2 + .4, h + sube, d], [-L / 2 - .4, h + sube, d], j > 0 ? techo : techo + 0x0b0a0a)
      paño([j * L / 2, h, d - w / 2], [j * L / 2, h, d + w / 2], [j * L / 2, h + sube, d], [j * L / 2, h + sube, d], muro)
      caja(j * (L / 2 + .04), h * .42, d, .08, h * .8, w * .42, 0x4a3a34)
    }
    if (n > 1) for (let j = 0; j < 9; j++) caja(-L / 2 + (j + .7) * L / 9.4, h + sube + .22, d, L / 16, .4, 1.8, 0xd9cfa0)
    else for (let j = 0; j < 5; j++) caja(-L / 2 + (j + .6) * L / 5.2, h + sube * .55, d + w * .23, 1.6, .12, .9, 0xc9c4b4)
  }
}

// Tanque de agua de paneles estampados sobre su torre de rieles, tras el muro blanco.
function tanque({ caja, paño, viga }) {
  const oxido = 0x6e4335, gris = 0xb4b5b0, sombra = 0x8e908c, w = 1.95, y0 = 5.1, y1 = 8.1, m = (y0 + y1) / 2
  for (const a of [-1.7, 0, 1.7]) for (const k of lados) { caja(a, 2.5, k * 1.7, .2, 5, .2, oxido); if (!a) caja(k * 1.7, 2.5, 0, .2, 5, .2, oxido) }
  for (const k of lados) {
    caja(0, 4.97, k * 1.7, 4.1, .24, .22, oxido); caja(k * 1.7, 4.97, 0, .22, .24, 4.1, oxido); caja(0, 2.5, k * 1.7, 3.5, .12, .12, oxido); caja(k * 1.7, 2.5, 0, .12, .12, 3.5, oxido)
    for (const j of lados) { viga([-1.7 * j, .4, k * 1.7], [1.7 * j, 4.8, k * 1.7], .07, oxido); viga([k * 1.7, .4, -1.7 * j], [k * 1.7, 4.8, 1.7 * j], .07, oxido) }
  }
  caja(0, m, 0, 2 * w, y1 - y0, 2 * w, gris)
  for (const cara of [0, 1]) for (const k of lados) {
    const p = (s, y) => cara ? [k * (w + .02), y, s] : [s, y, k * (w + .02)], barra = (a, b, g, c) => viga(p(...a), p(...b), g, c)
    for (const s of [-w, -.65, .65, w]) barra([s, y0], [s, y1], .1, sombra)
    for (const y of [y0, m, y1]) barra([-w, y], [w, y], .1, sombra)
    for (const s of [-1.3, 0, 1.3]) for (const y of [m - .75, m + .75]) {
      barra([s - .5, y - .58], [s + .5, y + .58], .05, sombra); barra([s - .5, y + .58], [s + .5, y - .58], .05, sombra)
      const [a, b, c] = p(s, y); caja(a, b, c, cara ? .1 : .34, .34, cara ? .34 : .1, 0xc6c7c2)
    }
  }
  const t = w + .1, e = [[-t, t], [t, t], [t, -t], [-t, -t]]
  e.forEach(([a, b], i) => { const [c, d] = e[(i + 1) % 4]; paño([a, y1 + .04, b], [c, y1 + .04, d], [0, y1 + .36, 0], [0, y1 + .36, 0], 0xc9cbc7) })
  // Escalera del costado norte.
  for (const k of lados) viga([-w - .25, .2, .9 + k * .2], [-w - .25, y1 + .3, .9 + k * .2], .06, oxido)
  for (let y = .6; y < y1; y += .45) caja(-w - .25, y, .9, .04, .04, .4, oxido)
}

export function ferrocarrilNoreste(conjunto) {
  conjunto(-1, -79.4, 1.82, () => tanque)
  for (const linea of sentadas) for (let i = 0; i + 1 < linea.length; i++) {
    const [a, b] = linea[i], [c, e] = linea[i + 1], L = hypot(c - a, e - b)
    conjunto((a + c) / 2, (b + e) / 2, atan2(e - b, c - a), () => ({ caja }) => {
      // En el paso a nivel los rieles van embebidos en la calzada, sin durmientes a la vista.
      const paso = (t) => { const z = b + (e - b) * t; return z > -335 && z < -318 }, n = Math.ceil(L / 2)
      for (const k of lados) for (let i = 0; i < n; i++) caja(-L / 2 + (i + .5) * L / n, paso((i + .5) / n) ? .12 : .215, k * .5, L / n + .02, .1, .07, riel)
      for (let s = -L / 2 + .6; s < L / 2; s += 2.4) if (!paso(s / L + .5)) caja(s, .15, 0, .24, .05, 2, 0x7d6c5a)
    }, { entero: true })
  }
  for (const [x, z, giro, tipo] of coches) conjunto(...moverEntero(x, z, giro), (bloqueo) => {
    if (tipo === 1) for (let s = -6; s <= 6; s += 1.6) bloqueo(s, 0, 1.35)
    return (g) => coche(g, tipo)
  }, { entero: true })
  const eje = 1.806
  for (const [x, z, L, W, h, sube, muro, techo, n] of [
    [-91, -41, 64, 11.4, 4.6, 2.6, 0x8d7a68, chapa], [-71, -41, 74, 12, 4.8, 2.7, 0x8d7a68, chapa], [-43.5, -91, 34, 10, 4.6, 2.4, 0x9a6a55, 0x6a5048],
    [-54, -36, 28, 9, 4.6, 2.2, 0x94806c, 0x5f473d], [-82, 58, 44, 9.6, 4.2, 2.2, 0x8d7a68, 0x5f473d], [-38, 0, 74, 47, 7.4, 3.2, 0x8f8a84, 0x8f9296, 3],
  ]) conjunto(x, z, eje, () => (g) => galpon(g, L, W, h, sube, muro, techo, n))
}
