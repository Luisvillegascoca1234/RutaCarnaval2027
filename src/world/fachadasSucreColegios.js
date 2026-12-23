import { muralCalavera } from './murales'
import { ventana } from './carpinteria'
import { garabato } from './potosiNorteCasas'
import { calaminas, jirones, pegada } from './cercosCalle'
import { volumen, cuatroAguas, dosAguas, arbolLote, suelo } from './colegiosPiezas'
import { lados, cal, hierro, tinte, pano, caja, zocalo, vano, hoja, recuadro, faldon, canales } from './piezasBolivarEste'
import { cespedVivo, mataViva, setoVivo } from './jardinFachada'

// Edificios singulares de Sucre entre Linares y Camacho, de Baptista al
// norte de Sucre, de Murguía frente al parque Postel y del arranque de
// Petot. Medidos sobre los alzados rectificados de las panorámicas de
// agosto de 2015 (ver fuentes-centro.md). `a` va de izquierda a derecha
// mirando desde la calle y d es positivo hacia ella.
const ladrillo = 0xa8705a, hormigon = 0xb3aa9d, crema = 0xe6dcc6, blanco = 0xf1eee6
const cristal = 0x5f6f79, visillo = 0xc9c8c0, tejas = 0xa9664b

// Prisma de planta poligonal: P son los vértices [a, d] de su frente.
export function prisma({ quad }, P, y0, y1, c, tapa = tinte(c, .92)) {
  for (let i = 1; i < P.length; i++) {
    const [a, b] = [P[i - 1], P[i]]
    quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], c)
  }
  for (let i = 1; i < P.length - 1; i++) {
    quad([P[0][0], y1, P[0][1]], [P[i][0], y1, P[i][1]], [P[i + 1][0], y1, P[i + 1][1]], [P[i + 1][0], y1, P[i + 1][1]], tapa)
    quad([P[0][0], y0, P[0][1]], [P[i + 1][0], y0, P[i + 1][1]], [P[i][0], y0, P[i][1]], [P[i][0], y0, P[i][1]], tapa)
  }
}

// Ventanal corrido sobre las caras de un prisma, con cortinas y parteluces.
export function vidriera({ quad }, detalle, P, y0, y1, marco, { paso = .62, tela = visillo, vidrio = cristal, barras = [], margen = .06, junta = .05 } = {}) {
  for (let i = 1; i < P.length; i++) {
    const [[a0, d0], [a1, d1]] = [P[i - 1], P[i]], L = Math.hypot(a1 - a0, d1 - d0), nx = -(d1 - d0) / L, nd = (a1 - a0) / L
    const pt = (s, e) => [a0 + (a1 - a0) * s / L + nx * e, d0 + (d1 - d0) * s / L + nd * e]
    const cara = (s0, s1, t0, t1, e, c) => {
      const [p, q] = [pt(s0, e), pt(s1, e)]
      quad([p[0], t0, p[1]], [q[0], t0, q[1]], [q[0], t1, q[1]], [p[0], t1, p[1]], c)
    }
    const m = Math.min(margen, L * .08), n = Math.max(1, Math.round((L - 2 * m) / paso)), b = (L - 2 * m) / n
    if (!detalle) {
      cara(m - .03, L - m + .03, y0 - .04, y1 + .04, .012, 0x2b2a29)
      cara(m, L - m, y0, y1, .02, vidrio)
      for (let k = 0; k < n; k++) if (tela != null && (k + i) % 3) cara(m + k * b + .03, m + (k + .82) * b, y0 + .05, y1 - .1, .026, tela)
    } else {
      for (let k = 0; k <= n; k++) cara(m + k * b - junta / 2, m + k * b + junta / 2, y0, y1, .045, marco)
      for (const y of [y0 + junta / 2, y1 - junta / 2, ...barras.map((f) => y0 + (y1 - y0) * f)]) cara(m, L - m, y - junta / 2, y + junta / 2, .047, marco)
    }
  }
}
export const mirador = (a0, a1, ch, s) => [[a0, 0], [a0 + ch, s], [a1 - ch, s], [a1, 0]]

// Reja de barrotes verticales con pilares.
export function cierro(g, detalle, a0, a1, y0, y1, d, c, { pilares = [], pie, paso = .16, ancho = .14 } = {}) {
  const { box, panel } = g, m = (a0 + a1) / 2, L = a1 - a0
  if (!detalle) {
    if (pie) caja(g, a0, a1, 0, y0, d - .1, d + .1, pie)
    for (const x of pilares) box(x, (y1 + .12) / 2, d, ancho, y1 + .12, ancho, c)
    return
  }
  for (let k = 1, n = Math.round(L / paso); k < n; k++) panel(a0 + k * L / n, (y0 + y1) / 2, d, .032, y1 - y0, c)
  for (const y of [y0 + .1, y1 - .14]) box(m, y, d, L, .045, .045, c)
}
export const ventanas = (g, detalle, lista, marco, o) => { for (const [a0, a1, y0, y1, q] of lista) vano(g, detalle, a0, a1, y0, y1, q?.marco ?? marco, { ...o, ...q }) }
// Hiladas marcadas sobre un paño liso.
export const hiladas = (g, a0, a1, y0, y1, paso, d, c, grosor = .022) => { for (let y = y0; y <= y1; y += paso) g.panel((a0 + a1) / 2, y, d, a1 - a0, grosor, c) }

// Sucre, acera sur, Linares–Petot ─────────────────────────────────────

// Edificio rosado y blanco: planta baja de rejas en sombra, una torre lisa
// de ventanas menudas y dos columnas de miradores hasta el ático volado.
function rosadoSuc(g, detalle) {
  const { W, H, panel } = g, rosa = 0xab7a7f, tiza = 0xf0ebe3, pardo = 0x6a4438
  const alas = [mirador(.15, 4.5, .85, .95), mirador(7.3, W - .1, .85, .95)]
  const piso = (k) => 3.35 + k * 2.85
  if (!detalle) {
    volumen(g, 0, W, -1.5, -10, 0, H - .4, 0xd9cfc6)
    volumen(g, 0, W, 0, -1.5, 3.1, H - .3, tiza)
    pano(g, 0, W, 0, 3.1, 0x6f5557, -1.48)
    pano(g, 4.5, 7.3, 3.1, 7.1, rosa, .012)
    volumen(g, 0, W, 0, -1.5, 3, 3.12, 0x8d6163)
    for (const [x, c] of [[4.75, 0x8a4a38], [6.2, 0x8a4a38], [.15, rosa], [W - .15, rosa]]) volumen(g, x - .13, x + .13, .05, -.21, 0, 3.1, c)
    for (const [i, P] of alas.entries()) for (let k = 0; k < 4; k++) {
      const y = piso(k), c = k ? tiza : rosa
      prisma(g, P, y - .15, y + 1.02, c)
      prisma(g, P, y + 1.02, y + 2.42, 0x4a4846)
      prisma(g, P, y + 2.42, y + 2.7, k ? tiza : i ? rosa : tiza)
    }
    // Ático: losa volada con el plafón granate.
    volumen(g, -.02, W + .02, 1.05, -9, H - 1.75, H, tiza)
    pano(g, .1, W - .1, H - 1.74, H - 1.7, 0x9a4a44, 1.0)
    g.quad([0, H - 1.76, 1.05], [0, H - 1.76, -.02], [W, H - 1.76, -.02], [W, H - 1.76, 1.05], 0x9a4a44)
    for (const y of [3.5, 3.85, 6.45, 6.8]) panel(5.9, y, .02, 2.8, .06, tiza)
    // Puertas en sombra detrás de la reja.
    for (const [x, b, c] of [[1.4, 1.5, 0x45322d], [3.4, .95, 0x57342b], [5.5, 1, 0x4a2f2a], [7.7, .9, 0x57342b], [9.4, 1.3, 0x3f2d29]]) panel(x, 1.25, -1.46, b, 2.3, c)
  }
  for (const P of alas) for (let k = 0; k < 4; k++) vidriera(g, detalle, P, piso(k) + 1.05, piso(k) + 2.4, pardo, { paso: .6, tela: k ? 0xd5cfc2 : 0x9a6b50 })
  for (let k = 0; k < 4; k++) ventanas(g, detalle, [[4.95, 5.75, piso(k) + 1.5, piso(k) + 2.05], [6.05, 6.75, piso(k) + 1.2, piso(k) + 1.75]], pardo, { tile: 'cristal', hojas: 1 })
  if (detalle) for (const y of [3.75, 4.15]) for (const P of alas) for (let i = 1; i < 4; i++) {
    const [a, b] = [P[i - 1], P[i]]
    g.quad([a[0], y, a[1] + .015], [b[0], y, b[1] + .015], [b[0], y + .07, b[1] + .015], [a[0], y + .07, a[1] + .015], tiza)
  }
  cierro(g, detalle, .2, W - .2, .1, 2.75, 0, 0x2f2b2a, { pilares: [2.4, 4.75, 6.2, 8.6] })
}

// Casa de adobe en ruina, retirada tras una verja baja: fachada con el
// remate deshecho, puertas granates y dos tramos de escalera hacia ella.
function ruinaSuc(g, detalle) {
  const { W, box, panel } = g, turquesa = 0x7fb3b0, muro = 0xcdc3b0, adobe = 0xb59a74
  const fondo = -3.1
  if (!detalle) {
    suelo(g, 0, W, -.1, fondo, .32, 0x6f7a4a); cespedVivo(g, 0, W, -.13, fondo, .32, 0x6f7a4a)
    volumen(g, 0, W, fondo, -8.5, 0, 3.55, muro)
    // Hiladas de adobe descarnadas, cada vez más cortas.
    for (const [y, a0, a1] of [[3.55, 0, W], [3.87, .3, W], [4.19, .3, W - 1.6], [4.51, 1.4, W - 2.9]]) volumen(g, a0, a1, fondo, fondo - .5, y, y + .33, adobe)
    pano(g, 0, W, .3, .85, turquesa, fondo + .01)
    for (const s of [-1, 1]) {
      const a = 2.7
      for (let k = 0; k < 4; k++) volumen(g, a + s * (.3 + k * .42) - .22, a + s * (.3 + k * .42) + .22, fondo + 1, fondo, 0, 1.05 - k * .2, 0xb9b2a4)
    }
    volumen(g, 0, W, .1, -.12, 0, .62, turquesa)
    for (const [x, h] of [[.2, 2.35], [4.1, 2.45], [W - .22, 2.7]]) {
      box(x, h / 2, 0, .42, h, .42, 0xa99a83)
      g.quad([x - .24, h, .24], [x + .24, h, .24], [x, h + .34, 0], [x, h + .34, 0], 0xb7a88f)
      g.quad([x + .24, h, -.24], [x - .24, h, -.24], [x, h + .34, 0], [x, h + .34, 0], 0xb7a88f)
    }
    for (const x of [1.3, 3.2, 5.5, 7.4]) setoVivo(g, x - .5, x + .5, .33, -1.2, .7, .66)
  }
  for (const [x, b, y0, y1, t] of [[.75, .75, 1.7, 3], [2.05, .85, 1.05, 3, 1], [3.35, .8, 1.5, 3], [4.7, .8, 1.5, 3], [6, .85, 1.05, 3, 1], [7.5, .85, 1.5, 3]]) {
    if (!detalle) panel(x, (y0 + y1) / 2, fondo + .02, b + .16, y1 - y0 + .14, 0xe7e0d2)
    if (!detalle) { panel(x, (y0 + y1) / 2, fondo + .03, b, y1 - y0, t ? 0x6b3734 : 0x4b423d); continue }
    panel(x, (y0 + y1) / 2, fondo + .05, .05, y1 - y0, 0x7d4a44)
    panel(x, y0 + (y1 - y0) * .72, fondo + .05, b, .05, 0x7d4a44)
  }
  if (detalle) for (const y of [3.72, 4.03, 4.35]) for (let a = .5 + (y * 7 % .4); a < W - 1; a += .52) panel(a, y, fondo + .012, .02, .28, 0x8c7450)
  for (const [a0, a1] of [[.42, 3.88], [4.32, W - .44]]) cierro(g, detalle, a0, a1, .62, 1.85, 0, 0x3c3a36)
}

