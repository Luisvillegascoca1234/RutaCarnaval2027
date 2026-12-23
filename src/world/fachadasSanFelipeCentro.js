import { jirones } from './cercosCalle'
import { achaflanada, antepecho, C, calvas, cornisa, cubiertaEsquina, juntas, letraTigo, medido, muralTigo, oblicuo, papeles, pintada, rejaTijera, tinte, tono, V, vidriera } from './piezasSanFelipe'

// San Felipe entre Tarija y Potosí: consultorios, la torre de la clínica, la
// casona verdegrís, la de piedra y la esquina azul. s=0 en Tarija.
const blanco = 0xdfddd8, hierro = 0x2f3032, negro = 0x35322f

// ---------------------------------------------------- casa del alero negro
const HA = 5.35, corteA = 2.2, marmol = 0xe9e6de
const aleroN = { P: V.tarija, corte: corteA, y: HA, sube: 1.1, vuelo: .55, fondo: 7, c: 0x55504c, canto: 0x2f2c2a }
function murosAlero(e, a, b) { e.trama(a, b, 2.95, HA, tono(0xeceae4, 'cemento'), 'cemento', 3.4, 3.4, .006); e.pano(a, b, 1.3, 2.95, marmol, .008); juntas(e, a, b, 1.3, 2.95, .55, .55, 0xcfcac0, .012, .014); e.trama(a, b, .04, 1.3, tono(0x7d705c, 'piedra'), 'piedra', 1.5, 1.1, .02) }
const altaA = (e, a, b) => { e.ventana(a, b, 4, 5, 0x3a3531, { hojas: Math.max(2, Math.round((b - a) / .45)), cuadros: 2, tile: 'visillo' }); e.caja(a - .1, b + .1, 3.85, 3.98, 0, .14, 0x9a5f43) }
const aleroNegroSfeS = medido(-1.5, 10.2, (e) => {
  const ini = -1.5 + corteA / e.k, o = { lado: 'izq', ...aleroN, Q: C.tarijaN }
  achaflanada(e, { ...o, H: HA, c: 0xe8e5de, fondo: 7, techo: null, dibuja: (m, L) => {
    murosAlero(m, 0, L); altaA(m, .35, 1.15)
    // Puerta de los consultorios con su reja plegada a un lado.
    m.pano(1, L - .5, .05, 2.75, 0x2d2927, .03); m.pano(1.3, L - .75, .1, 2.6, 0x8a959a, .034, 'cristal'); m.fino(() => { m.vertical('ECOGRAFÍA', L - .28, .22, 2.08, .128, 0xb0323a, .06); m.pano(L - .4, L - .16, .16, 2.16, 0xdfddd9, .04); m.pano(1.32, 1.72, .3, 2.2, 0x2f62a8, .045); m.vertical('RAYOS X', 1.52, .4, 2.1, .18, blanco, .055) }); rejaTijera(m, .78, 1.24, 2.7, 0x35332f, .1); m.caja(.9, L - .4, -.1, .12, 0, .35, 0xa79f92)
  } })
  cubiertaEsquina(e, o); murosAlero(e, ini, 10.2)
  for (const [a, b] of [[2.6, 3.5], [5.15, 5.6], [6.4, 7.5], [8.4, 9.5]]) altaA(e, a, b)
  for (const [a, b] of [[2.7, 3.7], [5.15, 5.6]]) { e.ventana(a, b, 1.7, 2.65, 0x3a3531, { hojas: 2, tile: 'visillo', reja: 0x4a4643 }); e.caja(a - .1, b + .1, 1.56, 1.68, 0, .14, 0x9a5f43) }
  e.pano(6.6, 7.6, .08, 2.95, 0x37322e, .03); e.vano('porton', 6.9, 7.5, .1, 2.2, 0x8b8f8c, { hojas: 1, vidrio: .7, cuart: 1 }); e.caja(6, 7.8, 3.2, 3.36, 0, .5, 0xa1663f)
  e.vertical('DENTISTA', 5.9, 1.45, 2.75, .13, 0x3a6fa5, .03); e.fino(() => { e.pano(1.55, 1.9, 2.1, 2.42, 0xdfddd8, .03); e.linea(1.58, 2.32, 1.87, 2.32, .03, 0x6a7a8c, .034) }); e.caja(6.4, 7.4, .5, 1.85, .05, .12, 0x2a439a); e.pano(6.4, 7.4, 1.35, 1.85, 0xd6b93a, .124); e.texto('tigo', 6.5, 7.3, 1.05, .3, blanco, .13); e.texto('MONEY', 6.5, 7.3, .75, .16, blanco, .13)
  e.tienda(8.4, 9.5, 2.95, negro, 'celulares'); rejaTijera(e, 8.36, 8.62, 2.9, 0x35332f, .1); e.fino(() => { e.g.ring(e.X(9.7), 2.85, .1, 0, 0, .2, 0xd6b93a, 14); e.g.ring(e.X(9.7), 2.85, .106, 0, 0, .13, 0x2a439a, 14) }); e.tubo(10.1, .1, 5.2, 0x8f6a55, .08)
})
const aleroNegroTarSfeS = medido(0, 11.5, (e) => {
  const fin = 11.5 - corteA / e.k, o = { lado: 'der', ...aleroN, Q: V.potosi, chaflan: false }
  achaflanada(e, { ...o, H: HA, c: 0xe8e5de, fondo: 7, techo: null }); cubiertaEsquina(e, o); murosAlero(e, 0, fin)
  for (const s of [.7, 2.5, 4.3, 6.1, 7.9]) altaA(e, s, s + .95); e.vano('porton', 3.4, 4.5, .15, 2.5, 0x3f2d26, { hojas: 2, cuart: 3, mont: .4 }); for (const [a, b] of [[.8, 1.9], [6, 7.1]]) e.ventana(a, b, 1.65, 2.6, 0x3a3531, { hojas: 2, reja: 0x4a4643 }); e.medidor(5.2, 1.75)
})

