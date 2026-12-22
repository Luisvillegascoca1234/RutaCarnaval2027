import { medido, tinte } from './piezasAyacuchoMercado'
import { chapa, poyo, tableros, vidriera } from './piezasCaroOeste'

// Rampa de Ayacucho entre Linares y Baptista, y la torre de los rombos, que
// hace esquina con ella. Abscisas en metros desde el extremo izquierdo de cada
// lienzo, tomadas de las panorámicas de agosto de 2015 de Linares.
const ocre = 0xcb9a45, crema = 0xeadcbc, rojo = 0xc4583c, vidrioR = 0x363c44, blancoR = 0xf0ece2, pardo = 0x5b3a30, granate = 0x6d2f2e
const H = 19, y0 = 3.3, piso = 3

// Recuadro de moldura roja fina; con relleno ocre o crema.
const cuadro = (e, a, b, y, z, c, d = .02) => { e.pano(a, b, y, z, rojo, d); e.pano(a + .05, b - .05, y + .05, z - .05, c, d + .006) }
const tablas = (e, a, b, d = 0) => { for (let j = 0; j < 5; j++) { const y = y0 + j * piso; cuadro(e, a + .14, b - .14, y + .18, y + 1.3, j % 2 ? ocre : crema, d + .014); cuadro(e, a + .14, b - .14, y + 1.52, y + 2.82, j % 2 ? crema : ocre, d + .014) } }
// Tres rombos enlazados.
const enlazados = (e, a, b, y, z, d) => {
  cuadro(e, a, b, y, z, crema, d)
  e.fino(() => { const m = (a + b) / 2, h = (z - y) * .36, w = Math.min(h * 1.05, (b - a) / 5), q = (y + z) / 2; for (const k of [-1, 0, 1]) { const s = m + k * w * 1.05; for (const [i, j] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) e.linea(s + (i === j ? 0 : i * w), q + (i === j ? i * h : 0), s + (i === j ? i * w : 0), q + (i === j ? 0 : j * h), .11, rojo, d + .03) } })
}
const pilastra = (e, a, b, y, z, d) => { e.caja(a, b, y, z, 0, d, rojo); e.pano((a + b) / 2 - .05, (a + b) / 2 + .05, y, z, crema, d + .008) }
const cristal = (e, a, b, y, z, n, d = .02) => vidriera(e, a, b, y, z, n, vidrioR, 0x1f2226, d)
// Cuerpo volado de una planta: antepecho pintado, repisa blanca y ventana.
const volado = (e, a, b, y, d, rombos, n = 4) => {
  e.caja(a, b, y, y + piso - .06, 0, d, ocre)
  e.en(d, (m) => { if (rombos) enlazados(m, a + .06, b - .06, y + .06, y + 1.34, .012); else { cuadro(m, a + .06, b - .06, y + .06, y + 1.34, crema, .012); m.pano(b - .42, b - .34, y + .1, y + .5, rojo, .03); m.pano(b - .26, b - .18, y + .1, y + .62, rojo, .03) } cristal(m, a + .05, b - .05, y + 1.46, y + piso - .08, n) })
  e.caja(a - .04, b + .04, y + 1.34, y + 1.46, 0, d + .1, blancoR)
}
const fuelle = (e, a, b, y, z) => { e.pano(a, b, y, z, 0x7a7468, .014); e.fino(() => { const n = Math.round((b - a) / .24), m = Math.round((z - y) / .7); for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n; e.pano(s - .018, s + .018, y, z, blancoR, .09) } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n, u = y + (z - y) * j / m, v = y + (z - y) * (j + 1) / m; e.linea(p, u, q, v, .022, blancoR, .07); e.linea(p, v, q, u, .022, blancoR, .07) } }) }

