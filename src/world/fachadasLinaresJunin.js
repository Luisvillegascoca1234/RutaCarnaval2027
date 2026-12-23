import { medido, sombra } from './piezasAyacuchoMercado'
import { barrotes, blanco, flanco, gradas, hormigon, sillarPintado, tinte, tono } from './piezasLinaresMercado'

// Junín, acera norte entre Petot y Linares, frente al atrio y la avenida
// Cívica. Abscisas de los alzados rectificados de agosto de 2015: s=0 en
// Linares para el tramo oeste y en el codo de la calle para el tramo este.

// Globo de Tigo: círculo azul con el nombre y, al lado, el blanco de «money».
function tigo(e, s, y, d, r = .24, money) {
  e.fino(() => {
    e.g.ring(e.X(s), y, d, 0, 0, r, 0x223f8f, 18); e.texto('tigo', s - r, s + r, y, r * .62, blanco, d + .012)
    if (money) { e.g.ring(e.X(s) + r * 1.15, y - r * .35, d + .004, 0, 0, r * .8, 0xf2f1ec, 16); e.texto('money', s + r * .45, s + r * 1.95, y - r * .35, r * .36, 0x4a4f7a, d + .016) }
  })
}
// Valla publicitaria sobre cerchas, por delante de la línea del tejado.
function valla(e, a, b, y0, y1, d, fondo) {
  e.caja(a, b, y0, y1, d - .14, d, 0x5d6062); e.pano(a, b, y0, y1, fondo, d + .01)
  for (const s of [a + .7, (a + b) / 2, b - .7]) { e.caja(s - .05, s + .05, y0 - 1.1, y0, d - .16, d - .06, 0x4a4b4c); e.fino(() => { const m = e.g.plano(e.X(s), d - .1, e.X(s), d - 2.2); m.line(0, y1 - .3, 2.1, y0 - .6, 0, .08, 0x55585a); m.line(0, y0, 2.1, y0 - .6, 0, .08, 0x55585a) }) }
  e.pano(b, a, y0, y1, 0x6d7072, d - .15)
}

// ------------------------------------------------------------- tramo oeste
// Kiosco de la esquina: casa gris con la puerta en el chaflán.
const kioscoLinM = medido(0, 6.3, (e) => {
  const gris = 0xa3a49a, H = 3.55
  e.caja(0, 6.25, -.3, H, -5, 0, gris); e.caja(-.05, 6.3, H - .06, H + .08, -5.1, .5, 0x9fb0b4); e.caja(0, 6.25, 2.75, 3.2, 0, .02, 0xddddd7); e.caja(0, 6.25, 2.6, 2.74, 0, .06, 0xdcdcd4); e.pano(0, 6.25, 3.2, 3.5, 0x7fa79b, .014)
  e.pano(3.3, 5.3, .3, 2.45, 0x26282a, .014); e.caja(3.15, 3.3, .25, 2.55, 0, .1, 0xb03a34); e.pano(4.35, 5.25, .35, 2.4, 0xdadcde, .05, 'afiches'); e.pano(3.35, 4.3, .35, 1.5, 0x55606a, .03, 'abarrotes')
  e.marco(3.3, 5.3, .3, 2.45, .08, 0xb03a34, .06); gradas(e, 3.1, 5.5, .28, 2, .5, 0x9a5a52)
  e.caja(3.75, 4.6, 2.2, 2.7, .05, .12, 0xdededb); tigo(e, 4.18, 2.45, .13, .28); e.pano(2.3, 3, 2.1, 2.45, 0xd7deda, .03); e.fino(() => { e.pano(2.35, 2.95, 2.3, 2.36, 0x5f8a72, .036); e.linea(.8, 1.8, 2, 3.3, .05, 0x4a3f38, .3); e.linea(1.1, 2.9, 2.6, 2.4, .04, 0x4a3f38, .28) })
  e.tubo(5.75, 0, 3.4, 0x8fa9b0, .2); e.pano(5.4, 6.2, .2, 2.5, tinte(gris, .93), .012)
})

// Edificio blanco de bandas naranjas: vidrio y antepechos alternos sobre una
// planta baja retirada tras la verja del rombo.
const bandasNaranjasLinM = medido(6.3, 13.85, (e) => {
  const rojo = 0xcf5540, cre = 0xf0ece2, H = 16.3, fondo = 10.4, v = .35
  e.caja(6.35, 13.8, 3.5, H, -fondo, 0, cre); e.caja(6.35, 13.8, -.3, 3.5, -fondo, -1.7, 0xd9d3c5)
  // Hastiales: revoque claro delante y ladrillo al fondo.
  e.izquierda(6.35, fondo, 0, (m) => { flanco(m, 0, fondo - 6.4, 3, H - 1, { piso: 2.7 }); m.pano(fondo - 6.4, fondo, 3, H, 0xdfdeda, .014); m.fino(() => { for (const y of [6.2, 8.9, 11.6, 14.2]) m.linea(fondo - 6.4, y - .1, fondo, y + .1, .05, 0xc98a7a, .03) }) })
  e.derecha(13.8, fondo, 0, (m) => { m.pano(0, 6.4, 3, H, 0xddd6bf, .014); flanco(m, 6.4, fondo, 3, H - .4, { piso: 2.7 }); m.fino(() => { for (const y of [6.2, 8.9, 11.6, 14.2]) m.linea(0, y, 6.4, y, .05, 0xc0604e, .03) }) })
  // Pretil roto y tanque.
  e.caja(6.35, 13.8, H, H + .5, -.4, -.1, cre); for (const [p, q, h] of [[-3, -.4, .55], [-5.5, -3, .9], [-7.5, -5.5, .4], [-fondo, -7.5, 1.1]]) e.caja(13.6, 13.8, H, H + h, p, q, 0xd9cdb4)
  e.base(() => { e.g.round(e.X(12.3), H + .6, H + 1.9, -2.2, .72, 0x1d1e20, .72, 12); e.g.round(e.X(12.3), H + 1.9, H + 2.2, -2.2, .72, 0x26272a, .3, 12) }); e.caja(11.4, 13.2, H, H + .6, -3, -1.4, 0xa89c88)
  for (let j = 0; j < 5; j++) {
    const y0 = 3.5 + j * 2.7, y1 = y0 + (j === 4 ? 1.95 : 1.5)
    e.caja(6.3, 13.85, y0, y1, 0, v, cre); e.caja(6.3, 13.85, y0, y0 + .08, 0, v + .05, rojo); e.caja(6.3, 13.85, y1 - .09, y1, 0, v + .05, rojo)
    for (const s of [7.35, 10.1, 13.35]) e.pano(s - .42, s + .42, y0 + .06, y1 - .06, rojo, v + .012)
    if (j < 4) { e.pano(6.4, 13.75, y1, y0 + 2.7, j < 2 ? 0x5c4a35 : 0x3a4356, .05, 'espejo'); e.reticula(6.4, 13.75, y1, y0 + 2.7, 7, [], 0x22252b, .08, .06) }
  }
  e.pano(6.3, 13.85, H - .02, H + .02, rojo, v + .02)
  // Planta baja: locales de reja tras la verja.
  e.pano(6.4, 13.75, .02, 3.5, 0xd2c9b4, -1.68); for (const [a, b] of [[7, 8.6], [9, 11], [11.4, 13.3]]) { e.pano(a, b, .1, 2.6, 0x8c8678, -1.66, 'cristal'); e.fino(() => e.reticula(a, b, .1, 2.6, 5, [.9, 1.75], 0xe6e2d6, -1.62, .05)) }
  e.caja(6.35, 13.8, -.05, .04, -1.7, .02, 0xa89f8e); for (const s of [6.45, 13.65]) e.caja(s - .12, s + .12, 0, 3.5, -.3, -.02, cre)
  e.fino(() => {
    for (let s = 6.6; s < 13.6; s += .19) e.pano(s - .018, s + .018, .15, 2.15, 0xdfdcd4, .03); for (const y of [.25, 1.1, 1.95]) e.pano(6.5, 13.7, y - .025, y + .025, 0xdfdcd4, .035)
    for (const s of [7.9, 10.1, 12.3]) for (const [a, y, b, z] of [[-.8, 1.1, 0, 1.75], [0, 1.75, .8, 1.1], [.8, 1.1, 0, .45], [0, .45, -.8, 1.1]]) e.linea(s + a, y, s + b, z, .06, 0xd9713a, .045)
    for (let i = 0; i < 9; i++) e.g.ring(e.X(6.95 + i * .8), 2.95, -1.55, .17, .17, .03, 0xe9e5da, 10)
  })
  for (const s of [6.5, 9, 11.2, 13.65]) e.caja(s - .04, s + .04, 0, 2.3, 0, .06, 0xdfdcd4)
})

