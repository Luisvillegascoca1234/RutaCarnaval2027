import {
  acero, barrotes, cal, desconchado, doble, entramado, hiladas, hueco, losa, medido, pintadas, rejaHorizontal, tinte, ventanaMarco,
} from './piezasAyuW'

// Ayacucho entre Petot y Camacho, acera norte: s=0 en Petot, s=94,64 en Camacho.

// Edificio de seis plantas en obra: bajo de azulejo granate con dos persianas
// y, encima, hormigón y ladrillo sin carpinterías. Dobla a Petot en chaflán.
const hormigon = 0x9a958a, granate = 0x7f2a2f, ladrilloObra = 0xe0a187, pisosObra = [5.9, 8.8, 11.6, 14.3, 16.8]
const azulejo = (e, a, b) => {
  e.pano(a, b, .04, 4.3, granate, .006); hiladas(e, a, b, .1, 4.3, .3, .3, 0xb27b7c, { grosor: .014, traba: 1 }); e.pano(a, b, 2.98, 3.08, 0xe4ded4, .02)
}
const obraPetotAyuW = medido(3.3, 13.8, (e) => {
  const v = .5, fondo = 13
  e.caja(3.3, 13.8, 0, 4.5, -fondo, 0, granate); e.caja(3.3, 10.5, 4.5, 16, -fondo, v, hormigon); e.caja(3.3, 10.5, 16, 18.6, -fondo, v, 0xb5694c)
  e.caja(10.5, 13.8, 4.5, 14.5, -fondo, 0, hormigon); e.caja(10.5, 13.8, 14.5, 16.8, -fondo, 0, 0xb5694c)
  e.trama(3.3, 10.5, 4.5, 16, hormigon, 'cemento', 3, 3, v + .008); e.trama(3.3, 10.5, 16, 18.6, ladrilloObra, 'ladrillo', 1.6, 1.1, v + .008)
  e.trama(10.5, 13.8, 4.5, 14.5, hormigon, 'cemento', 3, 3, .008); e.trama(10.5, 13.8, 14.5, 16.8, ladrilloObra, 'ladrillo', 1.6, 1.1, .008)
  // Forjados marcados en el revoque y viguetas bajo el vuelo.
  for (const y of [7.6, 10.4, 13.1, 16]) { e.pano(3.3, 10.5, y - .02, y + .03, tinte(hormigon, .8), v + .012); e.pano(10.5, 13.8, y - .75, y - .7, tinte(hormigon, .8), .012) }
  for (const s of [5.7, 8.7]) e.pano(s, s + .03, 4.5, 16, tinte(hormigon, .84), v + .012)
  e.fino(() => { for (let s = 3.5; s < 10.4; s += .42) e.caja(s, s + .16, 4.34, 4.5, .02, v - .04, 0x8d7750) })
  e.en(v, (m) => { for (const y of pisosObra) for (const [a, b] of [[6.8, 7.7], [9.45, 10.15]]) hueco(m, a, b, y, y + 1.38) })
  for (const y of [5.5, 8.1, 10.4, 12.8, 15.2]) hueco(e, 11, 12.75, y, y + 1.25)
  e.fino(() => { for (let s = 3.5; s < 10.4; s += .55) e.caja(s, s + .03, 18.6, 19.1, .1, .13, 0x6a5a4c); for (let s = 10.8; s < 13.7; s += .5) e.caja(s, s + .03, 16.8, 17.25, -.4, -.37, 0x6a5a4c) })
  // Bajo comercial cerrado.
  azulejo(e, 3.3, 13.8)
  for (const [a, b] of [[7.2, 9.5], [10.7, 13]]) {
    e.persiana(a, b, 3.1, 0x74343a); e.vano('bloque', a, b, 3.55, 4.1, 0xa9c3c2); e.marco(a, b, 3.55, 4.1, .06, 0xb9b2a6, .05, true)
  }
  // Costado sobre la casa celeste: revoque gris y ladrillo de las plantas altas.
  e.derecha(13.8, fondo, 0, (m) => { m.trama(0, fondo, 4, 14.5, 0xa7a398, 'cemento', 3, 3); m.trama(0, fondo, 14.5, 16.8, ladrilloObra, 'ladrillo', 1.6, 1.1) })
  e.derecha(10.5, fondo, v, (m) => m.trama(0, fondo, 16.8, 18.6, ladrilloObra, 'ladrillo', 1.6, 1.1))
})
export const obraOchavaAyuW = medido(0, 4.67, (e) => {
  const v = .5
  e.caja(0, 4.67, 0, 4.5, -2.2, 0, granate); azulejo(e, 0, 4.67); e.persiana(1.1, 3.6, 3.1, 0x74343a); e.vano('bloque', 1.1, 3.6, 3.55, 4.1, 0xa9c3c2); e.marco(1.1, 3.6, 3.55, 4.1, .06, 0xb9b2a6, .05, true)
  e.caja(0, 4.67, 4.5, 18.6, -2.2, -.75, 0x5d5140)
  // Balcones corridos sin acabar, abiertos hasta el forjado de viguetas.
  for (const [i, y] of [4.5, 7.35, 10.15, 12.95, 15.75].entries()) {
    e.caja(-.2, 4.87, y, y + 1.25, v - .12, v, i < 4 ? hormigon : 0xb5694c); for (const s of [-.2, 4.75]) e.caja(s, s + .12, y, y + 2.85, -.75, v, hormigon)
    e.caja(-.2, 4.87, y - .1, y + .08, -.75, v, tinte(hormigon, .92)); e.pano(.4, 1.5, y + .3, y + 2.3, 0x2c2621, -.74); e.pano(2.3, 4.2, y + 1.1, y + 2.4, 0x2c2621, -.74)
    e.fino(() => { for (let s = .1; s < 4.7; s += .42) e.caja(s, s + .15, y + 2.62, y + 2.75, -.7, v - .05, 0x8d7750) })
  }
  e.caja(-.2, 4.87, 18.45, 18.65, -2.2, v, tinte(hormigon, .95))
})

