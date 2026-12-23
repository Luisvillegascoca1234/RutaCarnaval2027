import { desconches, laguna, parche } from './desconche'
import { CARTEL, CHAPA, HIERRO, MADERA, MOLDURA, PERSIANA, REVOQUE } from './materia'
import { random } from './path'

// Facultad de Arquitectura y Urbanismo de la UTO, en la esquina de 6 de Octubre
// y Ayacucho: losa malva corrida, escalera a la vista y módulos trapezoidales
// que vuelan sobre la acera. Son tres lotes (la fachada larga, el chaflán y la
// de Ayacucho); cada uno dibuja su cara y las aristas se encuentran en la
// esquina que tendrían los dos muros sin el chaflán. Las cotas `s` son metros
// medidos en las fotos desde el borde izquierdo de cada cara; `X` las lleva al
// frente del lote, de modo que la casa se estira o se corre con su muro.
export const CORTE = 2.326
// Los dos muros no forman un ángulo recto: lo que se corre la arista por metro
// de vuelo.
const SESGO = .0385

const naranja = 0xcc8250, claro = 0xdca575, hondo = 0xb56a3a, crema = 0xe3c99e, marfil = 0xe6dcc6
const malva = 0xb1978f, vino = 0x8d635a, cal = 0xebe6da, hormigon = 0xa39c8f, zocalo = 0x8f6d62
const marco = 0xe9e6de, junta = 0x3a3230, blanca = HIERRO | 0xcfccc0, negra = HIERRO | 0x2b2a2c
const liso = (c) => REVOQUE | c
const yeso = (c) => MOLDURA | c
const { abs, max, min, round, sin } = Math

// Lápiz en cotas de foto sobre el alzado del lote.
function lapiz(g, X) {
  const { quad, box, panel } = g
  const e = {
    g, X,
    cara: (a, b, c, d, col) => quad([X(a[0]), a[1], a[2]], [X(b[0]), b[1], b[2]], [X(c[0]), c[1], c[2]], [X(d[0]), d[1], d[2]], col),
    pano: (a, b, y, Y, d, c, tile) => panel(X((a + b) / 2), (y + Y) / 2, d, X(b) - X(a), Y - y, c, tile),
    caja: (a, b, y, Y, d, D, c) => box(X((a + b) / 2), (y + Y) / 2, (d + D) / 2, X(b) - X(a), Y - y, D - d, c),
    // Losas vistas desde abajo y desde arriba, y costados.
    cielo: (a, b, y, d, D, c) => e.cara([a, y, d], [b, y, d], [b, y, D], [a, y, D], c),
    piso: (a, b, y, d, D, c) => e.cara([a, y, D], [b, y, D], [b, y, d], [a, y, d], c),
    izq: (s, y, Y, d, D, c) => e.cara([s, y, d], [s, y, D], [s, Y, D], [s, Y, d], c),
    der: (s, y, Y, d, D, c) => e.cara([s, y, D], [s, y, d], [s, Y, d], [s, Y, D], c),
    atras: (a, b, y, Y, d, c) => e.cara([b, y, d], [a, y, d], [a, Y, d], [b, Y, d], c),
  }
  return e
}

// Banda de ventanas: vidrio con cortina, parteluces blancos y un montante en
// las hojas que abren. `ab` son las posiciones de esas hojas.
function banda({ pano, caja }, detalle, a, b, y, Y, d, n, { ab = [], tile = 'cortina', c = 0xffffff, alfeizar = true, color = marco } = {}) {
  const p = (b - a) / n
  if (!detalle) {
    pano(a, b, y, Y, d, c, tile)
    if (alfeizar) caja(a - .04, b + .04, y - .07, y, d - .02, d + .1, yeso(cal))
    return
  }
  for (let i = 0; i <= n; i++) { const s = a + i * p, g = i % n ? .035 : .045; pano(max(a, s - g), min(b, s + g), y, Y, d + .03, color) }
  for (const v of [y + .035, Y - .035]) pano(a, b, v - .035, v + .035, d + .034, color)
  for (const i of ab) {
    const m = y + (Y - y) * .66
    pano(a + i * p + .035, a + (i + 1) * p - .035, m - .04, m + .04, d + .034, color)
    for (const s of [a + i * p + .06, a + (i + 1) * p - .06]) pano(s - .028, s + .028, y + .07, Y - .07, d + .038, color)
  }
}

// Reja de barrotes con travesaños, del nivel menudo.
function reja({ pano }, a, b, y, Y, d, c, paso = .15, filas = 4) {
  const n = max(2, round((b - a) / paso))
  for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n; pano(s - .011, s + .011, y, Y, d, c) }
  for (let j = 0; j <= filas; j++) { const v = y + .03 + (Y - y - .06) * j / filas; pano(a, b, v - .013, v + .013, d + .012, c) }
}

// Perfil de los volúmenes: antepecho que se abre hacia fuera, repisa blanca que
// vuelve hasta la ventana y remate con el mismo gesto. [cota, vuelo, ochavo].
const L3 = [[6.62, 1.1, .16], [7.36, 1.4, .04], [8.05, 1.12, .26], [9.85, 1.12, .26]]
const L4 = [[9.85, 1.12, .26], [10.35, 1.52, .04], [11, 1.3, .26], [12.8, 1.3, .26], [13.75, 1.5, .04], [14.05, 1.3, .16]]
const TECHO = 13.7

// Cuerpo con ese perfil. `izq` y `der` dan la arista de cada costado a partir
// del ochavo y el vuelo; los `tapes`, hasta dónde vuelve [s, d] y su color.
function cuerpo({ g: { quad } }, perfil, izq, der, tapeI, tapeD, tono = claro) {
  for (let i = 0; i < perfil.length - 1; i++) {
    const [y, d, q] = perfil[i], [Y, D, Q] = perfil[i + 1], repisa = D < d - .12 && Y - y < .75 && Y < 12
    const a = izq(q, d), A = izq(Q, D), b = der(q, d), B = der(Q, D)
    if (Y - y < 1.5) quad([a, y, d], [b, y, d], [B, Y, D], [A, Y, D], repisa ? yeso(cal) : liso(tono))
    if (tapeI) quad([tapeI[0], y, tapeI[1]], [a, y, d], [A, Y, D], [tapeI[0], Y, tapeI[1]], liso(tapeI[2]))
    if (tapeD) quad([b, y, d], [tapeD[0], y, tapeD[1]], [tapeD[0], Y, tapeD[1]], [B, Y, D], liso(tapeD[2]))
  }
}

