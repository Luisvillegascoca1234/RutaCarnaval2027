import { medido, tinte } from './piezasAyacuchoMercado'
import { calvas } from './piezasPetotMercado'
import { mata } from './fachadasArceSur'
import { baldosas, barrotes, chapa, gabinete, gradas, poyo, tableros } from './piezasCaroOeste'
import { cespedVivo } from './jardinFachada'

// Caro al oeste de Petot y arranque de Petot hacia Washington, de julio de
// 2015 (ver caroOeste.js y fuentes-centro.md). s son metros de izquierda a
// derecha en el alzado de cada acera; las cotas se cuentan desde la vereda.
const hueso = 0xeeece4, tinta = 0x2b2c30, granate = 0x6b3431, miel = 0xa9743f, pardo = 0x5a4034, hierro = 0x353638, cemento = 0x9b968b
// --- Acera norte, de Linares a Petot ---------------------------------------------
// Tapia de adobe con el muro azul de Tigo.
const azulTigoCaO = medido(0, 12.9, (e) => {
  const azul = 0x24439a, r = .82
  e.pano(0, 12.9, 0, 4.6, 0xa39480); e.pano(4.8, 12.9, .35, 4.6, azul, .02); calvas(e, 0, 4.7, .3, 4.2, 20, 0x8a765e); calvas(e, 4.8, 12.8, .3, .8, 14, 0x9b8b76)
  e.fino(() => { for (let k = 0; k < 28; k++) { const t = k / 28 * 6.283, u = (k + 1) / 28 * 6.283, w = 1 / e.k; e.linea(11.5 + Math.cos(t) * r * w, 2.35 + Math.sin(t) * r, 11.5 + Math.cos(u) * r * w, 2.35 + Math.sin(u) * r, .05, 0xffffff, .035) } })
  e.texto('tigo', 10.95, 12.05, 2.36, .5, 0xffffff, .04); e.puerta(1.9, 2.8, 2.85, granate, { hojas: 1 }); e.ventana(3.4, 4.3, 1.65, 2.65, pardo)
  e.tejado(chapa(1, .15, 0x9b9088))
})
// Adobe con portada de cornisas y puerta roja.
const portadaCaO = medido(12.9, 16.7, (e) => {
  e.pano(12.9, 16.7, 0, 5, 0xa79c8a); calvas(e, 12.95, 16.6, .2, 4.9, 34, 0x8f7c64); calvas(e, 12.95, 16.6, 1.5, 4.9, 16, 0xbdb5a5)
  e.pano(13.2, 13.52, .3, 3, 0xb4aa98, .06); e.pano(14.58, 14.9, .3, 3, 0xb4aa98, .06); e.caja(13.05, 15.05, 3, 3.18, 0, .16, 0xb9af9d); e.caja(13.2, 14.9, 3.55, 3.68, 0, .13, 0xb0a593); e.caja(13, 15.1, 4.05, 4.2, 0, .2, 0xb9af9d)
  e.puerta(13.6, 14.5, 2.5, 0x8c3a30, { y0: .25, hojas: 1, marco: 0x6b5b4c }); gradas(e, 13.4, 14.7, 2, .25, cemento); gabinete(e, 15.6); e.garabato(15.1, 16.2, 1.5, tinta)
  e.tejado(chapa(1.5, .12, 0x9b9088, { hastial: 0xa3907a }))
})
// Casa blanca de costillas granates sobre la marquesina metálica.
const costillasCaO = medido(16.7, 22.3, (e) => {
  const rojo = 0x7d2f3a, tierra = 0xa65f4c
  e.pano(16.7, 22.3, 0, 5.9, 0xe2ded6); e.pano(16.7, 22.3, 5.3, 5.9, 0xe6e2da, .02)
  for (const [a, b] of [[17.35, 18.75], [20.05, 21.55]]) {
    e.ventana(a + .1, b - .1, 3.55, 4.4, miel, { hojas: 3 })
    for (const s of [a - .06, b + .06]) e.caja(s - .07, s + .07, 2.75, 5.85, 0, .14, rojo)
    for (let k = 0; k < 4; k++) { const s = a + .2 + k * (b - a - .4) / 3; e.caja(s - .06, s + .06, 4.5, 5.75, 0, .12, k % 2 ? tierra : tinte(tierra, .88)); e.caja(s - .06, s + .06, 2.75, 3.45, 0, .12, tierra) }
  }
  e.caja(16.5, 22.5, 2.5, 2.57, 0, .85, 0x8e9294); e.caja(16.5, 22.5, 2.4, 2.57, .8, .86, 0x74787a)
  tableros(e, 17.15, 19.2, .05, 2.15, 0xa87f4c, 4); e.pano(17.15, 19.2, 2.17, 2.4, 0x5c4a35, .03); tableros(e, 19.6, 20.45, .6, 2.35, 0xa87f4c, 1); gradas(e, 19.5, 20.6, 4, .6, 0xa39e94)
  e.ventana(20.9, 21.8, 1.2, 2.1, pardo); barrotes(e, 20.9, 21.8, 1.15, 2.15); gabinete(e, 20.75, .75); e.trama(20.55, 22.3, 0, .6, 0xa9a69c, 'piedra', 1.2, .6, .03)
})
// Bajo antiguo descascarado y, encima, cuatro plantas de ladrillo sin acabar.
const ladrilloCaO = medido(22.3, 31.6, (e) => {
  const lad = 0xf0e2d6, viejo = 0xd8d2c6, azul = 0x3a5063
  e.pano(22.3, 31.6, 0, 3.6, viejo); calvas(e, 22.4, 31.5, .2, 3.4, 60, 0xa3957f); calvas(e, 22.4, 31.5, .1, 1.3, 40, 0x8b8272); e.caja(22.3, 31.6, 3.5, 3.72, -.1, .12, 0xa8806b)
  e.puerta(23.1, 23.95, 2.35, 0x6d5a48, { hojas: 1 }); e.puerta(26.1, 26.9, 2.2, 0x7d6f5e, { hojas: 1 }); e.puerta(28.4, 29.15, 2.15, 0x8c7a66, { hojas: 1 }); gabinete(e, 27.5, .85); e.medidor(28, 1.9)
  baldosas(e, 29.25, 29.85, 0, 2.6, 0x26424c, 0x8fa3a6, .3); baldosas(e, 29.85, 31.45, 0, .95, 0x26424c, 0x8fa3a6, .3); e.persiana(29.9, 31.4, 2.6, 0x9a5a48, .95)
  for (let k = 0; k < 3; k++) {
    const y = 4.4 + k * 2.75
    e.caja(22.3, 31.6, y - .35, y - .12, -.4, .5, 0xb3ada2)
    e.caja(22.3, 31.6, y - .12, y + 2.4, -.4, 0, 0xb0674f); e.trama(22.3, 31.6, y - .12, y + 2.4, lad, 'ladrillo', 1.9, 1.3, .012)
    e.caja(22.35, 25.7, y - .1, y + .75, 0, .42, 0xb0674f); e.trama(22.35, 25.7, y - .1, y + .75, lad, 'ladrillo', 1.9, 1.3, .435); e.en(.2, (m) => { m.pano(22.4, 25.65, y + .78, y + 2.05, azul); m.fino(() => m.reticula(22.4, 25.65, y + .78, y + 2.05, 4, [y + 1.65], 0x3a3a3c, .03)) })
    e.ventana(26.5, 27.3, y + .1, y + 2, hierro, { hojas: 1 }); e.ventana(27.7, 28.4, y + .1, y + 2, hierro, { hojas: 1 })
    e.caja(28.9, 31.4, y - .1, y + 2.35, 0, .3, 0xa9a398); e.pano(29, 31.3, y, y + 2.25, 0x27425c, .315); e.fino(() => e.reticula(29, 31.3, y, y + 2.25, 3, [y + .75, y + 1.5], 0xb7a66a, .335, .05))
  }
  e.caja(22.3, 31.6, 12.3, 12.6, -.4, .35, 0xb3ada2)
})
// Portal naranja de tejadillo.
const naranjaCaO = medido(31.6, 33.8, (e) => {
  e.pano(31.6, 33.8, 0, 3.4, 0xc07a3a); e.caja(31.6, 33.8, 3.12, 3.4, 0, .1, 0xb8673a); e.pano(32, 33.4, .05, 2.2, 0x3b2f28, .02); tableros(e, 32, 32.75, .05, 2.2, 0xcf9a45, 1, .04)
  e.cara([[31.55, 2.85, 0], [33.85, 2.85, 0], [33.85, 2.42, .7], [31.55, 2.42, .7]], 0x9a4f58); e.cara([[33.85, 2.8, 0], [31.55, 2.8, 0], [31.55, 2.38, .7], [33.85, 2.38, .7]], 0x7a4046); e.fino(() => { for (let s = 31.7; s < 33.85; s += .26) e.cara([[s - .04, 2.87, 0], [s + .04, 2.87, 0], [s + .04, 2.44, .72], [s - .04, 2.44, .72]], 0x7d3f48) })
  e.medidor(33.6, 1.75)
})
// Casa larga amarilla con antepecho de lajas y puerta de reja.
const amarillaCaO = medido(33.8, 50.5, (e) => {
  const c = 0xe0d49c
  e.pano(33.8, 50.5, 0, 6.9, c); e.pano(33.8, 50.5, 4.95, 5.1, hueso, .03); e.caja(33.75, 50.55, 6.78, 6.95, -.1, .14, 0xd8cda0); e.trama(33.8, 50.5, 0, .62, 0xa9a49a, 'piedra', 1.9, .62, .04); e.caja(33.8, 50.5, .6, .66, 0, .06, 0xb5b0a6)
  for (const [a, b] of [[36.2, 37.4], [38.2, 39.4], [43.5, 45.1], [46.9, 48.4]]) { e.pano(a - .14, b + .14, 1.95, 3.6, hueso, .03); e.ventana(a, b, 2.1, 3.46, granate, { hojas: 2, cuadros: 3, tile: 'cortina', d: .05 }); poyo(e, a, b, 2.05, hueso) }
  e.pano(40.75, 42.55, 0, 3.05, hueso, .03); e.puerta(41.15, 42.15, 2.9, 0x5d2a28, { montante: .45, d: .05 }); for (const [a, b] of [[40.75, 41.12], [42.18, 42.55]]) barrotes(e, a, b, .05, 2.85, 0x2f2d2c, .22, .07); e.caja(40.6, 42.7, 3.02, 3.14, 0, .2, hueso)
  gabinete(e, 40.4, 1); e.medidor(49.6, 2.5); e.tubo(42, 5, 8.2, 0x77736c, .06); calvas(e, 34, 50.3, .7, 1.8, 12, 0xcfc38f)
})
// Casa rosada: dos cuerpos bajos de pretil y el alto con guardapolvos.
const rosadaCaO = medido(50.5, 68, (e) => {
  const r = 0xb9706a, cr = 0xd8c9b0
  const pretil = (a, b, y) => { e.caja(a, b, y, y + .24, -.1, .22, cr); e.caja(a, b, y + .24, y + 1, -.25, 0, 0xad5a52); for (const s of [a + .15, (a + b) / 2, b - .15]) e.caja(s - .15, s + .15, y + .24, y + 1.15, -.3, .06, cr); calvas(e, a + .3, b - .3, y + .35, y + .95, 16, 0xa98a72); e.caja(a, b, y + 1, y + 1.07, -.3, .04, cr) }
  e.caja(50.5, 56, 0, 3.7, -.6, 0, r); pretil(50.5, 56, 3.6); e.puerta(52.4, 53.45, 2.35, 0x352a27); e.pano(54.7, 56, .05, 2.5, cr, .02); tableros(e, 54.85, 55.85, .05, 2.4, 0x7a5a48, 2, .04)
  e.caja(56, 62, 0, 7.4, -.6, 0, r); e.caja(56, 62, 4.05, 4.25, 0, .16, cr); e.caja(55.9, 62.1, 7.2, 7.5, -.1, .3, cr); e.pano(56, 62, 6.8, 6.95, cr, .03)
  for (const s of [57.2, 59, 60.9]) { e.pano(s - .55, s + .55, 4.3, 6.4, cr, .02); e.ventana(s - .42, s + .42, 4.4, 6.25, granate, { hojas: 2, cuadros: 3 }); e.baranda(s - .5, s + .5, 4.4, .2, .6, hierro) }
  e.pano(56.75, 60.05, .05, 2.95, cr, .02); tableros(e, 57.15, 59.65, .05, 2.6, 0x8a7a72, 2, .04); e.pano(57.15, 59.65, 2.62, 2.85, 0x8c8240, .04); e.puerta(60.75, 61.55, 2.75, 0x4a2f2a, { y0: .3, hojas: 1, montante: .35 }); gradas(e, 60.55, 61.75, 2, .3, cemento); gabinete(e, 60.3, 1); e.pano(61, 61.4, 3.05, 3.25, 0x2f3f7a, .04)
  e.caja(62, 68, 0, 4.7, -.6, 0, r); pretil(62, 68, 4.55); e.trama(62, 68, 0, 1.35, 0xa3957f, 'piedra', 1.7, 1, .06); e.caja(62, 68, 1.33, 1.45, 0, .1, cr); e.pano(63.05, 65.15, 1.75, 3.2, cr, .02); e.ventana(63.2, 65, 1.9, 3.05, 0x6a3a30, { hojas: 3, cuadros: 3, d: .05 }); e.medidor(62.35, 1.75); e.medidor(62.75, 1.75)
  calvas(e, 50.7, 67.8, .2, 1.6, 26, 0xa3907a)
})
// Casa de modillones, mitad crema y mitad celeste con zócalo granate.
const modillonesCaO = medido(68, 82.7, (e) => {
  const c = 0xdccfb4, gr = 0x5d3032
  e.pano(68, 75.3, 0, 5.2, c); e.pano(75.3, 82.7, 0, 5.2, 0xa9c6cc); e.caja(67.95, 82.75, 4.95, 5.2, -.1, .42, 0xcdbf9f); for (let s = 68.5; s < 82.6; s += 1.05) e.caja(s - .1, s + .1, 4.62, 4.95, 0, .34, 0xd3c6a8)
  e.trama(75.3, 82.7, .95, 3, 0xe9ecec, 'piedra', 2.2, 1.1, .02); e.pano(75.9, 82.7, 0, .95, gr, .03)
  e.ventana(71.1, 72.25, 1.75, 2.75, 0x4a4038); barrotes(e, 71.1, 72.25, 1.7, 2.8, 0x6b665d, .15, .11); e.pano(73.9, 75.95, 0, 2.95, 0xcdbf9f, .02); tableros(e, 74.05, 74.85, .05, 2.05, gr, 1, .04); tableros(e, 74.95, 75.8, .05, 2.6, gr, 1, .04)
  e.ventana(77.9, 79.2, 1.5, 2.35, 0x4a4038); barrotes(e, 77.9, 79.2, 1.45, 2.4, 0xd8d5cc, .15, .13); e.pano(75.95, 76.65, .25, 1.1, gr, .05); gabinete(e, 76.3, .7); gabinete(e, 73.6, .8); calvas(e, 68.2, 75, .1, 1.2, 18, 0xbfae92)
  e.linea(68.1, 4.2, 82.6, 4.25, .03, tinta, .2); e.tejado(chapa(.9, .4, 0x9b9088))
})
// Tapia de adobe con hiladas nuevas y puerta de tabla.
const adobeCaO = medido(82.7, 88.5, (e) => {
  e.caja(82.7, 88.5, 0, 2.7, -.45, 0, 0xb39c7c); e.trama(82.7, 87, 2.7, 3.45, 0xb08a66, 'ladrillo', 1.6, 1, -.02); e.caja(82.7, 87, 2.7, 3.45, -.45, -.03, 0x9a7a5c); calvas(e, 82.8, 88.4, .1, 1.1, 30, 0x8d7b63); calvas(e, 82.8, 88.4, 1, 2.6, 18, 0xa08a6b)
  e.puerta(86.95, 87.8, 2.05, 0x4a3a30, { hojas: 1 }); gabinete(e, 83.2, 1.15)
})
// Consultorios SERMEF: bajo y piso amarillos con jardín de reja, esquina en
// tambor acristalado, terraza de calamina y tanque en su torre.
const sermefCaO = medido(88.5, 100, (e) => {
  const c = 0xe5cf98, bl = 0xf1efe8, d0 = -2.5, cs = 93.4, cd = -7.5, r = 5, fondo = 21
  e.caja(88.5, 100, 0, .12, -fondo, 0, 0x5e7a42); e.base(() => { for (const [a, b, p, q] of [[88.7, 93.6, -.25, -2.5], [96.5, 99.7, -.25, -7.5]]) cespedVivo(e.g, e.X(a), e.X(b), p, q, .12, 0x6b7a48) }); e.caja(93.7, 96.4, .1, .16, -4, 0, cemento)
  // Cuerpo recto: el paño del laboratorio y el retranqueado de la escalera.
  e.caja(88.5, 90.2, 0, 5.4, -14, d0 - .7, c); e.caja(90.2, 96, 0, 5.5, -14, d0, c); e.caja(96, 98.2, 0, 5.5, -fondo, cd, c)
  e.caja(90, 96.2, 5.35, 5.62, -14.2, d0 + .35, bl)
  e.en(d0 - .7, (m) => { m.ventana(89.1, 89.9, 3.4, 4.5, 0x8a8378); barrotes(m, 89.1, 89.9, 3.35, 4.55, hueso); m.ventana(88.8, 89.9, 1.2, 2, 0x8a8378); barrotes(m, 88.8, 89.9, 1.15, 2.05, hueso) })
  e.en(d0, (m) => {
    m.pano(90.35, 94.1, 3.3, 5.1, tinte(c, 1.05), .02)
    for (const a of [90.9, 92, 93.1]) { m.pano(a - .1, a + .95, 3.75, 5.05, bl, .05); m.ventana(a, a + .85, 3.85, 4.95, hierro, { hojas: 2, d: .06 }) }
    m.rotulo(90.8, 93.6, 2.65, 3.6, 0x8fc6cc, [['LABORATORIO DE ANÁLISIS CLÍNICO', .17, 0x24407a, .32], ['ESTELA', .36, 0x24407a, 0], ['ATENCIÓN LAS 24 HORAS', .14, 0x24407a, -.32]], .1)
    m.pano(92.2, 95.2, 2.35, 2.45, bl, .06); m.pano(92.5, 94.9, .1, 2.35, 0x2f3a3a, .03); m.pano(93, 94, .3, 2.1, 0x46565a, .04); for (const [a, b] of [[92.2, 92.75], [94.65, 95.2]]) barrotes(m, a, b, .1, 2.35, hueso, .2, .08)
    m.rotulo(94.05, 94.5, 1.5, 2.25, 0xb03a34, [], .06); m.ventana(91, 91.75, 1.4, 2.1, 0x8a8378); barrotes(m, 91, 91.75, 1.35, 2.15, hueso); for (const s of [92, 95.6]) m.tubo(s, .1, 5.4, bl, .12)
    m.fino(() => m.vertical('Jeseu', 95.9, .7, 1.8, .2, 0x2f7f8a, .05))
  })
  // Tambor de la esquina.
  const S = cs
  e.curva(S, cd, r, 90, 0, 12, .1, 3.45, (i) => tinte(c, 1.04 - .02 * i)); e.curva(S, cd, r, 90, 0, 12, 3.45, 5, (i) => i < 2 ? c : 0x9fb0b4); e.curva(S, cd, r + .03, 90, 0, 12, 3.35, 3.5, bl); e.curva(S, cd, r, 90, 0, 12, 5, 5.5, c)
  e.nervios(S, cd, r + .03, 75, 0, 10, 3.45, 5, bl, .07); e.curva(S, cd, r + .05, 75, 0, 10, 4.2, 4.27, bl); e.curva(S, cd, r + .45, 90, 0, 12, 5.4, 5.7, bl); e.tapa(S, cd, r + .45, 90, 0, 12, 5.7, bl); e.tapa(S, cd, r + .45, 90, 0, 12, 5.4, tinte(bl, .8))
  e.curva(S, cd, r + .04, 62, 44, 3, 1.1, 2.4, 0xb9c0bd); e.fino(() => { e.nervios(S, cd, r + .1, 62, 44, 9, 1.05, 2.45, hueso, .03); e.nervios(S, cd, r + .1, 30, 8, 16, .2, 2.7, hueso, .04) })
  // Letrero de esquina, tarja verde, terraza y tanque.
  e.pliegue(94.6, -1.9, 97.4, -.5, (m) => { m.caja(94.6, 97.4, 3.1, 4.7, -.12, 0, 0x7d8a96); m.pano(94.7, 97.3, 3.2, 4.6, 0xf0f0ec); m.pano(94.7, 97.3, 3.2, 3.42, 0xb03a34, .02); m.texto('SERVICIOS MÉDICOS Y PEDIÁTRICOS', 94.75, 97.25, 4.35, .2, 0x24407a); m.texto('SERMEF', 94.9, 97.1, 3.95, .42, 0x24407a); m.texto('ATENCIÓN: ADULTOS Y NIÑOS', 94.8, 97.2, 3.31, .13, 0xffffff, .04) })
  e.g.box(e.X(96), 2.3, -1.2, .09, 4.6, .09, 0xb9b6ad)
  e.caja(89, 93, 5.6, 7.1, -12, -6.5, 0xa9b2b3); e.en(-6.5, (m) => m.fino(() => m.reticula(89, 93, 5.7, 7.1, 5, [6.3], 0x7d6a55, .03))); e.cara([[88.6, 7.6, -12.5], [93.4, 7.6, -12.5], [93.4, 7.1, -5.6], [88.6, 7.1, -5.6]], 0xa3907c); e.cara([[93.4, 7.55, -12.5], [88.6, 7.55, -12.5], [88.6, 7.05, -5.6], [93.4, 7.05, -5.6]], 0x7d6a55)
  for (const [a, d] of [[94.6, -9], [95.6, -9], [94.6, -10], [95.6, -10]]) e.g.box(e.X(a), 6.6, d, .07, 2, .07, 0x8a3a30)
  e.g.round(e.X(95.1), 7.6, 8.8, -9.5, .62, 0x26282a, .5, 12)
  // Fachada a la cuesta de Petot: cuerpo de tres ventanas, y jardín.
  e.derecha(98.2, fondo, cd, (m) => {
    m.pano(.2, 13.3, 3.2, 5.4, tinte(c, 1.03), .18); m.caja(0, 13.4, 5.35, 5.6, -.1, .4, bl); m.caja(.2, 13.3, 3.1, 3.25, 0, .22, tinte(c, .9))
    for (const a of [4, 5.4, 6.8]) { m.pano(a - .1, a + 1.25, 3.65, 5.1, bl, .2); m.ventana(a, a + 1.15, 3.8, 4.95, 0xb9b6ad, { hojas: 2, tile: 'cortina', d: .22 }) }
    for (const a of [4.2, 6.2]) { m.ventana(a, a + 1.4, 1.2, 2.6, 0xb9b6ad); barrotes(m, a, a + 1.4, 1.15, 2.65, hueso) }
    m.tubo(1.4, .1, 5.4, bl, .3); m.garaje(9.8, 1.6)
  })
  e.fino(() => {
    for (const [a, b, p, q] of [[88.6, 93.6, -.15, -.15], [96.5, 99.8, -.15, -.15], [99.8, 99.8, -.15, -fondo], [93.6, 93.6, -.15, -2.4], [96.5, 96.5, -.15, -2.4]]) {
      const n = Math.max(3, Math.round(Math.hypot(b - a, q - p) / .16)); for (let i = 0; i <= n; i++) e.g.box(e.X(a + (b - a) * i / n), .5, p + (q - p) * i / n, .025, .8, .025, 0x2c3b33)
      for (const y of [.3, .88]) e.cara([[a, y, p + .01], [b, y, q + .01], [b, y + .04, q + .01], [a, y + .04, p + .01]], 0x2c3b33); for (const y of [.3, .88]) e.cara([[b, y, q - .01], [a, y, p - .01], [a, y + .04, p - .01], [b, y + .04, q - .01]], 0x2c3b33)
    }
  })
  for (const [s, d] of [[89, -1.6], [90.2, -1.8], [91.6, -1.7], [97, -1.5], [98.6, -3], [99.2, -6], [99.2, -10], [99.1, -14]]) { e.caja(s - .5, s + .5, .1, .3, d - .15, d + .15, 0xa55a44); mata(e.g, e.detalle, e.X(s), .22, d, .36, .5, 0x4f6b3c, 0xc86a72) }
})