// Casa de adobe crema con cuatro ventanas altas y la valla sobre el tejado.
const adobeVallaLinM = medido(13.85, 25.7, (e) => {
  const cre = 0xd6c79c, mad = 0x3a2a24, H = 4
  e.zocalo(.85, 0x8f918c, 'liso'); e.caja(13.85, 25.7, .85, .93, 0, .05, 0xa3a49a)
  e.tejado({ tipo: 'chapa', sube: 1.15, vuelo: .5, color: 0x8f5648, fondo: 7.2, fascia: [.12, 0x5a3a34], parches: [[.55, .8, .05, .6, 0xd2d2cc], [.82, .98, .1, .8, 0xbab6ae]] })
  for (const [a, b] of [[15.3, 16.35], [17.65, 18.65], [21.8, 22.6], [23.7, 24.55]]) { e.pano(a - .12, b + .12, 1.35, 3.25, tinte(cre, .86), .012); e.ventana(a, b, 1.42, 3.12, mad, { hojas: 2, cuadros: 5, tile: 'visillo' }); barrotes(e, a, b, 1.42, 3.12, 0x2e2a28, .12, .25) }
  e.pano(19.68, 20.92, .1, 3.2, tinte(cre, .84), .012); e.puerta(19.8, 20.8, 3.1, 0x3a2520, { y0: .15, montante: .5, hojas: 1 })
  for (const s of [16.95, 21.05, 23.2, 25.45]) { e.tubo(s, .1, 3.35, 0x35302e, .16); e.fino(() => { e.linea(s, 3.35, s - .25, 3.6, .1, 0x35302e, .2); e.linea(s - .25, 3.6, s - .25, 3.85, .1, 0x35302e, .4) }) }
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 26; i++) { const s = 14 + 11.4 * r(), y = .95 + 2.8 * r(), w = .1 + .35 * r(), h = .08 + .25 * r(); e.cara([[s - w, y - h * .5, .009], [s + w * .5, y - h, .009], [s + w, y + h * .4, .009], [s - w * .3, y + h, .009]], [0xc4b48a, 0xdfd2ac, 0xb9ac8c][i % 3]) } })
  e.caja(18.95, 19.35, .55, 1.05, 0, .06, 0xc9cbc4)
  // Valla de una crema: fondo gris, dos envases blancos. La fotografía del
  // anuncio se reduce a una mancha clara, sin rostro.
  valla(e, 14.2, 25.2, 4.95, 8.5, -.25, 0x43474f)
  e.fino(() => {
    const d = -.225; e.cara([[14.2, 4.95, d], [16.7, 4.95, d], [15.9, 6.6, d], [14.2, 7.6, d]], 0x8f7f78); e.cara([[14.2, 5, d + .004], [16.1, 5, d + .004], [15.4, 6.1, d + .004], [14.2, 6.8, d + .004]], 0xb59a8c)
    for (const [t, y, h] of [['PIEL MÁS', 7.75, .34], ['CLARA Y PAREJA', 7.3, .4], ['EN 2 PASOS', 6.88, .32]]) e.texto(t, 16.9, 21.2, y, h, 0xe9ebec, d + .02); e.texto('CONTROL BLANC RX', 17.6, 20.6, 6.35, .17, 0xb9bdc2, d + .02)
    for (const [a, b, y1] of [[21.55, 23.05, 8.2], [23.25, 24.35, 7.9]]) { e.cara([[a + .22, 5.25, d + .01], [b - .22, 5.25, d + .01], [b, y1 - .3, d + .01], [a, y1 - .3, d + .01]], 0xe6e8ea); e.cara([[a, y1 - .3, d + .01], [b, y1 - .3, d + .01], [b, y1, d + .01], [a, y1, d + .01]], 0xc9ccd0); e.pano(a + .45, b - .45, 6.4, 6.55, 0x8f959c, d + .02); e.pano(a + .3, b - .3, 5.25, 5.55, 0xb9bec4, d + .016) }
  })
})