// ---------------------------------------------- torre granate de la clínica
const HV = 23.3, gran = 0x662d3a, claroV = 0xe9e6e1
const clinicaSfeS = medido(24.9, 35.5, (e) => {
  const fondo = 13, pil = [[25, 26.5], [34.35, 35.4]], filas = [[8.2, 9.6], [11.25, 12.6], [14.4, 15.85], [17.65, 19.05], [21.1, 22.45]]
  e.base(() => { e.caja(25, 35.4, -.3, 3.55, -fondo, -.05, 0xdcd8d1); e.caja(25, 35.4, 3.55, HV, -fondo, 0, claroV); e.caja(26.5, 34.4, 6.4, HV - .4, 0, .3, claroV); for (const [a, b] of pil) e.caja(a, b, 3.5, HV + .1, 0, .16, 0xdfdcd8); e.caja(24.95, 35.45, HV - .05, HV + .12, -fondo, .2, 0xc9c4bb); e.caja(27, 32, HV, HV + 2.2, -10, -5, claroV) })
  e.trama(25, 26.5, 3.6, HV, tono(0xefece6, 'cemento'), 'cemento', 4, 4, .17)
  e.en(.3, (m) => {
    for (const [y0, y1] of filas) { for (const [a, b] of [[26.7, 28.2], [28.7, 31.1], [31.9, 34.2]]) { m.ventana(a, b, y0, y1, 0x3a5876, { hojas: 2, tile: 'cristal' }); m.pano(a + .06, b - .06, y0 + .05, y1 - .42, 0xc9ccd0, .036, 'cortina'); m.fino(() => m.pano(a, b, y1 - .4, y1 - .35, 0x3a5876, .1)) } m.pano(26.5, 34.4, y0 - .16, y0 - .12, 0xc7c2b9, .012) }
    for (const [y0, y1] of [[7, 7.9], [10.1, 11], [13.4, 14.2], [16.6, 17.5], [19.95, 20.85]]) { m.pano(26.5, 34.4, y0, y1, gran, .014); m.fino(() => { m.pano(26.95, 27.2, (y0 + y1) / 2 - .13, (y0 + y1) / 2 + .13, 0xddd9d3, .02); m.pano(27, 27.15, (y0 + y1) / 2 - .08, (y0 + y1) / 2 + .08, 0x3a3230, .024) }) }
    m.caja(27.9, 32.5, 7, 7.85, 0, .1, 0xc0313a); m.texto('MEDICINA ESTÉTICA', 28, 32.4, 7.58, .32, blanco, .115); m.texto('Y ANTIENVEJECIMIENTO', 28.1, 32.3, 7.2, .22, blanco, .115)
  })
  // Vidriera del primer piso con sus avisos.
  vidriera(e, 26.6, 34.4, 3.75, 6.2, 7, [5.5], 0x8d97a0, 0x5a7686, .16); e.caja(26.5, 34.4, 3.3, 3.75, 0, .32, 0xdfdcd8); e.caja(26.5, 34.4, 6.2, 6.5, 0, .34, 0xdfdcd8)
  e.pano(28.75, 31.05, 4, 6.05, 0x5fa0c4, .22); e.fino(() => { e.texto('TRATAMIENTOS', 28.85, 30.95, 5.75, .17, blanco, .23); for (let y = 5.45, i = 0; y > 4.3; y -= .15, i++) e.pano(28.95, 30.85 - .5 * ((i * 7) % 4) / 4, y, y + .06, i % 3 ? 0xe9f1f4 : 0xd9c95a, .23); for (const s of [28.85, 30.5]) e.pano(s, s + .42, 4.1, 4.5, 0xc99d84, .232); e.pano(27.4, 28.4, 4.6, 5.3, 0xdfdedb, .23); for (const y of [5.1, 4.9, 4.72]) e.pano(27.5, 28.3, y, y + .07, 0x3c6da3, .236) })
  // Bajo: farmacia, consulta y portal granate.
  e.pano(25, 35.4, .05, 3.3, claroV, .0); e.pano(25, 35.4, .05, 1.35, 0x4a2a2c, .012); juntas(e, 25, 35.4, .05, 1.35, .42, .33, 0x6c4a4a, .016)
  for (const [a, b] of [[25.25, 27.95], [32, 33.8]]) { e.pano(a, b, .15, 2.65, 0x4b5558, .03); e.pano(a + .06, b - .06, .3, 2.5, 0xdeddd7, .034, 'abarrotes') } e.fino(() => { for (let s = 25.35; s < 28; s += .15) e.pano(s, s + .025, .15, 2.65, 0xcfd1d0, .1); for (const y of [.2, .95, 1.7, 2.6]) e.pano(25.25, 27.95, y, y + .04, 0xcfd1d0, .104); for (let y = 1.4; y < 2.62; y += .11) e.pano(32, 33.8, y, y + .05, 0xd9d8d2, .06) }); papeles(e, 25.4, 26.3, 1.3, 1.9, 4, .11)
  e.pano(28.4, 30.2, .1, 2.65, 0x35302e, .026); e.pano(29.3, 30.1, .15, 2.55, 0xc9c1a4, .03); e.fino(() => { e.pano(28.95, 29.25, .6, 2.2, 0x4e8c4c, .04); e.pano(33.1, 33.45, 1.45, 2.65, 0x2f78ad, .07); e.vertical('PODOLOGÍA', 33.28, 1.5, 2.6, .1, blanco, .08) })
  oblicuo(e, 29.6, .62, 30.6, .2, 2.45, 3.45, 0xd9d2cf, (m) => { m.fino(() => { for (let y = 3.3; y > 2.5; y -= .13) m.pano(29.7, 30.5, y, y + .05, 0xa04b52, .02) }) })
  oblicuo(e, 25.35, .95, 26.55, .3, 3.45, 4.5, 0xe8ecec, (m) => { m.texto('Farmacia', 25.4, 26.5, 4.18, .3, 0x2f9a5a, .02); m.texto('Venezia', 25.5, 26.4, 3.75, .22, 0x3a7fae, .02) })
  e.vano('porton', 34.3, 35.1, .3, 2.35, 0x6e2b30, { hojas: 1, cuart: 4 }); e.pano(34.3, 35.1, 2.38, 2.95, 0x4b5558, .03, 'cristal'); e.caja(34.05, 35.3, 0, .28, 0, .35, 0xdcd7cf); e.medidor(33.95, 1.75); e.persiana(30.5, 31.7, 2.6, 0xcfcdc6)
  // Medianeras blancas; a la que mira a Tarija dan los baños.
  e.izquierda(24.99, fondo, 0, (m) => { m.trama(0, fondo, 5.5, HV, tono(0xf0eee9, 'cemento'), 'cemento', 5, 5); for (const y of [8.6, 11.7, 14.8, 18, 21.4]) for (const s of [10.2, 11.7]) m.ventana(s, s + .5, y, y + .6, 0x4a5560, { hojas: 1, tile: 'cristal' }) }); e.derecha(35.41, fondo, 0, (m) => m.trama(0, fondo, 9, HV, tono(0xf0eee9, 'cemento'), 'cemento', 5, 5))
})