// Casa baja celeste: imprenta y tienda de computadoras.
const celesteSynapsAyuW = medido(13.8, 27.6, (e) => {
  const celeste = 0xb5c1cf, H = 4.3
  e.trama(13.8, 27.6, .04, H, celeste, 'estuco', 2.6, 2.6, .006); e.caja(13.8, 15, 0, H, 0, .06, 0x9b9a97); e.caja(13.8, 27.6, H, H + .1, -.3, .12, 0xc9c7c0)
  e.pano(15, 27.6, 2.45, 2.58, cal, .02); e.zocalo(.95, 0x9f9488, 'mamposteria', 15, 27.6)
  ventanaMarco(e, 16, 17.4, 1.2, 2.4, 0xa83a34, 0xc7ccd2, { hojas: 3, reja: 0xa83a34 }); e.persiana(18.7, 20.3, 2.5, acero, .05)
  e.rotulo(20.3, 21.3, 1, 2.48, 0x24507c, [['SYNAPS', .19, 0xe9edf0, .6]], .05); e.pano(20.42, 21.18, 1.35, 2.1, 0x2f7d62, .066); e.fino(() => { for (let k = 0; k < 9; k++) { const r = e.g.r, s = 20.46 + r() * .5, y = 1.4 + r() * .55; e.pano(s, s + .1 + r() * .12, y, y + .06 + r() * .1, r() > .5 ? 0xe9ede8 : 0x1d5a48, .07) } })
  e.puerta(21.4, 22.3, 2.5, 0xb5322f, { y0: .3, marco: 0x8d2826, paneles: 0xc4423c }); e.numero(21.85, 2.3, '1070'); barrotes(e, 21.55, 22.15, 1.8, 2.15, 0x2c2a2a, .08)
  e.rotulo(22.6, 23.6, 1.1, 2.48, 0xe0a92f, [], .05); e.pano(22.85, 23.35, 1.7, 2.15, 0x2a4d78, .066); e.pano(22.9, 23.3, 1.75, 2.1, 0xa9c6dc, .07); e.fino(() => { for (let k = 0; k < 5; k++) e.pano(22.7, 23.5 - (k % 3) * .12, 1.2 + k * .075, 1.23 + k * .075, 0x9a3a26, .068) })
  e.tienda(23.6, 26.1, 2.5, 0x2b2a2c, 'oficina', .1); e.tijera(23.6, 24.05, 2.5, 0x232326); e.tijera(25.6, 26.1, 2.5, 0x232326); e.pano(24.3, 24.95, .7, 2.05, 0x2c78b4, .05); e.pano(25.05, 25.5, .9, 2.1, 0x3b93c9, .05)
  e.medidor(27.1, 3.2); e.garabato(26.4, 27.4, 1.5, 0xc8493c)
  desconchado(e, 15.2, 27.4, 2.7, 4.2, [0xa9b6c6, 0xc2ccd6, 0x9fabba], 14)
})