// Hotel Virgen del Socavón: tres pisos de balcones ocres y, retirada, la
// torre del café con su bóveda y el rótulo vertical.
const hotelSocavonLinM = medido(25.7, 36.1, (e) => {
  const ocre = 0xb59a52, cre = 0xf0ece0, rojo = 0xa6242e, H = 12.7, v = .85, fondo = 13, atras = 3.9
  e.caja(25.75, 36.05, -.3, H, -fondo, -.02, cre); e.caja(27.2, 36.05, H, 22.5, -fondo, -atras, cre)
  // Hastial este con fajas inclinadas; al fondo, la cubierta curva roja.
  e.derecha(36.05, fondo, 0, (m) => {
    m.pano(0, fondo, 3, H, 0xdfded7, .01); m.pano(atras, fondo, H, 22.5, 0xdfded7, .01)
    for (let j = 0; j < 7; j++) { const y = 4.4 + j * 2.75, a = y > H - .6 ? atras + .8 : .9; m.pano(a, fondo, y, y + 1.05, ocre, .016) }
    // Mirador curvo del fondo: vidrio oscuro con aro rojo y su propio CAFÉ.
    const p = (k) => [6.6 + k * .64, 20 + 3.6 * Math.cos(Math.PI * (k - 2.4) / 15.4)]
    for (let i = 0; i < 10; i++) { const [a, y] = p(i), [b, z] = p(i + 1), c = [.03, .06]; m.cara([[a, 19.7, c[0]], [b, 19.7, c[0]], [b, z, c[0]], [a, y, c[0]]], 0x3c4650); m.cara([[a, y - .05, c[1]], [b, z - .05, c[1]], [b, z + .35, c[1]], [a, y + .35, c[1]]], rojo); m.fino(() => m.linea(a, 19.8, a, y, .05, 0x8a8f92, .045)) }
    m.caja(6.5, 13, 19.5, 19.78, 0, .1, rojo); m.texto('CAFÉ', 8, 11.4, 21.4, .7, 0xe6e9e6, .07)
  })
  e.izquierda(25.75, fondo, 0, (m) => m.pano(0, fondo, 3, H, 0xded9ca, .01))
  // Planta baja de piedra oscura.
  e.pano(25.7, 36.1, .02, 3.6, 0x3a302b, 0); e.trama(27.1, 36.1, .04, 3.55, 0x5a4a42, 'piedra', 2.4, 1.6, .008); e.pano(25.75, 27.05, 1.1, 3.6, 0xe0b428, .014); e.pano(25.75, 27.05, .02, 1.1, 0xb9b9b4, .014); tigo(e, 26.25, 2.3, .03, .3, true)
  e.pano(28.2, 30.3, .1, 2.65, 0x2a3034, .02); e.pano(28.25, 30.25, .15, 2.6, 0x9fb0b4, .026, 'cristal'); e.reticula(28.2, 30.3, .1, 2.65, 2, [2.2], 0xc9ccca, .05, .06)
  e.pano(32.9, 35.1, .1, 2.95, 0x2a3034, .02); e.pano(32.95, 35.05, .15, 2.9, 0xaab6b4, .026, 'cristal'); e.reticula(32.9, 35.1, .1, 2.95, 2, [2.35], 0xc9ccca, .05, .06); e.caja(32.7, 35.3, 3.05, 3.55, 0, .3, 0xddd9ce)
  e.fino(() => {
    // Afiches y género junto al minimarket.
    for (const [a, b, y0, y1, c] of [[27.15, 27.6, 1.9, 2.6, 0xc0392f], [27.65, 28.1, 1.9, 2.6, 0x3f6fae], [27.2, 27.65, 1.2, 1.8, 0xe08a2a], [27.7, 28.12, .9, 1.8, 0xd6d2c6], [30.4, 30.95, 1.7, 2.6, 0x4f86c0], [30.4, 30.95, .6, 1.6, 0xe2ded2]]) e.pano(a, b, y0, y1, c, .03, 'afiches')
    for (const [s, y] of [[28.85, 1.6], [29.7, 1.6], [33.5, 1.55], [34.5, 1.55]]) { e.linea(s - .2, y, s + .2, y, .035, 0xc9a94a, .06); for (const k of [-.2, 0, .2]) e.linea(s + k * .8, y, s + k * 1.1, y + .26, .03, 0xc9a94a, .06) }
    e.texto('SAUNA', 28.4, 29.3, 1.35, .13, 0xd9d2b4, .06); e.texto('SAUNA', 29.3, 30.2, 1.35, .13, 0xd9d2b4, .06); e.texto('HOTEL', 33.05, 34, 1.3, .14, 0xd9d2b4, .06); e.texto('Virgen del Socavón', 33.1, 34.9, 2.6, .2, 0xc9a94a, .06); e.numero(32.45, 2.35, '1179', .03)
    // Cuadro de la Virgen, con HOTEL a los dos lados.
    e.pano(31.1, 32.2, .75, 2.6, 0xb9605a, .03); e.marco(31.1, 32.2, .75, 2.6, .05, 0x5a4a3c, .06, true)
    e.vertical('HOTEL', 31.24, .95, 2.4, .2, blanco, .045); e.vertical('HOTEL', 32.06, .95, 2.4, .2, blanco, .045)
    const X = 31.65; e.cara([[X - .38, .9, .036], [X + .38, .9, .036], [X + .14, 2.2, .036], [X - .14, 2.2, .036]], 0x3a3134); e.cara([[X - .24, .95, .04], [X + .24, .95, .04], [X + .09, 2.05, .04], [X - .09, 2.05, .04]], 0x7a3a3a); e.g.ring(e.X(X), 2.18, .042, 0, 0, .11, 0xc99a7a, 12); e.linea(X - .12, 2.33, X + .12, 2.33, .06, 0xd2a93a, .044); e.linea(X - .33, 1.0, X + .33, 1.0, .03, 0xd2a93a, .044)
  })
  e.rotulo(27.2, 29.9, 3.32, 3.9, 0x8a2228, [['MINI MARKET', .22, 0xf0dc4a, .15], ['', .1, blanco]], v + .06); e.fino(() => { for (let i = 0; i < 8; i++) e.pano(27.4 + i * .3, 27.62 + i * .3, 3.38, 3.52, [0xd9d2c4, 0x3f6fae, 0xc9a94a, 0xd9573a][i % 4], v + .075) })
  e.rotulo(27.5, 30.6, 2.72, 3.28, 0xe0c02a, [['VIRGEN DEL SOCAVÓN', .16, 0x6a5a20, .15, -.4]], .32); tigo(e, 30.05, 3.03, .335, .2, true)
  // Balcones: faja ocre, tubos rojos y ventanas de cortinaje.
  for (let j = 0; j < 3; j++) {
    const y = 3.6 + j * 2.95
    e.caja(25.7, 36.1, y, y + .72, 0, v, ocre); e.caja(25.7, 36.1, y - .04, y + .02, 0, v - .02, 0xd2cbb8)
    for (const s of [25.85, 35.95]) e.caja(s - .14, s + .14, y + .7, y + 1.45, v - .3, v, ocre)
    for (const [a, b, t] of [[26.75, 28.9, 0], [30.1, 31.5, 1], [32.45, 35.2, 2]]) {
      const alto = y + (j === 2 ? 2.55 : 2.65)
      e.pano(a, b, y + .3, alto, j === 1 || t === 1 ? 0x3f4a66 : 0xd4dcd6, .02, j === 1 || t === 1 ? 'espejo' : 'visillo'); e.reticula(a, b, y + .3, alto, t === 1 ? 1 : 2, [], 0xe2ddcf, .03, .05)
      if (j === 1 || t === 1) e.fino(() => { const n = Math.max(4, Math.round((b - a) / .35)); for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n, h = .32 + .5 * Math.abs((i + .5) / n - .5) * 1.4; e.cara([[p, alto - h, .034], [(p + q) / 2, alto - h - .12, .034], [q, alto - h, .034], [q, alto, .034]], 0xd9b98a); e.cara([[p, alto - h, .034], [q, alto, .034], [p, alto, .034], [p, alto - h, .034]], 0xd9b98a) } })
    }
    if (j === 2) for (const s of [26.1, 35.55]) e.ventana(s - .28, s + .28, y + 1.75, y + 2.35, 0x5a3a30, { hojas: 1, tile: 'cristal' })
    e.fino(() => { for (const q of [.82, 1.0, 1.18, 1.42]) { e.pano(26, 35.8, y + q - .018, y + q + .018, rojo, v - .06) } })
    for (let s = 26; s < 36; s += 1.4) e.caja(s - .025, s + .025, y + .7, y + 1.45, v - .1, v - .05, rojo)
  }
  // Cornisa con el nombre y terraza.
  e.caja(25.7, 36.1, 12.1, 12.85, -.2, v, ocre); e.caja(25.75, 36.05, 11.95, 12.12, 0, v - .1, 0xddd8ca); e.fino(() => e.texto('Virgen del Socavón', 28, 33.2, 12.48, .46, 0x4f86b9, v + .02))
  for (let s = 25.9; s < 36.1; s += 1.27) e.caja(s - .025, s + .025, 12.85, 13.75, v - .12, v - .07, rojo); e.fino(() => { for (const y of [13, 13.25, 13.5, 13.74]) e.pano(25.9, 36, y - .018, y + .018, rojo, v - .08) })
  // Torre: cuerpo de arco, café acristalado, rótulo y tres ventanas.
  e.en(-atras, (m) => {
    m.pano(27.2, 36.05, H, 22.5, cre, .012); m.caja(27.2, 27.7, H, 19.8, 0, .25, ocre); m.caja(27.2, 30.2, 19.3, 19.7, 0, .3, ocre)
    m.arco(27.95, 30.05, 16.6, 19.1, { arranque: 18.3, rim: .16, marco: ocre, reja: null, tile: 'visillo', d: .16 }); m.pano(28.7, 30.05, 13.9, 16.1, 0xd4dcd6, .03, 'visillo')
    // Volumen del café: vidrios partidos por fajas ocres y bóveda.
    m.caja(30.3, 32.9, 13.2, 22.3, 0, .8, 0x46525a); for (const [y0, y1, c] of [[13.6, 16, 0x8a989c], [16.5, 18.9, 0x8a989c], [19.7, 22, 0x4a5458]]) { m.pano(30.45, 32.75, y0, y1, c, .82, 'cristal'); m.reticula(30.45, 32.75, y0, y1, 1, [], ocre, .84, .1) } for (const y of [16.02, 18.95]) m.caja(30.2, 33, y, y + .5, 0, .92, ocre)
    for (const s of [30.3, 32.9]) m.caja(s - .09, s + .09, 19.4, 22.3, 0, .92, ocre)
    m.g.arch(m.X(31.6), 22.2, .9, m.X(32.75) - m.X(31.6), 1.25, .28, ocre, 0x6d7c84, 14, .2); m.base(() => { const c = m.X(31.6), R = m.X(32.95) - c, p = (k) => [c + Math.cos(Math.PI * k / 12) * R, 22.2 + Math.sin(Math.PI * k / 12) * 1.52]; for (let i = 0; i < 12; i++) { const [a, y] = p(i), [b, z] = p(i + 1); m.g.quad([a, y, .9], [a, y, -3], [b, z, -3], [b, z, .9], tinte(ocre, .92)) } })
    m.fino(() => { m.texto('CAFÉ', 30.6, 32.7, 20.15, .5, 0xe6e9e6, .87); for (const s of [31.15, 31.6, 32.05]) m.g.ring(m.X(s), 21.2, .86, .2, .2, .05, 0xc9a94a, 12) })
    m.caja(32.95, 33.65, H, 22.5, 0, .3, 0xdcd5be); m.vertical('HOTEL', 33.3, 14.6, 21.8, .75, 0x4f86b9, .33)
    for (const y of [14.2, 16.7, 19.2]) { m.marco(34.15, 35.45, y, y + 1.4, .16, ocre, .1, true); m.ventana(34.15, 35.45, y, y + 1.4, 0xd2cbb8, { hojas: 2, tile: 'cristal' }) }
    m.caja(33, 36.05, 22.4, 22.56, -.3, .1, 0xd9d4c4); m.cara([[27, 19.8, .4], [28.2, 20.4, .1], [28.2, 20.6, .1], [27, 20, .4]], 0xc9302f)
  })
  e.caja(25.75, 36.05, H, H + .05, -atras, 0, 0xa89f8e)
})

