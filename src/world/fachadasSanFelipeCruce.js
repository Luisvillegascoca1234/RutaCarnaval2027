import { losaS, medido, pintada, prisma, punto, tinte, tono } from './piezasSanFelipe'

// Boca de Potosí, acera este: la casa granate que hace esquina donde la calle
// se ensancha y el muro de sillares que la sigue. De la casa, el frente a
// Potosí es remateRosaSur; aquí van el chaflán de la reja plegable, el costado
// sur y el rincón de la puerta blanca. Alturas y vuelo casan con aquel.
const rojo = 0xb4625a, coralR = 0xbb6656, blancoG = 0xefece4, vueloG = 0xd9d0bf, azulejoG = 0x4a322d, hierroG = 0x2f3032
// Planta baja y piso volado, de Potosí al rincón, en [a, d].
const bajoG = [[0, 0], [1.1, .45], [4.1, .25], [5.75, -1.35]], altoG = [[-2.02, -.12], [.85, 1.07], [4.36, .835], [6.17, -.92]]
const HG = 9.823, yG = 6.46

// Refugio de tierra en medio de la boca: anillo de losas oscuras, el armario
// rojo de chapa y el puesto de comida con su lona, tal como estaban en 2015.
// Ocupa el pavimento que bordeSur.js reserva para los puestos.
const refugio = [[-820.45, 1801.75], [-817.7, 1801.2], [-816.15, 1804.1], [-816.05, 1810.5], [-817.65, 1812], [-820.25, 1811.05]]
function puestoIsleta(e) {
  const { g } = e, P = refugio.map((p) => punto(g, ...p)), O = punto(g, -818.3, 1806.7), T = P.map(([a, d]) => [O[0] + (a - O[0]) * .66, O[1] + (d - O[1]) * .74])
  const piso = (L, y, c) => { for (let i = 0; i < L.length; i++) { const p = L[i], q = L[(i + 1) % L.length]; g.quad([O[0], y, O[1]], [q[0], y, q[1]], [p[0], y, p[1]], [p[0], y, p[1]], c) } }
  // Caja alineada con el chaflán, con centro en un punto del plano.
  const caja = (X, Z, w, f, y0, y1, c, tapa) => { const [a, d] = punto(g, X, Z); prisma(g, [[a - w / 2, d + f / 2], [a + w / 2, d + f / 2], [a + w / 2, d - f / 2], [a - w / 2, d - f / 2], [a - w / 2, d + f / 2]], y0, y1, c, tapa) }
  e.base(() => {
    piso(P, .172, 0x7f8182); piso(T, .186, 0x9a8c79)
    caja(-818.7, 1804.5, 1.02, .95, .2, 2.05, 0x7a3033, 0x63383a); for (const [x, z] of [[-819.2, 1804.7], [-818.4, 1804.9]]) caja(x, z, .34, .22, .17, .28, 0x8c8478)
    caja(-818.1, 1808.1, 1.5, .62, .17, .98, 0x3c2d28, 0x6d5a4c); caja(-818.3, 1807.9, .4, .4, .98, 1.3, 0xb9bcbd, 0xd4d6d6); caja(-817.7, 1808.4, .3, .3, .98, 1.22, 0xe7e4da); caja(-817.35, 1807.3, .3, .3, .17, .72, 0xc5803a, 0x9a6a3a); caja(-818.9, 1809.1, .26, .26, .17, .5, 0xe9e8e2)
    // Lona blanca combada sobre cuatro palos.
    const [a, d] = punto(g, -818, 1807.9), lona = [[a - 1.65, 2.2, d + 1.1], [a + 1.65, 2.1, d + 1.1], [a + 1.65, 2.32, d - 1.1], [a - 1.65, 2.42, d - 1.1]], m = [a, 2.12, d]
    for (let i = 0; i < 4; i++) { const p = lona[i], q = lona[(i + 1) % 4], b = (r) => [r[0], r[1] - .02, r[2]]; g.quad(m, p, q, q, i % 2 ? 0xe4e4e0 : 0xefeeea); g.quad(b(m), b(q), b(p), b(p), 0xc4c3bd) }
    for (const [x, y, z] of lona) prisma(g, [[x - .025, z + .025], [x + .025, z + .025], [x + .025, z - .025], [x - .025, z - .025], [x - .025, z + .025]], .17, y, 0x8a8f92)
    for (const s of [1, -1]) { const r = [[a + 1.1, 2.12, d + 1.11], [a + 1.65, 2.1, d + 1.11], [a + 1.65, 1.6, d + 1.11], [a + 1.2, 1.5, d + 1.11]]; g.quad(...(s > 0 ? r.reverse() : r), 0xd8b9a4) }
    // Banquetas de plástico y mesita con mantel.
    for (const [x, z, c] of [[-817, 1805.9, 0x27409a], [-816.95, 1806.5, 0x27409a], [-817.05, 1809.3, 0x27409a], [-817.4, 1810, 0xb5322f], [-819.4, 1808.6, 0x27409a], [-819.5, 1807.8, 0xb5322f]]) { caja(x, z, .32, .32, .56, .62, c); for (const [i, j] of [[-.12, 0], [.12, 0], [0, .12], [0, -.12]]) caja(x + i, z + j, .06, .06, .17, .56, tinte(c, .8)) }
    caja(-818.6, 1810.2, .75, .6, .17, .8, 0xe9e7e1)
  })
  // Nervios de la chapa, restos de carteles y juntas entre losas.
  {
    const [a, d] = punto(g, -818.7, 1804.5), caras = [[a - .51, d + .485, a + .51, d + .485], [a + .52, d + .475, a + .52, d - .475], [a + .51, d - .485, a - .51, d - .485], [a - .52, d - .475, a - .52, d + .475]]
    caras.forEach((c, k) => medido(0, 1, (m) => m.fino(() => { for (let i = 0; i < 7; i++) m.pano(.04 + i * .14, .09 + i * .14, .22, 2.02, 0x55242a, .004); for (let i = 0; i < 9; i++) { const s = (i * .37 + k * .19) % .8 + .04, y = .55 + (i * .53 + k * .31) % 1.25; m.pano(s, s + .06 + (i % 3) * .04, y, y + .1 + (i % 4) * .05, [0xd8d2c8, 0xbfc7cb, 0xc9b3ab][i % 3], .008) } }))(g.plano(...c), e.detalle))
  }
  e.fino(() => {
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], t = T[i], u = T[(i + 1) % P.length], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / .8)); for (let k = 0; k < n; k++) { const f = k / n, A = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], B = [t[0] + (u[0] - t[0]) * f, t[1] + (u[1] - t[1]) * f], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, w = [-(B[1] - A[1]) / L * .015, (B[0] - A[0]) / L * .015]; g.quad([A[0] - w[0], .18, A[1] - w[1]], [A[0] + w[0], .18, A[1] + w[1]], [B[0] + w[0], .18, B[1] + w[1]], [B[0] - w[0], .18, B[1] - w[1]], 0x5f6163) } })
  })
}

