import { medido, sombra } from './piezasAyacuchoMercado'
import { localesAyacucho, torreAyacucho } from './fachadasLinaresEste'
import { mata } from './fachadasMurguiaColegios'
import { barrotes, flanco, gradas, hormigon, tinte, tono } from './piezasLinaresMercado'

// Ayacucho entre Petot y Linares. Ninguna panorámica entra en la cuadra: los
// primeros predios de cada esquina se midieron desde los cruces (agosto de
// 2015) y el resto se estima con esas vistas oblicuas y la cubierta de la
// ortofoto. Acera norte: s=0 en Linares; acera sur: s=0 en Petot.
const verde = 0x97c971, crema = 0xe6ddd2, pardo = 0x6f3a2c

// ------------------------------------------------------------- acera norte
// Esquina de Linares: gradas y jardinera con un pino delante de la casa ocre
// retirada, con pilares blancos y cubierta parda.
const pinoLinM = medido(0, 13.6, (e) => {
  const ocre = 0xcaa25a, H = 11.2, atras = 3.2, fondo = 11, bl = 0xeae6dc
  // La esquina de Linares la ocupa marcosBlancosCoL; este cuerpo empieza después.
  e.caja(8, 13.5, -.3, H, -fondo, -atras, ocre)
  e.caja(7.9, 13.6, H, H + .14, -fondo, -atras + .35, 0x5f5a55); e.cara([[7.9, H + .14, -atras + .35], [13.6, H + .14, -atras + .35], [13.6, H + 1, -7], [7.9, H + 1, -7]], 0xb0905a); e.cara([[13.6, H + .14, -atras + .35], [13.6, H + .14, -7], [13.6, H + 1, -7], [13.6, H + 1, -7]], ocre)
  e.en(-atras, (m) => {
    for (let j = 0; j < 3; j++) { const y = 3 + j * 2.7; m.caja(8, 13.5, y - .12, y + .12, 0, .16, bl); for (const [a, b] of [[8.7, 12.6]]) m.ventana(a, b, y + .95, y + 2.2, 0x4f3a30, { hojas: 4, tile: j % 2 ? 'cortina' : 'cristal' }) }
    for (const s of [8.2, 13.25]) m.caja(s - .2, s + .2, 0, H - .1, 0, .22, bl)
    m.ventana(8.9, 12.3, 1.3, 2.5, 0x4f3a30, { hojas: 4, reja: 0x3a3836 })
  })
  // Terraza de gradas y jardinera de piedra.
  e.caja(0, 13.6, -.1, .6, -atras, -1.3, 0xa89c88); for (let i = 0; i < 3; i++) e.caja(4.6, 7.6, -.1, .15 + .15 * i, -1.35 - .3 * i, -.35 - .3 * i, tinte(0xb0a490, 1 - .04 * i))
  for (const [a, b] of [[0, 4.5], [7.7, 13.6]]) { e.caja(a, b, -.2, .62, -1.35, 0, 0xa3957e); e.trama(a, b, .02, .6, 0xb0a48e, 'piedra', 1.9, 1.1, .008); e.caja(a, b, .6, .7, -1.35, .04, 0xc9c0ae); e.caja(a + .15, b - .15, .68, .74, -1.2, -.12, 0x5a4a38) }
  for (const s of [4.5, 7.7, 13.45]) { e.caja(s - .16, s + .16, 0, 2.35, -.3, 0, bl); e.caja(s - .21, s + .21, 2.35, 2.5, -.35, .05, tinte(bl, .92)) }
  // Pino de la esquina y arbustos bajos.
  e.base(() => e.g.box(e.X(2), 1.6, -.7, .22, 2, .22, 0x6a5442)); for (const [y, r, h] of [[1.3, .95, 2.4], [2.8, .8, 2.2], [4.2, .55, 1.9]]) mata(e.g, e.detalle, e.X(2), y, -.7, r, h, 0x3f6238)
  for (const s of [9, 10.6, 12.2]) mata(e.g, e.detalle, e.X(s), .7, -.65, .42, .75, 0x5a7240)
})

