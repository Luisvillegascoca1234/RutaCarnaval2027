import { hierro, medido, nogal, tinte } from './piezasAyacuchoMercado'
import { faldones, tigo } from './piezasCocW'
import { rejaHorizontal, tejadillo, ventanaMarco } from './piezasCamachoMercado'
import { mata } from './fachadasMurguiaColegios'
import { adobes, ladrillo, litigio, manchas, planchas, planchasTendidas, portada, tinaco, zocaloJunta } from './piezasBalS'

// Calle que prolonga Aldana entre La Plata y Presidente Montes, y su remate al
// oeste de Montes. s son metros de izquierda a derecha en el alzado
// rectificado de agosto de 2015; las cotas se cuentan desde la vereda.
export const corteMontes = 1.8

// --- Acera norte, de Montes a La Plata ------------------------------------------
// Casa de tablilla blanca con hastial a la calle, pilastras de laja y bajo rosado.
const tablillaBlancaBalS = medido(0, 15.3, (e) => {
  const blanca = 0xe9e6db, rosa = 0xc08a92, laja = 0xa58f76, junta = 0xe4dfd0, roja = 0x9c3d3f
  const a = 3.4, b = 15.3, m = 9.35, y = 8.1, cima = 10.5, fondo = -9.5
  e.caja(a, b, 0, y, fondo, 0, blanca); for (const d of [.004, fondo]) e.cara([[a, y, d], [b, y, d], [m, cima, d], [m, cima, d]], blanca)
  for (const [p, q] of [[a - .35, m], [b + .1, m]]) { const k = p < q ? y - .3 : y - .1; e.cara([[p, k, .35], [q, cima, .35], [q, cima, fondo], [p, k, fondo]], roja); e.cara([[p, k - .2, .36], [q, cima - .2, .36], [q, cima + .06, .36], [p, k + .06, .36]], tinte(roja, .86)); e.cara([[p, k - .05, 0], [q, cima - .05, 0], [q, cima - .05, .34], [p, k - .05, .34]], tinte(blanca, .7)) }
  e.fino(() => { for (let h = 3.2; h < cima - .3; h += .3) { const t = Math.max(0, (h - y) / (cima - y)); e.pano(a + 1.1 + Math.max(0, (m - a) * t - 1), b - 1 - Math.max(0, (b - m) * t - .8), h, h + .035, 0xbdb8a8, .016) } })
  e.pano(a + 1.1, b - 1, .7, 3.05, rosa, .014); e.laja(a, b, 0, .72, laja, junta, .05); e.laja(a, a + 1.1, .72, y + .1, laja, junta, .07); e.laja(b - 1, b, .72, y - .1, laja, junta, .07); e.caja(a, a + 1.1, y, 9.7, -1.1, .07, laja); e.caja(a - .08, a + 1.18, 9.7, 9.84, -1.2, .14, tinte(laja, .8))
  for (const s of [4.75, 7.35, 9.95, 12.45]) {
    e.ventana(s - .3, s + 1.5, 1.4, 3, 0xe5e3da, { hojas: 3, tile: 'visillo' }); e.caja(s - .4, s + 1.6, 1.24, 1.36, 0, .16, tinte(rosa, 1.05))
    e.fino(() => { for (let t = s - .28; t < s + 1.5; t += .2) e.pano(t, t + .025, 1.4, 3, hierro, .15); for (const h of [1.6, 2.8]) e.pano(s - .3, s + 1.5, h, h + .03, hierro, .152); e.g.ring(e.X(s + .6), 2.2, .16, .15, .15, .04, hierro, 14) })
    e.ventana(s - .2, s + 1.35, 5, 6.6, 0xf1efe7, { hojas: 2, cuadros: 3, tile: 'cortina' }); e.caja(s - .3, s + 1.45, 4.84, 4.96, 0, .16, rosa)
  }
  for (const [s, h] of [[6.5, 8], [9.3, 8], [12.2, 8], [9.3, 9.2]]) e.fino(() => { for (let k = 0; k < 6; k++) e.pano(s - .52 + k * .18, s - .4 + k * .18, h, h + .16, 0x3b3a36, .02) })
  // Jardín de la esquina: murete de laja, pilares y reja, con el porche de teja.
  e.laja(0, a, 0, .85, laja, junta, .02); e.caja(0, a, 0, .85, -.32, 0, laja); for (const s of [.2, 1.5, 2.8]) { e.caja(s - .2, s + .2, 0, 1.75, -.34, .03, laja); e.caja(s - .26, s + .26, 1.75, 1.86, -.4, .08, tinte(junta, .9)) }
  e.fino(() => { for (let s = .45; s < 3.3; s += .17) e.pano(s, s + .025, .85, 1.6, hierro, -.14); e.pano(0, a, 1.45, 1.49, hierro, -.135) })
  e.cara([[1.5, 2.9, -6.4], [1.5, 2.9, -3.2], [a, 3.5, -3.2], [a, 3.5, -6.4]], 0xa9563f); e.caja(1.6, 1.85, 0, 2.9, -3.5, -3.25, laja); e.caja(1.6, 1.85, 0, 2.9, -6.3, -6.05, laja); e.cara([[0, .05, -.3], [a, .05, -.3], [a, .05, -9.5], [0, .05, -9.5]], 0x8a8468)
  mata(e.g, e.detalle, e.X(.9), .1, -2, .7, 1.6)
})