// ------------------------------------------------------- casona verdegrís
const casonaVerdeSfeS = medido(35.6, 44.8, (e) => {
  const c = 0x82958a, cl = 0xd3cbb0, pie = 0xeae4d8, H = 9.9
  e.trama(35.6, 44.8, .8, H, tono(c, 'estuco'), 'estuco', 4, 4, .006); e.trama(35.6, 44.8, .04, .85, tono(0x9d9180, 'piedra'), 'piedra', 1.8, 1, .03)
  // Alero de teja, cornisa ancha y molduras claras.
  cornisa(e, 35.6, 44.8, 9.1, H, .5, cl, 4); for (const [y, h, d] of [[8.25, .14, .12], [8.42, .1, .2], [4.55, .13, .1], [4.72, .12, .22]]) e.caja(35.6, 44.8, y, y + h, 0, d, cl); e.pano(35.6, 44.8, 8.55, 9.1, 0x6f857c, .012)
  e.caja(35.62, 35.95, .9, 8.25, 0, .07, tinte(c, 1.1)); e.caja(44.45, 44.78, .9, 8.25, 0, .07, tinte(c, 1.1))
  for (const [a, b] of [[36.95, 37.95], [42.2, 43.4]]) {
    e.marco(a, b, 5.05, 7.7, .2, 0xc3bb9f, .08); e.vano('balconera', a, b, 5, 7.65, 0x7a3f34); e.caja(a - .3, b + .3, 4.86, 5, 0, .42, cl); e.baranda(a - .22, b + .22, 5, .4, .95, 0x5a3a34, true)
  }
  e.marco(39.55, 40.55, 5.75, 7.7, .18, 0xc3bb9f, .08, true); e.ventana(39.55, 40.55, 5.75, 7.7, 0x7a3f34, { hojas: 2, cuadros: 4, tile: 'visillo' }); e.caja(39.3, 40.8, 5.42, 5.56, 0, .2, cl)
  // Portadas de piedra encalada: puerta, ventana enrejada y portón.
  for (const [a, b, y] of [[36.95, 38, 2.5], [39.6, 40.6, 2.65], [41.95, 43.45, 3.4]]) { e.base(() => { for (const s of [a - .36, b]) e.caja(s, s + .36, 0, y + .1, 0, .1, pie); e.caja(a - .48, b + .48, y + .1, y + .72, 0, .13, pie); e.caja(a - .55, b + .55, y + .64, y + .76, 0, .2, pie) }) }
  e.numero(37.5, 2.95, '460', .14); e.numero(42.7, 3.85, '468', .14); e.vano('porton', 36.95, 38, .12, 2.5, 0x3a2a26, { hojas: 2, cuart: 4, mont: .35 }); e.vano('porton', 41.95, 43.45, .12, 3.4, 0x74353a, { hojas: 2, cuart: 1, mont: .4 }); e.ventana(39.6, 40.6, .7, 2.65, 0x5a3a34, { hojas: 2, cuadros: 4, tile: 'cortina', reja: 0x4a3a36 }); e.pano(39.6, 40.6, .1, .68, tinte(c, .92), .03)
  e.caja(38.02, 38.3, .55, 2.15, .1, .2, 0xdfddd8); e.vertical('RAYOS X', 38.16, .65, 2.05, .17, 0xb5353c, .21)
  calvas(e, 35.8, 44.6, 1, 8, 16, 0xa9a48f, .012); calvas(e, 37.3, 37.8, .8, 2.4, 5, 0xa88a78, .11); pintada(e, 43.8, 44.5, .55, 0x4a5550, 1); e.tubo(44.7, 1, 9, 0x8a8478, .06)
  e.fino(() => { for (const [p, q, y] of [[36, 44.5, 5.9], [36, 44.5, 6.3]]) e.linea(p, y + .3, q, y, .02, 0x2a2a2a, .3) })
})