// Chalé de la esquina de Linares: muro de ladrillo a la calle, terrazas
// de ladrillo con cantos redondos, vigas crema y tejado a cuatro aguas.
function chaletSuc(g, detalle) {
  const { W, box, panel, mosaico, round } = g, rojo = 0x9d6354, viga = 0xe7dcc0, piedra = 0x9fa39a, pino = 0x9a6a35
  const paños = (a0, a1, y0, y1, d) => mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, 0xdcb3a6, 'ladrillo', 2.3, 2.1)
  if (!detalle) {
    volumen(g, .3, W - 1.2, -2.4, -10, 0, 5.9, 0xd9c9a8)
    volumen(g, .3, W - 1.2, -.6, -2.4, 3.1, 3.4, viga)
    suelo(g, .2, W - .2, -.2, -2.4, .05, 0x8f8a7c)
    cuatroAguas(g, .1, W - 1, -1, -10.2, 5.9, 1.9, tejas, .7)
    volumen(g, .1, W - 1, -.4, -10.2, 5.72, 5.9, viga)
    // Muro de la calle.
    volumen(g, 0, W, 0, -.25, 0, 2.85, rojo)
    pano(g, 0, W, 0, 1.05, piedra, .012)
    paños(0, 4.6, 1.05, 2.55, .014); paños(5.1, 12.6, 1.05, 2.55, .014); paños(15.6, W, 1.05, 2.55, .014)
    volumen(g, 0, W, .08, -.33, 2.8, 2.95, viga)
    // Terraza alta, con sus esquinas redondas.
    for (const [a0, a1] of [[.6, 4.1], [5.2, 9.2], [10.2, 13.6]]) {
      volumen(g, a0, a1, -.15, -2.4, 3.4, 4.35, rojo)
      paños(a0, a1, 3.4, 4.35, -.14)
      volumen(g, a0 - .1, a1 + .1, -.05, -2.4, 4.35, 4.47, viga)
    }
    for (const x of [.6, 5.2]) { round(x, 3.4, 4.35, -1, .85, rojo, .85, 14); round(x, 4.35, 4.47, -1, .95, viga, .95, 14); round(x, 3.25, 3.4, -1, .95, viga, .95, 14) }
    for (const x of [4.85, 9.7, 12.9, 15.3]) round(x, 0, x > 12 ? 3 : 5.7, -.12, .2, viga, .2, 12)
    volumen(g, 12.5, 15.7, .1, -.5, 2.85, 3.15, viga)
    panel(14.1, 1.35, .02, 2.1, 2.7, pino)
    for (const x of [2.6, 7.2, 11.9]) panel(x, 4.95, -2.37, 2.6, 1.5, 0x4b4238)
  } else {
    for (let x = 13.2; x < 15.1; x += .2) panel(x, 1.35, .03, .025, 2.66, 0x6f4a24)
    for (const x of [2.6, 7.2, 11.9]) { for (let k = 0; k <= 4; k++) panel(x - 1.3 + k * .65, 4.95, -2.34, .07, 1.5, pino); for (const y of [4.25, 4.75, 5.25, 5.68]) panel(x, y, -2.335, 2.6, .06, pino) }
    garabato(g, .6, 3.8, 1.5, 0x2f5a55, .03); garabato(g, 5.6, 9, 1.35, 0x26302e, .03)
    for (let x = 1; x < 4; x += .22) g.line(x, 2.95, x + .11, 3.2, -.02, .02, 0x8a8a84)
  }
  if (!detalle) for (const x of [1.4, 3.1, 7.2]) panel(x, 2.66, .012, 1.2, .24, 0x3a2f28)
}

// Sucre, acera norte, Linares–Petot ───────────────────────────────────

// Bloque de ladrillo sin revocar de cinco plantas: portón rojo, reja negra
// delante de la planta baja y la escalera que asoma sobre la azotea.
function ladrilloAltoSuc(g, detalle) {
  const { W, H, mosaico, panel, box } = g, rojo = 0xb1322e, junta = 0x9e8674
  if (!detalle) {
    volumen(g, 0, W, 0, -10, 2.9, H, ladrillo)
    volumen(g, 0, W, -1.1, -10, 0, 2.95, 0x8d6350)
    mosaico(W / 2, (H + 2.9) / 2, .012, W, H - 2.9, 0xe8c3ad, 'ladrillo', 2.3, 2.1)
    for (const y of [2.95, 4.75, 6.95, 9.3, 11.55, 13.75]) pano(g, 0, W, y - .09, y + .09, junta, .02)
    for (const x of [.08, 2.95, 7, W - .08]) pano(g, x - .1, x + .1, 2.9, H, tinte(ladrillo, .86), .022)
    // Hueco rehundido del portón y su losa.
    pano(g, .15, 2.8, 5, 6.6, tinte(ladrillo, .8), .024)
    caja(g, 0, 3, 6.55, 6.85, 0, .55, 0x9f988a)
    for (const x of [.2, 2.8]) box(x, 3.3, .1, .2, 6.6, .2, rojo)
    volumen(g, 6.2, 7.6, -.6, -4, H, H + 1.05, ladrillo)
    volumen(g, 9.4, W, 0, -4.5, H, H + 1.25, ladrillo)
    pano(g, .3, 2.7, .08, 2.9, rojo, .02, 'metal')
    // Tienda y puerta en sombra tras la reja.
    panel(5.1, 1.45, -1.08, 3.4, 2.2, 0xffffff, 'abarrotes')
    panel(9.9, 1.35, -1.08, 1, 2.5, 0x5a3424)
    caja(g, 9.4, 12.2, 4.6, 4.75, 0, .4, 0x9f988a)
    for (const [x, b] of [[5.1, 1.5], [7.8, .7]]) { box(x, 3.6, .28, b, .5, .5, 0xe6e2d8); for (const s of lados) box(x + s * b * .3, 3.28, .2, .05, .16, .4, 0x77736b) }
  } else {
    for (let x = .55; x < 2.6; x += .28) panel(x, 1.5, .03, .03, 2.8, tinte(rojo, .7))
    panel(1.5, 1.5, .032, .06, 2.8, tinte(rojo, .6))
    for (const [x, b] of [[5.1, 1.5], [7.8, .7]]) for (let k = -2; k < 3; k++) g.line(x + k * b * .18 - .06, 3.42, x + k * b * .18 + .06, 3.78, .54, .025, 0xb3564b)
  }
  const azul = 0x33424e
  for (const [k, y] of [5.5, 7.8, 10.1, 12.3].entries()) {
    const chicas = k ? [[.5, 1.15], [1.9, 2.55]] : [[.8, 1.4], [2, 2.6]]
    ventanas(g, detalle, [...chicas, [7.15, 7.6], [9.7, 10.2], [11, 11.6]].map(([a, b]) => [a, b, y + .35, y + .95]), azul, { tile: 'espejo', hojas: 1 })
    ventanas(g, detalle, [[3.6, 4.5], [5.35, 6.2], [7.9, 8.8]].map(([a, b]) => [a, b, y - .25, y + .95]), azul, { tile: k > 1 ? 'cortina' : 'espejo', hojas: 2 })
  }
  cierro(g, detalle, 2.95, W - .1, .12, 2.7, .02, 0x24262a, { pilares: [3.05, 5.9, 8.8, 10.1, 11.4, W - .1], paso: .15 })
}

// Casa aplacada en piedra clara con el gran ventanal de medio punto de tres
// plantas bajo un hastial de alero de madera, y verja de hierro forjado.
function piedraSuc(g, detalle) {
  const { W, panel, mosaico, arch, box, line, quad } = g, piedra = 0xd8c9a6, madera = 0xb98a45, marco = 0x2b2f35
  const H = 8.3, cm = 4.45, R = 1.5, arranque = 7.05, cima = 10.2
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 2.75, H, piedra)
    volumen(g, 0, W, -1.6, -9, 0, 2.75, 0xc6b793)
    for (const [a0, a1] of [[0, cm - R - .3], [cm + R + .3, W]]) mosaico((a0 + a1) / 2, (2.75 + H) / 2, .012, a1 - a0, H - 2.75, 0xf0e4c6, 'piedra', 2, 1.1)
    volumen(g, 0, W, .03, -.5, 2.7, 2.95, tinte(piedra, .95))
    // Hastial con su alero de tablas.
    for (const d of [0, -9]) quad([0, H, d], [W, H, d], [cm, cima, d], [cm, cima, d], piedra)
    dosAguas(g, 0, W, .75, -9, H + .02, cima - H, 0x8a4f3c, { paralela: false, vuelo: .3 })
    for (const s of lados) {
      const x = s < 0 ? -.3 : W + .3
      quad([x, H - .2, .02], [x, H - .2, 1.02], [cm, cima - .1, 1.02], [cm, cima - .1, .02], madera)
      line(x, H - .12, cm, cima - .02, 1.06, .22, 0x6d3f33)
    }
    pano(g, cm - R - .28, cm + R + .28, 3, arranque, tinte(piedra, 1.06), .05)
    pano(g, cm - R, cm + R, 3.05, arranque, 0x35424e, .07)
    arch(cm, arranque, .1, R, R, .28, tinte(piedra, 1.06), 0x35424e, 18, .03)
    // Cenefas de rombos.
    for (const [y, a0, a1] of [[4.05, 0, 2.6], [6.65, 0, 2.6], [6.65, 6.4, W], [4.05, 6.4, W]]) pano(g, a0, a1, y - .1, y + .12, 0xb79a78, .03)
    // Zaguán con arcos.
    for (const [x, b] of [[1.5, 2.2], [6.4, 1.5]]) panel(x, 1.2, -1.57, b, 2.2, x < 2 ? 0x7c4422 : 0x3a2a22)
    for (const x of [2.9, 4.9]) box(x, 1.35, -.2, .32, 2.7, .4, tinte(piedra, .95))
    arch(3.9, 1.7, -.02, .85, .8, .2, piedra, null, 14, .2)
    for (const x of [7.1, 7.5, 7.9, 8.3]) panel(x, 1.6, -1.56, .24, 1.2, 0x26303a)
    box(.35, .75, .2, .22, 1.5, .22, 0xd9b52c)
  } else {
    for (const f of [-.75, 0, .75]) panel(cm + f, (3.05 + arranque) / 2 + (f ? .55 : .75), .085, .07, arranque - 3.05 + (f ? 1.1 : 1.5), marco)
    for (let y = 3.6; y <= arranque + .05; y += .69) panel(cm, y, .087, 2 * R, .06, marco)
    for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; line(cm + .5 * Math.cos(t), arranque + .5 * Math.sin(t), cm + R * Math.cos(t), arranque + R * Math.sin(t), .088, .05, marco) }
    for (const x of [cm - 1.1, cm - .4, cm + .4, cm + 1.1]) panel(x, 5, .078, .34, 3.6, 0x73808a)
    for (const [y, a0, a1] of [[4.05, 0, 2.6], [6.65, 0, 2.6], [6.65, 6.4, W], [4.05, 6.4, W]]) for (let a = a0 + .12; a < a1 - .05; a += .24) quad([a - .1, y + .01, .04], [a, y - .09, .04], [a + .1, y + .01, .04], [a, y + .11, .04], 0x8a6248)
  }
  ventanas(g, detalle, [[.35, 1.65, 4.3, 5.6], [.35, 1.65, 6.95, 8], [6.9, 8.2, 4.3, 5.4]], marco, { tile: 'espejo' })
  cierro(g, detalle, .1, W - .1, .05, 1.9, .05, 0x24262a, { pilares: [.1, 2.9, 4.9, W - .1], paso: .18, ancho: .1 })
  if (detalle) for (const [x, b] of [[1.5, 2.8], [6.8, 3.6]]) for (let k = 0; k < 8; k++) { const f = (t) => 1.9 + .38 * Math.sin(Math.PI * t); line(x + b * (k / 8 - .5), f(k / 8), x + b * ((k + 1) / 8 - .5), f((k + 1) / 8), .06, .05, 0x24262a) }
}