// Torre de departamentos ocre y crema, en obra, tras un cerco de planchas.
const torreOcreBalS = medido(15.3, 25.3, (e) => {
  const ocre = 0xbd8648, crema = 0xe2d9c4, h0 = 3.7, piso = 2.9, F = -1.1, fondo = -13
  e.caja(16.7, 24.8, h0, 21.4, fondo, F, 0xb06a4e); e.caja(17.6, 23, 21.4, 23.6, -11, -6, 0xa9654a)
  for (const s of [16.9, 20.6, 24.4]) e.caja(s - .2, s + .2, 0, h0, F - .5, F - .1, 0x9a8f80); e.caja(16.7, 24.8, 0, h0, -7, -6.8, 0x4a423b)
  e.pano(16.7, 18.4, h0, 21.4, ocre, F + .012); e.pano(18.4, 24.8, h0, 21.4, tinte(ocre, .97), F + .01)
  for (const [lado, s] of [['izquierda', 16.7], ['derecha', 24.8]]) e[lado](s, 13, F, (m) => { m.trama(0, 11.9, h0, 21.4, 0xf0c0a8, 'ladrillo', 1.7, 1.2, .012); for (let k = 0; k <= 6; k++) m.pano(0, 11.9, h0 + k * piso - .12, h0 + k * piso + .12, 0xa39b8e, .02); if (lado === 'derecha') for (let k = 0; k < 6; k++) m.pano(5, 7.2, h0 + k * piso + .5, h0 + k * piso + 2.3, 0x3d3833, .024) })
  for (let k = 0; k < 6; k++) {
    const y = h0 + k * piso
    e.pano(17.15, 17.85, y + 1.5, y + 2.65, k ? 0xd9d2c4 : 0x59616a, F + .03, k ? undefined : 'cristal'); e.caja(17, 18, y + 1.36, y + 1.46, F, F + .1, tinte(ocre, 1.12))
    for (const [a, b, v, j] of [[18.4, 21.4, .55, 0], [21.4, 24.8, .85, -.35]]) {
      const d = F + v, q = y + j
      e.caja(a, b, q, q + 1.2, F, d, ocre); for (const h of [.42, .9]) e.pano(a, b, q + h, q + h + .28, crema, d + .012); e.caja(a - .03, b + .03, q + 1.2, q + 1.28, F, d + .07, tinte(ocre, 1.1))
      if (k) { e.pano(a, b, q + 1.28, q + 2.75, j ? 0xb3563a : 0xd9d2c4, F + .025); e.caja(a, b, q + 2.6, q + 2.9, F, d - .05, ocre) } else { e.en(d - .1, (m) => { m.pano(a, b, q + 1.28, q + 2.75, 0x3c4250, 0, 'cristal'); m.fino(() => m.reticula(a, b, q + 1.28, q + 2.75, 3, [q + 1.6], 0x2b2521, .02, .06)) }); e.caja(a, b, q + 2.7, q + 2.9, F, d, ocre) }
    }
  }
  e.caja(15.3, 16.7, 0, 3.1, -4, -3.8, 0xd8d5cb); e.caja(16.1, 19.4, .1, 2.6, -.1, -.02, 0x7a2f35); e.fino(() => { for (const s of [17.6, 18.75]) e.pano(s, s + .04, .15, 2.55, 0x4d1c22, 0); e.pano(17.9, 18.3, 1.5, 1.95, 0xdde0dc, .004) })
  planchas(e, 19.4, .05, [[1.1, 3.6, 0xa9b1b0], [.75, 2.8, 0x9ea7a6], [1.1, 3.9, 0xb0b7b5], [1.4, 2.9, 0xa4adab], [1.55, 3.1, 0xadb4b1]]); planchas(e, 15.3, .05, [[.8, 2.7, 0xaeb4b0]])
  e.fino(() => { for (const [s, y, c] of [[23.4, 1.7, 0x5a6fa5], [24.2, 1.3, 0x5a6fa5], [21, 1.6, 0xd8d5c6]]) e.pano(s, s + .45, y, y + .55, c, .04) })
})

// Muro de ladrillo a medio levantar sobre un garaje de chapa.
const ladrilloCrudoBalS = medido(25.3, 31.9, (e) => {
  ladrillo(e, 25.3, 26.8, 3.2, 5.9); ladrillo(e, 26.8, 31.9, 3.35, 6.5); ladrillo(e, 30.7, 31.9, .05, 3); ladrillo(e, 26.8, 27.75, .05, 3); e.caja(26.8, 31.9, 3, 3.35, 0, .08, 0xa29c92)
  e.pano(29.6, 31, 5.35, 6, 0x8fa3b3, .03); e.marco(29.6, 31, 5.35, 6, .06, 0xb9806a, .05, true); planchas(e, 25.3, .05, [[.7, 3.25, 0x8a5a42], [.8, 3.15, 0x9a6448]])
  e.pano(27.75, 30.7, .1, 3, 0xd9d3c0, .022, 'cochera'); e.fino(() => e.pano(29.2, 29.25, .1, 3, 0x8e8878, .034)); e.pano(31, 31.6, .1, 1.1, 0x9b958a, .03); e.medidor(31.35, 1.75)
})

// Paso con tejadillo de teja y reja oscura de barrotes.
const tejadilloRejaBalS = medido(31.9, 35.5, (e) => {
  for (const [a, b] of [[31.9, 32.15], [35.2, 35.5]]) e.caja(a, b, 0, 3.4, -.6, 0, 0xd8d2c4); tejadillo(e, 31.8, 35.6, 3.45, 4.15, .75, 0xa8654e, 0xe2ddd0); e.cara([[31.8, 4.15, .02], [35.6, 4.15, .02], [35.6, 3.6, -1.6], [31.8, 3.6, -1.6]], 0x9a5c48); e.caja(31.9, 35.5, 3.1, 3.45, -.5, 0, 0xded8ca)
  e.caja(31.9, 35.5, 0, 3.6, -6.2, -6, 0xb5ab99); e.cara([[31.9, .04, 0], [35.5, .04, 0], [35.5, .04, -6], [31.9, .04, -6]], 0x8c877c); e.caja(32.15, 35.2, 1.35, 1.6, -.08, -.03, 0x33363b)
  e.fino(() => { for (let s = 32.2; s < 35.2; s += .15) e.pano(s, s + .07, .12, 3.02, 0x3b3f45, -.02) }); e.base(() => e.pano(32.15, 35.2, .12, 3.02, 0x5a5d60, -.09))
})

