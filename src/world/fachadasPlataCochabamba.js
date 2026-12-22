import { cal, desconchado, granate, hierro, marino, medido, miel, ovalo, pintadas, tinte } from './piezasPlataMercado'

// La Plata entre Cochabamba y Ayacucho. La acera oeste se mide desde Ayacucho
// y la este desde Cochabamba.

// ------------------------------- Acera oeste -------------------------------
// Casona neoclásica de Ayacucho y La Plata. La vuelta comparte las cotas de la
// esquina ya dibujada en Ayacucho: imposta 4.62, friso 7.42, cornisa 8.45 y
// ático 9.98. Cada propietario pintó su mitad.
function neoclasica(e, { muro, pilastra, zocalo, friso, recuadro, carpinteria, cornisa, pilastras, vanos, hierros, balaustre = cornisa, pedestal = cornisa }) {
  const { s0, s1 } = e
  e.pano(s0, s1, 4.3, 4.62, tinte(muro, .95), .02); e.caja(s0, s1, 4.62, 4.74, 0, .14, balaustre)
  e.caja(s0, s1, 7.42, 7.62, 0, .24, cornisa); e.pano(s0, s1, 7.62, 8.45, friso, .02)
  e.caja(s0, s1, 8.45, 8.62, 0, .26, cornisa); e.caja(s0, s1, 8.62, 8.86, 0, .22, tinte(cornisa, .82)); e.caja(s0, s1, 8.86, 9.12, 0, .62, cornisa); e.caja(s0, s1, 9.12, 9.42, 0, .78, tinte(cornisa, 1.04))
  e.caja(s0, s1, 9.4, 9.98, -.3, .3, cornisa); e.caja(s0, s1, 9.98, 10.08, -.34, .38, pedestal)
  e.fino(() => {
    const n = Math.round((s1 - s0) * e.k / .36), m = Math.round((s1 - s0) / 1.2)
    for (let i = 0; i < n; i++) { const s = s0 + (i + .5) * (s1 - s0) / n; e.caja(s - .09, s + .09, 8.6, 8.86, .2, .5, cornisa) }
    for (let i = 0; i < m; i++) { const s = s0 + (i + .5) * (s1 - s0) / m; e.pano(s - .46, s + .46, 7.72, 8.36, recuadro, .03) }
  })
  for (const [a, b] of pilastras) {
    const c = (a + b) / 2, m = (b - a) / 2
    e.caja(a, b, 0, 7.1, 0, .2, pilastra); e.caja(a, b, 0, 1.05, 0, .28, zocalo); e.caja(a - .06, b + .06, 7.02, 7.2, 0, .28, cornisa); e.caja(a - .12, b + .12, 7.2, 7.45, 0, .36, tinte(cornisa, 1.05))
    e.caja(c - m - .1, c + m + .1, 9.95, 10.42, -.36, .4, cornisa); e.caja(c - m - .16, c + m + .16, 10.42, 10.54, -.42, .46, pedestal)
  }
  for (const { s: [a, b], doble, balcon } of vanos) {
    const huecos = doble ? [[a, (a + b) / 2 - .17], [(a + b) / 2 + .17, b]] : [[a, b]]
    if (doble) e.caja((a + b) / 2 - .17, (a + b) / 2 + .17, 1.05, 7.4, 0, .12, tinte(pilastra, 1.08))
    for (const [p, q] of huecos) {
      e.ventana(p, q, 4.98, 7.1, carpinteria, { tile: 'cristal', hojas: 2, cuadros: 5 })
      e.fino(() => { for (const t of [.25, .75]) e.pano(p + (q - p) * t - .015, p + (q - p) * t + .015, 5, 6.7, carpinteria, .118) })
      e.caja((p + q) / 2 - .12, (p + q) / 2 + .12, 7.1, 7.5, 0, .3, cornisa)
      if (balcon) continue
      e.caja(p - .06, q + .06, 4.72, 4.86, 0, .32, balaustre); e.caja(p - .06, q + .06, 5.44, 5.58, 0, .32, balaustre)
      e.fino(() => { const n = Math.max(4, Math.round((q - p) / .2)); for (let i = 0; i < n; i++) { const s = p + (i + .5) * (q - p) / n; e.caja(s - .05, s + .05, 4.86, 5.44, .14, .26, balaustre) } })
    }
    if (balcon) { e.caja(a - .2, b + .2, 4.6, 4.78, 0, .55, balaustre); e.caja(a - .05, b + .05, 4.36, 4.6, 0, .3, tinte(balaustre, .95)); e.baranda(a - .16, b + .16, 4.78, .5, .86, hierros, true); e.fino(() => { for (const s of [a - .16, b + .16]) for (const y of [4.82, 5.62]) e.caja(s - .02, s + .02, y, y + .04, 0, .5, hierros) }) }
  }
}
// Portal de la casona: dos hojas talladas, reja de rombos y montante.
const portalCasona = (e, a, b, muro) => {
  e.pano(a - .12, b + .12, .05, 4.25, tinte(muro, .92), .014); e.vano('porton', a, b, .1, 2.95, 0x7a4633, { hojas: 2 }); e.caja(a - .1, b + .1, 2.98, 3.3, 0, .16, tinte(muro, 1.06)); e.ventana(a, b, 3.36, 4.16, 0x6b5a48, { tile: 'cristal' })
  e.fino(() => { const m = (a + b) / 2; for (const c of [(a + m) / 2, (b + m) / 2]) { e.g.ring(e.X(c), 1.95, .1, .15, .62, .025, 0x3f2c22, 14); for (const y of [1.5, 1.95, 2.4]) e.pano(c - .13, c + .13, y - .012, y + .012, 0x3f2c22, .1) } for (const r of [.14, .27]) e.g.ring(e.X(m), 3.76, .1, r * 1.5, r, .02, 0x4a4038, 14) })
}
const neoclasicaVerdePlaM = medido(0, 12.8, (e) => {
  const muro = 0xcdb894, pilastra = 0xa9b79d, crema = 0xd3bd92, marron = 0x4b332a
  neoclasica(e, {
    muro, pilastra, zocalo: 0x8b8676, friso: 0xc9ab86, recuadro: 0xb39b7a, carpinteria: marron, cornisa: crema, pedestal: 0x9a7a5c, hierros: 0x3b3633,
    pilastras: [[0, .45], [5.6, 6.65], [8.6, 10], [11.75, 12.75]],
    vanos: [{ s: [.75, 1.95], balcon: true }, { s: [2.35, 5.45], doble: true }, { s: [6.85, 8.4], balcon: true }, { s: [10.25, 11.5], balcon: true }],
  })
  for (const [a, b] of [[.7, 2], [2.35, 3.73], [4.07, 5.45], [6.8, 8.45]]) { e.persiana(a, b, 3.75, 0x8b6c5a, a > 2 && a < 5 ? .85 : .15); e.marco(a, b, .8, 3.75, .1, muro, .06) }
  for (const [a, b] of [[.7, 2], [2.35, 5.45], [6.8, 8.45]]) { e.pano(a, b, 3.86, 4.25, crema, .02); e.caja((a + b) / 2 - .42, (a + b) / 2 + .42, 3.92, 4.2, 0, .07, tinte(crema, .94)) }
  e.pano(2.3, 5.5, .05, .8, 0x8b8676, .03); portalCasona(e, 10.25, 11.5, crema)
  desconchado(e, 5.6, 6.6, .9, 6.8, [0xbf9f84, 0x94a58c, 0xc7bda4], 14, .214); desconchado(e, 8.6, 9.95, .9, 6.8, [0xbf9f84, 0x94a58c, 0xc7bda4], 18, .214); desconchado(e, 11.8, 12.7, 1, 4.4, [0xbf9f84, 0x94a58c], 8, .214)
  e.numero(4.7, 4.4, '1288', .22)
  pintadas(e, [[8.8, 9.7, 1.2, 0x6f7a80]])
})
const dreamToysPlaM = medido(12.8, 25, (e) => {
  const ambar = 0xdcb060, blanco = 0xeceae4
  neoclasica(e, {
    muro: ambar, pilastra: ambar, zocalo: 0x8f8676, friso: ambar, recuadro: 0x5583a3, carpinteria: 0x8a5a2f, cornisa: blanco, hierros: 0xe9e6df,
    pilastras: [[14.25, 15.6], [19.05, 20.2], [22.15, 23.55]],
    vanos: [{ s: [12.95, 14.05], balcon: true }, { s: [15.8, 18.85], doble: true }, { s: [20.4, 21.95], balcon: true }, { s: [23.75, 24.85], balcon: true }],
  })
  e.persiana(12.95, 14.05, 3.75, 0xc7cbca, .4); for (const [a, b] of [[15.85, 17.15], [17.5, 18.8]]) e.persiana(a, b, 3.72, 0x7d6050, .85); e.persiana(20.4, 21.95, 3.75, 0x7d6050, .4); e.pano(15.75, 18.9, .05, .82, 0x8f8676, .03)
  portalCasona(e, 23.75, 24.85, blanco)
  // Letras de lámina sobre panel blanco de borde rojo.
  e.caja(14.75, 19.75, 3.76, 4.5, .1, .3, 0xb5453c); e.pano(14.82, 19.68, 3.82, 4.44, 0xdfe2e6, .306); e.texto('DREAM TOYS', 14.9, 19.6, 4.12, .52, 0x35557d, .32); e.texto('DREAM TOYS', 14.94, 19.64, 4.15, .52, 0x7fa3c4, .33)
  // Rueda dentada del Rotary y placas del portal.
  e.fino(() => { const x = e.X(22.85); e.g.ring(x, 3.05, .22, .26, .26, .07, 0x5b4a2c, 18); e.g.ring(x, 3.05, .225, .1, .1, .04, 0x5b4a2c, 12); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; e.g.line(x, 3.05, x + Math.cos(t) * .2, 3.05 + Math.sin(t) * .2, .224, .035, 0x5b4a2c) } e.pano(22.6, 23.1, 2.05, 2.25, 0x4a5a63, .215) })
  pintadas(e, [[15.95, 17, 1.7, 0xa59488], [20.5, 21.6, 1.5, 0xa59488], [19.15, 20, .75, 0x3a3f44]])
})