// Edificio naranja y teja de la pollería: miradores blancos en la primera
// planta y dos franjas de ventanas de guillotina hasta la azotea.
function polleriaSuc(g, detalle) {
  const { W, H, panel, box, label, ring } = g, naranja = 0xdc9a4a, pardo = 0x8a4a34, tiza = 0xefe9dc, rojo = 0xb8262a
  const P = [[1.75, 0], [3.2, 1.05], [W - .15, 1.05], [W - .15, 0]]
  if (!detalle) {
    volumen(g, .9, W, 0, -9, 0, H, naranja)
    volumen(g, 0, .9, 0, -.4, 0, 3.4, 0x9d9890)
    volumen(g, 1.8, W, .55, 0, 6.6, H - .35, pardo)
    pano(g, .9, 1.8, 0, H, naranja, .01)
    for (const x of [3.6, 5.35]) volumen(g, x, x + 1.35, .7, .5, 6.6, H - .4, tiza)
    volumen(g, 1.6, W, .95, -.4, H - .4, H - .1, 0x6d4030)
    for (const x of [4.9, W - .5]) volumen(g, x - .25, x + .25, -.4, -.9, H, H + .55, tiza)
    prisma(g, P, 4.85, 5.35, tiza); prisma(g, P, 5.3, 6.45, tiza); prisma(g, P, 6.42, 6.6, naranja)
    prisma(g, P, 5.32, 5.42, naranja)
    // Entreplanta, letreros y locales abiertos.
    panel(1.35, 1.2, .02, .8, 2.3, 0x4d2622)
    for (const x of [3.45, 6]) {
      panel(x, 1.05, .02, 2, 2, 0xffffff, 'gastronomia')
      caja(g, x - 1.15, x + 1.1, 2.35, 3.05, 0, .16, 0xc98a4a)
      caja(g, x - 1.05, x + 1, 2.08, 2.33, 0, .3, 0x7a2e2a)
      ring(x, 2.7, .17, 0, 0, .3, tiza, 18); ring(x, 2.7, .176, 0, 0, .22, 0x3f8a4a, 16); ring(x, 2.72, .182, 0, 0, .1, rojo, 12)
    }
    for (const x of [2.15, 4.75]) ring(x, 2.7, .18, 0, 0, .27, rojo, 20)
    caja(g, W - .14, W - .02, 2.3, 3.5, .15, .95, rojo)
    caja(g, W - .14, W - .02, 3.5, 4.1, .15, .95, 0xd8c43a)
  } else {
    for (const [x, t] of [[2.95, 'BROASTER'], [5.45, 'BROASTER'], [3.95, 'PIZZERÍA'], [6.5, 'PIZZERÍA']]) label(t, x, 2.72, .175, .78, .13, 0x2c2320, 0, x < 3 || x > 5 && x < 6 ? .42 : -.42)
    for (const s of lados) { label('SNACK', W - .08 + s * .07, 3.8, .55, .7, .2, 0x26406a, -s * Math.PI / 2) }
    for (const x of [2.4, 4.9]) for (let k = 0; k < 6; k++) panel(x + k * .38, 2.2, .31, .03, .24, 0x4d1c1a)
  }
  vidriera(g, detalle, P, 5.45, 6.4, tiza, { paso: .5, barras: [.5], tela: 0x8f979b })
  ventanas(g, detalle, [[2.6, 4.2, 3.5, 4.35], [4.7, 6.2, 3.5, 4.35], [1, 1.7, 3.55, 4.05], [1, 1.6, 5.5, 5.9], [1, 1.6, 7.4, 7.75], [1, 1.6, 9.2, 9.5]], tiza, { tile: 'cristal' })
  for (const y of [7.6, 9.7, 11.7]) for (const x of [3.72, 5.45]) vano(g, detalle, x, x + 1.12, y, y + .72, tiza, { d: .72, tile: 'cortina', hojas: 3 })
}

// Sucre, acera sur, Petot–Camacho ─────────────────────────────────────

