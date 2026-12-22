import { cal, medido, tinte } from './piezasAyacuchoMercado'
import { poste } from './piezasCamachoMercado'
import { aleroRayado, arcoLadrillo, bloques, caido, ola, tigo, viva } from './piezasCocW'
import { rejasCaro, rejasChaflan } from './esquinasCocW'

// Caro entre Petot y Camacho. Acera sur: s son metros desde Camacho. Acera
// norte: metros desde Petot. Alzados rectificados de julio de 2015.


// --- Acera sur ---------------------------------------------------------------
const rejasVerdesCocW = medido(2.8, 11.9, rejasCaro)
const rejasOchavaCocW = medido(0, 4, rejasChaflan)

// Casa blanca de galería volada: carpintería blanca de lado a lado sobre dos
// ventanas de reja, puerta gris y garaje.
const galeriaBlancaCocW = medido(11.9, 22, (e) => {
  const V = .85, blanco = 0xe4e3df, marco = 0xd9d8d2
  e.caja(11.9, 22, 3, 6.75, 0, V, blanco); e.caja(11.9, 22, 2.92, 3.05, 0, V + .04, 0xb9b7b0)
  e.caja(11.75, 22.1, 6.72, 6.98, -.3, V + .5, 0xa9b0b4); e.cara([[11.75, 6.72, V + .5], [22.1, 6.72, V + .5], [22.1, 6.55, V], [11.75, 6.55, V]], 0xc9c7c0)
  e.en(V + .01, (m) => {
    m.pano(12.05, 21.8, 4.35, 6.2, 0x9a8a7c, .008, 'cortina'); m.caja(11.95, 21.9, 4.2, 4.33, 0, .1, 0xc4c1b8)
    m.fino(() => { for (let k = 0; k <= 16; k++) { const s = 12.1 + k * .604; m.caja(s - .035, s + .035, 4.33, 6.22, 0, .07, marco); if (k < 16 && k % 2 === 0) { m.caja(s, s + .6, 5.25, 5.32, 0, .07, marco); m.pano(s + .04, s + .56, 4.4, 5.24, 0xb9c2c6, .02, 'cristal') } } m.caja(12.05, 21.8, 6.18, 6.26, 0, .08, marco) })
  })
  e.pano(11.9, 22, .1, 2.95, 0xd5d2cc)
  e.trama(12.5, 16.95, .05, 1.35, 0xb3b7b6, 'piedra', 2, 1); for (const [a, b] of [[18.25, 18.6], [21.1, 21.55]]) e.trama(a, b, .05, 1, 0xa7a59c, 'piedra', 2, 1)
  for (const [a, b] of [[13.05, 14.65], [15.15, 16.8]]) { e.ventana(a, b, 1.42, 2.65, 0xc5c3bb, { hojas: 3, reja: 0x9c9a92 }); e.caja(a - .1, b + .1, 1.34, 1.42, 0, .1, 0xcfcdc5) }
  e.puerta(17.3, 18.15, 2.5, 0x9fb0ba, { hojas: 1, montante: .4 }); e.puerta(18.7, 21.05, 2.4, 0xc3c7c8, { hojas: 4, montante: .42, marco: 0x9a9d9e })
  e.tubo(17.05, 0, 6.6, 0xb4b8ba, V + .1); e.medidor(18.42, 1.8); for (const s of [19.35, 20.2]) e.fino(() => e.g.ring(e.X(s), 1.75, .09, .09, .09, .025, 0xb63a34, 16))
  e.garabato(13.3, 15.6, .8, 0x6a6e78); e.linea(12.1, .1, 12.1, 2.9, .12, 0xb8aa98, .08)
})

// Edificio blanco de tres plantas partido por pilastras salmón.
const pilastrasSalmonCocW = medido(22, 31.2, (e) => {
  const V = .6, salmon = 0xcb9a86, blanco = 0xe6e2dc
  e.caja(22, 31.2, 3.1, 11.2, 0, V, blanco); e.pano(22, 31.2, .1, 3.1, 0xdfd3cb)
  for (const [a, b, y0, y1] of [[26.15, 26.85, 3.1, 11.25], [22.75, 23.15, 3.3, 7.1], [30.85, 31.2, 9.8, 11.35]]) e.caja(a, b, y0, y1, V, V + .22, salmon)
  e.caja(26.85, 31.25, 11.05, 11.35, -.2, V + .12, salmon); e.caja(22, 26.15, 11.1, 11.28, -.2, V + .06, tinte(blanco, .9))
  e.en(V, (m) => {
    for (const [y, h] of [[4.15, 1.95], [7.4, 2]]) {
      m.ventana(23.25, 24.75, y + .1, y + h - .15, 0x7a5a3a, { hojas: 3, cuadros: 2, tile: 'cortina' }); m.ventana(25.15, 25.98, y, y + h, 0xe9e7e0, { hojas: 2, cuadros: 3, tile: 'cortina' })
      m.ventana(27.35, 30.7, y, y + h, 0xe9e7e0, { hojas: 7, cuadros: 4, tile: 'cortina' }); m.caja(27.2, 30.85, y - .12, y - .02, 0, .14, 0xd3cec5); m.caja(23.1, 26.05, y - .12, y - .02, 0, .12, 0xd3cec5)
    }
  })
  e.cara([[23.05, 3.5, .62], [26.85, 3.5, .62], [26.85, 3.2, 1.2], [23.05, 3.2, 1.2]], salmon); e.caja(23.05, 26.85, 3.05, 3.2, .6, 1.2, tinte(salmon, .9))
  e.puerta(23.35, 24.85, 2.3, 0x8a5f3c, { hojas: 3 }); e.pano(23.25, 24.95, 2.48, 2.82, 0x3a3634, .02, 'cristal')
  e.puerta(25.65, 26.65, 2.8, 0xb3853f, { montante: .55, hojas: 2 }); e.puerta(27.65, 30.05, 2.85, 0x8c5230, { hojas: 4, montante: .55, marco: 0x5a3420 })
  for (const [s, y] of [[25.15, 1.9], [25.15, 1.5], [30.45, 2.1], [30.45, 1.7]]) e.medidor(s, y); e.caja(27, 27.45, .35, 1.4, 0, .16, 0x9da3a0); e.garaje(28.85, 2.05); e.tubo(26.95, .1, 3, 0x4a4745, .08)
})