// Torre en obra de ocho pisos: pórtico de hormigón, paños de ladrillo y
// puntales en las losas altas.
const obraAyacuchoLinM = medido(19, 30, (e) => {
  const lad = 0xb06a52, H = 25.8, piso = 2.82, y0 = 3.2, fondo = 12
  e.caja(19.05, 29.95, -.3, H - 5.6, -fondo, -.15, 0x9a5f4c)
  for (const [lado, s] of [['izquierda', 19.05], ['derecha', 29.95]]) e[lado](s, fondo, 0, (m) => { flanco(m, 0, fondo, 3, H - 5.6, { c: lad, piso, desde: y0 - piso }); for (const q of [.2, 4, 8, 11.8]) m.pano(q - .15, q + .15, 0, H - 5.6, hormigon, .024); m.fino(() => { for (let j = 0; j < 6; j++) for (const q of [2, 6, 9.6]) m.pano(q - .55, q + .55, y0 + j * piso + 1.75, y0 + j * piso + 2.05, 0x2c2826, .03) }) })
  e.trama(19.05, 29.95, y0, H - 5.6, tono(lad, 'ladrillo'), 'ladrillo', 2, 1.6, -.14)
  for (let j = 0; j < 9; j++) {
    const y = y0 + j * piso
    e.caja(19, 30, y - .16, y + .12, j < 7 ? -.3 : -fondo, .06, hormigon)
    if (j < 6) for (const [a, b, u, w] of [[19.6, 21.2, 1.65, 2.1], [25.4, 27, 1.65, 2.1], [22.2, 23.6, .15, 2.35], [27.9, 29.4, 1.65, 2.1]]) { e.pano(a, b, y + u, y + w, sombra, -.12); if (u < 1) e.pano(a, b, y + .2, y + .9, 0x8f867a, -.115) }
    else if (j === 6) {
      // Planta abierta: encofrado oscuro del techo, puntales y ladrillo al fondo.
      e.caja(19.1, 29.9, y + piso - .24, y + piso - .17, -fondo, -.02, 0x6d5f4e)
      for (let i = 0; i < 9; i++) { const s = 19.9 + i * 1.18, q = ((i * 7) % 3 - 1) * .1; for (const d of [-.5, -4, -8]) e.linea(s, y + .12, s + q, y + 2.6, .1, tinte(0xb08a5e, .8 + .1 * (i % 3)), d) }
      e.caja(23.4, 25.2, y + .1, y + 2.6, -7.5, -5.5, 0x8a5a48); e.pano(19.3, 24, y + .12, y + .75, tono(lad, 'ladrillo'), -.1, 'ladrillo')
    } else if (j === 7) {
      // Última planta con tabiques de ladrillo ya levantados y dos huecos.
      e.caja(19.1, 29.9, y + piso - .24, y + piso - .17, -fondo, -.02, 0x6d5f4e)
      for (const [a, b] of [[19.3, 21.6], [23, 27.3]]) { e.caja(a, b, y + .1, y + 2.6, -.3, -.12, 0x9a5f4c); e.trama(a, b, y + .12, y + 2.6, tono(lad, 'ladrillo'), 'ladrillo', 2, 1.6, -.11) }
      for (const s of [19.1, 29.72]) e.caja(s, s + .18, y + .1, y + 2.6, -9, -2.2, 0xa8644f)
    }
  }
  for (const s of [19.15, 21.75, 24.1, 27.45, 29.85]) e.caja(s - .16, s + .16, 0, y0 + 8 * piso, -.35, .04, hormigon); for (const s of [19.2, 24.1, 29.8]) e.caja(s - .16, s + .16, y0 + 5 * piso, y0 + 8 * piso, -fondo + .3, -fondo + .6, hormigon)
  // Bajo cerrado con calamina.
  e.pano(19.3, 29.7, .02, 3.05, 0x3a3430, -.13); e.fino(() => { for (let s = 19.4; s < 29.7; s += .28) e.pano(s, s + .1, .05, 2.3, 0x8d9392, .065) }); e.pano(19.3, 29.7, .04, 2.32, 0xa9afad, .055)
  e.fino(() => { for (const s of [19.2, 24.1, 29.8]) for (const q of [-.08, .08]) e.linea(s + q, y0 + 8 * piso, s + q * 1.6, y0 + 8 * piso + .9, .03, 0x6a4a3c, -.1); e.linea(19.1, 11.6, 25, 11.2, .1, 0xc98a72, .1); e.linea(25, 11.2, 29.9, 11.7, .1, 0xc98a72, .1) })
})