// Edificio blanco de la esquina de Camacho, «Carnicería San Miguel». Hacia
// Sucre: paño ciego en la esquina, tres columnas de ventanas hundidas de
// jambas oblicuas y un cuerpo angosto. Hacia Camacho: ventanales corridos de
// lado a lado y, tras la bajante, un cuerpo que alterna pisos volados y
// remetidos. Persianas granates en los bajos, bajo el vuelo.
const granateSuc = 0x5d2b30, marcoSuc = 0x4a3230
// Ventanal con la carpintería partida como en la foto: una hoja grande al
// centro con travesaño bajo y luneto corrido arriba.
function ventanalSuc(g, detalle, a0, a1, y0, y1, d, cortes = [.3, .68]) {
  const { panel } = g, m = (a0 + a1) / 2, L = a1 - a0, h = y1 - y0
  if (!detalle) return panel(m, (y0 + y1) / 2, d, L, h, 0xffffff, 'cortina')
  for (const f of [0, ...cortes, 1]) panel(a0 + f * L, (y0 + y1) / 2, d + .03, .06, h, marcoSuc)
  for (const t of [0, .78, 1]) panel(m, y0 + t * h, d + .035, L, .06, marcoSuc)
  const [p, q] = [cortes[0], cortes[1] ?? 1]
  panel(a0 + (p + q) / 2 * L, y0 + h * .27, d + .04, (q - p) * L, .05, marcoSuc)
}
function persianaSuc(g, detalle, a0, a1, y0 = .3, y1 = 2.25) {
  const { panel } = g, m = (a0 + a1) / 2
  if (!detalle) panel(m, (y0 + y1) / 2, -.5, a1 - a0, y1 - y0, granateSuc, 'cortinaMetal')
  else for (let y = y0 + .14; y < y1; y += .16) panel(m, y, -.485, a1 - a0 - .06, .025, tinte(granateSuc, .6))
}
function letrasApiladas(g, texto, x, arriba, abajo, b, c) {
  const paso = (arriba - abajo) / texto.length
  for (const [k, l] of [...texto].entries()) if (l !== ' ') g.label(l, x, arriba - (k + .5) * paso, .045, b, paso * .86, c)
}
// Los cuerpos de las dos alas no se cruzan en ángulo recto: el de cada una
// arranca detrás del frente de la otra para no asomar por delante.
function cuerpoSuc(g, a0, a1, bajo0, bajo1, H) {
  volumen(g, bajo0, bajo1, -.55, -2.4, 0, 2.3, blanco)
  volumen(g, a0, a1, -.55, -10, 2.3, H, blanco)
  volumen(g, a0, a1, .06, -9.9, H, H + .1, 0xc9c5bb)
}
function camachoSuc(g, detalle) {
  const { W, H, panel, box, quad } = g, c = W * .47, techo = H + 1, gris = 0xd2cbbd
  // Cuerpo de la esquina: dos ventanales por planta.
  const paños = [[c + .3, (c + W) / 2 - .1], [(c + W) / 2 + .1, W - .22]], plantas = [3.05, 5.75, 8.45]
  if (!detalle) {
    cuerpoSuc(g, 0, W - 1, 0, W - .6, H)
    let y = 2.3
    for (const p of [...plantas, H]) { volumen(g, c, W, 0, -.55, y, p, blanco); y = p + 1.7 }
    for (const p of plantas) {
      volumen(g, c, W, .07, 0, p - .09, p, 0xe3dac8)
      for (const [a0, a1] of [[c, paños[0][0]], [paños[0][1], paños[1][0]], [paños[1][1], W]]) volumen(g, a0, a1, 0, -.55, p, p + 1.7, blanco)
    }
  }
  for (const p of plantas) for (const [a0, a1] of paños) ventanalSuc(g, detalle, a0, a1, p, p + 1.7, -.16, [.25, .5, .76])
  // Cuerpo sur: cinta de ventanas, piso volado, otra cinta y ático volado.
  const cintas = [[3.2, 4.65, -.28, 5], [5.75, 7.05, .55, 4], [7.75, 9.1, -.28, 5], [10.15, 11.45, .55, 4]]
  if (!detalle) {
    volumen(g, 0, c, -.55, -9.6, H, techo, blanco)
    volumen(g, 0, c - .1, 0, -.55, 2.3, 3.2, blanco)
    quad([0, 2.42, .5], [c - .35, 2.42, .5], [c - .35, 3.12, .02], [0, 3.12, .02], 0xb9b3a7)
    quad([0, 2.42, .02], [c - .35, 2.42, .02], [c - .35, 2.42, .5], [0, 2.42, .5], 0x8f897d)
    quad([c - .35, 2.42, .5], [c - .35, 2.42, .02], [c - .35, 3.12, .02], [c - .35, 3.12, .02], 0xa39d91)
    for (const [y0, y1] of [[4.65, 5.05], [7.5, 7.75], [9.1, 9.45]]) volumen(g, 0, c - .1, 0, -.55, y0, y1, blanco)
    for (const [y0, y1, v0, v1] of [[4.95, 7.5, 5.75, 7.05], [9.35, techo, 10.15, 11.45]]) {
      volumen(g, 0, c - .12, .7, -.55, y0, v0, blanco); volumen(g, 0, c - .12, .7, -.55, v1, y1, blanco)
      volumen(g, 0, .22, .7, -.55, v0, v1, blanco); volumen(g, c - 1.5, c - .12, .7, -.55, v0, v1, blanco)
    }
    volumen(g, 0, c - .1, .78, -9.4, techo, techo + .1, 0xc9c5bb)
    // Pies derechos de los bajos y zócalo de las persianas.
    for (const [a0, a1] of [[0, .22], [2.3, 2.6], [4.55, 4.8], [c - .1, c + .16], [c + 3.05, c + 3.42], [W - .34, W]]) volumen(g, a0, a1, 0, -.52, 0, 2.3, blanco)
    for (const [a0, a1] of [[.22, 2.3], [2.6, 4.55], [c + .16, c + 3.05]]) volumen(g, a0, a1, -.1, -.52, 0, .34, 0xcfc8ba)
    panel((4.8 + c - .1) / 2, 1.14, -.5, c - 4.9, 2.22, 0x1f1c1b)
    box(c, (2.3 + H) / 2, .06, .11, H - 2.3, .11, 0x4b3a36)
    volumen(g, 0, W, 0, -.55, 2.26, 2.34, gris)
  } else {
    for (let a = 4.92; a < c - .15; a += .13) panel(a, 1.14, -.47, .03, 2.2, 0x5a4540)
    letrasApiladas(g, 'CARNICERÍA', c + 3.235, 2.24, .75, .24, 0xb8322e)
    letrasApiladas(g, 'SAN MIGUEL', W - .17, 2.24, .55, .24, 0xb8322e)
  }
  for (const [y0, y1, d, n] of cintas) {
    const a0 = .22, a1 = d > 0 ? c - 1.5 : c - .25, b = (a1 - a0) / n
    for (let k = 0; k < n; k++) {
      ventanalSuc(g, detalle, a0 + k * b + .07, a0 + (k + 1) * b - .07, y0, y1, d, [.5])
      if (!detalle && k) volumen(g, a0 + k * b - .07, a0 + k * b + .07, d + .15, -.55, y0, y1, blanco)
    }
    if (!detalle && d < 0) { volumen(g, 0, a0 + .07, 0, -.55, y0, y1, blanco); volumen(g, a1 - .07, c, 0, -.55, y0, y1, blanco) }
  }
  persianaSuc(g, detalle, .22, 2.3, .34); persianaSuc(g, detalle, 2.6, 4.55, .34)
  persianaSuc(g, detalle, c + .16, c + 3.05, .34); persianaSuc(g, detalle, c + 3.42, W - .34, .06)
}
function persianasSuc(g, detalle) {
  if (g.p.lateral) return camachoSuc(g, detalle)
  const { W, H, panel, box, quad } = g, carne = 0xe3cbb2
  const plantas = [2.95, 5.65, 8.3], ejes = [[4.35, 6.35], [6.75, 9.1], [9.5, 12.1]]
  if (!detalle) {
    cuerpoSuc(g, 1, W, .6, W, H)
    volumen(g, 0, W, 0, -.55, 2.26, 2.6, blanco)
    volumen(g, 0, W, 0, -.55, H - .75, H, blanco)
    volumen(g, 0, 2.2, .06, -.55, 2.3, H, blanco); volumen(g, 12.1, W, 0, -.55, 0, H - .75, 0xe9e4d8)
    const bordes = [2.2, ...ejes.flat(), W]
    for (let i = 0; i < bordes.length; i += 2) volumen(g, bordes[i], bordes[i + 1], .04, -.55, 2.3, H, blanco)
    for (const y of plantas) for (const [a0, a1] of ejes) {
      // Antepecho y jambas en chaflán alrededor de cada ventanal.
      const b0 = a0 + .2, b1 = a1 - .12
      quad([a0, y - .35, 0], [a1, y - .35, 0], [b1, y + .35, -.42], [b0, y + .35, -.42], carne)
      quad([a0, y - .35, 0], [b0, y + .35, -.42], [b0, y + 1.98, -.42], [a0, y + 2.05, 0], 0xf0e4d2)
      quad([b1, y + .35, -.42], [a1, y - .35, 0], [a1, y + 2.05, 0], [b1, y + 1.98, -.42], carne)
      panel((a0 + a1) / 2, y + 2.17, -.02, a1 - a0, .36, blanco)
    }
    // Bajante de la medianera de los dos paños ciegos y pies derechos.
    box(2.3, (.1 + H) / 2, .1, .11, H - .1, .11, 0x4b3a36)
    for (const [a0, a1] of [[0, .32], [2.12, 2.48], [4.12, 4.4], [6.4, 6.68], [9.02, 9.3], [11.3, 12.1]]) volumen(g, a0, a1, .02, -.52, 0, 2.3, blanco)
    for (const [a0, a1] of [[.32, 2.12], [4.4, 6.4], [6.68, 9.02]]) volumen(g, a0, a1, -.06, -.52, 0, .32, 0xcfc8ba)
    volumen(g, 2.48, 4.12, .3, -.52, 0, .12, 0xdedad0)
    panel(3.3, 1.2, -.5, 1.64, 2.12, 0x1f1c1b)
    hoja(g, detalle, 9.3, 11.3, 2.24, 0x4a2b27, { d: -.48, hojas: 4, marco: 0x3f2723 })
  } else {
    // Reja plegable del zaguán, abierta por el centro.
    for (const x of [2.5, 3.72]) for (let k = 0; k < 4; k++) { g.line(x + k * .1, .2, x + k * .1 + .1, 2.2, -.46, .02, 0x7a5248); g.line(x + k * .1 + .1, .2, x + k * .1, 2.2, -.46, .02, 0x7a5248) }
    for (const y of [3.72, 6.4]) g.line(.1, y, 2.2, y + .22, .075, .018, 0x55524d)
    hoja(g, detalle, 9.3, 11.3, 2.24, 0x4a2b27, { d: -.48, hojas: 4, marco: 0x3f2723 })
  }
  for (const y of plantas) for (const [a0, a1] of ejes) ventanalSuc(g, detalle, a0 + .2, a1 - .12, y + .37, y + 1.98, -.42)
  persianaSuc(g, detalle, .32, 2.12, .32); persianaSuc(g, detalle, 4.4, 6.4, .32); persianaSuc(g, detalle, 6.68, 9.02, .32)
  ventanas(g, detalle, [[12.7, 13.9, 8.5, 10.1], [12.7, 13.9, 7.3, 8], [12.7, 13.9, 5.6, 6.8], [12.7, 13.9, 4.3, 5.1], [12.7, 13.9, 2.9, 3.8], [12.7, 13.9, 1.4, 2.4]], 0x6d625a, { tile: 'cortina', hojas: 2 })
}

// Vivienda señorial blanca de revoque almohadillado: dos plantas, balcón
// ciego sobre la puerta y alero profundo de canes oscuros.
function sillaresSuc(g, detalle) {
  const { W, H, panel, box } = g, muro = g.p.color, granate = 0x5b2a26, junta = 0xc6c0b4
  if (!detalle) {
    pano(g, 0, W, 0, .35, 0xb3aca0, .02)
    caja(g, 0, W, 4.35, 4.5, 0, .14, 0x8d837c)
    for (const x of [7.3, 9.7]) { caja(g, x, x + .62, 0, 8.4, 0, .16, muro); caja(g, x - .05, x + .67, 7.9, 8.4, 0, .24, muro) }
    // Alero en tres resaltos con sus canes.
    caja(g, 0, W, 8.45, 8.7, 0, .22, 0x3b3532)
    caja(g, 0, W, 8.7, 8.95, 0, .5, 0xdcd3be)
    caja(g, -.1, W + .1, 8.95, 9.1, 0, .95, 0x4a4340)
    caja(g, 7.1, 10.5, 9.1, 9.25, 0, 1.1, 0x4a4340)
    for (const x of [1, 6.7, W - .2]) box(x, 4.4, .12, .12, 8.8, .12, 0xb9b8b0)
  } else {
    for (const [y0, y1] of [[.5, 4.3], [4.7, 8.3]]) hiladas(g, 0, W, y0, y1, .52, .012, junta)
    for (let a = .3; a < W; a += .55) box(a, 8.6, .33, .13, .22, .62, 0x2e2927)
  }
  for (const x of [2.7, 5.4, 9, 12.9, W - .9]) {
    const b = 1.15
    vano(g, detalle, x - b / 2, x + b / 2, 5.45, 7.4, 0x4a3a34, { tile: 'cortina', reja: hierro, hojas: 2 })
    if (!detalle) caja(g, x - .75, x + .75, 5.24, 5.38, 0, .22, 0x6d5a55)
    if (x === 9) continue
    vano(g, detalle, x - b / 2, x + b / 2, 1.35, 3.1, 0x4a3a34, { tile: 'cortina', reja: hierro, hojas: 2 })
    if (!detalle) caja(g, x - .75, x + .75, 1.14, 1.28, 0, .22, 0x6d5a55)
  }
  hoja(g, detalle, 8.45, 9.6, 2.9, granate, { marco: 0x43201d, hojas: 2 })
}

// Edificio blanco de miradores quebrados que alternan de planta a planta,
// ático ciego volado y antejardín de cactos tras una verja granate.
function miradoresSuc(g, detalle) {
  const { W, H, panel, box, line } = g, tiza = 0xf0ece4, junta = 0xa9a59d, marron = 0x5a3230, fondo = -1.7
  const base = .55, piso = (k) => 2.75 + k * 3.05
  const D = (P) => P.map(([a, d]) => [a, d + fondo])
  const alas = [[1.9, 7.2], [7.4, 13.8], [14, 19]]
  if (!detalle) {
    suelo(g, 0, W, -.1, fondo, .3, 0x71824a)
    for (const [a, b] of [[0, 1.2], [15.8, W]]) cespedVivo(g, a, b, -.1, fondo, .3, 0x71824a)
    volumen(g, 1.2, 15.8, 0, fondo, 0, .3, 0x857b70)
    volumen(g, 0, W, fondo, -11, 0, H - .5, tiza)
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) {
      const [a0, a1] = alas[i], sale = k ? (i + k) % 2 ? 1.15 : .75 : .3, P = D(mirador(a0, a1, k ? .8 : .1, sale)), y = piso(k)
      prisma(g, P, y - .55, y + .75, tiza); prisma(g, P, y + .75, y + 2.05, 0x4a4846); prisma(g, P, y + 2.05, y + 2.5, tiza)
    }
    // Ático: caja ciega volada sobre los miradores.
    volumen(g, 1.5, W - 1.6, fondo + 1.35, fondo, H - 2.25, H, tiza)
    volumen(g, 1.4, W - 1.5, fondo + 1.4, fondo - 9, H, H + .12, 0xd6d1c6)
    volumen(g, 0, W, fondo + .05, fondo - 9, H - 3.1, H - 2.9, 0xd6d1c6)
    for (const [a0, a1] of [[2, 7], [7.5, 13.6], [14.2, 16.4]]) { panel((a0 + a1) / 2, base + 1.05, fondo + .02, a1 - a0, .85, 0xa9c0c4) }
    panel(17.6, 1.55, fondo + .02, 1.3, 2.5, 0x9ba2a0, 'cortinaMetal')
    volumen(g, 16.8, 18.4, 0, fondo, 0, .32, 0x8d4038)
    for (const x of [.55, W - .9]) for (const y of [3.6, 6.7, 9.8]) for (const t of [0, .38, .76]) panel(x, y + t, fondo + .02, .24, .24, 0x4b5258)
    // Cactos y matas del antejardín.
    for (const [x, h] of [[5.1, 2.6], [6.2, 1.9]]) g.planta('cactus', [[x, .3, -.9]], h - .2)
    for (const [k, x] of [2.6, 3.8, 8.4, 10, 11.6, 13.2, 15.1].entries()) mataViva(g, x, .3, -.9, .28, .42 + .07 * (k % 3))
  } else {
    for (const [a0, a1] of [[2, 7], [7.5, 13.6], [14.2, 16.4]]) { for (let x = a0; x <= a1 + .01; x += .21) panel(x, base + 1.05, fondo + .03, .025, .85, tiza); for (let y = base + .63; y < base + 1.5; y += .21) panel((a0 + a1) / 2, y, fondo + .031, a1 - a0, .025, tiza) }
    for (let y = 1.95; y < H - 3; y += .5) { panel(.95, y, fondo + .012, 1.9, .02, junta); panel(W - .95, y, fondo + .012, 1.9, .02, junta) }
    for (const x of [2.6, 8.4, 11.6]) line(x, .8, x + .25, 1.15, -.8, .04, 0xc04a5a)
  }
  for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) {
    const [a0, a1] = alas[i], sale = k ? (i + k) % 2 ? 1.15 : .75 : .3
    if (i === 2 && !k) continue
    vidriera(g, detalle, D(mirador(a0, a1, k ? .8 : .1, sale)), piso(k) + .78, piso(k) + 2.02, 0x4a332e, { paso: .5, tela: k ? 0xd9d6cc : 0x55534c })
    if (detalle) for (const y of [-.2, .2, .55]) { const P = D(mirador(a0, a1, k ? .8 : .1, sale)); for (let j = 1; j < 4; j++) { const [p, q] = [P[j - 1], P[j]]; g.quad([p[0], piso(k) + y, p[1] + .012], [q[0], piso(k) + y, q[1] + .012], [q[0], piso(k) + y + .02, q[1] + .012], [p[0], piso(k) + y + .02, p[1] + .012], junta) } }
  }
  cierro(g, detalle, .1, W - .1, .12, 2.05, 0, marron, { pilares: [.1, 2.4, 6.4, 9, 12, 15.1, 16.7, 18.5, W - .1], pie: 0x7d7468, paso: .2, ancho: .11 })
}