// Casa larga de color crema con dos molduras corridas.
const cremaLargaBalS = medido(35.5, 52.8, (e) => {
  const muro = 0xdcc598, salmon = 0xb98a5c
  e.pano(35.5, 52.8, 4.3, 5.6, tinte(muro, 1.03)); for (const [y, c, v] of [[5.5, salmon, .16], [4.24, tinte(salmon, .94), .11], [2.98, tinte(salmon, .94), .1]]) e.caja(35.5, 52.8, y, y + .13, 0, v, c); e.pano(35.5, 52.8, .05, .42, 0xc08d76, .016)
  for (const [a, b] of [[36.8, 38.7], [42.2, 44]]) { ventanaMarco(e, a, b, 1.2, 2.5, 0x5b4a3e, 0xe3dcca, { hojas: 3, tile: 'cortina' }); rejaHorizontal(e, a, b, 1.2, 2.5, 0xe6e4dc) }
  e.puerta(46.7, 47.6, 2.5, 0x3e2a26, { hojas: 1 }); e.pano(49.1, 51.5, .1, 2.5, 0x4a3831, .022, 'cochera'); e.marco(49.1, 51.5, .1, 2.5, .08, 0x8b7a66, .04); e.medidor(48.3, .75)
  manchas(e, [[40.4, 3.4, .5, .22, 0x9a9384], [38.3, 4.05, 1, .14, 0xb7a88b], [45, 4.75, .6, .3, 0xcab58f], [51.6, 3.7, .7, .3, 0xb9a585]]); e.garabato(39.1, 41, 1.6, 0x4a5a78); e.garabato(45.2, 46.3, 1.4, 0x3a3f46); e.garabato(47.9, 48.8, 1.75, 0x2b2f36); e.garabato(51.9, 52.4, 1.2, 0x3a3f46)
})

// Dos plantas crema con cuerpo volado y zócalo de azulejo granate.
const cremaVoladaBalS = medido(52.8, 63.2, (e) => {
  const muro = 0xe3cda2, marco = 0x7d4a34, V = .6
  e.caja(53.1, 59.4, 2.75, 6.25, 0, V, muro); e.en(V, (m) => { m.ventana(53.7, 57.2, 4.05, 5.75, marco, { hojas: 6, cuadros: 3, tile: 'cortina' }); m.caja(53.3, 59.2, 3, 3.55, 0, .04, tinte(muro, .92)); m.fino(() => { for (const y of [3.12, 3.3]) m.pano(53.4, 59.1, y, y + .02, 0xb9a781, .046) }); m.ventana(57.9, 59.1, 4.05, 5.75, marco, { hojas: 2, tile: 'cristal' }) })
  e.caja(52.7, 63.25, 6.2, 6.36, -.3, V + .08, 0xded8ca); e.ventana(60.2, 62.8, 3.75, 4.95, marco, { hojas: 5, cuadros: 2, tile: 'cortina' }); e.caja(59.6, 63.1, 2.95, 3.5, 0, .05, tinte(muro, .92))
  for (const [a, b, n] of [[53.9, 56, 4], [60.4, 62.3, 4]]) { e.ventana(a, b, 1.15, 2.45, marco, { hojas: n, cuadros: 2, tile: 'cortina' }); e.caja(a - .1, b + .1, 1.02, 1.12, 0, .1, 0xded8ca) }
  for (const [a, b] of [[52.8, 57.3], [59.6, 63.2]]) zocaloJunta(e, a, b, .05, .95, 0x7c3a30, 0xe6e0d2, 2, .85); e.pano(57.4, 59.5, .1, 2.3, 0x8a3d33, .022, 'cochera'); e.tubo(52.95, .1, 6.1, 0xe8e6de, .12); e.tubo(63, .1, 6.1, 0xe8e6de, .12); e.medidor(56.5, .7, .08)
})

// Casa verde con el revoque saltado.
const verdeDesconchadaBalS = medido(63.2, 70.6, (e) => {
  const verde = 0x9db491
  e.caja(63.2, 70.6, 5, 5.14, -.35, .08, 0x9b7a62); manchas(e, [[64, 4.6, .8, .2, 0x8f7650], [63.7, 3.2, .5, .3, 0x9a8058], [65.7, 3.4, .3, .32, 0x86704c], [66.2, 2.7, .7, .22, 0x9a8058], [69.9, 4.7, .8, .22, 0xa8896f], [64.6, 1.4, .9, .4, 0xc4b79c], [69.4, 2.6, .8, .5, 0xcfc8b4]])
  e.zocalo(.45, 0x9b9484, 'cemento', 63.2, 70.6); e.marco(65.2, 66.4, 1.35, 2.4, .12, 0xd6cfb8, .05, true); e.ventana(65.2, 66.4, 1.35, 2.4, 0x5b5a48, { hojas: 2, reja: 0x4c4a42 }); e.marco(68.6, 69.55, .1, 2.3, .4, 0xded8c8, .05); e.pano(68.6, 69.55, .1, 2.3, 0x2a241f, .014); e.vano('tablas', 68.75, 69.5, .1, 2.15, 0xa37a4c, { hojas: 1 })
  e.medidor(67.6, 2.1); e.medidor(67.6, 1.25); e.garabato(63.6, 64.8, 1.8, 0x3a4a4f); e.garabato(66.6, 67.3, 1.85, 0x3f6f98); e.tubo(67.75, 2.2, 5, 0xc9c6b8, .08); e.pano(63.2, 70.6, 3.95, 4, tinte(verde, .86), .016)
})

// Frente corto de cemento gris.
const cementoGrisBalS = medido(70.6, 74.7, (e) => {
  e.caja(70.6, 74.7, 4.18, 4.34, -.3, .08, 0x8d857a); e.trama(70.6, 74.7, .05, 4.2, 0x9b9184, 'cemento', 2.6, 2.6, .01); e.ventana(71.6, 72.9, .95, 1.9, 0xb5b1a6, { hojas: 2 }); e.fino(() => { for (let s = 71.65; s < 72.9; s += .13) e.pano(s, s + .03, .9, 1.95, 0xe4e2da, .15) }); e.zocalo(.35, 0x857d71, 'cemento', 70.6, 74.7)
})