// Casa naranja con la planta alta volada y forrada de ladrillo.
const ladrilloVoladoPlaM = medido(25, 32.5, (e) => {
  const naranja = 0xd39a4c, ladrillo = 0xc97f55, vuelo = .75
  e.caja(25, 32.5, 3.25, 7.55, 0, vuelo, naranja); e.caja(24.95, 32.55, 7.45, 7.75, -.2, vuelo + .08, 0xd0b088); e.cara([[25, 3.24, 0], [32.5, 3.24, 0], [32.5, 3.24, vuelo], [25, 3.24, vuelo]], tinte(naranja, .8))
  e.pano(25.5, 32.1, 3.75, 6.35, ladrillo, vuelo + .008)
  e.fino(() => { for (let j = 0; j < 13; j++) { e.pano(25.5, 32.1, 3.75 + j * .2 - .008, 3.75 + j * .2 + .008, 0xa96645, vuelo + .012); for (let s = 25.5 + (j % 2) * .21; s < 32; s += .42) e.pano(s - .008, s + .008, 3.75 + j * .2, 3.95 + j * .2, 0xa96645, vuelo + .012) } })
  for (const [a, b, n] of [[26.6, 29.4, 4], [31, 31.85, 1]]) { e.ventana(a, b, 4.85, 6.25, 0x4a342c, { tile: 'visillo', hojas: n, d: vuelo + .02 }); e.caja(a - .1, b + .1, 4.72, 4.85, vuelo, vuelo + .18, 0xd9d2c4); e.caja(a - .1, b + .1, 6.25, 6.42, vuelo, vuelo + .16, 0xc9c0b0) }
  e.trama(25, 32.5, .04, 3.24, 0xcf9a4a, 'estuco', 2.4, 2.4, .01)
  for (const [a, b, y] of [[26.6, 27.55, 2.7], [28.75, 29.5, 2.7], [30.35, 31.1, 2.75]]) { e.puerta(a, b, y, 0x4f403c, { marco: 0x3a2e2b, montante: a > 30 ? .5 : 0, y0: .2 }); e.caja(a - .1, b + .1, 0, .2, 0, .2, 0x9d8a6c) }
  e.pano(28.72, 29.53, 2.2, 2.75, 0xe6e9e2, .06); e.texto('ESTUDIO', 28.75, 29.5, 2.62, .12, 0x33483f, .07); e.texto('JURÍDICO', 28.75, 29.5, 2.44, .12, 0x33483f, .07)
  // Bajante quebrada que rodea el vuelo.
  e.tubo(25.2, 3.6, 7, 0x5a3a34, vuelo + .12); e.fino(() => { e.linea(25.2, 3.6, 26.35, 2.6, .12, 0x5a3a34, .5) }); e.tubo(26.38, .1, 2.65, 0x5a3a34, .14)
  e.banderola(31.6, 2.75, 3.15, .1, .75, 0xe9ebe9, [['ABOGADO', .16, 0x24272c]]); pintadas(e, [[27.75, 28.5, 1.75, 0x2b2c30]])
  e.izquierda(25, 0, vuelo, (m) => m.pano(0, vuelo, 3.25, 7.5, tinte(naranja, .92), .012)); e.derecha(32.5, 0, vuelo, (m) => m.trama(0, vuelo, 3.75, 6.35, 0xf1cdb4, 'ladrillo', 1.8, 1.8, .012))
})

// Casa baja topo de calamina plateada, con derrames encalados.
const calaminaTopoPlaM = medido(32.5, 45.3, (e) => {
  const topo = 0xa08a7c, alero = 0x7d4a40, derrame = 0xcdc7bc, H = 4.35
  e.tejado({ tipo: 'chapa', sube: 1.35, vuelo: .5, color: 0xd5dadc, fascia: [.26, alero], fondo: 7 }, H)
  e.trama(32.5, 45.3, .04, H, topo, 'estuco', 2.2, 2.2, .008); e.pano(32.5, 45.3, 2.72, 2.78, 0xe3ded5, .014)
  e.zocalo(1, 0xa9a08d, 'mamposteria')
  for (const [a, b] of [[33.3, 34.15], [35.95, 36.95], [42.7, 43.75]]) { e.caja(a - .4, b + .2, 1.05, 1.18, 0, .16, 0xb9ae9b); e.pano(a - .38, b + .16, 1.18, 3.6, derrame, .014); e.ventana(a, b, 1.25, 3.42, 0x6b3f33, { tile: 'cortina', cuadros: 4 }) }
  e.pano(38.6, 40.35, .06, 3.55, derrame, .016); e.puerta(38.85, 40.15, 3.42, 0x6e3d31, { marco: 0x4f2c24, montante: .55, y0: .15 }); e.numero(39.1, 2.68, '1260', .1); e.numero(39.85, 2.68, '1260', .1)
  e.pano(40.75, 42.5, 2.85, 3.95, 0xe9e7e0, .02); for (const s of [35, 44.9]) { e.tubo(s, .3, 4.1, alero, .14); e.caja(s - .1, s + .1, 3.95, 4.15, 0, .2, alero) }
  e.fino(() => { e.linea(40.55, 3.4, 40.55, 5.3, .05, 0x4a4440, .55) })
  e.banderola(40.55, 2.95, 3.85, .15, .7, 0xb5402f, [['NOTARÍA', .15, 0xf1e6c8, .05]]); e.banderola(37.35, 2.8, 3.35, .1, .65, 0xe9ebe9, [['ABOGADO', .13, 0x24272c]]); e.rotulo(37.85, 38.45, 2.3, 2.65, 0xd9cf9a, [['ABOGADO', .09, 0x4a4430]], .05)
  pintadas(e, [[40.6, 42.4, 1.35, 0x34363a]])
})