// --- Acera sur, de Petot a Linares -----------------------------------------------
// Costado amarillo de la esquina dental con la pintada azul.
const sonrieCaO = medido(-.3, 2.2, (e) => {
  e.pano(-.3, 2.2, 0, 5.35, 0xe2c98f); e.pano(-.3, 2.2, 0, .8, 0x7d3a3c, .02); e.caja(-.35, 2.25, 3.65, 3.8, 0, .08, 0x9a5a4a); e.caja(-.35, 2.25, 5.25, 5.45, -.1, .12, 0x9a5a4a)
  e.texto('SONRIE', 0, 1.95, 1.9, .42, 0x2f6fae, .03); e.texto('SOMOS UNO', .05, 1.6, 1.45, .22, 0x2f6fae, .03)
})
// Casas encaladas de adobe sobre zócalo de piedra.
const encaladaCaO = medido(2.2, 12, (e) => {
  e.pano(2.2, 8.7, 0, 5, 0xbab3a6); e.pano(8.7, 12, 0, 3.8, 0xb2ab9d); e.trama(4.3, 8.7, 0, .95, 0xb5a68c, 'piedra', 1.3, .7, .05); e.trama(10.6, 12, 0, .95, 0xb5a68c, 'piedra', 1.3, .7, .05); e.trama(2.2, 3.1, 0, .95, 0xb5a68c, 'piedra', 1.3, .7, .05)
  calvas(e, 2.3, 8.6, .9, 4.9, 34, 0x9d9484); calvas(e, 8.8, 11.9, .9, 3.7, 16, 0x978d7c); calvas(e, 2.3, 8.6, 4.2, 4.95, 18, 0x7f6f5a)
  e.puerta(3.4, 4.2, 2.5, 0x4a3a36, { y0: .2, hojas: 1 }); e.ventana(6.1, 7.3, 1.65, 2.75, pardo); barrotes(e, 6.1, 7.3, 1.6, 2.8, 0x4a3f3a); poyo(e, 6.1, 7.3, 1.65, 0xb5ae9f)
  e.pano(9.2, 10.7, .1, 2.6, 0xc6c0b3, .02); e.puerta(9.75, 10.35, 2.5, 0x4d4a40, { y0: .15, hojas: 1, d: .04 }); e.rotulo(2.6, 3.3, 3.55, 3.85, 0x2c3a4a, [])
  e.cara([[2.1, 6, -4], [8.8, 6, -4], [8.8, 4.95, .4], [2.1, 4.95, .4]], 0x7a5a4a); e.cara([[8.8, 4.9, .4], [8.8, 5.95, -4], [2.1, 5.95, -4], [2.1, 4.9, .4]], 0x5a463c); e.cara([[8.7, 4.7, -4], [12.05, 4.7, -4], [12.05, 3.75, .35], [8.7, 3.75, .35]], 0x7f6a5c); e.cara([[8.75, 3.75, -.02], [8.75, 4.95, -.02], [8.75, 5.95, -4], [8.75, 4.7, -4]], 0xa79f90)
})
// Muro encalado con dos ventanucos y zócalo escalonado de cemento.
const ventanucosCaO = medido(12, 20.6, (e) => {
  e.pano(12, 20.6, 0, 5, 0xd3d1ca); e.caja(12, 20.6, 4.75, 5.02, -.1, .16, 0xc4c0b5); for (const [a, b, h] of [[12, 15, .95], [15, 19, 1.15], [19, 20.6, 1.4]]) e.pano(a, b, 0, h, 0x83888c, .03)
  calvas(e, 12.2, 20.4, 3.9, 4.8, 26, 0x9d8f77); calvas(e, 12.2, 20.4, .9, 3.8, 24, 0xbfbab0); for (const [a, b] of [[14.1, 15.3], [18.9, 20.2]]) { e.pano(a - .12, b + .12, 1.75, 2.75, 0xe2e0d9, .02); e.ventana(a, b, 1.85, 2.65, 0x4a332e); barrotes(e, a, b, 1.8, 2.7, 0x6b4a42) }
  e.garabato(16.4, 17.6, 1.6, tinta)
})
const tapiaBlancaCaO = medido(20.6, 23.2, (e) => { e.caja(20.6, 23.2, 0, 3.7, -.3, 0, 0xe4e3de); e.pano(20.6, 23.2, 0, .8, 0xa9a9a4, .02); e.puerta(20.75, 21.35, 2.4, 0x3f3a38, { hojas: 1 }); calvas(e, 20.7, 23.1, .5, 1.2, 10, 0xb9b7b0) })
// Edificio beige de plantas voladas, bajo de azulejo negro.
const beigeCaO = medido(23.2, 28.4, (e) => {
  const b = 0xcbb089, cr = 0xe6ddc9
  baldosas(e, 23.2, 28.4, 0, 2.55, 0x23282a, 0x59625f, .35); tableros(e, 23.45, 24.95, .05, 2.2, 0x8c4a30, 4, .04); tableros(e, 26.1, 26.95, .05, 2.3, 0x8c4a30, 2, .04); gabinete(e, 25.55, .95)
  e.pano(23.2, 28.4, 2.55, 5.1, b); e.pano(25.05, 26, 2.55, 5.1, cr, .03)
  for (const [a, c] of [[23.4, 25], [26.05, 28]]) { e.ventana(a, c, 3.55, 4.6, 0x5a3a30, { hojas: 3 }); barrotes(e, a, c, 3.5, 4.65); poyo(e, a, c, 3.5, cr) }
  for (let k = 0; k < 3; k++) {
    const y = 5.1 + k * 2.75
    e.caja(22.6, 28.8, y, y + 2.75, -.5, .9, k % 2 ? tinte(cr, .98) : cr); e.en(.9, (m) => { for (const [a, c] of [[22.8, 25], [26.05, 28.55]]) { m.pano(a, c, y + .15, y + 1.05, b, .02); m.ventana(a + .15, c - .15, y + 1.15, y + 2.35, 0x5a3a30, { hojas: 3, cuadros: 2 }); m.caja(a, c, y + 1.02, y + 1.12, 0, .12, cr) } })
  }
  e.caja(22.5, 28.9, 13.35, 13.6, -.6, 1.1, cr)
  e.en(.95, (m) => { m.pano(23.6, 26.6, 5.45, 6.55, 0xe9e6db, .06); m.pano(23.6, 24.4, 5.45, 6.55, 0x3a7a4a, .07); m.pano(24.5, 26.6, 5.5, 5.75, 0xb03a34, .07); m.fino(() => m.texto('FELIZ DÍA', 24.5, 26.5, 6.15, .34, 0x2f6a3f, .075)) })
})
// Casa celeste de tres plantas, con bajo azul.
const celesteCaO = medido(28.4, 35.1, (e) => {
  const c = 0xb9d0d3, az = 0x6fa3bb
  e.pano(28.4, 35.1, 0, 3, az); for (const [a, b] of [[29, 30.9], [32.9, 34.2]]) tableros(e, a, b, .05, 2.45, 0x8c5a36, 4, .04); for (const [a, b] of [[31.2, 31.85], [34.45, 35]]) tableros(e, a, b, .05, 2.25, 0x8c5a36, 1, .04); e.ventana(32.1, 32.6, 1.25, 2.3, pardo); e.medidor(28.65, 1.8)
  for (let k = 0; k < 2; k++) {
    const y = 3 + k * 2.9
    e.caja(28.4, 35.1, y, y + 2.9, -.4, .42, k ? tinte(c, 1.03) : c); e.en(.42, (m) => { m.pano(28.4, 35.1, y, y + .14, 0x4a86a8, .02); for (const [a, b] of [[29.4, 30.8], [31.5, 32.5], [33.1, 34.6]]) { m.pano(a - .1, b + .1, y + .8, y + 2.3, 0x4a86a8, .02); m.ventana(a, b, y + .92, y + 2.2, 0xf0f0ec, { hojas: 2, cuadros: 2, tile: 'cortina', d: .05 }) } })
  }
  e.caja(28.35, 35.15, 8.75, 8.95, -.5, .55, 0x8a5a50)
})
// Casa de azulejo azul con terraza de balaustres.
const balaustresCaO = medido(35.1, 38.9, (e) => {
  baldosas(e, 35.1, 38.9, 0, 4.9, 0x2f5f8f, 0x9fbad0, .3); e.pano(35.1, 38.9, 2.95, 3.05, 0xc9d6de, .03); tableros(e, 35.4, 36, .15, 2.45, 0x8c4a30, 1, .04); tableros(e, 36.6, 38.4, .1, 2.45, 0x7a3f2c, 4, .04); e.ventana(35.45, 36, 3.35, 4.5, hierro, { hojas: 1 }); e.ventana(36.6, 38.4, 3.35, 4.5, hierro, { hojas: 3 }); e.medidor(36.3, 1.95); gabinete(e, 36.3, .95)
  e.caja(35.05, 38.95, 4.9, 5.35, -.8, .9, 0xe6e4dc); e.caja(35.05, 38.95, 6.4, 6.52, .72, .9, 0xf0eee8); e.fino(() => { for (let s = 35.2; s < 38.9; s += .22) { e.g.round(e.X(s), 5.35, 6.4, .81, .05, 0xf0eee8, .035, 6) } }); e.base(() => e.pano(35.05, 38.95, 5.45, 6.4, 0xb9b6ae, .78))
})
// Casa baja de azulejo verdegris.
const verdegrisCaO = medido(38.9, 46.1, (e) => {
  e.pano(38.9, 46.1, 0, 4.6, 0xa9a48e); baldosas(e, 38.9, 46.1, .1, 3.35, 0x7fa3ab, 0xd5e0e2, .42); e.caja(38.85, 46.15, 4.45, 4.62, -.1, .16, 0xb5ae98); e.caja(38.9, 46.1, 3.35, 3.47, 0, .08, 0xc5bfaa); calvas(e, 39, 46, 3.5, 4.4, 16, 0x8f8672)
  e.ventana(40.1, 41.2, 1.5, 2.4, 0x8c4a30, { hojas: 2 }); barrotes(e, 40.1, 41.2, 1.45, 2.45, 0x8c4a30); tableros(e, 42.4, 43.2, .3, 2.65, 0x8c5a36, 2, .04); e.marco(42.35, 43.25, .3, 2.7, .08, hueso, .06); tableros(e, 44.95, 45.65, .15, 2.45, 0x8c5a36, 1, .04); gabinete(e, 44.4, .95); e.medidor(45.9, 1.9); gradas(e, 42.3, 43.4, 2, .3, cemento)
})
// Casa alta de revoque rosado con la tienda del rótulo rojo.
const tiendaCaO = medido(46.1, 53.4, (e) => {
  const c = 0xc4a488
  e.pano(46.1, 53.4, 0, 7.8, c); baldosas(e, 46.1, 53.4, .45, 5.1, 0xcdb092, 0xb39577, .55); e.pano(46.1, 53.4, 0, .45, 0x8f7d6b, .03); e.caja(46, 53.5, 7.6, 7.85, -.1, .16, 0xd3cec2)
  for (const [a, b] of [[47, 48.35], [49.4, 50.8]]) { e.pano(a - .1, b + .1, 3.95, 5.25, hueso, .03); e.ventana(a, b, 4.05, 5.15, hueso, { hojas: 2, cuadros: 2, tile: 'cortina', d: .05 }); poyo(e, a, b, 4.02, hueso) }
  e.pano(46.95, 48.1, .1, 2.35, 0x2c2522, .02); e.persiana(46.95, 48.1, 2.35, 0xb03a34, 1.6); e.caja(46.8, 46.95, .1, 2.3, 0, .5, 0xc0392f); e.caja(48.1, 48.2, .1, 2, 0, .75, 0xc0392f); e.pano(47.15, 47.6, .1, 1.5, 0xc0392f, .1)
  for (const [a, b, y0, y1, k] of [[46.3, 46.75, 1.3, 1.95, 0xb03a34], [46.35, 46.8, 2, 2.6, 0x2f5fa8], [48.35, 48.95, 1.6, 2.2, 0xd8d5cc], [48.4, 48.7, .9, 1.5, 0x3f8f5a], [48.75, 49, 1, 1.5, 0xe0c23a]]) e.pano(a, b, y0, y1, k, .03)
  e.pano(47.32, 47.78, 2.8, 3.22, 0x2f4f9a, .03)
  e.ventana(49.15, 50.4, 1.45, 2.4, 0x8c4a30, { hojas: 3 }); barrotes(e, 49.15, 50.4, 1.4, 2.45, 0x8c4a30); poyo(e, 49.15, 50.4, 1.4, c); tableros(e, 51.75, 52.4, .1, 2.45, 0x7a4a30, 1, .04); gabinete(e, 51.25, 1.05); e.tubo(53.2, 0, 7.6, 0xa9a49a)
})
const listadaCaO = medido(53.4, 55.3, (e) => { const c = 0xc9b48e; e.pano(53.4, 55.3, 0, 5.6, 0xd6c8a8); baldosas(e, 53.4, 55.3, 0, 3.4, c, 0xe0d2b4, .5); e.caja(53.35, 55.35, 5.45, 5.62, -.1, .14, 0xd9d2c0); tableros(e, 54.45, 55.05, .1, 2.15, 0x8c5a36, 1, .04); gabinete(e, 53.85, .8, 0x4d4842); e.ventana(53.5, 53.9, 3.1, 3.9, hueso, { hojas: 1 }) })
// Casa roja de dos plantas: portón gris, cortina roja, mural y balcón.
const rojaCaO = medido(55.3, 68.5, (e) => {
  const r = 0xb34a44, bajo = 0xa83a38
  e.pano(55.3, 68.5, 0, 2.75, bajo); e.pano(56.2, 60.3, 0, .6, 0xbdb5a8, .02); e.pano(60.3, 68.5, 0, .75, 0xb5aa98, .02); e.caja(55.3, 68.5, 2.75, 5.4, -.4, .4, r); e.caja(55.3, 68.5, 2.65, 2.8, 0, .42, 0x9a8f86)
  e.en(.4, (m) => {
    for (const [a, b] of [[56.2, 57.05], [57.8, 58.7], [59.6, 60.9], [61.8, 62.9]]) { m.pano(a - .1, b + .1, 3.5, 4.75, 0xe2d9cc, .02); m.ventana(a, b, 3.62, 4.65, 0x5a4a44, { hojas: 2, tile: 'cortina', d: .05 }); m.caja(a - .15, b + .15, 3.4, 3.52, 0, .14, 0xe2d9cc); m.marco(a - .05, b + .05, 2.9, 3.35, .04, tinte(r, .82), .02, true) }
    m.pano(63.9, 68.2, 2.95, 4.95, 0x7a3432, .02); m.puerta(66.6, 67.35, 4.85, 0x6d5a50, { y0: 2.95, hojas: 1, d: .04 }); m.ventana(64.4, 65.6, 3.75, 4.75, 0x5a4a44); m.baranda(63.9, 68.2, 2.95, .2, .95, hueso, true); for (const s of [59.2, 63.6]) m.tubo(s, -2.4, 2.4, 0x8a8378, .1)
  })
  e.pano(56.2, 57.1, .1, 1.95, 0xb9b4aa, .03); e.fino(() => { e.garabato(56.3, 57, 1.75, 0x3a3a3c, .045); ['SE VENDE', 'ARROZ', 'FIDEOS', 'AZÚCAR', 'ACEITE'].forEach((t, i) => e.texto(t, 56.3, 57.05, 1.6 - i * .22, .13, 0x4a4a4c, .045)) })
  e.persiana(57.25, 58.1, 2.15, 0x9a2f30); e.pano(58.15, 60.35, 2.3, 2.65, 0x3a3432, .02); tableros(e, 58.65, 60.15, .05, 2.2, 0x8a8a92, 2, .04); calvas(e, 58.7, 60.1, .3, 1.6, 9, 0xa05a50); e.medidor(60.55, 1.9)
  for (const [a, b] of [[60.85, 61.45], [62.7, 63.6], [66.5, 67.5]]) { e.ventana(a, b, 1.25, 2.1, hueso); barrotes(e, a, b, 1.2, 2.15, hueso) }
  for (const [a, b] of [[61.75, 62.35], [63.9, 64.5], [65.4, 66], [67.7, 68.3]]) e.puerta(a, b, 2.1, 0x7a6a60, { hojas: 1 }); gabinete(e, 58.35, .8)
  e.tejado(chapa(.7, .75, 0x8a7a70, { fascia: [.12, 0x5a4a42] }), 5.45)
})
// Casa blanca de esquina redondeada, friso granate y zócalo de laja.
const redondaCaO = medido(68.5, 78.7, (e) => {
  const b = 0xe9e6de, gr = 0x6d4038, r = 2.2, w = 1 / e.k
  const c0 = 68.55, y1 = 5.2
  // Cilindro en el arranque y muro retranqueado hacia el oeste.
  const S = c0 + r * w * .35, D = -1.7
  e.caja(68.5, 69, 0, y1, -6, -1.5, b)
  e.curva(S, D, r, 105, -10, 14, 0, .65, gr); e.curva(S, D, r, 105, -10, 14, .65, 2.5, b); e.curva(S, D, r, 105, -10, 14, 2.5, 3.35, (i) => i % 2 ? gr : tinte(gr, 1.25)); e.curva(S, D, r, 105, -10, 14, 3.35, y1, 0xd8d6cf); e.curva(S, D, r + .1, 105, -10, 14, y1 - .1, y1 + .12, 0x9a6a55); e.tapa(S, D, r + .1, 105, -10, 14, y1 + .12, 0xb9b3a8); e.nervios(S, D, r + .02, 105, -10, 14, 2.5, 3.35, b, .07)
  e.curva(S, D, r + .03, 88, 55, 4, 1.25, 2.25, 0x4d5a5c); e.curva(S, D, r + .03, 32, 12, 3, 1.25, 2.25, 0x4d5a5c); e.fino(() => { e.nervios(S, D, r + .1, 88, 55, 10, 1.2, 2.3, 0x2c3b33, .025); e.nervios(S, D, r + .1, 32, 12, 7, 1.2, 2.3, 0x2c3b33, .025) })
  e.caja(68.6, 78.7, 0, 4.6, -7, -1.6, b)
  e.en(-1.6, (m) => {
    m.laja(71, 78.7, 0, .6, 0x8a5a4c, hueso, .03); m.pano(71, 78.7, 2.45, 3.3, gr, .02); m.fino(() => { for (let s = 71.2; s < 78.7; s += .62) m.pano(s, s + .1, 2.45, 3.3, b, .03) }); m.pano(71, 78.7, 3.3, 4.6, 0xd8d6cf, .015); m.caja(71, 78.7, 4.5, 4.68, -.1, .12, 0x9a6a55)
    for (const [a, c] of [[71.6, 72.4], [77, 77.6]]) m.puerta(a, c, 2.15, 0x3a4a42, { hojas: 1 }); for (const [a, c] of [[73.2, 74.3], [75, 76.3]]) { m.ventana(a, c, 1.15, 2.1, 0x2c3b33); barrotes(m, a, c, 1.1, 2.15, 0x2c3b33) }
    m.garabato(77.7, 78.6, 1.7, 0x4aa08a)
  })
  e.caja(70.6, 78.7, 0, .05, -1.6, 0, cemento)
})
// Casa de sillar gris con el techo vencido.
const vencidaCaO = medido(78.7, 82.8, (e) => {
  const c = 0x9c9386
  e.pano(78.7, 82.8, 0, 3.2, c); e.trama(78.7, 80.6, 0, 1.15, 0xb5a994, 'piedra', 1.1, .55, .04); e.trama(81.7, 82.8, 0, 1.6, 0xaaa69b, 'piedra', 1.1, .55, .04); e.pano(78.7, 82.8, 3.2, 4.15, 0xc9c4b8, .03); e.pano(79.3, 82.2, 3.55, 4, 0x2a2624, .04); calvas(e, 78.8, 82.7, 1.1, 3.1, 24, 0x7f7566)
  e.ventana(79.6, 80.4, 1.7, 2.75, hueso, { hojas: 2, cuadros: 3 }); e.puerta(80.85, 81.65, 2.8, 0x5d2a28, { y0: .1, montante: .55 }); gabinete(e, 79, .8); e.numero(80.6, 3, '1179')
  e.cara([[78.6, 5, -4], [82.9, 5, -4], [82.9, 4.2, .35], [78.6, 4.2, .35]], 0x8a6a55); e.cara([[82.9, 4.15, .35], [82.9, 4.95, -4], [78.6, 4.95, -4], [78.6, 4.15, .35]], 0x4a3a32)
  e.caja(81.9, 82.75, .05, .85, .15, .75, 0x2f6fae); e.caja(81.85, 82.8, .82, .9, .1, .8, 0x2a5f9a)
})
// Casa amarilla de balcón corrido sobre portones de cedro.
const balconCaO = medido(82.8, 90.6, (e) => {
  const c = 0xe2c88c
  e.pano(82.8, 90.6, 0, 3, 0xd9d4c6); tableros(e, 83.1, 85.6, .05, 2.45, 0xc08a45, 4, .04); e.laja(85.9, 87.1, 0, 1, 0xb5b0a4, 0x7a766c, .03); e.ventana(86.1, 86.95, 1.35, 2.2, hierro); tableros(e, 87.4, 88.2, .05, 2.45, 0xb07a3f, 1, .04); e.laja(88.5, 90.6, 0, 1, 0xb5b0a4, 0x7a766c, .03); e.ventana(88.8, 90, 1.35, 2.2, hierro)
  e.pano(82.8, 90.6, 2.95, 6.9, 0x7a4038); baldosas(e, 82.8, 90.6, 3.3, 6.6, 0x7d4238, 0xb98a7a, .25); for (const [a, b] of [[83.4, 85], [85.7, 87.6], [88.4, 90]]) { e.pano(a - .1, b + .1, 4.3, 5.9, c, .03); e.ventana(a, b, 4.4, 5.8, hueso, { hojas: 3, cuadros: 2, d: .05 }) }
  e.caja(82.8, 90.6, 2.85, 3.25, 0, 1.05, c); e.baranda(82.8, 90.6, 3.25, 1, .95, hueso, true); for (const s of [82.85, 90.55]) e.caja(s - .04, s + .04, 3.25, 4.2, 0, 1.02, hueso)
  e.cara([[82.6, 8.2, -4], [90.8, 8.2, -4], [90.8, 6.75, 1.35], [82.6, 6.75, 1.35]], 0x9b9088); e.cara([[90.8, 6.7, 1.35], [90.8, 8.15, -4], [82.6, 8.15, -4], [82.6, 6.7, 1.35]], 0xe6d6a4); e.caja(82.6, 90.8, 6.62, 6.85, 1.28, 1.4, hueso)
})