// Casa rosada de dos plantas con zócalo de piedra que salva la cuesta.
const rosadaDosCocW = medido(31.2, 36.9, (e) => {
  const rosa = 0xc8b0a9
  e.caja(31.2, 36.95, 5.75, 5.98, -.2, .16, 0x9c6f62); e.caja(31.2, 36.95, 5.45, 5.6, 0, .07, tinte(rosa, 1.07)); e.pano(31.2, 36.9, 3.35, 3.42, tinte(rosa, .82), .016)
  e.zocalo(.62, 0x9c8175, 'piedra', 31.2, 35.2); for (const [a, b] of [[31.5, 32.85], [33.5, 34.95], [35.45, 36.4]]) { e.ventana(a, b, 3.95, 5.05, 0x57382c, { hojas: b - a > 1.2 ? 3 : 2, cuadros: 2, tile: 'cortina' }); e.caja(a - .1, b + .1, 3.84, 3.94, 0, .12, 0xd9b48c) }
  e.puerta(31.45, 32.75, 2.4, 0x6b2f33, { marco: 0x4a2226, y0: .3 }); e.puerta(35.45, 36.3, 2, 0x5c2a2e, { hojas: 1 })
  e.ventana(33.45, 34.85, 1.2, 2.35, 0xcfc4b6, { hojas: 3 }); e.fino(() => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) e.g.ring(e.X(33.6 + i * .28), 1.36 + j * .27, .16, .1, .1, .025, 0x2f2a28, 8) })
  e.caja(34.25, 34.65, .5, .95, 0, .08, 0xb9a89a); e.tubo(36.85, .1, 5.6, 0x8d6a60, .1)
})

// Portón de tablas bajo una cubierta de teja roja, entrada al patio de la
// casa rosada.
const portonTejasCocW = medido(36.9, 39.8, (e) => {
  const rosa = 0xd0b8ab
  e.cara([[36.9, .04, 0], [39.8, .04, 0], [39.8, .04, -7], [36.9, .04, -7]], 0x8d8375); e.caja(36.9, 39.8, 0, 3.4, -7.2, -7, 0xc7a48f)
  for (const [a, b] of [[36.9, 37.15], [39.5, 39.8]]) e.caja(a, b, 0, 2.85, -.35, 0, rosa); e.caja(36.9, 39.8, 2.55, 2.85, -.35, 0, rosa)
  e.caja(37.15, 39.5, .06, 2.55, -.22, -.16, 0x3f2f28); e.en(-.155, (m) => m.fino(() => { for (let s = 37.25; s < 39.5; s += .16) m.caja(s, s + .07, .08, 2.5, 0, .04, 0x54402f) }))
  e.cara([[36.6, 3.62, -1.1], [39.9, 3.62, -1.1], [39.9, 2.98, .75], [36.6, 2.98, .75]], 0x95625d); e.cara([[36.6, 3.62, -1.1], [39.9, 3.62, -1.1], [39.9, 3, -2.4], [36.6, 3, -2.4]], 0x865550)
  e.caja(36.6, 39.9, 2.84, 2.98, .62, .76, 0xe3d3c4); e.fino(() => { for (let s = 36.7; s < 39.9; s += .24) e.cara([[s, 3.65, -1.1], [s + .1, 3.65, -1.1], [s + .1, 3.02, .77], [s, 3.02, .77]], 0x7b4d49) }); e.medidor(37.02, 1.75)
})

// Casa blanca de adobe con cornisa de tabla, ventana de reja menuda y puerta
// de jambas encaladas.
const adobeBlancaCocW = medido(39.8, 50.5, (e) => {
  const muro = 0xd9d6ce, tabla = 0xb99f78
  e.tejado({ tipo: 'chapa', sube: 1, vuelo: .42, color: 0x6f675f, hastial: 0xb7a78f }, 4.72); e.caja(39.8, 50.5, 4.18, 4.6, 0, .26, tabla); e.caja(39.8, 50.5, 4.05, 4.18, 0, .14, tinte(tabla, .8))
  e.zocalo(.3, 0x9a978f, 'cemento', 39.8, 50.5); caido(e, 43.3, .25, 1.2, .3, 0xb29f88); caido(e, 40.1, 4, .35, .5, 0xa8937c); caido(e, 48.9, .6, .8, .35, 0xc3b8a6)
  e.ventana(42.1, 44, 1.25, 2.3, 0x4d3529, { hojas: 3 }); e.fino(() => { for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) e.g.ring(e.X(42.2 + i * .21), 1.36 + j * .21, .15, .08, .08, .02, 0x3a2a24, 6) })
  e.puerta(44.95, 45.75, 2.05, 0x53302b, { hojas: 1 }); e.pano(44.75, 44.92, 1.75, 2.1, 0xc99a3f, .03); e.medidor(45.98, 1.35); e.tubo(46.05, 1.5, 3.05, 0xc9c5ba, .12)
  e.marco(46.95, 47.85, .1, 2.35, .42, 0xf2f1ec, .1); e.caja(46.45, 48.35, 2.78, 2.92, 0, .2, 0xe9e7e0); e.puerta(46.95, 47.85, 2.35, 0x43332c, { hojas: 2 })
  e.caja(44.35, 44.8, .35, .85, 0, .06, 0x8b8a84); e.caja(49.75, 50.2, .25, .85, 0, .06, 0xb4b5b0); e.garabato(40.3, 42.9, .8, 0x7fb2c2)
})

// Casa de fajas de baldosa cobriza, con dos aleros rayados y portón de
// tablas en diagonal.
const baldosaCobreCocW = medido(50.5, 57, (e) => {
  const muro = 0xe3dcd2, cobre = 0xab8268, V = .1
  e.pano(50.5, 57, 3.4, 4.25, cobre, .02, 'azulejos'); e.caja(50.5, 57, 7, 7.3, 0, .1, cobre); e.pano(50.5, 57, .05, .52, cobre, .02, 'azulejos'); e.pano(56.45, 57, .5, 1.05, cobre, .02, 'azulejos')
  e.caja(50.5, 57, 8.5, 8.66, -.24, .08, tinte(muro, .9)); caido(e, 55.6, 7.5, .8, .12, 0xb5a996, .02)
  for (const [a, b] of [[51.4, 53.2], [54.45, 56.4]]) { e.marco(a, b, 4.62, 5.72, .2, cobre, .16, true); e.pano(a, b, 4.62, 5.72, 0x3c2f28, .014); e.ventana(a + .1, b - .1, 4.66, 5.55, 0x55382a, { d: .02, hojas: 3, cuadros: 2 }) }
  aleroRayado(e, 50.55, 52.1, 2.42, 3.1, .8, 0xa44a40, 0xe3ddd4); aleroRayado(e, 52.75, 56.7, 2.42, 3.2, .85, 0xa44a40, 0xe3ddd4)
  e.puerta(50.9, 51.72, 2.25, 0x8a4630, { hojas: 1 }); e.medidor(52.3, 1.75)
  e.pano(53.05, 55.75, .05, 2.2, 0x3a201a, .012); e.pano(53.1, 55.7, .08, 2.15, 0x92492f, .022); e.fino(() => {
    for (const [c, s] of [[53.75, 1], [55.05, -1]]) { for (let k = 0; k < 9; k++) { const y = .15 + k * .22; e.linea(c - .6 * s, y, c + .6 * s, Math.min(2.1, y + .5), .03, 0x5f2c1e, .034) } e.cara([[c, 1.9, .04], [c + .16, 1.5, .04], [c, 1.1, .04], [c - .16, 1.5, .04]], 0xd9d3c6) }
    e.caja(54.37, 54.43, .1, 2.15, .02, .06, 0x5f2c1e); for (const s of [53.5, 55.35]) e.pano(s - .14, s + .14, 1.72, 2.05, 0xeceae4, .05)
  })
  for (const [s, t] of [[53.1, 53.8], [55.5, 56.2]]) e.linea(s, 7.45, t, 8, .05, 0x9a938a, .05)
})