// -------------------------------------------------------------- tramo este
// Distribuidora de cemento EMISA: casa azul baja con su valla.
function logoEmisa(e, s, y, k, lema) {
  e.fino(() => {
    const d = .03, w = 1.02 * k, h = 1.35 * k
    for (const q of [-1, 1]) { e.cara([[s + q * w, y, d], [s + q * w * .74, y, d], [s, y + h * .78, d], [s, y + h, d]], blanco) }
    e.cara([[s - w * .56, y + .02, d], [s + w * .56, y + .02, d], [s, y + h * .6, d], [s, y + h * .6, d]], blanco)
    e.texto('EMISA', s - w, s + w, y - .28 * k, .42 * k, blanco, d); if (lema) e.texto('CULTURA DE DESARROLLO', s - w, s + w, y - .62 * k, .13 * k, blanco, d)
  })
}
const emisaLinM = medido(3.1, 15, (e) => {
  const azul = 0x24569c, H = 3.4, gran = 0x4f1f24
  e.tejado({ tipo: 'teja', sube: 1, vuelo: .35, color: 0x8f5a48, fondo: 6.8, fascia: [.12, 0xa8603a], parches: [[.02, .14, 0, .5, 0x9aa0a0]] })
  e.zocalo(.5, 0x9a907c, 'mamposteria')
  e.pano(5, 5.22, .1, 2.6, 0xc9713a, .02); e.puerta(5.25, 7.7, 2.55, gran, { hojas: 5, marco: 0x3a171a }); e.fino(() => e.pano(6.3, 6.68, 1.3, 1.78, 0xdedad2, .05, 'afiches'))
  e.puerta(10.35, 11.75, 2.42, 0xe4e6e2, { tile: 'cristal', marco: 0xd9dcd8 }); barrotes(e, 10.35, 11.75, .1, 2.42, 0xf0f0ec, .11, .13); e.ventana(11.85, 12.75, 1.05, 2.4, 0x4a2c26, { tile: 'visillo', reja: 0xe6e6e0 }); e.puerta(13.2, 14.2, 2.42, gran, { hojas: 2, marco: 0x3a171a })
  for (const s of [6.6, 11.6]) { e.texto('SÓLIDOS', s - 1.2, s + 1.2, 3.08, .3, blanco); e.texto('CIMIENTOS', s - 1.2, s + 1.2, 2.77, .19, blanco) }
  logoEmisa(e, 4.05, 1.4, .72, false); logoEmisa(e, 9.05, 1.55, 1, true); e.medidor(14.65, 1.75)
  for (const s of [3.85, 9.05, 13]) e.caja(s - .05, s + .05, 0, 3.9, .1, .2, 0x7d8284)
  // Valla: ciudad, obrero y bolsa de cemento. La figura no lleva rasgos.
  valla(e, 3.6, 14.35, 3.75, 7.95, .1, 0xe6eaec)
  e.fino(() => {
    const d = .125, r = e.g.r
    e.cara([[3.6, 5.2, d], [12, 5.2, d], [12, 6.6, d], [3.6, 6, d]], 0x4f9cc4); e.cara([[7, 6.05, d + .003], [12, 6.75, d + .003], [12, 6.9, d + .003], [7, 6.15, d + .003]], 0xe6eef0); e.cara([[3.6, 3.75, d], [12, 3.75, d], [12, 5.6, d], [3.6, 5.05, d]], 0x8a7f7a)
    for (let i = 0; i < 30; i++) { const s = 7.4 + 4.3 * r(), y = 3.85 + 1.2 * r(), h = .15 + .35 * r(); e.pano(s, s + .12 + .2 * r(), y, y + h, [0xd9d6cc, 0xb9b4a8, 0xe6e2d6, 0x9a8f86][i % 4], d + .006) }
    for (const [a, b, y1] of [[7.6, 8, 5.55], [3.7, 4.1, 4.9]]) e.pano(a, b, 3.9, y1, 0xdadddb, d + .008)
    e.pano(5.7, 7.2, 4.35, 7.1, 0x9aa0a4, d + .01); for (let j = 0; j < 11; j++) e.pano(5.72, 7.18, 4.42 + j * .24, 4.53 + j * .24, 0x4a4f55, d + .014)
    // Obrero: casco, tapaboca y chaqueta parda.
    e.cara([[3.85, 3.75, d + .016], [5.4, 3.75, d + .016], [5.45, 6.25, d + .016], [4.15, 6.25, d + .016]], 0xa58f7c); e.cara([[5, 4.55, d + .02], [6.5, 4.25, d + .02], [6.5, 4.5, d + .02], [5.2, 5.1, d + .02]], 0x9a846f); e.g.ring(e.X(4.85), 6.62, d + .02, 0, 0, .36, 0xb58f78, 14); e.g.ring(e.X(4.85), 6.42, d + .024, 0, 0, .2, 0xe4e4e0, 12); e.cara([[4.42, 6.75, d + .026], [5.28, 6.75, d + .026], [5.1, 7.15, d + .026], [4.6, 7.15, d + .026]], 0xeceef0)
    e.texto('Compartiendo sueños,', 6.7, 10.9, 7.52, .29, 0x4a4f58, d + .03); e.texto('construyendo PROGRESO', 7.6, 11.8, 7.13, .27, 0x4a4f58, d + .03); e.cara([[8, 3.75, d + .012], [13.9, 3.75, d + .012], [12, 4.55, d + .012], [10.6, 4.5, d + .012]], 0xe9ece9); e.texto('SOLIDEZ Y CONFIANZA', 9.6, 12.8, 4.05, .26, 0x3a3f48, d + .03)
    // Bolsa.
    e.pano(12, 14.3, 3.85, 7.9, 0x2a5fa6, d + .016); e.cara([[12, 6.4, d + .02], [12.6, 7.9, d + .02], [12.25, 7.9, d + .02], [12, 7.6, d + .02]], 0xd9b98a); e.g.arch(e.X(13.2), 5.2, d + .03, .62, .85, .04, 0xc9a566, 0xc9a566, 12, 0); e.pano(12.35, 14.05, 5.05, 5.22, 0xc9a566, d + .034); for (const q of [-1, 1]) e.cara([[13.1 + q * .55, 6.8, d + .03], [13.1 + q * .38, 6.8, d + .03], [13.1, 7.35, d + .03], [13.1, 7.55, d + .03]], blanco); e.texto('EMISA', 12.5, 13.7, 6.6, .24, blanco, d + .03)
  })
})

