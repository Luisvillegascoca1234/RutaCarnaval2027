import { hierro, medido, tinte } from './piezasAyacuchoMercado'
import { aleroChaflan } from './aleroChaflan'
import { arcada, balcon, calvas, cornisa, denticulos, lonaFija, mensula, recercado, sillares, verja } from './piezasMontesMercado'

// Presidente Montes entre Junín y Adolfo Mier: el antiguo Correo, la casa del
// balcón de madera y, enfrente, las casonas de balcones hasta Dreamtoys.
// En la acera oeste s=0 es la esquina de Adolfo Mier; en la este, la de Junín.
const blanco = 0xf1f0ea

// ------------------------------------------------------------- acera oeste
// Correos (ECOBOL en 2015; hoy SENATER y Registro Civil): dos alas de sillería
// con pabellones y un pórtico de tres arcos bajo el entablamento volado.
const correosMonM = medido(25, 56.4, (e) => {
  const piedra = 0xe0d3b6, junta = 0xa99c7e, molde = 0xe9dec6, marron = 0x5a3226, H = 10.1, fondo = 9
  const cubre = [[25, 29.9, 10.6], [29.9, 35.2, H], [45.5, 51.7, H], [51.7, 56.4, 10.6]]
  for (const [a, b, h] of cubre) e.caja(a, b, -.4, h, -fondo, 0, piedra)
  e.caja(35.2, 45.5, 4.9, 11, -fondo, 0, piedra); e.caja(35.2, 45.5, -.4, 4.9, -fondo, -3.2, 0xd8c9a4)
  // Interior del pórtico: solado, techo y las puertas de forja del fondo.
  e.cara([[35.2, .16, 0], [45.5, .16, 0], [45.5, .16, -3.2], [35.2, .16, -3.2]], 0x9b9486); e.cara([[35.2, 4.88, -3.2], [45.5, 4.88, -3.2], [45.5, 4.88, 0], [35.2, 4.88, 0]], 0xcfc4a8); e.caja(35.2, 45.5, 0, .16, -.1, .34, 0xa9a294)
  for (const [s, forja] of [[36.8, 1], [38.6, 1], [40.4, 0], [42.3, 1], [44.1, 1]]) {
    e.pano(s - .62, s + .62, .2, 2.7, forja ? 0x5f6a62 : 0x5a2f20, -3.18, forja ? 'cristal' : undefined)
    e.base(() => e.g.arch(e.X(s), 2.7, -3.1, .62, .5, .14, molde, forja ? 0x4a5550 : 0x5a2f20, 10, .06))
    if (forja) e.fino(() => { for (let k = -3; k <= 3; k++) e.pano(s + k * .18 - .015, s + k * .18 + .015, .2, 2.9, 0x2c2a28, -3.15) })
  }
  e.fino(() => { for (const y of [3.45, 3.62]) e.pano(35.3, 45.4, y, y + .07, 0xb5a27c, -3.17) })
  // Arcos sobre columnas de piedra gris con pedestal.
  arcada(e, 35.2, 45.5, [[36.55, 38.5], [39.5, 41.75], [42.35, 44.35]], 3.55, 4.6, 5.3, 0xc9c0ac, .55, .1)
  e.caja(35.2, 35.95, 0, 5.3, -.5, .22, 0xbdb39e); e.caja(44.75, 45.5, 0, 5.3, -.5, .22, 0xbdb39e)
  e.base(() => { for (const s of [36.25, 38.7, 39.25, 41.95, 42.2, 44.6]) { const x = e.X(s); e.g.box(x, .55, -.14, .62, 1.1, .62, 0xaaa394); e.g.round(x, 1.1, 3.3, -.14, .21, 0xb5af9f, .18, 10); e.g.box(x, 3.42, -.14, .5, .26, .52, 0xc4bca9) } })
  e.rotulo(39.75, 41.5, 2.95, 3.5, 0x2a5fa0, [['REGIONAL ORURO', .12, 0xf0dc6a, .16], ['ECOBOL', .28, 0xf0dc6a, -.08]], .14); verja(e, 35.98, 36.2, .2, 1.4, 0x2f2c2a, .05); verja(e, 41.6, 41.75, .2, 1.4, 0x2f2c2a, .05)
  e.fino(() => { for (const [p, q] of [[36.55, 38.5], [39.5, 41.75], [42.35, 44.35]]) for (let k = 1; k < 8; k++) { const t = Math.PI * k / 8, m = (p + q) / 2, r = (q - p) / 2; e.linea(m + Math.cos(t) * r * 1.04, 3.55 + Math.sin(t) * 1.09, m + Math.cos(t) * r * 1.38, 3.55 + Math.sin(t) * 1.5, .022, junta, .108) } })
  // Entablamento volado y planta noble del cuerpo central.
  e.caja(35.05, 45.65, 5.3, 5.62, 0, .22, molde); e.caja(35.05, 45.65, 5.62, 5.9, 0, .4, tinte(molde, .94)); e.caja(35, 45.7, 5.9, 6.12, 0, .62, 0xb4aa94); denticulos(e, 35.1, 45.6, 5.64, .2, .5, 0xb9ae96, .42)
  for (const s of [36.2, 38.45, 40.05, 42.25, 44.55]) { e.caja(s - .2, s + .2, 6.2, 8.65, 0, .14, 0xd9c79c); e.caja(s - .28, s + .28, 8.6, 9, 0, .22, molde) }
  const altos = [[26.05, 27.05], [28.35, 29.05], [30.75, 31.6], [33.25, 34.15], [37, 37.95], [39.1, 39.75], [40.8, 41.6], [42.65, 43.5], [46.1, 47.1], [49.05, 50.05], [51.35, 52.1], [54.05, 54.95]]
  for (const [a, b] of altos) {
    recercado(e, a, b, 6.85, 8.4, marron, molde, { t: .2, d: .1, cuadros: 4, tile: 'cristal', dintel: .16, alfeizar: true })
    e.fino(() => { const n = 4, w = (b - a) / n; for (let i = 0; i < n; i++) { e.linea(a + i * w, 6.6, a + (i + 1) * w, 6.85, .025, 0xe3dccb, .2); e.linea(a + (i + 1) * w, 6.6, a + i * w, 6.85, .025, 0xe3dccb, .2) } e.pano(a, b, 6.84, 6.88, 0xe3dccb, .2); e.pano(a, b, 6.58, 6.62, 0xe3dccb, .2) })
  }
  // Sillería, molduras entre plantas y cornisa denticulada de alas y pabellones.
  for (const [a, b] of [[25, 35.2], [45.5, 56.4]]) {
    e.fino(() => { for (let y = 1.35; y < 9.2; y += .5) if (Math.abs(y - 5.7) > .4) e.pano(a, b, y - .022, y + .022, junta, .014); for (let y = 1.35, j = 0; y < 9; y += .5, j++) for (let s = a + (j % 2 ? .7 : 1.4); s < b; s += 1.9) e.pano(s - .012, s + .012, y, y + .5, tinte(junta, 1.1), .013) })
    e.caja(a, b, 0, 1.15, 0, .1, 0xaaa294); e.caja(a, b, 1.15, 1.27, 0, .16, 0xc2b9a5); e.caja(a, b, 5.45, 5.7, 0, .16, molde); e.caja(a, b, 5.95, 6.1, 0, .1, molde)
    e.caja(a, b, 9.1, 9.28, 0, .14, molde); denticulos(e, a, b, 9.28, .14, .24, molde, .3); e.caja(a, b, 9.42, 9.62, 0, .32, molde)
    calvas(e, a, b, 1.3, 10, 40, 0xbfb298, .016)
  }
  e.caja(35.2, 45.5, 9.3, 9.5, 0, .2, molde); denticulos(e, 35.2, 45.5, 9.5, .14, .3, molde, .3); e.caja(35.1, 45.6, 9.64, 9.95, 0, .46, molde); e.fronton(36.6, 44.2, 11, .95, molde, piedra, .3); e.caja(35.1, 45.6, 10.9, 11.05, -.3, .16, 0xb3a68c)
  for (const [a, b, h] of cubre) e.caja(a, b, h - .06, h + .1, -.3, .12, 0xb3a68c)
  // Pilastras almohadilladas de los pabellones.
  for (const s of [25.35, 27.95, 29.55, 34.85, 45.85, 52.75, 56.05]) for (let j = 0; j < 9; j++) if (j !== 5) e.caja(s - .34, s + .34, 1.32 + j * .9, 1.32 + j * .9 + .8, 0, .12, tinte(piedra, .98 + .03 * (j % 2)))
  // Ventanas bajas enrejadas bajo sobrepuertas labradas.
  for (const [a, b] of [[30.55, 31.6], [33.05, 34.15], [46.2, 47.35], [49.15, 50.35], [51, 52.1]]) {
    recercado(e, a, b, 1.35, 3.4, 0x6a5e50, molde, { t: .18, d: .12, tile: 'visillo', hojas: 2, reja: 0xb9b2a0 })
    e.caja(a - .2, b + .2, 3.72, 4.5, 0, .1, molde); e.pano(a, b, 3.86, 4.36, 0xb9ae97, .106); e.caja(a - .32, b + .32, 4.5, 4.68, 0, .26, molde)
  }
  // Puerta del pabellón izquierdo y portón de forja del derecho.
  e.arco(25.85, 27, .1, 3.5, { arranque: 3, rim: .12, marco: molde, reja: null, fondo: 0x2c2826, d: .1 }); e.vano('puerta', 25.85, 27, .1, 2.95, 0x4a3c34, { hojas: 2 }); e.fino(() => { for (const [k, r] of [[-.28, .16], [0, .2], [.28, .16]]) e.g.ring(e.X(26.42 + k), 3.18, .09, r, r, .03, 0x8a857a, 12) })
  e.caja(25.5, 27.4, 3.72, 4.6, 0, .12, molde); e.caja(25.35, 27.55, 4.6, 4.78, 0, .28, molde); e.puerta(28.35, 29.35, 3.3, 0x4a3c34, { montante: .5 })
  e.pano(53.65, 55.5, .1, 3.4, 0x6f6a5e, .02); e.pano(53.65, 55.5, .1, 1.35, 0x4c4a47, .05); verja(e, 53.65, 55.5, 1.3, 3.35, 0x3a3836, .1, .15); e.caja(53.3, 55.85, 3.75, 4.55, 0, .12, molde); e.caja(53.15, 56, 4.55, 4.75, 0, .28, molde)
  e.banderola(28.05, 3.3, 4.15, .3, 1.75, 0xcfd3d2, [['SERVICIO DE TRABAJO', .1, 0x4a5f74, .28], ['SENATER', .3, 0x3f5a78, .04], ['REGISTRO CIVIL', .12, 0x3f5a78, -.26]], { marco: 0x5a5c5e })
  e.pano(32.1, 32.55, 2.75, 3, 0xd9b83a, .03); e.tubo(29.75, .4, 9, 0xb9b2a2); e.garabato(46.3, 47.4, .7, 0x5a564e); e.garabato(52.2, 53, 1.4, 0x5a564e); e.garabato(47.7, 48.6, 1.6, 0x6a8aa0)
})
// Casa naranja angosta: dos ojos de buey y puertas verdes.
const ojosMonM = medido(56.4, 62, (e) => {
  const verdeP = 0x2f6a45, marron = 0x6a4438
  e.caja(56.4, 59.5, 8.55, 9.8, -4, 0, 0xc08a48); e.caja(56.4, 59.6, 9.76, 9.92, -4.1, .12, 0xa8743c); e.caja(56.4, 62, 8.42, 8.56, 0, .14, marron); for (const [a, b] of [[56.75, 57.45], [57.7, 58.95]]) e.ventana(a, b, 8.68, 9.12, 0x8a5a34, { tile: 'cristal' })
  e.fino(() => { e.g.quad([e.X(59.6), 8.6, .02], [e.X(62), 8.6, .02], [e.X(62), 10, .02], [e.X(59.6), 9.75, .02], 0x9fc4a4); for (let s = 59.7; s < 62; s += .22) e.pano(s, s + .05, 8.6, 9.75, 0x7fae88, .028); for (const s of [60.2, 61.2]) e.linea(s - .5, 8.6, s + .4, 9.8, .06, 0xe2e5e0, .04) })
  recercado(e, 57.65, 58.85, 5.2, 6.35, 0x2f5a44, 0xb5803f, { t: .05, d: .04, cuadros: 3, tile: 'visillo' }); recercado(e, 59.2, 60.45, 5.2, 6.35, 0x2f5a44, 0xb5803f, { t: .05, d: .04, cuadros: 3, tile: 'visillo' }); e.caja(57.5, 60.65, 5.04, 5.16, 0, .16, marron)
  e.caja(56.4, 62, 4.18, 4.3, 0, .1, 0x7a5248)
  for (const s of [57.65, 60.85]) e.fino(() => { e.g.ring(e.X(s), 3.6, .03, 0, 0, .3, 0x3a3230, 18); e.g.ring(e.X(s), 3.6, .035, .26, .26, .07, 0x9a6a34, 18) })
  e.vano('chapa', 56.95, 58.35, .1, 2.35, verdeP); e.pano(58.95, 61.4, .5, 2.4, 0x6a3a34, .012); e.vano('porton', 59.1, 60.95, .55, 2.3, verdeP, { cuart: 3 }); e.zocalo(.55, 0x8d6a58, 'mamposteria')
  e.tubo(58.8, 3.1, 4.1, 0xc99a5c, .05); e.caja(58.8, 62, 3.1, 3.17, 0, .06, 0xc99a5c); calvas(e, 56.6, 61.8, 4.4, 8.3, 12, 0xc79a60); e.numero(56.7, 2.25, '', .03)
})
// Casona del balcón de madera corrido, con abanicos en cada paño.
const balconMaderaMonM = medido(62, 75.4, (e) => {
  const rojo = 0x9e4a33, madera = 0x8a4f3a, clara = 0xa5644a, cal = 0xf0eee8, v = 1.15
  // El tejado descansa en el frente del balcón, no en el muro.
  e.tejado({ tipo: 'onda', sube: 1.5, vuelo: v + .35, color: 0xc0633a, fascia: [.18, 0x7a4430], hastial: 0xd9cfc0 }, 8.35)
  e.pano(62, 75.4, .04, 4.05, cal); for (let j = 0; j < 7; j++) e.caja(62, 75.4, .42 + j * .53, .5 + j * .53, 0, .04, rojo); e.zocalo(.3, 0x9a4b38, 'liso'); e.tubo(62.1, 0, 4, rojo); e.tubo(75.2, 0, 4, rojo)
  for (const [m, w, t] of [[63.35, 1.05, 0], [67.1, 1.4, 1], [71.65, 1.75, 1]]) {
    const a = m - w / 2, b = m + w / 2, ya = 2.5, yc = t ? 3.12 : 3.1
    e.arco(a, b, .1, yc, { arranque: ya, rim: .3, marco: rojo, reja: null, fondo: 0x3a3330, d: .1 })
    // Dovelas dentadas en jambas y clave.
    for (let j = 0; j < 5; j++) for (const [k, s] of [[-1, a], [1, b]]) e.caja(Math.min(s, s + k * .46), Math.max(s, s + k * .46), .3 + j * .5, .55 + j * .5, 0, .11, rojo)
    e.fino(() => { const x = e.X(m), r = (b - a) / 2; for (let k = 0; k < 7; k++) { const q = Math.PI * (k + .5) / 7; e.g.line(x + Math.cos(q) * (r + .28), ya + Math.sin(q) * (yc - ya + .28), x + Math.cos(q) * (r + .5), ya + Math.sin(q) * (yc - ya + .5), .11, .24, rojo) } for (let k = 1; k < 9; k++) { const q = Math.PI * k / 9; e.g.line(x, ya, x + Math.cos(q) * r * .95, ya + Math.sin(q) * (yc - ya) * .95, .08, .024, t ? 0xdedcd4 : 0xb9824a) } })
    if (t) { e.pano(a, b, .1, ya, 0x4f4a48, .034); e.tijera(a, b, ya, 0xe9e8e2) } else e.vano('porton', a, b, .1, ya, 0xb8813f, { cuart: 5 })
  }
  e.vano('cortina', 74, 74.8, .6, 2.1, 0xe3e1da)
  // Balcón: vuelo artesonado, antepecho de tableros, vidrieras y abanicos.
  e.caja(62, 75.4, 4.05, 4.25, 0, v, 0xb7a48c); e.caja(62, 75.4, 4.25, 5.35, v - .1, v, madera); e.caja(62, 75.4, 5.33, 5.48, v - .12, v + .08, clara); e.caja(62, 75.4, 4.22, 4.36, v - .1, v + .07, clara)
  for (const s of [62.05, 75.35]) { e.caja(s - .05, s + .05, 4.25, 5.4, 0, v, madera); e.cara([[s, 5.4, 0], [s, 5.4, v], [s, 7.35, v], [s, 7.35, 0]], 0x6a5a50); e.fino(() => { for (const d of [.3, .75]) e.caja(s - .04, s + .04, 5.4, 7.35, d, d + .06, clara) }) }
  e.pano(62, 75.4, 5.46, 7.3, 0x8d958f, v - .06, 'visillo'); e.caja(62, 75.4, 7.3, 7.7, 0, v + .04, madera); e.caja(62, 75.4, 7.7, 7.85, 0, v + .16, clara); e.caja(62, 75.4, 7.85, 8.3, 0, v + .06, 0x7a4632); denticulos(e, 62, 75.4, 7.58, .12, v + .14, clara, .3)
  const n = 6, w = 13.4 / n
  for (let i = 0; i <= n; i++) { const s = 62 + i * w; e.caja(Math.max(62, s - .11), Math.min(75.4, s + .11), 4.25, 7.6, v - .06, v + .07, clara) }
  for (let i = 0; i < n; i++) {
    const a = 62.1 + i * w, b = a + w - .2, m = (a + b) / 2
    e.pano(m - .06, m + .06, 5.46, 6.68, madera, v + .02); e.pano(a, b, 6.62, 6.74, madera, v + .02); for (const f of [.02, .48, .52, .98]) e.pano(a + (b - a) * f - .03, a + (b - a) * f + .03, 5.46, 6.68, madera, v)
    e.fino(() => {
      for (const f of [.25, .75]) e.pano(a + (b - a) * f - .015, a + (b - a) * f + .015, 5.5, 6.62, madera, v); for (const y of [5.76, 6.05, 6.34]) e.pano(a, b, y - .014, y + .014, madera, v)
      const x = e.X(m), rx = e.X(b) - x - .06; for (let k = 0; k < 9; k++) { const t = Math.PI * k / 8; if (k < 8) { const u = Math.PI * (k + 1) / 8; e.g.line(x + Math.cos(t) * rx, 6.72 + Math.sin(t) * .55, x + Math.cos(u) * rx, 6.72 + Math.sin(u) * .55, v + .01, .06, madera) } if (k && k < 8) e.g.line(x, 6.72, x + Math.cos(t) * rx, 6.72 + Math.sin(t) * .55, v + .012, .035, madera) }
      for (let k = 0; k < 4; k++) { const p = a + (b - a) * (k + .08) / 4, q = a + (b - a) * (k + .92) / 4; e.marco(p, q, 4.5, 5.2, .035, 0x6e3d2c, v + .02, true) }
    })
  }
  e.fino(() => { for (const s of [62.6, 66.5, 70.5, 73.6]) { e.linea(s, 4.05, s, 3.6, .02, 0x2a2a2a, .55); e.g.lamp(e.X(s), 3.4, .55) } })
})
// Esquina de Comercial Miley: prolonga la casa encalada de Junín.
const mileyMonM = medido(75.4, 89, (e) => {
  const cal = 0xe6e6e4, granateM = 0x7a2a2f, marron = 0x5a3a2e
  e.caja(75.4, 89, 8.3, 8.48, -.3, .14, 0xe2ddd2); e.caja(75.4, 89, 4.02, 4.24, 0, .16, 0xe2ddd2); e.pano(75.4, 80.5, .9, 4.02, 0xd9cdb0, .012); e.pano(80.5, 85, .9, 4.02, 0xd9d0b9, .012); e.zocalo(.85, 0x8f8a80, 'liso')
  calvas(e, 75.6, 88.8, 4.4, 8.2, 46, 0xb9a98f); calvas(e, 79.6, 83.6, 6.3, 7.6, 16, 0xa8967c, .02); calvas(e, 75.6, 84.8, 2.8, 4, 12, 0xc9b48c, .02)
  for (const [a, b] of [[77.2, 78.45], [81.35, 82.45], [86.2, 87.4]]) { e.pano(a - .12, b + .12, 5, 6.75, 0xd8d2c4, .013); e.ventana(a, b, 5.3, 6.45, marron, { cuadros: 3, hojas: 3, tile: 'cristal' }) }
  e.pano(75.55, 77, .7, 2.95, 0xd98a34, .02); e.pano(75.65, 76.92, .95, 2.75, 0x1f4a3f, .026)
  e.texto('EL DIAMANTE', 75.7, 76.88, 2.55, .2, 0xe9e4cf, .034); e.fino(() => { const x = e.X(76.28); for (let k = 0; k < 12; k++) { const t = Math.PI * k / 6; e.g.line(x, 1.95, x + Math.cos(t) * .5, 1.95 + Math.sin(t) * .5, .032, .13, 0xe8b93c) } e.cara([[76.02, 2.05, .042], [76.28, 1.65, .042], [76.54, 2.05, .042], [76.28, 2.25, .042]], 0xa9c4d2) })
  e.puerta(77.2, 78.85, 2.95, 0x5a3a30, { hojas: 2 }); e.fino(() => e.pano(77.5, 78.6, 1.1, 1.75, 0xd9cfc6, .08, 'afiches'))
  e.pano(79.4, 80.35, 1.2, 2.75, 0xb9b7a8, .04); e.fino(() => e.pano(79.48, 80.28, 1.6, 2.6, 0xf0efe8, .05, 'afiches')); e.fino(() => { e.linea(80, .1, 80, 1.6, .05, 0x8d8f8e, .5); e.cara([[79, 1.55, .3], [81, 1.35, .3], [80.6, 1.05, .56], [79.2, 1.2, .56]], 0x7a2a3a) })
  e.pano(81.6, 83.05, .45, 2.9, 0x2a2422, .02); e.pano(81.68, 82.97, .5, 2.8, 0xffffff, .028, 'ropa'); for (const [a, b] of [[81, 81.6], [83.05, 83.95]]) e.vano('tablas', a, b, .4, 2.95, granateM, { hojas: 1 })
  e.rotulo(84.9, 88.4, 2.5, 3.66, 0x3f7fa8, [['ROPA Y ACCESORIOS PARA NIÑOS Y ADULTOS', .12, blanco, -.44]], .14); e.texto('COMERCIAL', 86, 88.3, 3.46, .26, 0xe6ecf0, .152); e.texto('Miley', 86, 88.3, 3.06, .46, 0xc22f3a, .152)
  e.fino(() => { const x = e.X(85.5); for (let k = 0; k < 5; k++) { const t = Math.PI * (.5 + k * .4); e.g.line(x, 3.12, x + Math.cos(t) * .4, 3.12 + Math.sin(t) * .4, .155, .22, 0xc43a46) } })
  e.vano('tablas', 85.75, 87.55, .1, 2.45, 0x4a302a); e.pano(84.6, 85.2, 1.2, 2.2, 0xdedcd2, .03, 'afiches'); e.fino(() => e.linea(86.7, 3.6, 86.85, 6.8, .05, 0x7a3a34, .4))
})