// Casa blanca de tres plantas: dos cuerpos volados con canto hundido entre
// ellos y ventanas de cuarterón vertical rojizo.
const dosCuerposLinM = medido(48.8, 66.5, (e) => {
  const c = 0xe9e6df, v = .85, H = 9.1, fondo = 8.5
  e.caja(48.85, 66.45, -.3, H - .25, -fondo, -.02, c); e.derecha(66.45, fondo, 0, (m) => flanco(m, .9, fondo, 5.2, H - .25, { c: 0xa06a58, piso: 1.7 })); e.izquierda(48.85, fondo, 0, (m) => m.pano(0, fondo, 3, H - .3, 0xd9d4ca, .012))
  for (const [a, b, d, h] of [[48.8, 55.3, v - .2, H - .4], [56.4, 65.2, v, H]]) { e.caja(a, b, 2.65, h, 0, d, c); e.caja(a - .05, b + .05, h - .1, h + .1, -.3, d + .14, tinte(c, .93)); e.caja(a, b, 2.62, 2.72, 0, d + .02, tinte(c, .86)) }
  e.caja(55.3, 56.4, 2.65, H - .45, 0, .2, tinte(c, .88)); e.caja(65.2, 66.5, 2.65, H - .25, 0, .1, tinte(c, .84))
  const hoja = (m, a, b, y0, y1, n) => { m.ventana(a, b, y0, y1, 0x8a3f30, { hojas: n, tile: 'cortina' }); m.fino(() => { for (let i = 0; i <= n; i++) m.pano(a + (b - a) * i / n - .07, a + (b - a) * i / n + .07, y0, y1, 0x7a3428, .12) }); m.caja(a - .12, b + .15, y0 - .14, y0 - .05, 0, .12, tinte(c, .9)) }
  e.en(v - .2, (m) => { for (const y of [3.4, 6.35]) { hoja(m, 48.95, 52.2, y, y + 1.75, 5); hoja(m, 52.85, 54.85, y, y + 1.75, 3) } })
  e.en(v, (m) => { for (const y of [3.4, 6.4]) hoja(m, 57.4, 61.5, y, y + 1.8, 4) })
  // Planta baja: puertas y el garaje de reja blanca.
  e.pano(48.8, 66.5, .02, 2.65, 0xd9d2c4, .008); e.zocalo(.4, 0x9a9488, 'liso'); e.persiana(49.6, 52, 2.4, 0xb5aa94); e.ventana(56.7, 58.6, 1.1, 2.3, 0x8a3f30, { hojas: 3, reja: 0x5a4a40 }); e.puerta(59.1, 60.2, 2.4, 0x7a3a2c); e.puerta(53.3, 54.4, 2.35, 0x5a3a30)
  e.pano(61, 64.4, .1, 2.45, 0x55483f, .014); e.pano(61.05, 64.35, .1, .9, 0x7a5a4a, .02); barrotes(e, 61, 64.4, .1, 2.45, 0xe6e3d8, .1, .2); e.fino(() => { for (let s = 61.15; s < 64.3; s += .4) e.pano(s, s + .22, 1.35, 1.75, 0xe6e3d8, .105) })
  // Tanque blanco de la azotea.
  e.base(() => { e.g.round(e.X(62.6), H - .2, H + .9, -3, .7, 0xe0d9cc, .75, 12); e.g.round(e.X(62.6), H + .9, H + 1.1, -3, .75, 0xd2cabb, .2, 12) })
})