// Casa ocre del Snack Camaim, de sillares con junta blanca y faja turquesa.
const camaimLinM = medido(15, 25, (e) => {
  const ocre = 0xd9a45c, turq = 0x2f7a6c, mad = 0x5a332c, H = 7.4
  e.tejado({ tipo: 'chapa', sube: .8, vuelo: .5, color: 0x8d8a86, fondo: 7.4, fascia: [.1, 0x6a625a] }); e.caja(15, 25, 6.75, 7.25, 0, .12, tinte(ocre, 1.06))
  e.pano(15, 25, .02, 1.95, 0x857b6a, .012); for (const [a, b] of [[15, 16.75], [17.75, 18.25], [19.25, 19.85], [20.75, 21.75], [23.75, 25]]) sillarPintado(e, a, b, .05, 1.95, 5, .5, 0xe6e2d8, .02, a); for (const [a, b] of [[18.25, 19.25], [21.75, 23.75]]) sillarPintado(e, a, b, .05, .95, 2, .5, 0xe6e2d8, .02, a)
  e.caja(15, 25, 1.95, 2.45, 0, .04, turq); e.fino(() => { for (let s = 15.4; s < 25; s += .5) e.linea(s, 1.97, s + ((s * 7 | 0) % 3 - 1) * .08, 2.43, .02, tinte(turq, .65), .046) })
  for (const [a, b, n] of [[15.55, 17.35, 5], [17.95, 18.95, 3], [19.55, 20.6, 3], [21.65, 23.8, 5]]) { e.marco(a, b, 3.75, 5.1, .13, turq, .1, true); e.ventana(a, b, 3.75, 5.1, mad, { hojas: n, tile: 'cortina' }); e.fino(() => e.pano(a, b, 4.68, 4.73, mad, .115)); e.caja(a - .15, b + .15, 3.56, 3.64, 0, .16, 0xd6d2c4) }
  e.pano(16.75, 17.75, .05, 1.95, sombra, .014); e.puerta(16.78, 17.1, 1.93, mad, { hojas: 1 }); e.pano(17.1, 17.7, .2, 1.5, 0xe1e1e1, .02, 'gastronomia'); e.fino(() => e.pano(17.4, 17.62, .5, 1.6, 0xdadcde, .05))
  e.ventana(18.25, 19.2, .95, 1.93, mad, { tile: 'cristal', hojas: 2 }); e.fino(() => { for (const y of [1.1, 1.3, 1.5, 1.7]) e.pano(18.2, 19.25, y - .012, y + .012, 0x4a3a34, .16); for (const s of [18.45, 18.95]) e.pano(s - .012, s + .012, .95, 1.9, 0x4a3a34, .165); e.pano(18.28, 18.78, .8, 1.45, 0x1f2220, .18); e.texto('HOY', 18.3, 18.76, 1.3, .15, 0xcfd24a, .195); e.texto('ALMUERZO', 18.3, 18.76, 1.08, .09, 0xe08a5a, .195) })
  e.puerta(19.85, 20.7, 2, 0x4f2f2a, { hojas: 1 }); e.caja(20, 20.3, 2.52, 2.68, 0, .03, turq); e.fino(() => e.numero(20.15, 2.6, '1154', .04))
  e.ventana(21.8, 23.7, 1, 1.93, mad, { hojas: 4, tile: 'visillo' }); e.fino(() => { for (let k = 1; k < 7; k++) e.pano(21.75, 23.75, 1 + k * .14, 1.02 + k * .14, 0x4a3a34, .15); for (let s = 21.95; s < 23.7; s += .42) e.pano(s, s + .02, .98, 1.95, 0x4a3a34, .155) })
  // Letrero de la pollería y chapa roja de refresco.
  e.rotulo(15.55, 17.75, 2.62, 3.2, 0xd9c23a, [['SNACK CAMAIM', .24, 0xb52a2a, .12, -.25], ['ENTEROS · MEDIOS · CUARTOS', .07, 0x2f3a5a, -.12, -.35]], .14); e.fino(() => { e.pano(17.28, 17.73, 2.64, 3.18, 0x9a5a2a, .15); e.texto('BROASTER', 17.3, 17.72, 2.98, .08, blanco, .165); e.texto('PIQUE', 17.3, 17.72, 2.74, .1, blanco, .165); e.g.ring(e.X(16.85), 2.78, .156, 0, 0, .13, 0xe6e2d8, 12); e.g.ring(e.X(16.85), 2.78, .162, 0, 0, .08, 0x9a5230, 10) })
  e.fino(() => { e.g.ring(e.X(16.5), 3.72, .3, 0, 0, .2, 0xc2202a, 14); e.linea(16.7, 3.72, 16.95, 3.72, .04, 0x3a3836, .2) })
  e.fino(() => { e.linea(15.1, 6.3, 25, 6.75, .025, 0x26262a, .06); e.linea(21.3, 2.5, 21.3, 6.4, .025, 0x3a3836, .03); e.linea(24.6, 6.7, 24.85, 5.2, .02, 0x26262a, .06) })
  e.derecha(25, 7.2, 0, (m) => m.trama(0, 7.2, 2, 7.1, tono(0xb9907a, 'ladrillo'), 'ladrillo', 1.9, 1.4))
})

