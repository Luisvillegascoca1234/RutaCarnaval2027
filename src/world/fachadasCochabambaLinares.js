import { medido, tinte } from './piezasAyacuchoMercado'
import { calvas } from './piezasPetotMercado'
import { cornisas, tramoColiseum } from './fachadasPetotCaro'
import { baldosas, barrotes, chapa, gabinete, gradas, poyo, tableros, vidriera } from './piezasCaroOeste'

// Cochabamba entre Petot y Linares y Linares entre Cochabamba y Ayacucho, de
// julio de 2015 (ver cochabambaLinares.js y fuentes-centro.md). s son metros de
// izquierda a derecha en el alzado de cada acera; las cotas, desde la vereda.
const hueso = 0xeeece4, tinta = 0x2b2c30, granate = 0x6b3431, pardo = 0x5a4034, hierro = 0x353638, cemento = 0x9b968b, lad = 0xb0674f, claro = 0xf0e2d6
const ladrillo = (e, a, b, y0, y1, d = .012) => { e.pano(a, b, y0, y1, lad, d - .004); e.trama(a, b, y0, y1, claro, 'ladrillo', 1.9, 1.3, d) }
const letras = (e, lista, c = 0xe9eef2) => e.fino(() => { for (const [t, a, b, y, h] of lista) e.texto(t, a, b, y, h, c, .045) })