// Tapia con cochera de tablas bajo un tejadillo.
const cocheraTablasPlaM = medido(45.3, 48.9, (e) => {
  const barro = 0xb09a7c
  e.trama(45.3, 48.9, .04, 3.75, barro, 'estuco', 2, 2, .008); e.caja(45.3, 48, 3.6, 3.85, -.2, .32, 0x7d4a40); e.caja(48, 48.9, 3.75, 4.3, -.3, 0, tinte(barro, .95))
  e.pano(45.4, 48, .06, 2.58, 0x5a4636, .014); e.pano(45.55, 47.85, .1, 2.45, 0x7a5a44, .026)
  e.fino(() => { for (let i = 0; i <= 14; i++) e.pano(45.55 + i * .164 - .01, 45.55 + i * .164 + .01, .1, 2.45, 0x4c382b, .032); for (const y of [.6, 1.9]) e.pano(45.55, 47.85, y - .05, y + .05, 0x6b4e3b, .036); e.pano(46.67, 46.73, .1, 2.45, 0x2f241d, .038) })
  e.rotulo(48.12, 48.85, 2.55, 3.55, 0xe9e7e0, [['ABOGADOS', .14, 0x2f3f66, .22]], .05); e.fino(() => { for (let j = 0; j < 5; j++) e.pano(48.18, 48.79, 2.64 + j * .08, 2.67 + j * .08, 0x33548a, .058) }); e.rotulo(48.2, 48.8, 1.95, 2.45, 0xe9e7e0, [['ABOGADO', .12, 0x2f3f66], ['TRÁMITES EN GRAL.', .08, 0x2f3f66, -.17]], .05); pintadas(e, [[48.15, 48.8, 1.1, 0x23252a]])
})

// Casa ocre de dos plantas con los bajos aplacados de junta clara.
const aplacadoJuntaPlaM = medido(48.9, 59.9, (e) => {
  const ocre = 0xc2a47c, faja = 0xcfbd9d, H = 7.55
  e.trama(48.9, 59.9, 2.9, H, ocre, 'estuco', 2.2, 2.2, .008); e.caja(48.9, 59.9, H - .1, H + .12, -.2, .14, 0xb39c7c)
  e.pano(49.35, 59.9, 4.4, 5.62, faja, .016); e.caja(49.35, 59.9, 4.28, 4.4, 0, .1, tinte(faja, 1.04))
  for (const [a, b] of [[49.65, 50.85], [51.55, 53], [54.3, 55.5], [56.45, 57.55], [58.55, 59.7]]) { e.pano(a - .12, b + .1, 4.42, 5.6, tinte(faja, .85), .02); e.ventana(a, b, 4.5, 5.4, 0x4c3228, { tile: a > 54 ? 'cortina' : 'visillo', hojas: 3 }) }
  e.zocalo(2.72, 0xa39884, 'baldosa', 48.9, 59.9, 0xd3c5a4); e.caja(48.9, 59.9, 2.78, 3.05, 0, .06, faja); e.pano(48.9, 59.9, .04, .32, 0x9a7a64, .03)
  for (const [a, b] of [[49.75, 50.95], [54.1, 55.25]]) { e.pano(a - .08, b + .08, .1, 2.82, 0x3f2f28, .02); e.vano('porton', a, b, .12, 2.75, 0x5a3f33, { hojas: 2 }) }
  e.ventana(51.5, 52.9, 1.42, 2.72, 0xc9c3b2, { tile: 'cortina', hojas: 2 }); e.texto('ESTUDIO JURÍDICO', 51.6, 52.8, 2.55, .13, 0x4a4030, .14); e.fino(() => { for (let j = 0; j < 6; j++) e.pano(51.75, 52.65, 1.62 + j * .13, 1.66 + j * .13, 0xb08a3a, .14) })
  e.ventana(56, 57.95, 1.35, 2.72, 0x4c4038, { tile: 'afiches', hojas: 2, reja: 0x6b6154 })
  e.pano(58.75, 59.75, .1, 2.72, 0x201c1a, .03); e.pano(59.35, 59.75, .1, 2.72, 0x4f3a30, .036); e.pano(58.9, 59.15, .95, 2, 0xe9e7e0, .05)
  e.tubo(54, 2.8, 5.8, 0xc9bda4, .08); e.fino(() => { e.linea(51.25, 4.2, 51.25, 7.4, .05, 0x4a443c, .03); e.linea(51.25, 6.1, 59.8, 6.3, .02, 0x3a3835, .04) })
  e.banderola(51.95, 3.2, 3.8, .05, .3, 0xb9bcba, [['ABOGADO', .08, 0x24272c]]); e.rotulo(50.95, 51.45, 2.55, 2.9, 0x4c4a3c, [['ABOGADO', .1, 0xe6d9a8, -.06]], .08); e.pano(57.1, 57.45, .6, 1.05, 0xc9bda4, .05); e.pano(56.5, 56.9, .5, 1, 0xc9bda4, .05); pintadas(e, [[52.1, 53, 1, 0x34363a]])
})

// Casa menta de pilastras y cornisas verde azulado, con el gran letrero de
// urgencias pediátricas de canto quebrado.
const pediatricasPlaM = medido(59.9, 67.6, (e) => {
  const menta = 0xcfe0d6, verde = 0x2f8070, caoba = 0x5e3630, H = 9.2
  for (const [a, b] of [[59.9, 60.45], [64.95, 65.45]]) { e.caja(a, b, .35, H - .35, 0, .16, verde); e.caja(a - .05, b + .05, 7.75, 8.05, 0, .3, verde) }
  for (const [y0, y1, d, c] of [[7.75, 7.88, .12, verde], [7.88, 7.98, .18, 0xb7c9bd], [8.3, 8.6, .12, verde], [8.6, 8.75, .22, 0xb7c9bd], [8.98, H + .1, .34, verde]]) e.caja(59.9, 67.6, y0, y1, 0, d, c)
  desconchado(e, 65.1, 67.3, 8.1, 8.9, [0x9a6a54, 0xb9977e, 0x8a5a48], 12, .24); desconchado(e, 60.6, 67.4, .4, 7.4, [0xbdd0c4, 0xdde8e0], 14)
  for (const [a, b, p, q] of [[62.7, 64.05, 61.95, 64.85], [66.7, 67.55, 66.2, 67.6]]) {
    e.pano(a - .1, b + .08, 4.75, 7, 0xe3e6dd, .014); e.puerta(a, b, 6.45, caoba, { y0: 4.78, tile: 'cristal', marco: caoba, hojas: 2 }); e.base(() => e.pano(a + .02, b - .02, 4.8, 5.45, caoba, .05))
    e.caja(p, q, 4.6, 4.78, 0, .62, verde); e.caja(p + .1, q - .05, 4.25, 4.6, 0, .4, tinte(menta, .95)); e.baranda(p, q, 4.78, .56, .95, 0x4a302a, true); e.fino(() => { for (const y of [4.85, 5.7]) e.caja(p - .02, p + .02, y, y + .04, 0, .56, 0x4a302a) })
  }
  // Letrero en dos paños: el largo mira de sesgo y el corto cierra en rojo.
  e.pliegue(60.35, .35, 65.2, 1.25, (m) => { m.pano(60.35, 65.2, 2.98, 4.35, 0xf2efe9, 0); ovalo(m, 60.62, 3.95, .13, .16, 0xd8453a, .012, 16); m.fino(() => m.pano(60.45, 61.15, 3.5, 3.58, 0x4a3a7a, .012)); m.pano(62.3, 65.2, 3, 3.75, 0xe9a55a, .01); m.texto('EMERGENCIAS', 61.4, 65, 3.54, .3, 0x4a3a7a, .02); m.texto('PEDIÁTRICAS', 61.4, 65, 3.17, .26, 0x4a3a7a, .02); m.fino(() => { m.g.ring(m.X(61.5), 3.78, .014, .26, .26, .07, 0xf0c04a, 16); for (const [s, c] of [[62.7, 0xd8503c], [63.3, 0x3a7fae], [63.95, 0xd8803c], [64.55, 0x4a9a5c]]) { ovalo(m, s, 3.95, .2, .2, 0xe3b48c, .02, 14); m.pano(s - .18, s + .18, 4.02, 4.16, c, .026) } }) })
  e.pliegue(65.2, 1.25, 66.15, .5, (m) => { m.pano(65.2, 66.15, 2.98, 4.35, 0xd8452f, 0); m.fino(() => { for (const [s, n] of [[65.45, 11], [65.8, 10]]) for (let j = 0; j < n; j++) m.pano(s, s + .17, 3.12 + j * .105, 3.19 + j * .105, cal, .02) }) })
  e.cara([[60.35, 2.98, .1], [66.15, 2.98, .1], [66.15, 2.98, .5], [65.2, 2.98, 1.25]], 0xb9b5ac); e.cara([[60.35, 2.98, .35], [60.35, 2.98, .1], [65.2, 2.98, 1.25], [65.2, 2.98, 1.25]], 0xb9b5ac); e.cara([[60.35, 4.35, .1], [60.35, 4.35, .35], [65.2, 4.35, 1.25], [66.15, 4.35, .3]], 0xd9d6cc)
  // Bajos: consultorio, ventana tapiada de tablero y puerta de cuarterones.
  e.zocalo(.55, 0xa9998a, 'mamposteria'); e.caja(59.9, 67.6, 2.72, 2.86, 0, .08, 0xb7c9bd)
  e.pano(60.5, 61.9, .1, 2.65, 0x241f1e, .02); e.vano('puerta', 60.55, 61.15, .12, 2.6, 0x5a3b34, { hojas: 1 }); e.pano(62.45, 64.15, .72, 2.68, 0xe3e6dd, .016); e.vano('porton', 62.6, 63.98, .92, 2.55, 0x6b4438, { hojas: 2 })
  e.pano(66.2, 67.6, .1, 2.62, 0x4a332d, .02); e.vano('porton', 66.3, 67.5, .12, 2.55, 0x7a5444, { hojas: 2 }); e.numero(59.98 + .2, 2.35, '5726', .19); e.rotulo(62, 62.35, 2.5, 2.72, 0x2f3a34, [], .06); pintadas(e, [[64.1, 64.8, .85, 0x23252a]])
})