// Casa crema de tres plantas: ventanas rebajadas con guirnalda y antepechos de
// ladrillo de juntas blancas, bajo un alero negro volado.
const cremaArcosAyuW = medido(27.6, 33.6, (e) => {
  const crema = 0xe9dcc6, ladrillo = 0xa04f42, H = 8.7
  e.trama(27.6, 33.6, .04, H, crema, 'estuco', 2.4, 2.4, .006)
  e.cara([[27.4, H + .28, .85], [33.75, H + .28, .85], [33.75, H + .02, -.2], [27.4, H + .02, -.2]].reverse(), 0x3a3a3c); e.caja(27.4, 33.75, H - .02, H + .16, -.2, .85, 0x2c2c2f); e.caja(27.4, 33.75, H + .1, H + .28, .74, .87, 0x232326)
  e.fino(() => { for (const s of [28, 29.8, 31.6, 33.2]) e.linea(s, H - .55, s, H - .02, .07, 0x2c2c2f, .1); for (const s of [28, 29.8, 31.6, 33.2]) doble(e, [s, H - .6, .02], [s, H - .5, .02], [s, H - .02, .7], [s, H - .1, .7], 0x2c2c2f) })
  for (const y of [3.95, 6.5]) for (const [a, b] of [[28.6, 29.4], [30, 31.3], [32, 32.8]]) {
    e.arco(a, b, y, y + 1.15, { arranque: y + 1, rim: .09, marco: cal, reja: null, tile: 'visillo', d: .09 }); if (b - a > 1) e.pano((a + b) / 2 - .05, (a + b) / 2 + .05, y, y + 1.1, cal, .06)
    e.pano(a - .05, b + .05, y - .66, y - .1, ladrillo, .02); hiladas(e, a - .05, b + .05, y - .66, y - .1, .14, .27, 0xe6ddd2, { d: .026, grosor: .02 }); e.caja(a - .1, b + .1, y - .1, y, 0, .12, cal)
    e.fino(() => { for (let k = 0; k < 5; k++) { const s = (a + b) / 2 + (k - 2) * .17; e.g.ring(e.X(s), y + 1.36 + (k % 2 ? .05 : 0) - Math.abs(k - 2) * .03, .03, .03, .03, .035, 0xf4ecdc, 8) } })
  }
  for (const y of [2.95, 5.7]) { e.pano(27.6, 33.5, y, y + .03, 0xb9a48e, .012) }
  e.zocalo(1.15, ladrillo, 'baldosa', 27.6, 33.5, 0xe6ddd2); e.pano(27.6, 33.5, .04, .24, 0x2f4872, .03)
  e.puerta(28.55, 29.85, 2.25, 0xb87a3a, { marco: 0x8a5626, paneles: 0x9c632c }); e.en(.08, (m) => m.fino(() => m.tijera(28.5, 29.9, 2.3, 0xf0efec)))
  e.ventana(30.4, 31.6, 1.3, 2.5, 0x8a4a38, { hojas: 3, reja: 0xe9e6de, tile: 'cortina' }); e.puerta(32.1, 32.95, 2.4, 0xa9682f, { marco: 0xe9e6de }); barrotes(e, 32.1, 32.95, .1, 2.4, 0xefeee9, .14, .1); e.medidor(33.2, 1.6)
  // Canto y bajante azules del lado este.
  e.caja(33.45, 33.6, 0, H, -.1, .1, 0x2f4f8c)
  for (const lado of ['izquierda', 'derecha']) e[lado](lado === 'izquierda' ? 27.6 : 33.6, 7, 0, (m) => m.trama(0, 7, 3.5, H, 0xd9cbb4, 'estuco', 2.4, 2.4))
})