// --- Cochabamba, acera norte (Linares a Petot) --------------------------------------
// Edificio de cristal en bandas verdes, con marquesina y esquina en chaflán.
const cristalCoL = medido(0, 13.2, (e) => {
  const teal = 0x2f7f8a, noche = 0x1d2b3d, bl = 0xe3e1da, fondo = 14, x = 4
  // El bajo se retira para dejar sitio a la vereda de mosaico y las gradas.
  e.caja(x, 13.2, 0, 5, -fondo, 0, bl); e.cara([[x, 0, 0], [x - 2.6, 0, -4], [x - 2.6, 5, -4], [x, 5, 0]].reverse(), bl)
  baldosas(e, x, 13.2, 0, 1.55, 0x3c5a48, 0x6f8a74, .3); tableros(e, 4.5, 5.9, .05, 2.3, 0x6b4a2a, 2, .05); e.fino(() => e.g.ring(e.X(5.2), 1.5, .1, 0, 0, .32, 0x8a6338, 14))
  e.pano(4.3, 6.8, 3.05, 4.5, noche, .03); e.fino(() => e.reticula(4.3, 6.8, 3.05, 4.5, 3, [], 0x5a6068, .05))
  e.pano(7.4, 9.5, .05, 2.6, 0x2a2523, .02); barrotes(e, 7.4, 9.5, .05, 2.6, 0x6b3a30, .12, .11); e.persiana(9.9, 12.7, 2.6, 0x8c4034)
  // Marquesina inclinada de vidrio.
  e.cara([[6.9, 2.95, 1.25], [13.2, 2.95, 1.25], [13.2, 4.95, .35], [6.9, 4.95, .35]], 0x2f6f86); e.cara([[13.2, 2.9, 1.25], [6.9, 2.9, 1.25], [6.9, 4.9, .35], [13.2, 4.9, .35]], 0x24505f); e.caja(6.85, 13.25, 2.55, 2.95, 0, 1.3, 0xc9ccc6); e.fino(() => { for (let s = 7.6; s < 13; s += .8) e.cara([[s, 2.97, 1.28], [s + .05, 2.97, 1.28], [s + .05, 4.97, .38], [s, 4.97, .38]], 0x7fa3ad) })
  // Torre de vidrio de bandas alternas y chaflán hacia Linares.
  const pisos = [[5, 6.4, noche], [6.4, 8.1, teal], [8.1, 9.5, noche], [9.5, 11.2, teal], [11.2, 12.6, noche], [12.6, 14.4, teal]]
  e.caja(4, 13.2, 4.98, 14.6, -fondo, .5, noche)
  for (const [y0, y1, c] of pisos) {
    e.en(.5, (m) => vidriera(m, 4, 13.2, y0, y1, 7, c, tinte(c, 1.4)))
    e.pliegue(1, -3.6, 4, .5, (m) => { m.pano(1, 4, y0, y1, tinte(c, .92), .01); m.fino(() => m.reticula(1, 4, y0, y1, 3, [], tinte(c, 1.4), .03)) })
  }
  e.en(.5, (m) => { for (const s of [9.3, 9.9]) m.caja(s - .1, s + .1, 4.9, 14.6, 0, .14, bl) }); e.caja(3.95, 13.25, 14.4, 14.75, -fondo, .6, 0x9fa9a8); e.cara([[4, 14.7, .5], [1, 14.7, -3.6], [1, 14.7, -fondo], [4, 14.7, -fondo]].reverse(), 0x9fa9a8)
  // Mosaico de la vereda y gradas hacia la calle alta.
  e.fino(() => { for (let k = 0; k < 7; k++) e.cara([[3.2 + k * 1.1, .03, .1], [4.3 + k * 1.1, .03, .1], [3.75 + k * 1.1, .03, 1.5], [3.75 + k * 1.1, .03, 1.5]], k % 2 ? 0x9fb0c4 : 0xd6d2c6) })
  for (let k = 0; k < 6; k++) e.caja(.2, 3.1, 0, .14 * (k + 1), -.7 - k * .55, -.15 - k * .55, k % 2 ? 0xb5aea0 : 0xa59d8f)
})
// Edificio crema de ventanas orladas, en dos cuerpos.
const orladasCoL = medido(13.2, 22.2, (e) => {
  const c = 0xe2c896
  e.pano(13.2, 22.2, 0, 2.9, 0x26332f); baldosas(e, 16.2, 22.2, 0, 2.9, 0x26332f, 0x5c6b63, .3); tableros(e, 13.5, 16, .05, 2.4, 0x5d2f2c, 4, .04); e.puerta(16.5, 17.2, 2.4, 0x5d4a40, { hojas: 1, montante: .4 }); e.persiana(18.1, 20.2, 2.75, 0x8c4a3c); gabinete(e, 17.6, 1); e.pano(20.8, 21.7, 1.7, 2.7, 0x3a4a50, .03)
  for (const [a, b, v] of [[13.2, 16.9, .35], [16.9, 22.2, .85]]) {
    e.caja(a, b, 2.9, 12, -.5, v, v > .5 ? c : tinte(c, .96))
    e.en(v, (m) => { for (let k = 0; k < 3; k++) { const y = 3.9 + k * 2.95, [p, q] = v > .5 ? [17.6, 21.4] : [14.2, 16.3]; m.pano(p - .14, q + .14, y - .14, y + 1.54, hueso, .03); m.ventana(p, q, y, y + 1.4, 0x6b4636, { hojas: v > .5 ? 4 : 3, cuadros: 2, tile: 'cortina', d: .05 }) } })
  }
  e.caja(13.15, 22.25, 11.95, 12.25, -.5, .95, tinte(c, .9))
})
// Edificio de colores: miradores de ladrillo en dientes y cilindro de vidrio.
const mestizoCoL = medido(22.2, 29.2, (e) => {
  const c = 0xe6d3a4, rosa = 0xd9a08c, oro = 0xb5803f, v = .8
  e.pano(22.2, 29.2, 0, 3.4, 0xe9e2d2); baldosas(e, 25.3, 29.2, .9, 3, 0xeae4d4, 0xc9bfa9, .3); e.pano(22.5, 25.1, .05, 3, 0x4a3a30, .02); e.fino(() => { for (let k = 0; k < 9; k++) { e.linea(22.5, .1 + k * .34, 25.1, .1 + ((k + 4) % 9) * .34, .02, 0x7a6048, .04) } e.marco(22.5, 25.1, .05, 3, .08, 0x2f2622, .05, true) }); e.persiana(26.2, 28.3, 2.7, 0xa5a9a8); e.pano(25.3, 29.2, .82, .92, 0x8a3a30, .03)
  e.caja(22.2, 29.2, 3.4, 16.8, -.5, v, c)
  e.en(v, (m) => {
    m.pano(22.2, 29.2, 3.25, 3.42, 0x9a4a3c, .03)
    for (let k = 0; k < 4; k++) {
      const y = 3.42 + k * 3.3
      for (const [a, b] of [[22.35, 24.6], [27.4, 29.1]]) {
        m.pano(a, b, y, y + .7, rosa, .02); m.fino(() => { for (let i = 0; i < 5; i++) m.g.ring(m.X(a + (b - a) * (i + .5) / 5), y + .34, .05, 0, 0, .12, 0x3a3a3c, 8) })
        m.caja(a - .05, b + .05, y + .72, y + .86, 0, .16, oro); m.caja(a + .15, b - .15, y + .86, y + 1, 0, .11, oro); m.ventana(a + .25, b - .25, y + 1.15, y + 2.5, 0x7a4a34, { hojas: 3, cuadros: 2 }); m.pano(a, b, y + 2.62, y + 2.75, oro, .05); m.trama(a, b, y + 2.8, y + 3.2, 0xe9c9a6, 'ladrillo', 1.4, .8, .03)
      }
    }
  })
  e.curva(26, v, .95, 180, 0, 8, 3.7, 16.4, (i) => i % 2 ? 0x4a6072 : 0x5f7788); e.nervios(26, v, .97, 180, 0, 8, 3.7, 16.4, 0x9fb0b8, .04); for (const y of [3.7, 7.1, 10.4, 13.7, 16.3]) e.curva(26, v, 1, 180, 0, 8, y, y + .25, 0x22466b)
  e.tapa(26, v, 1, 180, 0, 8, 3.7, 0x22466b); e.caja(22.15, 29.25, 16.75, 17.05, -.5, v + .15, oro)
})
// Casa de bloque con el cartel de mayorista.
const bloqueCoL = medido(29.2, 37.7, (e) => {
  const c = 0xa39a84
  e.pano(29.2, 37.7, 0, 7, c); e.trama(29.2, 37.7, 0, 7, 0xb5ac96, 'piedra', 1.9, 1.2, .014); e.caja(29.15, 37.75, 6.85, 7.05, -.1, .12, 0xb9b09c); e.caja(29.2, 37.7, 5.1, 5.2, 0, .08, 0xb9b09c); e.caja(29.2, 37.7, 2.65, 2.78, 0, .1, 0xb9b09c)
  for (const [a, b] of [[30.2, 31.4], [33, 34.3], [36, 37]]) e.ventana(a, b, 4.05, 5.05, 0x7a5a40, { hojas: 3, tile: 'cortina' })
  e.pano(29.95, 32.65, .1, 2.6, 0x3b2f28, .02); tableros(e, 30.05, 32.55, .1, 2.5, 0x5d4030, 4, .03); barrotes(e, 29.95, 32.65, .1, 2.6, 0x2f2d2c, .16, .16); e.ventana(33.3, 35.2, 1.05, 2.4, pardo, { hojas: 3 }); barrotes(e, 33.3, 35.2, 1, 2.45, 0x2f2d2c, .15, .12); e.puerta(36.35, 37.25, 2.45, 0x6b4030, { hojas: 1 })
  e.rotulo(30.35, 32, 3, 4, 0xe9f0f4, [['mayorista', .2, 0x24407a, .24], ['autorizado', .16, 0x24407a, .02]], .08); e.pano(31.35, 31.85, 3.15, 3.45, 0x2f7fb8, .1); e.garabato(33.2, 35.4, .7, 0x5a5648); e.medidor(37.5, 1.2)
})
// Edificio rojo y crema de balcones escalonados y portón de chapa clara.
const rojiblancoCoL = medido(37.7, 42, (e) => {
  const r = 0xb5303a, c = 0xe3cf9f, v = .6
  e.pano(37.7, 42, 0, 4, 0xd6c18f); e.pano(37.7, 39, 0, 4, 0xe9dcc0, .01); for (const y of [.7, 1.4, 2.1, 2.8]) e.pano(37.7, 39, y, y + .14, 0x9a4038, .02); e.ventana(38, 38.8, 2.5, 3.6, 0x2a2a30)
  e.pano(39.1, 41.9, .1, 4, 0x55503e, .02); e.fino(() => { for (let s = 39.2; s < 41.9; s += .19) e.pano(s, s + .07, 1.35, 3.95, 0xd9c37f, .05) }); e.pano(39.1, 41.9, .1, 1.35, 0xcdb56f, .05); for (const y of [1.35, 3, 3.6]) e.pano(39.1, 41.9, y, y + .1, 0xd9c37f, .06); e.linea(39.3, 1.5, 40.4, 3, .1, 0xe6d290, .06); e.linea(41.7, 1.5, 40.6, 3, .1, 0xe6d290, .06)
  e.caja(37.7, 42, 4, 16.8, -.5, v, c)
  e.en(v, (m) => {
    baldosas(m, 40.2, 41.9, 4.6, 16.4, 0xb8283a, 0xe39a9f, .32)
    for (let k = 0; k < 4; k++) { const y = 4.15 + k * 3.1; m.caja(37.6, 40.25, y, y + .95, 0, .4, k % 2 ? hueso : c); m.caja(37.55, 40.3, y + .95, y + 1.1, 0, .46, r); m.caja(37.55, 40.3, y - .12, y, 0, .46, r); m.pano(37.7, 40.2, y + 1.15, y + 2.85, 0x3a3f46, .02); m.fino(() => m.reticula(37.7, 40.2, y + 1.15, y + 2.85, 3, [y + 2.2], hierro, .04)) }
  }); e.caja(37.6, 42.1, 16.7, 17, -.5, v + .3, r)
})
// Obra de ladrillo con galería de vidrio y el último piso abierto.
const galeriaObraCoL = medido(42, 46.4, (e) => {
  e.pano(42, 46.4, 0, 4, 0x8f877a); calvas(e, 42.1, 46.3, 2.7, 3.9, 14, 0xa89f90); e.pano(42.2, 44.4, .05, 2.6, 0x3a332e, .02); barrotes(e, 42.2, 44.4, .05, 2.6, 0xb09a7a, .08, .15); e.pano(44.8, 46.2, .05, 2.6, 0x3a2f2a, .02); barrotes(e, 44.8, 46.2, .05, 2.6, 0x9a5a38, .08, .12); e.fino(() => { for (const y of [.7, 1.4, 2]) for (const s of [45.15, 45.85]) e.g.ring(e.X(s), y, .1, 0, 0, .2, 0x9a5a38, 10) })
  e.rotulo(44.65, 46.15, 2.8, 3.7, 0x9fc25a, [['FELICIDADES', .2, 0xb03a34, .15], ['PASTELERÍA', .14, 0x24407a, -.2]], .1)
  e.caja(42, 46.4, 3.95, 4.15, -.4, .35, 0xa39e94); ladrillo(e, 42, 46.4, 4.15, 7.9); vidriera(e, 42.25, 46.1, 4.25, 7.1, 4, 0x7f9a94, 0xb9c4c0, .03, [6.3]); e.fino(() => { for (const s of [42.9, 44.6, 45.6]) e.pano(s, s + .5, 4.3, 6.3, 0xb58a7c, .035) })
  e.caja(42, 46.4, 7.9, 8.1, -5, .2, 0xa39e94); e.caja(42, 46.4, 8.1, 10.8, -5, -4.7, 0x7a5c48); for (const s of [42.15, 46.25]) e.caja(s - .15, s + .15, 8.1, 10.9, -.3, 0, 0xa39e94); e.cara([[41.8, 10.8, .4], [46.6, 10.8, .4], [46.6, 11.7, -5], [41.8, 11.7, -5]], 0x9a8a78); e.cara([[46.6, 10.75, .4], [41.8, 10.75, .4], [41.8, 11.65, -5], [46.6, 11.65, -5]], 0xa57a4c)
  e.fino(() => { for (let s = 42.2; s < 46.4; s += .5) e.cara([[s + .08, 10.7, .35], [s, 10.7, .35], [s, 11.6, -4.9], [s + .08, 11.6, -4.9]], 0x6b4a30) })
})
// Bloque de ladrillo y vidrio azul con el portal turquesa.
const azuladoCoL = medido(46.4, 53.5, (e) => {
  e.pano(46.4, 53.5, 0, 4.1, 0x8f887d); calvas(e, 46.5, 53.4, 3, 4, 14, 0xa89f90); e.persiana(46.7, 49.1, 2.55, 0xb0b3b1); tableros(e, 49.5, 50.8, .15, 2.35, 0xb5793a, 2, .04); e.pano(51.1, 53.3, 0, 3, 0x7fa39a, .02); e.caja(51, 53.4, 2.85, 3.05, 0, .16, 0x8fb0a6); e.pano(51.4, 53, .1, 2.3, 0x2c2b2a, .03); barrotes(e, 51.4, 53, .1, 2.3, 0x4a4a4c, .1, .12); e.garabato(51.2, 51.4, 1.6, tinta)
  for (let k = 0; k < 4; k++) { const y = 4.1 + k * 2.85; e.caja(46.4, 53.5, y, y + .18, -.4, .12, 0xa39e94); e.caja(46.4, 53.5, y + .18, y + 2.85, -.4, 0, lad); ladrillo(e, 46.4, 53.5, y + .18, y + 2.85); for (const [a, b] of [[46.7, 50.4], [50.7, 53.2]]) vidriera(e, a, b, y + .65, y + 2.5, 3, 0x38597a, 0x26323f, .03) }
  e.caja(46.35, 53.55, 15.5, 15.75, -.4, .2, 0xa39e94)
})
// Obra gris de losas curvas y plásticos en los huecos.
const obraCurvaCoL = medido(53.5, 67.5, (e) => {
  const g = 0x8b8478
  e.pano(53.5, 67.5, 0, 5.3, g); calvas(e, 53.7, 67.3, .3, 5.1, 44, 0x9f978a); e.caja(57.4, 67.5, 3.2, 3.42, 0, .7, 0x77705f); for (const s of [57.6, 60.6, 64.3, 67.3]) e.caja(s - .06, s + .06, 0, 3.25, .5, .62, 0x7a6048)
  e.pano(54, 57.1, .05, 3.2, 0x8a5a30, .02); e.fino(() => { for (let k = 0; k < 18; k++) { const y = .1 + k * .17; e.linea(54, y, 55.5, y + 1.1 > 3.2 ? 3.2 : y + 1.1, .02, 0x6b4424, .035); e.linea(57.1, y, 55.6, y + 1.1 > 3.2 ? 3.2 : y + 1.1, .02, 0x6b4424, .035) } e.pano(55.52, 55.58, .05, 3.2, 0x4a3020, .04) }); e.pano(54, 57, 3.35, 4.5, 0x8fa3b0, .06)
  for (const [a, b] of [[58, 60.2], [61.3, 63.4], [65, 66.9]]) e.persiana(a, b, 2.9, 0xa9acaa); for (const [a, b, c] of [[57.8, 59.7, 0xb9ab8c], [61.2, 63, 0xa39a90], [64.7, 66.6, 0x3a332e]]) e.pano(a, b, 3.75, 4.6, c, .02)
  for (let k = 0; k < 3; k++) {
    const y = 5.3 + k * 3
    e.caja(53.5, 67.5, y, y + .32, -.5, .85, 0xb9b4a8); for (const [a, b] of [[53.6, 57.2], [63.2, 67.2]]) { e.curva((a + b) / 2, .8, 1, 180, 0, 8, y - .05, y + .4, 0xc2bcaf, 1.75); e.tapa((a + b) / 2, .8, 1, 180, 0, 8, y - .05, 0x9f998d, 1.75); e.tapa((a + b) / 2, .8, 1, 180, 0, 8, y + .4, 0xb9b4a8, 1.75) }
    e.caja(53.5, 67.5, y + .32, y + 3, -.5, .2, g)
    e.en(.2, (m) => { for (const [a, b, c] of [[53.9, 57, 0xdfe3e2], [57.4, 63, 0x5a6a72], [63.4, 67, 0xe3e6e4]]) { vidriera(m, a, b, y + .75, y + 2.75, Math.round((b - a) / .95), c, 0x8a7a62, .02, [y + 1.6]); if (k === 0 && c > 0xd00000) m.fino(() => { for (let i = 0; i < 5; i++) m.linea(a + .3 + i * .6, y + .9, a + .7 + i * .5, y + 2.6, .025, 0xa5b0b2, .05) }) } m.pano(57.3, 63.1, y + .34, y + .75, 0xd6cf9f, .03) })
  }
  e.caja(53.5, 67.5, 14.3, 14.55, -.5, 1, 0xb9b4a8)
})
// Coliseum: el costado de Cochabamba, con los mismos arcos que en Petot.
const coliseumCoL = medido(67.5, 85.95, (e) => {
  const n = 9, w = 18.45 / n
  for (let i = 0; i < n; i++) tramoColiseum(e, 67.5 + i * w, 67.5 + (i + 1) * w, { ventana: i % 2 === 0, bajo: i === 7 ? 'puerta' : 'piedra' })
  for (const [y, h, d] of cornisas) e.caja(67.4, 85.95, y, y + h, 0, d, 0xeadfca)
  e.fino(() => { for (let s = 67.7; s < 85.9; s += .85) e.caja(s, s + .4, 13, 13.14, 0, .12, 0xeadfca) })
})