// Desconchones con el hormigón a la vista sobre una cara inclinada: `perfil` da
// los dos bordes [cota, vuelo] entre los que cae la mancha.
function caido(e, a, b, [y, d], [Y, D], n, c = hormigon) {
  const { quad } = e.g, en = (v) => d + (D - d) * (v - y) / (Y - y)
  const g = { r: random(round(a * 97 + y * 31)), quad: (...q) => quad(...q.slice(0, 4).map(([x, v, z]) => [x, v, en(v) + z]), q[4]) }
  desconches(g, e.X(a), e.X(b), y, Y, n, c, .012)
}

// Canto pelado: franja continua de hormigón que muerde la cara desde un borde
// (0, el de abajo; 1, el de arriba) y se agota hacia los extremos.
function canto(e, a, b, [y, d], [Y, D], alto, c = hormigon, desde = 0) {
  const { quad } = e.g, r = random(round(a * 53 + y * 17)), n = max(4, round((b - a) / .3)), f = 6 * r(), h = []
  for (let i = 0; i <= n; i++) h.push(alto * (.8 + .13 * sin(i * .83 + f) + .07 * sin(i * 2.1 + 2 * f) + .1 * (r() - .5)) * min(1, .1 + min(i, n - i) * .3))
  const p = (i, t) => { const q = desde ? 1 - t : t; return [e.X(a + (b - a) * i / n), y + (Y - y) * q, d + (D - d) * q + .012] }
  for (let i = 0; i < n; i++) desde ? quad(p(i, h[i]), p(i + 1, h[i + 1]), p(i + 1, 0), p(i, 0), liso(c)) : quad(p(i, 0), p(i + 1, 0), p(i + 1, h[i + 1]), p(i, h[i]), liso(c))
}

// Remiendo pintado a brocha: tapa una pintada con los bordes a pulso y el pie chorreado.
function brochazo(e, a, b, y, Y, d, c) {
  const r = random(round(a * 71)), n = round((b - a) / .16), p = [], q = []
  for (let i = 0; i <= n; i++) { const t = min(i, n - i) ? 0 : .05 + .06 * r(); p.push(y + t + .2 * r() * r()); q.push(Y - t - .035 * r()) }
  const X = (i) => a + (b - a) * i / n
  for (let i = 0; i < n; i++) e.cara([X(i), p[i], d], [X(i + 1), p[i + 1], d], [X(i + 1), q[i + 1], d], [X(i), q[i], d], MOLDURA | c)
}

const letras = [['FACULTAD DE', 4.42, 7.35], ['ARQUITECTURA', 4.16, 7.62], ['Y URBANISMO', 3.9, 7.8]]
// Rejas de la planta baja y del entrepiso por 6 de Octubre: [de, a, pie, alto, d, color, filas]
const rejasSeis = [
  [10.8, 13.6, 1.12, 3.12, .1, negra, 5], [15.4, 18.35, 1.07, 3.12, .1, negra, 5], [20.9, 24.38, 1.1, 3.16, .1, negra, 5],
  [.3, 3.65, 4.76, 6.38, -.68, blanca, 4], [3.98, 5.55, 4.76, 6.38, -.68, blanca, 4], [6.02, 9.05, 4.68, 6.28, -1.55, blanca, 4],
  [15.46, 17.85, 4.8, 6.45, -.68, blanca, 4], [19.02, 20.45, 4.83, 6.45, -.68, blanca, 4], [20.95, 26.6, 4.83, 6.48, -.68, blanca, 4],
]

