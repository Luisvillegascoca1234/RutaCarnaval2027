import { medido, tinte } from './piezasAyacuchoMercado'
import { espigaAncha, rejaLabrada } from './piezasPetotMercado'
import { calvas } from './piezasSanFelipe'
import { tejadillo } from './piezasCamachoMercado'
import { cuatroAguas } from './colegiosPiezas'
import { cipresRedondo } from './piezasHospital'
import { mata } from './fachadasArceSur'
import { cespedVivo, colgante } from './jardinFachada'

// Calle curva al sur de Murguía, de julio y agosto de 2015 (ver murguiaSur.js
// y fuentes-centro.md). s son metros de izquierda a derecha en el alzado de
// cada muro; las cotas se cuentan desde la vereda.
const granate = 0x6b3431, hueso = 0xeeece4, tinta = 0x2b2c30, juntaBlanca = 0xe9e5db
// Azar fijo por posición, igual en las dos pasadas del dibujo.
const g01 = (j, s) => { const v = Math.sin(j * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v) }
const barrotes = (e, a, b, y0, y1, c, d = .15, paso = .14, w = .026) => e.fino(() => {
  for (let s = a + paso / 2; s < b; s += paso) e.pano(s, s + w, y0, y1, c, d)
  for (const y of [y0 + .08, y1 - .16]) e.pano(a, b, y, y + .035, c, d + .003)
})
const horizontales = (e, a, b, y0, y1, c, d = .15) => e.fino(() => {
  for (let y = y0 + .1; y < y1; y += .15) e.pano(a - .04, b + .04, y, y + .025, c, d)
  for (const s of [a + (b - a) / 3, a + (b - a) * 2 / 3]) e.pano(s, s + .025, y0, y1, c, d + .003)
})
// Peldaños de la puerta: el de abajo es el que más sale.
const gradas = (e, a, b, n, alto, c) => { for (let k = 0; k < n; k++) e.caja(a, b, 0, alto * (k + 1) / n, 0, .28 * (n - k), k % 2 ? c : tinte(c, 1.06)) }
const peana = (e, a, b, y, c, vuelo = .16) => e.caja(a - .1, b + .1, y - .1, y, 0, vuelo, c)
const gabinete = (e, s, y, c = 0x4d4842) => { e.pano(s - .22, s + .22, y - .34, y + .34, 0xc9c5ba, .03); e.fino(() => { for (let k = -2; k < 3; k++) { e.linea(s - .2, y + k * .13 - .06, s + .2, y + k * .13 + .1, .02, c, .04); e.linea(s - .2, y + k * .13 + .1, s + .2, y + k * .13 - .06, .02, c, .042) }; e.marco(s - .22, s + .22, y - .34, y + .34, .035, c, .05, true) }) }
// Portón de tablero: n hojas de tres cuarterones.
const tableros = (e, a, b, y0, y1, c, n, d = .03) => {
  e.pano(a, b, y0, y1, c, d)
  e.fino(() => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const s = a + i * w; for (const [p, q] of [[.05, .36], [.4, .66], [.7, .95]]) e.marco(s + w * .14, s + w * .86, y0 + (y1 - y0) * p, y0 + (y1 - y0) * q, .04, tinte(c, .7), d + .02, true); e.pano(s - .015, s + .015, y0, y1, tinte(c, .45), d + .012) } })
}
// Muro de sillares pardos de junta blanca encalada.
const sillares = (e, a, b, y0, y1, c = 0x8b755e, alto = .32, largo = .46) => {
  e.base(() => e.pano(a, b, y0, y1, tinte(c, 1.2), .014))
  const f = Math.max(1, Math.round((y1 - y0) / alto)), h = (y1 - y0) / f
  e.fino(() => { e.pano(a, b, y0, y1, juntaBlanca, .02); for (let j = 0; j < f; j++) for (let s = a - (j % 2) * largo / 2; s < b - .05; s += largo) { const p = Math.max(a, s + .025), q = Math.min(b, s + largo - .025); if (q - p > .06) e.pano(p, q, y0 + j * h + .025, y0 + (j + 1) * h - .025, tinte(c, .84 + .3 * e.g.r()), .03) } })
}
// Piedra irregular de junta encalada: mampuestos menudos de seis lados.
const mampuestos = (e, a, b, y0, y1, c, junta, d = .02, paso = .4) => {
  const n = Math.max(1, Math.round((b - a) / paso)), m = Math.max(1, Math.round((y1 - y0) / (paso * .85))), w = (b - a) / n, h = (y1 - y0) / m, { g, X } = e
  e.base(() => e.pano(a, b, y0, y1, tinte(c, 1.1), d))
  e.fino(() => {
    e.pano(a, b, y0, y1, junta, d + .004)
    const nudo = (i, j) => [X(a + w * (i + (i > 0 && i < n ? (g01(i, j) - .5) * .7 : 0))), y0 + h * (j + (j > 0 && j < m ? (g01(i + 31, j) - .5) * .7 : 0))]
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const q = [nudo(i, j), nudo(i + 1, j), nudo(i + 1, j + 1), nudo(i, j + 1)], x = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, y = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4
      g.quad(...q.map(([s, z]) => [x + (s - x) * .87, y + (z - y) * .87, d + .01]), tinte(c, .8 + .4 * g01(i + 7, j + 3)))
    }
  })
}
// Tapia rematada con una hilada de tejas.
const albardilla = (e, a, b, y, c = 0xa3765c, fondo = .5) => {
  e.cara([[a, y + .3, -fondo / 2], [b, y + .3, -fondo / 2], [b, y, .22], [a, y, .22]], c); e.cara([[b, y + .3, -fondo / 2], [a, y + .3, -fondo / 2], [a, y, -fondo - .15], [b, y, -fondo - .15]], tinte(c, .85))
  e.fino(() => { for (let s = a + .13; s < b; s += .27) { e.cara([[s - .06, y + .33, -fondo / 2], [s + .06, y + .33, -fondo / 2], [s + .06, y + .04, .24], [s - .06, y + .04, .24]], tinte(c, .72 + .4 * e.g.r())); e.caja(s - .08, s + .08, y - .03, y + .07, .1, .25, tinte(c, 1.08)) } })
}