// Garaje de cuarterones de madera bajo un antepecho de ladrillo.
const garajeTablasAyuW = medido(33.6, 37.4, (e) => {
  e.trama(33.6, 37.4, 2.3, 3.7, 0xe2a88e, 'ladrillo', 1.6, 1.1, .008); e.caja(33.6, 37.4, 3.68, 3.8, -.3, .06, 0xb5694c); e.caja(33.6, 37.4, 2.28, 2.42, 0, .05, 0x9d968a)
  e.puerta(33.7, 36, 2.28, 0xa9824f, { hojas: 4, marco: 0x7d5c34, paneles: 0x967043 }); e.puerta(36.6, 37.35, 2.28, 0xa9824f, { marco: 0x7d5c34, paneles: 0x967043 })
  e.caja(36, 36.6, 0, 2.3, 0, .06, 0x8d887e); for (const s of [36.05, 36.95]) { e.caja(s, s + .5, 0, .85, .05, .35, 0x9a978f); e.pano(s + .12, s + .38, .4, .7, 0x5a5d5e, .36) }
})

// «Krani»: tres plantas de color coral con fajas blancas, retiradas un metro.
const kraniAyuW = medido(37.4, 46.6, (e) => {
  const coral = 0xdc6a68, faja = 0xf0ece8, H = 9.1, z = 9
  losa(e, 37.4, 46.6, 1.05, 0xb5afa4, .15)
  e.en(-1, (m) => {
    m.caja(37.4, 39.6, 0, 8.3, -z, 0, coral); m.caja(39.6, 46.6, 0, H, -z, 0, coral); m.caja(37.35, 39.6, 8.3, 8.42, -z, .06, faja); m.caja(39.55, 46.65, H, H + .12, -z, .3, faja)
    // Bajo de sillar oscuro.
    m.trama(37.4, 46.6, .1, 2.75, 0x8d877d, 'piedra', 2.2, 1.1, .008); hiladas(m, 37.4, 46.6, .15, 2.75, .42, .62, 0x4d4a45, { grosor: .02 })
    m.puerta(37.8, 38.7, 2.45, 0xe9ebec, { marco: 0xd4d6d6, paneles: 0xd9dcdc, montante: .35, y0: .15 }); m.medidor(39.2, 1.6); m.medidor(39.55, 1.6)
    m.caja(41.5, 43.9, .1, .35, 0, .95, 0x7d766c); m.caja(41.7, 43.7, .35, .6, 0, .7, 0x877f74); m.caja(41.9, 43.5, .6, .88, 0, .45, 0x91897d)
    m.puerta(42, 43.4, 2.6, 0xeceeee, { y0: .9, marco: 0xd4d6d6, paneles: 0xdadddd }); m.ventana(41, 41.65, 1.3, 2.6, 0xe0e1df, { hojas: 1, reja: 0xeceeee }); m.ventana(43.85, 45.6, 1.3, 2.7, 0xe0e1df, { hojas: 4, reja: 0xeceeee, tile: 'cortina' })
    m.caja(37.4, 46.65, 2.75, 3, 0, .95, faja)
    // Escalera de ventanas apiladas y miradores.
    for (const [y0, y1] of [[2.95, 3.6], [3.9, 4.9], [5.4, 7.2]]) m.ventana(37.85, 38.65, y0, y1, cal, { hojas: 2, cuadros: y1 - y0 > 1.5 ? 2 : 1, tile: 'cristal' })
    m.pano(37.4, 39.6, 5, 5.35, faja, .02); m.pano(37.4, 39.6, 7.35, 7.7, faja, .02)
    for (const [a, b, n] of [[39.6, 41.6, 4], [43.6, 46.5, 5]]) {
      m.caja(a, b, 3, 8.75, 0, .75, coral)
      m.en(.75, (q) => { for (const y of [3.9, 6.6]) { q.ventana(a + .12, b - .12, y, y + 1.38, cal, { hojas: n, tile: y > 5 ? 'visillo' : 'cortina' }); q.pano(a, b, y + 1.45, y + 1.9, faja, .02); q.caja(a - .03, b + .03, y - .12, y, 0, .06, faja) } })
      for (const y of [3.9, 6.6]) { m[b > 46 ? 'derecha' : 'izquierda'](b > 46 ? b : a, 0, .75, (q) => q.pano(.1, .7, y, y + 1.38, 0xb9c6cc, .01, 'cristal')); m.caja(a, b, y + 1.45, y + 1.9, .1, .76, faja) }
    }
    m.rotulo(41.68, 43.55, 3.85, 4.72, 0x2b62a2, [['Krani', .5, cal, .02]], .12)
  })
  // Reja blanca baja en la línea municipal.
  for (const [a, b] of [[38.85, 40.85], [43.6, 46.5]]) { e.caja(a, b, 0, .12, -.1, .02, 0xb9b2a6); for (const y of [.2, .72]) e.caja(a, b, y, y + .05, -.06, -.02, cal); e.base(() => { for (const s of [a, b]) e.caja(s - .03, s + .03, .1, .8, -.08, 0, cal) }); e.fino(() => { for (let s = a + .14; s < b; s += .15) e.caja(s, s + .05, .12, .78, -.055, -.025, cal) }) }
  e.derecha(46.6, 10, 0, (m) => entramado(m, 0, 9, 3, H, ladrilloObra, 0xb5aea2)); e.izquierda(37.4, 10, 0, (m) => entramado(m, 0, 9, 3, 8.3, ladrilloObra, 0xb5aea2))
})