// --------------------------------------------------------------- acera este
// Casona blanca de la esquina, de alero y molduras de madera oscura.
const aleroOscuroMonM = medido(4.6, 13.35, (e) => {
  const oscuro = 0x4a2f28, marron = 0x55352a
  aleroChaflan(e.g, e.detalle, 'izquierda')
  e.zocalo(.8, 0x4f4038, 'liso'); calvas(e, 4.7, 13.2, .95, 2.9, 16, 0xe0d4c0); calvas(e, 4.7, 13.2, 5.5, 8.1, 9, 0xe3ddd0)
  for (const [a, b, y0, y1, n] of [[6.3, 7.4, 5.95, 7.95, 2], [9.85, 10.95, 5.95, 7.95, 2]]) { e.pano(a - .1, b + .1, y0, y1 + .16, 0xc9bda6, .013); e.ventana(a, b, y0, y1, marron, { hojas: n, cuadros: 4, tile: 'cristal' }); e.caja(a - .15, b + .15, y0 - .12, y0, 0, .16, 0xd9cfbd) }
  e.puerta(6.45, 7.65, 3.05, 0x5f4236); e.persiana(9.6, 11, 3.15, 0x3f3a38, 2.5); e.tienda(9.75, 10.95, 2.5, hierro, 'ropa'); for (const [a, b] of [[9.45, 9.75], [10.95, 11.35]]) e.tijera(a, b, 2.5, oscuro)
  e.rotulo(9.45, 11, 3.2, 4.3, 0x5fa8ae, [], .08); e.fino(() => { for (let i = 0; i < 6; i++) { const s = 9.68 + i * .22; e.pano(s - .07, s + .07, 3.32, 3.75 + .08 * (i % 3), [0xe3e5e0, 0x3a4a52][i % 2], .095); e.g.ring(e.X(s), 3.86 + .08 * (i % 3), .095, 0, 0, .06, 0xd9b9a0, 8) } e.pano(9.6, 10.8, 4.02, 4.14, 0x2a4a5a, .095) })
  e.garabato(8, 9.2, 1.5, 0x2c2c30); e.garabato(11.5, 12.9, 1.5, 0xb5453c); e.garabato(7.75, 7.95, 1.1, 0xc0453c); e.tubo(13.2, .6, 8.2, 0x5a3a32)
})
// Su chaflán a Junín: reja de tijera, repisa blanca y ventana con bandera.
function chaflanAleroMonM(g, detalle) {
  medido(0, 2.9, (e) => {
    const marron = 0x55352a, hierroT = 0x43322e
    aleroChaflan(g, detalle, 'chaflan')
    e.zocalo(.8, 0x4f4038, 'liso', 0, .4); e.zocalo(.8, 0x4f4038, 'liso', 2.5, 2.9)
    // Hueco hondo con las hojas de tijera por delante.
    e.pano(.45, 2.45, .06, 3.35, 0x2a2422, .014); e.pano(.5, 2.4, 2.75, 3.3, 0x4f6f86, .022, 'cristal')
    e.tijera(.45, 2.45, 2.7, hierroT); e.fino(() => { for (let s = .55; s < 2.42; s += .2) e.pano(s - .014, s + .014, 2.7, 3.35, hierroT, .05); e.pano(.45, 2.45, 2.68, 2.76, hierroT, .06) })
    // Antepecho volado: tablero blanco inclinado sobre la imposta.
    e.cara([[.12, 5.28, .3], [2.78, 5.28, .3], [2.7, 5.75, .3], [.2, 5.75, .3]], 0xf4f2ec); e.cara([[.2, 5.75, .3], [2.7, 5.75, .3], [2.7, 5.82, 0], [.2, 5.82, 0]], 0xdcd8ce)
    e.cara([[.12, 5.28, 0], [.12, 5.28, .3], [.2, 5.75, .3], [.2, 5.82, 0]], 0xd6d2c8); e.cara([[2.78, 5.28, .3], [2.78, 5.28, 0], [2.7, 5.82, 0], [2.7, 5.75, .3]], 0xd6d2c8)
    e.pano(.6, 2.3, 5.85, 8.15, 0xf6f4ef, .013); e.ventana(.78, 2.12, 5.95, 7.95, marron, { hojas: 2, cuadros: 4, tile: 'visillo' })
    e.tubo(.07, .1, 8.3, 0x5a3a32); calvas(e, 2.5, 2.88, 1, 3, 3, 0xd9cdb9)
    // Bandera boliviana recogida junto a la bajante.
    e.fino(() => { e.linea(.2, 6.3, .42, 7.75, .035, 0x6a5a4a, .42); for (const [k, c] of [0xc22b32, 0xe8c230, 0x1e7d4b].entries()) e.cara([[.3 + k * .09, 6.15 - k * .08, .45], [.4 + k * .09, 6.1 - k * .08, .47], [.44 + k * .02, 7.55, .43], [.37 + k * .02, 7.6, .42]], c) })
  })(g, detalle)
}
// La Polar y Casa Mussa: cinco ventanas verdes con balcón de forja.
const polarMonM = medido(13.35, 28.35, (e) => {
  const verde = 0x2f5f4c, agua = 0xa9d3c2, cal = 0xeef0ea, forja = 0x26332e
  e.tejado({ tipo: 'chapa', sube: 1.4, vuelo: .6, color: 0x7a5a4e, fascia: [.12, 0x5a4038] }, 9.35)
  e.caja(13.35, 28.35, 8.92, 9.2, 0, .34, cal); e.caja(13.35, 28.35, 8.55, 8.72, 0, .2, 0x4f6f60); e.caja(13.35, 28.35, 8.72, 8.92, 0, .28, 0xdfe6de)
  e.pano(13.35, 28.35, .55, 3.6, agua, .008); e.pano(19.9, 28.35, .55, 3.6, 0xdfe6de, .012); e.caja(13.35, 28.35, 3.55, 3.7, 0, .12, 0xc9d9ce); e.zocalo(.65, 0x5f6a64, 'liso')
  for (const s of [15.75, 18.7, 21.65, 24.65, 27.45]) {
    e.pano(s - .68, s + .68, 5.2, 7.85, 0xdfe6dc, .012); e.pano(s - .5, s + .5, 7.4, 7.8, 0x8fa898, .02)
    e.ventana(s - .48, s + .48, 5.2, 7.35, verde, { cuadros: 5, tile: 'cristal' }); e.pano(s - .48, s + .48, 5.2, 5.75, verde, .14)
    const l = Math.max(13.4, s - 1.08), r = Math.min(28.3, s + 1.08)
    balcon(e, l, r, 4.95, .7, { losa: 0xcfd6cc, baranda: forja, alto: 1 }); e.fino(() => { for (let k = -3; k <= 3; k++) { const x = s + k * .29; if (x > l + .1 && x < r - .1) { e.g.ring(e.X(x), 5.62, .67, .1, .14, .022, forja, 8); e.g.ring(e.X(x), 5.3, .67, .07, .09, .02, forja, 8) } } })
    for (const k of [-.8, .8]) if (s + k > 13.6 && s + k < 28.2) mensula(e, s + k, 4.88, .75, .5, .18, 0x4a4038)
  }
  e.persiana(14.6, 16.95, 3.45, 0x2f3f3a, 2); e.tienda(14.6, 16.95, 2, hierro, 'telas'); e.persiana(18.15, 19.65, 3, 0x33463f); e.persiana(20.65, 22.35, 3.45, 0x5a4440); e.persiana(23.6, 25.55, 3.5, 0x5a4038); e.puerta(27.15, 27.9, 3.45, 0x5a4a46, { montante: .4 })
  lonaFija(e, 17.55, 20.05, 3.5, 3.42, .35, 0xb5453c, { faldon: .34, cFaldon: 0x4f93c4, texto: [['CASA MUSSA', .24, 0xe6eef2]] })
  e.banderola(16.35, 4.15, 5.05, .3, 1.95, 0xe6d3a4, [['MUSSA', .32, 0x2f4f8c, .18], ['CONFECCIONES A PEDIDO', .12, 0x7a3a2c, -.22]], { marco: 0xb08a4a })
  e.banderola(23.35, 3.95, 6.05, .3, 1.6, 0xb52f36, [['La Polar', .44, blanco, 0]], { marco: 0xa9adae }); e.garabato(17.2, 17.8, 1.3, 0x5a6a62); e.garabato(19.95, 20.3, 1.4, 0xb58a8a); e.tubo(13.75, .6, 8.6, 0xb9cfc4); e.tubo(20.15, 1, 8.6, 0xcfd8d0); e.medidor(26.4, 2.7); calvas(e, 20, 20.4, 7.7, 8.1, 2, 0xb5683f, .02)
})
// Casona Alianza: guirnaldas, balcón corrido de mampostería y esgrafiados.
const alianzaMonM = medido(28.35, 42.6, (e) => {
  const ocre = 0xd9a95c, claro = 0xefe9dc, hoja = 0x4a342c, H = 9.8, eje = [30, 32.45, 35.35, 38.35, 41]
  cornisa(e, 28.35, 42.6, 9.1, 9.8, .85, claro, 3); denticulos(e, 28.35, 42.6, 8.95, .18, .62, claro, .3); e.caja(28.35, 42.6, 8.45, 8.55, 0, .12, claro); e.pano(28.35, 42.6, 8.55, 8.95, tinte(ocre, .96), .012)
  // Greca blanca del friso y esgrafiados bajo el balcón.
  const roleo = (s, y, r, c = claro, d = .03) => { e.g.ring(e.X(s), y, d, r, r, r * .32, c, 10); e.g.line(e.X(s + r), y, e.X(s + r * 2.6), y - r * .9, d, r * .3, c) }
  e.fino(() => { for (let s = 28.7; s < 42.4; s += .46) roleo(s, 8.74, .09); for (const [a, b] of [[31.4, 33.1], [34.3, 36.9], [37.6, 39.2]]) for (let s = a; s < b; s += .52) { roleo(s, 4.55, .13); roleo(s + .2, 4.33, .08) } for (const s of [30, 41]) for (const k of [-.3, 0, .3]) roleo(s + k, 4.4, .09) })
  sillares(e, 28.35, 29.2, 1, 8.4, claro, { h: .55, l: 9 }); for (const [a, b] of [[28.35, 29.25], [30.75, 31.2], [33.2, 34.05], [36.7, 37.3], [39.5, 40.2], [41.75, 42.6]]) { e.caja(a, b, 5.5, 7.35, 0, .06, claro); e.fino(() => { for (const y of [5.95, 6.4, 6.85]) e.pano(a, b, y - .014, y + .014, 0xc9bfa9, .064) }) }
  for (const [a, b] of [[36.6, 37.2], [39.45, 40.3], [41.95, 42.6]]) { e.pano(a, b, .85, 4, 0xe9e6dd, .02); e.fino(() => { for (const y of [1.4, 1.95, 2.5, 3.05, 3.6]) e.pano(a, b, y - .012, y + .012, 0xbdb6a6, .026) }) }
  for (const s of eje) {
    e.ventana(s - .55, s + .55, 5.35, 7.55, hoja, { cuadros: 5, tile: 'cristal' }); e.caja(s - 1, s + 1, 7.55, 7.7, 0, .12, claro)
    // Guirnalda de flores sostenida por dos volutas.
    for (const k of [-1, 1]) { e.caja(s + k * .82 - .16, s + k * .82 + .16, 7.7, 8.2, 0, .3, claro); e.caja(s + k * .82 - .11, s + k * .82 + .11, 7.35, 7.7, 0, .2, tinte(claro, .95)) }
    e.fino(() => { const r = e.g.r; for (let i = 0; i < 9; i++) { const t = (i + .5) / 9; e.g.box(e.X(s - .68 + 1.36 * t), 8.08 + .05 * Math.sin(i * 2.1), .2, .17, .16, .17, tinte(claro, .92 + .1 * r())) } for (const k of [-1, 1]) for (let i = 0; i < 3; i++) e.g.box(e.X(s + k * .84), 7.9 - i * .14, .33, .2 - i * .04, .13, .1, tinte(claro, .92 + .1 * r())) })
  }
  for (const s of [30, 41]) { e.caja(s - .72, s + .72, 5.12, 5.3, 0, .34, claro); e.caja(s - .55, s + .55, 4.86, 5.12, 0, .2, tinte(claro, .94)); e.baranda(s - .58, s + .58, 5.3, .28, .8, 0x2c2a29, true) }
  // Balcón corrido de los tres vanos centrales.
  e.caja(30.95, 39.55, 5.02, 5.25, 0, .95, claro); e.caja(31.1, 39.4, 4.86, 5.02, 0, .7, tinte(claro, .92)); for (const [a, b] of [[31, 31.45], [33.35, 34.35], [36.45, 37.4], [39.05, 39.5]]) { e.caja(a, b, 5.25, 6.05, .72, .92, ocre); e.caja(a - .05, b + .05, 6.05, 6.18, .68, .96, claro) }
  for (const s of [31.02, 39.48]) e.caja(s - .06, s + .06, 5.25, 6.1, 0, .92, ocre)
  for (const [a, b] of [[31.45, 33.35], [34.35, 36.45], [37.4, 39.05]]) { e.baranda(a, b, 5.25, .84, .8, 0x2c2a29, true) }
  for (const s of [31.4, 33.55, 34.15, 36.55, 37.2, 39.1]) mensula(e, s, 4.88, .95, .62, .26, claro)
  // Bajos: puerta labrada, ventana de tulipanes de hierro, zaguán y la tienda.
  e.zocalo(.85, 0x83807a, 'liso'); e.puerta(29.45, 30.85, 3.2, 0x2e2522, { montante: .4 }); e.caja(28.95, 31, 3.2, 3.42, 0, .24, claro); for (const s of [29.1, 30.98]) mensula(e, s, 3.24, 1, .2, .2, claro); e.fino(() => { for (let i = 0; i < 7; i++) e.g.box(e.X(29.4 + i * .19), 3.5, .14, .16, .12, .14, claro) })
  e.pano(31.45, 33.2, .3, 3.95, 0x9a6a34, .012); e.ventana(31.5, 33.15, 1.25, 3.85, 0x9a6226, { cuadros: 5, hojas: 4, tile: 'cristal' })
  e.fino(() => { const c = 0x7a3f38; for (let i = 0; i < 6; i++) { const s = 31.6 + i * .3, y = 1.9 + .3 * ((i * 3) % 4) / 3; e.linea(s, .35, s, y, .03, c, .22); e.cara([[s - .06, y, .225], [s, y - .08, .225], [s + .06, y, .225], [s, y + .18, .225]], c) } for (const y of [.4, 1.15]) e.pano(31.5, 33.15, y, y + .04, c, .22); for (const s of [31.65, 33]) e.g.ring(e.X(s), 1.35, .22, .12, .12, .03, c, 10) })
  e.pano(34.15, 36.05, .1, 4, 0x2b2523, .014); e.tijera(34.15, 36.05, 4, 0x3a2622); e.pano(37.3, 39.45, .1, 3, 0x3f4a58, .02, 'oficina'); e.tijera(37.3, 39.45, 2.7, 0xe6e6e2); e.pano(40.4, 41.95, .3, 3, 0x2f3f66, .02); e.texto('ALIANZA', 40.55, 41.8, 1.55, .22, 0xb9c4d6, .03); e.fino(() => { e.cara([[40.9, 1.8, .03], [41.45, 1.8, .03], [41.2, 2.3, .03], [41.15, 2.3, .03]], 0xd9b43c); for (let s = 40.5; s < 41.95; s += .2) e.linea(s, .35, s, 1.6 + .5 * (Math.round(s * 5) % 3) / 2, .024, 0x3a2f30, .12) })
  e.rotulo(37.55, 42.1, 2.95, 3.85, 0xd3d6d6, [['alianza', .42, 0x9aa1a3, .08, .35], ['POR SIEMPRE', .12, 0x7f8688, -.3, .5]], .16); e.fino(() => { e.cara([[38, 3.12, .175], [38.95, 3.12, .175], [38.5, 3.74, .175], [38.4, 3.74, .175]], 0x8b9294) })
  e.pano(28.95, 29.4, .12, 2.75, 0xdfe4d6, .08); e.fino(() => e.pano(28.98, 29.38, .2, 2.7, 0xffffff, .09, 'afiches')); e.fino(() => { e.cara([[40.55, 5.4, .33], [41.3, 5.4, .33], [41.25, 7.35, .33], [40.5, 7.4, .33]], 0xa9c48a); for (const [y, h, c] of [[7, .2, 0x4f7a3a], [6.6, .3, 0xc0504a], [5.6, .2, 0x4a4a78]]) e.pano(40.6, 41.2, y - h / 2, y + h / 2, c, .34) })
  e.pano(34.0, 34.14, 3.6, 3.9, 0x2a2c30, .06); e.tubo(42.5, .8, 9, 0x8f2f2c)
})
// Manaco: revoque áspero, balcones de baranda roja y persianas granates.
const manacoMonM = medido(42.6, 60.2, (e) => {
  const muro = 0xb9a582, claro = 0xe6e1d3, rojo = 0x8a2f2f, gris = 0x8b8d8d
  cornisa(e, 42.6, 60.2, 9.15, 10, .85, claro, 4); e.caja(42.6, 60.2, 8.62, 8.74, 0, .1, claro); denticulos(e, 42.6, 60.2, 9, .14, .5, claro, .62)
  e.caja(42.6, 60.2, 4.98, 5.16, 0, .16, claro); e.zocalo(.85, gris, 'liso'); calvas(e, 42.8, 60, 1, 4.8, 26, 0xc6b492); calvas(e, 42.8, 60, 5.4, 8.5, 18, 0xad9873)
  for (const s of [44.2, 47.05, 50, 53.95, 57.8]) {
    e.pano(s - .68, s + .68, 5.35, 8.1, claro, .012); e.ventana(s - .55, s + .55, 5.35, 7.6, 0x6a2a2a, { cuadros: 4, tile: 'visillo' }); e.pano(s - .55, s + .55, 5.35, 5.95, 0x9a3a36, .13)
    e.caja(s - 1.25, s + 1.25, 5.16, 5.36, 0, .72, claro); e.caja(s - 1.1, s + 1.1, 4.92, 5.16, 0, .5, tinte(claro, .92)); balcon(e, s - 1.12, s + 1.12, 5.34, .7, { losa: claro, baranda: rojo, alto: .95 }); e.fino(() => { for (let k = -3; k <= 3; k++) e.g.ring(e.X(s + k * .3), 5.9, .67, .11, .16, .02, rojo, 8) })
  }
  e.puerta(43.45, 44.45, 3.55, 0x5a4a46, { montante: .6 })
  for (const [a, b, c] of [[45.95, 47.65, 0xa03034], [49.85, 51.3, 0x7a3436], [53.05, 54.85, 0x5f3a48], [56.45, 58.4, 0x9a2c30]]) { e.marco(a, b, .04, 3.75, .24, claro, .05); e.persiana(a, b, 3.75, c, .1, { fija: .3 }) }
  e.rotulo(51.65, 56.1, 3.55, 4.55, 0xc9282e, [['MANACO', .6, blanco]], .24)
  e.banderola(50.55, 3.75, 7.9, .5, 1.7, 0xc9282e, [], { marco: 0xe3e4e4 }); e.fino(() => { for (const k of [-1, 1]) e.g.label('MANACO', e.X(50.55) + k * .086, 5.8, 1.1, 3.4, .72, blanco, -k * Math.PI / 2, k * Math.PI / 2) })
  for (const s of [44.95, 51.95, 55.4]) e.pano(s, s + .16, 3.2, 3.32, 0x3a3a3a, .04)
})
// La Casona: pretil de casetones, azulejo verde y toldo curvo.
const laCasonaMonM = medido(60.2, 69.2, (e) => {
  const cal = 0xf1f0ec, verde = 0x1f5f4e, rojoV = 0x8a3a30
  e.caja(60.2, 69.2, 9.75, 9.95, -.3, .12, cal); for (const s of [61.4, 66.5]) for (const k of [-.14, .14]) e.caja(s + k - .1, s + k + .1, 6.95, 10.1, 0, .16, cal); e.fino(() => { for (const y of [7.4, 8.2, 9]) e.pano(60.2, 69.2, y - .012, y + .012, 0xc9c9c6, .014); for (let s = 60.8; s < 69; s += .85) e.pano(s - .01, s + .01, 7.4, 9.7, 0xc9c9c6, .014) })
  e.caja(60.2, 69.2, 6.75, 6.92, 0, .3, cal); for (const [a, b, n] of [[60.6, 61.4, 1], [62.3, 64.1, 2], [64.85, 66.95, 3]]) { e.pano(a - .2, b + .1, 5, 6.7, 0xdad9d4, .013); e.ventana(a, b, 5, 6.55, 0xe6e4dc, { hojas: n, tile: 'cristal' }) }
  e.caja(60.2, 69.2, 4.55, 4.95, 0, .5, cal); e.caja(60.2, 69.2, 3.45, 4.55, 0, .34, cal); e.baranda(60.3, 69.1, 4.95, .46, .16, blanco)
  e.trama(60.2, 69.2, .04, 3.45, verde, 'azulejos', 1.7, 1.7, .014); e.pano(60.2, 69.2, 2.02, 2.1, 0xdfe3da, .022)
  e.puerta(61.15, 61.9, 2.3, rojoV); e.pano(61.75, 62.2, 2.15, 2.85, 0x2f62a8, .1); e.fino(() => { for (const s of [61.88, 62.06]) { e.g.ring(e.X(s), 2.66, .11, 0, 0, .05, blanco, 8); e.pano(s - .05, s + .05, 2.3, 2.6, blanco, .11) } })
  e.pano(62.7, 64.15, .6, 2.42, rojoV, .02); e.ventana(62.85, 64, .7, 2.35, rojoV, { tile: 'cristal', reja: 0x9a3a34 }); e.pano(62.85, 64, .7, 1.1, 0xb9a48c, .05); e.pano(65, 67.05, .1, 2.45, 0x4a3a2c, .02, 'gastronomia'); e.tijera(65, 67.05, 2.45, 0x8a3a34); e.pano(67.3, 67.85, 2.15, 2.8, 0x2f62a8, .1)
  // Toldo de lona en cuarto de cilindro.
  e.base(() => { const p = (i) => { const t = Math.PI / 2 * i / 5; return [3.5 - .82 * (1 - Math.cos(t)), .1 + .85 * Math.sin(t)] }; for (let i = 0; i < 5; i++) { const [y0, d0] = p(i), [y1, d1] = p(i + 1); e.cara([[62.7, y1, d1], [69, y1, d1], [69, y0, d0], [62.7, y0, d0]], tinte(0xe9cfb4, .92 + .04 * i)); for (const s of [62.7, 69]) e.cara([[s, 2.68, .1], [s, y1, d1], [s, y0, d0], [s, 2.68, .1]], 0xd9bda2) } })
  // Letrero de asador: sólo es legible su dibujo.
  e.banderola(68.7, 3.7, 7.4, .5, 2.4, 0x8a9a80, [['LA CASONA', .3, blanco, -1.35]], { marco: 0x5a4a40 }); e.fino(() => { for (const k of [-1, 1]) { const x = e.X(68.7) + k * .088, q = (d0, d1, y0, y1, c) => e.g.quad([x, y0, d0], [x, y0, d1], [x, y1, d1], [x, y1, d0], c); q(.55, 2.35, 5.9, 7.3, 0xb5392f); q(.8, 2.1, 5.2, 5.9, 0xd9a878); q(.55, 1.4, 4.7, 5.2, 0x6f8a4c) } })
  e.fino(() => e.linea(63.95, 4.95, 63.85, 11, .04, 0x3a3a3a, .3)); e.caja(60.5, 61, .3, .3, 0, .01, verde); e.pano(62, 62.4, .15, .8, 0xc9b89a, .03)
})
// Dreamtoys: casa amarilla de un piso, pretil de pilastras y pelotas pintadas.
const dreamtoysMonM = medido(69.2, 83.9, (e) => {
  const amar = 0xe8cb8a, claro = 0xe9e4d3, granateP = 0x5f3630
  e.caja(69.2, 83.9, 5.86, 6.02, -.4, .14, claro); for (const s of [72.1, 75.55, 79.3, 83.45]) e.caja(s - .32, s + .32, 4.95, 6.2, 0, .16, amar)
  cornisa(e, 69.2, 83.9, 4.35, 4.95, .42, claro, 3); denticulos(e, 69.2, 83.9, 4.38, .16, .34, claro, .72); e.fino(() => { for (let s = 69.8; s < 83.6; s += .72) e.g.ring(e.X(s), 4.72, .43, 0, 0, .08, 0xcfc6ae, 8) }); calvas(e, 69.4, 83.6, 4.98, 5.8, 10, 0xc9ae78); calvas(e, 73, 79, 3.4, 4.3, 14, 0xcfc4a4)
  e.pano(72.55, 79.6, .5, 4.3, 0xf0efe8, .012); e.zocalo(.45, 0xb3a68c, 'piedra')
  e.persiana(69.4, 71.8, 2.7, granateP, .5); e.persiana(81.35, 83.2, 2.45, granateP, .35)
  e.rotulo(69.35, 71.85, 2.72, 3.62, 0x9cc4cf, [['LIKEP', .36, 0x1f4f9c, .12, -.15], ['VENTAS POR MAYOR Y MENOR', .12, 0x2f4a5a, -.28]], .34); e.fino(() => { e.g.ring(e.X(71.55), 3.3, .355, 0, 0, .17, 0x1f4f9c, 14); e.g.ring(e.X(71.55), 3.3, .36, 0, 0, .08, blanco, 10) })
  // Escaparate de juguetes y puerta abierta con las tijeras recogidas.
  e.pano(73.1, 75, .55, 2.45, 0xdad6ca, .02); e.pano(73.2, 74.9, .62, 2.35, 0xffffff, .03, 'afiches'); e.reticula(73.2, 74.9, .62, 2.35, 3, [], 0x8a8d8c, .05, .05); e.fino(() => { for (let s = 73.3; s < 74.9; s += .12) e.pano(s, s + .07, .62, .85, blanco, .06) })
  e.tienda(76.75, 78, 2.75, hierro, 'abarrotes'); for (const [a, b] of [[76.35, 76.75], [78, 78.5]]) e.tijera(a, b, 2.75, granateP)
  const tonos = [0xc8414a, 0xe2a63a, 0x3f7fb4, 0x7fa84a, 0xd9762f]
  e.fino(() => { for (const [i, [s, y, r]] of [[73.05, 2.85, .24], [74.6, 2.88, .24], [72.75, 1.95, .22], [72.7, 1.4, .24], [72.9, .95, .2], [75.35, 1.95, .24], [75.75, 1.6, .22], [75.3, 1.1, .26], [75.8, 1, .28], [75.5, 2.35, .18], [78.9, 2.85, .24], [78.9, 2.05, .24], [79, 1.4, .22], [78.8, .95, .22], [79.2, .75, .2]].entries()) { e.g.ring(e.X(s), y, .022, 0, 0, r, tonos[i % 5], 14); e.g.ring(e.X(s) - r * .3, y + r * .3, .026, 0, 0, r * .28, 0xf3e9dc, 8); e.g.line(e.X(s) - r * .9, y - r * .1, e.X(s) + r * .9, y - r * .1, .027, r * .16, 0xf1ece2) } })
  const letras = (txt, s0, s1, y, h, d, cols) => [...txt].forEach((l, i) => e.texto(l, s0 + (s1 - s0) * i / txt.length, s0 + (s1 - s0) * (i + 1) / txt.length, y, h, cols[i % cols.length], d))
  e.caja(76.6, 78.6, 3, 4.12, 0, .3, 0xe3dcc6); letras('DREAMTOYS', 76.7, 78.5, 3.86, .24, .315, [0x3f9a5a, 0xd9a03a, 0x3f6fb4, 0xc8414a]); e.texto('JUGUETERÍA', 76.75, 78.45, 3.55, .22, 0xc8332f, .315); e.fino(() => e.pano(76.8, 78.3, 3.08, 3.36, 0xb9b09a, .316, 'afiches'))
  // Gran letrero volado, visible desde las dos esquinas.
  e.banderola(76.5, 5, 7.6, .5, 3, 0xe9c9a0, [['DREAMTOYS', .42, 0x3f9a5a, .75], ['JUGUETERÍA', .34, 0xc8332f, .2], ['CENTRAL Y SUCURSALES', .14, 0x3a4048, -.3], ['MIRLANE TOYS', .2, 0x2f4f8c, -.7]], { marco: 0x9aa0a4 }); e.caja(76.42, 76.58, 3.4, 7.7, .28, .42, 0xc9ccd0)
  e.tubo(83.85, .4, 5, 0x7a4038)
})

export const fachadasMontesMier = { correosMonM, ojosMonM, balconMaderaMonM, mileyMonM, aleroOscuroMonM, chaflanAleroMonM, polarMonM, alianzaMonM, manacoMonM, laCasonaMonM, dreamtoysMonM }