// Casita naranja de calamina clara, con la puerta de rombos en espiga.
const casitaNaranjaLinM = medido(25, 35.4, (e) => {
  const nar = 0xe09a52, H = 2.35, pas = 0x4a3530
  e.tejado({ tipo: 'chapa', sube: 1.45, vuelo: .3, color: 0xb9b4aa, fondo: 6.8 }); e.zocalo(.3, 0x8f8a80, 'mamposteria')
  for (const [a, b] of [[26, 27.3], [33.4, 34.75]]) { e.ventana(a, b, .95, 2.05, 0x5a3a2c, { hojas: 3, tile: 'cristal' }); e.fino(() => { for (let k = 0; k < 7; k++) e.pano(a - .04, b + .04, 1 + k * .16, 1.02 + k * .16, 0x3f2f2a, .13); for (let s = a; s < b + .01; s += .32) e.pano(s - .012, s + .012, .92, 2.08, 0x3f2f2a, .135) }) }
  e.pano(29.35, 29.6, .08, 2.12, tinte(nar, .84), .014); e.pano(29.6, 30.42, .08, 2.1, 0x6a3a22, .02)
  e.fino(() => {
    // Tablas en espiga alrededor de un rombo oscuro.
    const m = 30.01, y = 1.05; for (let k = 5; k > 0; k--) { const w = Math.min(.4, .09 * k), h = .2 * k; e.cara([[m - w, y, .03 + .002 * (5 - k)], [m, y - h, .03 + .002 * (5 - k)], [m + w, y, .03 + .002 * (5 - k)], [m, y + h, .03 + .002 * (5 - k)]], k % 2 ? 0xc98a3f : 0x7a2f22) }
    for (let k = 0; k < 4; k++) for (const q of [-1, 1]) { e.linea(m, 1.98 - k * .13, m + q * .4, 1.62 - k * .13, .03, k % 2 ? 0x8a4a26 : 0xd2954a, .028); e.linea(m, .12 + k * .13, m + q * .4, .48 + k * .13, .03, k % 2 ? 0x8a4a26 : 0xd2954a, .028) }
    // Rótulo celeste repintado: sólo quedan manchas.
    const az = 0x3f9ac9; for (const [a, b, y0, y1] of [[30.75, 31.15, 1.65, 1.95], [31.15, 31.45, 1.62, 1.7], [30.6, 32, 1.2, 1.5], [30.8, 31.95, .88, 1.05]]) e.cara([[a, y0, .02], [b, y0 - .04, .02], [b, y1 - .05, .02], [a, y1, .02]], az)
    const r = e.g.r; for (let i = 0; i < 12; i++) { const s = 30.7 + 1.2 * r(), y0 = 1.18 + .25 * r(); e.pano(s, s + .05 + .1 * r(), y0, y0 + .04 + .1 * r(), [nar, 0x9a5a3a][i % 2], .024) }
  })
  e.pano(32.15, 33.05, .08, 2.12, tinte(nar, .84), .014); e.puerta(32.3, 32.98, 2.08, pas, { hojas: 2, tile: 'madera' }); e.medidor(28.7, 1.4)
})