// Portón metálico entre pilas y muro de adobe con pintadas.
const tapiaPardaAyuW = medido(46.6, 56.4, (e) => {
  const adobe = 0xa0978a, teja = 0xa9755c
  e.cara([[46.6, .03, 0], [56.4, .03, 0], [56.4, .03, -13], [46.6, .03, -13]], 0x9d8c74)
  e.caja(46.6, 48.45, 0, 3.4, -.4, 0, 0x9b9387); e.caja(51.7, 52.1, 0, 3.6, -.4, .04, 0x9b9387); e.trama(48.45, 51.7, 3.05, 3.6, 0xd99a80, 'ladrillo', 1.6, 1.1, .008); e.caja(48.45, 51.7, 3.05, 3.6, -.35, 0, 0xa85e48)
  e.caja(49.4, 51.7, .05, 3, -.12, -.06, 0x57463f); e.caja(48.45, 49.4, 2.05, 3, -.12, -.06, 0x57463f); e.pano(48.5, 49.4, .05, 2.05, 0xc9bda6, -.13)
  e.fino(() => { for (let s = 48.95; s < 51.7; s += .55) e.pano(s, s + .03, .08, 3, 0x43352f, -.055) }); e.garaje(50.55, 1.85, -.03, .42)
  // Cuerpo de adobe con tejas en el caballete.
  e.caja(52.1, 56.4, 0, 4.1, -5, 0, adobe); e.trama(52.1, 56.4, .04, 4.1, adobe, 'estuco', 2.6, 2.6, .006); e.tejado({ tipo: 'teja', sube: .55, vuelo: .28, color: teja, fondo: 5 }, 4.1, 52.1, 56.4)
  desconchado(e, 52.2, 56.3, .8, 3.9, [0x8d8272, 0xb0a797, 0x968b7c], 26); e.zocalo(.6, 0x8d8272, 'mamposteria', 52.1, 56.4)
  e.vano('tablas', 54.6, 55.8, .4, 2.7, 0x4d3a2e); pintadas(e, [[52.4, 54.2, 1.55, 0xb8423a], [53.7, 54.4, 1.85, 0xb8423a]])
})