// Casa blanca de la esquina de La Plata con cornisa cóncava muy volada.
const cornisaCurvaBalS = medido(74.7, 83, (e) => {
  const blanco = 0xe4e4df, b = 83
  const perfil = [[4.55, .02], [4.95, .1], [5.35, .3], [5.7, .62]]
  perfil.slice(1).forEach(([y, d], i) => { const [y0, d0] = perfil[i]; e.cara([[74.7, y0, d0], [b + d0, y0, d0], [b + d, y, d], [74.7, y, d]], tinte(blanco, 1 - i * .05)); e.cara([[b + d0, y0, d0], [b + d0, y0, -6], [b + d, y, -6], [b + d, y, d]], tinte(blanco, .94)) })
  e.caja(74.7, b + .7, 5.7, 5.86, -6, .7, 0xb9b8b2); e.caja(74.7, b, 4.4, 4.55, 0, .09, tinte(blanco, .93))
  e.fino(() => { for (const s of [80.6, 81.5, 82.4]) e.cara([[s, 4.6, .05], [s + .07, 4.6, .05], [s + .07, 5.68, .64], [s, 5.68, .64]], tinte(blanco, .8)) })
  e.cara([[74.7, 5.86, .3], [b + .3, 5.86, .3], [80, 7.2, -4], [74.7, 7.2, -4]], 0xb98a80); e.cara([[b + .3, 5.86, .3], [b + .3, 5.86, -7.5], [80, 7.2, -4], [80, 7.2, -4]], 0xae8076)
  // Faldón trasero, hastial de la medianera y trasdós de la cornisa: desde La Plata se ve por detrás.
  e.cara([[80, 7.2, -4], [74.7, 7.2, -4], [74.7, 5.86, -7.5], [b + .3, 5.86, -7.5]], 0xa67a70); e.cara([[74.7, 5.86, .3], [74.7, 5.86, -7.5], [74.7, 7.2, -4], [74.7, 7.2, -4]], blanco)
  e.cara([[74.7, 4.4, -6], [b, 4.4, -6], [b, 5.7, -6], [74.7, 5.7, -6]], tinte(blanco, .9)); e.cara([[b, 4.55, -6], [b + .1, 4.95, -6], [b + .62, 5.7, -6], [b, 5.7, -6]], tinte(blanco, .9))
  ventanaMarco(e, 75.6, 76.7, 3.2, 4.45, 0x5a4a40, 0xf1f0ea, { hojas: 2, tile: 'cortina' }); e.fino(() => { for (let s = 75.65; s < 76.7; s += .15) e.pano(s, s + .028, 3.15, 4.5, 0xf0efe8, .17); for (const y of [3.4, 4.2]) e.pano(75.55, 76.75, y, y + .03, 0xf0efe8, .172) })
  e.laja(77.1, 83, .05, 1.35, 0x9c8b73, 0xd2c8b2, .04); e.caja(77.1, 83, 1.35, 1.5, 0, .1, 0xa79a84); e.tubo(74.85, .1, 2.9, 0xa0443c, .11); e.tubo(74.85, 2.9, 5.6, 0xd4d4ce, .11); e.garabato(75.5, 77.4, 1.9, 0x7a7f86); e.garabato(79, 79.7, 1.95, 0x5a7f98)
})