// Casa de adobe con el revoque caído junto a la puerta.
const adobeCaidoCocW = medido(57, 61.2, (e) => {
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .4, color: 0x746c62, hastial: 0xa8937a }, 5.12); e.caja(57, 61.2, 4.35, 5, 0, .24, 0xbba784); e.caja(57, 61.2, 4.2, 4.36, 0, .13, 0x9c8b70); e.pano(57, 59, 3.95, 4.18, 0x8fb0b2, .014)
  e.marco(57.75, 58.7, .1, 2.65, .26, 0xe9e6dc, .09); e.caja(57.4, 59.05, 2.9, 3.02, 0, .16, 0xd9d5c8); e.pano(57.75, 58.7, .1, 2.65, 0x2c2622, .012); e.vano('tablas', 57.85, 58.7, .1, 2.35, 0xa88a5a, { hojas: 1 })
  caido(e, 60.1, .75, .85, .85, 0x8f8069, .02, 15); caido(e, 60.35, 1.35, .5, .3, 0x9d8c73, .024); e.fino(() => { for (let k = 0; k < 16; k++) { const r = e.g.r, s = 59.5 + r() * 1.2, y = .15 + r() * 1.2; e.pano(s, s + .16, y, y + .08, tinte(0x8f8069, .8 + r() * .5), .028) } }); e.garabato(57.1, 57.4, 1.6, 0x9ca0a2)
})

// Casa de revoque de gravilla rosada, con dos ventanas pequeñas y bajante
// quebrada.
const gravillaRosaCocW = medido(61.2, 67.5, (e) => {
  const rosa = 0xbfaca3, blanco = 0xe5e3de
  e.trama(61.2, 67.5, .5, 6.7, rosa, 'estuco', 2.4, 1.6, .01); e.pano(61.2, 67.5, 6.7, 7.75, 0xdcd6d0, .012); e.caja(61.2, 67.5, 6.6, 6.76, 0, .1, blanco); e.caja(61.1, 67.6, 7.72, 7.98, -.2, .18, blanco); e.pano(61.2, 67.5, 4, 4.05, tinte(rosa, .86), .014)
  e.trama(61.2, 67.5, .05, .5, 0xb5b4ae, 'baldosa', 1, .5, .02)
  for (const [a, b] of [[62.6, 63.65], [65.4, 66.45]]) { e.marco(a, b, 4.7, 5.72, .14, blanco, .05, true); e.ventana(a, b, 4.7, 5.72, 0x57352b, { hojas: 2, cuadros: 2 }) }
  e.marco(61.95, 62.65, .1, 2.85, .14, 0xc9d6dc, .05); e.pano(61.95, 62.65, 2.5, 2.85, 0xc5d3da, .02); e.puerta(61.95, 62.65, 2.48, 0x3f2c28, { hojas: 1 }); e.marco(63.95, 65.25, .1, 2.9, .1, blanco, .05); e.puerta(63.95, 65.25, 2.9, 0x482f2a, { montante: .5 })
  e.medidor(63.05, 1.85); e.medidor(63.4, 1.85); e.tubo(61.42, 4.3, 7.6, 0xdbd8d0, .12); e.linea(61.42, 4.3, 61.85, 3.25, .1, 0xdbd8d0, .08); e.linea(61.85, 3.2, 63.2, 3.2, .06, 0xb9a88f, .08); e.tubo(67.35, .5, 7.7, 0xdbd8d0, .1)
  e.fino(() => { for (const k of [-1, 1]) { e.g.ring(e.X(65.62), 2.75, .38 + k * .03, 0, 0, .24, 0x2f4fae, 18); e.texto('tigo', 65.4, 65.84, 2.77, .17, 0xf4f5f8, .42) } e.caja(65.6, 65.64, 2.95, 3.02, 0, .4, 0x6b6e70) }); e.caja(62.95, 63.35, .35, .8, 0, .06, 0x9b9a94)
})

// Casa baja rosada de alero con canaleta.
const rosaBajaCocW = medido(67.5, 72.9, (e) => {
  const rosa = 0xc8afab
  e.caja(67.4, 73, 4.32, 4.5, -.4, .5, 0xa5a9a8); e.cara([[67.4, 4.32, .5], [73, 4.32, .5], [73, 4.2, 0], [67.4, 4.2, 0]], 0x8a6a60); e.cara([[67.4, 4.5, .5], [73, 4.5, .5], [73, 5.25, -4], [67.4, 5.25, -4]], 0x9c9a94)
  e.trama(67.5, 69.4, .1, 2.95, 0xa8888a, 'estuco', 2, 1.4, .012); e.zocalo(.46, 0x5f5464, 'cemento', 67.5, 72.9)
  e.ventana(69.5, 71, 1.42, 2.55, 0xd8d3ca, { hojas: 3 }); e.fino(() => { for (let k = 0; k < 6; k++) { e.linea(69.55 + k * .25, 1.45, 69.75 + k * .25, 2.5, .025, 0xeceae4, .15); e.linea(69.75 + k * .25, 1.45, 69.55 + k * .25, 2.5, .025, 0xeceae4, .15) } })
  e.medidor(71.4, 1.75); e.caja(71.35, 71.75, .6, 1.15, 0, .06, 0xb0b0aa); e.marco(72, 72.72, .15, 2.1, .12, 0xefeee9, .05); e.puerta(72, 72.72, 2.1, 0x55342d, { hojas: 1, y0: .28 }); e.linea(71.9, 4.25, 72.8, 3.75, .1, 0xe4e4df, .12); e.tubo(72.8, .3, 3.75, 0xe4e4df, .14); e.garabato(67.8, 69, 1.3, 0xb99a98)
})