// Casa crema de la esquina de Petot: dos plantas de revoque rugoso,
// aleros quebrados de teja, balcón en la esquina y portada de piedra rosa.
function esquinaPetotSuc(g, detalle) {
  const { W, panel, box, quad, arch, mosaico } = g, muro = 0xe6dcc6, caoba = 0x6e3326, rosa = 0xb5766e, H = 5.75, lateral = g.p.lateral
  const gar = lateral ? 3.2 : 3.6, fin = lateral ? W : 15.2
  if (!detalle) {
    volumen(g, gar, fin, -.7, -9, 0, H, muro)
    volumen(g, gar, fin, 0, -.7, 2.95, H, muro)
    volumen(g, gar, fin, .15, -.7, 2.8, 2.98, cal)
    zocalo(g, .8, 0xc58f76, 'ladrillo', -.68, gar, fin)
    caja(g, gar, fin, 0, .8, -.7, -.66, 0xc79a80)
    // Alero con hastiales menudos sobre las ventanas.
    volumen(g, gar, fin, .55, -9.3, H, H + .16, cal)
    cuatroAguas(g, gar, fin, .4, -9.2, H + .16, 1.7, tejas, .2)
    for (const x of lateral ? [7] : [9.5]) {
      quad([x - 1.6, H + .1, .62], [x + 1.6, H + .1, .62], [x, H + 1.25, .62], [x, H + 1.25, .62], muro)
      quad([x - 1.7, H + .1, .7], [x, H + 1.35, .7], [x, H + 1.35, -2.6], [x - 1.7, H + .1, -2.6], tejas)
      quad([x, H + 1.35, .7], [x + 1.7, H + .1, .7], [x + 1.7, H + .1, -2.6], [x, H + 1.35, -2.6], tejas)
    }
    for (const x of lateral ? [5.4] : [7, 12.9]) { mosaico(x, 4.4, .02, .5, 2.3, 0xc98570, 'ladrillo', 2.3, 2.1) }
    if (!lateral) {
      // Cochera de alero propio y portada de la esquina.
      volumen(g, 0, gar, 0, -.35, 0, 2.7, muro)
      quad([-.1, 3.05, -.5], [-.1, 2.7, .65], [gar + .1, 2.7, .65], [gar + .1, 3.05, -.5], tejas)
      caja(g, -.1, gar + .1, 2.58, 2.72, 0, .66, cal)
      panel(1.9, 1.1, .02, 2.2, 2.1, 0x2c2e31)
      volumen(g, 15.2, W, 0, -.3, 0, 1.05, rosa)
      volumen(g, 16, 16.45, .12, -.4, 0, 2.6, rosa); volumen(g, 17.75, 18.2, .12, -.4, 0, 2.6, rosa)
      arch(17.1, 2.35, .12, .65, .55, .32, rosa, null, 14, .4)
      quad([15.8, 2.95, -.5], [15.8, 2.95, .3], [17.1, 3.45, .3], [17.1, 3.45, -.5], tejas); quad([17.1, 3.45, .3], [18.4, 2.95, .3], [18.4, 2.95, -.5], [17.1, 3.45, -.5], tejas)
      panel(17.1, 1.25, -.1, 1.3, 2.4, 0x2a2b2e)
      // Chaflán de la esquina, con el balcón entre las dos alas.
      const e = g.plano(15.2, -.7, 17.7, -3.2), L = 3.54
      e.panel(L / 2, H / 2, 0, L, H, muro); e.mosaico(L / 2, 1.5, .01, .7, 2.9, 0xe2c0b2, 'ladrillo', 2.3, 2.1); e.mosaico(L / 2, 4.4, .01, .8, 2.7, 0xe2c0b2, 'ladrillo', 2.3, 2.1)
      for (const [x, c] of [[.75, 0x2f2824], [2.75, 0x5a3a30]]) { e.panel(x, 4.15, .02, .95, 2.2, c); e.panel(x, 1.3, .02, .95, 2.4, c) }
      prisma(g, [[15.2, 0], [18.4, -3.2], [17.7, -3.2], [15.2, -.7]], 2.78, 2.98, cal)
      quad([15, H, .5], [18.9, H, -3.4], [17.2, H + 1.5, -5], [13.4, H + 1.5, -2.6], tejas)
      quad([15, H - .02, .5], [15.2, H - .02, -.9], [17.6, H - .02, -3.3], [18.9, H - .02, -3.4], cal)
    }
    for (const x of lateral ? [W - .3] : [6.95]) box(x, 2.9, .1, .1, 5.6, .1, 0xeee9dc)
  } else if (!lateral) {
    for (let x = .9; x < 3; x += .2) g.line(x, .15, x + .1, 2.1, .03, .02, 0x5a5d62)
    for (let k = 0; k < 9; k++) g.line(16.5 + k * .14, .1, 16.6 + k * .14, 2.4, -.08, .02, 0x5a5d62)
    g.plano(15.2, 0, 18.4, -3.2).railing(2.26, 3, 0, 4.5, .9, 0x2f3033, true)
    cierro(g, true, 15.25, 15.95, 1, 2.6, -.1, 0x33302e)
  }
  const altas = lateral ? [[3.7, 4.6], [6.4, 7.4], [8.7, 9.6]] : [[4.6, 5.6, 1], [7.3, 8.3], [9.7, 10.7], [11.3, 12.2]]
  ventanas(g, detalle, altas.map(([a0, a1, chica]) => [a0, a1, chica ? 4.2 : 3.9, chica ? 4.85 : 5.4]), caoba, { tile: 'cortina', hojas: 1, d: .03 })
  const bajas = lateral ? [[4, 5, 1.5, 2.55], [7.4, 8.6, 1.4, 2.6]] : [[4.3, 4.9, 1.1, 2.6], [5.6, 6.2, 1.1, 2.6], [7.4, 8.5, 1.5, 2.6], [9.2, 10.8, 1.1, 2.65], [11.7, 12.5, 1, 2.6]]
  ventanas(g, detalle, bajas, caoba, { tile: 'cortina', reja: 0x3b3a39, d: -.66 })
}

// Sucre, acera norte, Petot–Camacho ───────────────────────────────────

// Tapia de adobe con cresta de teja y el mural de la calavera (murales.js).
function calaveraSuc(g, detalle) {
  const { W, H, line, box } = g, adobe = g.p.color
  if (!detalle) {
    volumen(g, 0, W, 0, -.45, 0, H, adobe)
    volumen(g, 4.1, 7.3, 0, -.45, H, H + .55, adobe)
    pano(g, 4.7, 5.7, .1, 2, 0x8a3430, .012)
    for (const s of [0, 1]) for (let a = 0; a < W; a += .3) if ((a > 4.1 && a < 7.3) === !!s) box(a + .15, H + .06 + s * .55, 0, .2, .12, .62, a % .6 < .3 ? 0x9c5a45 : 0xb0705a)
  } else {
    garabato(g, 4.4, 6.4, 2.6, 0x7fc0cf, .02)
    line(5, .5, 5.5, 1.5, .02, .05, 0xe5e2da)
  }
  muralCalavera(g, detalle)
}

// Torre de ocho plantas: muro cortina ahumado escalonado, machón de
// ladrillo con sus luminarias y pisos crema con repisas pardas.
function cristalSuc(g, detalle) {
  const { W, H, panel, mosaico, box, ring } = g, crema2 = 0xe5d8b8, pardo = 0x6f5747, ahumado = 0x2f3a44
  if (!detalle) {
    volumen(g, 0, W, 0, -11, 2.75, H - .5, crema2)
    volumen(g, 0, W, -.35, -11, 0, 2.75, 0xcbb590)
    volumen(g, 0, W, .12, -.4, 2.45, 2.95, 0x8c7a68)
    // Muro cortina en dos planos y machón de ladrillo.
    volumen(g, .1, 3, .35, 0, 2.95, H, ahumado); volumen(g, 3, 4.6, .7, 0, 2.95, H + .5, ahumado)
    volumen(g, 4.6, 5.9, .85, 0, 2.95, H + .5, 0x9c6455)
    mosaico(5.25, (H + 3.4) / 2, .86, 1.3, H - 2.4, 0xdcae9f, 'ladrillo', 2.3, 2.1)
    volumen(g, 0, 6, .95, -2, H + .5, H + .75, pardo); volumen(g, 5.9, W, .4, -2, H - .6, H - .2, pardo)
    for (let k = 0; k < 8; k++) {
      const y = 3.35 + k * 1.72
      for (const [a0, a1, d] of [[.2, 2.95, .36], [3.05, 4.55, .71]]) panel((a0 + a1) / 2, y + .82, d, a1 - a0, 1.2, k % 3 ? 0x4b5a67 : 0x59606a)
      if (k < 8) { volumen(g, 8.4, W + .02, .22, 0, y + 1.32, y + 1.62, crema2); box(7.75, y + .12, .12, 1.75, .12, .26, pardo) }
      ring(5.35, y + .9, .88, 0, 0, .08, 0x2a2826, 10)
    }
    // Portal: cochera de tablas, vestíbulo con gradas y jardinera.
    panel(1.9, 1.2, -.32, 2.6, 2.3, 0x5e3a22); panel(4.4, 1.2, -.32, .5, 2.3, 0xb79a6c, 'piedra')
    panel(5.1, 1.55, -.32, .7, 1.4, 0xd9d2c0)
    panel(6.5, 1.35, -.32, .85, 2.3, 0x2f2523); panel(7.5, 1.35, -.32, .9, 2.4, 0x3f1f1a)
    for (let k = 0; k < 3; k++) volumen(g, 5.9, 8, .45 - k * .22, -.35, k * .14, .14 + k * .14, 0xa5392f)
    box(8.5, .5, .05, .8, .5, .5, 0xb79a6c); mataViva(g, 8.5, .73, .05, .32, .5)
  } else {
    for (let k = 0; k <= 8; k++) for (const [a0, a1, d] of [[.1, 3, .38], [3, 4.6, .73]]) { const y = 2.98 + k * 1.72; if (y < H) panel((a0 + a1) / 2, y, d, a1 - a0, .3, 0x232b33) }
    for (const [a, d] of [[.15, .38], [.85, .38], [1.55, .38], [2.25, .38], [2.93, .38], [3.05, .73], [3.55, .73], [4.05, .73], [4.55, .73]]) panel(a, (H + 2.95) / 2, d + .004, .05, H - 2.95, 0x1d242b)
    for (let y = .3; y < 2.3; y += .2) panel(1.9, y, -.3, 2.6, .025, 0x3f2514)
    for (let k = 0; k < 8; k++) panel(6.12 + k * .11, 1.35, -.29, .025, 2.3, 0xcfccc4)
  }
  for (let k = 0; k < 7; k++) { const y = 3.35 + k * 1.72; vano(g, detalle, 7, 8.5, y + .22, y + 1.12, 0x3b3532, { tile: 'espejo', hojas: 2 }) }
}