function facultadSeis(g, detalle) {
  const { W, label } = g, k = (W + CORTE) / 26.7, e = lapiz(g, (s) => s * k), { X, cara, pano, caja, cielo, piso, izq, der, atras } = e
  // Arista con la fachada de Ayacucho para un vuelo dado, en cotas de foto.
  const filo = (d, D = 0) => (W + CORTE - SESGO * d + D) / k, F = 1.07, fin = filo(F, 1.1), t = 9.3, M = [3.9, 9.5, 15, 20.65]
  const modulo = (i) => [(q) => X(M[i]) + q, i === 3 ? (q, d) => X(filo(d)) : (q) => X(M[i + 1]) - q]
  if (!detalle) {
    const c = liso(naranja)
    // Planta baja: local de la vitrina, zaguán y paños de ventanas.
    izq(.02, 0, 13.4, -9.5, -.4, liso(naranja))
    cara([.05, .1, -.34], [5.62, .1, -.34], [5.5, .86, .02], [.3, .86, .02], liso(claro))
    pano(0, .4, 0, 4.7, -.22, liso(hondo))
    caja(.3, 5.56, .8, 1.04, -.3, .13, yeso(cal))
    pano(.35, 5.42, 1.04, 3.5, -.25, 0x8d8f96, 'cristal')
    cara([.36, 3.5, -.14], [5.62, 3.5, -.14], [5.72, 3.68, -.24], [.36, 3.68, -.24], liso(crema))
    cara([.36, 3.68, -.24], [5.72, 3.68, -.24], [5.79, 4.66, -.72], [.36, 4.66, -.72], liso(0xe6dac0))
    cara([5.42, .86, -.25], [5.56, .86, .02], [5.62, 3.5, -.14], [5.42, 3.5, -.25], liso(claro))
    cara([5.56, .1, -.34], [5.79, .1, -1.72], [5.79, 6.42, -1.72], [5.79, 4.66, -.72], liso(crema))
    cara([5.56, .1, -.34], [5.79, 4.66, -.72], [5.62, 3.5, -.14], [5.56, .86, .02], liso(crema))
    pano(0, 5.79, 4.6, 6.42, -.8, c)
    der(5.79, 4.6, 6.42, -1.72, -.8, liso(crema))
    pano(5.79, t, 3.55, 6.42, -1.66, c)
    pano(5.79, t, .1, 3.62, -1.72, 0x2d2622)
    pano(6.5, 8.72, .3, 2.52, -1.71, 0x6d6a66, 'cristal')
    piso(5.6, t, .16, -1.72, .02, 0xcfc6b4)
    izq(t, .1, 3.16, -1.72, .01, liso(crema))
    pano(t, W / k, 0, 3.26, 0, c)
    for (const [a, b, col] of [[t, 15, claro], [18.4, 20.86, marfil]]) pano(a, b, .5, col === marfil ? 1.86 : 3.2, .006, liso(col))
    pano(t, W / k, .02, .52, .012, liso(zocalo))
    // Faja blanca que recoge el arranque de la escalera.
    cara([t, 3.16, .36], [15.12, 3.16, .36], [13.75, 3.9, .36], [t, 3.9, .36], liso(cal))
    cielo(t, 15.12, 3.16, 0, .36, liso(cal)); piso(t, 13.9, 3.9, -.8, .36, liso(marfil)); izq(t, 3.16, 3.9, -.8, .36, liso(cal))
    // Muro retirado de la escalera y del patio alto, con su antepecho.
    pano(t, 15.25, 3.88, 9.68, -.8, liso(hondo))
    izq(t, 3.16, 6.42, -1.72, -.8, liso(naranja))
    caja(9.5, 15, 7.18, 8, -.8, -.5, liso(claro))
    // Entrepiso de la galería.
    pano(15, filo(-.78), 3.88, 6.66, -.78, c)
    pano(15, filo(-.78), 4.05, 4.74, -.772, liso(claro))
    // Pretil malva: tramo alto, tiro de la escalera y losa corrida.
    const tramos = [[[0, 6.4], [9.6, 6.4], [9.95, 8.1], [0, 8.1]], [[9.6, 6.4], [15.1, 3.22], [17.1, 4.05], [9.95, 8.1]], [[15.1, 3.22], [fin, 3.22], [fin, 4.05], [17.1, 4.05]]]
    for (const [i, q] of tramos.entries()) {
      const [a, b, p, o] = q, en = (d, [s, y]) => [s, y, d]
      cara(en(F, a), en(F, b), en(F, p), en(F, o), liso(malva))
      cara(en(.92, b), en(.92, a), en(.92, o), en(.92, p), liso(malva))
      cara(en(F, o), en(F, p), en(.92, p), en(.92, o), liso(0x94716d))
      if (i < 2) cara(en(i ? -.8 : -1.68, a), en(i ? -.8 : -1.68, b), en(F, b), en(F, a), liso(i ? 0xddd3c2 : cal))
    }
    izq(0, 6.4, 8.1, -.4, F, liso(malva))
    caja(9.42, 9.68, 6.12, 6.4, -.8, F - .02, liso(cal))
    cielo(15.1, W / k, 3.22, 0, F, liso(cal)); cielo(W / k, fin, 3.22, -2.5, F, liso(cal))
    piso(0, 9.6, 6.98, -.8, .92, liso(hormigon)); piso(16.6, fin, 3.9, -.78, .92, liso(hormigon))
    cara([9.6, 6.98, .92], [16.9, 3.88, .92], [16.9, 3.88, -.4], [9.6, 6.98, -.4], liso(hormigon))
    // Paño retirado junto al Rectorado.
    pano(0, 4, 6.98, 13.2, -.4, liso(crema)); piso(0, 4, 13.2, -9.5, -.4, liso(hormigon))
    // Módulos.
    for (let i = 0; i < 4; i++) {
      const [a, b] = modulo(i), atrasD = i === 3 ? null : [X(M[i + 1]), .55, hondo], pared = liso(0xeae4d6)
      if (i !== 1) {
        cuerpo(e, i ? L3 : [[7.6, .9, .1], [8.05, 1.04, .1], [9.85, 1.04, .1]], i ? a : (q) => X(M[0]) + q, b,
          i === 0 ? [X(M[0]), -.4, claro] : i === 2 ? [X(M[2]), -.8, naranja] : [X(M[3]), .55, hondo], i === 0 ? [X(M[1]), -.8, naranja] : atrasD)
        if (i) cielo(M[i], i === 3 ? filo(1.1) : M[i + 1], 6.62, -.78, 1.1, pared)
        else cielo(M[0], M[1], 7.6, -.4, .9, pared)
      }
      cuerpo(e, i === 1 ? [[9.34, 1.32, .14], ...L4.slice(1)] : L4, a, b, i ? [X(M[i]), i === 2 ? -.8 : .55, hondo] : [X(M[0]), -.4, claro], atrasD)
      if (i === 1) cielo(M[1], M[2], 9.36, -.8, 1.32, pared)
    }
    const alto = filo(1.3)
    cara([M[0], 14.05, 1.3], [alto, 14.05, 1.3], [alto, 14.05, 1.08], [M[0], 14.05, 1.08], liso(marfil))
    atras(M[0], alto, TECHO, 14.05, 1.08, liso(claro)); piso(M[0], filo(0), TECHO, -9.5, 1.08, liso(hormigon))
    izq(M[0], 13.2, 14.05, -9.5, -.4, liso(claro)); atras(0, filo(0), 0, TECHO, -9.5, liso(crema))
  }
  const teal = 0x7fa7a6, rosa = 0xf2b4b6, lila = 0xf6f3f4
  const v = (a, b, y, Y, d, n, o) => banda(e, detalle, a, b, y, Y, d, n, o)
  v(10.8, 13.6, 1.12, 3.12, .022, 3, { ab: [0, 1, 2], c: teal, alfeizar: false })
  v(15.4, 18.35, 1.07, 3.12, .022, 3, { ab: [0, 2], tile: 'cristal', c: 0x9aa0a4, alfeizar: false })
  v(20.9, W / k, 1.1, 3.16, .022, 3, { tile: 'cortina', c: 0x4d443e, alfeizar: false, color: 0x6a5a4e })
  v(.3, 3.65, 4.76, 6.38, -.78, 4, { tile: 'visillo', c: 0xe9e4d4 }); v(3.98, 5.55, 4.76, 6.38, -.78, 2, { tile: 'visillo', c: 0xe9e4d4 })
  v(6.02, 9.05, 4.68, 6.28, -1.64, 4, { tile: 'visillo', c: 0xe9e4d4 })
  v(15.46, 16.75, 4.8, 6.45, -.765, 2, { c: 0xc3cccb }); v(19.02, 20.45, 4.83, 6.45, -.765, 2, { c: 0xc3cccb })
  v(20.95, 26.62, 4.83, 6.48, -.765, 6, { ab: [1, 4], c: 0xb4c2d0 })
  v(.45, 3.62, 10.75, 12.4, -.385, 4, { tile: 'visillo' })
  v(9.8, 14.9, 8.05, 9.66, -.785, 6, { ab: [0], tile: 'visillo', c: 0xe6ddd0, alfeizar: false })
  for (let i = 0; i < 4; i++) {
    const a = M[i] + (i ? .27 : .12), corner = i === 3
    if (i !== 1) v(a, corner ? filo(1.12) - .03 : M[i + 1] - (i ? .27 : .12), 8.07, 9.84, i ? 1.13 : 1.05, 6, { ab: [1, 4], tile: 'visillo', c: corner ? rosa : lila, alfeizar: false })
    v(M[i] + .27, corner ? filo(1.3) - .03 : M[i + 1] - .27, 11.02, 12.79, 1.31, 6, { ab: [1, 4], tile: 'visillo', c: corner ? 0xe6cbe0 : lila, alfeizar: false })
  }
  // Costados acristalados del patio alto: puerta de cedro a un lado, hojas al otro.
  const oeste = lapiz(g.plano(X(9.51), .86, X(9.51), -.72), (s) => s), este = lapiz(g.plano(X(14.99), -.6, X(14.99), .92), (s) => s)
  const punta = lapiz(g.plano(X(3.89), -.32, X(3.89), .92), (s) => s)
  banda(oeste, detalle, .84, 1.5, 8.05, 9.7, .012, 1, { tile: 'visillo', c: 0xe6dcc6, alfeizar: false })
  banda(este, detalle, .1, 1.5, 8.05, 9.7, .012, 2, { tile: 'visillo', c: lila, alfeizar: false })
  banda(punta, detalle, .1, 1.22, 8.1, 9.8, .012, 1, { tile: 'visillo', c: 0xf0ede4, alfeizar: false })
  if (!detalle) {
    oeste.pano(.05, .78, 7.1, 9.66, .014, MADERA | 0x9a6b3c)
    pano(18.12, 18.98, 4, 6.45, -.764, MADERA | 0xa87a49); pano(16.85, 17.85, 4, 6.45, -.764, MADERA | 0xa07040)
    caja(20.5, 20.92, 3.9, 6.62, -.78, -.55, liso(naranja))
    for (const [a, b] of [[10.72, 13.7], [15.3, 18.45], [20.82, W / k]]) caja(a, b, .8, 1.08, 0, .13, yeso(cal))
    pano(9.8, 10.25, 2.15, 2.78, .03, 0x24403c)
    caja(5.86, 9.26, 3.42, 3.6, -1.72, -1.5, liso(hondo))
    return
  }
  // Letras oscuras sobre el dintel, puertas plegables y placa de la entrada.
  for (const [i, [texto, y, s]] of letras.entries()) label(texto, X(s), y, -1.6, [1.75, 2.1, 1.9][i], .21, 0x3d2c25)
  for (const [a, b] of [[5.95, 6.5], [8.72, 9.24]]) {
    g.grille(X((a + b) / 2), 1.78, -1.2, X(b) - X(a), 3.2, .16, 0x4a4648)
    for (const s of [a, b]) pano(s - .03, s + .03, .2, 3.4, -1.19, negra)
  }
  g.grille(X(7.61), 2.98, -1.2, X(8.7) - X(6.52), .86, .2, 0x565255)
  for (const y of [2.52, 3.44]) pano(6, 9.2, y - .03, y + .03, -1.19, negra)
  for (const [a, b] of [[6.5, 7.02], [8.2, 8.72]]) { pano(a, b, .2, 2.5, -1.3, 0x3b3839); pano(a + .08, b - .08, 1.1, 2.4, -1.294, 0x5d6468) }
  for (const y of [2.68, 2.6, 2.5, 2.42, 2.34, 2.26]) pano(9.88, 10.17, y - .012, y + .012, .036, 0xc9c2a8)
  // Vitrina en cuatro lunas sin montantes.
  for (let i = 1; i < 4; i++) pano(.35 + 5.07 * i / 4 - .012, .35 + 5.07 * i / 4 + .012, 1.04, 3.5, -.24, 0xb9c6c9)
  // Dos fajas rojizas bajo la ventana del paño retirado.
  for (const y of [9.85, 10.42]) pano(.1, 3.85, y - .05, y + .05, -.392, 0xb06a4a)
  // Peldaños que asoman tras el pretil.
  for (let i = 0; i < 17; i++) {
    const s = 9.9 + i * .4, y = 6.93 - i * .178
    cara([s, y, .91], [s + .4, y, .91], [s + .4, y, -.42], [s, y, -.42], liso(0xa79e92))
    der(s + .4, y - .178, y, -.42, .91, liso(0x7f766c))
  }
  // Revoque caído, con el hormigón a la vista.
  const d = (a, b, y, Y, z, n, c = 0xcfc4b4) => desconches({ ...g, r: random(round(a * 61)) }, X(a), X(b), y, Y, n, c, z)
  d(.9, 2.4, 6.42, 6.95, F + .012, 10); d(5.7, 7.9, 6.42, 6.9, F + .012, 12); d(8.4, 9.9, 7.1, 8, F + .012, 8)
  d(3.9, 5.2, 7.1, 7.9, F + .012, 8); d(10.2, 11.6, 6.3, 6.8, F + .012, 5); d(18, 21, 3.3, 3.6, F + .012, 9, 0xaea69c)
  pano(24.85, 27.75, 3.25, 3.93, F + .012, liso(hormigon)); pano(24.85, 27.75, 3.9, 3.95, F + .018, liso(0x6d675f))
  canto(e, 20.75, 26.5, L4[0], L4[1], .98); caido(e, 23, 24.6, [L4[0][0] + .12, L4[0][1] + .13], [L4[1][0] - .02, L4[1][1] + .012], 6, claro)
  canto(e, 23, filo(1.1), L3[0], L3[1], .72); canto(e, 12.4, 14.85, [9.34, 1.32], L4[1], .5); caido(e, 16.4, 19.4, L3[0], L3[1], 7, 0xb98a63)
  for (const [a, b, y, Y] of [[9.4, 10.7, 1.2, 2.1], [13.8, 15.2, .55, 1.3], [18.5, 20.6, .5, 1.1], [21.2, 24, .35, .75]]) d(a, b, y, Y, .02, 8, 0xc9a98c)
}
facultadSeis.menudo = (g) => {
  const { W, box, line } = g, k = (W + CORTE) / 26.7, e = lapiz(g, (s) => s * k), { X, pano, caja } = e
  for (const [a, b, y, Y, d, c, f] of rejasSeis) reja(e, a, min(b, c === negra ? W / k : 99), y, Y, d, c, .15, f)
  // Reja del triángulo que queda bajo la escalera.
  for (let s = 12.95; s < 15.3; s += .15) { const y = max(4.8, 6.72 - (s - 12.6) * .62); pano(s - .011, s + .011, y, 6.5, -.74, blanca) }
  line(X(12.8), 6.55, X(15.3), 4.95, -.73, .05, blanca)
  pano(12.8, 15.3, 6.46, 6.5, -.732, blanca)
  // Farol de forja sobre el machón de la entrada y otro junto al Rectorado.
  for (const [s, y] of [[9.95, 3.3], [.12, 3.35]]) {
    caja(s - .02, s + .02, y + .72, y + .76, s > 5 ? .36 : -.2, .72, negra)
    line(X(s - .02), y + .74, X(s + .02), y + .4, .5, .03, negra)
    g.lamp(X(s), y + .32, .66)
  }
  // Hierro y cables sueltos del pretil.
  box(X(3.75), 7.05, 1.32, .04, .04, .62, negra, .35)
  box(X(15.9), 3.72, 1.3, .035, .035, .5, negra, -.3)
  for (const [a, y, b, Y] of [[2, 7.9, 3.7, 7], [3.7, 7, 5.2, 7.9], [9.3, 4.6, 12.5, 4.05], [12.5, 4.05, 16, 3.95]]) line(X(a), y, X(b), Y, a > 9 ? .4 : 1.1, .014, junta)
  // Guirnalda de la vitrina y mesas del local.
  for (let i = 0; i < 26; i++) { const s = .7 + i * .175; pano(s - .008, s + .008, 3.05 - .14 * abs((i % 5) - 2), 3.2, -.235, 0xe8e4cf) }
  // «FAU» en la acera, en baldosa granate.
  const f = (a, b, d, D, c) => g.quad([X(a), .128, D], [X(b), .128, D], [X(b), .128, d], [X(a), .128, d], c)
  f(6.15, 9.05, .42, 1.62, 0xcfc4ac)
  for (const [a, b, d, D] of [
    [6.3, 6.5, .55, 1.5], [6.5, 7, .55, .75], [6.5, 6.85, .95, 1.13], [7.2, 7.4, .72, 1.5], [7.75, 7.95, .72, 1.5], [7.2, 7.95, .55, .75], [7.4, 7.75, 1.02, 1.18],
    [8.15, 8.35, .55, 1.5], [8.7, 8.9, .55, 1.5], [8.35, 8.7, 1.3, 1.5],
  ]) g.quad([X(a), .134, D], [X(b), .134, D], [X(b), .134, d], [X(a), .134, d], 0x8a3f3b)
}