// Muro celeste desvaído sobre gravilla gris, con una sola ventana de reja.
const celesteCocW = medido(72.9, 77.5, (e) => {
  const cielo = 0x9db5bd
  e.pano(72.9, 77.5, 2.7, 5.3, cielo, .012); e.trama(72.9, 77.5, 1.1, 2.7, 0x8f8f89, 'estuco', 2.2, 1.5, .014); e.trama(72.9, 77.5, .05, 1.08, 0xa3a096, 'baldosa', 1.2, 1.05, .02); e.caja(72.8, 77.6, 5.28, 5.46, -.36, .16, 0xa38f74)
  for (const [s, y, a, b, c] of [[75.9, 3.5, .5, .4, 0xa9b2ae], [73.6, 4.4, .5, .35, 0xa5b4b7], [76.8, 4.2, .4, .5, 0xaec3c9], [74.6, 3.2, .7, .25, 0x8facb7]]) caido(e, s, y, a, b, c, .016)
  e.marco(74.95, 76.05, 1.38, 2.2, .1, 0xc4c1b6, .05, true); e.ventana(74.95, 76.05, 1.38, 2.2, 0x6a675f, { hojas: 2, reja: 0xeceae3 }); e.medidor(77.15, 1.9); e.tubo(77.3, 1.1, 5.2, 0x9c9a92, .1)
})

// Casa retranqueada tras una verja blanca de postes azules: arcos de
// ladrillo en las ventanas y planta alta volada hasta la línea.
const verjaAzulCocW = medido(77.5, 83.3, (e) => {
  const muro = 0xcfc0b4, fondo = -2.5, ladrillo = 0x9c4c36, azul = 0x2f62a8
  e.cara([[77.5, .05, 0], [83.3, .05, 0], [83.3, .05, fondo], [77.5, .05, fondo]], 0x9c8a78)
  e.caja(77.5, 83.3, 0, 5.5, -8.5, fondo, muro); e.caja(77.5, 83.3, 5.3, 8.6, -8.5, -.15, 0xd3c6bb); e.caja(77.35, 83.4, 8.55, 8.8, -8.6, .1, 0xb9b8b2)
  for (const s of [77.52, 83.28]) e.caja(s - .02, s + .02, 5.3, 8.55, -8.5, -.2, 0xb4674e)
  e.en(fondo, (m) => { m.pano(77.5, 83.3, .05, 2.75, 0x9c4b38, .02, 'azulejos'); arcoLadrillo(m, 78.4, 79.7, 3.6, 4.55, ladrillo); arcoLadrillo(m, 81.1, 82.6, 3.6, 4.55, ladrillo); m.puerta(79.6, 80.7, 2.5, 0x6d3a28); m.pano(81.2, 82.6, 1, 2.4, 0x2f2a28, .03, 'cristal'); m.caja(77.8, 79.1, .1, 1.5, .1, .16, 0xc07a42) })
  for (const s of [77.7, 80.4, 83.1]) e.cara([[s, 5.3, fondo], [s, 5.3, -.2], [s, 4.75, fondo], [s, 4.75, fondo]], tinte(muro, .85))
  e.en(-.15, (m) => { for (const [a, b] of [[78.55, 79.95], [80.95, 82.45]]) arcoLadrillo(m, a, b, 6.25, 7.5, ladrillo, { marco: 0xe9e6df }) })
  // Verja de barras onduladas entre postes azules rematados en bola.
  for (const y of [.35, 1.6, 2.15]) e.caja(77.55, 83.25, y, y + .06, -.03, .03, 0xe9e8e4)
  e.fino(() => { for (let s = 77.7; s < 83.2; s += .16) e.caja(s, s + .035, .1, 2.15, -.02, .02, 0xeceae6); for (let s = 77.8; s < 83.1; s += .42) e.g.ring(e.X(s), 1.9, .03, .1, .16, .03, 0xeceae6, 10) })
  for (const s of [77.62, 78.35, 80.4, 81.6, 83.18]) { poste(e, s, 0, 2.55, 0, azul, .045); e.caja(s - .13, s + .13, 2.3, 2.36, -.13, .13, azul) } e.pano(79, 79.4, 1.2, 1.75, 0xeceae6, .06)
})

// Local de telefonía en la esquina de Petot: blanco y verde en grandes curvas.
const verdeViva = 0x9ccb88, blancoViva = 0xeceef0, H7 = 6.9
const zocaloViva = (e, a, b) => { e.caja(a, b, 0, .82, 0, .16, 0xa8877c); e.caja(a, b, .8, .9, 0, .2, 0xbb9b90) }
const cubreViva = (e, a, b) => { e.caja(a, b, H7 - .06, H7 + .14, -.3, .14, 0xa89a80) }
const vivaCaroCocW = medido(83.3, 92.4, (e) => {
  e.pano(83.3, 92.4, .05, H7 - .1, blancoViva); cubreViva(e, 83.3, 92.4)
  ola(e, 83.3, 85.2, .05, (s) => s < 84.1 ? 6.6 - (s - 83.3) * 3.1 : 4.1 - (s - 84.1) * 1.1, verdeViva); ola(e, 85.2, 92.4, .05, (s) => 2.55 + Math.max(0, s - 90) * .42 - Math.sin((s - 85.2) * .55) * .12, verdeViva)
  e.base(() => { e.g.ring(e.X(85.1), 2.75, .022, 0, 0, .78, 0xeef0ee, 24); e.g.ring(e.X(85.1), 2.75, .028, 0, 0, .62, 0xa8d29a, 24); e.g.ring(e.X(91.35), 4, .022, 0, 0, .66, 0xa3b4d0, 22) })
  viva(e, 87.1, 89.8, 5.75, 6.5, 0xa9d594, 0xdfe9d6); e.texto('estás vivo', 88.2, 89.8, 5.45, .24, 0x6d7683); e.texto('PUNTO', 90.85, 91.85, 3.98, .24, 0xeef0f4)
  for (const [a, b] of [[84.35, 86.5], [87.75, 90]]) { e.ventana(a, b, 3.95, 5.05, 0x6b4c40, { hojas: 4, cuadros: 2, tile: 'visillo' }); e.caja(a - .1, b + .1, 3.8, 3.92, 0, .15, 0xdfe0dd) }
  e.puerta(85.75, 87, 2.45, 0x4c2f2a, { montante: .4 }); e.puerta(87.8, 90.35, 2.5, 0x4c2f2a, { hojas: 4, montante: .5 }); e.garaje(89.1, 1.75); zocaloViva(e, 90.7, 92.4); e.zocalo(.3, 0x8a7a70, 'cemento', 83.3, 85.6)
  e.caja(84, 84.45, .4, .95, 0, .06, 0x8f8e88); e.garabato(84.2, 85.4, 1.6, 0x23262c); e.garabato(84.6, 85.4, 1.15, 0x2c5a4a); e.tubo(90.55, 3, 6.8, 0xc9cac8, .08)
})
const vivaOchavaCocW = medido(0, 4.5, (e) => {
  e.pano(0, 4.5, .05, H7 - .1, blancoViva); cubreViva(e, 0, 4.5); ola(e, 0, 4.5, .05, (s) => 3.15 + Math.sin(s * .75) * .75, verdeViva); e.pano(0, .5, .05, H7 - .1, 0x8cc177, .016)
  e.fino(() => { for (const [s, y, r] of [[2.5, 3.1, 1.05], [2.5, 3.1, .72]]) e.g.ring(e.X(s), y, .0175, r, r, .07, 0xe4efe0, 26) })
  e.ventana(1.3, 3.45, 4.35, 5.55, 0x3d3b3a, { hojas: 3, tile: 'cristal' }); e.caja(1.2, 3.55, 4.2, 4.32, 0, .14, 0xdfe0dd)
  // Puerta de aluminio con la hoja derecha abierta y pegatinas de la marca.
  e.marco(1.35, 3.15, .12, 2.75, .1, 0xd9dcda, .08); e.pano(1.35, 3.15, .12, 2.75, 0x17181a, .0215); e.pano(1.4, 2.3, .2, 2.7, 0x9fb4b4, .024, 'cristal'); e.caja(2.28, 2.36, .12, 2.75, .02, .08, 0xd9dcda); e.pano(1.38, 3.12, 2.35, 2.72, 0xb9c4c2, .026, 'cristal')
  e.fino(() => { for (const y of [1.85, 1]) { e.g.ring(e.X(1.85), y, .05, 0, 0, .3, y > 1.5 ? 0xb3d334 : 0xe9efe9, 18); e.texto('VIVA', 1.6, 2.1, y, .16, 0x3f6f3a, .056) } e.g.ring(e.X(.72), 2.75, .06, 0, 0, .3, 0x2c4ea6, 20); e.texto('Aquí', .5, .94, 2.88, .1, 0xf1f2f5, .07); e.texto('tigo', .46, .98, 2.7, .2, 0xf1f2f5, .07) })
  e.caja(3.45, 3.95, .95, 2.5, .02, .1, 0x2c3140); e.fino(() => { for (let y = 1.1; y < 2.4; y += .24) e.pano(3.52, 3.88, y, y + .12, [0x5f7fb0, 0xb9b06a, 0x8a4c5c][Math.round(y * 4) % 3], .108) }); zocaloViva(e, .1, 1.1); zocaloViva(e, 3.5, 4.4)
})