// Casa salmón de teja con un relieve floral sobre la puerta.
const salmonRelieveAyuW = medido(56.4, 63.6, (e) => {
  const salmon = 0xdfa679
  e.trama(56.4, 63.6, .04, 4.1, salmon, 'estuco', 2.6, 2.6, .006); e.tejado({ tipo: 'teja', sube: .65, vuelo: .35, color: 0xb08874 }, 4.1); e.zocalo(.8, 0xa39a8e, 'mamposteria')
  e.puerta(56.7, 57.6, 2.2, 0xe9ebec, { y0: .1, marco: 0xd2d4d4, paneles: 0xd9dcdc, montante: .3 })
  e.fino(() => { for (const [s, y, r] of [[57.25, 2.95, .11], [57.12, 2.82, .08], [57.4, 2.8, .08], [57.28, 2.68, .09], [57.2, 3.08, .06], [57.36, 3.06, .06]]) e.g.ring(e.X(s), y, .05, 0, 0, r, 0x8a6a4c, 9) }); e.base(() => e.caja(57.1, 57.42, 2.66, 3.1, 0, .04, 0x94724f))
  for (const [a, b] of [[59.6, 61], [61.85, 62.95]]) { ventanaMarco(e, a, b, 1.3, 2.4, 0xd9d6cc, 0xeeeae0, { hojas: 3, reja: 0xf0efe9 }) }
  e.medidor(56.55, 1.3); pintadas(e, [[58, 59.5, 1.35, 0x3f7a58], [58.2, 59.2, 1.55, 0x3f7a58]]); e.tubo(63.5, .1, 4, 0xb9a99a, .1)
})

// Muro de sillar pardo con friso rojo bajo la calamina.
const sillarRojoAyuW = medido(63.6, 72.7, (e) => {
  const piedra = 0xb3a690, rojo = 0x9c443a
  e.trama(63.6, 72.7, .04, 3.7, piedra, 'piedra', 2.3, 1.15, .006); e.pano(63.6, 72.7, 3.7, 4.3, rojo, .03); e.caja(63.6, 72.7, 3.66, 3.74, 0, .08, tinte(rojo, .8)); e.tejado({ tipo: 'onda', sube: .5, vuelo: .3, color: 0x8d8780, hastial: 0xa39880 }, 4.4)
  hiladas(e, 63.6, 72.7, .1, 3.66, .44, .78, 0xcfc4ae, { grosor: .022 }); desconchado(e, 63.7, 72.6, .3, 3.5, [0xc9bda6, 0x9d907b, 0xbdb09a, 0xd3c9b5], 44, .02); for (const s of [65.2, 67.1, 69, 70.6]) { e.g.panel(e.X(s), 4, .045, .08, .08, 0xe6ddd0) }
  e.puerta(64.3, 66.6, 2.7, 0x8f3a34, { hojas: 3, marco: 0x6d2a26, paneles: 0x7d312c }); e.pano(66, 66.25, 2.3, 2.5, 0xe9e6de, .07); e.puerta(67.9, 68.7, 2.9, 0x8a3530, { marco: 0x5f2824, y0: .1 }); e.pano(65.25, 65.55, 2.82, 2.98, 0x2a3040, .03); e.medidor(64, 1.4); e.medidor(66.95, .6)
  pintadas(e, [[70, 71.1, 1.7, 0x3f9a8a], [70.1, 70.9, 1.5, 0x3f9a8a]])
})