// --- Acera oeste, de sur a norte --------------------------------------------------
// Casa de ladrillo visto: bajo de cemento y dos plantas voladas con miradores.
const miradoresMgS = medido(0, 10.5, (e) => {
  const ladrillo = 0xb0674f, cemento = 0x8f887c, roble = 0xa9743f, v = .28
  e.pano(0, 10.5, 0, 3.2, cemento); e.trama(0, 10.5, 0, 3.2, 0xa19a8d, 'cemento', 2.6, 2.6, .014)
  e.caja(0, 10.5, 3.2, 8, 0, v, ladrillo); e.trama(0, 10.5, 3.42, 8, 0xf0e2d6, 'ladrillo', 2.3, 2.1, v + .012); e.caja(-.05, 10.55, 3.15, 3.42, 0, v + .05, 0x9a9488); e.pano(0, 10.5, 5.62, 5.8, 0x9a9488, v + .03)
  for (const s of [2.15, 7.75]) e.caja(s - .3, s + .3, 2.95, 3.2, 0, v + .02, 0x9a9488)
  for (const y of [3.95, 6.35]) {
    for (const [a, b] of [[1.7, 3.5], [7, 9.2]]) {
      const w = .5, d = v + .45
      e.cara([[a, y - .22, v], [a + w, y - .22, d], [b - w, y - .22, d], [b, y - .22, v]], tinte(ladrillo, .7))
      for (const [p, dp, q, dq] of [[a, v, a + w, d], [a + w, d, b - w, d], [b - w, d, b, v]]) e.pliegue(p, dp, q, dq, (m) => { m.trama(p, q, y - .22, y + 1.62, 0xf0e2d6, 'ladrillo', 2.3, 2.1, 0); m.caja(p, q, y - .1, y - .02, 0, .08, tinte(ladrillo, .8)); m.ventana(p + .05, q - .05, y, y + 1.2, roble, { hojas: q - p > 1 ? 2 : 1, d: .02, cuadros: 2 }) })
    }
    e.en(v, (m) => { m.ventana(4.5, 5.9, y, y + 1.15, roble, { hojas: 2, cuadros: 2 }); peana(m, 4.5, 5.9, y, tinte(ladrillo, .85), .1) })
  }
  for (const [a, b] of [[2.4, 3.6], [4.4, 5.6], [6.2, 7.45]]) { e.ventana(a, b, 1.45, 2.55, roble, { hojas: 2 }); peana(e, a, b, 1.45, 0x8a8378, .14); barrotes(e, a, b, 1.4, 2.6, 0x8a3a34, .15, .17) }
  e.puerta(.9, 1.7, 2.75, 0xa86f37, { y0: .72, hojas: 1 }); gradas(e, .7, 1.95, 4, .72, 0x7d3b38); e.puerta(8.1, 9.15, 3.05, 0xa86f37, { y0: .75, hojas: 2, montante: .3 }); gradas(e, 7.9, 9.5, 4, .75, 0x7d3b38)
  e.medidor(1.98, 1.75, .09); gabinete(e, 9.85, 1.3); e.garabato(2.2, 3.3, 1.05, tinta); e.garabato(4.7, 5.9, 1.1, tinta); e.garabato(3.8, 4.2, 1.15, 0x5b5648); e.garabato(4.9, 5.4, .8, 0x3f7fa8); calvas(e, 0, 10.5, .05, .7, 18, 0xa89f8c)
  e.tejado({ tipo: 'chapa', sube: 1, vuelo: .75, color: 0x9b8f86, fascia: [.14, 0x6b4d3c] })
})
// Instituto en un chalé blanco, sobre muro de piedra de junta blanca.
const chaletMgS = medido(10.5, 23, (e) => {
  const blanco = 0xe9e7df, piedra = 0x6f5b4b, laja = 0xa08a6c, h = 2.95, F = -2.6, fondo = -10, y1 = 7.9, { g } = e
  e.caja(10.5, 21.7, 0, h, -.4, 0, piedra); mampuestos(e, 10.5, 21.7, .02, h, 0x75604f, 0xf0ece2, .012, .46); e.caja(12.9, 21.6, h, h + .1, -.5, .08, 0xd9d0bd); e.cara([[13, h + .02, -.4], [21.7, h + .02, -.4], [21.7, h + .02, F], [13, h + .02, F]], 0x9a9184)
  e.caja(10.5, 13.1, 0, y1, fondo, -.02, blanco); e.pano(10.5, 13.1, h, y1, blanco, .004); e.caja(13.1, 21.4, h, y1, fondo, F, blanco)
  for (const [y0, y2] of [[3.5, 4.9], [6.1, 7.4]]) e.ventana(10.8, 12.5, y0, y2, granate, { hojas: 3, cuadros: 3 })
  e.derecha(13.1, -F, -.02, (m) => { for (const [y0, y2] of [[3.5, 4.9], [6.1, 7.4]]) { m.ventana(.5, 2, y0, y2, granate, { hojas: 3, cuadros: 3 }); barrotes(m, .5, 2, y0, y2, granate, .13, .2) } })
  e.en(F, (m) => {
    m.puerta(14.4, 15.5, h + 2.1, granate, { y0: h + .05, hojas: 2, montante: .4 }); m.ventana(13.5, 14.35, h + .9, h + 2.05, granate, { hojas: 1, cuadros: 3 }); m.pano(13.5, 14.9, 5.95, 7.35, 0x9fb1ab, .02); m.fino(() => { for (let s = 13.7; s < 14.9; s += .2) m.pano(s, s + .018, 5.95, 7.35, 0xdfe4df, .03); for (let y = 6.15; y < 7.3; y += .2) m.pano(13.5, 14.9, y, y + .018, 0xdfe4df, .03); m.marco(13.95, 14.4, 6.4, 6.85, .05, granate, .04, true) })
    m.ventana(15.3, 16.35, 5.95, 7.3, granate, { hojas: 2, cuadros: 2 }); m.ventana(18.1, 19.8, h + .95, h + 2.15, granate, { hojas: 3 }); horizontales(m, 18.1, 19.8, h + .95, h + 2.15, granate)
    m.ventana(17.9, 20.7, 5.9, 7.25, granate, { hojas: 4 }); m.caja(17.6, 21.4, 5.35, 5.5, 0, 1.05, 0xdedbd2); m.baranda(17.6, 21.4, 5.5, 1, .85, 0xcfd2cf); m.fino(() => m.pano(17.7, 21.3, 5.55, 6.15, 0xd9d8d0, .98))
    m.base(() => m.caja(16.5, 17.75, h, 9.1, 0, .4, laja)); m.en(.4, (c) => { c.laja(16.5, 17.75, h, 9.05, laja, 0x5e4d3b, .01); c.pano(16.85, 17.45, 4.6, 5.4, 0xe9e7df, .02) }); m.caja(16.35, 17.9, 9.05, 9.2, -.2, .55, 0x6d5644)
  })
  // Cubierta tendida en ele, de alero blanco y canto granate.
  e.base(() => {
    cuatroAguas(g, e.X(10.5), e.X(21.4), F, fondo, y1, 1.05, 0x9a6a58, .7); e.cara([[10, y1, .5], [13.6, y1, .5], [13.6, y1 + .75, F - 1.6], [10, y1 + .75, F - 1.6]], 0x9a6a58); e.cara([[13.6, y1, .5], [13.6, y1, F], [13.6, y1 + .75, F - 1.6], [13.6, y1 + .75, F - 1.6]], blanco)
    for (const [a, b, d0, d1] of [[10, 13.6, F, .5], [10, 22.1, fondo - .6, F + .7]]) { e.caja(a, b, y1 - .1, y1, d0, d1, 0xdedbd2); e.caja(a, b, y1 - .12, y1 + .05, d1, d1 + .06, 0x8a3a34) }
  })
  // Verja, pilares de laja, lona del instituto y mata colgante.
  e.en(-.2, (m) => { barrotes(m, 13.2, 16.5, h + .1, h + 1.15, granate, .02, .13); barrotes(m, 17.3, 19.4, h + .1, h + 1.15, granate, .02, .13) })
  for (const s of [16.85, 19.75]) { e.caja(s - .36, s + .36, h, h + 1.75, -.55, .02, laja); e.laja(s - .36, s + .36, h, h + 1.75, laja, 0x5e4d3b, .03); e.caja(s - .44, s + .44, h + 1.75, h + 1.88, -.62, .1, 0xc9bda6) }
  for (const [a, da, b, db] of [[20.1, .06, 21.15, .3], [21.15, .3, 21.75, .02]]) e.pliegue(a, da, b, db, (m) => {
    m.pano(a, b, h + .08, h + 2.2, 0x234f9a, 0); m.fino(() => { const w = b - a; m.pano(a, b, h + 1.85, h + 2.2, 0x2f7fb5, .006); for (let k = 0; k < 9; k++) m.pano(a + w * .08, a + w * (.34 + .16 * ((k * 5) % 3) / 2), h + .35 + k * .15, h + .4 + k * .15, 0xe8d25a, .008); m.pano(a + w * .62, a + w * .82, h + .25, h + 1.15, 0x24384f, .008); m.pano(a + w * .58, a + w * .86, h + 1.1, h + 1.55, 0x5f9f5c, .009); g.ring(m.X(a + w * .72), h + 1.68, .012, 0, 0, .1, 0xb98464, 10) })
  })
  e.fino(() => { e.texto('NIVEL TÉCNICO', 20.15, 21.2, h + 2.02, .15, 0xf0e27a, .32) })
  e.base(() => colgante(g, e.X(18.2), h + .12, .02, .7, 1.1)); gabinete(e, 21.1, 1.75)
  // Pilar blanco, puerta granate y óvalo del instituto al fondo.
  e.caja(21.7, 22.1, 0, 4.2, -.4, .04, 0xeeece6); e.caja(21.6, 22.2, 4.2, 4.32, -.5, .12, 0xd9cdb8); e.caja(22.1, 23, 3.1, 3.3, -.3, 0, 0xe2dcc8); e.pano(22.15, 22.95, .1, 1.1, 0x9a2f34, -.1); barrotes(e, 22.15, 22.95, 1.1, 2.6, granate, -.1, .13); e.caja(22.1, 23, 0, 7.2, fondo, -6, 0xb59c7c)
  e.en(-3.2, (m) => { m.fino(() => { const x = m.X(22.3); for (const [r, c, q] of [[.92, 0x2f7f5c, 0], [.84, 0xf0efe8, .01], [.5, 0xe0a23c, .02]]) g.ring(x, 4.4, -3.2 + q, 0, 0, r, c, 24); m.texto('INSTITUTO', 21.6, 23, 4.98, .16, 0x2f5f4c, .04); m.texto('COMERCIAL', 21.6, 23, 3.8, .16, 0x2f5f4c, .04) }) })
})
// Casa rosa retirada tras la cerca de piedra y barrotes blancos de madera.
const rosaMgS = medido(23, 34.5, (e) => {
  const rosa = 0xdba09a, piedra = 0xa1937e, junta = 0x7d7262, blanco = 0xdedbd2, F = -3, fondo = -10.5, y1 = 7.4, { g } = e
  e.caja(23.6, 32, 0, y1, fondo, F, rosa)
  e.en(F, (m) => {
    m.trama(23.6, 32, .1, y1, 0xe3b1ab, 'estuco', 2.4, 2.4, .012); m.pano(31.1, 32, .1, y1, 0xc2b299, .02); m.fino(() => { for (let y = .3; y < y1; y += .28) m.pano(31.1, 32, y, y + .03, 0x8f806a, .026) })
    m.puerta(24.6, 25.7, 2.6, 0xe6e3d8, { y0: .3, hojas: 2 }); m.ventana(26, 27.4, 1.3, 2.7, blanco, { hojas: 3, cuadros: 3 }); m.ventana(25.2, 26.8, 5.1, 6.5, blanco, { hojas: 3, tile: 'cortina' }); m.puerta(27.1, 27.9, 6.6, 0xd9d5c8, { y0: 4.6, hojas: 1 })
    m.ventana(28.9, 30.9, 4.9, 6.1, blanco, { hojas: 4, tile: 'cortina' }); m.ventana(29, 30.4, 2.3, 3.5, blanco, { hojas: 3, cuadros: 3 }); barrotes(m, 29, 30.4, 2.3, 3.5, blanco, .13, .2)
    m.caja(23.4, 28.2, 4.3, 4.5, 0, 1.6, 0xd9cdb8); m.baranda(23.4, 28.2, 4.5, 1.55, .85, 0xb9bcb8); for (const s of [28.35, 24.1]) m.caja(s - .06, s + .06, .3, y1, 0, .14, 0x8a3a34)
    m.caja(27.65, 27.95, .2, 4.3, 1.2, 1.5, 0xe3dccb)
  })
  e.base(() => { cuatroAguas(g, e.X(23.6), e.X(32), F, fondo, y1, 1.2, 0x9b5a48, .55); e.caja(23.1, 32.5, y1 - .16, y1, fondo - .4, F + .45, 0x8a3a34) })
  // Cerca, puerta de reja con óvalo y cochera de terraza.
  e.cara([[23, .06, 0], [30.6, .06, 0], [30.6, .06, F], [23, .06, F]], 0x8f8878)
  for (const [a, b] of [[23, 26.9], [28.6, 30.5]]) { e.caja(a, b, 0, 1.75, -.32, 0, piedra); e.laja(a, b, .02, 1.75, piedra, junta, .01) }
  for (const s of [23.25, 26.75, 28.75, 30.35]) { e.caja(s - .25, s + .25, 0, 3.2, -.36, .04, piedra); e.laja(s - .25, s + .25, .02, 3.2, piedra, junta, .05); e.caja(s - .32, s + .32, 3.2, 3.32, -.42, .1, 0xbcb09a) }
  e.fino(() => { for (const [a, b] of [[23.55, 26.5], [29, 30.1]]) { for (let s = a; s < b; s += .3) e.pano(s, s + .11, 1.75, 3.05, 0xe4dfcf, -.08); for (const y of [2, 2.75]) e.pano(a, b, y, y + .07, 0xd2ccba, -.09) } })
  e.pano(27.05, 28.45, .1, 2.35, 0x6d2a2c, -.12); e.fino(() => { for (let s = 27.12; s < 28.4; s += .13) e.pano(s, s + .025, .1, 2.4, 0x3f1a1c, -.1); g.ring(e.X(27.75), 2.05, -.06, .2, .2, .1, 0x8f8878, 18); g.ring(e.X(27.75), 2.05, -.055, 0, 0, .22, 0xb9d0d6, 18) })
  e.caja(30.6, 34.5, 0, 3.5, -7, 0, 0xb5a78f); e.laja(30.6, 31, .02, 3.1, piedra, junta, .015); e.laja(34.05, 34.5, .02, 3.1, piedra, junta, .015); e.pano(30.6, 34.5, 3, 3.5, 0x9a9184, .012); tableros(e, 31.1, 33.95, .1, 2.95, 0x7a332f, 4); calvas(e, 31.1, 33.95, .2, 2.8, 26, 0xb9a392)
  e.caja(30.5, 34.55, 3.5, 3.62, -7, .12, 0xc4bcad); e.caja(30.6, 34.5, 3.62, 4.5, -.25, 0, 0xd5cdbd); e.pano(31.3, 33.9, 3.75, 4.32, 0x9a968c, .012); gabinete(e, 30.1, .8); e.medidor(28.72, 1.6, .1)
})
const portonRojoMgS = medido(34.5, 38.5, (e) => {
  const rojo = 0x9c2f33
  e.pano(36.6, 38.5, .02, .7, 0xd9cdb0); e.pano(34.9, 36.5, .1, 3, rojo, .02); e.fino(() => { for (let s = 34.95; s < 36.5; s += .1) e.pano(s, s + .04, .1, 3, tinte(rojo, .72), .03) }); e.puerta(37.4, 38.35, 2.95, rojo, { y0: .7, hojas: 1 }); gradas(e, 37.2, 38.5, 2, .68, 0xa39c8e)
  e.medidor(37, 1.95, .08); gabinete(e, 36.85, 1.05); e.garaje(35.2, 2.1, .05, .42); e.fino(() => { for (const s of [35, 36.3, 37.7]) e.caja(s, s + .14, 3.95, 4.1, 0, .22, 0x5a3a30) }); e.tejado({ tipo: 'chapa', sube: .8, vuelo: .3, color: 0xa9a39a }); calvas(e, 34.6, 38.4, .1, 1, 10, 0xc9b59a)
})
// Casa naranja de tres plantas sobre zócalo de sillares de junta blanca.
const naranja = 0xd9812f, marco = 0x2f2724, teja = 0x7d4a36
const bajoNaranja = (e, a, b) => { e.pano(a, b, 0, 3.75, 0xe2e3e2); sillares(e, a, b, .05, 1.2); e.pano(a, b, 3.75, 8.68, naranja); e.trama(a, b, 3.75, 8.68, 0xe2914a, 'estuco', 2.4, 2.4, .014); e.caja(a, b, 3.68, 3.82, 0, .08, teja) }
const naranjaSurMgS = medido(38.5, 42.1, (e) => {
  bajoNaranja(e, 38.5, 42.1); e.pano(38.55, 38.75, 3.8, 8.68, teja, .022); e.pano(41.65, 41.85, 3.8, 8.68, teja, .022)
  e.ventana(39.3, 41.1, 1.8, 3.15, marco, { hojas: 3, tile: 'cortina' }); barrotes(e, 39.3, 41.1, 1.75, 3.2, 0x3a3230); for (const y of [4.75, 7]) { e.ventana(39.2, 41, y, y + 1.15, marco, { hojas: 4, tile: 'cortina' }); peana(e, 39.2, 41, y, teja) }
  e.caja(38.5, 42.1, 8.68, 8.82, -.4, .14, teja)
})
const naranjaMgS = medido(1, 11, (e) => {
  bajoNaranja(e, 1, 11); e.tubo(1.15, 1, 8.6, 0x3a302d, .16)
  // Cuerpo blanco volado, con frente apiñonado y dos paños quebrados.
  const blanco = 0xe9e7df, a = 1.5, b = 6, d = .95, y0 = 3.8, y1 = 8, m = 3.1
  e.cara([[a, y0, 0], [m, y0, d], [b - .4, y0, d], [b, y0, 0]], tinte(blanco, .7)); e.pliegue(a, 0, m, d, (q) => q.pano(a, m, y0, y1, tinte(blanco, .95), 0)); e.pliegue(b - .4, d, b, 0, (q) => q.pano(b - .4, b, y0, y1, tinte(blanco, .9), 0)); e.en(d, (q) => { q.pano(m, b - .4, y0, y1, blanco, 0); q.ventana(m + .1, m + .85, 6.3, 7.5, marco, { hojas: 1 }) })
  e.cara([[m, y1, d], [b - .4, y1, d], [m + .7, 9.4, d], [m + .7, 9.4, d]], blanco); for (const [p, q] of [[a - .1, m + .7], [b + .15, m + .7]]) e.cara([[p, y1 - .06, d + .2], [q, 9.46, d + .2], [q, 9.46, -1.5], [p, y1 - .06, -1.5]], teja)
  e.ventana(2.2, 3, 1.8, 3.15, marco, { hojas: 1 }); barrotes(e, 2.2, 3, 1.75, 3.2, 0x3a3230); e.puerta(4.4, 5.4, 2.75, 0x3d2c26, { y0: .3, hojas: 1 }); gradas(e, 4.2, 5.7, 2, .3, 0x3f3a38); e.numero(4.9, 2.9, '877')
  tableros(e, 6.3, 9.3, .1, 2.9, 0x3d2c26, 4); e.fino(() => { for (let k = 0; k < 4; k++) { const x = e.X(6.68 + k * .75); e.g.ring(x, 2.5, .07, 0, 0, .13, 0xb9c6c8, 14); e.g.ring(x, 2.5, .075, .12, .12, .025, 0x241b18, 14) } })
  e.ventana(6.2, 9.4, 5.5, 6.75, marco, { hojas: 6, tile: 'cortina' }); peana(e, 6.2, 9.4, 5.5, teja); e.ventana(6.9, 9, 7.45, 8.4, marco, { hojas: 4 }); for (const s of [9.95, 10.35]) e.medidor(s, 1.6, .09); gabinete(e, 10.45, .8); e.caja(1, 11, 8.68, 8.82, -.4, .14, teja)
  e.derecha(11, 8, 0, (q) => { q.trama(0, 8, 4.4, 8.7, 0xf6efe6, 'ladrillo', 2.3, 2.1, .015) })
})
// Casa vieja de cal desprendida, con dos puertas de tablas.
const desconchadaMgS = medido(11, 17, (e) => {
  const cal = 0xcddad4, tierra = 0x9a8468
  e.cara([[11.05, .7, .012], [16.3, .75, .012], [16.1, 3.75, .012], [11.05, 3.8, .012]], cal); e.pano(11, 16.2, 3.8, 4.2, 0xa9cbb9); for (const y of [3.72, 4.28]) e.caja(11, 16.6, y, y + .12, 0, .14, 0xb08466); calvas(e, 11, 16.6, .5, 1.1, 40, tierra); calvas(e, 11, 16.5, 2.4, 3.7, 22, 0xb5a58a); e.laja(11, 17, .02, .6, 0x94836c, 0x7a6c58, .02); calvas(e, 16.1, 17, .6, 4.2, 40, tinte(tierra, .8))
  e.pano(12.6, 13.9, .3, 2.6, 0x9fb0a4, .02); e.vano('tablas', 12.8, 13.7, .3, 2.45, 0xa3b09c, { hojas: 2 }); e.pano(14.95, 16.35, .3, 2.65, 0xa6b8ad, .02); e.vano('tablas', 15.1, 16.2, .3, 2.55, 0x6d4f3c, { hojas: 2 }); gabinete(e, 14.5, .7); e.garabato(13.9, 14.8, 1.55, 0x5b6664)
  e.tejado({ tipo: 'chapa', sube: .8, vuelo: .1, color: 0x9a8a7e })
})
const verdeMgS = medido(17, 22.6, (e) => {
  const botella = 0x1f6a5a, menta = 0xaed8c2, roja = 0x7a3a34, v = .75
  e.pano(17, 22.6, 0, 3.2, botella); e.pano(17, 22.6, .02, .45, 0x2a2f2e, .014); e.caja(17, 22.6, 3.2, 8.5, 0, v, menta); e.pano(17, 22.6, 3.2, 3.32, tinte(menta, .8), v + .01)
  e.en(v, (m) => { m.trama(17, 22.6, 3.3, 8.5, 0xb9dfcb, 'estuco', 2.4, 2.4, .012); for (const y of [4.55, 7.05]) for (const [a, b] of [[17.7, 19.6], [20.3, 22]]) { m.ventana(a, b, y, y + 1.35, roja, { hojas: 4, tile: 'cortina' }); peana(m, a, b, y, tinte(menta, .85), .1) } m.caja(16.9, 22.7, 8.5, 8.64, -.4, .15, tinte(menta, .8)); for (const s of [17.12, 22.45]) m.caja(s - .06, s + .06, 3.5, 8.5, 0, .12, roja) })
  for (const s of [17.15, 22.42]) { e.tubo(s, .3, 3, roja, .14) }
  e.puerta(17.75, 18.75, 2.75, 0x33241f, { y0: .32, hojas: 2, montante: .4 }); gradas(e, 17.6, 18.95, 2, .32, 0x8a5a58); e.ventana(19, 19.65, 1.65, 2.75, 0x8a5a4a, { hojas: 1 }); barrotes(e, 19, 19.65, 1.65, 2.75, 0xc9c5ba, .13, .16); gabinete(e, 20.1, 1.1, 0x5c3a34)
  e.tienda(20.55, 22, 2.55, 0x9aa0a0, 'cristal', .48); e.caja(20.5, 22.05, 2.55, 2.95, 0, .16, 0xc2c6c4); gradas(e, 20.2, 22.4, 3, .48, 0x8fa39b)
})
const rugosaMgS = medido(0, 4, (e) => {
  e.trama(0, 4, .3, 4.2, 0xb3a48e, 'estuco', 1.6, 1.6, .012); e.pano(0, 4, 3.3, 3.37, 0x8a6a58, .03); e.zocalo(.45, 0x9a907f, 'piedra', 0, 4); e.ventana(1.5, 2.45, 1.45, 2.5, 0xdedbd2, { hojas: 2, tile: 'cortina' }); horizontales(e, 1.5, 2.45, 1.45, 2.5, 0xe9e5da); peana(e, 1.5, 2.45, 1.45, 0x9a907f, .1)
  e.pano(3.75, 3.95, 1, 3.2, 0xd3cdbf, .02); e.caja(3.7, 3.98, 1.8, 2.05, 0, .1, 0xc9a24a); gabinete(e, 3.6, .85); e.tejado({ tipo: 'chapa', sube: 1.1, vuelo: .12, color: 0x8f8478 })
})
const calaminaMgS = medido(4, 7, (e) => {
  const zinc = 0xaab0b0
  e.caja(4, 7, 0, 3.1, -.35, 0, 0xa3947f); e.pano(4.1, 6.95, 2.45, 2.95, 0x9d968a, .02); for (const s of [4.22, 6.78]) { e.zocalo(2.4, 0xa3947f, 'mamposteria', s - .22, s + .22) }
  e.pano(4.45, 6.6, .1, 2.42, zinc, .02); e.fino(() => { for (let s = 4.5; s < 6.6; s += .1) e.pano(s, s + .045, .1, 2.42, tinte(zinc, .74), .03); e.pano(5.5, 5.54, .1, 2.42, 0x4f5455, .036); e.marco(5.62, 6.15, .15, 1.35, .025, 0x6d7374, .036); e.pano(5.35, 5.65, 2.62, 2.8, 0x4a4436, .03) }); e.fino(() => { for (let s = 4.05; s < 7; s += .26) e.caja(s, s + .22, 3.1, 3.22, -.3, .05, 0xa9705a) })
})
// Edificio de dos plantas con zócalo alto de cerámica granate.
const ceramicaMgS = medido(7, 18, (e) => {
  const crema = 0xdccda6, cer = 0x7d4a40, madera = 0x3b2c26, linea = 0x8a5a48
  e.pano(7, 18, 0, 2.65, cer); e.fino(() => { for (let y = .3; y < 2.6; y += .3) e.pano(7, 18, y, y + .018, tinte(cer, 1.35), .02); for (let s = 7.35; s < 18; s += .35) e.pano(s, s + .018, .02, 2.6, tinte(cer, 1.3), .02); for (let k = 0; k < 40; k++) { const s = 7 + Math.floor(e.g.r() * 31) * .35, y = Math.floor(e.g.r() * 8) * .3; e.pano(s + .02, s + .34, y + .02, y + .28, tinte(cer, .8 + .4 * e.g.r()), .018) } })
  e.pano(7, 18, 2.65, 2.78, 0xf0ece0, .02); e.pano(7, 18, 2.8, 3.75, crema, .014); e.caja(7, 18, 3.75, 3.88, 0, .1, linea); e.caja(7, 18, 6.4, 6.58, -.3, .16, linea)
  for (const [a, b] of [[7.6, 9.4], [9.9, 11.9]]) { e.ventana(a, b, 1.35, 2.35, madera, { hojas: 3 }); barrotes(e, a, b, 1.3, 2.4, 0x2b2523) } e.puerta(12.9, 14.1, 2.6, madera, { hojas: 2 }); tableros(e, 15.7, 17.8, .1, 2.6, 0x4b3227, 4)
  for (const [a, b] of [[7.9, 9.4], [9.9, 11.4], [12.7, 14.6], [15, 16.2], [16.6, 17.8]]) { e.ventana(a, b, 4.2, 5.3, madera, { hojas: 3 }); peana(e, a, b, 4.2, tinte(crema, .9), .1) }
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .05, color: 0xa79c90 }); calvas(e, 7.2, 17.8, 5.6, 6.3, 10, 0xc7b48c)
})
// Casona antigua: dos balcones de forja, portada y muro alto al costado.
const casonaMgS = medido(18, 29, (e) => {
  const muro = 0xd2c9b8, sillar = 0xa09480
  e.trama(18, 29, .3, 5.5, 0xd9d0bf, 'estuco', 2.6, 2.6, .012); e.caja(18, 23.4, 5.4, 6.9, -7.5, 0, muro); e.trama(18, 23.4, 5.4, 6.9, 0xd9d0bf, 'estuco', 2.6, 2.6, .013); e.caja(18, 29, 4, 4.1, 0, .09, 0xbfb5a2)
  for (const [a, b] of [[18.35, 19.75], [21.1, 22.5]]) { const m = (a + b) / 2; e.puerta(m - .42, m + .42, 5.75, granate, { y0: 3.72, hojas: 2, montante: .35 }); e.caja(m - .6, m + .6, 5.8, 5.95, 0, .12, 0xc4baa8); e.caja(a, b, 3.5, 3.66, 0, .78, 0x9a9184); for (const s of [a + .2, b - .2]) e.caja(s - .06, s + .06, 3.25, 3.5, 0, .5, 0x8a8275); e.baranda(a + .05, b - .05, 3.66, .72, .95, 0x5b3a34, true) }
  for (const [a, b, y] of [[18.75, 19.5, 2.55], [21.45, 22.3, 2.7]]) { e.puerta(a, b, y, granate, { hojas: 2, y0: .15 }); e.marco(a, b, .1, y, .14, 0xbdb3a0, .06) }
  e.laja(19.65, 21.3, .02, 1.25, sillar, 0x857b68, .03); e.caja(19.6, 21.35, 1.25, 1.35, 0, .1, 0xb5ab98); e.laja(22.45, 24.9, .02, .5, sillar, 0x857b68, .02)
  e.marco(25.05, 26.05, .3, 3.05, .22, 0xc7bda9, .06); e.vano('tablas', 25.05, 26.05, .3, 3.05, 0x73352f, { hojas: 1 }); e.caja(24.6, 26.5, 3.3, 3.5, 0, .2, 0xc7bda9); gradas(e, 24.9, 26.2, 2, .3, 0xa39c8e)
  gabinete(e, 28.6, .8); e.garabato(27, 27.8, 1.6, 0xd3a93a); e.garabato(20, 20.9, 1.6, 0xd3a93a); calvas(e, 18.2, 28.8, .3, 1.4, 18, 0xb2a690); calvas(e, 18.2, 28.8, 3, 5.3, 14, 0xbfb29b)
  // Cubierta vencida de la parte alta y tejas del muro.
  e.tejado({ tipo: 'chapa', sube: 1.1, vuelo: .55, color: 0x7d6a5c, fascia: [.22, 0x5d4a3c], parches: [[.1, .4, .1, .6, 0x94867a]] }, 6.9, 18, 23.4); e.tejado({ tipo: 'teja', sube: .9, vuelo: .08, color: 0xa57a62 }, 5.5, 23.4, 29)
})
const terracotaMgS = medido(29, 38.86, (e) => {
  const muro = 0xb05a42
  e.trama(29, 38.86, .8, 3.6, 0xbb6a52, 'estuco', 2.4, 2.4, .012); e.pano(29, 38.86, .02, .85, 0xd9cdb0, .016)
  for (const [a, b] of [[32.2, 33.2], [35.7, 36.7]]) { e.ventana(a, b, 1.6, 2.55, 0x8d857a, { hojas: 2 }); e.marco(a, b, 1.6, 2.55, .14, 0xe3d8b8, .05, true); horizontales(e, a, b, 1.6, 2.55, 0xeeece4) }
  gabinete(e, 29.45, .85); e.garabato(31.6, 33.2, 1.25, 0xc9853a); e.garabato(34, 34.7, 1.75, tinta); e.garabato(34.9, 37.4, 1.45, 0xd9d6cc); e.garabato(32.4, 33.8, .5, tinta); e.garabato(34.9, 37.4, .5, tinta); calvas(e, 29.2, 38.7, .1, .8, 14, 0xc2b28f)
  e.tejado({ tipo: 'chapa', sube: 1.3, vuelo: .35, color: 0x9c6a58, fascia: [.12, 0x5a3a30], parches: [[.1, .35, 0, 1, 0xa9a39a]] })
})
// Casa amarilla: bajo de cemento, faja de piedra irregular y planta de color.
const amarillaMgS = medido(2, 10.4, (e) => {
  const oro = 0xd3a04a, blanco = 0xeeece4, m = 10.4
  e.pano(2, m, 0, 1.35, 0xa8a297); mampuestos(e, 2, m, 1.35, 3.35, 0x8d7e6a, 0xe6e1d4, .012, .42); e.caja(2, m, 3.35, 3.55, 0, .1, blanco); e.pano(2, m, 3.55, 6.7, oro, .012); e.trama(2, m, 3.55, 6.7, 0xdcae5c, 'estuco', 2.4, 2.4, .014); e.caja(2, m, 6.6, 6.74, -.4, .12, blanco)
  for (const s of [3.4, 6.2, 9]) { e.ventana(s - .45, s + .45, 4.1, 5.9, 0x3a2f2b, { hojas: 2, cuadros: 3 }); e.marco(s - .45, s + .45, 4.1, 5.9, .2, blanco, .05, true); e.baranda(s - .5, s + .5, 4.1, .16, .55, granate) }
  e.marco(5.1, 7.3, .1, 2.3, .14, blanco, .05); tableros(e, 5.1, 7.3, .1, 2.3, granate, 3, .045); e.puerta(3, 3.95, 2.4, granate, { hojas: 1, y0: .15, d: .05 }); e.ventana(7.9, 8.75, 1.8, 2.7, 0x5a4a40, { hojas: 1, cuadros: 3, d: .05 }); e.marco(7.9, 8.75, 1.8, 2.7, .1, blanco, .05, true); horizontales(e, 7.9, 8.75, 1.8, 2.7, hueso); e.puerta(9.35, 10.15, 2.45, granate, { hojas: 1, y0: .15, d: .05 }); e.garabato(6, 7, 1.1, tinta)
  e.tejado({ tipo: 'chapa', sube: 1.1, vuelo: .12, color: 0xa9705a })
})
// Capilla blanca de dos naves apiñonadas tras un jardín en rampa.
const blancoIgl = 0xeeede8, rosado = 0xd9c5b8
function cercaIglesia(e, a, b, { puerta } = {}) {
  const n = Math.max(1, Math.round((b - a) / 3.2)), w = (b - a) / n
  for (let i = 0; i < n; i++) {
    const p = a + i * w, q = p + w
    if (puerta && puerta[0] < q - .2 && puerta[1] > p + .2) continue
    e.caja(p, q, 0, .75, -.3, 0, blancoIgl); e.caja(p, q, .75, .9, -.32, .05, rosado); barrotes(e, p + .3, q - .3, .9, 2.45, 0xf4f2ec, -.12, .13, .04)
  }
  for (let i = 0; i <= n; i++) { const s = a + i * w; if (puerta && s > puerta[0] + .3 && s < puerta[1] - .3) continue; e.caja(s - .24, s + .24, 0, 2.65, -.38, .05, blancoIgl); e.pano(s - .05, s + .05, .1, 2.6, rosado, .06); e.caja(s - .36, s + .36, 2.65, 2.78, -.5, .14, blancoIgl) }
}
// Césped en cuesta desde la verja hasta la fachada.
const cespedIgl = (e, a, b, y, d) => { e.cara([[a, .1, -.3], [b, .1, -.3], [b, y, d], [a, y, d]], 0x6f8a4a); e.base(() => cespedVivo(e.g, e.X(a), e.X(b), -.42, d, .1, 0x7a8a50, y)) }
const iglesiaMgS = medido(12.86, 26.13, (e) => {
  const F = -5.5, sube = .9
  cercaIglesia(e, 12.86, 20); cercaIglesia(e, 22.6, 26.13)
  for (const s of [20.1, 22.5]) e.caja(s - .22, s + .22, 0, 3.1, -.38, .05, blancoIgl); e.cara([[19.6, 3.35, .15], [20.2, 3.05, .15], [22.4, 3.05, .15], [23, 3.35, .15]], blancoIgl); e.caja(20, 22.6, 3.05, 3.2, -.35, .12, blancoIgl); for (const [p, q] of [[20.35, 20.85], [21.15, 21.4], [21.75, 22.25]]) e.pano(p, q, .1, 2.45, rosado, -.1); barrotes(e, 20.35, 22.25, .1, 2.5, 0xf4f2ec, -.12, .16, .03)
  // Jardín con peldaños hasta la entrada.
  cespedIgl(e, 12.86, 20, sube, F); cespedIgl(e, 22.4, 26.13, sube, F); for (let k = 0; k < 6; k++) e.caja(20.1, 22.4, .1 + k * .13, .23 + k * .13, F, -.6 - k * .8, k % 2 ? 0xc9beb0 : 0xd8cfc2)
  const nave = (a, b, y0, alto, d0, d1, cumbre) => {
    e.caja(a, b, 0, y0, d1, d0, blancoIgl); const m = cumbre ?? (a + b) / 2
    for (const d of [d0, d1]) e.cara([[a, y0, d], [b, y0, d], [m, y0 + alto, d], [m, y0 + alto, d]], blancoIgl)
    for (const [p, q] of [[a - .45, m], [b + .45, m]]) { const y = y0 - .45 * alto / Math.abs(m - (p < q ? a : b)); e.cara([[p, y + .1, d0 + .7], [q, y0 + alto + .1, d0 + .7], [q, y0 + alto + .1, d1], [p, y + .1, d1]], 0xa5684f); e.cara([[p, y - .18, d0 + .71], [q, y0 + alto - .18, d0 + .71], [q, y0 + alto + .14, d0 + .71], [p, y + .14, d0 + .71]], blancoIgl); e.cara([[p, y - .16, d0], [q, y0 + alto - .16, d0], [q, y0 + alto - .16, d0 + .69], [p, y - .16, d0 + .69]], 0xcfccc4) }
  }
  nave(12.9, 20.2, 3.9, 1.5, F, -19, 15.6); nave(21.6, 26.1, 3.4, 1.1, F - 2.5, -19)
  e.caja(20.2, 21.6, 0, 3.2, -14, F - 1.6, blancoIgl); e.caja(20, 21.8, 3.2, 3.36, -14, F - 1.2, 0xd8d5cc)
  e.en(F, (m) => {
    m.caja(15.15, 15.65, 0, 6.6, -.3, .55, 0xe2dcd4); m.pano(15.32, 15.48, .4, 6.4, 0xb5a59b, .56); m.caja(15.36, 15.44, 6.6, 9.2, .1, .18, 0x8a8f90)
    m.marco(16.6, 18.9, 2.35, 3.75, .1, rosado, .05, true); m.pano(16.7, 18.8, 2.45, 3.65, 0xe9e2d6, .03); m.fino(() => { m.texto('LA IGLESIA DE', 17, 18.5, 3.48, .11, 0x7d6f5f, .05); m.texto('JESUCRISTO', 16.9, 18.6, 3.25, .2, 0x7d6f5f, .05); m.texto('DE LOS SANTOS DE LOS', 16.9, 18.6, 3, .1, 0x7d6f5f, .05); m.texto('ÚLTIMOS DÍAS', 17, 18.5, 2.82, .11, 0x7d6f5f, .05) })
    for (const s of [12.6, 19.2]) m.caja(s, s + .3, 0, 3.9, 0, .5, blancoIgl)
  })
  e.en(F - 1.6, (m) => m.arco(20.3, 21.5, .95, 2.4, { marco: 0xf4f2ec, color: 0x4a555a })); e.en(F - 2.5, (m) => m.arco(22.6, 23.5, 1, 2.6, { marco: 0xf4f2ec, color: 0x4a555a }))
  for (const s of [22.7, 23.3]) e.caja(s - .04, s + .04, 0, 6.4, -2.1, -2.02, 0xe9e7e0)
})
// Arranque de la verja, junto a la casa amarilla.
const vergelMgS = medido(10.4, 12.86, (e) => { cercaIglesia(e, 10.5, 12.86); cespedIgl(e, 10.4, 12.86, .9, -5.5) })
// Extremo norte del jardín: ciprés recortado, portón de barrotes y medianera.
const iglesiaNorteMgS = medido(0, 12.8, (e) => {
  const { g } = e
  cercaIglesia(e, 0, 7.6); cespedIgl(e, 0, 7.6, .5, -12); e.cara([[7.6, .06, 0], [12.8, .06, 0], [12.8, .3, -16], [7.6, .3, -16]], 0xb9b4a8); e.base(() => cipresRedondo(g, e.X(5.2), -4.2, 4.3, 1.5))
  for (const [p, q] of [[7.95, 9], [10, 10.35], [11.4, 12.4]]) e.pano(p, q, .1, 2.35, rosado, -.1); barrotes(e, 7.95, 12.4, .1, 2.45, 0xf4f2ec, -.12, .2, .03); e.caja(12.4, 12.8, 0, 2.9, -.4, .05, blancoIgl); e.caja(12.5, 12.8, 0, 2.6, -16, -.4, blancoIgl); e.pano(6.1, 7, .1, .85, 0x2f2b24, .06); e.fino(() => { for (let k = 0; k < 5; k++) e.pano(6.14 + k * .175, 6.27 + k * .175, .14, .81, 0xd9a92f, .07) })
})