// --- Acera sur, de La Plata a Montes ---------------------------------------------
// Solar de la esquina: muro de adobe sobre roca, coronado de planchas viejas.
const oxido = 0x8d5540, zinc = 0x9aa3a3
const roca = (e, a, b, d = .1) => { e.cara([[a, .02, d + .4], [b, .02, d + .4], [b, .55, d], [a, .55, d]], 0xa9947a); e.base(() => { const r = e.g.r; for (let s = a + .2; s < b - .2; s += .5) e.caja(s, s + .25 + r() * .3, 0, .2 + r() * .35, 0, d + .1 + r() * .3, tinte(0xa08a70, .85 + r() * .3)) }) }
const solarCalaminaAldanaBalS = medido(0, 9.3, (e) => {
  e.caja(0, 9.3, 0, 2.3, -.4, 0, 0x8f8577); adobes(e, 0, 9.3, .4, 2.3, 0x978c7d); roca(e, 0, 9.3)
  planchas(e, 0, 2.2, [[.5, 3.7, oxido], [.55, 3.5, zinc], [.5, 3.7, 0x7d4b3a], [.8, 3.5, zinc]]); for (const [a, b, c] of [[2.35, 5.4, 0x94604a], [5.4, 9.2, 0xa9aeaa]]) for (const [y0, y1] of [[2.25, 3.05], [3.05, 3.8]]) planchasTendidas(e, a, b, y0, y1, y0 < 3 && a > 5 ? 0x9ba3a1 : c)
})
// Restos de una casa de adobe con el hastial caído y una puerta de tablas.
const adobeCaidoBalS = medido(9.3, 14, (e) => {
  const barro = 0x9a7560, P = [[9.3, 5.3], [9.75, 5.1], [10.2, 4.4], [11.2, 3.85], [12.2, 3.7], [13, 3.9], [14, 4]]
  P.slice(1).forEach(([s, y], i) => { const [p, q] = P[i]; for (const d of [0, -.5]) e.cara([[p, 0, d], [s, 0, d], [s, y, d], [p, q, d]], barro); e.cara([[p, q, 0], [s, y, 0], [s, y, -.5], [p, q, -.5]], tinte(barro, 1.08)) }); e.cara([[9.3, 0, 0], [9.3, 0, -.5], [9.3, 5.3, -.5], [9.3, 5.3, 0]], tinte(barro, .9))
  e.cara([[11.6, 0, -4], [14, 0, -4], [13.6, 5.6, -4], [12.3, 5.3, -4]], 0xa5684c); e.cara([[9.3, 0, -.5], [9.3, 0, -6], [9.3, 3.8, -6], [9.3, 5, -.5]], tinte(barro, .86))
  e.fino(() => { for (let y = .5; y < 3.6; y += .22) e.pano(9.35, 12.3, y, y + .02, tinte(barro, .8), .012) }); manchas(e, [[10.4, 1.4, .8, .7, 0x8a6853], [11.3, 2.9, .6, .4, 0xad8a74]])
  e.marco(12.4, 13.75, .1, 2.7, .1, 0x8a8172, .05); e.vano('tablas', 12.4, 13.75, .1, 2.6, 0x7f9a72, { hojas: 1 }); roca(e, 9.3, 12.2, .05)
})
// Muro amarillo largo con la base y la portada violetas.
const amarillaLargaBalS = medido(14, 26.3, (e) => {
  const muro = 0xcbc3a0, violeta = 0x9a86a8
  e.caja(14, 26.3, 4.36, 4.52, -.35, .1, 0x9d8f78); e.pano(14, 26.3, .75, 1.2, violeta, .014); e.zocalo(.75, 0x93897c, 'cemento', 14, 26.3)
  for (const [a, b, y0, y1] of [[16.55, 16.85, .2, 2.85], [17.95, 18.2, .2, 2.85], [16.55, 18.2, 2.62, 2.9]]) e.pano(a, b, y0, y1, violeta, .022); e.pano(16.85, 17.95, .1, 2.62, 0x2c201c, .018); e.puerta(17.05, 17.95, 2.55, 0x6d2f2a, { hojas: 1 }); e.fino(() => { for (let s = 17.1; s < 17.95; s += .14) e.pano(s, s + .03, .15, 2.5, 0x3a1c1a, .12) })
  e.medidor(18.4, 2.1); e.tubo(18.15, 2.9, 4.4, 0x7d7566, .06); e.pano(18.95, 19.35, .65, 1.15, 0xe5e2d6, .02); e.garabato(18.6, 20.8, 1.55, 0x4f8a8c); e.garabato(19.4, 20, 2.1, 0x3a3f46); manchas(e, [[23.4, 4, .5, .3, 0xb6aa88], [15.2, 3.4, .6, .3, 0xc6bd98], [25.2, 1.9, .5, .7, 0xc2b996], [21.6, .95, .5, .2, 0xb5a7b4]]); e.pano(23.3, 23.8, 3.95, 4.2, 0xe8e6dd, .024)
})
// Edificio de gravilla ocre, retirado del cordón, con bajo de madera.
const guijarroOcreBalS = medido(26.3, 33.2, (e) => {
  const ocre = 0xab9166, blanco = 0xded3ba, V = .5
  e.pano(26.3, 33.2, .05, 2.5, 0xa09a8c); e.caja(26.3, 33.2, 2.5, 8.55, 0, V, ocre); e.cara([[26.3, 2.48, 0], [33.2, 2.48, 0], [33.2, 2.48, V], [26.3, 2.48, V]], 0xb9b2a2)
  e.en(V, (m) => {
    m.fino(() => { const r = m.g.r; for (let k = 0; k < 150; k++) { const s = 26.4 + r() * 6.6, y = 2.6 + r() * 5.8; m.pano(s, s + .1, y, y + .07, tinte(ocre, .72 + r() * .6), .006) } })
    for (const [y, h] of [[2.52, .12], [4.9, .1], [5.45, .1], [7.35, .1], [8.1, .1]]) m.pano(26.3, 33.2, y, y + h, blanco, .014)
    for (const s of [26.3, 29.6, 32.95]) for (const y of [2.52, 5, 7.4]) m.pano(s, s + .25, y, y + .6, blanco, .013)
    for (const [a, b, y] of [[27.2, 29.4, 3.1], [30.5, 32.3, 3.1], [27, 29.5, 5.6], [30, 32.4, 5.6]]) { m.ventana(a, b, y, y + 1.6, 0x7e2f35, { hojas: 4, cuadros: 2, tile: 'cortina' }); m.caja(a - .1, b + .1, y - .12, y - .02, 0, .1, blanco) }
  })
  e.caja(26.2, 33.3, 8.55, 8.72, -.3, V + .14, blanco); e.ventana(28.3, 29.8, 1.05, 2.3, 0x7a4f30, { hojas: 3, cuadros: 2, tile: 'madera' }); for (const [a, b, n] of [[30, 30.9, 1], [31, 33, 4]]) e.puerta(a, b, 2.3, 0x7d5232, { hojas: n }); e.garabato(27.4, 28.2, .8, 0x4d5358)
})
// Casa baja de cemento gris con alero de chapa y portón rojo.
const grisCalaminaBalS = medido(33.2, 47.6, (e) => {
  const muro = 0x9f978a
  e.tejado({ tipo: 'chapa', sube: .7, vuelo: .35, color: 0x9a9b96, hastial: muro }, 3.75); e.pano(33.2, 47.6, .05, .8, tinte(muro, .82), .014); e.caja(33.15, 33.5, 0, 3.6, 0, .1, 0xb9b2a4)
  for (const [a, b, c] of [[35, 36.2, 0x5a3d34], [45, 46.3, 0x7a3034]]) { e.marco(a, b, .1, 2.7, .12, tinte(muro, 1.12), .06); e.puerta(a, b, 2.7, c, { hojas: 2 }) }
  e.marco(38.4, 42.1, .1, 3.1, .12, tinte(muro, 1.1), .05); e.pano(38.4, 42.1, .1, 3.1, 0x8a2c33, .02); e.fino(() => { for (const s of [39.4, 40.2, 41.1]) e.pano(s, s + .04, .1, 3.1, 0x571a20, .03); e.pano(40.25, 41.1, 2.5, 2.54, 0x571a20, .03); e.pano(39.6, 39.85, 2.6, 2.85, 0xe3e1d8, .032) }); e.garabato(38.8, 39.7, 1.7, 0xd0a7a4)
  for (const s of [34.7, 35.9]) tinaco(e, s, 4.05, -1.6, 0x3f78b0, .5, 1.15); e.garabato(42.3, 44.4, 1.75, 0x54504a); e.medidor(42.4, 1.35); e.tubo(33.7, .1, 3.6, 0xd5d3ca, .15)
})
// Pared de gravilla gris con portada de cemento y cumbrera de adobe.
const guijarroPortalBalS = medido(47.6, 54, (e) => {
  const muro = 0x8f887c
  adobes(e, 47.6, 54, 3.95, 4.6, 0xa07f66, .01, .16); e.caja(47.6, 54, 4.6, 4.7, -.35, .05, 0x8a6d58); e.trama(47.6, 54, .05, 3.95, 0xa8a093, 'piedra', 1.1, 1.1, .008); e.pano(47.6, 54, 3.9, 3.96, tinte(muro, .8), .014)
  portada(e, 50.5, 51.7, 2.8, 0xb1aca0, { t: .45, d: .06, corona: .4 }); e.puerta(50.5, 51.7, 2.75, 0x6d2c30, { hojas: 2 }); e.pano(49.2, 49.65, .75, 1.35, 0x5d5a52, .02); e.caja(50.3, 51.9, .02, .16, 0, .3, 0xa29c90)
  e.fino(() => { e.linea(48.4, 4.7, 47.9, 6.9, .05, 0xc9c6bc, .2) }); e.base(() => e.g.flag(e.X(48), 6.2, .22, .95, 1.1, [0xc23b34, 0xe0b93a, 0x2f7f4c]))
})
// Casa blanca estrecha: garaje, galería acristalada y ático a un agua.
const blancaAngostaBalS = medido(54, 61.9, (e) => {
  const blanco = 0xe2ddd2, V = .65
  e.trama(54, 61.9, .05, 2.75, 0xa39a90, 'piedra', 1, 1, .01); e.caja(54, 61.9, 2.75, 5.95, 0, V, blanco); e.en(V, (m) => { for (const y of [3.05, 3.4]) m.pano(54, 61.9, y, y + .03, 0x9c968a, .01); m.pano(54.1, 61.8, 3.8, 4.95, 0x4a4a42, .02, 'cristal'); m.fino(() => m.reticula(54.1, 61.8, 3.8, 4.95, 6, [], 0x3a3833, .035, .06)) })
  e.caja(53.95, 61.95, 5.9, 6.05, -.3, V + .06, tinte(blanco, .92)); e.cara([[54, 5.95, -.9], [57.6, 5.95, -.9], [57.6, 7.2, -.9], [54, 8.3, -.9]], blanco); e.cara([[54, 5.95, -.9], [54, 5.95, -7], [54, 8.3, -7], [54, 8.3, -.9]], 0xb77a62); e.cara([[53.8, 8.4, -.6], [57.8, 7.25, -.6], [57.8, 7.25, -7], [53.8, 8.4, -7]], 0xb98a4a); e.en(-.89, (m) => m.ventana(54.9, 56.3, 6.25, 7.15, 0x9a6a3c, { hojas: 2, tile: 'cristal' }))
  e.ventana(54.4, 56, 1.35, 2.35, 0x6d2f2c, { hojas: 3, reja: 0x5a2622 }); e.pano(57.3, 60.3, .1, 2.6, 0x7c2f33, .024, 'cochera'); e.marco(57.3, 60.3, .1, 2.6, .1, 0x5a2226, .06); e.medidor(56.6, 1.5); e.medidor(56.6, 1)
  e.fino(() => { for (const s of [55.6, 57.2, 59]) e.linea(s, 5.5, s + .6, 5.2, .05, 0x8a5a48, V + .05) })
})
// Tabique de ladrillo rojo con puerta de madera tallada.
const ladrilloTalladoBalS = medido(61.9, 65, (e) => {
  e.trama(61.9, 65, .3, 3.4, 0xd6b4ae, 'ladrillo', 1.5, .8, .012); e.caja(61.9, 65, 3.32, 3.46, -.35, .08, 0xa35f50); e.laja(61.9, 65, .02, .32, 0x9c8a74, 0x6f675b, .03)
  e.marco(62.55, 63.5, .1, 2.35, .1, 0x8fa39a, .05); e.pano(62.55, 63.5, .1, 2.35, 0xb98a4e, .03); e.fino(() => { for (const y of [.25, .95, 1.65]) { e.marco(62.72, 63.32, y, y + .5, .05, 0x7d5528, .06, true); e.pano(62.85, 63.1, y + .15, y + .3, 0xe0b77a, .05) } }); e.caja(64.05, 64.25, 1.85, 2.2, 0, .14, 0x2d2c2c)
})
// Tapia de adobe con portón celeste de chapa.
const adobePortonBalS = medido(65, 71.5, (e) => {
  adobes(e, 65, 71.5, .5, 4, 0xa79a86); e.caja(65, 71.5, 3.95, 4.08, -.4, .07, 0x8b7d69); roca(e, 65, 66.6, .02); e.laja(66.6, 71.5, .02, .5, 0x9b8d78, 0x7d7362, .02)
  e.marco(66.7, 69.4, .1, 2.75, .14, 0x8d8272, .04); e.pano(66.7, 69.4, .1, 2.65, 0x8aa0a4, .02); e.fino(() => { e.pano(68.03, 68.07, .1, 2.65, 0x54666a, .03); for (const y of [.9, 1.8]) e.pano(66.7, 69.4, y, y + .04, 0x6d8387, .03); for (const s of [67.3, 68.5]) e.pano(s, s + .3, 1.9, 2.2, 0x4a74b0, .034) })
  e.garabato(67, 68.6, 1.5, 0xe0e4e2); manchas(e, [[70.4, 2.9, .7, .5, 0xb8ac98], [65.9, 2.4, .6, .8, 0x95876f]])
})
// Casa de adobe revocado con alero de rollizos y dos ventanas altas de reja.
const teja = 0xa97e64, alto = 5.05
const canes = (e, a, b, y) => e.fino(() => { for (let s = a + .25; s < b; s += .55) e.caja(s, s + .1, y - .3, y - .18, 0, .5, 0x6d5339) })
const adobeTejaBalS = medido(71.5, 77.6, (e) => {
  const muro = 0xbcb09c
  e.tejado({ tipo: 'teja', sube: 1.6, vuelo: .6, color: teja, hastial: 0xb09b78 }, alto); canes(e, 71.5, 77.6, alto); for (const [a, b] of [[73.7, 75], [76.2, 77.4]]) { e.ventana(a, b, 2.7, 3.75, 0x7d725c, { hojas: 2 }); rejaHorizontal(e, a, b, 2.7, 3.75, 0xcfcabb) }
  e.pano(71.8, 72.8, .1, 2.75, tinte(muro, 1.12), .012); e.puerta(71.95, 72.7, 2.65, 0x4a3329, { hojas: 1, montante: .4 }); e.laja(71.5, 77.6, .02, .75, 0x9c8f7a, 0x857a68, .02); e.garabato(75.2, 76.6, 1.75, 0x4f8fa6); manchas(e, [[73, 1.2, .5, .4, 0xa99a7a], [76.9, 1.4, .6, .3, 0xb5a27c]])
})
// Esquina de Montes pintada de azul, con la puerta en el chaflán.
const azul = 0x2b48a6, desvaido = 0x8f8a80
export const tejadoTigo = { corte: corteMontes, y: alto, vuelo: .6, cumbrera: 3.7, patio: 7.4, sube: 1.6, color: teja, hastial: 0xb09b78 }
export const muroTigo = (e, a, b) => { e.pano(a, b, .3, alto - .02, azul); e.pano(a, b, .02, .34, desvaido, .014); manchas(e, [[a + (b - a) * .3, .35, .8, .22, desvaido], [a + (b - a) * .75, .3, .6, .16, 0x9b9484]]); e.pano(a, b, 4.2, alto - .05, tinte(azul, .8), .014) }
const azulTigoAldanaBalS = medido(77.6, 82.2, (e) => { muroTigo(e, 77.6, 82.2); tigo(e, 80.6, 2.6, .92, { globos: -1 }); faldones(e, 'der', tejadoTigo); canes(e, 77.6, 82.2, alto) })
const azulTigoOchavaBalS = medido(0, 2.55, (e) => {
  muroTigo(e, 0, 2.55); faldones(e, 'chaflan', tejadoTigo); for (const [y, d] of [[.17, .55], [.34, .36], [.5, .18]]) e.caja(.35, 2.2, y - .17, y, 0, d, 0xaaa294); e.pano(.5, 2.05, .5, 3.25, 0x2d2019, .02); e.puerta(.58, 1.97, 3.2, 0x6d4734, { y0: .5, hojas: 2, montante: .45, marco: nogal })
})