// Apartamentos crema de carpintería blanca y recercos rojos, con galería
// acristalada en el último piso.
const recercosRojosLinM = medido(35.4, 45.4, (e) => {
  const cre = 0xe3d3ae, rojo = 0xa5443a, H = 11.9, fondo = 10.5, v = .5, marcoC = 0xe6dcb4
  e.caja(35.45, 45.35, -.3, H, -fondo, -.02, cre); e.derecha(45.35, fondo, 0, (m) => flanco(m, 0, fondo, 4.9, H, { c: 0xb98a76, piso: 2.9, desde: 2.4, viga: 0xa99c8f })); e.izquierda(35.45, fondo, 0, (m) => flanco(m, 0, fondo, 2, H, { c: 0xc4a090, piso: 2.9, desde: 2.4, viga: 0xb0a496 }))
  e.pano(35.4, 45.4, 0, 2.55, 0x86867a, 0); sillarPintado(e, 35.4, 45.4, .02, 2.55, 7, .75, 0xa5645a, .012)
  e.caja(35.4, 45.4, 2.55, 2.95, 0, v, 0xb5604e); e.caja(35.4, 45.4, 2.95, 9.35, 0, v, cre)
  e.en(v, (m) => {
    // Bajante roja y cuerpo de ventanas de suelo a techo, a la izquierda.
    m.caja(36.28, 36.42, 2.7, 11.5, 0, .1, rojo); for (const y of [2.98, 5.95]) { m.pano(35.45, 36.2, y, y + 2.6, 0xb9bdb6, .014, 'cortina'); m.reticula(35.45, 36.2, y, y + 2.6, 2, [y + .85, y + 2], marcoC, .03, .06) }
    for (const y of [4.1, 6.85]) for (const [a, b, n] of [[36.75, 38.2, 2], [38.85, 41.25, 3], [42.1, 44.6, 3]]) {
      m.marco(a, b, y, y + 1.45, .14, rojo, .1, true); m.ventana(a, b, y, y + 1.45, marcoC, { hojas: n, tile: y < 5 ? 'cortina' : 'cristal' }); m.fino(() => { m.linea(a, y + .95, b, y + .95, .09, marcoC, .11); m.linea((a + b) / 2 - .35, y + .62, (a + b) / 2 + .35, y + .62, .09, marcoC, .112) }); m.caja(a - .2, b + .2, y - .2, y - .1, 0, .14, rojo)
    }
  })
  // Galería inclinada del ático.
  e.caja(35.4, 45.4, 9.3, 9.5, 0, v + .12, rojo); e.cara([[35.45, 9.5, v], [45.35, 9.5, v], [45.35, 11.7, v - .35], [35.45, 11.7, v - .35]], 0x8d979c); for (let i = 0; i <= 10; i++) { const s = 35.45 + 9.9 * i / 10; e.cara([[s - .05, 9.5, v + .015], [s + .05, 9.5, v + .015], [s + .05, 11.7, v - .335], [s - .05, 11.7, v - .335]], marcoC) }
  for (const s of [35.47, 45.33]) e.cara([[s, 9.5, 0], [s, 9.5, v], [s, 11.7, v - .35], [s, 11.7, 0]], 0xa4aeb0); e.caja(35.4, 45.4, 11.65, 11.85, -.3, v - .2, marcoC); e.caja(35.4, 45.4, 11.85, 12, -.6, v - .1, rojo)
  e.caja(38, 45.35, H, 14.1, -fondo, -4.2, 0xa8786a); e.trama(38, 45.35, H, 14.1, tono(0xb9907c, 'ladrillo'), 'ladrillo', 2, 1.6, -4.18); e.caja(37.8, 45.4, 14.1, 14.25, -fondo - .1, -4, hormigon); e.cara([[37.6, 13.9, -4.1], [41, 13.9, -4.1], [41, 14.4, -7], [37.6, 14.4, -7]], 0xd9a83a)
  // Bajos: rejas de forja y puertas claras.
  const beige = 0xcbb986
  for (const [a, b] of [[35.5, 36.6], [37, 38.55]]) { e.ventana(a, b, .75, 2.1, 0xd9cfa8, { hojas: 2, tile: 'visillo' }); e.fino(() => { const n = Math.round((b - a) / .38); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const s = a + (b - a) * (i + .5) / n, y = .98 + j * .45; e.g.ring(e.X(s), y, .13, .13, .19, .02, 0xb0803f, 8); e.linea(s - .19, y - .22, s + .19, y + .22, .018, 0xe6e0cc, .135); e.linea(s + .19, y - .22, s - .19, y + .22, .018, 0xe6e0cc, .135) } }) }
  e.tubo(39.05, .1, 2.6, rojo, .1); e.puerta(39.55, 40.4, 2.25, beige, { tile: 'cristal', montante: .3, marco: beige }); e.ventana(41.4, 42, 1.05, 2.4, 0xe6e2d8, { hojas: 1, tile: 'visillo', reja: 0xe9e6dc }); e.caja(41.35, 42.05, .92, 1.02, 0, .1, rojo); e.puerta(42.1, 43.75, 2.5, 0xe9e5d6, { montante: .3, marco: 0xd9d3c0 }); e.puerta(44.3, 45.25, 2.45, 0xb9aa78, { montante: .2, marco: 0x9a8c60 })
  e.fino(() => { e.linea(35.5, 3.4, 45, 3.85, .025, 0x2a2a2c, v + .03); e.linea(35.5, 5.9, 45, 6.25, .025, 0x2a2a2c, v + .03) })
})