// Casa amarilla de cornisa blanca.
const amarillaCornisaAyuW = medido(72.7, 79.4, (e) => {
  const amarillo = 0xe0bf72, pardo = 0x5a3f3a, blanco = 0xe6e2d8
  e.pano(72.7, 79.4, .9, 3.7, amarillo, .006); e.caja(72.7, 79.4, 3.7, 3.82, 0, .1, blanco); e.caja(72.7, 79.4, 3.82, 4.2, 0, .05, tinte(blanco, .95)); e.caja(72.7, 79.4, 4.2, 4.5, 0, .22, blanco); e.tejado({ tipo: 'chapa', sube: .35, vuelo: .35, color: 0x7f8488, fascia: [.1, 0x7a7f84] }, 4.62)
  e.pano(72.7, 79.4, .04, .9, pardo, .014); e.marco(74.5, 75.9, 1.55, 2.6, .13, blanco, .05, true); e.ventana(74.5, 75.9, 1.55, 2.6, 0x6b5648, { hojas: 4, cuadros: 3, tile: 'cortina' })
  e.marco(77.9, 79, .1, 2.45, .12, blanco, .05); e.puerta(77.95, 78.95, 2.42, 0x55392f, { marco: 0x3d2822, paneles: 0x4a3028 }); e.medidor(77.55, .6); desconchado(e, 72.8, 79.3, 3.85, 4.4, [0xcfc9bb, 0xd9d3c6], 8, .06)
})