// Casa de miradores en zigzag: revoque crema con filetes rojos, ventanas
// que doblan la esquina y bajos de cemento tras una reja granate.
function zigzagSuc(g, detalle) {
  const { W, H, panel, quad } = g, rojo = 0xa8353a, tiza = 0xf0e9d8, gris = 0x8d8a85, pino = 0xb67a3c
  const P = [[0, .5], [2.35, .5], [3.05, .08], [3.75, .62], [4.55, .08], [5.35, .5], [W, .5]]
  if (!detalle) {
    volumen(g, 0, W, 0, -8, 0, H, gris)
    prisma(g, P, 2.75, H, tiza, 0xcfc8b8)
    volumen(g, -.02, .02, .5, 0, 2.75, H, tiza); volumen(g, W - .02, W + .02, .5, 0, 2.75, H, ladrillo)
    // Faldón rojo sobre el garaje.
    quad([-.05, 2.62, .05], [2.5, 2.62, .05], [2.5, 2.42, .75], [-.05, 2.42, .75], 0x9a3a36)
    pano(g, .1, 2.4, 0, 2.45, 0xdad6cc, .01)
  }
  const cara = (y, h, c, e = .02) => { for (let i = 1; i < P.length; i++) quad([P[i - 1][0], y, P[i - 1][1] + e], [P[i][0], y, P[i][1] + e], [P[i][0], y + h, P[i][1] + e], [P[i - 1][0], y + h, P[i - 1][1] + e], c) }
  if (!detalle) { for (const y of [3.05, 5.15, 5.6]) cara(y, .07, rojo); cara(H - .1, .14, rojo, .06) }
  for (const Q of [[[.55, .5], [2.35, .5], [2.75, .26]], [[3.3, .27], [3.75, .62], [4.25, .285]], [[5.05, .34], [5.35, .5], [7.6, .5]]]) {
    vidriera(g, detalle, Q, 3.5, 4.85, rojo, { paso: .58, barras: [.2, .4, .6, .8], tela: 0xd8c8a0, vidrio: 0x55606a, junta: .08 })
    if (!detalle) for (let i = 1; i < Q.length; i++) quad([Q[i - 1][0], 3.38, Q[i - 1][1] + .1], [Q[i][0], 3.38, Q[i][1] + .1], [Q[i][0], 3.47, Q[i][1] + .1], [Q[i - 1][0], 3.47, Q[i - 1][1] + .1], rojo)
  }
  hoja(g, detalle, .55, 2.15, 2.3, pino, { marco: 0x8a5a2a, hojas: 3, montante: .3 })
  hoja(g, detalle, 3.2, 4.2, 2.3, pino, { marco: 0x8a5a2a, hojas: 1, montante: .25 })
  vano(g, detalle, 5, 6.9, 1.35, 2.4, pino, { tile: 'cortina', reja: 0xb68a4a, hojas: 3 })
  hoja(g, detalle, 7.6, 8.4, 2.2, 0x6a3a2c)
  cierro(g, detalle, 2.55, W - .15, .15, 1.95, .75, rojo, { pilares: [2.55, 3.1, 4.3, 5.6, 7.5, W - .15], ancho: .1 })
}

// Sucre, acera sur, Linares–Baptista ──────────────────────────────────

// Portón herrumbrado entre dos machones de piedra y tramos de reja.
function machonesSuc(g, detalle) {
  const { W, panel, box, line } = g, oxido = 0x8c4b44, piedra = 0xa29b8f, m = W * .5
  if (!detalle) {
    suelo(g, 0, W, -.2, -9, .04, 0x8c8371)
    volumen(g, .1, 1, .1, -.3, 0, .9, 0xb9b2a5); volumen(g, W - 1.4, W, .1, -.3, 0, .9, 0xb9b2a5)
    for (const x of [1.35, W - 1.65]) { volumen(g, x - .4, x + .4, .22, -.58, 0, 3.15, piedra); g.quad([x - .42, 3.15, .24], [x + .42, 3.15, .24], [x, 3.5, -.18], [x, 3.5, -.18], piedra); g.quad([x + .42, 3.15, -.6], [x - .42, 3.15, -.6], [x, 3.5, -.18], [x, 3.5, -.18], piedra) }
    panel(m - .15, .5, 0, W - 3.8, .95, oxido)
    volumen(g, .3, W - .4, -7, -10, 0, 3.2, 0xb9a58a)
    dosAguas(g, .3, W - .4, -7, -10, 3.2, .9, 0xa9aca8, { vuelo: .3 })
  } else {
    const a0 = 1.78, a1 = W - 2.08, L = a1 - a0
    for (let k = 0; k <= 18; k++) panel(a0 + k * L / 18, 1.5, .02, .03, 2.8, oxido)
    for (const y of [.95, 2.7]) box((a0 + a1) / 2, y, .02, L, .06, .05, oxido)
    line(a0, 1, a0 + L / 2, 2.7, .04, .06, oxido); line(a1, 1, a0 + L / 2, 2.7, .04, .06, oxido)
  }
  cierro(g, detalle, .1, .95, .9, 2.6, 0, oxido); cierro(g, detalle, W - 1.25, W - .05, .9, 2.6, 0, oxido)
}

// Casa salmón de vidrios azules: planta baja de puertas blancas de forja,
// paño corrido de espejo y dos plantas voladas sobre el muro.
function espejoSuc(g, detalle) {
  const { W, H, panel, mosaico, box } = g, salmon = 0xe2b48f, naranja = 0xd08a3e, azul = 0x2c5aa6, madera = 0x7a5636
  if (!detalle) {
    volumen(g, 0, W, 0, -9, 0, H, salmon)
    volumen(g, 0, W, .95, 0, 6.6, H, 0xeedfc9)
    for (const x of [0, W]) { const s = x ? 1 : -1; for (let k = 0; k < 4; k++) volumen(g, x - .02, x + .02 * (1 + (s > 0)), 0, -9, k * 2.6 + .1, k * 2.6 + 2.45, ladrillo) }
    volumen(g, 0, W, 1, 0, 6.45, 6.65, 0xf3ead9)
    volumen(g, 0, W, 1.02, .9, 8.4, 8.55, madera); volumen(g, 0, W, 1.02, .9, 8.75, 8.85, madera)
    volumen(g, -.1, W + .1, 1.25, -9, H, H + .16, madera)
    pano(g, .1, .85, 4.7, 6.45, naranja, .02); pano(g, 7.1, W, 3.9, 6.45, naranja, .02)
    pano(g, .9, 2.9, 4.6, 6.3, azul, .02, 'espejo'); pano(g, 3.1, 7.05, 4.1, 5.95, azul, .02, 'espejo')
    panel(W / 2, .25, .012, W, .5, 0x9b948a)
    panel(4.35, 1.15, .015, 2.9, 2.25, 0x8a7a68); panel(6.55, 1.15, .015, 1.15, 2.25, 0x4a3a34)
  } else {
    for (const y of [4.7, 5.3]) panel(5.07, y, .035, 3.95, .035, 0x1d3a70)
    for (const x of [3.1, 4.1, 5.1, 6.1, 7.05]) panel(x, 5.02, .036, .045, 1.85, 0x1d3a70)
    for (const x of [.9, 1.9, 2.9]) panel(x, 5.45, .036, .045, 1.7, 0x1d3a70)
    // Forja blanca del portón y de la puerta.
    for (const [a0, a1, c] of [[2.9, 4.33, 0xf2f1ec], [4.37, 5.8, 0xf2f1ec], [6, 7.1, 0x45474a]]) {
      const n = Math.round((a1 - a0) / .16)
      for (let k = 0; k <= n; k++) panel(a0 + k * (a1 - a0) / n, 1.15, .06, .035, 2.25, c)
      for (const y of [.08, .8, 1.5, 2.25]) panel((a0 + a1) / 2, y, .062, a1 - a0, .05, c)
      for (const y of [.45, 1.15, 1.88]) for (let x = a0 + .24; x < a1 - .1; x += .32) g.ring(x, y, .064, .1, .13, .025, c, 10)
    }
  }
  vano(g, detalle, .7, 2.5, 1.1, 4.1, 0x3a3f46, { tile: 'cortina', reja: 0x35363a, hojas: 2 })
  for (const [a0, a1] of [[1, 3], [4.6, 6.8]]) vano(g, detalle, a0, a1, 9.3, 10.5, madera, { d: .98, tile: 'espejo', hojas: 3 })
}

// Baptista, acera este ────────────────────────────────────────────────

// Casa crema a dos aguas detrás de un murete ondulado, con cochera y
// terraza a ras de la calle en su lado norte.
function onduladaBap(g, detalle) {
  const { W, panel, quad, railing, box } = g, muro = 0xe3d6b4, granate = 0x5c2a26, f = -2.6
  if (!detalle) {
    suelo(g, 0, 7.6, -.2, f, .05, 0x8d8573)
    volumen(g, .3, W - .7, f, -10, 0, 5.1, muro)
    for (const d of [f, -10]) quad([.3, 5.1, d], [W - .7, 5.1, d], [5.4, 6.35, d], [5.4, 6.35, d], muro)
    dosAguas(g, .3, W - .7, f, -10, 5.12, 1.27, 0xb06a4c, { paralela: false, vuelo: .5 })
    volumen(g, 7.6, W - 1, 0, f, 0, 3, muro); volumen(g, 7.5, W - .95, .12, f, 3, 3.15, cal)
    volumen(g, W - 1, W, 0, -.3, 0, 2.3, muro)
    pano(g, 8.4, 10.8, .05, 2.3, granate, .02, 'metal')
    pano(g, W - .95, W - .12, .05, 2.15, 0x7a3a34, .02)
    // Murete de ondas entre pilares apuntados.
    const onda = (a) => .55 + .95 * Math.pow(Math.abs(Math.cos((a - .3) / 3.4 * Math.PI)), 3)
    for (let a = .1; a < 7.4; a += .3) quad([a, 0, .02], [a + .3, 0, .02], [a + .3, onda(a + .3), .02], [a, onda(a), .02], cal)
    for (let a = .1; a < 7.4; a += .3) quad([a + .3, 0, -.16], [a, 0, -.16], [a, onda(a), -.16], [a + .3, onda(a + .3), -.16], cal)
    panel(5.6, 1.35, f + .02, .85, 2.2, 0x8a5230)
  } else {
    for (const y of [.8, 1.05, 1.3, 1.55]) box(3.7, y, -.07, 6.9, .035, .035, granate)
    railing(9.7, 3.15, .02, 3.6, .75, 0x8d8a80)
    for (const s of lados) g.line(9.6 + s * 1.2, .1, 9.6, 1.2, .04, .03, 0x3d1a18), g.line(9.6 + s * 1.2, 2.3, 9.6, 1.2, .04, .03, 0x3d1a18)
  }
  for (const [a0, a1, y0, y1] of [[1.4, 3.4, 3.6, 4.5], [4.5, 6.2, 3.6, 4.5], [1.4, 3.4, 1.35, 2.45], [8.4, 10.6, 3.6, 4.6]]) vano(g, detalle, a0, a1, y0, y1, granate, { d: f + .03, tile: 'cristal', hojas: 4 })
}