// Casa del garaje: cuerpo retirado con cubierta de fibrocemento delante.
const garajeOnduladoLinM = medido(45.4, 50.4, (e) => {
  const c = 0xe0c4a2, H = 5.6, atras = 1.6
  e.caja(45.45, 50.35, -.3, H, -7, -atras, c); e.caja(45.4, 50.4, H - .45, H, -7.05, -atras + .3, tinte(c, .93)); e.caja(45.45, 50.35, -.3, 2.95, -atras, 0, c)
  e.en(-atras, (m) => { m.marco(46.45, 47.95, 3.7, 4.95, .12, tinte(c, 1.08), .08, true); m.ventana(46.45, 47.95, 3.7, 4.95, 0x4f3f34, { hojas: 3, tile: 'cortina' }) })
  e.cara([[45.35, 2.95, .35], [50.4, 2.95, .35], [50.4, 3.5, -atras], [45.35, 3.5, -atras]], 0xa39a90); e.cara([[50.4, 2.93, .35], [45.35, 2.93, .35], [45.35, 3.48, -atras], [50.4, 3.48, -atras]], 0x7f776e); e.fino(() => { for (let s = 45.45; s < 50.4; s += .24) { e.cara([[s, 2.98, .36], [s + .1, 2.98, .36], [s + .1, 3.53, -atras], [s, 3.53, -atras]], 0x857c72); e.caja(s, s + .1, 2.9, 3.02, .3, .38, 0xb5aca0) } })
  e.persiana(46.6, 48.95, 2.7, 0x7a4038); e.pano(45.4, 46.45, .02, .75, 0x9c8a7a, .014); e.pano(49.1, 50.4, .02, .75, 0x9c8a7a, .014); e.fino(() => { e.pano(49.3, 49.65, 1.5, 2, 0xddd9cf, .02, 'afiches'); e.garabato(45.7, 46, 1.2, 0x4a4a4c) })
})

// Casa de la esquina de Petot: dos plantas y, en el codo, una sola.
export function casaEsquinaPetot(e, a, b, huecos) {
  const c = 0xdfc09a, pl = 0x94867a
  e.pano(a, b, .02, .9, pl, .014); e.fino(() => { for (let s = a + .9; s < b; s += .9) e.pano(s, s + .02, .03, .9, tinte(pl, .8), .02); e.pano(a, b, .88, .92, tinte(pl, 1.12), .022) })
  for (const [p, q, y0, y1, n] of huecos) {
    e.marco(p, q, y0, y1, .1, tinte(c, 1.05), .02, true); e.ventana(p, q, y0, y1, 0x6a3a2c, { hojas: n, tile: 'visillo' }); e.caja(p - .15, q + .15, y0 - .16, y0 - .05, 0, .17, 0xa39a8e)
    e.fino(() => { for (let k = 1; k < 7; k++) e.pano(p, q, y0 + (y1 - y0) * k / 7 - .01, y0 + (y1 - y0) * k / 7 + .01, 0x5a2f28, .14); for (let s = p + .06, i = 0; s < q; s += .18, i++) { const h = (y1 - y0) * (i % 3 === 1 ? .45 : 1); e.pano(s - .01, s + .01, y0 + (y1 - y0 - h) * .5, y1 - (y1 - y0 - h) * .5, 0x5a2f28, .145) } })
  }
  e.fino(() => { const r = e.g.r; for (let i = 0; i < Math.round((b - a) * 2.6); i++) { const s = a + .1 + (b - a - .5) * r(), y = i % 3 ? .95 + .7 * r() : 2.5 + 2 * r(), w = .06 + .2 * r(), h = .05 + .16 * r(); e.cara([[s, y, .012], [s + w, y - h * .4, .012], [s + w * 1.2, y + h, .012], [s - w * .2, y + h * .8, .012]], [0xb9d6c4, 0xd2b088, 0xe8cfae][i % 3]) } })
}
const casaPetotLinM = medido(50.4, 57.4, (e) => {
  const c = 0xdfc09a, H = 6.9
  casaEsquinaPetot(e, 50.4, 57.4, [[54.3, 56.5, 1.55, 3, 3]])
  e.caja(50.4, 57.4, H - .6, H, -.3, .22, tinte(c, .9)); e.marco(52.35, 56.45, 4.45, 5.95, .1, tinte(c, 1.05), .05, true); e.ventana(52.35, 56.45, 4.45, 5.95, 0x5f3a2a, { hojas: 5, tile: 'cortina' }); e.caja(52.2, 56.6, 4.28, 4.4, 0, .16, 0xa39a8e)
  e.puerta(51.4, 52.2, 2.95, 0x7a4a2a, { y0: .3, montante: .35, hojas: 1 }); gradas(e, 51.3, 52.3, .28, 2, .3, 0x8f4a3a); e.garabato(52.75, 53.15, 1.75, 0x1f1f22)
  e.tubo(57.2, .1, 6.2, 0xe0caa4, .12); e.caja(56.4, 57, H, H + 1.2, -1.6, -1, 0xcdb596); e.caja(56.3, 57.1, H + 1.15, H + 1.3, -1.7, -.9, 0x9a8a78)
  e.fino(() => { e.linea(50.5, 6.4, 57.3, 6.1, .025, 0x26262a, .26); e.caja(55.6, 56.3, 6.05, 6.3, .2, .4, 0x8f9290) })
})
const codoPetotLinM = medido(57.4, 60.5, (e) => { casaEsquinaPetot(e, 57.4, 60.5, [[58.4, 59.5, 1.55, 3, 2]]); e.caja(57.4, 60.5, 4.55, 4.75, -.3, .06, 0xcfb08a); e.garabato(58.3, 59.7, 1.1, 0x1f1f22); e.fino(() => e.garabato(59.7, 60.3, 2, 0x1f1f22)) })

export const fachadasLinaresJunin = {
  kioscoLinM, bandasNaranjasLinM, adobeVallaLinM, hotelSocavonLinM, emisaLinM, camaimLinM, casitaNaranjaLinM, recercosRojosLinM, garajeOnduladoLinM, casaPetotLinM, codoPetotLinM,
}