// Esquina salmón de Cochabamba: portales de medio punto con dovelas grises,
// balcones blancos sobre ménsulas y guardapolvos de arco.
const esquinaSalmonPlaM = medido(67.6, 87.1, (e) => {
  // Alturas comunes con la cara de Cochabamba (arcosRosaMonM): es la misma casa
  // y la cornisa dobla la esquina.
  const salmon = 0xdda48c, blanco = 0xe9e3d8, dovela = 0x8f887c, H = 8.9
  e.trama(67.6, 87.1, .04, 7.3, salmon, 'estuco', 2.6, 2.6, .008); e.pano(67.6, 87.1, 6.85, 7.3, 0xd3a3a0, .014)
  desconchado(e, 67.8, 84, 1.1, 7.1, [0xcb8f78, 0xe6b8a2, 0xb98a76, 0xd8a693], 56)
  e.zocalo(.82, 0x9a907f, 'mamposteria'); e.caja(67.6, 87.1, .82, .9, 0, .08, 0x8a8172)
  // Cornisa de ménsulas y pretil con remates.
  e.caja(67.6, 87.1, 7.3, 7.42, 0, .14, blanco); e.caja(67.6, 87.1, 7.6, 7.8, 0, .34, tinte(blanco, .96)); e.caja(67.6, 87.1, 7.8, 8.02, -.2, .57, blanco); e.caja(67.6, 87.1, 8.02, H, -.3, .02, 0xdcaea0); e.caja(67.6, 87.1, H - .02, H + .1, -.4, .1, 0x9a5f50)
  for (const s of [68.2, 86.6]) { e.caja(s - .5, s + .5, 8, 9.1, -.3, .12, blanco); e.arco(s - .34, s + .34, 9.05, 9.5, { arranque: 9.1, rim: .1, marco: blanco, ciego: true, d: .12 }) }
  e.fino(() => { for (let i = 0; i < 38; i++) { const s = 67.85 + i * .51; e.caja(s, s + .16, 7.42, 7.6, .05, .3, blanco) } })
  // Imposta y faja de los guardapolvos, interrumpidas por los balcones.
  for (const [a, b] of [[67.6, 69.1], [72.3, 75.05], [77.35, 78.1], [81, 84.3]]) { e.caja(a, b, 4.02, 4.16, 0, .14, blanco); e.caja(a, b, 4.16, 4.34, 0, .2, tinte(blanco, 1.03)) }
  for (const [a, b] of [[67.6, 69.75], [72, 75.2], [77.3, 78.45], [80.95, 84.3]]) { e.caja(a, b, 5.9, 6.02, 0, .12, blanco); e.caja(a, b, 6.02, 6.38, 0, .18, tinte(blanco, .97)); e.caja(a, b, 6.38, 6.48, 0, .28, blanco) }
  for (const [i, c] of [70.9, 76.15, 79.7].entries()) {
    const a = c - .58, b = c + .58
    // Ventana de medio punto y su guardapolvo.
    e.arco(a, b, 4.3, 6.65, { arranque: 6.1, rim: .16, marco: blanco, reja: null, abanico: true, tile: 'visillo' })
    e.base(() => { for (const [p, q] of [[a, c - .03], [c + .03, b]]) for (const [m, n] of [[p, p + .08], [q - .08, q]]) e.pano(m, n, 4.3, 6.1, blanco, .06) }); e.pano(a, b, 6.04, 6.14, blanco, .06); e.pano(a, b, 4.95, 5.01, blanco, .06)
    e.fino(() => { const x = e.X(c); e.g.arch(x, 6.26, .3, .88, .82, .2, blanco, null, 16, .28); for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.g.line(x, 6.14, x + Math.cos(t) * .56, 6.14 + Math.sin(t) * .5, .1, .04, blanco) } })
    // Balcón de losa sobre dos ménsulas de voluta.
    e.caja(c - 1.6, c + 1.6, 4.1, 4.3, 0, .78, blanco); e.caja(c - 1.5, c + 1.5, 3.98, 4.1, 0, .66, tinte(blanco, .93)); e.baranda(c - 1.52, c + 1.52, 4.3, .7, .82, 0xe3ddd2, true); e.fino(() => { for (const s of [c - 1.52, c + 1.52]) for (const y of [4.4, 4.72, 5.04]) e.caja(s - .02, s + .02, y, y + .04, 0, .7, 0xe3ddd2) })
    for (const s of [c - 1.15, c + 1.15]) { e.caja(s - .16, s + .16, 3.6, 3.98, 0, .54, blanco); e.caja(s - .14, s + .14, 3.26, 3.6, 0, .34, tinte(blanco, .95)); e.caja(s - .12, s + .12, 2.96, 3.26, 0, .19, tinte(blanco, .9)) }
    // Portal con dovelas grises.
    const p = c - .95, q = c + .95
    e.arco(p, q, .15, 3.1, { arranque: 2.6, rim: .3, marco: dovela, reja: null, abanico: true, tile: 'cristal' }); e.caja(c - .26, c + .26, 3.04, 3.52, 0, .2, tinte(dovela, 1.05)); e.caja(c - .38, c + .38, 3.52, 3.62, 0, .26, dovela)
    e.fino(() => { const x = e.X(c); for (let k = 1; k < 8; k++) { const t = Math.PI * k / 8; e.g.line(x, 2.62, x + Math.cos(t) * .92, 2.62 + Math.sin(t) * .46, .1, .045, blanco) } }); e.pano(p, q, 2.54, 2.64, blanco, .07)
    if (i < 2) { e.pano(p, q, .2, 2.54, 0xb9b3a4, .032); for (let k = 0; k < 3; k++) e.puerta(p + .03 + k * .63, p + .6 + k * .63, 2.52, 0xd6d1c3, { y0: .2, marco: 0xbdb7a8, paneles: 0xc4beaf, d: .045 }) }
    else { e.pano(p, q, .15, .8, 0xe3e0d6, .05); e.reticula(p, q, .8, 2.54, 3, [1.7], 0xeceae2, .08, .09); for (const [m, n] of [[p - .8, p - .05], [q + .05, q + .8]]) { e.puerta(m, n, 2.52, 0xe3e6e2, { y0: .65, marco: 0xc3c6c0, paneles: 0xd3d7d2, d: .2 }) } e.pano(c - .25, c + .15, 1.35, 1.66, 0xd8503c, .1) }
  }
  // Murales de telefonía y columna blanca de la ochava.
  e.pano(81.6, 83.6, .4, 2.4, 0x2a45a0, .02); e.fino(() => e.g.ring(e.X(82.6), 1.6, .04, .56, .38, .03, cal, 20)); e.texto('tigo', 82.18, 83.02, 1.6, .32, cal, .045); desconchado(e, 81.8, 83.5, .6, 2.3, [0xd29c86, 0xc9b3a4], 9, .024)
  e.caja(83.6, 84.35, 0, 7.3, 0, .1, tinte(salmon, .95)); e.g.round(e.X(84.65), .8, 7.3, .06, .26, blanco, .24, 12); e.caja(84.3, 85, 0, .8, 0, .36, 0xd9d5c8)
  e.pano(85, 87.1, .1, 1.25, 0x79bb45, .02); e.pano(85, 87.1, 1.25, 2.6, 0xe6ebe4, .02); e.pano(84.42, 84.88, 1.95, 2.4, marino, .33)
  e.arco(85.45, 86.65, .15, 3.1, { arranque: 2.65, rim: .2, marco: dovela, reja: null, abanico: true, tile: 'cristal' }); for (let k = 0; k < 2; k++) e.puerta(85.5 + k * .56, 86.02 + k * .56, 2.55, 0xdedacd, { y0: .2, marco: 0xbdb7a8, paneles: 0xccc7b8, d: .05 })
  e.caja(85.1, 87, 4.1, 4.3, 0, .75, blanco); e.arco(85.5, 86.6, 4.3, 6.65, { arranque: 6.14, rim: .18, marco: blanco, reja: null, abanico: true, tile: 'visillo' }); e.baranda(85.15, 86.95, 4.3, .68, .82, 0xe3ddd2, true)
  e.banderola(68.3, 2.85, 3.5, .1, 1.2, 0x23262a, [['ABOGADO', .2, 0xd3c79a]]); e.banderola(74.25, 2.4, 2.95, .1, .75, 0xf0eeea, [['ABOGADO', .15, 0xb5363a]]); e.banderola(74.05, 3, 3.5, .1, .7, 0x8fb4d3, [['ABOGADO', .12, 0x24406e]]); e.pano(74.05, 74.35, 1.1, 2.3, 0xe2a72f, .05); e.vertical('FOTOCOPIAS', 74.2, 1.13, 2.27, .1, 0xc23a7a, .06)
  e.rotulo(72.55, 73.15, 2.2, 2.6, 0xd9cc96, [['ABOGADO', .1, 0x4a4430]], .05); e.medidor(72.7, 1.45); e.medidor(73.05, 1.45); e.rotulo(82.7, 83.25, 2.52, 2.74, 0x3c5a5f, [['LA PLATA', .085, cal]], .05); pintadas(e, [[72.2, 74, 1.1, 0x3a3438], [73.6, 74.4, 1.45, 0x3a3438]])
})