// --- Acera norte -------------------------------------------------------------
// Local azul de telefonía y tienda de refrescos en la esquina de Petot.
const azulTigo = 0x1f3f9c, H6 = 5.9
const murosTigoCocW = medido(2.1, 11.9, (e) => {
  e.pano(2.1, 11.9, .05, H6, azulTigo); e.caja(2.1, 11.95, H6 - .05, H6 + .14, -.3, .1, 0x8f8772); e.pano(2.1, 2.6, .05, H6 - .05, 0xe4e4e2, .014); e.zocalo(.28, 0x3a4a86, 'cemento', 2.6, 11.9)
  tigo(e, 7.1, 3.3, .92, { globos: -1 }); e.ventana(7.8, 9.1, 1.8, 2.6, 0x7a5638, { hojas: 3, reja: 0x4a3a2c }); e.marco(7.8, 9.1, 1.8, 2.6, .07, 0x5f4634, .05, true)
  e.base(() => e.g.ring(e.X(10.5), 3.55, .022, 0, 0, .54, 0xcf2a34, 22)); e.fino(() => {
    e.texto('tarifa', 10.2, 10.8, 3.74, .17, 0xf4f5f8); e.texto('rebajada', 10.05, 10.95, 3.52, .2, 0xf4f5f8); e.texto('Habla a', 9.5, 10.15, 2.5, .17, 0xf4f5f8); e.texto('Bs', 9.45, 10.05, 2.1, .46, 0xf4f5f8); e.texto('1', 10.05, 10.55, 2.4, 1.05, 0xf4f5f8)
    ;['después', 'del primer', 'minuto'].forEach((t, i) => e.texto(t, 10.6, 11.6, 2.45 - i * .22, .18, 0xf4f5f8)); e.texto('tigo', 9.95, 10.75, 1.3, .32, 0xf4f5f8)
  })
  for (const [s, y] of [[5.4, 1], [8.6, .7], [3.6, 1.6]]) caido(e, s, y, .5, .12, 0x3a56a8, .02)
})
const cocaOchavaCocW = medido(0, 2.95, (e) => {
  const rojo = 0xbf2a2c
  e.pano(0, 2.95, .05, H6, 0xd6d4cf); e.caja(-.02, 2.97, H6 - .05, H6 + .14, -.3, .1, 0x8f8772); e.pano(0, 2.95, .05, 1.35, rojo, .016); for (const y of [1.6, 1.85]) e.pano(0, 2.95, y, y + .12, rojo, .016)
  e.pano(.85, 2.2, .3, 3.05, 0x2c201c, .02); e.puerta(1, 2.05, 2.95, 0x53332a, { d: .03, y0: .32, hojas: 1 }); e.tijera(.72, 2.35, 3.05, 0x26262a, .3); e.caja(.6, 2.5, .05, .28, 0, .34, 0xa9a49a)
  // Letrero de refrescos con una botella inclinada en silueta.
  e.rotulo(.06, 2.9, 3.35, 4.55, 0xd8232c, [], .22); e.fino(() => { const d = .236; e.g.ring(e.X(.85), 4, d - .004, 0, 0, .52, 0xc01c26, 22); e.texto('Coca-Cola', .16, 1.62, 4.05, .42, 0xf6f3ee, d + .004); e.linea(2.05, 3.5, 2.3, 4.15, .16, 0x3a1a18, d); e.linea(2.3, 4.15, 2.38, 4.38, .08, 0x3a1a18, d); e.linea(2.1, 3.62, 2.2, 3.9, .17, 0xe9e2da, d + .004) })
})

// Edificio crema de cuatro plantas: tres franjas de ventana volada y pretil
// granate.
const cremaVoladaCocW = medido(11.9, 16.9, (e) => {
  const crema = 0xd2bf97, V = .7
  e.caja(11.9, 16.9, 2.75, 11.1, 0, V, crema); e.caja(11.9, 16.95, 11, 12.1, -.3, V + .06, 0x7f2b2a); e.caja(11.85, 12.05, 0, 12, 0, .12, 0x7a2f2a)
  e.en(V, (m) => { for (const y of [3.95, 6.7, 9.4]) { m.ventana(12.15, 16.65, y, y + 1.45, 0xd6d8cc, { hojas: 8, tile: 'cortina' }); m.fino(() => { for (let k = 0; k < 8; k++) if (k % 2) m.pano(12.17 + k * .5625, 12.7 + k * .5625, y + .85, y + .9, 0xd6d8cc, .12) }); m.caja(12.05, 16.75, y - .14, y - .03, 0, .12, tinte(crema, 1.12)); m.caja(11.95, 16.85, y + 1.5, y + 1.6, 0, .08, tinte(crema, .85)) } })
  e.baranda(12.2, 16.8, 12.1, .5, .35, 0xa9aeac)
  e.pano(11.9, 16.9, .05, 2.75, 0xc7b288); e.puerta(12.1, 14.4, 2.35, 0x8e979c, { hojas: 5, montante: .42, marco: 0x5f676b }); e.puerta(14.95, 16.1, 2.3, 0x8e979c, { hojas: 2, montante: .6, marco: 0x5f676b }); e.trama(14.5, 14.9, .05, .9, 0xa08c6e, 'piedra', 1.4, .9); e.trama(16.15, 16.9, .05, .9, 0xa08c6e, 'piedra', 1.4, .9)
  e.cara([[14.55, 2.75, V], [14.75, 2.75, V], [14.75, 2.35, .05], [14.55, 2.35, .05]], tinte(crema, .8)); e.garaje(13.3, 1.85); e.pano(16.25, 16.55, .95, 1.4, 0xb9bcb8, .06)
})