// Incredible Toys por Ayacucho: dos plantas voladas sobre ménsulas y la
// esquina en cuarto de cilindro, con balcones curvos, que sigue por Camacho.
const incredibleToysAyuW = medido(79.4, 94.64, (e) => {
  const beige = 0xcbb491, claro = 0xd8ccb4, alero = 0x7f4138, d = .6, r = 2.4, D = d - r, c = 93.13, y0 = 3.75, H = 9.2
  e.caja(79.4, c, y0, H, 0, d, beige); e.caja(79.4, c, 3.55, 3.8, 0, d + .08, claro); e.trama(79.4, c, y0, H - .1, beige, 'estuco', 2.8, 2.8, d + .008)
  e.curva(c, D, r, -4, 90, 9, y0, H, beige); e.curva(c, D, r + .08, -4, 90, 9, 3.55, 3.8, claro); e.tapa(c, D, r + .08, 0, 90, 9, 3.56, 0xb9a88c)
  e.caja(79.3, c, H - .1, H + .14, -.3, d + .5, alero); e.curva(c, D, r + .5, -4, 90, 9, H - .1, H + .14, alero); e.tapa(c, D, r + .5, 0, 90, 9, H - .1, 0x6d3a32); e.tapa(c, D, r + .5, 0, 90, 9, H + .14, 0x8f5548)
  // Entrega con la cara de Camacho.
  e.caja(c + r - .12, c + r, 3.55, H, D - .75, D, beige)
  // Ventanas de las dos plantas.
  e.en(d + .01, (m) => {
    for (const [a, b, n] of [[80.4, 81.9, 3], [82.05, 83.7, 4], [84.7, 85.8, 2], [86.95, 89.2, 5], [90.35, 92.15, 4]]) {
      m.ventana(a, b, 4.6, 5.9, 0xc9c5ba, { hojas: n, tile: a > 86 ? 'visillo' : 'cortina', cuadros: 2 }); m.caja(a - .1, b + .1, 4.46, 4.6, 0, .14, 0xbfae90); m.ventana(a, b, 7.5, 8.62, 0x4a3a30, { hojas: n, tile: 'cristal' }); m.caja(a - .1, b + .1, 7.36, 7.5, 0, .14, 0xbfae90)
    }
    desconchado(m, 79.5, 93, 5.9, 8.9, [0xb39f84, 0xdcc8a8, 0xa5937c], 26); desconchado(m, 83.6, 84.6, 6.2, 7.2, [0x9d8a74, 0xb09c84], 8); for (const s of [79.45, 86.35, 92.8]) m.tubo(s, .05 + 3.8, H - .1, 0x8a8f92, .12)
  })
  // Miradores y balcones de la rotonda.
  for (const y of [5.1, 7.35]) { e.curva(c, D, r + .02, 14, 78, 6, y, y + 1.3, 0x5d564e); e.nervios(c, D, r + .03, 14, 78, 6, y, y + 1.3, 0xc9beaa, .05) }
  for (const [y, h] of [[3.8, .8], [6.62, .62]]) { e.curva(c, D, r + .33, -2, 92, 10, y, y + h, 0xc4b397); e.tapa(c, D, r + .33, 0, 90, 10, y, 0xb9a88c); e.cara([[c, y, d], [c, y, d + .33], [c, y + h, d + .33], [c, y + h, d]], 0xc4b397); e.fino(() => e.nervios(c, D, r + .33, 0, 90, 10, y + h, y + h + .28, 0x8d8a84, .03)) }
  // Bajo de sillares con rejas entre las ménsulas.
  e.pano(79.4, 94.64, 1.5, 3.56, claro, .006); e.trama(79.4, 94.64, .05, 1.5, 0x7d7064, 'piedra', 2.3, 1.15, .012); e.caja(79.4, 94.64, 1.48, 1.58, 0, .08, 0xb9a98e); hiladas(e, 79.4, 94.64, .08, 1.48, .35, .7, 0x5d5249, { d: .02, grosor: .025 })
  for (const [a, b, n] of [[79.9, 80.8, 2], [82, 82.95, 2], [86.95, 88.95, 4], [90.1, 92.05, 4], [93.5, 94.4, 2]]) { e.ventana(a, b, 1.65, 3.1, 0x7a4a3c, { hojas: n, tile: 'abarrotes' }); rejaHorizontal(e, a, b, 1.6, 3.15, 0xe6dfcd) }
  for (const [a, b] of [[81.1, 81.95], [83.3, 84.2], [85.1, 86.1]]) e.puerta(a, b, 3, 0x6b332b, { y0: .2, montante: .55, marco: 0x4f2620, paneles: 0x5a2a23 })
  for (const s of [84.5, 86.45, 89.55, 92.7]) { for (const k of [-.13, .13]) e.cara([[s + k, 3.56, .02], [s + k, 3.56, d], [s + k, 1.9, .02], [s + k, 1.9, .02]], claro); e.cara([[s - .13, 3.56, d], [s + .13, 3.56, d], [s + .13, 1.9, .04], [s - .13, 1.9, .04]], 0xe0d5bf) }
  e.vertical('JUGUETES', 93.2, 1.75, 2.9, .13, 0x33526b, .03); e.izquierda(79.4, 9, d, (m) => { m.trama(0, 9 + d, 4.7, H, 0xb59a80, 'estuco', 2.6, 2.6); m.pano(.5, 6, 5.2, 7.6, 0xa9684c, .014, 'ladrillo') })
})

export const ayacuchoNorteAyuW = {
  obraPetotAyuW, obraOchavaAyuW, celesteSynapsAyuW, cremaArcosAyuW, garajeTablasAyuW, kraniAyuW, tapiaPardaAyuW, salmonRelieveAyuW, sillarRojoAyuW, amarillaCornisaAyuW, incredibleToysAyuW,
}