// Chaflán de la planta baja, bajo la losa: la ventana de barrotes dobla la
// esquina; delante, los tableros de periódicos y la caseta verde.
function facultadChaflan(g, detalle) {
  const { W, quad } = g, e = lapiz(g, (s) => s), { pano, caja } = e
  if (!detalle) {
    pano(0, W, 0, 3.26, 0, liso(naranja)); pano(0, W, .02, .52, .012, liso(zocalo))
    pano(0, W - .62, 1.1, 3.16, .022, 0x4d443e, 'cortina'); caja(0, W - .56, .8, 1.08, 0, .13, yeso(cal))
    // Muros del entrepiso y remate: los dibujan las dos fachadas.
    for (const [a, b] of [[.18, .98], [1.02, 1.82]]) {
      quad([a, .16, .5], [b, .16, .5], [b, 2.02, .2], [a, 2.02, .2], 0xa9793f)
      g.quad([b, .16, .5], [a, .16, .5], [a, 2.02, .2], [b, 2.02, .2], 0x7a5a34)
    }
    caja(W - 1.02, W - .2, .13, 2.16, .16, .88, CHAPA | 0xe4e7e0); caja(W - 1.05, W - .17, 2.1, 2.36, .13, .91, CHAPA | 0x7dbb3a)
    return
  }
  // Las hojas de los diarios, prendidas en filas.
  const r = random(41), frente = (y) => .512 - .3 * (y - .16) / 1.86
  for (const a of [.22, 1.06]) for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) {
    const s = a + i * .182, y = .3 + j * .238, c = [0xd9d8d2, 0xc9ccd0, 0xb8bcc4, 0xdccfb8, 0xc7a9a0][Math.floor(r() * 5)]
    quad([s, y, frente(y)], [s + .165, y, frente(y)], [s + .165, y + .2, frente(y + .2)], [s, y + .2, frente(y + .2)], CARTEL | c)
  }
  for (const [y, h] of [[.5, .5], [.86, .16]]) pano(W - 1.02, W - .2, y - h / 2, y + h / 2, .886, 0x6fae34)
  g.label('VIVA', W - .61, 1.36, .89, .5, .15, 0x5da32c); g.label('VIVA', W - .61, 2.23, .92, .36, .11, 0xf4f6ee)
  for (let i = 1; i < 4; i++) pano(W - .02 - i * .24, W - i * .24, 0, 0, .01, junta)
}
facultadChaflan.menudo = (g) => {
  const e = lapiz(g, (s) => s), { W } = g
  reja(e, 0, W - .64, 1.12, 3.16, .1, negra, .15, 5)
  for (let i = 0; i < 6; i++) e.pano(W - 1.0 + i * .15, W - .985 + i * .15, .2, 2.08, .884, 0xb9bfb4)
}