// --- Cochabamba, acera sur (Petot a Linares) ----------------------------------------
const verdegrisCoL = medido(3, 20.2, (e) => {
  const c = 0xb7bfb2, z = 0x93a296
  e.pano(3, 14.7, 0, 5.5, c); e.pano(14.7, 20.2, 0, 6.1, tinte(c, .98)); e.caja(3, 14.7, 5.38, 5.58, -.1, .16, 0xe0ddd2); e.caja(14.65, 20.25, 6, 6.2, -.1, .16, 0xe0ddd2); e.pano(3, 14.9, 0, 1.4, z, .03); e.pano(14.9, 20.2, 0, 1.1, z, .03)
  e.ventana(5.2, 6.9, 1.7, 2.85, 0x7a3a34, { hojas: 4 }); barrotes(e, 5.2, 6.9, 1.65, 2.9, 0x7a3a34, .1, .1); e.pano(10.75, 12.7, .1, 2.35, z, .04); tableros(e, 10.95, 12.5, .1, 2.2, 0x7d2f2c, 2, .05); e.pano(15.35, 17.95, .1, 2.8, 0x8f3a34, .03); e.fino(() => { for (let s = 15.4; s < 17.9; s += .62) e.marco(s, s + .6, .15, 2.75, .04, 0x5d2420, .05, true) }); gabinete(e, 14.7, .85); calvas(e, 3.2, 20, 1.5, 5.2, 14, 0xaab3a5)
})
const pretilRosaCoL = medido(20.2, 35.6, (e) => {
  const c = 0xcfc3b2, r = 0xc99a7c
  e.pano(20.2, 35.6, 0, 5.4, c); e.trama(20.2, 35.6, 0, 1.15, 0xb0a48c, 'piedra', 1.4, .7, .05); calvas(e, 20.4, 35.4, 1.2, 4, 70, 0xa9a29a); calvas(e, 20.4, 35.4, 1.1, 3.8, 34, 0x8f8a84); e.caja(20.15, 35.65, 4.15, 4.3, 0, .12, 0xb58a70); e.pano(20.2, 35.6, 4.3, 5.3, r, .03); calvas(e, 20.4, 35.4, 4.35, 5.2, 40, 0xd9b896); e.caja(20.15, 35.65, 5.25, 5.42, -.1, .16, 0xb07a60)
  for (const [a, b] of [[21.7, 22.8], [24.1, 25.2], [29.4, 30.5], [32.3, 33.4]]) { e.ventana(a, b, 1.6, 2.95, granate); e.fino(() => { for (let y = 1.7; y < 2.95; y += .16) e.pano(a - .05, b + .05, y, y + .03, 0x7a3a34, .14); for (const s of [a + .3, b - .3]) e.pano(s, s + .03, 1.6, 2.95, 0x7a3a34, .145) }); e.caja(a - .15, b + .15, 3.05, 3.15, 0, .2, 0x9a7a62) }
  tableros(e, 26.75, 27.55, .15, 2.75, 0x5d2f2a, 1, .04); e.caja(26.5, 27.8, 2.95, 3.1, 0, .22, 0x9a7a62); e.caja(28.05, 28.2, 0, 5.2, 0, .14, 0xa89a88); e.medidor(28.5, 1.9)
})
const rosaRejasCoL = medido(35.6, 44.8, (e) => {
  const c = 0xdcb39c, p = 0xe3beaa
  // Cuerpo retirado de dos plantas, visto sobre los portones.
  e.caja(35.6, 44.8, 0, 5.4, -9, -3.2, tinte(c, .95)); e.en(-3.2, (m) => { m.caja(39.2, 44.8, 2.6, 3.1, 0, .9, p); for (const [a, b] of [[39.8, 41.8], [42.6, 44.4]]) m.ventana(a, b, 3.5, 4.5, 0x4a4a4c, { hojas: 3 }); m.pano(39.8, 44.4, .1, 2.4, 0x6b4a3a, .02); m.caja(35.6, 44.8, 5.2, 5.4, 0, .3, p) })
  e.caja(35.6, 39.4, 0, 2.75, -3.4, 0, c); e.caja(35.5, 39.5, 2.75, 3.15, -3.4, .9, p); e.caja(35.5, 39.5, 3.15, 3.6, .75, .9, p); e.caja(35.6, 39.4, 3.15, 4.9, -3.4, -.6, c); e.en(-.6, (m) => m.ventana(36.3, 38.7, 3.55, 4.4, 0x4a4a4c, { hojas: 4 })); e.caja(35.5, 39.5, 4.8, 5, -3.4, .1, p)
  baldosas(e, 35.6, 39.4, 0, .75, 0xc98f7a, 0xe6cdbd, .28); e.pano(36.15, 38.9, 1.05, 2.45, hueso, .02); e.ventana(36.3, 38.75, 1.15, 2.35, 0x3a3a3c, { hojas: 4, tile: 'cortina', d: .04 }); poyo(e, 36.3, 38.75, 1.1, p)
  e.caja(39.4, 39.7, 0, 2.9, -.3, .02, p); e.caja(40.5, 40.8, 0, 2.9, -.3, .02, p); e.caja(44.5, 44.8, 0, 2.9, -.3, .02, p)
  e.fino(() => { for (const [a, b] of [[39.7, 40.5], [40.8, 44.5]]) { for (let s = a + .06; s < b; s += .13) e.caja(s - .02, s + .02, .12, 2.35, -.12, -.08, 0x3a2f2d); for (const y of [.15, 1.1, 2.3]) e.caja(a, b, y, y + .06, -.13, -.07, 0x3a2f2d) } }); e.base(() => { e.pano(39.7, 40.5, .12, 1.1, 0x4a3a36, -.1); e.pano(40.8, 44.5, .12, 1.1, 0x4a3a36, -.1) })
})
const tresVanosCoL = medido(44.8, 49.6, (e) => {
  const c = 0xe2d6c6
  e.pano(44.8, 49.6, 0, 5.3, c); e.pano(44.8, 49.6, 0, .55, 0xb58a84, .03); e.caja(44.75, 49.65, 5.1, 5.35, -.1, .2, hueso); for (const [a, b] of [[45, 46.3], [46.55, 47.9], [48.1, 49.35]]) { e.pano(a - .08, b + .08, 3.5, 4.7, hueso, .02); e.ventana(a, b, 3.6, 4.6, 0x4a4038, { hojas: 3, d: .04 }) } e.caja(44.8, 49.6, 3.3, 3.45, 0, .1, hueso)
  e.pano(45.6, 47.85, .1, 2.5, hueso, .02); e.persiana(45.75, 47.7, 2.3, 0xc9ccc9); e.puerta(48.2, 49.1, 2.35, 0xb9bcb8, { hojas: 1 }); e.marco(48.1, 49.2, .1, 2.45, .07, 0x8f8f8a, .06); gabinete(e, 45.2, .9, 0xb9b3a8); e.tubo(48, .3, 5, 0xa9a49a)
})
const cornisaTejaCoL = medido(49.6, 60.6, (e) => {
  const c = 0xe9e4d6, gr = 0x6b3a38
  e.pano(49.6, 60.6, 0, 4.4, c); e.trama(49.6, 57, 0, .85, 0x9a5a58, 'piedra', 1.8, .8, .04); e.pano(49.6, 60.6, .85, .95, 0xb98a80, .04); for (const s of [49.75, 53.75, 57, 60.4]) { e.caja(s - .14, s + .14, 0, 4.3, 0, .09, tinte(c, .93)); e.caja(s - .14, s + .14, 0, 1, 0, .12, gr) }
  for (const [y0, y1, d, k] of [[4.3, 4.5, .15, 0xcdbf9f], [4.5, 4.9, .28, 0x8a6a52], [4.9, 5.05, .42, 0xcdbf9f]]) e.caja(49.55, 60.65, y0, y1, -.1, d, k); for (const s of [50, 60.1]) e.caja(s - .25, s + .25, 5.05, 5.45, -.3, .3, c)
  for (const [a, b] of [[51.7, 52.9], [54.6, 55.8]]) { e.pano(a - .2, b + .2, 1, 3.35, 0x8a5a50, .03); e.ventana(a, b, 1.1, 3.2, 0x4a3a34, { hojas: 2, cuadros: 3, tile: 'cortina', d: .05 }); barrotes(e, a, b, 1.05, 3.25, hueso, .16, .15); e.fino(() => { for (let y = 1.3; y < 3.2; y += .34) e.linea(a, y, b, y + .2, .02, hueso, .165) }) }
  e.pano(57.2, 59.4, .1, 2.65, 0x4a2a2a, .02); tableros(e, 57.35, 59.25, .1, 2.55, 0x6d3338, 2, .04); e.g.round(e.X(59.9), 3.3, 3.5, .15, .12, 0xeceae2, .1, 7); gabinete(e, 56.6, .75, 0xcfc9bd); e.garabato(50, 50.6, 1.4, tinta)
  e.tejado({ tipo: 'teja', sube: 1, vuelo: .4, color: 0x9a6a50 }, 5.1)
})
const amarilloAltoCoL = medido(60.6, 66.2, (e) => {
  const c = 0xe6d9ac, oc = 0xc9a45c
  baldosas(e, 60.6, 66.2, 0, 2.75, 0xb5603f, 0xe0b49a, .32); e.pano(60.6, 66.2, 0, .55, 0xa0523a, .03); tableros(e, 61, 62.15, .1, 2.1, 0xc58a3a, 2, .04); e.pano(61, 62.15, 2.15, 2.6, 0x4a4030, .03); e.persiana(63, 65.4, 2.2, 0xa9acaa); e.pano(63, 65.4, 2.25, 2.6, 0x3a332e, .03); e.medidor(62.55, 1.7)
  e.caja(60.6, 66.2, 2.75, 12, -.5, .4, c)
  e.en(.4, (m) => {
    for (const s of [62.9, 63.4, 63.9]) m.caja(s - .1, s + .1, 2.95, 12, 0, .18, 0xf3efe2)
    for (let k = 0; k < 3; k++) { const y = 2.95 + k * 2.75; for (const [a, b] of [[60.9, 62.5], [64.3, 65.9]]) { m.trama(a, b, y, y + .85, 0xd9b46a, 'cemento', 1.5, 1.5, .02); m.pano(a, b, y + .85, y + .95, 0xa8843f, .05); m.ventana(a + .1, b - .1, y + 1, y + 2.2, 0x3a3a3c, { hojas: 3, d: .04 }); m.trama(a, b, y + 2.3, y + 2.7, oc, 'cemento', 1.5, 1.5, .02) } }
    m.pano(60.8, 66, 11.2, 11.8, 0x3a4046, .03); m.fino(() => m.reticula(60.8, 66, 11.2, 11.8, 6, [], 0xd9d2b8, .05))
  }); e.caja(60.5, 66.3, 11.95, 12.3, -.5, .6, 0xc98a5a)
})
const rojoAltoCoL = medido(66.2, 70.8, (e) => {
  const r = 0xa8283f, bl = 0xe9e4da
  e.laja(66.2, 70.8, 0, 3, 0x8a7a62, 0x4a4038, .02); e.pano(66.5, 68.15, .05, 2.6, 0x7a1f30, .04); e.pano(69.5, 70.3, .1, 2.6, 0x7a1f30, .04); e.fino(() => { for (const [a, b] of [[66.5, 68.15], [69.5, 70.3]]) for (let s = a + .08; s < b; s += .16) e.pano(s, s + .05, .1, 2.6, 0xb8394e, .06) }); gabinete(e, 68.95, .85); e.caja(66.1, 70.9, 2.95, 3.12, 0, .75, r)
  e.caja(66.2, 70.8, 3.1, 14.2, -.5, .7, bl)
  e.en(.7, (m) => {
    m.pano(68.75, 69.65, 3.15, 14.1, r, .03)
    for (let k = 0; k < 4; k++) { const y = 3.2 + k * 2.75; for (const [a, b] of [[66.4, 68.6], [69.75, 70.65]]) { const w = b - a; m.laja(a + w * .2, b - w * .2, y + .15, y + .65, 0x8a7a55, 0x3a332a, .03); m.pano(a, b, y + 1, y + 2.55, r, .02); m.ventana(a + .08, b - .08, y + 1.08, y + 2.47, r, { hojas: w > 1.5 ? 3 : 2, cuadros: 3, tile: 'cortina', d: .04 }); m.caja(a - .05, b + .05, y + .9, y + 1, 0, .14, r) } }
  }); e.caja(66, 71, 14.1, 14.45, -.6, 1, r)
})
const galeriaBlancaCoL = medido(70.8, 75, (e) => {
  const c = 0xdfe0da
  e.pano(70.8, 75, 0, 3, c); e.trama(70.8, 71.1, 0, 1, 0x9f9583, 'piedra', 1, .5, .04); tableros(e, 71.2, 73.4, .1, 2.35, 0x6b3432, 3, .04); tableros(e, 74, 74.7, .15, 2.3, 0x6b3432, 1, .04); e.trama(73.6, 73.95, 0, 1, 0x9f9583, 'piedra', 1, .5, .04)
  e.caja(70.8, 75, 2.9, 3.95, -.3, 1, c); e.caja(70.8, 75, 3.95, 5.5, -.3, .95, 0x9fa9a5); e.en(.95, (m) => vidriera(m, 70.9, 74.9, 3.98, 5.35, 7, 0xb5bdb5, 0xe3e6e2, .02, [4.75])); e.cara([[70.6, 5.5, 1.3], [75.1, 5.5, 1.3], [75.1, 6.2, -4], [70.6, 6.2, -4]], 0x9a9c9a); e.cara([[75.1, 5.45, 1.3], [70.6, 5.45, 1.3], [70.6, 6.15, -4], [75.1, 6.15, -4]], 0xb5b2a8)
})
const esquinaBlancaCoL = medido(75, 88.9, (e) => {
  const c = 0xeceae4, gr = 0x7f8583
  e.pano(75, 88.9, 0, 5.4, c); e.trama(75, 88.9, 0, .85, 0xa59b88, 'piedra', 1.3, .65, .05); e.caja(75, 88.9, .85, .92, 0, .08, 0xc5bfb0); calvas(e, 85, 88.7, 1.2, 3, 10, 0xd3d0c8)
  for (const [a, b] of [[75.5, 76.3], [77.6, 79.8], [81.6, 84.2], [85.7, 87.2]]) { e.ventana(a, b, 3.55, 4.75, pardo, { hojas: b - a > 1.5 ? 4 : 2, cuadros: 2, tile: 'cortina', d: .04 }); barrotes(e, a, b, 3.5, 4.8, 0x3a3634, .13, .2); poyo(e, a, b, 3.5, c) }
  for (const [a, b] of [[77.6, 79.8], [81.6, 84.2]]) { e.ventana(a, b, 1.1, 2.25, pardo, { hojas: 4, tile: 'cortina', d: .04 }); barrotes(e, a, b, 1.05, 2.3, 0x3a3634, .13, .16) } tableros(e, 75.4, 76.3, .1, 2.2, 0x6b3432, 1, .04); e.ventana(86, 87.4, 1.5, 2.25, pardo); gabinete(e, 76.9, .6, 0xcfc9bd); e.tubo(80.7, .2, 5.3, 0x6b6e6c); e.garabato(84.9, 85.7, 1.8, tinta)
  e.tejado(chapa(.9, .5, gr, { agua: 'der' }))
})