// Casa verde esmeralda con balcón volado de antepecho macizo.
function esmeraldaBap(g, detalle) {
  const { W, H, box, panel } = g, verde = g.p.color, crema2 = 0xd9d2b8
  if (!detalle) {
    pano(g, 0, W, 0, .75, 0xc8bda2, .012)
    caja(g, 0, W, 3.75, 3.95, 0, .3, crema2); caja(g, 0, W, H - .3, H, 0, .85, crema2)
    pano(g, 1.2, 4, 4.4, 5, tinte(verde, .86), .02)
    // Balcón de la mitad norte.
    pano(g, 5.4, W, 3.95, H - .3, tinte(verde, .82), .015)
    caja(g, 5.4, W, 3.75, 3.95, 0, 1.1, crema2)
    caja(g, 5.4, 7.2, 3.95, 4.8, 1, 1.1, verde); caja(g, 8, W, 3.95, 4.8, 1, 1.1, verde)
    caja(g, 5.4, W, 4.8, 4.9, .95, 1.15, crema2); caja(g, W - .1, W, 3.95, 4.8, 0, 1.1, verde)
    box(7.6, 4.4, 1.05, .16, .9, .16, crema2)
  }
  ventanas(g, detalle, [[1.35, 3.8, 5.15, 6.65], [5.9, 8, 5, 6.1]], crema2, { tile: 'visillo', hojas: 3 })
  if (!detalle) for (const x of [1.6, 3.55]) panel(x, 5.9, .06, .45, 1.45, 0xe6e0cc)
  vano(g, detalle, 6, 8.1, 1.5, 2.8, 0xefece2, { tile: 'visillo', reja: 0xefece2, hojas: 4 })
  hoja(g, detalle, 1.1, 3.5, 2.85, 0xe9e7de, { marco: 0xcfccc2, hojas: 4, montante: .3 })
}

// Murguía, acera sur ──────────────────────────────────────────────────

// Escuelita entre árboles: portón verde, verja sobre murete de piedra con
// machones y el pabellón blanco de cuatro aguas al fondo del jardín.
function jardinMur(g, detalle) {
  const { W, box, panel } = g, verde = 0x2f8a55, piedra = 0xa58a78, claro = 0xe9ece4
  const machones = [3.55, 6.9, 9.15, 11.4, 13.7, W - .25]
  if (!detalle) {
    suelo(g, 3.5, W, -.3, -7, .05, 0x7c8a54); cespedVivo(g, 3.5, W, -.3, -5.2, .05, 0x7c8a54); suelo(g, 0, 3.4, -.2, -14, .05, 0x9b917e)
    volumen(g, 4.8, W, -5.2, -12, 0, 3.1, claro)
    cuatroAguas(g, 4.8, W, -5.2, -12, 3.1, 1.7, 0xaab9c0, .5)
    volumen(g, .1, 4.6, -11, -15, 0, 3, 0xb5584a); dosAguas(g, .1, 4.6, -11, -15, 3, 1.1, 0xb06a5c)
    pano(g, .1, 3.3, .08, 2.35, 0x24a05a, .02, 'metal')
    volumen(g, 3.4, W, .1, -.2, 0, .85, piedra)
    for (const x of machones) { box(x, 1.25, -.05, .46, 2.5, .46, piedra); box(x, 2.53, -.05, .56, .08, .56, 0xc9b8a4) }
    box(.02, 1.4, -.05, .3, 2.8, .4, 0xa5927a)
    for (const [x, d, h] of [[5.3, -3.2, 5.6], [10.4, -2.6, 6.4], [14.6, -3.6, 5.2]]) ramas(g, x, d, h)
    for (let x = 6.6; x < W - .5; x += 1.55) panel(x, 1.8, -5.17, .9, 1.6, 0x2f7d58)
  } else {
    for (let x = 6.6; x < W - .5; x += 1.55) for (const s of [-.24, .24]) panel(x + s, 1.85, -5.15, .3, 1.3, 0xd6dcd4)
    for (let x = .5; x < 3.2; x += .4) panel(x, 1.2, .035, .03, 2.2, 0x157a3e)
    panel(1.7, 1.2, .036, .06, 2.2, 0x0f6a34)
  }
  machones.slice(1).forEach((x, i) => cierro(g, detalle, machones[i] + .24, x - .24, i === 1 ? .1 : .85, 2.2, -.05, 0x4f9a72, { paso: .13 }))
}

// Árbol podado del patio.
export function ramas(g, x, d, h) {
  g.arbol(x, d, h, 'pruned')
}

// Casa blanca de cubierta en diente: dos cuerpos altos inclinados a los
// lados de un balcón, zócalo de piedra y cocheras de cuarterones.
function dienteMur(g, detalle) {
  const { W, quad, railing, box } = g, tiza = 0xeee7d3, caoba = 0x4d2a2a, H = 4.6
  if (!detalle) {
    volumen(g, 0, W, 0, -8, 0, 2.45, tiza)
    pano(g, 0, W, 0, .75, 0xa79a86, .012); zocalo(g, .7, 0xb5a893, 'piedra', .014, 4.6, W)
    for (const [a0, a1, y0, y1] of [[0, 3.2, 4.75, 5.75], [4.9, W, 5.35, 4.7]]) {
      volumen(g, a0, a1, .75, -8, 2.45, Math.min(y0, y1), tiza)
      for (const d of [.75, -8]) quad([a0, Math.min(y0, y1), d], [a1, Math.min(y0, y1), d], [a1, y1, d], [a0, y0, d], tiza)
      quad([a0, y0, .85], [a1, y1, .85], [a1, y1, -8], [a0, y0, -8], 0xd9cdb4)
      for (const [a, y] of [[a0, y0], [a1, y1]]) quad([a, 2.45, .75], [a, 2.45, -8], [a, y, -8], [a, y, .75], tiza)
    }
    volumen(g, 3.2, 4.9, 0, -8, 2.45, H, 0xe3d9c0); volumen(g, 3.1, 5, .9, 0, H, H + .16, 0xd9b98a)
    volumen(g, 3.2, 4.9, .75, 0, 2.4, 2.6, tiza); volumen(g, 3.2, 4.9, .75, .65, 2.6, 3.4, tiza)
  }
  hoja(g, detalle, .3, 2.75, 2.25, caoba, { marco: 0x33201f, hojas: 4 })
  hoja(g, detalle, 3.35, 4.25, 2.2, caoba, { marco: 0x33201f, hojas: 1 })
  ventanas(g, detalle, [[4.7, 5.5, 1.05, 2.1], [5.9, W - .5, 1.05, 2.1]], 0xe9e4d4, { tile: 'cortina', reja: 0xe9e4d4 })
  ventanas(g, detalle, [[.55, 2.6, 3.6, 4.75, { d: .78, hojas: 4 }], [5.5, 7.6, 3.5, 4.5, { d: .78, hojas: 4 }], [3.5, 4.6, 3.3, 4.4, { hojas: 2 }]], 0x5a4030, { tile: 'cortina' })
}

// Casa amarilla y granate con balcón corrido de barandilla blanca.
function balconMur(g, detalle) {
  const { W, H, box } = g, amarillo = 0xe9c98a, granate = 0x7c4038, blanca = 0xf2f0e9
  if (!detalle) {
    volumen(g, 0, W, 0, -8, 0, 3.4, 0xeadfcb); volumen(g, 0, W, -1.1, -8, 3.4, H, amarillo)
    volumen(g, 0, 4.4, .75, -1.1, 3.4, H, amarillo)
    pano(g, 0, W, 0, 1.35, granate, .014)
    volumen(g, 0, W, .85, 0, 3.25, 3.45, granate); volumen(g, -.1, W + .1, 1.05, -8.2, H, H + .26, 0xa04c40)
    pano(g, 8.4, W, 3.45, H, granate, -1.08)
  } else {
    g.railing((4.4 + W) / 2, 3.45, .78, W - 4.5, .95, blanca, true)
    for (const x of [4.6, W - .1]) box(x, 3.95, .78, .07, 1, .07, blanca)
  }
  vano(g, detalle, .8, 3.1, 4.25, 5.6, 0x7a3a34, { d: .78, tile: 'cortina', reja: blanca, hojas: 4 })
  vano(g, detalle, .9, 3, 1.95, 3, blanca, { tile: 'cortina', reja: blanca, hojas: 3 })
  vano(g, detalle, 6, 7.6, 3.6, 5.6, 0x5f3a2c, { d: -1.06, tile: 'cortina', hojas: 2 })
  hoja(g, detalle, 4.6, 7, 2.6, 0x6b3428, { marco: 0x4a221b, hojas: 4 })
  hoja(g, detalle, 7.9, 8.8, 2.4, 0x6b3428, { marco: 0x4a221b, hojas: 1 })
}