// -------------------------------- Acera este -------------------------------
// Esquina blanca y verde agua con la galería acristalada volada.
const esquinaGaleriaPlaM = medido(0, 9.2, (e) => {
  const blanco = 0xe6eee8, verde = 0x4a9a8c, vuelo = .7, H = 6.05
  // Cuerpo alto con cubierta a un agua detrás de la terraza.
  e.cara([[5.3, H, -1.6], [9.2, H, -1.6], [9.2, 7.5, -1.6], [5.3, 6.9, -1.6]], blanco); e.cara([[5.3, H, -7], [5.3, H, -1.6], [5.3, 6.9, -1.6], [5.3, 6.9, -7]], tinte(blanco, .92)); e.cara([[5.1, 6.92, -1.3], [9.3, 7.55, -1.3], [9.3, 7.55, -7], [5.1, 6.92, -7]], 0xc9bd9c); e.caja(5.1, 5.35, 6.75, 7, -7, -1.2, 0xd9cfae)
  e.pano(6.7, 9.2, 2.6, H, 0xdfe9d6, .01); e.caja(0, 9.2, 5.2, 5.38, 0, .16, verde); e.caja(0, 9.2, H, H + .12, -.2, .14, 0xd6ddd4); e.caja(6.7, 9.2, 4.62, 4.74, 0, .1, verde)
  // Galería.
  e.caja(-vuelo, 6.65, 2.55, 3.42, 0, vuelo, blanco); e.caja(-vuelo - .04, 6.7, 2.98, 3.08, 0, vuelo + .03, verde); e.caja(-vuelo, 6.65, 4.95, 5.18, 0, vuelo + .08, blanco); e.caja(-vuelo, 6.65, 5.18, 5.3, 0, vuelo + .16, verde); e.caja(-vuelo + .05, 6.6, 3.42, 4.95, 0, vuelo - .06, 0xc9d6d3)
  e.en(vuelo - .05, (m) => { m.pano(-.6, 6.6, 3.44, 4.95, 0xffffff, .004, 'visillo'); m.reticula(-.6, 6.6, 3.44, 4.92, 11, [4.55], miel, .012, .1) }); for (const s of [2.95, 6.55, -.55]) e.caja(s - .07, s + .07, 2.55, 5.2, vuelo - .05, vuelo + .06, blanco)
  e.derecha(6.65, 0, vuelo, (m) => m.pano(0, vuelo, 3.44, 4.95, 0xd9c49a, .012, 'visillo'))
  e.ventana(7.05, 8.15, 3.15, 4.4, miel, { tile: 'visillo', hojas: 3 }); e.caja(6.95, 8.25, 3.02, 3.15, 0, .12, verde)
  // Bajos: tienda abierta y dos puertas de madera clara.
  e.vano('tienda', .5, 1.9, .3, 2.35, hierro, { tile: 'celulares' }); e.pano(2.3, 4.4, .1, 2.45, 0x34302c, .02); e.pano(2.4, 4.3, .5, 2.2, 0xffffff, .03, 'abarrotes')
  for (const [a, b] of [[4.9, 5.9], [6.85, 7.7]]) e.puerta(a, b, 2.3, 0xc08a48, { marco: 0x8d6433, paneles: 0xa87539 }); e.zocalo(.6, 0xb9b8ae, 'mamposteria', 6, 9.2); e.pano(6.25, 6.65, 1.25, 2.2, 0xe9ecee, .04); e.pano(6.3, 6.6, .65, 1, 0xd8803c, .045)
  desconchado(e, 8.5, 9.2, .8, 7, [0xa98c72, 0xbba48a, 0x94775e], 30); pintadas(e, [[8.4, 9.1, 1.5, 0x4a86a8]])
})

// Casa de tres plantas desconchada, con restos de pintura turquesa.
const turquesaDesconchadaPlaM = medido(9.2, 18.2, (e) => {
  const blanco = 0xe3e2de, agua = 0x7fc4c0, verde = 0x4a8f86, H = 8.1
  e.pano(9.2, 18.2, 6.25, 7.9, 0xe6e5e2, .01, 'estuco'); for (const [a, b] of [[9.2, 10.1], [14, 16]]) e.pano(a, b, 6.25, 7.9, agua, .012)
  desconchado(e, 9.3, 18, 6.3, 7.8, [0xa89480, 0xb5a08a, 0x9a8672], 34, .018); desconchado(e, 9.3, 18, 4.5, 6.2, [0xb9a894, 0xcfcac2, 0xa89480], 14, .018); desconchado(e, 9.3, 18, 2.2, 4, [0xcac8c2, 0xb7b3aa], 14, .018); desconchado(e, 17.3, 18.2, 3, 7.8, [0x7d6654, 0x8f7a64], 20, .022)
  e.caja(9.2, 18.2, H - .16, H + .06, -.2, .2, tinte(verde, .8)); e.caja(9.2, 18.2, 4.14, 4.34, 0, .16, 0x6fb0a8); e.caja(9.2, 18.2, 2.02, 2.16, 0, .14, 0xc9c8c2)
  for (const [a, b] of [[11.3, 12.15], [13.6, 14.45], [15.85, 16.65]]) for (const [y0, y1] of [[5.1, 6.05], [2.95, 3.65]]) { e.pano(a - .08, b + .1, y0 - .05, y1 + .12, 0xb5aea2, .014); e.ventana(a, b, y0, y1, 0x6b4f42, { tile: 'cortina' }); e.caja(a - .1, b + .14, y0 - .14, y0 - .02, 0, .16, 0x6fb0a8) }
  e.pano(9.2, 18.2, .04, 2.02, 0xc9c8c2, .01, 'cemento')
  for (const [a, b] of [[11.8, 12.65], [13.6, 14.45], [15.85, 16.65]]) e.puerta(a, b, 1.98, 0xa84434, { marco: 0x7d3228 }); e.pano(11.2, 11.8, .1, 1.98, 0x4a4844, .02); e.tijera(11.25, 11.8, 1.96, 0xd6d6d0)
  for (const [a, b] of [[9.2, 11.15], [12.75, 13.5], [14.6, 15.75], [16.75, 18.2]]) { e.pano(a, b, .05, .92, 0x5f9a94, .03); e.fino(() => { for (let s = a + .08; s < b - .04; s += .19) e.caja(s, s + .08, .05, .92, .03, .06, 0x74ada6) }) }
  e.banderola(12.55, 2.85, 3.8, .15, .95, 0x5c7f94, [['ABOGADOS', .15, cal, .2]]); e.banderola(15, 3, 3.75, .15, .8, 0x9aa3a5, [['aquí entel', .16, cal]]); e.banderola(16.45, 2.25, 2.5, .05, .4, 0xe9e9e4, [['ABOGADO', .08, 0xb5363a]])
  pintadas(e, [[13.05, 13.5, 1.5, 0x7a86a0], [14.6, 15.4, 1.55, 0x8d8a94], [16.1, 16.6, 1.2, 0x5e2620]])
  e.izquierda(9.2, 7, 0, (m) => { m.trama(0, 7, 6, H, 0xb59a80, 'estuco', 2, 2) })
})