// --- Cuesta de Petot ----------------------------------------------------------------
// Reserva del costado de SERMEF: lo dibuja el estilo de la esquina.
const jardinCaO = () => {}
// Edificio rosado de miradores, con puertas enrejadas en el bajo.
const rosadoAltoCaO = medido(0, 11, (e) => {
  const r = 0xdc9c94, cr = 0xe9ddcf
  e.pano(0, 11, 0, 3, r); for (const a of [1.3, 4.6, 7.8]) { tableros(e, a, a + 1.5, .1, 2.45, 0x7a3a30, 2, .04); if (a > 2) barrotes(e, a - .1, a + 1.6, .1, 2.5) } for (const y of [1, 1.45, 1.9]) e.medidor(.8, y)
  for (let k = 0; k < 3; k++) { const y = 3 + k * 2.75; e.caja(0, 11, y, y + 2.75, -.4, .75, k % 2 ? tinte(cr, .98) : cr); e.en(.75, (m) => { m.pano(0, 11, y, y + .2, r, .02); for (const a of [.9, 4.4, 7.9]) { m.pano(a - .25, a - .1, y + .5, y + 2.55, r, .03); m.pano(a + 1.9, a + 2.05, y + .5, y + 2.55, r, .03); m.ventana(a, a + 1.8, y + .85, y + 2.4, 0x7a3a30, { hojas: 2, cuadros: 2 }) } }) }
  e.caja(-.1, 11.1, 11.2, 11.5, -.5, .95, r)
})
// Edificio de vidrio azul sobre portón verde.
const vidrioCaO = medido(11, 20, (e) => {
  e.pano(11, 20, 0, 2.9, 0x8fae4f); e.vano('porton', 11.8, 15, .05, 2.6, 0x5f8a3a, {}); tableros(e, 16, 17, .05, 2.4, 0x5f8a3a, 1, .04); e.persiana(17.6, 19.6, 2.5, 0x9aa0a0)
  e.caja(11, 20, 2.9, 14, -.4, .6, 0x4f6f86); e.en(.6, (m) => { m.pano(11.1, 19.9, 3.1, 13.8, 0x3f7a9a, .02); m.fino(() => m.reticula(11.1, 19.9, 3.1, 13.8, 6, [4.6, 5.8, 7.3, 8.5, 10, 11.2, 12.7], 0x9fb3bd, .04)); for (const y of [5.6, 8.3, 11]) m.pano(11.1, 19.9, y, y + .3, 0x2f5a74, .03) }); e.caja(10.95, 20.05, 13.9, 14.2, -.5, .7, 0x8fa3ad)
})
// Muro de adobe con contrafuertes y portón de calamina.
const tapiaCuestaCaO = medido(37, 58, (e) => {
  e.caja(37, 44.5, 0, 2.5, -.1, -.02, 0x9aa3a6); e.fino(() => { for (let s = 37.1; s < 44.4; s += .2) e.pano(s, s + .07, 0, 2.5, 0x7d878a, .005) }); for (const s of [37, 40.7, 44.5]) e.caja(s - .08, s + .08, 0, 3, -.15, .06, 0x7a6048)
  e.caja(44.5, 58, 0, 3, -.45, 0, 0xa98a68); e.trama(44.5, 58, 0, 3, 0xd9b48c, 'ladrillo', 1.9, 1.7, .01); e.trama(44.5, 58, 0, .7, 0x9a8a74, 'piedra', 1.4, .7, .05); calvas(e, 44.7, 57.8, .6, 2.9, 24, 0x8d7355); e.caja(44.5, 58, 2.98, 3.12, -.5, .08, 0x9a6a50); gabinete(e, 54.6, 1.5)
})
// Estructura de hormigón a medio cerrar con tabiques de ladrillo.
const esqueletoCaO = medido(25, 37, (e) => {
  e.pano(25, 37, 0, 3, 0xb0674f); e.trama(25, 37, 0, 3, 0xf0e2d6, 'ladrillo', 1.9, 1.3, .014); e.vano('chapa', 26, 29, .05, 2.6, 0x7d878a, {}); e.puerta(34, 35, 2.3, 0x5a4034, { hojas: 1 })
  for (let k = 0; k < 3; k++) { const y = 3 + k * 2.9; e.caja(25, 37, y, y + .3, -.5, .9, 0xa39e94); e.caja(25, 37, y + .3, y + 2.9, -5, -.2, 0x4a4038); for (const [a, b] of [[25, 28.5], [31.2, 35]]) { e.caja(a, b, y + .3, y + 1.6 + (k ? 0 : 1.3), -.2, .1, 0xb0674f); e.en(.1, (m) => m.trama(a, b, y + .3, y + 1.6 + (k ? 0 : 1.3), 0xf0e2d6, 'ladrillo', 1.9, 1.3, .012)) } for (const s of [25.2, 29, 33, 36.8]) e.caja(s - .18, s + .18, y + .3, y + 2.9, -.2, .16, 0xa39e94) }
  e.caja(25, 37, 11.7, 12, -5, .9, 0xa39e94)
})
export const fachadasCaroOeste = {
  azulTigoCaO, portadaCaO, costillasCaO, ladrilloCaO, naranjaCaO, amarillaCaO, rosadaCaO, modillonesCaO, adobeCaO, sermefCaO,
  sonrieCaO, encaladaCaO, ventanucosCaO, tapiaBlancaCaO, beigeCaO, celesteCaO, balaustresCaO, verdegrisCaO, tiendaCaO, listadaCaO, rojaCaO, redondaCaO, vencidaCaO, balconCaO,
  jardinCaO, rosadoAltoCaO, vidrioCaO, tapiaCuestaCaO, esqueletoCaO,
}