// Casa ocre con zócalo de azulejo verde y letrero de ropa de marca.
const azulejoVerdeCocW = medido(16.9, 30.2, (e) => {
  const muro = 0xd9a464
  e.caja(16.9, 30.2, 3.82, 3.96, 0, .12, 0x7d6a5c); e.caja(16.9, 30.25, 5.22, 5.4, -.3, .14, 0x8d4a38); e.trama(16.9, 30.2, .05, .95, 0x1f6b45, 'azulejos', 2.4, .95, .02); e.pano(16.9, 30.2, .95, 1, 0x8a5648, .02)
  for (const [a, b] of [[18.75, 20.85], [26.35, 27.95]]) { e.marco(a, b, .05, 2.35, .1, cal, .07); e.persiana(a, b, 2.35, 0x7c3a34, .02); e.caja(a - .1, b + .1, 0, .06, 0, .3, 0xb5694c) }
  e.marco(23.1, 24.15, .05, 2.45, .1, cal, .07); e.puerta(23.1, 24.15, 2.45, 0x5a2a28, { montante: .35 }); e.caja(22.45, 23, .15, .85, 0, .08, 0x9aa39a); e.medidor(24.6, 1.6); e.rotulo(24.4, 24.8, 2.15, 2.4, 0xd9d3cc, [], .03); e.medidor(18, 1.4)
  // Cajón luminoso: marcas en recuadros y el nombre en grande.
  e.rotulo(26.25, 28.55, 3, 3.72, 0x2f5f86, [], .5); e.fino(() => { const d = .516; e.pano(26.27, 28.53, 3.56, 3.7, 0x14181e, d); e.texto('DE LAS MEJORES MARCAS DEL MUNDO', 26.3, 28.2, 3.63, .1, 0xe9e7da, d + .006); e.texto('A & J', 27.35, 28.15, 3.28, .34, 0xf2f3f4, d + .004); for (const [a, b, y, t, c, f] of [[26.3, 26.62, 3.42, 'FILA', 0xe9edf2, 0x2a3f86], [26.72, 27.1, 3.42, 'MARVEL', 0xf4eeee, 0xb92a2c], [26.35, 26.68, 3.18, 'Disney', 0x2c3f6a, 0xdfe7ec], [28.2, 28.5, 3.45, 'NIKKO', 0x1d2026, 0xe6e6e2], [28.2, 28.5, 3.2, '', 0, 0xd9d2cc]]) { e.pano(a, b, y - .08, y + .08, f, d + .002); if (t) e.texto(t, a, b, y, .1, c, d + .008) } })
  e.garabato(21.05, 22.2, 1.35, 0x3a2f2a); e.garabato(28.4, 29.8, 1.4, 0x26221f); for (const [s, y, r] of [[17.7, 1.8, .3], [25.3, 4.6, .4], [21.5, 2.9, .5]]) caido(e, s, y, r, .06, 0xe6c08c)
})

// Casa de gravilla salmón con una puerta de tablas.
const gravillaSalmonCocW = medido(30.2, 35.6, (e) => {
  const muro = 0xc39a80
  e.trama(30.2, 35.6, 1.05, 5.5, muro, 'estuco', 2.4, 1.7, .01); e.caja(30.2, 35.6, 3.68, 3.82, 0, .11, 0x7d4a40); e.caja(30.15, 35.7, 5.5, 5.68, -.32, .14, 0x9a5f48); caido(e, 30.7, 5.1, .4, .3, 0xb48d72)
  e.trama(30.2, 35.6, .05, .92, 0x9c7c66, 'piedra', 2, .9, .016); e.caja(30.2, 35.6, .92, 1.06, 0, .07, 0x6f3b36); e.vano('tablas', 32.2, 33.35, .28, 2.72, 0x5b2c26, { hojas: 2, marco: 0x4a2620, ancho: .08 })
  e.medidor(35.3, 1.65); e.fino(() => { e.linea(30.4, 5.2, 35.6, 4.3, .035, 0x22201f, .1); for (const r of [.16, .2]) e.g.ring(e.X(31.1), 4.9, .1, r, r, .02, 0x22201f, 12) })
})

// Casa salmón baja: puerta granate, portón de tablas y puerta de calamina
// turquesa junto al solar.
const salmonBajaCocW = medido(35.6, 43.4, (e) => {
  const muro = 0xcaa58a
  e.pano(35.6, 39.2, 3.55, 4.6, 0xcdb48c); e.caja(35.6, 39.2, 4.55, 4.7, -.3, .12, 0x9c8468); e.cara([[39.2, 4.6, .02], [42, 4.6, .02], [42, 4.95, .02], [39.2, 4.95, .02]], muro); e.caja(39.2, 42, 4.9, 5.04, -.3, .1, 0xa8785c)
  e.pano(35.6, 43.4, 3.5, 3.58, tinte(muro, .85), .016); e.trama(35.6, 41.3, .05, .95, 0x98806c, 'piedra', 2, .9, .016); e.caja(35.6, 41.3, .95, 1.04, 0, .06, 0x74423a)
  e.puerta(35.75, 36.85, 2.6, 0x512829, { hojas: 1, marco: 0x6d3a36 }); e.vano('tablas', 37.8, 40.15, .06, 2, 0x5c2f2a, { hojas: 4, marco: 0x6d3a36, ancho: .1 }); e.medidor(41, 1.95); e.medidor(41, 1.55); e.medidor(37.25, 1.55)
  e.pano(41.55, 42.75, .3, 2.95, 0x3a3230, .012); e.pano(41.62, 42.68, .5, 2.7, 0x3f8a86, .024, 'metal'); e.caja(41.5, 42.8, .1, .48, 0, .14, 0xa9998a)
  for (const [s, y, a, b, c] of [[39.7, 2.5, .28, .3, 0x9db3a4], [40.3, 2.35, .3, .26, 0xb9ab98], [42.95, 1.9, .3, .4, 0xa07f66], [43, .7, .4, .5, 0x9a7a62], [41, 3.15, .5, .12, 0xb98a6c]]) caido(e, s, y, a, b, c)
})