// --- Acera este, de norte a sur ----------------------------------------------------
// Chalé blanco de la esquina con jardín, verja sobre murete y dos pinos.
const verjaMgS = medido(0, 26.5, (e) => {
  const blanco = 0xe9e7e0, rosada = 0xb59c86, F = -3.6, fondo = -11.5, y1 = 6.1, oscuro = 0x40332d, { g } = e
  e.caja(5.2, 26.5, 0, y1, fondo, F, blanco); e.caja(5, 26.6, y1 - .06, y1 + .1, fondo - .1, F + .14, 0xa9604a); e.curva(5.2, F - 1.6, 1.6, 90, 180, 6, 0, y1, blanco)
  e.en(F, (m) => {
    m.trama(5.2, 26.5, .1, y1, 0xeeece5, 'estuco', 2.6, 2.6, .012)
    for (const s of [7.2, 10.8, 14.4, 18.2, 21.2, 25]) { m.ventana(s - .85, s + .85, 1.2, 2.45, 0x6b3a34, { hojas: 3, cuadros: 2 }); barrotes(m, s - .85, s + .85, 1.2, 2.45, 0x7d3a38, .13, .2); m.ventana(s - .7, s + .7, 3.95, 5.15, oscuro, { hojas: 2, cuadros: 2 }); peana(m, s - .7, s + .7, 3.95, 0xd3cfc3, .12) }
    m.caja(22.7, 23.7, 0, 7.4, 0, .5, 0xb7a58e); m.caja(22.55, 23.85, 7.4, 7.55, -.15, .65, 0xa9604a); m.en(.5, (c) => c.fino(() => { for (let y = .35; y < 7.3; y += .36) c.pano(22.7, 23.7, y, y + .025, 0x857562, .01) })); m.puerta(12.1, 13.1, 2.5, 0x5a3a30, { hojas: 1, y0: .3 })
    calvas(m, 5.4, 26.4, 5.2, 6, 8, 0xb9896c)
  })
  e.cara([[0, .07, 0], [26.5, .07, 0], [26.5, .07, F], [0, .07, F]], 0x7d7a58); e.cara([[0, .06, F], [5.2, .06, F], [5.2, .06, fondo], [0, .06, fondo]], 0x7d7a58)
  // Murete, pilares de cantería con remate en pirámide y reja.
  e.caja(0, 26.5, 0, .75, -.32, 0, 0xa9977f); e.zocalo(.72, 0xa9977f, 'mamposteria', 0, 26.5)
  for (let s = .25; s < 26.5; s += 3.25) { const c = s > 3 && s < 4 ? 0x6fa79a : rosada; e.caja(s - .27, s + .27, 0, 2.15, -.42, .05, c); e.caja(s - .35, s + .35, 2.15, 2.27, -.5, .13, tinte(rosada, .9)); for (const [p, q] of [[-.3, .3], [.3, -.3]]) e.cara([[s + p, 2.27, .08], [s + p, 2.27, -.45], [s, 2.55, -.18], [s, 2.55, -.18]], tinte(rosada, .85 + .1 * (p > 0))); e.cara([[s - .3, 2.27, .08], [s + .3, 2.27, .08], [s, 2.55, -.18], [s, 2.55, -.18]], rosada) }
  for (let s = .52; s < 26; s += 3.25) barrotes(e, s, Math.min(26.5, s + 2.71), .75, 1.95, 0x7d3a38, -.14, .15)
  e.base(() => cipresRedondo(g, e.X(3), -5.2, 9.5, 1.9)); mata(g, e.detalle, e.X(8.4), .1, -1.6, .9, 1.7, 0x5f7048); mata(g, e.detalle, e.X(19.4), .1, -1.7, .8, 1.5, 0x66754c)
})
const azulesMgS = medido(26.5, 33.3, (e) => {
  const azul = 0x4d6f9c, ladrillo = 0xb98468
  e.trama(26.5, 33.3, .1, 6.9, 0xece9e1, 'estuco', 2.6, 2.6, .012); e.trama(26.7, 31.4, 6.05, 6.8, 0xf2e6da, 'ladrillo', 2.3, 2.1, .02); calvas(e, 26.6, 33.2, 5.3, 6.6, 34, ladrillo); calvas(e, 26.6, 33.2, .1, 1.1, 26, 0xb5ab98); e.caja(26.5, 33.3, 6.8, 6.98, -.35, .14, 0xa9604a)
  e.puerta(27.2, 28.25, 2.8, 0x73302f, { hojas: 1, y0: .12, montante: .4 }); e.caja(27, 28.8, 3, 3.14, 0, .75, 0xcfcabe)
  for (const [a, b] of [[29.4, 30.3], [31.3, 32.3]]) { e.ventana(a, b, 1.55, 2.85, azul, { hojas: 2, cuadros: 3 }); barrotes(e, a, b, 1.5, 2.9, 0xd9d6cc, .14, .17); peana(e, a, b, 1.55, 0xcfcabe, .12); e.ventana(a + .05, b + .05, 4.35, 5.65, 0x4a372e, { hojas: 2, cuadros: 2 }); peana(e, a + .05, b + .05, 4.35, 0xcfcabe, .1) }
  gabinete(e, 28.9, 1.8)
})
const arcoMgS = medido(33.3, 40.5, (e) => {
  e.trama(33.3, 40.5, .1, 3, 0xe4e1d8, 'estuco', 2.4, 2.4, .012); e.trama(33.3, 40.5, 3, 3.95, 0xf0e2d6, 'ladrillo', 2.3, 2.1, .016); calvas(e, 33.4, 40.4, 2.8, 3.5, 34, 0xe4e1d8); calvas(e, 33.4, 40.4, .1, .9, 30, 0xafa592); e.caja(33.3, 40.5, 3.92, 4.04, -.4, .08, 0x9c6a54)
  e.arco(33.75, 34.75, .1, 2.45, { marco: 0xb9ad9b, color: 0x73302f }); e.puerta(33.75, 34.75, 2, 0x73302f, { hojas: 1 }); e.ventana(36, 37, 1.35, 2.65, 0x4a372e, { hojas: 2, cuadros: 2 }); e.marco(36, 37, 1.35, 2.65, .1, 0xc2b9a8, .05, true); e.pano(37.75, 40.45, .1, 2.85, 0x9a9184, .014); e.vano('tablas', 38, 40.3, .1, 2.6, 0x7a6a58, { hojas: 2 }); e.garabato(35, 35.7, 1.4, tinta)
})
// Portón pardo bajo un balcón con toldo amarillo.
const toldoMgS = medido(40.5, 44.64, (e) => {
  const blanco = 0xe9e7e0, pardo = 0x5a3f33
  e.trama(40.5, 44.64, .1, 5.9, 0xeeece5, 'estuco', 2.4, 2.4, .012); e.caja(40.5, 44.64, 5.75, 5.95, -.35, .16, 0xa9604a); e.zocalo(1.5, 0xa9987f, 'mamposteria', 43.4, 44.64); e.pano(41.05, 43.15, .1, 3.05, 0xcfcabe, .012); e.pano(41.2, 43, 2.4, 3, 0x7d9a92, .024); tableros(e, 41.2, 43, .1, 2.4, pardo, 2); e.fino(() => { for (const s of [41.5, 42.4]) { e.pano(s, s + .36, 1.2, 2, 0x2b2f30, .06); for (let k = 0; k < 4; k++) e.g.ring(e.X(s + .18), 1.3 + k * .2, .07, .07, .07, .015, 0xc9cfcd, 8) } })
  e.caja(41, 43.5, 3.3, 3.46, 0, .85, 0xa9604a); e.baranda(41, 43.5, 3.46, .8, .85, 0xe3e6e4); e.puerta(41.7, 42.75, 5.4, 0x5a3f33, { y0: 3.48, hojas: 2, montante: .35 }); e.cara([[41.4, 5.7, .02], [43.2, 5.7, .02], [43.2, 5.4, .95], [41.4, 5.4, .95]], 0xe0aa3c); e.caja(41.4, 43.2, 5.24, 5.42, .92, .96, 0xd39a2f); e.tubo(40.75, .3, 5.6, 0xd6d3ca)
})
// Casa blanca de esquina curva: pilastra de sillar, balcón y rejas labradas.
const curvaMgS = medido(1.7, 13.5, (e) => {
  const oscuro = 0x40302a, roja = 0x8a4038, sillar = 0xb3a48c
  e.trama(1.7, 13.5, 1.4, 6.6, 0xf0eee8, 'estuco', 2.6, 2.6, .012); e.zocalo(1.45, sillar, 'mamposteria', 1.7, 12.6); e.caja(1.7, 13.5, 6.5, 6.7, -.35, .16, 0xa9604a)
  e.puerta(2.1, 3.15, 2.55, oscuro, { hojas: 2 }); e.fino(() => { for (const s of [2.2, 2.72]) for (let k = 0; k < 3; k++) e.pano(s + k * .11, s + .05 + k * .11, 1.5, 2.3, 0x9fb0b0, .09) }); e.pano(2.5, 3.8, 4.5, 5.9, 0x9db3b0, .02); e.fino(() => { for (let s = 2.7; s < 3.8; s += .2) e.pano(s, s + .025, 4.5, 5.9, 0xe7ebe6, .03); for (let y = 4.7; y < 5.9; y += .2) e.pano(2.5, 3.8, y, y + .025, 0xe7ebe6, .031) }); peana(e, 2.5, 3.8, 4.5, roja)
  e.caja(3.6, 4.35, 1.75, 2.1, 0, .16, 0x4a4d4e); gabinete(e, 3.95, .85, 0x2f3230)
  e.caja(6.35, 7.15, 0, 7.3, -.3, .45, sillar); e.en(.45, (m) => m.fino(() => { for (let y = .36; y < 7.2; y += .36) { m.pano(6.35, 7.15, y, y + .025, 0x857562, .01); m.pano(6.55 + .3 * (Math.round(y / .36) % 2), 6.58 + .3 * (Math.round(y / .36) % 2), y, y + .36, 0x857562, .01) } })); e.caja(6.25, 7.25, 7.3, 7.44, -.4, .55, 0xa9604a)
  e.caja(4.6, 8.7, 3.2, 3.36, 0, .85, roja); e.caja(4.6, 8.7, 5.85, 6, 0, .75, roja); e.fino(() => { for (const y of [3.65, 3.95, 4.25]) { e.caja(4.6, 8.7, y, y + .05, .8, .85, 0xe9ebe8); for (const s of [4.6, 8.65]) e.caja(s, s + .05, y, y + .05, 0, .85, 0xe9ebe8) } for (const s of [4.6, 5.7, 7.6, 8.65]) e.caja(s, s + .05, 3.36, 4.3, .8, .85, 0xe9ebe8) })
  for (const [a, b] of [[4.95, 6.05], [7.45, 8.45]]) { e.puerta(a, b, 5.7, oscuro, { y0: 3.38, hojas: 2, montante: .5 }); e.ventana(a, b + .1, 1.55, 2.8, oscuro, { hojas: 2 }); rejaLabrada(e, a, b + .1, 1.5, 2.85, 0x3a2b2a, .16); peana(e, a, b + .1, 1.55, roja) }
  e.ventana(9.4, 12, 1.5, 3, oscuro, { hojas: 4, tile: 'cortina' }); rejaLabrada(e, 9.4, 12, 1.45, 3.05, 0x3a2b2a, .16); peana(e, 9.3, 12.1, 1.5, roja, .22); e.ventana(9.6, 12, 4.35, 5.8, oscuro, { hojas: 4, cuadros: 3, tile: 'cortina' }); peana(e, 9.5, 12.1, 4.35, roja, .2)
  e.tubo(13.35, .2, 6.6, 0x6b332f, .16); calvas(e, 12.4, 13.4, 1.4, 6.2, 34, 0xb9b3a4); calvas(e, 8, 13.3, 5.9, 6.5, 14, 0xb98468); e.garabato(8.4, 9.2, 1.15, tinta)
})
// Casa larga de ladrillo crema sobre azulejo blanco, con ventanales de aluminio.
const cremaMgS = (g, detalle) => medido(...g.p.tramoJunin, (e) => {
  const [a, b] = g.p.tramoJunin, crema = 0xdcc592, azulejo = 0xdfe5e6, alu = 0xe6e8e4, pil = 0xc79f55
  const dentro = (p, q, f) => { const s = Math.max(a, p), t = Math.min(b, q); if (t - s > .5) f(s, t) }
  e.pano(a, b, 0, 2.6, azulejo); e.fino(() => { for (let s = Math.ceil(a / .42) * .42; s < b; s += .42) e.pano(s, s + .016, .02, 2.6, 0xb9c4c6, .02); for (let y = .42; y < 2.6; y += .42) e.pano(a, b, y, y + .016, 0xb9c4c6, .02); for (let s = a + .1; s < b - .3; s += .3) e.pano(s, s + .14, 2.02, 2.12, 0x8f9d74, .024) })
  e.caja(a, b, 2.6, 6, 0, .22, crema); e.en(.22, (m) => {
    m.pano(a, b, 2.6, 6, 0xeadfbc, .01); m.fino(() => { for (let j = 0, y = 2.66; y < 5.9; y += .3, j++) for (let s = Math.floor(a / .62) * .62 - (j % 2) * .31; s < b; s += .62) { const p = Math.max(a, s + .02), q = Math.min(b, s + .6); if (q - p > .08) m.pano(p, q, y, Math.min(5.95, y + .27), tinte(crema, .93 + .14 * g.r()), .016) } })
    for (const [p, q, n] of [[-8.6, -6.4, 3], [-5.6, -.4, 7], [.7, 6.7, 7]]) dentro(p, q, (s, t) => { m.ventana(s, t, 3.75, 5.35, alu, { hojas: n, tile: 'cortina' }); peana(m, s, t, 3.75, alu, .1) })
  })
  dentro(-8.3, -5.9, (s, t) => { e.ventana(s, t, 1.1, 2.3, 0x4a4038, { hojas: 3 }); barrotes(e, s, t, 1.05, 2.35, 0x33302c, .15, .16) }); dentro(2.2, 5.2, (s, t) => { e.ventana(s, t, .95, 2.4, 0x4a4038, { hojas: 4 }); barrotes(e, s, t, .9, 2.45, 0x33302c, .15, .16) }); dentro(-3.6, -1.2, (s, t) => { e.ventana(s, t, 1.1, 2.3, 0x4a4038, { hojas: 3 }); barrotes(e, s, t, 1.05, 2.35, 0x33302c, .15, .16) })
  if (a >= 0) { e.puerta(.45, 1.65, 2.45, pil, { hojas: 1, montante: .35 }); e.caja(.05, .25, 0, 6, 0, .34, 0xc9a866) } else e.tubo(a + .15, .2, 5.8, 0xb9b0a0, .3)
  e.cara([[a, 6.3, -1], [b, 6.3, -1], [b, 5.85, .75], [a, 5.85, .75]], 0xe4e2da); e.caja(a, b, 5.72, 5.9, .68, .76, 0xf0efe8); e.tejado({ tipo: 'chapa', sube: 1, vuelo: 0, color: 0xc2c4c0 })
})(g, detalle)
const portonRejaMgS = medido(7, 12.5, (e) => {
  const rojo = 0x8f3a38
  for (const [a, b] of [[7, 8.35], [12.1, 12.5]]) { e.caja(a, b, 0, 3.8, -.3, 0, 0xa8a49b); e.trama(a, b, .02, 3.8, 0xb5b1a8, 'cemento', 2, 2, .012) } e.caja(8.35, 12.1, 3.15, 3.8, -.3, 0, 0xa8a49b); e.trama(7, 12.5, 3.62, 3.86, 0xf0e2d6, 'ladrillo', 2.3, 2.1, .02); e.caja(7, 12.5, 3.86, 3.96, -.4, .1, 0xa9604a)
  e.pano(8.4, 12.05, .1, 3.12, tinte(rojo, .5), -.12); e.fino(() => { for (let s = 8.45; s < 12; s += .17) e.pano(s, s + .09, .1, 3.05, rojo, -.06); for (const y of [.35, 1.55, 2.8]) e.pano(8.4, 12.05, y, y + .08, tinte(rojo, .85), -.05); e.pano(10.2, 10.28, .1, 3.1, tinte(rojo, .55), -.045) }); gabinete(e, 7.6, .85); e.caja(7, 12.5, 0, 3, -8, -7.8, 0x8f6a58)
})
const torreLadrilloMgS = medido(12.5, 17.3, (e) => {
  const v = .4, alu = 0xd9dcd8
  e.pano(12.5, 17.3, 0, 3.6, 0xa39d92); e.trama(12.5, 17.3, 0, 3.6, 0xb1aba0, 'cemento', 2.6, 2.6, .014); e.caja(12.5, 17.3, 3.6, 9.6, 0, v, 0xb4604a); e.trama(12.5, 17.3, 3.6, 9.6, 0xeed3c6, 'ladrillo', 2.3, 2.1, v + .012); e.pano(12.5, 17.3, 6.5, 6.68, 0xa8a297, v + .02); e.caja(12.4, 17.4, 9.6, 9.74, -.4, v + .12, 0xa8a297)
  for (const y of [4.6, 7.4]) e.en(v, (m) => { m.ventana(13.5, 16.3, y, y + 1.55, alu, { hojas: 4, tile: 'cortina' }); peana(m, 13.5, 16.3, y, 0xb9a392, .14) }); e.garabato(13.4, 14.3, 1.6, tinta); e.garabato(14.7, 15.4, 1.8, tinta); e.garabato(15.8, 16.9, 2.2, 0x6b6f72)
  e.izquierda(12.5, 8, v, (m) => m.trama(0, 8 + v, 3.9, 9.6, 0xeed3c6, 'ladrillo', 2.3, 2.1, .012)); e.derecha(17.3, 8, v, (m) => m.trama(0, 8 + v, 4.9, 9.6, 0xeed3c6, 'ladrillo', 2.3, 2.1, .012))
})
// Casa larga de una planta con portón de madera en espiga.
const espigaMgS = medido(17.3, 32.6, (e) => {
  const muro = 0xb9ab94, zinc = 0xa3a9aa
  e.trama(17.3, 32.6, .4, 5, 0xc2b49d, 'estuco', 2.4, 2.4, .012); e.zocalo(.5, 0x9d937f, 'mamposteria', 17.3, 32.6); e.puerta(19.6, 20.9, 2.35, 0x3d322b, { hojas: 2 }); e.pano(21.25, 25.2, .1, 3.35, 0xe2dcc8, .016); espigaAncha(e, 21.45, 25, .1, 3.2, 0xa0622f, 0, .03); e.garabato(23.4, 24.6, 1.7, 0xeceae2, .08)
  e.ventana(27.9, 29.2, 1.35, 2.75, 0x4a3a32, { hojas: 2 }); horizontales(e, 27.9, 29.2, 1.35, 2.75, 0xd9d5c8); e.medidor(18.6, 1.95, .12); e.medidor(18.95, 1.95, .12); e.tubo(18.15, .3, 4.8, zinc, .2); e.tubo(32.4, .1, 4.8, zinc, .2); e.garabato(26.3, 26.9, 1.6, tinta); calvas(e, 17.4, 32.5, .5, 1.2, 16, 0xa69a85)
  e.caja(17.3, 32.6, 4.8, 5.02, 0, .4, zinc); e.tejado({ tipo: 'chapa', sube: .9, vuelo: .3, color: 0xa9adab, parches: [[.8, .9, 0, .8, 0x7d5a48]] })
})
// Casa ocre: portal de tejadillo y frente curvo sobre bajo de laja labrada.
const ocreMgS = medido(0, 8.2, (e) => {
  const ocre = 0xd89c5c, naranjo = 0xc2773a, laja = 0xb08a52, v = .5
  e.pano(0, .5, 0, 4.4, 0xdcdad3); e.pano(.5, 2.7, 0, 4.5, naranjo); e.zocalo(2.3, laja, 'mamposteria', .5, 1.35); e.pano(1.3, 2.65, .1, 2.6, 0xb5703a, .02); e.puerta(1.5, 2.45, 2.4, 0x33241f, { hojas: 1 }); tejadillo(e, .5, 2.75, 2.75, 3.5, 1, 0x7a4a48, 0x6b3a30); gabinete(e, .9, 1.1, 0xeeece4)
  e.caja(2.75, 8.1, 0, 4.6, 0, v, ocre); e.curva(3.1, 0, .5, 90, 180, 5, 0, 4.6, ocre, .7); e.en(v, (m) => {
    m.trama(2.95, 8.1, 2.3, 4.6, 0xe0aa6c, 'estuco', 1.8, 1.8, .012); m.pano(2.75, 8.1, 0, 2.35, tinte(laja, .8), .014); m.fino(() => { for (let j = 0; j < 9; j++) for (let s = 2.78; s < 8; s += .42) { const alto = (Math.floor((s + 1) / .42) + j) % 3 === 0; for (let k = 0; k < (alto ? 3 : 1); k++) m.pano(s + (alto ? k * .135 : 0), s + (alto ? .12 + k * .135 : .38), .04 + j * .255, .27 + j * .255, tinte([0xb98f50, 0xa57a48, 0x9b8a62][(j + k + Math.floor(s * 3)) % 3], .85 + .3 * g01(j, s)), .024) } })
    for (const [a, b] of [[3.75, 5.45], [5.95, 7.6]]) { m.ventana(a, b, .75, 2.1, 0x33302c, { hojas: 3, d: .05 }); horizontales(m, a, b, .75, 2.1, 0xc9c5ba, .17); m.caja(a - .1, b + .1, .64, .74, 0, .16, 0xc9b98f) }
  }); e.caja(2.7, 8.2, 4.55, 4.7, -.3, v + .08, 0xe2ddd0); e.tubo(8.1, .2, 3, 0x5a3f38, .2); for (const d of [-.1, -.5]) e.cara([[7.6, 4.7, d], [8.2, 4.7, d], [8.2, 5.4, d], [8, 5.4, d]], ocre); e.cara([[7.6, 4.7, -.1], [8, 5.4, -.1], [8, 5.4, -.5], [7.6, 4.7, -.5]], tinte(ocre, 1.05)); e.cara([[8.2, 4.7, -.1], [8.2, 4.7, -.5], [8.2, 5.4, -.5], [8.2, 5.4, -.1]], tinte(ocre, .9)); e.cara([[8, 5.4, -.1], [8.2, 5.4, -.1], [8.2, 5.4, -.5], [8, 5.4, -.5]], ocre)
})
// Tapia terracota con portada de tejadillo.
const tapiaRojaMgS = medido(8.2, 22.3, (e) => {
  const rojo = 0xbb6a52
  e.caja(8.2, 22.3, 0, 2.85, -.3, 0, rojo); e.trama(8.2, 22.3, .02, 2.85, 0xc67a62, 'estuco', 2.4, 2.4, .012); e.caja(8.2, 11, 2.85, 3.25, -.4, 0, rojo); tejadillo(e, 8.35, 10.8, 2.7, 3.35, .7, 0xb8644a, 0xd9a08a); e.puerta(8.55, 9.7, 2.35, 0x5f2f2c, { hojas: 1 }); gabinete(e, 10.45, 1); e.fino(() => { for (let s = 11; s < 22.2; s += .22) e.pano(s, s + .1, 2.86, 2.98 + .05 * g01(3, s), 0x7fa391, -.1) })
  e.garabato(12.2, 14.8, 1.9, tinta); e.garabato(11.1, 12.6, 1.05, tinta); e.garabato(12.9, 14.4, 1.2, 0xd8d5cc); e.garabato(16.9, 17.8, 1.5, tinta); e.garabato(18.3, 20.2, 1.8, tinta); calvas(e, 11, 22.2, .05, .7, 20, 0xa09080)
})
// Casa parda con almena escalonada y tricolor en la ventana.
const almenaMgS = medido(2.3, 8.6, (e) => {
  const muro = 0xa39480
  e.trama(2.3, 8.6, .1, 6.3, 0xb0a18c, 'estuco', 2.4, 2.4, .012); for (const [a, b, y] of [[5.5, 8.6, 6.9], [5.9, 8.1, 7.6], [6.2, 7.7, 7.95]]) e.caja(a, b, 6.2, y, -.45, 0, muro); e.caja(6.1, 7.8, 7.95, 8.07, -.5, .06, tinte(muro, .85)); e.vano('tablas', 3.35, 4.6, .1, 2.35, 0x5b4636, { hojas: 1 })
  e.ventana(3.1, 5.4, 4.1, 5.35, 0x4a372e, { hojas: 4, cuadros: 2 }); peana(e, 3.1, 5.4, 4.1, tinte(muro, 1.1), .1); e.ventana(6.6, 8, 3.8, 5, 0x4a372e, { hojas: 2, cuadros: 2 }); e.ventana(6.1, 7.8, .95, 1.85, 0x5b4636, { hojas: 2 }); horizontales(e, 6.1, 7.8, .95, 1.85, 0xc9c5ba); e.marco(6.1, 7.8, .95, 1.85, .07, 0xc2b8a5, .05, true)
  e.base(() => e.g.flag(e.X(4.4), 4.3, .25, 1.1, 1.3, [0xc22b32, 0xf2c230, 0x1e7d4b])); e.medidor(5.6, 2.3, .14); gabinete(e, 5.35, 1.4); calvas(e, 2.4, 8.5, .1, 1, 22, 0x8a7c69); e.garabato(7.9, 8.5, 1.5, 0x6d675c)
  e.derecha(8.6, 7, 0, (m) => m.trama(0, 7, 4.6, 6.3, 0xa07c5c, 'cemento', 1.8, 1.8, .012)); e.tejado({ tipo: 'chapa', sube: .7, vuelo: .12, color: 0x8f8478 }, 6.3, 2.3, 5.5)
})
// Casa baja blanca de zócalo de sillares y rejas granates.
const silleriaMgS = medido(8.6, 20, (e) => {
  e.trama(8.6, 20, 1.35, 4.4, 0xebe8e0, 'estuco', 1.6, 1.6, .012); sillares(e, 8.6, 20, .05, 1.4, 0x7d7064, .33, .44); e.puerta(10.75, 12.05, 3.05, 0x6b2a2c, { y0: .3, hojas: 2, montante: .35 }); e.marco(10.75, 12.05, .3, 3.05, .1, hueso, .05); gradas(e, 10.6, 12.2, 2, .3, 0x9a9184)
  for (const [a, b] of [[9.45, 10.4], [12.6, 14.15], [14.45, 16], [17.05, 19.1]]) { e.ventana(a, b, 1.75, 3.1, 0x6b2a2c, { hojas: b - a > 1.8 ? 4 : b - a > 1.2 ? 3 : 2, tile: 'cortina' }); rejaLabrada(e, a, b, 1.7, 3.15, 0x5a2a2c, .16, .4); peana(e, a, b, 1.75, 0x8a6a60, .12) }
  gabinete(e, 9.4, .85, 0xeeece4); e.medidor(8.95, 1.95, .12); e.tubo(14.3, .4, 4, 0xc3c8c8, .2); e.caja(8.6, 20, 4.02, 4.16, 0, .4, 0xa9adab); e.pano(8.7, 20, 3.55, 4.4, 0xd9dedd, .016); e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .45, color: 0xa08c80 })
})
const persianaMgS = medido(20, 26.7, (e) => {
  const c = 0x6b332f
  e.trama(20, 26.7, .1, 6.2, 0xeeece4, 'estuco', 2.4, 2.4, .012); e.caja(20, 26.7, 3.3, 3.42, 0, .08, 0xd3cfc3); e.pano(20, 26.7, .02, .75, 0xc2bbad, .014); e.ventana(20.5, 22.9, 1.45, 2.5, 0x5a4a40, { hojas: 4 }); horizontales(e, 20.5, 22.9, 1.45, 2.5, 0x8a4a44); e.persiana(23.7, 26.3, 2.75, 0x7d3a3c); e.caja(23.6, 26.4, 2.75, 3, 0, .16, 0xe2dfd6)
  for (const [a, b] of [[20.8, 23.1], [23.9, 26.3]]) { e.ventana(a, b, 4.2, 5.4, 0x3f3833, { hojas: 4, tile: 'cortina' }); peana(e, a, b, 4.2, 0xd3cfc3, .1) } e.tubo(23.45, .2, 6, 0xc3c8c8, .16); e.garabato(21, 21.8, 1.05, c); e.tejado({ tipo: 'chapa', sube: .9, vuelo: .5, color: 0xa9adab, fascia: [.14, 0x8a5a50] })
})
// Tapia de adobe con albardilla de teja, corrida hasta doblar la esquina.
const tapiaTejaMgS = (g, detalle) => medido(...g.p.tramoJunin, (e) => {
  const [a, b] = g.p.tramoJunin, H = g.H
  e.caja(a, b, 0, H, -.5, 0, 0xa08a6e); e.trama(a, b, .5, H, 0xb09a7e, 'cemento', 2.2, 2.2, .012); e.laja(a, b, .02, .65, 0x998871, 0x7f7059, .03); albardilla(e, a, b, H)
  calvas(e, a, b, .6, H - .3, Math.round((b - a) * 3), 0x8b7659); for (let s = a + 1; s < b - 3; s += 3.4) e.garabato(s, s + 1.2 + 1.2 * g01(1, s), 1.3 + .6 * g01(2, s), [tinta, 0x5b5348, 0xd2cdbf][Math.floor(3 * g01(3, s))])
})(g, detalle)
const muroPardoMgS = medido(10, 19.41, (e) => {
  const c = 0x8f7b62
  e.caja(10, 19.41, 0, 4.1, -.45, 0, c); for (const d of [0, -.45]) e.cara([[10, 4.1, d], [19.41, 4.1, d], [19.41, 5, d], [10, 4.1, d]], c); e.cara([[10, 4.1, 0], [19.41, 5, 0], [19.41, 5, -.45], [10, 4.1, -.45]], tinte(c, .8)); e.trama(10, 19.41, .05, 4.1, 0x9f8a70, 'cemento', 2.6, 2.6, .012); calvas(e, 10, 19.4, .1, 3.9, 30, tinte(c, .85)); e.garabato(12.8, 14.6, .9, tinta); e.garabato(17, 18.4, 1.2, 0x3f7f8a)
})