// Casa malva de ventanales enmarcados y bajo de piedra.
const cajonesMalvaPlaM = medido(18.2, 24.2, (e) => {
  const malva = 0xa3928f, crema = 0xcfc6b0, H = 8.3
  e.caja(18.2, 24.2, 2.45, H, 0, .12, malva); e.caja(18.1, 24.3, H, H + .1, -.3, .35, 0x5e6063); e.caja(18.2, 24.2, H - .28, H, 0, .2, crema); e.pano(18.2, 24.2, 4.95, 5.4, 0xb9a99c, .13, 'cemento')
  desconchado(e, 18.3, 24.1, 7.3, 8, [0xb5a498, 0x9a8a86], 10, .134)
  for (const y of [3.28, 5.6]) {
    e.marco(20, 23.9, y, y + 1.5, .11, tinte(crema, .88), .4, true); e.pano(20, 23.9, y, y + 1.5, tinte(malva, .92), .13); e.ventana(20.65, 23.35, y + .14, y + 1.08, 0x5a4240, { tile: 'visillo', hojas: 5, d: .15, cuadros: 2 })
    e.ventana(18.75, 19.45, y, y + .98, 0x5a4240, { d: .15 }); e.marco(18.6, 19.6, y - .1, y + 1.2, .08, crema, .2, true)
  }
  e.caja(18.2, 24.2, 2.32, 2.46, 0, .16, tinte(crema, .85)); e.rotulo(18.6, 21.3, 2.5, 3.12, 0xd9c23a, [['CONSULTORIO', .2, 0x3a3a2c, .13], ['VETERINARIO', .2, 0x3a3a2c, -.13]], .5)
  e.zocalo(2.28, 0x8d8272, 'baldosa', 18.2, 24.2, 0x5e564c); e.puerta(18.4, 18.95, 2.2, 0x3f332e); e.puerta(20.65, 21.15, 2.2, 0x4a3c34); e.ventana(21.55, 22.6, 1.1, 2.1, 0x4a3c34, { tile: 'cristal', reja: 0x5e5148 }); e.pano(23, 23.85, .12, 2.15, 0x231f1d, .04); e.pano(23, 23.4, .12, 2.15, 0x4d4640, .05)
  e.izquierda(18.2, 7, 0, (m) => m.trama(0, 7, 7, H, 0xc9b7a8, 'estuco', 2, 2)); e.derecha(24.2, 7, 0, (m) => m.trama(0, 7, 6, H, 0xb9a398, 'estuco', 2, 2))
})

// Casa de bloque gris de junta blanca, con la mitad derecha más alta.
const bloqueGrisPlaM = medido(24.2, 38.6, (e) => {
  const gris = 0xc0bfb8, bloque = 0xb3b1a8, junta = 0xdedcd4, H = 6.45
  e.pano(24.2, 38.6, 5.42, H, bloque, .012); e.caja(32.7, 38.6, H, 7.35, -.3, .012, bloque); e.caja(32.7, 38.6, 7.35, 7.48, -.35, .08, 0x9c8f7c); e.caja(24.2, 32.7, H, H + .06, -.3, .06, 0x9a968a); e.caja(24.2, 38.6, 5.3, 5.42, 0, .12, 0x9a7a66)
  e.fino(() => {
    const filas = [[24.2, 38.6, 5.44, H], [32.7, 38.6, H, 7.34]]
    for (const [a, b, y0, y1] of filas) { const n = Math.round((y1 - y0) / .25), h = (y1 - y0) / n; for (let j = 0; j < n; j++) { e.pano(a, b, y0 + j * h, y0 + j * h + .022, junta, .02); for (let s = a + (j % 2) * .3; s < b; s += .6) e.pano(s - .011, s + .011, y0 + j * h, y0 + (j + 1) * h, junta, .02) } }
    for (let s = 24.6; s < 38.4; s += 1.6) for (let j = 0; j < 9; j++) e.pano(s, s + .5, 4.12 + j * .13, 4.13 + j * .13, tinte(gris, .86), .018)
  })
  e.pano(24.2, 38.6, 2.5, 4.02, 0xcfcdc6, .012, 'cemento'); desconchado(e, 24.4, 38.4, 2.7, 4, [0xa8947e, 0xb5a48e, 0xe3e2dd], 30, .018); e.caja(24.2, 38.6, 2.42, 2.52, 0, .1, 0xb3b1a8)
  for (const [a, b, n] of [[25, 26, 2], [27.1, 28.3, 3], [29.5, 30.9, 3], [32.35, 33.1, 2], [34.25, 35.45, 3], [36.5, 37.45, 2]]) { e.pano(a - .08, b + .08, 4.05, 5.3, 0x8f8c84, .014); e.ventana(a, b, 4.12, 5.2, 0x7d4438, { tile: 'visillo', hojas: n, cuadros: 2 }) }
  e.zocalo(.55, 0xa3a097, 'mamposteria')
  for (const [a, b, c] of [[25, 25.95, 0x6b3340], [26.85, 27.65, miel], [27.95, 28.75, miel], [30.4, 31.4, miel], [34.3, 35.3, granate], [36.5, 37.5, granate]]) { e.pano(a - .1, b + .1, .06, 2.38, 0x8f8c84, .016); e.puerta(a, b, 2.3, c, { marco: tinte(c, .7), montante: a > 27 ? .35 : 0 }) }
  e.pano(32.75, 33.55, .1, 2.35, 0x2a2725, .02); e.pano(33.2, 33.55, .1, 2, 0x8f8f7c, .026); e.caja(31.8, 33.2, 2.5, 2.62, 0, .55, 0xb9b3a4)
  e.pano(28.82, 29.02, .75, 2.4, 0xe9ebe9, .05); e.vertical('NOTARÍA', 28.92, 1, 2.35, .16, 0x24272c, .06); e.texto('N.º 8', 28.83, 29.01, .87, .1, 0x24272c, .06);
  for (const [s, c] of [[25.8, 0xe9ebe9], [27.1, 0xe9ebe9], [28.1, 0xe9ebe9]]) e.banderola(s, 2.55, 2.9, .05, .4, c, [['ABOGADO', .08, 0xb5363a]]); for (const s of [29.4, 32.2]) e.medidor(s, 1.55); pintadas(e, [[33.65, 34.1, .8, 0x4a86a8]])
  e.tubo(32.1, 2.6, 4.9, 0x4a4844, .06)
})