// Casa blanca de pérgola calada, torre salmón retirada y bajos de
// ladrillo oscuro con junta clara.
function pergolaMur(g, detalle) {
  const { W, box, panel, mosaico } = g, tiza = 0xf2efe7, salmon = 0xb98472, crema2 = 0xe9d3a2, pardo = 0x8a4a3a
  if (!detalle) {
    volumen(g, 0, 2, -.6, -8, 0, 8.6, salmon); volumen(g, 0, 3.6, -1.6, -8, 5, 8.6, salmon)
    volumen(g, 1.6, W, 0, -8, 0, 2.55, crema2)
    volumen(g, 1.6, 4, .6, -8, 2.55, 6.4, tiza); volumen(g, 4, 5.9, 0, -8, 2.55, 5.9, crema2); volumen(g, 5.9, W, .6, -8, 2.55, 6.35, tiza)
    mosaico((1.6 + W) / 2, .55, .012, W - 1.6, 1.1, 0xb39a90, 'ladrillo', 2.3, 2.1); mosaico(8.7, 1.35, .014, 2.8, 2.6, 0xb39a90, 'ladrillo', 2.3, 2.1)
    mosaico(.8, 1.35, -.58, 1.6, 2.7, 0xb39a90, 'ladrillo', 2.3, 2.1)
    // Aleta alta y casetones del remate.
    volumen(g, 2.2, 2.5, .75, -1.4, 5.9, 8.3, crema2); volumen(g, 2.5, 3.6, .1, -1.4, 6.4, 6.55, tiza)
    for (const x of [2.8, 3.4]) { panel(x, 6.1, .61, .36, .32, 0x4b433c) }
    panel(7.9, 5.85, .61, 2, .36, 0x9a7f68); volumen(g, 5.8, W + .05, .7, .55, 5.4, 5.5, 0xddd8cc)
    for (const [x, y] of [[2.1, 4.4], [2.1, 4.75], [2.1, 5.1], [5.2, 4], [5.2, 4.35], [5.2, 4.7]]) box(x, y, x < 3 ? .64 : .04, 1, .12, .1, 0x3f3a36)
    panel(7.8, 5.85, .62, .05, .36, tiza)
  }
  hoja(g, detalle, .2, 1.1, 2.4, 0x4a2a22, { d: -.55, hojas: 1 })
  hoja(g, detalle, 7.4, 9.7, 2.2, 0x6b2f22, { marco: 0x44201a, hojas: 4 })
  ventanas(g, detalle, [[2.4, 3.2, 1.25, 2.3], [4.3, 5.3, 1.25, 2.1]], 0x3f3a36, { tile: 'cristal' })
  ventanas(g, detalle, [[2.7, 3.5, 3.3, 5], [6.2, 9.1, 3.6, 4.9]], 0x3f3a36, { d: .63, tile: 'cortina', hojas: 3 })
  vano(g, detalle, .6, 1.6, 6.4, 7.2, 0x4a3a34, { d: -.57, tile: 'cristal' })
}

// Cierre de chapa de un solar: tableros pardos y planchas grises con restos
// de carteles. El portón amarillo queda en el chaflán (fachadasPetotSur.js).
function chapasMur(g, detalle) {
  const { W, box } = g
  for (const [i, [a0, a1, h, c, c2]] of [[0, 7.4, 2.35, 0x5e423d, 0x9c8674], [7.4, 9.9, 2.2, 0x6d4f47, 0xa08c7c], [9.9, 10.7, 1.9, 0x4d3a36, 0x54403b], [10.7, 13.3, 2.8, 0x9a8f84, 0x8b9196], [13.3, W, 2.9, 0x7f8a93, 0x948b82]].entries()) {
    if (!detalle) volumen(g, a0, a1, .02, -.03, 0, h - .06, c)
    calaminas(g, detalle, a0, a1, h, .026, { semilla: 60 + i, tonos: [c, tinte(c, .92), c2], desnivel: .07, rojas: .2 })
  }
  if (!detalle) {
    suelo(g, 0, W, -.2, -9, .04, 0xa0967f)
    for (const x of [0, 3.3, 6.6, 9.9, 13.3]) box(x, 1.35, -.1, .12, 2.7, .12, 0x5d5148)
  } else {
    // Dos hileras de campañas azules y rosadas, más enteras en las planchas de la esquina.
    pegada(g, 2.2, 9.8, .62, 2, .07, [[0xd3a3b6, 0xf2ecee, 0x6d5a7c], [0x5f8fbb, 0xeceae2, 0xb9c9d8], [0xd9d3c4, 0x4d5a66]], { semilla: 51, b: .44, h: .56, falta: .24, mezcla: true })
    jirones(g, 1.8, 9.9, 1.15, .95, .088, { semilla: 52, densidad: 24 })
    pegada(g, 10.8, W - .1, .3, 3, .07, [[0x3f8abf, 0xf0efe8, 0xb9cbd6], [0xd98fb0, 0xf4eef0, 0x7a5a86], [0xdfe5e8, 0x3f8abf, 0x9fb6c6]], { semilla: 53, b: .5, h: .62, falta: .08, mezcla: true })
  }
}

// Petot y Camacho al sur de Sucre ─────────────────────────────────────

// Edificio crema de seis plantas con dos cuerpos cilíndricos, cantos
// verdes y tubos turquesa; en los bajos, persiana y puertas de madera.
function cilindrosPet(g, detalle) {
  const { W, H, panel, round } = g, muro = 0xe6e0d0, verde = 0x3f8f72, arena = 0xd8c39a
  const norte = g.plano(0, -11, 0, 0)
  if (!detalle) {
    volumen(g, 0, W, 0, -11, 0, H, muro)
    for (const x of [3.1, 8.1]) for (let k = 0; k < 6; k++) {
      const y = 3.3 + k * 2.6
      round(x, y, y + 1.05, -.35, 1.5, arena, 1.5, 16); round(x, y + 1.05, y + 2.35, -.35, 1.4, 0x3c5a52, 1.4, 16)
      round(x, y + 2.35, y + 2.6, -.35, 1.55, verde, 1.55, 16); round(x, y - .06, y + .08, -.35, 1.56, verde, 1.56, 16)
    }
    // Medianera norte hacia Sucre: fajas de ventanas apaisadas y bloques de vidrio (panorámica 2015).
    for (let k = 0; k < 5; k++) {
      const y = 6.2 + k * 2.55
      for (const [x, b, h] of [[1.7, 2.2, .72], [4.5, 1.0, .72], [6.6, 1.1, .68], [8.8, 2.2, .72]]) {
        norte.panel(x, y, .02, b + .14, h + .14, 0x5a5850)
        norte.panel(x, y, .03, b, h, (k + Math.round(x)) % 2 ? 0x7b8b86 : 0x556368)
      }
    }
    for (const x of [4.9, 5.6, 6.3]) round(x, 3.2, H + .3, .22, .1, 0x4fae96, .1, 8)
    volumen(g, 0, W, .35, -11, H, H + .48, 0x5a4a3c)
    panel(2, 1.3, .02, 2.8, 2.5, 0xa9a49a, 'cortinaMetal'); panel(9.4, 1.3, .02, 1.4, 2.5, 0x9a9488, 'cortinaMetal')
    volumen(g, 4, 7.6, .2, 0, 2.7, 3.15, 0xb5a28a)
  } else {
    for (const x of [3.1, 8.1]) for (let k = 0; k < 6; k++) for (let i = 1; i < 8; i++) {
      const t = Math.PI * i / 8, y = 3.3 + k * 2.6
      g.box(x + 1.42 * Math.cos(t), y + 1.7, -.35 + 1.42 * Math.sin(t), .06, 1.3, .06, 0xb7913f)
    }
    for (let k = 0; k < 5; k++) {
      const y = 6.2 + k * 2.55
      for (const [x, b] of [[1.7, 2.2], [8.8, 2.2]]) norte.panel(x, y, .035, .05, .7, 0x3f4345)
    }
  }
  hoja(g, detalle, 4.1, 5.4, 2.55, 0xa8743a, { marco: 0x7a5226 }); hoja(g, detalle, 6.1, 7.4, 2.55, 0xa8743a, { marco: 0x7a5226 })
}

// Torre beige de doce plantas: retícula apaisada hacia Petot, columna vertical
// de logias rehundidas de antepecho terracota en el costado sur (frente al
// Postel) y ventanas con balcones salientes en la cara este hacia el parque.
function torreBlancaPet(g, detalle) {
  const { W, H, panel } = g, muro = 0xe1d8c5, canto = 0xcbc1ac, terracota = 0x9d5c3e, D = -15
  const n = Math.round(W / 2.45), b = W / n, pisos = Math.floor((H - 4) / 2.72)
  const sur = g.plano(W, 0, W, D), este = g.plano(W, D, 0, D), norte = g.plano(0, D, 0, 0)
  if (!detalle) {
    volumen(g, 0, W, 0, D, 0, H, muro)
    volumen(g, 0, W, .48, 0, 3.3, 3.7, canto); volumen(g, 0, W, .25, D - .15, H, H + .42, canto)
    for (let k = 0; k < pisos; k++) {
      const y = 4 + k * 2.72
      // Frente a Petot.
      volumen(g, 0, W, .3, 0, y - .2, y + .75, muro)
      for (let i = 0; i < n; i++) panel((i + .5) * b, y + 1.5, .012, b - .55, 1.4, (i * 7 + k * 3) % 5 ? 0x525c64 : 0x7e8382)
      // Costado sur visible desde Murguía: columna vertical de logias rehundidas.
      if (y > 9.0) {
        const lx = 10.4, lw = 2.05
        sur.panel(lx, y + 1.25, .02, lw, 2.05, 0x3b3530)
        sur.panel(lx, y + .65, .035, lw - .16, .88, terracota)
        sur.box(lx, y + 2.25, .05, lw + .18, .12, .12, canto)
        sur.box(lx, y + .22, .05, lw + .18, .12, .12, canto)
        for (const s of [-1, 1]) sur.box(lx + s * (lw / 2 + .06), y + 1.24, .05, .14, 2.15, .14, canto)
      }
      // Cara este visible desde el parque Postel: fajas de ventanas y balcones salientes.
      if (y > 9.0) {
        este.panel(W * .32, y + 1.45, .02, W * .52, 1.32, 0x4c575e)
        este.box(W * .32, y + .72, .05, W * .56, .16, .12, canto)
        const bx = W * .78, bw = W * .34
        este.box(bx, y + .42, .65, bw, .92, 1.25, muro)
        este.box(bx, y + .92, 1.24, bw + .06, .12, .14, canto)
        este.panel(bx, y + 1.55, .02, bw - .4, 1.35, 0x454f56)
      }
      // Parte alta de la cara norte sobre cilindrosPet.
      if (y > 19.5) {
        for (const x of [3.8, 7.5, 11.2]) norte.panel(x, y + 1.4, .02, 1.8, 1.1, 0x525c64)
      }
    }
    for (let i = 0; i < n; i++) panel((i + .5) * b, 1.6, .012, b - .5, 2.7, [0x5a4636, 0x59636b, 0x8d8a82][i % 3], i % 3 === 1 ? undefined : 'cortinaMetal')
    // Caseta de ascensores en la azotea.
    volumen(g, W * .25, W * .72, -3.5, -10.5, H + .4, H + 2.6, muro)
  } else {
    for (let i = 0; i <= n; i++) panel(Math.min(W - .1, Math.max(.1, i * b)), (H + 3.7) / 2, .03, .3, H - 3.7, muro)
    for (let k = 0; k < pisos; k++) {
      const y = 4 + k * 2.72
      for (let i = 0; i < n; i++) panel((i + .5) * b, y + 1.5, .03, .06, 1.4, 0x3d4247)
      if (y > 9.0) {
        sur.panel(10.4, y + 1.68, .04, 1.85, .05, 0x2b2724)
        for (const fx of [.14, .28, .42, .56]) este.panel(W * fx, y + 1.45, .035, .08, 1.35, muro)
      }
    }
  }
}

export const fachadasSucreColegios = {
  rosadoSuc, ruinaSuc, chaletSuc, ladrilloAltoSuc, piedraSuc, polleriaSuc, persianasSuc, sillaresSuc, miradoresSuc, esquinaPetotSuc,
  calaveraSuc, cristalSuc, zigzagSuc, machonesSuc, espejoSuc, onduladaBap, esmeraldaBap, jardinMur, dienteMur, balconMur, pergolaMur,
  chapasMur, cilindrosPet, torreBlancaPet,
}