// Torre de los rombos por Linares: s=0 en la medianera sur, chaflán al final.
const F = 13.1, L = 16.1, R = -2.5
const torreRombosLinM = medido(0, L, (e) => {
  const fondo = 18.3
  e.caja(0, F, -.6, H, -fondo, 0, ocre); e.caja(F, L, -.6, H, -fondo, R, ocre); e.cara([[F, -.6, 0], [L, -.6, R], [L, H, R], [F, H, 0]], ocre); e.cara([[F, H, 0], [L, H, R], [F, H, R], [F, H, R]], 0xb9a888)
  e.izquierda(0, fondo, 0, (m) => { for (let j = 0; j < 5; j++) { const y = 4.2 + j * piso; m.pano(0, fondo, y + 1.55, y + 1.9, ocre, .012); m.pano(0, fondo, y - 1.1, y + 1.5, crema, .01); for (let k = 0; k < 4; k++) cuadro(m, .3 + k * 4.5, 4.4 + k * 4.5, y - .9, y + 1.3, crema, .014) } })
  // Zócalo ocre con respiraderos y bordillo rojo.
  e.caja(0, F, -.6, .5, 0, .1, ocre); e.caja(0, F, .5, .62, 0, .16, rojo); for (const s of [1.4, 4.9, 8.4]) e.pano(s, s + .75, .12, .34, 0x4a3a2a, .11)
  e.pano(0, F, .62, y0, crema, .008); fuelle(e, .3, 2.6, .66, 3); fuelle(e, 7.5, 9.9, .66, 3); fuelle(e, 11.1, 12.5, .66, 3)
  e.pano(3.9, 6.2, .64, 2.95, 0xa9743c, .03); tableros(e, 3.95, 6.15, .7, 2.9, 0xb9824a, 6); for (const [a, b] of [[2.75, 3.75], [6.4, 7.3], [10.05, 10.95]]) { e.pano(a, b, .62, 1.2, ocre, .014); cuadro(e, a + .08, b - .08, 1.4, 2.95, ocre, .014) }
  e.caja(0, F, y0 - .16, y0, 0, .14, ocre)
  tablas(e, 0, 1.3); tablas(e, 2.45, 3.95); tablas(e, 11.35, F); pilastra(e, 3.95, 4.25, y0 - .1, H - .5, .3); pilastra(e, 11, 11.35, y0 - .1, H - .5, .3)
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    e.curva(1.88, 0, .56, 0, 180, 6, y + .5, y + 2.7, (i) => tinte(vidrioR, [.85, 1.1, 1.35, 1.2, 1, .85][i])); e.curva(1.88, 0, .6, 0, 180, 6, y + 2.7, y + 3.5, crema); e.curva(1.88, 0, .62, 0, 180, 6, y + 2.95, y + 3.25, rojo)
    volado(e, 4.35, 7.7, y, .9, true); volado(e, 8.95, 11, y, .5, false, 3)
    e.pano(7.7, 8.95, y + .06, y + 1.4, crema, .014); cristal(e, 7.75, 8.9, y + 1.5, y + 2.85, 2, .02)
  }
  e.curva(1.88, 0, .6, 0, 180, 6, y0 - .05, y0 + .5, crema); e.curva(1.88, 0, .62, 0, 180, 6, y0 + .1, y0 + .36, rojo); e.tapa(1.88, 0, .6, 0, 180, 6, y0 - .04, crema)
  // Chaflán: cortina entre columnas de franjas y muro de cristal volado.
  e.pliegue(F, 0, L, R, (m) => {
    m.pano(F, L, -.2, y0, ocre, .01); m.persiana(F + .75, L - .75, 2.85, 0xcfc6a6, .15); for (const s of [F + .45, L - .45]) { m.caja(s - .17, s + .17, -.2, 2.75, 0, .3, crema); for (const k of [-.09, 0, .09]) m.pano(s + k - .02, s + k + .02, .1, 2.7, rojo, .306); m.caja(s - .3, s + .3, 2.75, 3, 0, .38, blancoR) }
    m.caja(F, L, 3, H - .3, 0, .55, crema)
    m.en(.55, (n) => {
      enlazados(n, F + .05, L - .05, 3.08, 4.5, .012); cristal(n, F + .04, L - .04, 4.6, 6.2, 5)
      for (let j = 1; j < 5; j++) { const y = y0 + j * piso; n.pano(F, L, y - .1, y + .95, blancoR, .014); n.pano(F, L, y + .22, y + .55, rojo, .02); cristal(n, F + .04, L - .04, y + .98, y + 2.86, 5) }
    })
  })
  // Remate ondulado.
  e.caja(0, F, H - .5, H, -.4, .2, crema); e.caja(4.35, 7.7, H - .5, H + .55, 0, .95, crema); e.caja(8.95, 13, H - .5, H + .35, -.2, .5, crema); e.pliegue(F, 0, L, R, (m) => { m.caja(F, L, H - .4, H + .5, -.3, .6, crema); m.pano(F, L, H - .25, H - .1, rojo, .61) })
  e.caja(2, 9, H, H + 1.2, -11, -6, tinte(ocre, .95)); e.caja(1.8, 9.2, H + 1.2, H + 1.35, -11.2, -5.8, 0xa39b8f)
})
// La misma torre por Ayacucho; el cuerpo lo levanta el lienzo de Linares.
const rombosAyacuchoAyR = medido(0, 18.3, (e) => {
  const C = 2.9
  e.pano(C, 18.3, -.6, y0 + .2, ocre, .01); e.pano(C, 18.3, y0 + .2, 6.2, crema, .012); e.pano(C, 18.3, y0 + .2, 4.3, ocre, .016); cuadro(e, C + .1, 4.6, 4.45, 5.95, ocre, .02)
  fuelle(e, 5.3, 7.3, 3.5, 6); e.pano(9.4, 10.6, 3.75, 6.05, 0x3a2f2b, .02); tableros(e, 9.4, 9.8, 3.8, 6, granate, 2, .05); e.ventana(11.7, 13, 4.95, 6, granate, { hojas: 2, reja: blancoR }); e.pano(14.9, 17, 5.6, 6.1, 0x7a7468, .02)
  // Gradas de la vereda y descanso.
  for (let k = 0; k < 12; k++) e.caja(2.4 + k * .46, 2.4 + (k + 1) * .46, -.6, 1 + k * .2, 0, 1.25, k % 2 ? 0x9d968a : 0xaaa396)
  e.caja(7.9, 10.9, -.6, 3.55, 0, 1.25, 0xa59e92); e.fino(() => { for (let k = 0; k < 12; k++) e.caja(2.4 + k * .46, 2.46 + k * .46, 1.18 + k * .2, 1.21 + k * .2, 0, 1.26, rojo) })
  pilastra(e, 4.65, 4.95, 6.3, H - .5, .3)
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    if (j) {
      cuadro(e, C + .1, 4.55, y + .18, y + 1.3, j % 2 ? ocre : crema, .014); cuadro(e, C + .1, 4.55, y + 1.52, y + 2.82, j % 2 ? crema : ocre, .014)
      volado(e, 5.05, 9.2, y, .9, true, 4); enlazados(e, 9.25, 11.2, y + .06, y + 1.34, .012); cristal(e, 9.3, 11.2, y + 1.46, y + 2.85, 3)
      if (j > 1) { volado(e, 13, 17.3, y, .9, true, 5); e.cara([[11.3, y, 0], [13, y, .9], [13, y + 2.94, .9], [11.3, y + 2.94, 0]], ocre); e.pliegue(11.3, 0, 13, .9, (m) => { cuadro(m, 11.4, 12.9, y + .1, y + 1.3, ocre, .012); cristal(m, 11.4, 12.9, y + 1.5, y + 2.8, 2) }) }
      else { enlazados(e, 11.4, 14.5, y + .06, y + 1.34, .012); cristal(e, 11.4, 14.5, y + 1.46, y + 2.85, 4); enlazados(e, 14.8, 17.2, y + .06, y + 1.34, .012); cristal(e, 14.8, 17.2, y + 1.46, y + 2.85, 2) }
    }
    if (j) { cuadro(e, 17.35, 18.2, y + .18, y + 1.3, crema, .014); cuadro(e, 17.35, 18.2, y + 1.52, y + 2.82, ocre, .014) }
  }
  e.caja(C, 18.3, H - .5, H, -.4, .2, crema); e.caja(5.05, 9.2, H - .5, H + .5, 0, .95, crema); e.caja(13, 17.3, H - .5, H + .5, 0, .95, crema)
  // Costado alto hacia las casas bajas.
  e.derecha(18.3, 15, 0, (m) => { for (let j = 1; j < 5; j++) for (let k = 0; k < 3; k++) cuadro(m, .3 + k * 5, 4.7 + k * 5, y0 + j * piso + .2, y0 + j * piso + 2.7, crema, .014) })
})