// Fachada clásica de la Notaría n.º 1: pilastras almohadilladas, balcones de
// carpintería roja y frontón semicircular.
const notariaFrontonPlaM = medido(38.6, 54, (e) => {
  const crema = 0xe3ddcd, piedra = 0xd3ccb9, rojo = 0xa84a40, H = 9.1
  e.caja(38.6, 54, 7.55, 7.72, 0, .16, piedra); e.caja(38.6, 54, 7.72, 8.45, 0, .1, tinte(crema, .97)); e.caja(38.6, 54, 8.45, 8.62, 0, .34, piedra); e.caja(38.6, 54, 8.62, 8.82, 0, .52, tinte(crema, 1.04)); e.caja(38.6, 54, 8.82, H + .12, -.2, .14, crema)
  e.caja(38.6, 54, 3.2, 3.36, 0, .1, piedra); e.zocalo(.95, 0xa9a190, 'mamposteria'); desconchado(e, 38.8, 53.8, 1, 8.4, [0xcfc6b2, 0xb5a892, 0xefeae0], 40)
  // Pilastras de sillares y sus remates.
  for (const [a, b] of [[38.6, 39.15], [44.95, 45.6], [47.4, 48.05], [52.35, 53]]) {
    e.caja(a, b, 0, 7.55, 0, .24, crema); e.caja(a - .12, b + .12, 7.55, 8.45, 0, .3, crema); e.caja(a - .22, b + .22, 8.45, 8.85, 0, .62, tinte(crema, 1.03))
    e.fino(() => { for (let j = 0; j < 16; j++) e.pano(a, b, .5 + j * .44, .53 + j * .44, 0x8f8672, .246) })
  }
  for (const s of [39, 52.6]) { e.caja(s - .3, s + .3, H, H + .55, -.3, .25, crema); e.caja(s - .38, s + .38, H + .55, H + .65, -.38, .32, piedra); e.g.round(e.X(s), H + .65, H + 1.1, 0, .16, piedra, .08, 8) }
  // Frontón de medio punto con medallón.
  e.base(() => { const x = e.X(46.5); for (const [r, d, c] of [[1.72, .5, piedra], [1.42, .4, crema], [1.12, .3, piedra]]) e.g.arch(x, 9.05, d, r * .99, r * 1.18, .24, c, r < 1.2 ? 0xc6bea9 : null, 18, .3); e.g.ring(x, 9.42, .12, .34, .42, .1, crema, 16); e.g.panel(x, 9.42, .1, .5, .6, 0x9a907a) })
  e.caja(44.7, 48.3, 8.82, 9.06, -.1, .6, crema); e.fino(() => { e.g.ring(e.X(46.5), 9.42, .13, .16, .22, .16, 0x857a64, 12) })
  // Puertas altas con capiteles y balcones de forja.
  for (const [a, b] of [[39.45, 40.35], [41, 41.85], [42.2, 43.05], [43.5, 44.4], [46.05, 47], [48.65, 49.6], [50.35, 51.3]]) {
    e.pano(a - .1, b + .1, 4.4, 6.95, 0xcfc6b2, .012); e.pano(a, b, 4.42, 6.55, tinte(rojo, .75), .02); e.fino(() => e.pano(a, b, 6.1, 6.18, rojo, .06))
    for (const [p, q] of [[a + .04, (a + b) / 2 - .02], [(a + b) / 2 + .02, b - .04]]) { e.pano(p, q, 4.45, 6.1, rojo, .03); e.pano(p + .08, q - .08, 5.15, 6, 0x8fa3b0, .036, 'cristal') } e.pano(a + .06, b - .06, 6.2, 6.5, 0xffffff, .03, 'cristal')
    e.caja(a - .16, b + .16, 6.95, 7.1, 0, .22, piedra)
  }
  for (const s of [40.65, 41.97 + .07, 43.27, 44.62, 45.82, 47.18, 48.42, 49.97, 51.55]) { e.caja(s - .09, s + .09, 4.5, 6.7, 0, .14, crema); e.caja(s - .14, s + .14, 6.62, 6.95, 0, .24, piedra) }
  for (const [a, b] of [[39.25, 44.75], [45.7, 47.3], [48.4, 52.2]]) {
    e.caja(a, b, 4.2, 4.4, 0, .66, crema); e.caja(a + .1, b - .1, 4.08, 4.2, 0, .5, piedra); e.baranda(a + .05, b - .05, 4.4, .6, .8, 0xb5705c, true); e.fino(() => { for (const s of [a + .05, b - .05]) for (const y of [4.5, 5.16]) e.caja(s - .02, s + .02, y, y + .04, 0, .6, 0xb5705c); for (let s = a + .7; s < b; s += 1.45) { e.caja(s - .08, s + .08, 3.68, 4.08, 0, .46, 0x4a3a30); e.caja(s - .07, s + .07, 3.42, 3.7, 0, .24, 0x4a3a30) } })
  }
  // Bajos.
  for (const [a, b, c, t] of [[39.4, 40.3, rojo], [41.25, 42.45, rojo], [43.3, 44.35, rojo], [48.65, 49.6, 0x4a3a36]]) { e.marco(a, b, .1, 3.02, .16, piedra, .1); e.vano('porton', a, b, .12, 3, c, { hojas: 2, mont: t ? 0 : .5 }) }
  e.marco(45.95, 47.05, .1, 3.02, .16, piedra, .1); e.puerta(45.95, 47.05, 3, 0x3f3330, { marco: 0x2f2624, montante: .55 }); e.fino(() => { for (const s of [46.2, 46.75]) e.pano(s - .13, s + .13, 1.85, 2, 0xe9e7e0, .06) })
  e.marco(50.4, 51.35, 1.05, 3.02, .16, piedra, .1, true); e.ventana(50.4, 51.35, 1.05, 3.02, 0xb9b3a4, { tile: 'cortina' }); e.fino(() => { e.pano(50.45, 51.3, 1.95, 3, 0x4c8494, .1); for (let j = 0; j < 7; j++) e.pano(50.55, 51.2, 2.05 + j * .13, 2.09 + j * .13, 0xe6eceb, .106) })
  e.rotulo(41.85, 43.05, 2.72, 3.22, 0x3f7f78, [['NOTARÍA DE', .13, cal, .13], ['FE PÚBLICA N.º 1', .13, cal, -.08]], .5); pintadas(e, [[44.4, 44.85, 1.4, 0xb5605a]])
  e.derecha(54, 7, 0, (m) => { m.trama(0, 7, 5, H, 0xe0d3b4, 'estuco', 2.4, 2.4) })
  e.izquierda(38.6, 7, 0, (m) => { m.trama(0, 7, 6, H, 0xcabb9c, 'estuco', 2.4, 2.4) })
  // Culata del tejado, visible desde los dos lados.
  for (const s of [38.62, 53.98]) { e.cara([[s, 8.9, 0], [s, 8.9, -7], [s, 10.3, -3.5], [s, 10.3, -3.5]], 0xc9b99a); e.cara([[s, 8.9, -7], [s, 8.9, 0], [s, 10.3, -3.5], [s, 10.3, -3.5]], 0xc9b99a) }
  e.cara([[38.6, 9, -.2], [54, 9, -.2], [54, 10.3, -3.5], [38.6, 10.3, -3.5]], 0x9a8674); e.cara([[54, 9, -7], [38.6, 9, -7], [38.6, 10.3, -3.5], [54, 10.3, -3.5]], 0x8f7c6c)
})