// Fachada de Ayacucho: paño liso, un cuerpo trapezoidal, el bloque alto y el
// ala de dos plantas. s=0 es la punta de la losa, ya sobre la otra calle.
const A3 = [[6.62, 1.2, 0], [7.36, 1.52, 0], [8.05, 1.22, 0], [9.9, 1.22, 0]]
const A4 = [[9.9, 1.22, 0], [10.45, 1.58, 0], [11.15, 1.36, 0], [12.95, 1.36, 0], [13.8, 1.55, 0], [14.15, 1.3, 0]]
const FAJA = [[6.5, .02, 0], [7.3, .7, 0], [8, .1, 0]], ALA = [[8.9, .03, 0], [9.62, .72, 0], [9.95, .5, 0]]
const FONDO = -9.5, ALTO = 16
const vanosAyacucho = [[4.25, 6.6, 3], [9.4, 10.6, 1], [12.8, 16, 3], [16.6, 19.9, 3], [24.9, 28, 3]]
function ejeAyacucho(g) {
  const kk = (g.W - .25 + CORTE + 1.07) / 32.1
  return (s) => s * kk - CORTE - 1.07
}

function facultadAyacucho(g, detalle) {
  const { W, quad } = g, e = lapiz(g, ejeAyacucho(g)), { X, cara, pano, caja, cielo, piso, izq, der, atras } = e, F = 1.1
  // Vuelta al eje de fotos de la arista con 6 de Octubre, según su vuelo.
  const u = X(1) - X(0), filo = (d) => (-CORTE - d - X(0)) / u, A = 7.5, B = 16.2, C = 24.45, D = 26.3, E = 32.1, fin = 32.45
  const flanco = lapiz(g.plano(X(E), 0, X(E), FONDO), (s) => s)
  if (!detalle) {
    const c = liso(naranja)
    pano((0 - X(0)) / u, E, 0, 3.26, 0, c)
    pano(filo(-.78), E, 3.9, 6.64, 0, c)
    pano((0 - X(0)) / u, E, .02, .56, .012, liso(zocalo))
    // Losa malva.
    pano(filo(1.07), fin, 3.22, 4.05, F, liso(vino)); piso(filo(1.07), fin, 4.05, 0, F, liso(hormigon))
    cielo((0 - X(0)) / u, fin, 3.22, 0, F, liso(cal)); der(fin, 3.22, 4.05, 0, F, liso(hormigon))
    // Paño liso: su borde izquierdo es el perfil de los módulos de la esquina.
    for (const p of [L3, L4]) for (let i = 0; i < p.length - 1; i++) {
      const [y, d] = p[i], [Y, z] = p[i + 1]
      cara([filo(d), y, 0], [A, y, 0], [A, Y, 0], [filo(z), Y, 0], c)
    }
    // Cuerpo volado.
    const a = () => X(A), b = () => X(B), pared = liso(0xeae4d6)
    for (const p of [A3, A4]) cuerpo(e, p, a, b, [X(A), 0, naranja], [X(B), 0, naranja], naranja)
    cielo(A, B, 6.62, 0, 1.2, pared); piso(A, B, 13.9, FONDO, 1.3, liso(hormigon))
    // Bloque alto, ciego, y ala baja.
    pano(B, D, 7.9, ALTO, .004, c); piso(B, D, ALTO, FONDO, .004, liso(hormigon))
    der(D, 9.7, ALTO, FONDO, .004, liso(0xdcd6c6)); izq(B, 13.9, ALTO, FONDO, .004, liso(naranja))
    pano(D, E, 7.9, 8.9, .004, c); piso(C, E, 9.72, FONDO, .5, liso(hormigon))
    const largo = -FONDO
    for (const p of [FAJA, ALA]) {
      if (p === FAJA) cuerpo(e, p, () => X(B) + .12, () => X(C) - .05, [X(B) + .12, 0, hondo], [X(C) - .05, 0, hondo], naranja)
      cuerpo(e, p, () => X(C) + .05, (q, d) => X(E) + d, [X(C) + .05, 0, hondo], null, naranja)
      cuerpo(flanco, p, (q, d) => -d, () => largo, null, null, naranja)
    }
    flanco.pano(0, largo, 0, 6.52, .002, c); flanco.pano(0, largo, 7.98, 8.92, .002, c)
    atras(filo(-9), D, 0, 13.9, FONDO, liso(crema)); atras(D, E, 0, 9.72, FONDO, liso(crema)); atras(B, D, 13.9, ALTO, FONDO, liso(crema))
    // Puerta de tableros y cortina metálica.
    pano(7.36, 8.48, .3, 3.2, .018, 0x3a2d26); pano(7.42, 8.42, .34, 2.5, .03, MADERA | 0xa9743c); caja(7.05, 8.6, .02, .34, 0, .42, liso(0x7d4a3e))
    pano(28.65, 31.8, 1.02, 3.2, .024, PERSIANA | 0xdad9d3); caja(28.55, 31.9, .8, 1.02, 0, .13, yeso(cal))
    for (const [p, q] of vanosAyacucho) caja(p - .1, q + .1, .8, 1.09, 0, .13, yeso(cal))
    pano(21.6, 23.6, 2.76, 3.14, .02, 0x6c675f)
  }
  const v = (a, b, y, Y, d, n, o) => banda(e, detalle, a, b, y, Y, d, n, o), azul = 0x6d8bb8, blanco = 0xe6e8ea
  for (const [i, [a, b, n]] of vanosAyacucho.entries()) v(a, b, 1.1, 3.14, .022, n, { tile: i === 4 ? 'visillo' : 'cortina', c: i === 4 ? 0xdbe8e2 : 0xdcdccf, alfeizar: false })
  v(filo(-.78) + .16, 3.35, 4.76, 6.42, .016, 2, { ab: [0], tile: 'visillo', c: blanco }); v(4.6, 7.1, 4.76, 6.42, .016, 3, { ab: [1], tile: 'visillo', c: blanco })
  v(7.8, 15.95, 4.72, 6.4, .016, 10, { ab: [1, 3, 6, 8], c: 0x8fa3bd }); v(16.55, 24.05, 4.76, 6.38, .016, 9, { ab: [1, 3, 5, 7], c: azul })
  v(24.75, 28.4, 4.76, 6.3, .016, 4, { ab: [1, 3], c: blanco }); v(28.4, 31.9, 4.76, 6.3, .016, 5, { ab: [1, 3], c: 0xa8465a })
  v(filo(1.12) + .04, 1.55, 8.07, 9.84, .016, 2, { c: 0xc5c0dc }); v(filo(1.3) + .04, 1.45, 11.02, 12.79, .016, 2, { c: 0xb59fc6 })
  v(A + .04, B - .04, 8.07, 9.88, 1.235, 10, { ab: [1, 3, 6, 8], tile: 'visillo', c: blanco, alfeizar: false })
  v(A + .04, B - .04, 11.17, 12.93, 1.375, 10, { ab: [1, 3, 6, 8], tile: 'visillo', c: 0xdfe6ea, alfeizar: false })
  v(16.6, 24.2, 8.08, 9.8, .018, 9, { ab: [1, 3, 5, 7], tile: 'visillo', c: blanco, alfeizar: false })
  for (const [s, y, Y, d] of [[A, 8.07, 9.88, 1.22], [A, 11.17, 12.93, 1.36], [B, 8.07, 9.88, 1.22], [B, 11.17, 12.93, 1.36]]) {
    const m = s === A ? g.plano(X(s), 0, X(s), d) : g.plano(X(s), d, X(s), 0)
    banda(lapiz(m, (q) => q), detalle, .05, d - .05, y, Y, .012, 2, { tile: 'visillo', c: blanco, alfeizar: false })
  }
  for (const [a, b, n] of [[.45, 4.5, 5], [5.1, 9.2, 5]]) for (const [y, Y] of [[4.8, 6.3], [8.04, 9.2]]) banda(flanco, detalle, a, b, y, Y, .02, n, { ab: [1, 3], c: 0x8f9fbd })
  const patio = lapiz(g.plano(X(D), 0, X(D), FONDO), (s) => s)
  for (const [y, Y, b] of [[11.4, 12.6, 3.4], [14.3, 15.5, 5.6]]) banda(patio, detalle, .5, b, y, Y, .016, 5, { c: 0x6f7c8c })
  if (!detalle) return
  // Bajantes en las juntas entre cuerpos.
  for (const [s, y, Y, c] of [[filo(-.78) + .02, 4.1, 13.7, 0xb5672f], [B + .06, 4.1, 13.6, 0x7a5a48], [C, 4.1, 9.6, 0x8a7a6c]]) caja(s - .045, s + .045, y, Y, .02, .11, c)
  // Puerta: hojas de tableros, montante y reja abierta contra el muro.
  for (const x of [7.68, 8.16]) for (let j = 0; j < 4; j++) { pano(x - .17, x + .17, .48 + j * .5, .88 + j * .5, .036, MADERA | 0x7a4f28); pano(x - .14, x + .14, .51 + j * .5, .86 + j * .5, .042, MADERA | 0xb98246) }
  for (let i = 0; i < 5; i++) pano(7.42 + i * .24, 7.46 + i * .24, 2.56, 3.18, .04, MADERA | 0x9a7146)
  caja(7.3, 7.36, .34, 2.6, .02, .62, negra); caja(8.48, 8.55, .34, 2.6, .02, .2, negra); caja(7.3, 8.55, 2.54, 2.6, .02, .2, negra)
  for (let i = 0; i < 5; i++) pano(21.65, 23.55, 2.81 + i * .07, 2.84 + i * .07, .026, 0xb9b3a6)
  // Manchas del revoque: hormigón en los antepechos y remiendos en la losa.
  canto(e, A, B, A3[0], A3[1], 1.12); caido(e, 8, 15.8, [A3[0][0] + .06, A3[0][1] + .05], [A3[1][0], A3[1][1] + .014], 14, naranja)
  canto(e, 12.6, B, A4[3], A4[4], .8); canto(e, 20.6, 24.3, FAJA[0], FAJA[1], .8, hormigon, 1); caido(e, 16.6, 21, FAJA[0], FAJA[1], 14, 0xc8a07c); caido(e, 24.7, 32, FAJA[0], FAJA[1], 90, 0xd2b597)
  const d = (a, b, y, Y, z, n, c) => desconches({ ...g, r: random(round(a * 61 + y)) }, X(a), X(b), y, Y, n, c, z)
  for (const [p, q] of [[filo(1.07), 1.1], [4.1, 7.95], [30.5, fin]]) { pano(p, q, p < 0 ? 3.23 : 3.26, p < 0 ? 4.04 : 3.86, F + .012, liso(hormigon)); if (p > 0) pano(p, q, 3.85, 3.9, F + .018, liso(0x6d675f)) }
  parche(g, X(13.4), 3.86, 1.9, .3, 0xa8a094, F + .012, 2)
  d(16, 24, 3.3, 3.9, F + .012, 16, 0x7d7a68); d(4.2, 6.6, 11.4, 13.6, .012, 9, 0xc3b9a6); d(4.6, 5.4, 7.2, 10.8, .012, 7, 0xb9ab95)
  d(17, 31, .2, .75, .02, 24, 0x9c7a6c); d(8.75, 12, .2, .7, .02, 8, 0xb59a7c)
  brochazo(e, 10.9, 12.68, .62, 1.72, .016, 0xd9bf9e); brochazo(e, 20.3, 22.6, .6, 1.5, .016, 0xd2b695); brochazo(e, 3.55, 4, .7, 1.3, .016, 0xd2b695)
  laguna(g, random(8), X(23.9), 1.9, .5, 2.2, 0xa39a8b, .014)
  caja(23.75, 24.15, 1.25, 1.85, .02, .2, CHAPA | 0x8b8e8c); pano(23.83, 24.07, 1.5, 1.76, .206, 0x3b4244)
}
facultadAyacucho.menudo = (g) => {
  const e = lapiz(g, ejeAyacucho(g)), { X, caja, pano } = e, u = X(1) - X(0), filo = (d) => (-CORTE - d - X(0)) / u
  for (const [a, b] of vanosAyacucho) reja(e, a, b, 1.12, 3.14, .1, blanca, .15, 5)
  reja(e, filo(-.78) + .16, 3.35, 4.78, 6.42, .1, blanca); reja(e, 4.6, 7.1, 4.78, 6.42, .1, blanca)
  reja(e, 7.54, 16.16, 8.08, 9.88, 1.3, blanca, .16); reja(e, 16.6, 24.2, 8.1, 9.8, .1, blanca, .16)
  for (const s of [7.5, 16.2]) reja(lapiz(s < 8 ? g.plano(X(s), 0, X(s), 1.28) : g.plano(X(s), 1.28, X(s), 0), (q) => q), .02, 1.26, 8.08, 9.88, .06, blanca, .16)
  // Caja de medidores, foco y cables del encuentro con la calle.
  caja(3.7, 4, 1.45, 1.95, .01, .16, CHAPA | 0x6d7270); caja(9.3, 9.9, 4.05, 4.3, .3, .7, CHAPA | 0xa9aaa4)
  for (const [a, y, b, Y] of [[3.6, 3.1, 4.1, 3.12], [4.1, 3.12, 4.12, 6.1], [16.3, 4.3, 16.42, 7.4], [24.3, 3.3, 24.36, 6.4]]) g.line(X(a), y, X(b), Y, .13, .022, junta)
  pano(12.95, 13.4, .86, 1.02, .136, CARTEL | 0xd8d5cc)
}