const chaflanGranateSfeS = medido(0, 6.64, (e) => {
  const { g } = e, tramo = (P, i, dibuja) => { const [p, q] = [P[i], P[i + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]); medido(0, L, (m) => dibuja(m, L))(g.plano(...p, ...q), e.detalle) }
  const dintel = (m, a, b, y0, y1, hojas) => { m.ventana(a, b, y0, y1, blancoG, { hojas, tile: 'visillo' }); m.marco(a, b, y0, y1, .07, blancoG, .07, true); m.caja(a - .08, b + .08, y0 - .1, y0, 0, .14, blancoG) }
  e.base(() => {
    prisma(g, [[2, -5.2], ...bajoG, [7.7, -5.2]], -.3, yG, rojo); prisma(g, [[2, -5.2], [0, 0], ...altoG.slice(1), [7.6, -5.2]], yG, HG, coralR, 0x9a8f86)
    // El vuelo dobla hacia Potosí hasta el cuerpo que ya sale allí.
    g.quad([altoG[0][0], yG, altoG[0][1]], [altoG[1][0], yG, altoG[1][1]], [altoG[1][0], HG, altoG[1][1]], [altoG[0][0], HG, altoG[0][1]], coralR)
    g.quad([-1.86, yG, -.76], [0, yG, 0], [altoG[1][0], yG, altoG[1][1]], [altoG[0][0], yG, altoG[0][1]], vueloG); g.quad([-1.86, HG, -.76], [altoG[0][0], HG, altoG[0][1]], [altoG[1][0], HG, altoG[1][1]], [0, HG, 0], 0x9a8f86)
    for (let i = 1; i < 3; i++) { const [p, q, r, s] = [bajoG[i], bajoG[i + 1], altoG[i + 1], altoG[i]]; g.quad([p[0], yG - .02, p[1]], [q[0], yG - .02, q[1]], [r[0], yG - .02, r[1]], [s[0], yG - .02, s[1]], vueloG) }
    // Rincón de la puerta blanca, con su entrepiso, y nave roja del fondo.
    prisma(g, [[5.7, -5.2], [5.7, -1.35], [7.6, -1.35], [8.6, -3], [8.6, -5.2]], -.3, 5.85, rojo, 0x8f857c); prisma(g, [[6.4, -7], [6.4, -2.6], [10.2, -2.6], [10.2, -7]], 3, 8, 0xa8544f, 0x8f7a72)
    g.quad([4.1, .17, .25], [6.64, .17, 0], [7.5, .17, -1.35], [5.75, .17, -1.35], losaS); g.quad([0, .17, 0], [6.64, .17, 0], [4.1, .17, .25], [1.1, .17, .45], losaS)
  })
  const revoque = (m, L, y0, y1, c) => m.trama(0, L, y0, y1, tono(c, 'cemento'), 'cemento', 3, 3, .006)
  // Arranque del frente de Potosí: contador y canto.
  tramo(bajoG, 0, (m, L) => { revoque(m, L, .9, yG, 0xc27a74); m.zocalo(.95, azulejoG, 'baldosa', 0, L, 0x6d544c); m.medidor(L - .3, 2.1); m.medidor(L - .3, 1.65); m.tubo(L - .3, 2.3, 6.3, 0xcfc6bb, .07) })
  // Chaflán: reja plegable bajo toldillo y ventana apaisada.
  tramo(bajoG, 1, (m, L) => {
    revoque(m, L, .9, yG, rojo); m.zocalo(.95, azulejoG, 'baldosa', 0, L, 0x6d544c); const a = .72, b = 2.4
    m.pano(a, b, .1, 2.65, 0xb5b3aa, .012); m.persiana(a, b, 2.5, 0xa9a79f); m.marco(a, b, .1, 2.65, .07, tinte(rojo, .6), .06); m.tijera(a - .06, b + .06, 2.6, hierroG)
    m.base(() => { m.cara([[a - .3, 3.12, .06], [b + .32, 3.12, .06], [b + .32, 2.98, .62], [a - .3, 2.98, .62]].reverse(), 0xcfc7ad); m.cara([[a - .3, 3.14, .05], [a - .3, 2.98, .62], [b + .32, 2.98, .62], [b + .32, 3.14, .05]], 0xd8d0b8) })
    m.fino(() => { const n = 7, w = (b - a + .62) / n; for (let i = 0; i < n; i++) { const s = a - .3 + i * w; m.cara([[s, 2.98, .625], [s, 2.8 - (i % 2) * .05, .63], [s + w, 2.8 - ((i + 1) % 2) * .05, .63], [s + w, 2.98, .625]], i % 2 ? 0xc9c1a6 : 0xd6ceb5) } m.linea(a - .4, 3.16, b + .5, 3.16, .05, 0x8a7566, .06) })
    dintel(m, .85, 2.35, 4.25, 5.25, 3)
    for (const s of [.25, 1.5, L - .15]) m.base(() => m.caja(s - .1, s + .1, yG - .28, yG - .02, 0, .5, blancoG))
    m.fino(() => { m.linea(.1, 5.95, L, 5.8, .025, 0x2a2624, .06); m.linea(L - .3, 5.8, L - .28, 4.5, .025, 0x2a2624, .04); m.pano(L - .36, L - .22, 4.4, 4.62, 0x3a3230, .05) })
  })
  // Costado sur: puerta de tablero, paño repintado más oscuro y entrepiso.
  tramo(bajoG, 2, (m, L) => {
    revoque(m, L, .9, yG, tinte(rojo, .97)); m.zocalo(.95, azulejoG, 'baldosa', 0, L, 0x6d544c); m.pano(1.5, L, .95, 1.75, tinte(rojo, .82), .012)
    m.marco(.62, 1.4, .1, 2.35, .07, blancoG, .05); m.vano('porton', .62, 1.4, .12, 2.35, 0x7a5232, { hojas: 1, cuart: 3 }); m.fino(() => m.pano(.88, 1.12, 1.85, 2.05, 0xd9b84a, .1));
    dintel(m, .72, 2.05, 4.25, 5.2, 4); for (const s of [.7, L - .2]) m.base(() => m.caja(s - .1, s + .1, yG - .28, yG - .02, 0, .5, blancoG)); pintada(m, .15, .5, 1.6, 0x7a3a36, 1); m.tubo(L - .06, .1, 5.7, tinte(rojo, .8), .08)
  })
  // Rincón retranqueado: puerta blanca con cortina y ventana de rejas.
  e.en(-1.35, (m) => {
    m.trama(5.75, 7.5, .1, 5.8, tono(tinte(rojo, .95), 'cemento'), 'cemento', 3, 3, .006); m.pano(5.95, 6.95, .1, 2.6, blancoG, .012); m.marco(5.95, 6.95, .1, 2.6, .12, blancoG, .08); m.persiana(6.02, 6.88, 2.5, 0xe2e2dd); m.vano('porton', 6.1, 6.6, .15, 2.2, 0xaeb6c2, { hojas: 1, vidrio: .7 }); m.caja(5.8, 7.3, 0, .24, 0, .4, 0x9d978d)
    m.ventana(5.95, 7.2, 4.2, 5.2, 0x5d5048, { hojas: 2, tile: 'visillo', reja: hierroG }); m.marco(5.95, 7.2, 4.2, 5.2, .06, 0xcdbfae, .05, true)
  })
  // Piso volado: una ventana en cada canto y dos en el chaflán, con reja.
  const alta = (m, a, b) => { m.ventana(a, b, 7.05, 8.5, blancoG, { hojas: 2, tile: 'visillo' }); m.marco(a, b, 7.05, 8.5, .09, blancoG, .08, true); m.caja(a - .08, b + .08, 6.93, 7.04, 0, .13, blancoG); m.fino(() => { for (let i = 0; i <= 5; i++) { const s = a + (b - a) * i / 5; m.pano(s - .01, s + .01, 7.1, 8.45, hierroG, .125) } for (const y of [7.4, 7.55]) m.pano(a, b, y, y + .025, hierroG, .13) }) }
  tramo(altoG, 0, (m, L) => { revoque(m, L, yG, HG, tinte(coralR, 1.12)); alta(m, 1.75, 2.75) })
  tramo(altoG, 1, (m, L) => { revoque(m, L, yG, HG, coralR); alta(m, .4, 1.7); alta(m, 1.92, 3.2) })
  tramo(altoG, 2, (m, L) => { revoque(m, L, yG, HG, tinte(coralR, .97)); alta(m, .85, 1.8) })
  for (let i = 0; i < 3; i++) tramo(altoG, i, (m, L) => m.base(() => m.caja(0, L, HG - .02, HG + .08, -.16, .04, tinte(coralR, .78))))
  puestoIsleta(e)
  // Letrero de chapa en la arista, con el rótulo desvaído.
  e.base(() => { e.cara([[.55, 5.35, 1.0], [-.45, 5.35, 1.75], [-.45, 5.95, 1.75], [.55, 5.95, 1.0]], 0xc9d3d0); e.cara([[-.45, 5.35, 1.73], [.55, 5.35, .98], [.55, 5.95, .98], [-.45, 5.95, 1.73]], 0xc9d3d0) })
})