// Casa larga y baja de abogados, del color del durazno.
const abogadosLargaPlaM = medido(54, 76, (e) => {
  const durazno = 0xe3b98c, negro = 0x33383c, H = 4.75
  e.caja(54, 57.7, H - .1, 5.3, -5, .02, durazno); e.caja(53.95, 57.8, 5.28, 5.42, -5.1, .28, 0xd9cdb0); e.caja(57.7, 76, H - .02, H + .1, -.3, .38, 0x8a8e8c); e.fino(() => { for (let s = 57.9; s < 76; s += .8) e.caja(s, s + .1, H - .16, H - .02, 0, .34, 0x6b4a38) })
  e.pano(54.55, 57.25, 3.1, 4.7, 0x3a3440, .02); e.ventana(54.6, 57.2, 3.15, 4.65, 0x5a4a44, { tile: 'cortina', hojas: 4 }); e.texto('ESTUDIO JURÍDICO', 54.7, 57.1, 4.4, .26, 0x6a4a9c, .14); e.fino(() => e.g.ring(e.X(56.4), 3.85, .14, .2, .2, .1, 0xc79a5c, 14)); e.caja(54.45, 57.35, 2.98, 3.1, 0, .14, 0xcfa57c); e.pano(57.05, 57.45, 3.1, 4.4, 0x6fa3c0, .15)
  e.persiana(55.05, 56.75, 2.45, 0xe3e6e6, .3); e.pano(57, 57.6, .1, 2.2, 0x2a2624, .02)
  for (const [a, b] of [[58, 58.75], [60.7, 62.1], [63.65, 65], [67.85, 69.2], [70.85, 72.2], [74.5, 75.45]]) { e.marco(a, b, 3.35, 4.15, .1, 0xefe3cf, .06); e.caja(a - .16, b + .16, 3.2, 3.34, 0, .16, 0xc99c70); e.ventana(a, b, 3.35, 4.15, negro, { tile: 'visillo', hojas: 2 }) }
  e.base(() => { const x = e.X(66.6); e.g.ring(x, 3.75, .08, .36, .36, .12, 0xefe3cf, 18); e.g.arch(x, 3.75, .04, .25, .25, .01, negro, 0x3f474c, 10, 0); e.g.panel(x, 3.62, .035, .4, .3, 0x3f474c) })
  e.caja(57.7, 76, 2.86, 2.92, 0, .04, tinte(durazno, .88))
  e.zocalo(.85, 0x9c9a92, 'baldosa', 59.1, 76, 0xd6d0c2)
  for (const [a, b] of [[58, 58.65], [60.05, 60.95], [62.25, 62.95], [64.9, 65.6], [66.15, 66.85], [67.5, 68.25], [68.95, 69.65], [72.2, 73.1], [75.05, 75.95]]) { e.pano(a - .12, b + .12, .06, 2.15, 0xefe3cf, .02); e.puerta(a, b, 2.05, negro, { marco: 0x24282b, d: .035, y0: .2 }) }
  e.pano(63.5, 64.1, .1, 2.05, 0x2a2624, .02); e.ventana(70.25, 71.65, .95, 2.1, negro, { tile: 'cortina', reja: 0x24282b, hojas: 3 })
  for (const s of [59.5, 69.95, 73.3]) e.tubo(s, .8, 4.6, 0x7a4a3a, .14)
  e.rotulo(65.7, 67.2, 2.4, 3.15, 0x5fb0b4, [['LOTES DE TERRENO', .13, 0xe9a88c, .27], ['EN VENTA', .13, 0xe9a88c, .11]], .06); e.fino(() => e.pano(65.72, 67.18, 2.42, 2.62, 0x4f8a58, .066))
  const placas = [[56.4, 57, 2.25, 2.65], [57.05, 57.6, 2.2, 2.5], [60.05, 60.95, 2.15, 2.6], [62.2, 62.85, 2.15, 2.4], [64.9, 65.55, 2.2, 2.5], [67.6, 68.05, 2.2, 2.45], [68.3, 68.8, 2.35, 2.75], [69, 69.4, 2.15, 2.38], [72.25, 73.05, 2.15, 2.45], [75.1, 75.8, 2.3, 2.55], [54.2, 54.5, 1.6, 2.1]]
  for (const [i, [a, b, y0, y1]] of placas.entries()) e.rotulo(a, b, y0, y1, i === 6 ? 0x5a8fae : 0xf0efe9, [['ABOGADO', Math.min(.13, (y1 - y0) * .45), i % 3 ? 0x24272c : marino]], .05)
  e.fino(() => { for (const [s0, s1] of [[61.1, 62.1], [63.2, 63.9], [67, 67.4], [69.8, 70.1]]) for (let j = 0; j < 8; j++) e.pano(s0, s1, .95 + j * .15, .97 + j * .15, tinte(durazno, .86), .014) }); for (const s of [63.25, 65.95, 68.5]) e.medidor(s, 1.35); pintadas(e, [[61.2, 62, 1.5, 0x5a9a6a], [59.2, 59.5, 1.3, 0xc4503c], [64.2, 64.8, 1.4, 0x5a9a6a]])
})

// Esquina terracota de Ayacucho, de balcones blancos rizados y jarrones bajo
// el alero de calamina.
const esquinaTerracotaPlaM = medido(76, 87, (e) => {
  const terra = 0xc0603f, blanco = 0xf0ebe2, H = 7.65
  e.trama(76, 87, .04, 7, terra, 'estuco', 1.6, 1.6, .008); e.pano(76, 87, .04, .72, 0x9c9a94, .02, 'cemento')
  e.caja(76, 87, 3.42, 3.56, 0, .1, blanco); e.caja(76, 87, 6.85, 7, 0, .16, blanco); e.pano(76, 87, 7, 7.2, tinte(terra, .92), .014); e.caja(76, 87.1, 7.2, 7.42, 0, .32, blanco); e.caja(76, 87.1, 7.42, H, -.2, .46, tinte(blanco, .97))
  e.fino(() => { for (let s = 76.6; s < 87; s += 1.15) e.caja(s - .07, s + .07, 6.98, 7.22, .02, .28, blanco) })
  // Galería baja y alero corrido sobre la cornisa.
  e.caja(76.2, 87, H, 8.35, -6, -.55, 0x5f5a55); e.fino(() => { for (let s = 76.6; s < 87; s += .8) e.caja(s, s + .1, H, 8.35, -.55, -.42, 0x7d4a3c) }); e.cara([[76, 8.42, .42], [87.4, 8.42, .42], [87.4, 8.95, -3.4], [76, 8.95, -3.4]], 0x7f8a8c); e.cara([[87.4, 8.42, -7], [76, 8.42, -7], [76, 8.95, -3.4], [87.4, 8.95, -3.4]], 0x76807f); e.caja(76, 87.4, 8.3, 8.42, .3, .42, 0x8a4a3a)
  for (const s of [76.45, 80.3, 84.1, 86.7]) { e.caja(s - .16, s + .16, H, H + .22, -.1, .22, blanco); e.g.round(e.X(s), H + .22, H + .5, .06, .08, blanco, .2, 8); e.g.round(e.X(s), H + .5, H + .66, .06, .2, blanco, .06, 8) }
  for (const c of [78, 81.45, 85.4]) {
    e.arco(c - .5, c + .5, 3.72, 5.55, { arranque: 5.32, rim: .16, marco: blanco, reja: null, tile: 'cristal' }); e.fino(() => { const x = e.X(c); for (const y of [4.35, 5.28]) e.pano(c - .5, c + .5, y - .03, y + .03, 0x5a3a32, .1); for (const s of [c - .47, c, c + .47]) e.pano(s - .035, s + .035, 3.75, 5.45, 0x5a3a32, .1); e.g.panel(x, 4.8, .1, .95, .03, 0x5a3a32) })
    e.caja(c - .85, c + .85, 3.42, 3.62, 0, .6, blanco); e.baranda(c - .8, c + .8, 3.62, .54, .82, 0xf3efe8, true); e.fino(() => { for (const s of [c - .8, c + .8]) for (const y of [3.7, 4.04, 4.4]) e.caja(s - .02, s + .02, y, y + .04, 0, .54, 0xf3efe8); for (let k = 0; k < 5; k++) e.g.ring(e.X(c - .62 + k * .31), 4, .57, .13, .2, .025, 0xf3efe8, 10) })
  }
  for (const [a, b] of [[77.5, 78.5], [80.95, 81.95]]) { e.pano(a - .16, b + .2, .06, 2.62, 0xe3ddd2, .02); e.puerta(a, b, 2.5, 0x6b2f2a, { marco: 0x4a211e, d: .035 }) }
  e.arco(84.8, 86, .12, 2.85, { arranque: 2.45, rim: .16, marco: 0xe3ddd2, reja: null, tile: 'cristal' }); e.vano('porton', 84.8, 86, .12, 2.4, 0x6b2f2a, { hojas: 2 }); e.rotulo(84.95, 85.85, 2.25, 2.7, 0x4a7f94, [], .06)
  e.rotulo(77.55, 78.55, 2.1, 2.55, 0xe9ebe9, [['ABOGADO', .16, 0x24272c]], .1); e.rotulo(82.2, 82.7, 2.35, 2.62, 0xe9ebe9, [['ABOGADO', .1, 0xb5363a]], .05); e.tubo(76.45, .7, 7, 0xa04a34, .16); e.tubo(86.75, .7, 7, 0xa04a34, .16)
  e.izquierda(76, 7, 0, (m) => { m.trama(0, 7, 4.8, H, 0xd9d6cd, 'estuco', 2.2, 2.2); m.trama(3, 7, 5.8, H, 0xb0806a, 'cemento', 2, 2, .016) })
})

export const fachadasPlataCochabamba = {
  neoclasicaVerdePlaM, dreamToysPlaM, ladrilloVoladoPlaM, calaminaTopoPlaM, cocheraTablasPlaM, aplacadoJuntaPlaM, pediatricasPlaM, esquinaSalmonPlaM,
  esquinaGaleriaPlaM, turquesaDesconchadaPlaM, cajonesMalvaPlaM, bloqueGrisPlaM, notariaFrontonPlaM, abogadosLargaPlaM, esquinaTerracotaPlaM,
}