// Cinta ondulada del logotipo: blanca, con filete oscuro y sombra gris.
function onda(e, pts, w, d) {
  const borde = (k, dx, dy, c, z) => { for (let i = 1; i < pts.length; i++) { const [a, y, f = 1] = pts[i - 1], [b, q, h = 1] = pts[i]; e.cara([[a + dx, y - k * f + dy, z], [b + dx, q - k * h + dy, z], [b + dx, q + k * h + dy, z], [a + dx, y + k * f + dy, z]], c) } }
  borde(w + .1, .05, -.12, 0x5f7f68, d); borde(w + .07, 0, 0, 0x24312c, d + .006); borde(w, 0, 0, 0xf1ede6, d + .012)
}
const ondear = (a, b, y0, y1, n, f) => Array.from({ length: n + 1 }, (_, i) => [a + (b - a) * i / n, y0 + (y1 - y0) * f(i / n)])
function logoViva(e, s, y, k, d = .03) {
  e.fino(() => {
    const X = (u) => s + u * k, Y = (v) => y + v * k, W = .3 * k, coseno = (t) => .5 + .5 * Math.cos(2 * Math.PI * t), baja = (t) => .5 + .5 * Math.cos(Math.PI * t)
    onda(e, ondear(X(0), X(2.6), Y(0), Y(1), 12, coseno), W, d); onda(e, ondear(X(2.8), X(4.2), Y(.05), Y(1), 7, baja), W, d + .02); onda(e, ondear(X(4), X(6.3), Y(.05), Y(1), 11, coseno), W, d + .04); onda(e, ondear(X(6.1), X(8.4), Y(.1), Y(1), 11, (t) => 1 - coseno(t) * .95), W, d + .06)
    const c = e.X(X(3.1)), z = Y(2.1); for (const [r, col] of [[.5, 0x4a5a4c], [.44, 0xe0a02a], [.31, 0xf1ede6], [.2, 0xe0a02a], [.09, 0xf1ede6]]) e.g.ring(c + (r === .5 ? .04 : 0), z - (r === .5 ? .06 : 0), d + .03 + (.5 - r) * .02, 0, 0, r * k, col, 20)
  })
}
// Casa de la publicidad de Viva: ondas verdes y crema bajo un alero corrido.
const vivaLinM = medido(66.5, 84.84, (e) => {
  const H = 6.1, claro = 0xb4d29a
  e.tejado({ tipo: 'chapa', sube: 1.5, vuelo: .5, color: 0x8a6a5c, fondo: 8.2, agua: 'der', fascia: [.12, 0x7a7068] })
  // Contorno del verde: sube, cae en ondas y vuelve a subir hacia Petot.
  const perfil = [[66.5, 2.55], [67.5, 2.2], [68.7, 2.1], [70, 2.5], [71, 3.4], [71.8, 4.7], [72.6, 5.6], [73.4, 5.72], [75.6, 5.6], [76.6, 5], [77.6, 4.1], [78.8, 3], [79.8, 2.55], [80.8, 2.75], [81.7, 3.6], [82.3, 5.6], [84.84, 5.72]]
  for (let i = 1; i < perfil.length; i++) { const [a, y] = perfil[i - 1], [b, z] = perfil[i]; e.cara([[a, .02, .01], [b, .02, .01], [b, z, .01], [a, y, .01]], verde); e.cara([[a, y, .012], [b, z, .012], [b, z + .16, .012], [a, y + .16, .012]], claro) }
  e.caja(66.5, 84.84, H - .22, H - .06, 0, .1, crema)
  for (const [a, b, y0, y1, n, c] of [[66.9, 68, 3.35, 4.55, 2, crema], [68.9, 70.1, 3.35, 4.6, 2, crema], [70.9, 72, 3.3, 4.65, 3, crema], [73, 75.6, 3.55, 4.95, 3, verde], [77.3, 79.4, 3.45, 4.8, 3, crema], [81.2, 82.2, 3.6, 4.7, 3, verde]]) { e.pano(a - .3, b + .05, y0 - .06, y1 + .08, tinte(c, .82), .02); e.ventana(a, b, y0, y1, 0x7a4030, { hojas: n, tile: 'visillo', d: .03 }); e.fino(() => e.pano(a, b, y0 + (y1 - y0) * .72, y0 + (y1 - y0) * .72 + .06, 0x7a4030, .11)) }
  logoViva(e, 70.25, 2.3, .74)
  // Planta baja: garaje rojo, puerta y ventanas de reja blanca.
  e.zocalo(1.15, 0xb09a80, 'sillar', 80, 84.84); e.puerta(66.7, 69.4, 2, 0x8a3a30, { hojas: 4, marco: 0x6a2c26 }); e.puerta(70.2, 71.5, 2.1, 0x8a3a30, { marco: 0x6a2c26 })
  for (const [a, b] of [[73.4, 75.6], [77.6, 79.2]]) { e.ventana(a, b, .85, 1.75, 0x6a3a2c, { hojas: 3, tile: 'visillo' }); e.fino(() => { for (let q = .9; q < 1.75; q += .13) e.pano(a - .05, b + .05, q, q + .03, 0xe6e1d6, .13); for (let s = a + .3; s < b; s += .5) e.pano(s, s + .03, .82, 1.78, 0xe6e1d6, .135) }) }
  e.tubo(80, .2, 5.3, 0x9a9a90, .14); e.fino(() => { e.linea(80, 5.3, 79.8, 5.65, .1, 0x9a9a90, .2); e.garabato(76.2, 77, .9, 0x24282a) })
  // La puerta 1296 está en la ochava de Petot, que dibuja ochavas.js.
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 26; i++) { const s = 80.4 + 4.2 * r(), y = 1.3 + 2.1 * r(), w = .05 + .12 * r(), h = .06 + .2 * r(); e.cara([[s - w, y, .022], [s, y - h, .022], [s + w, y, .022], [s, y + h, .022]], i % 5 ? 0xe2dccd : 0xc9b8a8) } })
})