// Muro de sillares: dos ventanas de tres huecos con parteluces de piedra, el
// cuerpo alto de la puerta azul y vallas pintadas. Mide 13,8 m y aquí cabe en 8,6.
const sillaresPotosiSfeS = medido(0, 8.6, (e) => {
  const c = 0xa98e64, H = 4.1, claro = tinte(c, 1.18), azul = 0x2f6fae
  e.trama(0, 8.6, .04, H, tono(c, 'piedra'), 'piedra', 2.6, 1.7, .008); e.caja(0, 8.6, H - .06, H + .12, -.3, .12, 0x8f7a58); e.zocalo(.5, 0x8d7a5c, 'piedra')
  for (const [a, b] of [[.35, 2.35], [5.45, 7.2]]) { const w = b - a; e.ventana(a, b, 1.3, 2.75, 0x5b4436, { hojas: 6, cuadros: 3, tile: 'cortina', reja: hierroG }); e.caja(a - .12, b + .12, 1.14, 1.29, 0, .16, claro); for (const f of [.21, .79]) e.caja(a + w * f - .1, a + w * f + .1, 1.3, 2.75, 0, .13, tinte(c, 1.08)) }
  e.caja(3.05, 4.75, 0, H + .75, -.3, .14, tinte(c, 1.05)); e.caja(2.95, 4.85, H + .7, H + .86, -.35, .22, 0x8f7a58); e.caja(3.05, 4.75, 2.85, 2.97, .14, .4, 0x8d7a5c)
  e.en(.14, (m) => { m.trama(3.05, 4.75, .1, H + .7, tono(c, 'cemento'), 'cemento', 3, 3, .006); m.pano(3.05, 3.5, .1, 2.8, 0xc7c0b4, .01); m.vano('porton', 3.55, 4.4, .12, 2.5, azul, { hojas: 1, cuart: 2 }); m.fino(() => { m.g.ring(m.X(3.97), 1.95, .13, .2, .2, .03, 0xe3ebf2, 18); for (const y of [2.02, 1.86]) m.pano(3.86, 4.08, y, y + .06, 0xe3ebf2, .13); m.pano(3.72, 4.24, 1.2, 1.32, 0xe3ebf2, .13); m.marco(3.85, 4.1, .72, .98, .03, 0xe3ebf2, .13, true); m.linea(3.32, 2.9, 3.36, 4.5, .04, 0x6a5a48, .03) }); m.marco(3.12, 3.42, .75, 1.2, .04, 0x9f9f96, .05, true) })
  // Vallas de campaña, sin nombres.
  e.pano(2.42, 3.02, 1.05, 2.4, 0x9db4cf, .016); e.fino(() => { for (const [y, h] of [[2, .22], [1.45, .3]]) for (let i = 0; i < 3; i++) e.pano(2.5 + i * .17, 2.61 + i * .17, y, y + h, 0xdfe6ee, .02) })
  e.pano(7.32, 8.6, .75, 2.55, azul, .016); e.fino(() => { for (const [y, a, b, h] of [[2.12, 7.72, 8.5, .22], [1.72, 7.78, 8.52, .26], [1.36, 7.72, 8.5, .16], [1.02, 7.9, 8.4, .2]]) for (let s = a; s < b - .05; s += .15) e.pano(s, s + .11, y, y + h, 0xdfe9ef, .022); e.pano(7.4, 7.62, 1, 2.42, 0x7fa6cf, .02) })
  pintada(e, 4.85, 5.35, 1.9, 0x4a4038, 1); pintada(e, 5.6, 7.1, .8, 0x3a3a42, 2)
})

export const fachadasSanFelipeCruce = { chaflanGranateSfeS, sillaresPotosiSfeS }