// Casa baja de cal vencida sobre dos gradas.
const calVencidaAyR = medido(18.3, 23.6, (e) => {
  const c = 0xd9d4c6
  e.caja(18.3, 23.6, -2.4, 3.3, -6.5, 0, c); e.pano(18.3, 23.6, -.6, .55, 0x9c9082, .012); e.pano(20.8, 23.6, 1.9, 3.2, 0xa99c88, .014); e.pano(18.5, 20.2, 2.6, 3.25, 0xb3a48c, .014)
  e.puerta(18.9, 19.75, 2.2, granate, { y0: .15, hojas: 1 }); e.ventana(20.8, 21.9, 1.25, 2.1, granate, { hojas: 2, reja: 0x5b3a4a }); e.medidor(20.2, 1.9)
  e.tejado(chapa(.7, .2, 0x9a8f82), 3.3); e.fino(() => { e.linea(20.4, 1, 21.9, 2.9, .03, 0x7d7266, .02); e.linea(22.4, .6, 23.2, 2.2, .03, 0x7d7266, .02) })
  for (let k = 0; k < 3; k++) e.caja(18.3 + k * 1.1, 21.6, -1.6, -.35 + k * .22, 0, .75, k % 2 ? 0x9d968a : 0xaaa396)
})
// Casa ocre de galería acristalada sobre la rampa.
const galeriaOcreAyR = medido(23.6, 34, (e) => {
  const c = 0xe0b878, v = 1
  e.caja(23.6, 34, -2.8, 6, -7.5, 0, c); e.trama(23.6, 34, -1.6, .9, 0xb09a80, 'piedra', 1.8, 1.1, .012); e.izquierda(23.6, 7.5, 0, (m) => m.pano(0, 7.5, 0, 6, tinte(c, .96), .01))
  e.pano(23.7, 24.9, .3, 2.75, granate, .03); e.puerta(23.85, 24.75, 2.6, granate, { y0: .35, hojas: 1 }); for (const [a, b] of [[25.4, 27], [28.7, 30.2], [31.7, 32.8]]) { e.ventana(a, b, 1.35, 2.5, 0x6b4632, { hojas: 3, reja: 0xcfc4a8 }); poyo(e, a, b, 1.35, 0xcdb48c) }
  for (const s of [27.8, 31]) e.caja(s - .16, s + .16, -1, 3, 0, .16, granate)
  e.caja(23.6, 34, 3, 3.18, 0, v, granate); e.caja(23.6, 34, 3.18, 4.15, v - .14, v, 0xece4d0); e.caja(23.6, 23.74, 3.18, 4.15, 0, v, 0xe6c896); e.caja(33.86, 34, 3.18, 4.15, 0, v, 0xe6c896)
  e.en(v - .08, (m) => { vidriera(m, 23.7, 33.9, 4.2, 5.75, 13, 0x6c756f, 0x4b3a30, 0, [4.95]) }); e.cara([[23.6, 4.15, 0], [23.6, 4.15, v], [23.6, 5.8, v], [23.6, 5.8, 0]], 0x66706c); e.fino(() => { for (let s = 24; s < 34; s += .5) e.pano(s - .015, s + .015, 3.25, 4.1, 0xbcb39c, v + .008) })
  e.caja(23.4, 34.2, 5.75, 5.95, -.2, v + .35, 0x8e3f34); e.tejado(chapa(1, 1.3, 0xa8674f), 5.95); e.tubo(23.75, 3.2, 5.7, 0xa5432f, v + .1)
})
// Casa gris de porche con tejadillo y muro blanco que baja en pendiente.
const porcheGrisAyR = medido(34, 45.75, (e) => {
  const c = 0xb9c1c4
  e.caja(34, 40.4, -2.6, 4.1, -7, -.6, c); e.pano(34, 40.4, -.8, .6, 0x8f969a, -.588); e.en(-.6, (m) => { m.puerta(35, 35.95, 2.5, 0x55616a, { y0: .3, hojas: 1 }); for (const [a, b] of [[36.7, 37.9], [38.5, 39.7]]) m.ventana(a, b, 1.3, 2.5, 0x4c5a64, { hojas: 2, reja: 0xdfe3e2 }) })
  e.caja(34.5, 36.6, 2.85, 2.95, -.6, .35, 0xdfe2e0); for (const s of [34.6, 36.5]) e.caja(s - .06, s + .06, -.8, 2.85, .2, .32, 0xe6e8e6); e.tejado(chapa(.7, -.3, 0x9aa0a2), 4.1, 34, 40.4)
  // Muro encalado de coronación inclinada.
  e.caja(40.4, 45.75, -2.4, 1.6, -.35, 0, 0xe4e4df); e.cara([[40.4, 1.6, 0], [45.75, 1.6, 0], [45.75, 3.3, 0], [40.4, 1.7, 0]], 0xe8e8e3); e.cara([[45.75, 1.6, -.35], [40.4, 1.6, -.35], [40.4, 1.7, -.35], [45.75, 3.3, -.35]], 0xd2d2cc); e.cara([[40.4, 1.7, 0], [45.75, 3.3, 0], [45.75, 3.3, -.35], [40.4, 1.7, -.35]], 0xc9c7bf)
  e.caja(40.4, 45.75, -2.4, .3, 0, .06, 0x9b958a)
})