// Portada roja del solar, con hoja de tablillas.
const portadaRojaCocW = medido(43.4, 45, (e) => {
  const rojo = 0xb0382f
  e.caja(43.4, 45, 0, 2.65, -.3, 0, rojo); e.caja(43.35, 45.05, 2.62, 2.74, -.36, .08, 0x8f7f6c); e.cara([[43.4, .04, 0], [45, .04, 0], [45, .04, -8], [43.4, .04, -8]], 0x8d7f6c); e.caja(43.4, 45, 0, 2.4, -8.2, -8, 0xa8846a)
  e.marco(43.95, 44.75, .25, 2.4, .07, 0xd6cfc4, .05); e.pano(43.95, 44.75, .25, 2.4, 0x4a2a22, .02); e.fino(() => { for (let y = .32; y < 2.36; y += .13) e.caja(43.97, 44.73, y, y + .08, .02, .05, 0x63382c) }); e.caja(43.85, 44.85, .05, .25, 0, .22, 0x9a958c); e.caja(43.5, 43.82, .5, 1, 0, .06, 0xc9c0a8)
})

// Dos cuerpos beige: el de la derecha vuela sobre la puerta.
const cuerposBeigeCocW = medido(45, 55.6, (e) => {
  const beige = 0xb8a27f, V = .85
  e.caja(45, 47.95, 5.78, 5.94, -.3, .08, 0x9c8a6c); e.caja(47.95, 55.3, 3.05, 6.95, -6.5, V, 0xc3ae8a); e.caja(47.85, 55.4, 6.9, 7.08, -6.6, V + .1, 0x9a8867); e.pano(45, 55.6, .05, 1.1, tinte(beige, .86), .012); e.pano(45, 47.9, 2.98, 3.03, tinte(beige, .8), .016)
  e.ventana(45.65, 47.35, 4.1, 4.95, 0x4a4038, { hojas: 3, tile: 'cortina' }); e.pano(45.7, 47.3, 4.14, 4.91, 0x3f6f9c, .05, 'cortina'); e.caja(45.55, 47.45, 3.98, 4.08, 0, .13, 0xcfc0a0)
  e.en(V, (m) => { m.ventana(49, 51.6, 4.55, 5.5, 0x4a2f28, { hojas: 5, tile: 'cortina' }); m.pano(49.05, 51.55, 4.6, 5.45, 0xa84a6a, .05, 'cortina'); m.ventana(52.3, 54.3, 4.55, 5.5, 0x4a2f28, { hojas: 5, tile: 'cortina' }); for (const [a, b] of [[48.9, 51.7], [52.2, 54.4]]) m.caja(a, b, 4.42, 4.52, 0, .13, 0xd3c4a4) })
  for (const [a, b] of [[45.85, 47.05], [52.95, 54.25]]) { e.ventana(a, b, 1.5, 2.4, 0x4d3328, { hojas: 3 }); e.fino(() => { for (let s = a; s <= b + .01; s += .15) e.caja(s - .01, s + .01, 1.4, 2.5, .13, .15, 0x57382c); for (const y of [1.55, 1.95, 2.35]) e.caja(a - .06, b + .06, y - .012, y + .012, .13, .155, 0x57382c) }) }
  e.puerta(48.2, 49.05, 2.5, 0x5b3527, { hojas: 1, montante: .35, y0: .3 }); e.caja(48.1, 49.2, .05, .28, 0, .3, 0xa9a194); e.caja(51.3, 51.7, .7, 1.05, 0, .05, 0xc4bca8)
  e.garabato(45.2, 46.1, 1, 0x2f4f8a); e.garabato(46.3, 47.5, 1.25, 0x2f7a4a); e.tubo(55.4, 0, 3, 0x9a9080, .1)
})

// Dos puertas bajas entre medianeras, una con portada de piedra rosada.
const puertas1068CocW = medido(55.6, 57.2, (e) => {
  e.caja(55.6, 56.55, 0, 2.7, -.3, 0, 0xa86a66); e.caja(56.55, 57.2, 0, 2.65, -.3, -.04, 0xa8977c); e.caja(55.55, 56.6, 2.66, 2.8, -.34, .08, 0x9a8f80); e.trama(55.62, 56.53, .05, 2.65, 0xa36864, 'piedra', 1.2, .8, .008)
  e.caja(55.6, 57.2, 0, 3.6, -9, -8.8, 0x9a7a60); e.cara([[55.6, .04, 0], [57.2, .04, 0], [57.2, .04, -8.8], [55.6, .04, -8.8]], 0x857866); e.pano(55.75, 56.42, .1, 2.2, 0x1d1816, .016); e.puerta(55.75, 56.12, 2.2, 0x7a3a32, { hojas: 1 }); e.texto('1068', 55.78, 56.1, 2, .12, 0xe9e4da, .05); e.puerta(56.62, 57.14, 2.15, 0x3f241f, { hojas: 1, d: .0 })
})

// Casa parda de adobe con pretil, puerta granate y sobrecimiento de piedra.
const adobePardoCocW = medido(57.2, 66, (e) => {
  const muro = 0xa5957c
  e.caja(57.2, 66, 5.42, 5.58, -.34, .1, 0x8c7a62); e.caja(57.2, 66, 4.62, 4.78, 0, .09, tinte(muro, .88)); e.trama(57.2, 66, .05, .92, 0x857a6a, 'piedra', 2.1, 1, .02); e.pano(57.2, 66, .92, .97, 0xd9d5c8, .022)
  e.marco(60.5, 61.35, .15, 2.62, .16, 0xb5a58a, .05); e.puerta(60.5, 61.35, 2.62, 0x69302b, { hojas: 1 }); e.marco(62.65, 63.75, 1.5, 2.72, .14, 0xc0af92, .06, true); e.ventana(62.65, 63.75, 1.5, 2.72, 0x7c5a3c, { hojas: 2, reja: 0x8a6240 })
  for (const [s, y, a, b, c] of [[64.6, 5, .7, .28, 0xa8664a], [58.6, 3.4, .8, .7, 0x9a8a72], [57.5, 1.5, .28, .9, 0xc3bcae], [63.2, 3.9, .8, .5, 0xafa088], [59.4, 1.9, .6, .5, 0xb0a18a]]) caido(e, s, y, a, b, c, .014)
  e.garabato(64.2, 65.4, 1.35, 0xc9cfd0); e.garabato(59, 60, 1.6, 0x8d9aa0); e.caja(57.9, 58.4, .35, .9, 0, .08, 0xb4ab98); e.medidor(64.9, 4.95)
})