// Solar de la facultad: portón granate entre pilares de hormigón, valla de
// calamina hasta la casa siguiente y, al fondo, los talleres de ladrillo.
function solarFacultad(g, detalle) {
  const { W, panel, quad, box, ring } = g, e = lapiz(g, (s) => s), { pano, caja } = e, P = 3.55, H = 2.2
  const n = Math.max(6, round((W - P) / .92)), paso = (W - P) / n, tonos = [0xb9bcbb, 0xaeb0ae, 0xc6c8c5, 0xa5a6a2, 0xbfc0bb]
  if (!detalle) {
    for (const [a, b] of [[0, .24], [P - .55, P]]) caja(a, b, 0, 4, -.42, .02, liso(hormigon))
    caja(-.01, P + .01, 3.72, 4.03, -.43, .03, liso(0x8f877b))
    pano(.24, P - .55, .12, 3.6, -.2, CHAPA | 0x6a3029); e.atras(.24, P - .55, .12, 3.6, -.22, CHAPA | 0x59302b)
    for (let i = 0; i < n; i++) {
      const a = P + i * paso, h = H + .05 * sin(i * 5.3), c = CHAPA | tonos[(i * 3) % 5]
      pano(a, a + paso, .08, h, -.02, c); e.atras(a, a + paso, .08, h, -.05, c)
    }
    // Patio de tierra y nave del fondo.
    e.piso(0, W, .1, -7.4, -.42, 0x9f9079)
    const y = 6.4, z = -7.4
    pano(1.6, W, 0, y, z, 0xe9d6c8, 'ladrillo')
    for (let s = 1.6; s < W; s += (W - 1.9) / 7) caja(s, s + .3, 0, y, z - .1, z + .06, liso(hormigon))
    for (const v of [3.1, 6.25]) caja(1.6, W, v, v + .3, z - .1, z + .05, liso(hormigon))
    quad([1.6, y + .3, z + .3], [W, y + .3, z + .3], [W, y + 1, z - 4], [1.6, y + 1, z - 4], CHAPA | 0xd9dad6)
    return
  }
  // Canalón de cada chapa, listones de atrás y las señales de no estacionar.
  for (let i = 0; i < n * 5; i++) { const a = P + i * paso / 5; panel(a + .05, H * .5, -.014, .035, H - .12, CHAPA | 0x8b8e8d) }
  for (let i = 0; i < n; i += 3) box(P + i * paso, H * .56, -.1, .07, H * 1.12, .06, MADERA | 0x8a6a48)
  for (let s = .34; s < P - .6; s += .16) pano(s, s + .03, .16, 3.56, -.194, CHAPA | 0x532620)
  pano((P - .31) / 2 - .012, (P - .31) / 2 + .012, .14, 3.56, -.19, 0x2a1614)
  for (const s of [.85, 2.4]) {
    ring(s, 2.55, -.186, 0, 0, .27, 0xf0eee6, 20); ring(s, 2.55, -.18, .23, .23, .04, 0x2c2a2a, 20)
    g.label('E', s, 2.55, -.176, .2, .24, 0x242222); g.line(s - .15, 2.72, s + .15, 2.38, -.172, .035, 0xb8322c)
  }
  desconches({ ...g, r: random(77) }, .02, P, 3.74, 4, 6, 0xb3a898, .044)
}

export const facultadArquitectura = { facultadSeis, facultadChaflan, facultadAyacucho, solarFacultad }