// --------------------------------------------------------------- acera sur
// Casa blanca de la esquina de Petot, con el piso alto en voladizo.
const esquinaVidrioLinM = medido(0, 8.6, (e) => {
  const c = 0xe9e8e3, v = .55, H = 5.75
  e.caja(0, 8.6, 2.35, H - .05, 0, v, c); e.caja(-.02, 8.62, H - .1, H + .06, -.4, v + .08, 0x33509c); e.caja(0, 8.6, 2.28, 2.4, 0, v + .03, tinte(c, .84))
  const bloques = (m, a, b, y0, y1) => { m.pano(a, b, y0, y1, 0xa9b9b2, .02); m.fino(() => { for (let y = y0; y < y1 + .01; y += .2) m.pano(a, b, y - .012, y + .012, 0xe6ebe6, .03); for (let s = a; s < b + .01; s += .2) m.pano(s - .012, s + .012, y0, y1, 0xe6ebe6, .03) }) }
  e.en(v, (m) => { m.ventana(2.5, 4.8, 3.1, 4.05, 0x232323, { hojas: 4, tile: 'cortina' }); m.fino(() => m.pano(2.5, 4.8, 3.72, 3.77, 0x232323, .115)); m.caja(2.4, 4.95, 2.96, 3.04, 0, .1, tinte(c, .88)); bloques(m, 6.1, 7.6, 3.1, 3.9) })
  bloques(e, 2.1, 3.8, .8, 1.5); e.puerta(4.8, 7, 2.05, 0x4a3a34, { hojas: 5, marco: 0x3a2c28 }); e.zocalo(.5, 0xb0a08a, 'mamposteria', 0, 4.7); e.zocalo(.5, 0xb0a08a, 'mamposteria', 7.1, 8.6); e.medidor(7.5, 1.7)
})
// Casa crema de alero ocre, con reja negra de garaje.
const aleroOcreLinM = medido(8.6, 14.8, (e) => {
  const c = 0xe6dccb, mad = 0x7a4a26
  e.tejado({ tipo: 'chapa', sube: .75, vuelo: .55, color: 0xa7adac, fondo: 6, fascia: [.16, 0xb98a4a] })
  for (const [a, b] of [[9.1, 11], [11.9, 13.7]]) { e.ventana(a, b, 3.1, 4.1, mad, { hojas: 4, tile: 'cortina' }); e.caja(a - .1, b + .15, 2.94, 3.03, 0, .12, tinte(c, .85)) }
  e.caja(8.6, 14.8, 2.2, 2.4, 0, .5, 0xe9e7df); e.pano(8.6, 14.8, .02, 2.2, 0xddd5c6, .01); e.puerta(9.3, 10.3, 2.1, 0x5a3a30, { hojas: 1 }); e.pano(11.5, 13.9, .1, 2.1, 0x8f8f86, .014); barrotes(e, 11.5, 13.9, .1, 2.1, 0x26282a, .08, .16); e.tubo(14.6, .1, 4.5, 0x3a3c3c, .12); e.medidor(10.75, 1.6); e.medidor(8.9, 1.6)
})
// Bloque naranja de fajas blancas, retirado tras un cierre bajo.
const naranjaFajasLinM = medido(42.7, 54, (e) => {
  const nar = 0xd9772a, bl = 0xf0ebe0, H = 14.6, atras = 6, fondo = 15
  e.caja(42.7, 54, -.2, 2.9, -.3, 0, 0xd2c6b2); e.caja(42.7, 54, 2.86, 3.02, -.4, .1, 0xa8978a); e.puerta(44.2, 47, 2.5, 0x55504c, { tile: 'metal', hojas: 4, marco: 0x3f3a38 }); e.puerta(49.4, 50.4, 2.2, 0x6a3a2c, { hojas: 1 }); e.zocalo(.4, 0x9a8f7e, 'liso'); e.caja(42.75, 53.95, -.1, .02, -atras, -.3, 0x9a9184)
  e.caja(42.75, 53.95, -.2, H, -fondo, -atras, nar); e.caja(42.6, 54.1, H, H + .3, -fondo - .1, -atras + .3, 0xb0433a)
  const ventanas = (m, a, b, n) => { for (let j = 0; j < 5; j++) { const y = 1.4 + j * 2.75; m.pano(a, b, y - .75, y - .35, bl, .02); for (let i = 0; i < n; i++) { const w = (b - a) / n, p = a + (i + .18) * w, q = a + (i + .82) * w; m.marco(p, q, y, y + 1.3, .1, bl, .06, true); m.pano(p, q, y, y + 1.3, 0x3a5f9a, .03, 'espejo'); m.fino(() => m.reticula(p, q, y, y + 1.3, 3, [y + .65], 0x26303f, .045, .04)) } } }
  e.en(-atras, (m) => ventanas(m, 42.75, 53.95, 4)); e.izquierda(42.75, fondo, -atras, (m) => ventanas(m, 0, fondo - atras, 3)); e.derecha(53.95, fondo, -atras, (m) => m.pano(0, fondo - atras, 0, H, tinte(nar, .95), .012))
})
// Bloque de cuatro plantas con la terraza cubierta de lona a rayas.
const terrazaRayasLinM = medido(54, 60, (e) => {
  const H = 11.2
  e.trama(54, 60, 3, H, tono(0xb98672, 'ladrillo'), 'ladrillo', 2, 1.6); e.pano(54, 60, .02, 3, 0xc9bca6, .012); for (const y of [2.9, 5.6, 8.3, 10.95]) e.caja(54, 60, y, y + .24, 0, .08, hormigon); for (const s of [54.15, 59.85]) e.caja(s - .15, s + .15, 0, H, 0, .06, hormigon)
  for (const y of [3.95, 6.65, 9.35]) for (const [a, b] of [[54.8, 56.7], [57.4, 59.3]]) e.ventana(a, b, y, y + 1.2, 0xb9bdb9, { hojas: 3, tile: 'cortina' })
  e.persiana(54.7, 57, 2.6, 0x8f9a98); e.puerta(57.9, 58.9, 2.4, 0x5a3a30); for (const s of [54.2, 59.8]) for (const d of [-.2, -4.6]) e.caja(s - .05, s + .05, H, H + 2.1, d - .05, d + .05, 0x7a7d7c)
  for (let i = 0; i < 10; i++) { const a = 53.9 + i * .62; for (const o of [0, 1]) { const p = [[a, H + 2, .2], [a + .62, H + 2, .2], [a + .62, H + 2.5, -4.8], [a, H + 2.5, -4.8]]; e.cara((o ? p.reverse() : p).map(([s, y, d]) => [s, y - o * .02, d]), i % 2 ? 0xdfe0dc : 0x7f86a8) } }
})
// Edificio de fajas malva por su frente de Ayacucho.
const torreAyacuchoSurLinM = medido(71.4, 85.5, (e) => torreAyacucho(e, 71.4, 85.5, {
  sur: false, ejes: [[71.8, 75.6, 4], [76.1, 80.1, 4], [80.6, 84.9, 4]], bajo() { localesAyacucho(e, 71.4, 85.5, [[72.2, 75], [76, 78.8], [79.8, 82.4]]); e.puerta(83.2, 84.4, 2.9, 0x5a3528, { y0: .5, montante: .4 }); gradas(e, 83.1, 84.5, .48, 3, .56) },
}))

export const fachadasLinaresAyacucho = {
  pinoLinM, obraAyacuchoLinM, dosCuerposLinM, vivaLinM, esquinaVidrioLinM, aleroOcreLinM, naranjaFajasLinM, terrazaRayasLinM, torreAyacuchoSurLinM,
}