// Casa amarilla n.º 1046, de puerta desgastada y recercado granate.
const amarilla1046CocW = medido(66, 72, (e) => {
  const muro = 0xd6be82
  e.tejado({ tipo: 'chapa', sube: 1, vuelo: .38, color: 0x4f4742, hastial: 0xa58f6c }, 4.32); e.caja(66, 72, 3.98, 4.2, 0, .2, 0x6b4a34); e.fino(() => { for (let s = 66.1; s < 72; s += .2) e.caja(s, s + .1, 3.86, 3.98, 0, .16, 0x5a3c2a) })
  e.trama(66, 72, .05, .6, 0x9a7f66, 'piedra', 2, .7, .016); caido(e, 66.55, 1.35, .5, .85, 0x8d7350, .02, 13); e.linea(67.3, 3.9, 67, 2.4, .02, 0x9a8456, .02)
  e.marco(68.3, 69.4, .1, 2.75, .27, 0x7b3a34, .1); e.puerta(68.3, 69.4, 2.75, 0xb0a48e, { montante: .4, marco: 0x5a4636 }); caido(e, 68.7, 1, .3, .5, 0x7a5f48, .045); caido(e, 69.1, 1.7, .2, .35, 0xd3cbbb, .046); e.texto('1046', 68.5, 69.2, 2.89, .17, 0xe9e4d6, .11)
  e.garabato(70, 71.7, 1.35, 0x5f6a72); e.garabato(70.2, 71.5, 1, 0x5f6a72); e.pano(67.95, 68, 1.75, 1.9, 0xe9e7df, .03)
})

// Casona crema del 1025: puerta de arco granate, portada de piedra con
// guardapolvo y una ventana alta de reja metida en su derrame.
const casona1025CocW = medido(72, 81.2, (e) => {
  const muro = 0xdcceb0
  e.tejado({ tipo: 'chapa', sube: 1, vuelo: .36, color: 0x5a4a44, hastial: 0xb5a488 }, 4.55); e.caja(72, 81.2, 4.22, 4.42, 0, .18, 0x6b4438); e.trama(72, 81.2, .05, .62, 0xa09280, 'piedra', 2, .7, .016); bloques(e, 77.4, 81.2, .05, .5, 0x9a9286, 0xdedad0, .22, .42, .02)
  e.pano(73.95, 74.1, .1, 4.2, 0x9c6a5c, .02); e.arco(72.55, 73.55, .1, 3.2, { rim: .22, marco: 0x7b3f38, reja: null }); e.pano(72.55, 73.55, 2.3, 3.1, 0xc9b896, .05); e.puerta(72.6, 73.5, 2.3, 0x9aa09a, { hojas: 1, marco: 0x7b3f38, d: .04 })
  e.medidor(74.3, 1.95); e.medidor(75, 1.85); e.tubo(75.1, 2.05, 4.2, 0xb9ab90, .06); e.caja(74.55, 74.95, .35, 1, 0, .06, 0x5a5148)
  e.marco(75.7, 76.65, .1, 2.6, .24, 0xd3cfc4, .1); e.caja(75.35, 77, 2.84, 3, 0, .22, 0xd9d5ca); e.caja(75.42, 76.93, 2.62, 2.84, 0, .12, 0xcfcabd); e.puerta(75.7, 76.65, 2.55, 0x7d3f2c, { hojas: 2 }); e.numero(76.18, 2.73, '1025', .13)
  e.pano(78.75, 80.1, .85, 3.05, 0xeadfc6, .014); e.ventana(78.88, 79.97, .95, 2.95, 0x6a3a30, { hojas: 2, cuadros: 3, reja: 0x4a2c26 })
  e.garabato(74.2, 75.3, 1.3, 0x5a6068); e.garabato(80.2, 81.1, 1, 0x8fa0ac); caido(e, 77.8, 3.7, .6, .2, 0xcdbd9c); e.linea(78.1, 4.2, 78.2, 2.9, .02, 0x8f8066, .02)
})

// Edificio de tres plantas con entrepaños de ladrillo entre marcos crema.
const ladrilloMarcosCocW = medido(81.2, 89, (e) => {
  const V = .42, marcoC = 0xd0c4aa, rojo = 0x7d4c40, teja = 0xf0c0a8, vanos = [[81.65, 85.1], [85.75, 88.65]]
  e.caja(81.2, 89, 3.3, 9.35, 0, V, rojo); for (const y of [3.18, 6.25, 9.3]) e.caja(81.2, 89, y, y + .2, 0, V + .3, marcoC)
  for (const [a, b] of vanos) for (const s of [a - .14, b]) e.caja(s, s + .14, 3.38, 9.3, V, V + .26, marcoC)
  e.en(V, (m) => { for (const y of [3.38, 6.45]) for (const [a, b] of vanos) { m.trama(a + .12, b - .12, y + .12, y + 1.05, teja, 'ladrillo', 1.7, 1.2, .012); m.caja(a, b, y + 1.16, y + 1.27, 0, .22, marcoC); m.ventana(a + .02, b - .02, y + 1.3, y + 2.75, 0x6a3a32, { hojas: 6, cuadros: 1, tile: 'cortina' }); m.fino(() => { for (let k = 0; k < 6; k += 2) { const w = (b - a) / 6; m.pano(a + k * w + .06, a + (k + 1) * w - .03, y + 2.3, y + 2.36, 0x6a3a32, .12) } }) } })
  e.trama(81.2, 89, .05, 3.18, 0xa08a78, 'estuco', 2.2, 1.6, .012); e.puerta(81.75, 83.55, 2.5, 0x5a2e28, { hojas: 3, montante: .3 }); e.caja(83.75, 83.98, 2.6, 2.75, 0, .04, 0x3a3630)
  e.ventana(84.15, 86.1, 1.1, 2.55, 0x4a2c26, { hojas: 3 }); e.fino(() => { for (let i = 0; i < 9; i++) for (const k of [-1, 1]) e.linea(84.2 + i * .21, k > 0 ? 1.15 : 2.5, Math.min(86.08, 84.2 + i * .21 + .5), k > 0 ? 2.5 : 1.15, .018, 0x2b2422, .15) })
  e.caja(86.35, 86.85, 2.35, 3, 0, .3, 0x8f8a80); e.puerta(86.95, 88.8, 2.5, 0x5a2e28, { hojas: 4, montante: .3 })
})

export const fachadasCaroCocW = {
  casona1025CocW, ladrilloMarcosCocW,
  rejasVerdesCocW, rejasOchavaCocW, galeriaBlancaCocW, pilastrasSalmonCocW, rosadaDosCocW, portonTejasCocW, adobeBlancaCocW, baldosaCobreCocW, adobeCaidoCocW,
  gravillaRosaCocW, rosaBajaCocW, celesteCocW, verjaAzulCocW, vivaCaroCocW, vivaOchavaCocW,
  murosTigoCocW, cocaOchavaCocW, cremaVoladaCocW, azulejoVerdeCocW, gravillaSalmonCocW, salmonBajaCocW, portadaRojaCocW, cuerposBeigeCocW, puertas1068CocW, adobePardoCocW, amarilla1046CocW,
}