// --- Linares, acera este (Cochabamba a Ayacucho) -------------------------------------
const techoRojoCoL = medido(0, 15.9, (e) => {
  const c = 0xeeece6
  e.pano(0, 15.9, 0, 3.7, c); e.trama(0, 15.9, 0, .5, 0xb0a896, 'piedra', 1.1, .5, .05); calvas(e, 12, 15.6, .5, 1.3, 9, 0xb5b0a8); for (const [a, b] of [[3.4, 4.8], [7.6, 9], [10, 11.4], [12.8, 14.8]]) { e.ventana(a, b, 1.75, 2.9, 0x5a4a3c, { hojas: b - a > 1.6 ? 4 : 2, cuadros: 2, tile: 'cortina', d: .04 }); barrotes(e, a, b, 1.7, 2.95, 0x2f2d2c, .14, .16); poyo(e, a, b, 1.7, c, .14) }
  e.tejado({ tipo: 'onda', sube: 1.2, vuelo: .5, color: 0x9a4a40, fascia: [.22, 0xb5b7b2], agua: 'izq' })
})
const tiendaBlancaCoL = medido(15.9, 25.7, (e) => {
  e.pano(15.9, 19.4, 0, 5.4, 0xe9e8e3); e.pano(19.4, 25.7, 0, 4.9, 0xdad5cb); e.caja(15.9, 19.4, 5.25, 5.45, -.1, .14, hueso); e.caja(19.4, 25.7, 4.75, 4.95, -.1, .16, 0xcfc9bd); e.pano(19.4, 25.7, 0, .7, 0x9f9c94, .02); e.pano(15.9, 25.7, 3.35, 3.45, 0xc9c4b8, .02); calvas(e, 16, 25.5, .7, 2, 16, 0xb9b3a8)
  e.puerta(16.3, 17.1, 2.4, 0xdcdad4, { hojas: 1 }); e.ventana(16.5, 17.3, 2.9, 3.4, hueso); e.persiana(17.8, 19.1, 3.3, 0x8f9596, .8); e.rotulo(20.1, 20.8, 3.1, 4.3, 0xcfd3cc, [['SE', .16, 0x24407a, .3], ['VENDE', .16, 0x24407a, .05]], .05)
  for (const [a, b] of [[20.4, 21.6], [23.8, 25.2]]) { e.ventana(a, b, 1.8, 2.9, hueso, { hojas: 2, cuadros: 3, d: .04 }); poyo(e, a, b, 1.75, hueso) } e.pano(21.75, 23.65, .5, 3.1, 0xb5aea0, .03); e.persiana(21.95, 23.45, 2.95, 0x8f9596, .5); e.caja(21.8, 23.6, 0, .4, 0, .45, 0xa8623f); e.caja(21.3, 24, 3.15, 3.25, 0, .55, 0x3a7a9a)
})
const listonesCoL = medido(25.7, 34.2, (e) => {
  const c = 0xe3e1da
  e.pano(25.7, 34.2, 0, 6, c); e.pano(28.2, 34.2, 0, .85, 0xb5b0a6, .02); e.pano(25.85, 28.15, .1, 2.45, 0x4a3a30, .02); e.fino(() => { for (let s = 25.95; s < 28.15; s += .17) { e.pano(s, s + .09, .1, 1.05, 0xd9c49a, .05); e.pano(s, s + .09, 1.75, 2.45, 0xd9c49a, .05) } e.pano(25.85, 28.15, 1.05, 1.75, 0x6b4a36, .05) }); e.ventana(26.1, 27.9, 3.65, 4.95, 0x2f3a3a, { hojas: 3, cuadros: 3, tile: 'cortina' }); e.tubo(28.3, 2.7, 5.9, 0x8a4a3a)
  e.caja(28.3, 34.2, 2.5, 3.4, 0, .9, c); e.en(.9, (m) => { m.fino(() => { for (let s = 28.5; s < 30.9; s += .3) m.caja(s, s + .15, 3.4, 4.6, -.08, 0, hueso) }); m.base(() => m.pano(28.4, 30.9, 3.4, 4.6, 0xd9d6cc, -.05)); m.caja(31, 34.2, 3.3, 3.45, 0, .1, hueso) })
  e.ventana(31, 31.7, 3.55, 4.95, 0x5a3a30); e.ventana(32, 33.6, 3.55, 4.95, 0x5a3a30, { hojas: 3 }); e.pano(31.2, 33.1, .1, 2.4, 0x2a2a2c, .02); barrotes(e, 31.2, 33.1, .1, 2.4, 0x55585a, .1, .13); gabinete(e, 28.9, .95); e.ventana(29.5, 30.6, 1.2, 2.1, 0x5a3a30)
  e.cara([[25.5, 6.1, 1.2], [34.4, 6.1, 1.2], [34.4, 7, -4], [25.5, 7, -4]], 0x7a4a3e); e.cara([[34.4, 6.05, 1.2], [25.5, 6.05, 1.2], [25.5, 6.95, -4], [34.4, 6.95, -4]], 0xb5a890)
})
const cilindroCoL = medido(34.2, 41.4, (e) => {
  const c = 0xe9d9b0, r = 0x8a2f3a, H = 17
  e.pano(34.2, 41.4, 0, 3.4, 0xd9cfb9); for (const s of [34.3, 37.05, 38.35, 41.2]) { e.caja(s - .14, s + .14, 0, 3.3, 0, .35, r); e.fino(() => { for (let y = .5; y < 3.2; y += .55) e.caja(s - .15, s + .15, y, y + .05, 0, .37, hueso) }) } e.persiana(34.5, 36.85, 2.9, 0xb0a894); e.persiana(38.55, 41, 2.9, 0xb0a894); e.puerta(37.25, 38.15, 2.8, 0xd8d5cc, { hojas: 1, montante: .6 })
  e.caja(34.2, 41.4, 3.4, H, -.5, .4, c)
  e.en(.4, (m) => { for (let k = 0; k < 5; k++) { const y = 3.6 + k * 2.65; for (const [a, b] of [[34.45, 35.55], [40.05, 41.15]]) { m.caja(a - .15, b + .15, y, y + .75, 0, .3, tinte(c, 1.05)); m.caja(a - .2, b + .2, y + .75, y + .87, 0, .36, hueso); m.ventana(a, b, y + .95, y + 2.35, 0x7a5a40, { hojas: 2, cuadros: 2, tile: 'cortina', d: .05 }) } } })
  e.curva(37.8, .4, 1.55, 180, 0, 12, 3.9, H, (i) => [0xb59a6a, 0xa88c5c, 0xc2a878][i % 3]); e.nervios(37.8, .4, 1.57, 180, 0, 12, 3.9, H, 0xe0d2a8, .04); for (let k = 0; k < 6; k++) e.curva(37.8, .4, 1.6, 180, 0, 12, 3.8 + k * 2.65, 4 + k * 2.65, 0x8a5a48); e.tapa(37.8, .4, 1.6, 180, 0, 12, 3.8, c)
  e.arco(35.9, 39.7, H, H + .1, { vidrio: 0xb59a6a }); e.curva(37.8, .4, 1.9, 180, 0, 12, H, H + .4, hueso); e.tapa(37.8, .4, 1.9, 180, 0, 12, H + .4, hueso); for (const [a, b] of [[34.1, 35.8], [39.8, 41.5]]) e.caja(a, b, H, H + .45, -.5, .7, hueso)
})
const miradorVerdeCoL = medido(41.4, 46.9, (e) => {
  const v = 0x3f7a62
  e.pano(41.4, 46.9, 0, 4.4, 0xe3ebe8); e.laja(41.4, 46.9, 0, .55, 0x9a6a55, 0xd9cdbd, .03); e.pano(41.4, 46.9, 2.75, 2.88, v, .04); e.caja(41.4, 46.9, 4.35, 4.5, 0, .1, v); ladrillo(e, 41.4, 43.4, 4.5, 5.4); e.caja(41.4, 43.4, 4.5, 5.4, -.25, -.005, lad); e.caja(43.4, 46.9, 4.5, 7, -4, -.02, 0xe3ebe8)
  e.caja(43.4, 46.3, 4.2, 4.75, -.3, 1, v); e.caja(43.4, 46.3, 4.75, 5.7, -.3, 1, lad); e.en(1, (m) => { m.trama(43.4, 46.3, 4.75, 5.7, 0xf6dfd6, 'ladrillo', 1.6, 1, .01); vidriera(m, 43.5, 46.2, 5.75, 6.7, 6, 0xc9c4a8, 0xe9e4d2, .01) }); e.caja(43.4, 46.3, 5.7, 6.8, -.3, .99, 0xb9b59a); e.caja(43.2, 46.5, 6.8, 7.15, -.4, 1.2, v); e.cara([[43, 7.5, -3], [46.7, 7.5, -3], [46.7, 7.15, 1.4], [43, 7.15, 1.4]], hueso)
  for (const [a, b, y0, y1] of [[41.7, 42.7, .8, 1.95], [42.5, 42.95, 3.3, 3.85]]) { e.ventana(a, b, y0, y1, v); barrotes(e, a, b, y0, y1, hueso, .12, .1) } e.pano(43.35, 44.7, .1, 1.95, v, .03); e.puerta(43.5, 44.55, 1.85, 0xb9b3c4, { hojas: 1 }); e.pano(45.9, 46.75, .1, 2.35, v, .03); e.puerta(46, 46.65, 2.25, 0xd3d0da, { hojas: 1 }); gabinete(e, 44.9, .9); calvas(e, 41.6, 46.7, 2.9, 4.2, 10, 0x9fb5aa)
})
const aguamarinaCoL = medido(0, 5.7, (e) => {
  const c = 0xb5d3d0
  e.pano(0, 5.7, 0, 3.3, c); e.pano(0, 5.7, 3.3, 6.8, 0x9a968c); e.pano(0, 5.7, 2.75, 2.88, 0x4f8a78, .03); calvas(e, .1, 5.5, 3, 4.6, 22, 0xd6e3e0); calvas(e, .1, 5.5, .1, .7, 12, 0x9aa9a2); e.ventana(.5, 2.8, 4, 5.3, 0xb5793a, { hojas: 4, cuadros: 2, d: .05 }); e.ventana(.1, 1.6, .55, 1.95, 0x2f5a4a); barrotes(e, .1, 1.6, .5, 2, hueso, .14, .16); e.medidor(2.8, 2.2); e.medidor(3.25, 2.2); e.tubo(3, 2.3, 6.4, 0xcfcfc9); e.puerta(4.85, 5.55, 2.5, granate, { hojas: 1 })
  e.fino(() => { e.garabato(2, 4.3, 1.5, 0x4a4a4c, .045); e.garabato(2.5, 3.8, .7, 0x2f2f33, .045) }); e.cara([[-.1, 6, .3], [5.8, 7.2, .3], [5.8, 7.2, -5], [-.1, 6, -5]], 0x6b5a50); e.cara([[0, 5.95, .01], [5.7, 6.8, .01], [5.7, 7.15, .01], [0, 6, .01]], 0x9a968c)
})
const patioBlancoCoL = medido(3.3, 13.3, (e) => {
  const c = 0xeae4d2, z = 0x6b3436
  e.pano(3.3, 13.3, 0, 7.4, c); e.pano(3.3, 13.3, 0, .75, z, .03); calvas(e, 8, 13, .7, 1.4, 8, 0xd6cfbd); e.puerta(4.3, 5.4, 3.2, 0x5d3030, { y0: .7, hojas: 1 }); gradas(e, 4, 5.8, 4, .7, 0x8f8a82); gabinete(e, 6.4, 1.25, 0x3a3a3c)
  for (const [a, b] of [[7, 8.7], [9.7, 12.7]]) { e.ventana(a, b, 1.75, 3.2, pardo, { hojas: b - a > 2 ? 6 : 3, cuadros: 2, tile: 'cortina', d: .04 }); poyo(e, a, b, 1.7, c) } e.ventana(9.8, 13, 5.25, 6.95, granate, { hojas: 5, cuadros: 2, tile: 'cortina', d: .04 }); poyo(e, 9.8, 13, 5.2, c, .16)
  e.pano(3.5, 9, 5.3, 7.1, tinte(c, .9), .01); e.puerta(4, 5.1, 7, granate, { y0: 5.2, hojas: 1 }); e.ventana(6.4, 8.1, 5.6, 6.9, granate, { hojas: 3, cuadros: 2, tile: 'cortina' }); e.caja(3.3, 9.1, 3.75, 3.95, 0, 1, c); e.caja(3.3, 9.1, 3.95, 5.25, .88, 1, c); for (const s of [3.36, 9.04]) e.caja(s - .06, s + .06, 3.95, 5.25, 0, .95, c); e.tubo(9.3, 3.6, 7.2, 0xc98a3a)
  e.cara([[3.1, 7.6, 1.2], [13.5, 7.6, 1.2], [13.5, 8.5, -4], [3.1, 8.5, -4]], 0x7a4238); e.cara([[13.5, 7.55, 1.2], [3.1, 7.55, 1.2], [3.1, 8.45, -4], [13.5, 8.45, -4]], 0xb5a890)
})
const vuelosLadrilloCoL = medido(13.3, 20.5, (e) => {
  const c = 0x8d857a
  e.pano(13.3, 20.5, 0, 4, c); for (const s of [13.45, 20.35]) { e.pano(s - .15, s + .15, 0, 3.7, lad, .03) } for (const [a, b] of [[13.7, 14.9], [16.8, 19.2]]) e.persiana(a, b, 3.35, 0x9a5a4a); e.pano(15, 16.6, .1, 3.35, 0x2c2523, .02); barrotes(e, 15, 16.6, .1, 3.35, 0x7a3a34, .1, .14); for (const s of [14.95, 16.7, 19.3]) e.caja(s - .1, s + .1, 0, 3.7, 0, .16, 0xa39a8c); e.puerta(19.45, 20.2, 3.35, 0x5d3a34, { hojas: 1 }); e.fino(() => { for (let k = 0; k < 3; k++) e.linea(19.5, .8 + k * .6, 20.15, 1.6 + k * .6, .04, 0xb9a48f, .06) }); e.pano(13.3, 20.5, 3.4, 3.7, 0x9a8f82, .03)
  for (let k = 0; k < 4; k++) for (const [a, b, v] of [[13.3, 16, .9], [16, 20.5, 1.3]]) { const y = 4 + k * 2.9; e.caja(a, b, y - .15, y + .1, -.4, v, 0xa9a297); e.caja(a, b, y + .1, y + 1.55, -.4, v, lad); e.en(v, (m) => m.trama(a, b, y + .1, y + 1.55, 0xf3d6ca, 'ladrillo', 1.9, 1.3, .01)); e.caja(a, b, y + 1.55, y + 2.8, -.4, v - .1, 0x4a4540); e.en(v - .1, (m) => vidriera(m, a + .1, b - .1, y + 1.6, y + 2.75, Math.round((b - a) / .8), 0x6b625c, 0x3a302c, .01)) }
  e.cara([[13, 15.5, 2.2], [20.8, 15.5, 2.2], [20.8, 17, -3.5], [13, 17, -3.5]], 0x8a5240); e.cara([[20.8, 15.45, 2.2], [13, 15.45, 2.2], [13, 16.95, -3.5], [20.8, 16.95, -3.5]], 0xb08a62)
})
const marcosBlancosCoL = medido(20.5, 36.1, (e) => {
  const gr = 0x6f6c68, bl = 0xeceae4, v = .7, x = 30.4, fin = 32.8, atras = -1.3, fondo = 8.6, H = 13.2
  // El costado de Ayacucho queda tres metros adentro, tras el jardín del pino.
  e.caja(20.5, x, -.3, H, -fondo, 0, 0x55504c); e.caja(x, fin, -.3, H, -fondo, atras, 0x55504c); e.cara([[x, -.3, 0], [fin, -.3, atras], [fin, 4, atras], [x, 4, 0]], 0x5d5854)
  e.caja(fin, 36.1, -.3, .12, -fondo, 0, 0xa89c88); for (let k = 0; k < 4; k++) e.caja(33.4, 35.8, .1, .1 + .16 * (4 - k), -2 - k * .3, -1.7 - k * .3, k % 2 ? 0xb0a490 : 0xa39884)
  for (const [a, b] of [[20.8, 23.6], [24.2, 27], [27.5, 30]]) e.persiana(a, b, 3.35, 0x9a6a5a); for (const s of [20.6, 23.9, 27.25, 30.2]) e.caja(s - .18, s + .18, 0, 3.9, 0, .2, 0x7a7672); e.caja(20.5, x, 0, .35, 0, .12, 0x6b6763); e.pano(20.5, x, 3.4, 3.9, 0x6b6258, .02)
  e.pliegue(x, .02, fin, atras + .02, (m) => m.persiana(x + .3, fin - .3, 3.35, 0x9a6a5a)); e.derecha(fin, fondo, atras, (m) => { m.persiana(.5, 3.1, 3.35, 0x9a6a5a); m.puerta(4, 5.2, 2.6, 0x7a5a3a, { hojas: 2 }) })
  e.fino(() => { for (let s = 20.9; s < x; s += .62) e.caja(s - .05, s + .05, 3.95, 4.1, 0, v + .25, 0x3a3634) })
  const cuerpo = (m, a, b, y, n) => { m.trama(a, b, y + .15, y + 1.2, 0x8f8b86, 'piedra', .9, .5, .015); vidriera(m, a, b, y + 1.35, y + 2.75, n, 0x4f6a72, 0x3a3d40, .02); m.caja(a, b, y - .05, y + .12, 0, .12, bl); m.caja(a, b, y + 1.22, y + 1.34, 0, .1, bl); for (const s of [a + .1, b - .1]) m.caja(s - .12, s + .12, y, y + 3.05, 0, .16, bl) }
  for (let k = 0; k < 3; k++) {
    const y = 4.1 + k * 3.05
    e.caja(20.5, x, y, y + 3.05, -.4, v, gr); e.en(v, (m) => { cuerpo(m, 20.6, x, y, 9); for (const s of [23.9, 27.25]) m.caja(s - .12, s + .12, y, y + 3.05, 0, .16, bl) })
    e.cara([[x, y, v], [fin + .5, y, atras + .3], [fin + .5, y + 3.05, atras + .3], [x, y + 3.05, v]], gr); e.pliegue(x, v, fin + .5, atras + .3, (m) => cuerpo(m, x, fin + .5, y, 3))
    e.caja(fin, fin + .5, y, y + 3.05, -fondo, atras + .3, gr); e.derecha(fin + .5, fondo, atras + .3, (m) => cuerpo(m, 0, fondo + atras + .3, y, 6))
  }
  e.caja(20.4, x, H, H + .4, -fondo, v + .35, bl); e.caja(x, fin + .7, H, H + .4, -fondo, atras + .5, bl); e.cara([[x, H + .4, v + .35], [fin + .7, H + .4, atras + .5], [fin + .7, H + .4, atras - .5], [x, H + .4, atras - .5]], bl); e.cara([[x, H, v + .35], [fin + .7, H, atras + .5], [fin + .7, H + .4, atras + .5], [x, H + .4, v + .35]], bl)
  e.fino(() => { for (let s = 20.8; s < x; s += .62) e.caja(s - .04, s + .04, H + .4, H + .8, v - .2, v + .3, bl) })
})