// Acera norte. Costado de la casa Miranda: ventanal alto y sótano enrejado.
const costadoMirandaAyR = medido(38.2, 47.7, (e) => {
  const c = 0xe6dfcf, marron = 0x5a4034
  e.caja(38.2, 47.7, -.6, 7.8, -7, 0, c); e.pano(38.2, 47.7, -.6, 1.4, 0xb5a994, .012); e.pano(38.2, 42, 1.4, 3.7, 0xb5a994, .012)
  e.ventana(41, 43.6, 5.5, 6.9, marron, { hojas: 4, cuadros: 2, tile: 'visillo' }); poyo(e, 41, 43.6, 5.5, marron); e.ventana(42.4, 43.9, 2.5, 3.85, marron, { hojas: 3, reja: 0x4a3a34 })
  e.caja(38, 47.7, 7.7, 7.9, -.2, .4, 0x8e3f34); e.tejado(chapa(.9, .45, 0xa09488), 7.85); e.tubo(47.35, 0, 7.7, 0x9a3b30, .12); e.pano(44.2, 46.6, 5.2, 7.5, 0xf0ece2, .01)
})
// Casa de adobe encalado con parches de barro.
const adobeParchesAyR = medido(28.5, 38.2, (e) => {
  const c = 0xe2dac6
  e.caja(28.5, 38.2, -2.6, 4, -6.5, 0, c); e.trama(33.6, 38.2, -2.2, .6, 0x9f968a, 'ladrillo', 1.6, 1.1, .014); e.pano(28.5, 33.6, -.4, .75, 0xa59a86, .012); e.pano(30.6, 35.4, 3, 3.95, 0xa39c90, .014); e.pano(28.6, 29.2, 1.9, 3.9, 0xb7a486, .014)
  e.ventana(29.6, 30.6, 1.75, 2.75, marronV, { hojas: 2, reja: 0x4a3a34 }); e.puerta(32.8, 33.95, 2.35, pardo, { y0: .1, hojas: 2 }); e.ventana(35.7, 37.1, 1.3, 2.5, marronV, { hojas: 3, reja: 0x4a3a34 }); e.medidor(31.9, 2)
  e.tejado(chapa(.6, .12, 0x9c8a74), 4); e.fino(() => { e.linea(30.7, 3.1, 34.8, 3.85, .04, 0x8f8474, .02); e.linea(36, 2.7, 37.8, 3.7, .03, 0x8f8474, .02) })
})
const marronV = 0x57412f
// Obra de ladrillo de balcones crema sobre portón granate y triángulos rojos.
const triangulosAyR = medido(21.5, 28.5, (e) => {
  const lad = 0xa9694f, viga = 0xa89f92, cr = 0xe6d2b2, v = .85
  e.caja(21.5, 28.5, -3, 12, -13, 0, 0xb98a70)
  e.derecha(28.5, 13, 0, (m) => { m.trama(0, 13, 1, 12, lad, 'ladrillo', 2.2, 1.4, .012); for (let j = 0; j < 4; j++) m.pano(0, 13, 3 + j * 2.9, 3.25 + j * 2.9, viga, .024); for (const s of [.2, 4.4, 8.6, 12.7]) m.pano(s - .16, s + .16, 1, 12, viga, .026); for (let j = 0; j < 3; j++) for (const s of [2, 6.2]) m.pano(s, s + 1.2, 5.1 + j * 2.9, 5.5 + j * 2.9, 0x3a3a3c, .03) })
  e.izquierda(21.5, 13, 0, (m) => { m.trama(0, 13, 1, 12, lad, 'ladrillo', 2.2, 1.4, .012); for (let j = 0; j < 4; j++) m.pano(0, 13, 3 + j * 2.9, 3.25 + j * 2.9, viga, .024) })
  e.pano(21.5, 28.5, -1.5, 3.1, granate, .012); e.puerta(23.2, 24.5, 2.7, 0xb0672c, { y0: .15, hojas: 1 }); e.pano(25.1, 28.1, .15, 2.8, 0x4a2527, .03); e.fino(() => { for (let s = 25.2; s < 28.1; s += .22) e.pano(s - .02, s + .02, .15, 2.8, 0x7d3836, .07); for (const y of [1, 1.9]) e.pano(25.1, 28.1, y, y + .05, 0x7d3836, .075) }); e.pano(21.7, 22.8, .1, 2.6, 0x8c8f90, .03)
  // Alero de triángulos.
  e.caja(21.4, 28.6, 3.1, 3.7, 0, v + .25, cr); e.en(v + .25, (m) => { for (let k = 0; k < 4; k++) { const s = 21.7 + k * 1.7; m.cara([[s, 3.62, .012], [s + .8, 3.18, .012], [s + 1.6, 3.62, .012], [s + 1.6, 3.62, .012]], 0xc4402c) } })
  for (let j = 0; j < 3; j++) { const y = 3.75 + j * 2.75; e.caja(21.5, 28.5, y, y + .95, v - .12, v, cr); e.caja(21.5, 28.5, y - .1, y + .05, 0, v, tinte(cr, .9)); e.pano(21.5, 28.5, y + .4, y + .47, 0xb5834f, v + .01); vidriera(e, 21.7, 28.3, y + 1, y + 2.6, 6, 0x6c7f88, 0x7a5a3a, .02); for (const s of [21.6, 28.4]) e.caja(s - .1, s + .1, y + .95, y + 2.65, v - .2, v, cr) }
  // Invernadero de la azotea.
  e.caja(21.5, 28.5, 12, 12.2, -13, v, viga); for (const s of [21.7, 24, 26.3, 28.3]) e.caja(s - .04, s + .04, 12.2, 14.2, .5, .58, 0x8b9296); e.pano(21.7, 28.3, 12.3, 14.1, 0xa9bcc0, .5, 'cristal'); e.caja(21.5, 28.5, 14.2, 14.28, -3, .7, 0xb9c6c8)
})
// Rincón de chapas y machón de ladrillo.
const rinconChapasAyR = medido(18.8, 21.5, (e) => {
  e.caja(18.8, 21.5, -2, 2.7, -.3, 0, 0x8b8d8c); e.trama(18.8, 21.5, -.4, 2.6, 0x9a9c9a, 'cortinaMetal', 1.4, 2.6, .012); e.caja(18.8, 19.3, -2, 5.2, -4, .05, 0xa96c50); e.trama(18.8, 19.3, 0, 5.2, 0xb0745a, 'ladrillo', 1.6, 1.1, .062)
})
// Casa crema de dos plantas y vanos pequeños.
const vanosChicosAyR = medido(10.8, 18.8, (e) => {
  const c = 0xcbb99c
  e.caja(10.8, 18.8, -2.6, 6.1, -8, 0, c); e.pano(10.8, 18.8, -.9, .5, 0x978b7a, .012); e.pano(10.8, 18.8, 3, 3.12, tinte(c, .85), .014)
  for (const [a, b] of [[12.2, 13.4], [15.9, 17.2]]) { e.ventana(a, b, 4, 5, marronV, { hojas: 2, tile: 'visillo' }); poyo(e, a, b, 4, 0xdccfb6) } e.ventana(12, 13.2, 1.1, 2.1, marronV, { hojas: 2, reja: 0x4a3a34 }); e.puerta(14.3, 15.3, 2.2, pardo, { y0: .1, hojas: 1 }); e.pano(17.4, 18.8, 0, 6, 0xb07a5e, .012, 'ladrillo')
  e.caja(10.8, 18.8, 6.1, 6.25, -.3, .15, 0x9b8f80)
})
// Casa gris del vano oscuro con obra de ladrillo encima.
const vanoOscuroAyR = medido(2.6, 10.8, (e) => {
  const c = 0xc9c3b6
  e.caja(2.6, 10.8, -2.8, 5.8, -8, 0, c); e.caja(3.2, 10.8, 5.8, 8.2, -7, -.9, 0xa86248); e.caja(3, 11, 8.2, 8.34, -7.2, -.5, 0x8d8f90); e.pano(2.6, 10.8, -.9, .6, 0x99907f, .012)
  e.pano(8.4, 10.3, .1, 2.7, 0x2f2c2a, .02); e.ventana(4, 5.3, 1.2, 2.3, 0x4c5358, { hojas: 2, reja: 0x4c5358 }); e.puerta(6.1, 7.1, 2.3, 0x5c6468, { y0: .1, hojas: 1 }); for (const s of [3.8, 6.4, 8.9]) e.ventana(s, s + 1.2, 3.8, 5, 0x4c5358, { hojas: 2, tile: 'cristal' }); e.en(-.9, (m) => { for (const s of [4.4, 7.6]) m.pano(s, s + 1.4, 6.5, 7.6, 0x3a3634, .02) })
})
// Muro de piedra de la esquina con la avenida.
const muroPiedraAyR = medido(0, 2.6, (e) => { e.caja(0, 2.6, -1.8, 1.7, -.4, 0, 0x9c8f7c); e.trama(0, 2.6, -1, 1.65, 0xa9997f, 'piedra', 1.7, 1.1, .012); e.caja(0, 2.6, 1.7, 1.82, -.45, .05, 0x8b8274) })

export const fachadasAyacuchoRampa = {
  torreRombosLinM, rombosAyacuchoAyR, calVencidaAyR, galeriaOcreAyR, porcheGrisAyR, costadoMirandaAyR, adobeParchesAyR, triangulosAyR, rinconChapasAyR, vanosChicosAyR, vanoOscuroAyR, muroPiedraAyR,
}