// --- Al oeste de Montes, acera sur ------------------------------------------------
// Esquina de la casa en litigio: dos plantas de adobe y chaflán con puerta sobre rocas.
export const altoLitigio = 6.35, tierra = 0xb09a80, barro = 0x8f7560
export const tejadoLitigio = { corte: corteMontes, y: altoLitigio, vuelo: .55, cumbrera: 3.6, patio: 7.2, sube: 1.35, color: 0x9c7a63, hastial: barro }
export const revoqueViejo = (e, a, b) => { const L = b - a; e.laja(a, b, .02, .7, 0x8f7f6b, 0x7a6d5b, .02); manchas(e, [[a + L * .2, 3.6, L * .16, 1, barro], [a + L * .62, 5.1, L * .2, .7, tinte(barro, 1.08)], [a + L * .85, 2.2, L * .1, .9, barro], [a + L * .45, 1.3, L * .2, .45, tinte(barro, .94)]]) }
const litigioLadoBalS = medido(0, 2.2, (e) => { e.laja(0, 2.2, .02, .7, 0x8f7f6b, 0x7a6d5b, .02); manchas(e, [[1.2, 4.9, .7, 1, barro], [.7, 1.8, .6, .7, 0x9f8870]]); e.tubo(2.05, .1, 5.6, 0xb5ab98, .1); faldones(e, 'izq', tejadoLitigio); e.pano(.5, 1, 1.5, 2.1, 0x3f79ad, .024) })
const litigioOchavaBalS = medido(0, 2.55, (e) => {
  faldones(e, 'chaflan', tejadoLitigio); manchas(e, [[.4, 4.6, .4, .8, barro], [2.2, 3.4, .35, .9, barro]]); e.pano(.75, 1.85, .45, 2.95, 0x2b2420, .018); e.vano('tablas', .8, 1.8, .45, 2.5, 0x5d4636, { hojas: 2 }); e.ventana(.75, 1.85, 4.3, 5.55, 0x7a6248, { hojas: 2 }); e.fino(() => { for (let s = .8; s < 1.85; s += .14) e.pano(s, s + .025, 4.25, 5.6, 0x4a4038, .15) })
  for (const [a, b, h, d] of [[.1, .9, .3, .5], [.8, 1.7, .4, .55], [1.6, 2.4, .28, .45], [.6, 2, .5, .25]]) e.caja(a, b, 0, h, 0, d, tinte(0xa99a83, .85 + h * .4)); e.medidor(2.25, 1.9); e.tubo(2.3, 2.1, 6, 0x9b917f, .06)
})
// Muro alto de adobe descarnado con puerta de madera anaranjada.
const adobeAltoAldanaBalS = medido(2.2, 11.4, (e) => {
  e.laja(2.2, 11.4, .02, .8, 0x9a8f7f, 0x857b6c, .02); adobes(e, 2.2, 11.4, 3.7, 4.6, 0xa89a86, .012); e.caja(2.2, 11.4, 4.5, 4.62, -5, .02, 0x8d8272)
  // Desván abierto bajo un faldón vencido, con rollizos y ladrillo suelto.
  e.caja(3.2, 9, 4.6, 5.15, -.5, -.35, 0x3d342d); for (const [a, b] of [[2.6, 4.2], [6, 6.9]]) e.caja(a, b, 4.6, 5.1, -.4, -.1, 0xa87f6b); e.fino(() => { for (const s of [4.4, 5.3, 7.1, 8, 8.9]) e.caja(s, s + .1, 4.6, 5.15, -.3, -.18, 0x7a5f45) })
  e.cara([[2.2, 5.45, .15], [9.4, 5.02, .15], [9.4, 5.7, -3], [2.2, 6.2, -3]], 0x7d7468); e.cara([[2.2, 5.33, .15], [9.4, 4.92, .15], [9.4, 5.02, .15], [2.2, 5.45, .15]], 0x6d5d4a); e.cara([[9.4, 4.6, 0], [9.4, 4.6, -3], [9.4, 5.7, -3], [9.4, 5.02, 0]], 0xa89a86); e.caja(2.2, 9.4, 4.6, 5.68, -3.1, -2.95, 0xa89a86)
  manchas(e, [[3.4, 3.1, 1, .7, 0xaea390], [5.4, 3.3, .8, .4, 0xcac1b1], [9.6, 2.3, 1, .8, 0xa89d8b], [4.4, 1.3, .8, .35, 0xa3978a], [8.2, 3.2, .7, .4, 0xcac1b1]]); e.marco(5.2, 6.8, .1, 2.3, .16, 0xb5aa99, .05); e.vano('tablas', 5.2, 6.8, .1, 2.3, 0x9a6a3e, { hojas: 2 })
  e.fino(() => { litigio(e, 2.7, 2.75, .8); for (const s of [5.45, 6.25]) e.pano(s, s + .32, 1.5, 1.9, 0x3f79ad, .06) })
})
// Consultorio veterinario de una planta con zócalo de piedra.
const veterinariaBalS = medido(11.4, 17.6, (e) => {
  const muro = 0xdcdad2
  zocaloJunta(e, 11.4, 17.6, .05, 1.05, 0x9a917f, 0xc8c0ae, 3, .7); e.caja(11.4, 17.6, 3.3, 3.42, -.35, .12, 0xa9634c); ventanaMarco(e, 12.3, 14.2, 1.45, 2.45, 0x4a5a55, 0xe9e7df, { hojas: 3, tile: 'celulares' }); e.fino(() => { for (let s = 12.35; s < 14.2; s += .16) e.pano(s, s + .025, 1.4, 2.5, 0x2f3334, .15) })
  e.pano(14.45, 15.75, .1, 2.75, 0xb39a70, .06); e.fino(() => { for (let k = 0; k < 9; k++) { const y = .2 + k * .27; e.linea(14.47, y, 15.73, Math.min(2.72, y + .62), .02, 0x7d6845, .07) } }); e.pano(15.8, 16.8, .1, 2.5, 0x2d3336, .03, 'cristal'); e.marco(15.8, 16.8, .1, 2.5, .07, 0x3b3633, .06)
  e.rotulo(15.1, 17.5, 2.72, 3.32, 0xd9d2ba, [], .16); e.fino(() => { e.texto('SEMEVET', 16, 17.3, 3.17, .15, 0x4a5650, .18); e.texto('VETERINARIA', 15.75, 17.42, 2.93, .2, 0x2f3a3a, .18); e.g.ring(e.X(15.45), 3.02, .18, .02, .02, .16, 0x8a6f52, 12) })
  e.medidor(17.2, 1.75); e.garabato(12.4, 13.4, 1.15, 0x2f3338); e.pano(11.4, 17.6, 3.2, 3.3, tinte(muro, .9), .014)
})
// Casa parda de hastial tendido con la bandera en el muro.
const pardaBanderaBalS = medido(17.6, 23.8, (e) => {
  const muro = 0x9b8a72, y = (s) => 4.3 + (s - 17.6) * .24
  e.cara([[17.6, 4.25, .004], [23.8, 4.25, .004], [23.8, y(23.8), .004], [17.6, y(17.6), .004]], muro); e.cara([[17.4, y(17.4) + .08, .3], [23.9, y(23.9) + .08, .3], [23.9, y(23.9) + .08, -8], [17.4, y(17.4) + .08, -8]], 0x8f8d86); e.cara([[17.4, y(17.4) - .1, .3], [23.9, y(23.9) - .1, .3], [23.9, y(23.9) + .08, .3], [17.4, y(17.4) + .08, .3]], 0x6d5d4a); e.cara([[23.8, 4.25, 0], [23.8, 4.25, -8], [23.8, y(23.8), -8], [23.8, y(23.8), 0]], tinte(muro, .9))
  e.trama(17.6, 23.8, .05, 4.25, 0xb0a08a, 'cemento', 2.8, 2.8, .01); e.ventana(18.9, 20.2, 1.55, 2.75, 0x7a3a34, { hojas: 2, cuadros: 2, reja: 0x5a3432 }); e.caja(18.8, 20.3, 1.42, 1.52, 0, .1, 0xa99a84); e.medidor(17.95, 1.5); e.fino(() => e.linea(22, 2.6, 22.5, 4.2, .05, 0xc7c2b4, .25)); e.base(() => e.g.flag(e.X(22.45), 3.4, .27, .6, .95, [0xc23b34, 0xe0b93a, 0x2f7f4c])); e.garabato(20.6, 22, 1.8, 0x5d564b)
})

export const fachadasBallivianAldana = {
  tablillaBlancaBalS, torreOcreBalS, ladrilloCrudoBalS, tejadilloRejaBalS, cremaLargaBalS, cremaVoladaBalS, verdeDesconchadaBalS, cementoGrisBalS, cornisaCurvaBalS,
  solarCalaminaAldanaBalS, adobeCaidoBalS, amarillaLargaBalS, guijarroOcreBalS, grisCalaminaBalS, guijarroPortalBalS, blancaAngostaBalS, ladrilloTalladoBalS, adobePortonBalS, adobeTejaBalS,
  azulTigoAldanaBalS, azulTigoOchavaBalS, litigioLadoBalS, litigioOchavaBalS, adobeAltoAldanaBalS, veterinariaBalS, pardaBanderaBalS,
}