// ------------------------------------------------------- casona de piedra
const HP = 4.75, granza = 0xa89a85, molP = 0x927e6b
const casonaPiedraSfeS = medido(75.3, 94.4, (e) => {
  e.trama(75.3, 94.4, .85, HP, tono(granza, 'estuco'), 'estuco', 1.7, 1.7, .006); e.trama(75.3, 94.4, .04, .9, tono(0x958672, 'piedra'), 'piedra', 2.4, 1.05, .03); e.caja(75.3, 94.4, .86, .95, 0, .07, tinte(molP, 1.1))
  // Entablamento: dos molduras, dentículos y alero de tablas.
  e.pano(75.3, 94.4, 3.72, HP, 0x8b7463, .012); for (const [y, h, d] of [[3.66, .1, .1], [3.78, .06, .15], [4.42, .1, .16], [4.54, .1, .26]]) e.caja(75.3, 94.4, y, y + h, 0, d, molP)
  e.fino(() => { for (let s = 75.4; s < 94.3; s += .19) e.caja(s, s + .1, 4.32, 4.42, 0, .13, tinte(molP, .82)) })
  for (const s of [75.45, 94.15]) { e.caja(s - .2, s + .2, .9, 3.7, 0, .09, tinte(granza, 1.02)); e.caja(s - .26, s + .26, 3.4, 3.7, 0, .14, molP) }
  const verde = 0x5f8f7c, hueco = (a, b, y0, y1) => { e.marco(a, b, y0, y1, .28, 0x85776b, .07, true); e.caja(a - .4, b + .4, y1 + .28, y1 + .44, 0, .2, molP); e.fino(() => { e.caja(a - .32, b + .32, y1 + .2, y1 + .28, 0, .12, tinte(molP, 1.1)) }) }
  for (const s of [77.5, 80.7, 86.5, 92.4]) { hueco(s - .42, s + .42, 1.15, 2.7); e.ventana(s - .42, s + .42, 1.15, 2.7, verde, { hojas: 3, cuadros: 3, tile: 'cortina' }); e.fino(() => { for (let k = 0; k <= 5; k++) e.caja(s - .42 + k * .168 - .015, s - .42 + k * .168 + .015, 1.1, 2.75, .1, .13, 0xb9b8a4); for (const y of [1.25, 1.95, 2.6]) e.pano(s - .44, s + .44, y, y + .035, 0xb9b8a4, .135) }) }
  hueco(88.75, 89.65, .1, 3); e.vano('porton', 88.75, 89.65, .15, 2.4, 0x6fa08d, { hojas: 2, cuart: 4 }); e.pano(88.75, 89.65, 2.44, 2.95, 0x4a5650, .03, 'cristal'); e.numero(89.2, 3.13, '418', .09); e.caja(88.6, 89.8, 0, .14, 0, .3, 0x8d8071)
  // Revoque remendado, medidor y esquina descarnada hacia la tapia.
  e.pano(87.75, 88.3, .95, 3.4, 0x7a6f69, .014); e.medidor(88.05, 1.75); e.marco(87.2, 87.75, .25, .8, .04, 0x55504a, .05, true); calvas(e, 75.35, 76.1, .3, 3.2, 9, 0xb0a084, .1); calvas(e, 77, 94, .95, 3.5, 10, 0xa5988a, .012); e.fino(() => { e.linea(88.02, 1.9, 88.02, 4.3, .03, 0x4a443f, .03) }); e.caja(75.35, 75.75, 2.45, 2.95, .02, .3, 0xd9d6cf); e.fino(() => e.pano(75.38, 75.72, 2.6, 2.75, 0xb0323a, .31))
  // Chapa hasta la puerta y teja en los últimos metros.
  e.tejado({ tipo: 'chapa', sube: 1.35, vuelo: .55, color: 0xb9bcba, fondo: 7 }, HP + .12, 75.3, 88.3); e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .55, color: 0x8f6f58, fondo: 7 }, HP + .14, 88.3, 94.4)
})