// --- Linares, acera oeste (Ayacucho a Cochabamba) -------------------------------------
const mirandaCoL = medido(0, 9, (e) => {
  const c = 0xe6dcc6, m0 = 0x5a3a30
  e.pano(0, 9, 0, 8.4, c); e.pano(0, 9, 0, .35, 0x7a4a40, .03); calvas(e, 3.8, 8.8, .4, 1.8, 14, 0xa9a59c); tableros(e, .75, 1.75, .2, 2.75, 0x6b3a38, 2, .05); e.ventana(4.9, 7.9, 1.65, 3.2, m0, { hojas: 4, cuadros: 2, d: .04 }); barrotes(e, 4.9, 7.9, 1.6, 3.25, 0x3a3230, .14, .2); poyo(e, 4.9, 7.9, 1.6, c, .14); e.ventana(5.2, 8, 7 - .1, 8.2, m0, { hojas: 4, cuadros: 2, d: .04 }); poyo(e, 5.2, 8, 6.85, m0, .14)
  e.caja(0, 3.4, 4.2, 5, 0, .5, c); e.caja(0, 3.4, 5, 6.5, 0, .75, c); e.caja(-.02, 3.42, 5.15, 5.3, 0, .8, m0); e.caja(0, 3.4, 6.5, 8.1, 0, .7, 0x9a8f82); e.en(.7, (m) => vidriera(m, .1, 3.3, 6.55, 8.05, 5, 0xb9ab98, m0, .02, [7.5])); e.tubo(3.6, 0, 8.3, 0x8a3030, .14); e.fino(() => e.texto('SUCRE SIMPLE', 5.8, 8.8, 1.1, .3, 0x3f8a96, .05)); e.caja(-.1, 9.05, 8.35, 8.65, -.2, .85, 0x8a3a38)
})
const bronceCoL = medido(9, 18, (e) => {
  const c = 0xcdb694, oro = 0x7a5a30
  e.pano(9, 18, 0, 4, 0xd9c5a0); baldosas(e, 10.4, 18, 0, 3.6, 0xddc9a4, 0xc2ab82, .5); e.pano(10.4, 18, 1.45, 1.57, 0x9a4a3c, .03); e.pano(10.4, 18, 2.75, 2.87, 0x9a4a3c, .03); e.persiana(10.8, 12.8, 2.95, 0xb0b3b1); e.persiana(14.3, 15.7, 2.95, 0xb0b3b1); e.pano(16, 17.4, .1, 2.8, 0x4a3a22, .02); barrotes(e, 16, 17.4, .1, 2.8, 0xb59a55, .09, .13); e.caja(9, 10.3, 0, 3.8, -.1, .02, 0xd0c5b0); calvas(e, 9.1, 10.2, .2, 3.6, 10, 0xa99c86)
  for (let k = 0; k < 4; k++) { const y = 4 + k * 3; e.caja(9.4, 18, y, y + 1.05, -.4, .85, c); e.en(.85, (m) => m.fino(() => { for (let s = 10.4; s < 18; s += 1.1) m.pano(s, s + .02, y, y + 1.05, tinte(c, .7), .01) })); e.caja(9.4, 18, y + 1.05, y + 3, -.4, .7, 0x2b3a48); e.en(.7, (m) => vidriera(m, 9.5, 17.9, y + 1.1, y + 2.95, 6, 0x3f5a70, 0x1f2730, .01)) }
  e.tubo(13.55, 0, 16, oro, 1); e.caja(9.3, 18.1, 16, 16.3, -.4, 1, c)
})
const azulBlancoCoL = medido(18, 23, (e) => {
  const az = 0x24489a, bl = 0xeceef0
  e.pano(18, 23, 0, 4, bl); e.fino(() => { for (let y = .5; y < 3.8; y += .5) e.pano(18, 23, y, y + .05, 0x2f4a6a, .02) }); e.persiana(18.25, 21, 3.35, 0xc5c9c9); e.pano(21.4, 22.85, .1, 3.5, 0x1f3a6a, .02); e.fino(() => { for (let k = 0; k < 9; k++) e.linea(21.4, .2 + k * .38, 22.85, .55 + k * .34, .06, bl, .05); e.marco(21.4, 22.85, .1, 3.5, .08, bl, .05, true) }); gradas(e, 18.2, 21, 1, .15, cemento)
  e.caja(18, 23, 4, 17, -.4, .7, bl)
  e.en(.7, (m) => { for (const [a, b] of [[18, 18.25], [19.05, 19.35], [21.25, 21.5], [22.6, 22.85]]) m.pano(a, b, 4, 17, 0x1f3a6a, .04); vidriera(m, 21.5, 22.6, 4.1, 16.9, 2, 0x1f4fb0, 0x9fb5d6, .03, [6.5, 9, 11.5, 14]); for (let k = 0; k < 4; k++) { const y = 4.1 + k * 3.2; vidriera(m, 19.35, 21.25, y + 1.7, y + 3.1, 2, az, 0x9fb5d6, .03); m.pano(19.35, 21.25, y + .75, y + 1.15, 0xb5705a, .03); m.fino(() => { for (let i = 0; i < 4; i++) m.g.ring(m.X(19.6 + i * .47), y + .95, .06, 0, 0, .12, 0x3f7a5a, 6) }); m.pano(19.35, 21.25, y + 1.5, y + 1.62, 0x1f3a6a, .04) } }); e.caja(17.95, 23.05, 17, 17.3, -.4, .8, az)
})
// Bandas beis y vidrio marino con torre de espejo: dobla el quiebro de la calle.
const bandasMarinoCoL = (s0, s1, dibuja) => medido(s0, s1, (e) => {
  const c = 0xc9b69a
  e.pano(s0, s1, 0, 4, 0x8b8780); e.caja(s0, s1, 0, .85, 0, .1, 0x9a978f); dibuja(e)
  for (let k = 0; k < 5; k++) { const y = 4 + k * 2.95; e.caja(s0, s1, y, y + 1.5, -.4, .9, c); e.caja(s0, s1, y + 1.5, y + 2.95, -.4, .75, 0x1d2b40); e.en(.75, (m) => vidriera(m, s0 + .05, s1 - .05, y + 1.55, y + 2.9, Math.round((s1 - s0) / 1), 0x274a74, 0x141c28, .01)) }
  e.caja(s0 - .05, s1 + .05, 18.75, 19.05, -.4, 1, c)
})
const espejoCoL = bandasMarinoCoL(23, 35.72, (e) => {
  for (const [a, b] of [[24, 28.1], [28.9, 31.4], [34.6, 35.72]]) e.persiana(a, b, 3.55, 0xc2b9ae, .85); e.pano(32, 34.4, .1, 3.7, 0x3a3633, .03); barrotes(e, 32, 32.7, .1, 3.6, 0x2f2d2c, .1, .1); barrotes(e, 33.6, 34.2, .1, 3.6, 0x2f2d2c, .1, .1); e.cara([[32.7, .1, .05], [33.6, .1, .05], [33.6, 3.2, .05], [32.7, 3.2, .05]], 0xb5a78f)
  for (let k = 0; k < 6; k++) e.caja(31.8 + k * .28, 34.2, 0, .14 * (k + 1), .1, 1.1, k % 2 ? 0xa9a59c : 0x9a968c); e.fino(() => { for (const s of [31.9, 32.7, 33.5, 34.3]) e.caja(s - .025, s + .025, 0, 1.7, 1.05, 1.1, 0x2f2f33); e.linea(31.9, 1, 33, 1.7, .05, 0x2f2f33, 1.1); e.linea(33, 1.7, 34.3, 1.7, .05, 0x2f2f33, 1.1) }); gabinete(e, 31, 1.2)
  e.caja(29, 31.4, 4, 18.8, -.4, 1.25, 0x5f87a0); e.en(1.25, (m) => vidriera(m, 29, 31.4, 4, 18.8, 2, 0x7fa3b8, 0x4a6a80, .01, [5.5, 7, 8.5, 10, 11.5, 13, 14.5, 16, 17.5]))
})
const espejoNorteCoL = bandasMarinoCoL(0, 5.8, (e) => { e.persiana(.2, .75, 3.55, 0xc2b9ae, .85); e.persiana(1.3, 5, 3.55, 0xc2b9ae, .85) })
const basamentoCoL = medido(5.8, 18.7, (e) => {
  const c = 0xe0c79a
  for (const [a, b, v, H] of [[5.8, 10.9, .35, 10], [10.9, 18.7, 0, 9.2]]) {
    e.caja(a, b, 0, H, -.5, v, c); e.en(v, (m) => { m.pano(a, b, 0, 1.75, 0xa9a096, .02); calvas(m, a + .1, b - .1, .1, 1.6, 16, 0x9a9187); m.trama(a, b, 1.75, 2.75, 0xb5aa98, 'piedra', 1.2, .6, .04); m.caja(a, b, H - .2, H, -.1, .14, tinte(c, .88)); calvas(m, a + .2, b - .2, 3, H - .4, 10, 0xd3b888) })
  }
  e.en(.35, (m) => { for (const [a, b] of [[6.9, 8.2], [9, 10.1]]) { m.ventana(a, b, 3.35, 4.4, 0x7a4038, { hojas: 2, cuadros: 2, d: .04 }); poyo(m, a, b, 3.3, 0x9a5a4a); m.ventana(a, b, 5.8, 7, 0x7a4038, { hojas: 2, cuadros: 2, d: .04 }); poyo(m, a, b, 5.75, 0x9a5a4a) } m.puerta(6.2, 7.6, 2.4, 0x6b2f2c, { hojas: 1 }) })
  tableros(e, 11.15, 11.8, 1.95, 4.4, 0xb5802f, 1, .05); e.pano(11.85, 13.1, 1.95, 4.7, 0x7a7468, .02); tableros(e, 12, 12.95, 1.95, 4.2, 0x5d3a2c, 1, .05); for (const [a, y] of [[14.4, 3.5], [14.4, 6.1], [17.4, 3.5], [17.4, 6.1]]) { e.ventana(a, a + 1.15, y, y + 1.05, 0x5a3a30, { hojas: 2, cuadros: 2, d: .04 }); poyo(e, a, a + 1.15, y - .05, 0x9a5a4a) } e.medidor(13.35, 3.6)
  // Rellano de ladrillo y escalera que baja a la derecha.
  e.caja(10.95, 13.4, 0, 1.9, 0, 1.5, 0xa8765a); e.caja(10.95, 13.4, 1.88, 1.98, 0, 1.55, 0x9a4038); for (let k = 0; k < 9; k++) e.caja(13.4 + k * .3, 13.72 + k * .3, 0, 1.75 - k * .19, 0, 1.4, k % 2 ? 0xa9a59c : 0x99958c)
  e.fino(() => { const [a, y, d] = [15.1, 7.3, .75]; e.g.line(e.X(a), y, e.X(a) - .4, y + .2, d - .6, .04, 0xcfc9bd); for (const [i, k] of [[0, 0xc8342c], [1, 0xe6c22f], [2, 0x2f8a4a]]) e.cara([[a - .75, y + .5 - i * .42, d], [a + .15, y + 1.2 - i * .42, d], [a + .15, y + .8 - i * .42, d], [a - .75, y + .1 - i * .42, d]].reverse(), k) })
})
const salmonAltoCoL = medido(18.7, 33.3, (e) => {
  const s = 0xcf7a5a, cr = 0xe3ddc9, p = 0x8a2f34
  e.pano(18.7, 33.3, 0, 5, cr); baldosas(e, 18.7, 33.3, .85, 3.3, 0xe3ddc9, 0xc2bba6, .35); e.pano(18.7, 33.3, 0, .85, 0xc4694c, .03); e.pano(18.7, 33.3, 3.12, 3.24, 0xb05a48, .03); for (const [a, b] of [[20.2, 22.5], [23.9, 26.2], [30.3, 32.6]]) e.persiana(a, b, 3.1, p); for (const [a, b] of [[19.8, 22.8], [23.2, 26.8], [27.2, 28.9], [29.6, 33]]) { e.pano(a, b, 3.6, 4.55, 0x3a4648, .02); e.fino(() => e.reticula(a, b, 3.6, 4.55, Math.round((b - a) / .32), [], 0xcfc9bd, .04, .03)) }
  e.pano(27.2, 30, .1, 3.5, p, .03); e.fino(() => { for (let k = 0; k < 7; k++) { const r = .22 * k + .15; for (const [x0, y0, x1, y1] of [[-r, 0, 0, r], [0, r, r, 0], [r, 0, 0, -r], [0, -r, -r, 0]]) e.linea(28.6 + x0, 1.8 + y0, 28.6 + x1, 1.8 + y1, .05, tinte(p, .6), .05) } }); gabinete(e, 26.8, 1.3); e.pano(28.1, 28.7, 3.6, 3.85, 0x8a2f34, .05)
  for (const [a, b, v] of [[18.7, 23, .85], [23, 28.4, 1.25], [28.4, 33.3, .85]]) for (let k = 0; k < 5; k++) { const y = 5 + k * 2.75; e.caja(a, b, y, y + 1.4, -.4, v, s); e.caja(a - .03, b + .03, y + 1.35, y + 1.5, -.4, v + .08, cr); e.caja(a, b, y + 1.5, y + 2.75, -.4, v - .15, 0x5a4a44); e.en(v - .15, (m) => vidriera(m, a + .1, b - .1, y + 1.52, y + 2.68, Math.round((b - a) / .85), 0x7a6860, 0x3a302c, .01)) }
  e.caja(18.6, 33.4, 18.75, 19.15, -.4, 1.35, cr)
})
const muralAzulCoL = medido(33.3, 49.86, (e) => {
  const az = 0x2f62a8, bl = 0xe9eef2
  e.pano(33.3, 49.86, 0, 3.5, 0x8f8a80); e.pano(33.6, 49.8, .1, 3.2, az, .015); calvas(e, 33.7, 49.7, .1, .6, 16, 0x8a8478); e.caja(33.3, 49.86, 3.4, 3.6, -.1, .5, 0x9a9488); for (const [a, b] of [[36, 38.4], [39.7, 42.2], [44, 46]]) { e.pano(a - .08, b + .08, .1, 2.9, 0x3a2f2a, .03); e.persiana(a, b, 2.85, 0x8f5a40) }
  letras(e, [['CON', 34.1, 35.3, 1.75, .36], ['EVO', 34, 35.4, 1.3, .42], ['VAMOS', 33.9, 35.6, .85, .34], ['CLAUDIA', 46.4, 49.2, 1.1, .5]], bl); e.fino(() => { e.vertical('MAS', 39.05, .5, 2.7, .55, bl, .045); e.linea(34.3, 2.8, 34.9, 2.3, .16, bl, .045); e.linea(34.35, 2.35, 34.85, 2.75, .05, bl, .046); for (let k = 0; k < 3; k++) e.linea(35 + k * .18, 2.2, 35.3 + k * .18, 2.75, .04, bl, .045) }); e.ventana(47, 48.2, 1.7, 2.6, 0x5a6a72)
  // Casa de ladrillo retirada por encima de las tiendas.
  e.caja(33.3, 49.86, 3.5, 6.6, -9, -.6, lad); e.caja(38, 49.86, 6.6, 8.6, -9, -2.2, lad); e.en(-.6, (m) => { m.trama(33.3, 49.86, 3.6, 6.6, claro, 'ladrillo', 1.9, 1.3, .01); for (const [a, b] of [[35.2, 36.5], [38.4, 39.8], [42, 43.4], [46, 48]]) m.ventana(a, b, 4.1, 5.2, 0x4a5a62, { hojas: 3 }); m.caja(33.3, 49.86, 6.45, 6.65, 0, .1, 0xa39e94) }); e.en(-2.2, (m) => { m.trama(38, 49.86, 6.6, 8.6, claro, 'ladrillo', 1.9, 1.3, .01); m.ventana(41, 42.6, 7.1, 8.1, 0x4a5a62, { hojas: 3 }) })
})
// Cochabamba al oeste de Linares: el mural dobla la esquina y siguen dos casas.
const muralEsquinaCoL = medido(0, 7, (e) => { const az = 0x2f62a8; e.pano(0, 7, 0, 3.5, az); e.caja(0, 7, 3.4, 3.6, -.1, .4, 0x9a9488); letras(e, [['EVO', 4.9, 6.6, 1.9, .55]], 0xe9eef2); e.ventana(1.6, 3.2, 1.3, 2.4, 0x5a6a72); calvas(e, .2, 6.8, .1, .7, 8, 0x8a8478); e.caja(0, 7, 3.6, 6.6, -6, -.3, lad); e.en(-.3, (m) => { m.trama(0, 7, 3.6, 6.6, claro, 'ladrillo', 1.9, 1.3, .01); m.ventana(2, 4, 4.3, 5.5, 0x4a6a8a, { hojas: 4 }) }) })
const verdeAltaCoL = medido(7, 17, (e) => {
  e.pano(7, 11.5, 0, 3.2, 0x4a7a5c); e.puerta(8.4, 10.4, 2.5, 0x7a3a34, { hojas: 2 }); e.pano(7, 8, .1, 3.1, hueso, .02); e.caja(7, 11.5, 3.2, 6.6, -.4, .5, 0xe3e6df); e.en(.5, (m) => { m.ventana(7.6, 9, 4.1, 5.6, 0x3f6a4a, { hojas: 2, cuadros: 2 }); m.ventana(9.7, 11, 4.1, 5.6, 0x3f6a4a, { hojas: 2, cuadros: 2 }); m.pano(7, 11.5, 3.2, 3.5, 0x4a7a5c, .02) })
  e.pano(11.5, 17, 0, 3.2, 0x9f988c); e.persiana(12.2, 14.2, 2.6, 0xb0b3b1); e.puerta(15, 16, 3.12, 0x6b5a4c, { hojas: 1 }); e.caja(11.5, 17, 3.2, 7.4, -.4, .8, 0xa8a196); e.en(.8, (m) => { vidriera(m, 12, 16.5, 4.3, 6.8, 5, 0x55707c, 0x3a3d40, .02, [5.6]) }); e.caja(11.4, 17.1, 7.3, 7.55, -.4, .95, 0xb9b3a8)
})
// Esquina vieja de adobe con cornisa y bajos enlucidos.
const adobeEsquinaCoL = medido(0, 22, (e) => {
  const c = 0xc4ae88
  e.pano(0, 22, 0, 4.6, c); calvas(e, .2, 21.8, .2, 3.6, 60, 0xa58f6b); calvas(e, .2, 21.8, .1, 1.4, 34, 0x9fae94); e.pano(0, 22, 0, .9, 0xa9a390, .01); e.caja(0, 22, 3.75, 3.95, 0, .18, 0xb59e78); e.caja(0, 22, 4.4, 4.7, -.1, .3, 0xb59e78)
  for (const [a, b] of [[2, 3.2], [6.8, 8], [11.6, 12.8], [16.4, 17.6]]) { e.pano(a - .15, b + .15, .2, 2.85, tinte(c, 1.15), .02); tableros(e, a, b, .2, 2.7, 0x5a4438, 2, .04) } for (const a of [4.4, 9.2, 14, 19]) { e.ventana(a, a + 1.05, 1.5, 2.7, pardo, { hojas: 2 }); barrotes(e, a, a + 1.05, 1.45, 2.75) }
  e.tejado(chapa(1.1, .15, 0x9b8a78))
})
// Costado del edificio de cristal hacia la calle alta, con gradas y tiendas.
const cristalAltoCoL = medido(69, 87.4, (e) => {
  const teal = 0x2f7f8a, noche = 0x1d2b3d, bl = 0xe3e1da
  e.pano(69, 87.4, 0, 4.9, bl); baldosas(e, 69, 87.4, 0, 1.2, 0x3c5a48, 0x6f8a74, .3); for (const a of [70, 74.6, 79.2, 83.4]) e.persiana(a, a + 3.2, 3, 0x8c4034, .3); for (let k = 0; k < 18; k++) e.caja(69 + k, 70 + k, 0, .12 * (18 - k) * .6, .1, 1.7, k % 2 ? 0xb5aea0 : 0xa59d8f)
  e.caja(69, 87.4, 4.98, 14.6, -.4, .5, noche); e.en(.5, (m) => { for (const [y0, y1, c] of [[5, 6.4, noche], [6.4, 8.1, teal], [8.1, 9.5, noche], [9.5, 11.2, teal], [11.2, 12.6, noche], [12.6, 14.4, teal]]) vidriera(m, 69, 87.4, y0, y1, 18, c, tinte(c, 1.4)); for (const s of [73.6, 79, 84.4]) m.caja(s - .1, s + .1, 4.9, 14.6, 0, .14, bl) }); e.caja(68.95, 87.4, 14.4, 14.75, -.4, .6, 0x9fa9a8)
})
// Hueco del chaflán: lo cierra el edificio de cristal de Cochabamba.
const chaflanCoL = () => {}
export const fachadasCochabambaLinares = {
  chaflanCoL,
  cristalCoL, orladasCoL, mestizoCoL, bloqueCoL, rojiblancoCoL, galeriaObraCoL, azuladoCoL, obraCurvaCoL, coliseumCoL,
  verdegrisCoL, pretilRosaCoL, rosaRejasCoL, tresVanosCoL, cornisaTejaCoL, amarilloAltoCoL, rojoAltoCoL, galeriaBlancaCoL, esquinaBlancaCoL,
  techoRojoCoL, tiendaBlancaCoL, listonesCoL, cilindroCoL, miradorVerdeCoL, aguamarinaCoL, patioBlancoCoL, vuelosLadrilloCoL, marcosBlancosCoL,
  mirandaCoL, bronceCoL, azulBlancoCoL, espejoCoL, espejoNorteCoL, basamentoCoL, salmonAltoCoL, muralAzulCoL, muralEsquinaCoL, verdeAltaCoL, adobeEsquinaCoL, cristalAltoCoL,
}