// --- Gradas ------------------------------------------------------------------------
const costadoLadrilloMgS = medido(49.6, 59.57, (e) => {
  e.pano(49.6, 59.57, 0, 3.2, 0x8f887c); e.trama(49.6, 59.57, 0, 3.2, 0xa19a8d, 'cemento', 2.6, 2.6, .014); e.trama(49.6, 59.57, 3.4, 8, 0xf0e2d6, 'ladrillo', 2.3, 2.1, .014); for (const y of [3.2, 5.62]) e.caja(49.6, 59.57, y, y + .2, 0, .06, 0x9a9488); for (const s of [49.8, 54.6, 59.35]) e.caja(s - .16, s + .16, 0, 8, 0, .05, 0x9a9488); e.garabato(56.4, 58.8, 1.8, 0x33525c); e.garabato(56.8, 58.6, 1.1, tinta); e.tubo(56, 1.4, 8, 0xe2e0d8, .16); e.tejado({ tipo: 'chapa', sube: .8, vuelo: .5, color: 0x9b8f86 })
})
const adobeGradasMgS = medido(9.4, 26, (e) => {
  const c = 0x9c8468
  e.caja(9.4, 26, 0, 4, -.5, 0, c); e.trama(9.4, 26, .5, 4, 0xab9478, 'cemento', 2, 2, .012); e.laja(9.4, 26, .02, .8, 0x94836c, 0x7a6c58, .03); calvas(e, 9.4, 26, .7, 3.9, 60, 0x86704f); e.fino(() => { for (let s = 9.4; s < 25.9; s += .55) { const w = .5 * (.7 + .5 * g01(4, s)); e.caja(s, Math.min(26, s + w), 4, 4.1 + .35 * g01(5, s), -.45, -.05, tinte(c, .85 + .2 * g01(6, s))) } })
})

export const fachadasMurguiaSur = {
  miradoresMgS, chaletMgS, rosaMgS, portonRojoMgS, naranjaSurMgS, naranjaMgS, desconchadaMgS, verdeMgS, rugosaMgS, calaminaMgS, ceramicaMgS, casonaMgS, terracotaMgS, amarillaMgS, iglesiaMgS, iglesiaNorteMgS, vergelMgS,
  verjaMgS, azulesMgS, arcoMgS, toldoMgS, curvaMgS, cremaMgS, portonRejaMgS, torreLadrilloMgS, espigaMgS, ocreMgS, tapiaRojaMgS, almenaMgS, silleriaMgS, persianaMgS, tapiaTejaMgS, muroPardoMgS, costadoLadrilloMgS, adobeGradasMgS,
}