// ---------------------------------------------------- esquina azul de Tigo
const HT = 4.75, azulT = 0x2b449c, corteTg = 3, cremaT = 0xcdc4ac
const cubiertaT = { P: V.potosi, corte: corteTg, y: HT + .02, sube: 1.75, vuelo: .55, fondo: 7.6, c: 0x8f8a83, canto: 0x5b4a40 }
const lienzoT = (e, a, b) => { e.trama(a, b, .8, HT, tono(azulT, 'cemento'), 'cemento', 3, 3, .006) }
const ventanaT = (e, a, b, y0, y1) => { e.ventana(a, b, y0, y1, 0x8a7a62, { hojas: 4, tile: 'cortina' }); e.fino(() => { for (let y = y0 + .08; y < y1; y += .2) e.pano(a - .05, b + .05, y, y + .03, 0x9d8f78, .13); for (const s of [a, b]) e.pano(s - .02, s + .02, y0, y1, 0x9d8f78, .134) }) }
const tigoSfeS = medido(94.4, 102.9, (e) => {
  const fin = 102.9 - corteTg / e.k, o = { lado: 'der', ...cubiertaT, Q: C.potosiN }
  // El frente a San Felipe se acorta por el chaflán: vanos a escala.
  const S = (s) => 94.4 + (s - 94.4) * (fin - 94.4) / 8.5
  achaflanada(e, { ...o, H: HT, c: azulT, fondo: 7.6, techo: null, dibuja: (m, L) => {
    lienzoT(m, 0, L); m.trama(0, L, .04, .95, tono(0xa08f76, 'piedra'), 'piedra', 1.6, .8, .02); ventanaT(m, L * .3, L * .3 + 1.75, 2, 3.4)
    letraTigo(m, L * .3 + .9, 3.98, .42, .03); calvas(m, .3, 1.3, 1, 1.7, 5, 0xb08a5c, .02); papeles(m, L - 1.4, L - .2, 1.1, 1.9, 5, .03)
  } }); cubiertaEsquina(e, o)
  lienzoT(e, 94.4, fin); e.trama(94.4, fin, .04, .8, tono(0x9a8b74, 'piedra'), 'piedra', 2, .8, .03); for (const [y, h, d] of [[3.85, .16, .06], [4.2, .28, .1], [4.48, .24, .2]]) e.caja(94.4, fin, y, y + h, 0, d, cremaT)
  for (const s of [96.8, 102]) { const a = S(s) - .42, b = S(s) + .42; e.pano(a - .08, b + .08, .85, 3.2, 0x1c2c62, .012); e.ventana(a, b, 1.1, 3.1, 0xa79c80, { hojas: 2, cuadros: 4, tile: 'cortina' }); antepecho(e, a - .08, b + .08, .85, 1.75, 0x9c9484, .15) }
  { const a = S(99.7) - .5, b = S(99.7) + .5; e.pano(a - .08, b + .08, .05, 3.3, 0x1c2c62, .012); e.vano('porton', a, b, .12, 2.5, 0x99463c, { hojas: 2, cuart: 4 }); e.vano('ventana', a, b, 2.55, 3.2, 0x8a3f36, { hojas: 2, tile: 'cristal' }); e.numero((a + b) / 2, 3.42, '422', .03); e.caja(a - .1, b + .1, 0, .13, 0, .28, 0x8d8071) }
  muralTigo(e, S(95.45), 2.15, .62); muralTigo(e, S(100.85), 2.15, .62); calvas(e, 94.6, fin - .2, .85, 1.5, 8, 0xb9a88a, .012); e.fino(() => { e.caja(S(97.9), S(98.6), 3, 3.05, .02, .12, 0x2d2b2a) })
})
// El mismo mural sobre Potosí y la casa beige que sigue, medidos de sur a
// norte: la esquina queda a la izquierda según se mira.
const tigoPotosiSfeS = medido(-8.5, 2.4, (e) => {
  const ini = -8.5 + corteTg / e.k, o = { lado: 'izq', ...cubiertaT, Q: V.tarija, chaflan: false }
  achaflanada(e, { ...o, H: HT, c: azulT, fondo: 7.6, techo: null }); cubiertaEsquina(e, o); lienzoT(e, ini, 2.4); e.trama(ini, 2.4, .04, .85, tono(0x9a8468, 'piedra'), 'piedra', 1.1, .75, .03)
  ventanaT(e, -3, -1.1, 2.05, 3.45); ventanaT(e, .5, 2.1, 2.05, 3.45); muralTigo(e, -4.35, 1.75, .85); muralTigo(e, 1.35, 1.32, .5); e.fino(() => jirones(e.g, e.X(-6.1), e.X(-3.5), 1.32, .72, .05, { semilla: 61, tintas: [0x7f97c4, 0x3f5ba6, 0xa9b6cf], densidad: 46 })); pintada(e, -2.9, -1.6, 1.25, 0xb0424a, 1); e.marco(-.6, -.15, .15, .7, .05, 0x8f8a83, .05, true)
})
const beigePotosiSfeS = medido(2.4, 12.4, (e) => {
  const c = 0xb7a287
  e.trama(2.4, 12.4, 1.9, HT, tono(c, 'estuco'), 'estuco', 2.2, 2.2, .006); e.trama(2.4, 12.4, .7, 1.95, tono(0xbdb6ab, 'cemento'), 'cemento', 2.5, 2.5, .012); e.trama(2.4, 12.4, .04, .75, tono(0x9a8468, 'piedra'), 'piedra', 1.1, .75, .03)
  for (const [a, b] of [[3.8, 5.5], [6.9, 8.6]]) { e.ventana(a, b, 2.15, 3.45, 0x7d4a3a, { hojas: 3, tile: 'cortina', reja: 0x8a5a4a }); e.fino(() => { for (let y = 2.25; y < 3.4; y += .22) e.pano(a - .04, b + .04, y, y + .03, 0x9a6a55, .16) }) }
  e.vano('porton', 10.4, 11.6, .15, 2.25, 0x8a3a34, { hojas: 2, cuart: 4 }); e.caja(10.3, 11.7, 2.25, 2.4, 0, .1, tinte(c, .85)); for (const [a, b, y, q] of [[2.7, 4.4, 1.55, 0x3a3f4a], [4.8, 7.4, 1.35, 0x2f5f9a], [7.7, 9.8, 1.15, 0x33363c], [5.2, 6.4, 1.05, 0x4a4a4a]]) pintada(e, a, b, y, q)
  e.tejado({ tipo: 'chapa', sube: 1.75, vuelo: .5, color: 0x8f8a83, fondo: 7.6 }, HT + .02)
})

export const fachadasSanFelipeCentro = { aleroNegroSfeS, aleroNegroTarSfeS, clinicaSfeS, casonaVerdeSfeS, casonaPiedraSfeS, tigoSfeS, tigoPotosiSfeS, beigePotosiSfeS }
