import {
  afiches, barrotes, cal, desconchado, doble, hiladas, medido, pintadas, plancha, poste, tapia, tinte, ventanaMarco,
} from './piezasAyuW'
import { colgada } from './piezasPlataMercado'

// Junín entre Petot y Camacho, acera norte: s=0 en Petot, s=91,53 en Camacho.

// Esquina roja de teja con cornisa de escocia.
const rojoComibol = 0xa8352e, escocia = 0xdccbaa
const escociaTeja = (e, a, b) => {
  e.caja(a, b, 3.35, 3.5, 0, .06, tinte(escocia, .94)); e.cara([[a, 3.5, .02], [b, 3.5, .02], [b, 3.85, .16], [a, 3.85, .16]], escocia); e.cara([[a, 3.85, .16], [b, 3.85, .16], [b, 4.08, .42], [a, 4.08, .42]], tinte(escocia, .97))
}
const comibolAyuW = medido(1.4, 6.1, (e) => {
  e.trama(1.4, 6.1, .04, 3.4, rojoComibol, 'estuco', 2.4, 2.4, .006); escociaTeja(e, 1.4, 6.1); e.tejado({ tipo: 'teja', sube: .7, vuelo: .5, color: 0xa08672, fondo: 5.5, agua: 'izq' }, 4.12)
  e.pano(3.55, 5.05, 1.75, 3.2, 0x3f3d3a, .02); e.pano(3.6, 5, 2.92, 3.15, 0xdcd8cc, .03); e.texto('COMIBOL ORURO', 3.62, 4.98, 3.03, .16, 0x2c2c30, .036); afiches(e, 3.62, 4.98, 1.8, 2.9, 6, 4, .034, [0xe9e4e0, 0xd9a0a0, 0xe4cfd0, 0xc9cbd9])
  desconchado(e, 1.5, 6, .2, 1.1, [0x8d8076, 0xb99a8c, 0x9b2f2a], 14); desconchado(e, 5.6, 6.1, 2.6, 3.4, [0xb36a52, 0x9a948a], 6)
})
export const comibolOchavaAyuW = medido(0, 1.98, (e) => {
  e.trama(0, 1.98, .04, 3.4, rojoComibol, 'estuco', 2.4, 2.4, .006); escociaTeja(e, 0, 1.98); e.caja(-.1, 2.08, 4.06, 4.2, -.2, .5, 0xa08672); e.ventana(.6, 1.4, 1.2, 2.35, 0x5a3a30, { hojas: 1, tile: 'cristal', reja: 0x4a2f28 }); desconchado(e, .1, 1.9, .2, 1, [0x8d8076, 0xb99a8c], 7)
  e.cara([[-.15, 4.12, .5], [2.13, 4.12, .5], [1.5, 4.8, -1.6], [.5, 4.8, -1.6]], 0xa08672)
})

// Sede de la asociación de rentistas: bajo naranja de juntas crema y dos
// plantas voladas de color crema con juntas naranjas.
const asociacionAyuW = medido(6.1, 20.4, (e) => {
  const naranja = 0xc8663f, crema = 0xe4dcc0, junta = 0xb5573a, v = .95, c1 = 15.6, H = 10.7, rojo = 0x9c3a2c
  e.pano(6.1, 20.4, .04, H, naranja, .006); e.fino(() => { for (let y = .45; y < 10.6; y += .46) e.pano(y < 3.1 ? 6.1 : c1, 20.4, y - .018, y + .018, 0xe9d3a4, .014) })
  for (const s of [7.7, 10.4, 12.6, 15.4]) e.caja(s - .3, s + .3, 0, 3.05, 0, .07, naranja)
  for (const [a, b] of [[8.1, 10.1], [13, 15]]) { e.persiana(a, b, 3, 0x6d4a40, .2); e.caja(a, b, 0, .2, 0, .12, 0x9a9388) }
  e.pano(6.6, 7.3, .1, 2.15, 0xb0aca2, .04); afiches(e, 6.7, 7.2, 1.2, 2.05, 1, 2, .05); e.medidor(15.85, 1.9)
  // Cuerpo volado.
  e.caja(6.1, c1, 3.05, H, 0, v, crema); e.caja(6, c1 + .05, H - .02, H + .2, -.3, v + .12, 0x9a4a3a); e.caja(6.1, c1, 3, 3.08, 0, v - .02, 0xb9b3a4)
  e.en(v, (m) => {
    for (const y of [3.75, 4.75, 5.75, 6.75, 7.7, 8.7, 9.7]) m.pano(6.1, c1, y - .03, y + .03, junta, .012); m.pano(10.4, 10.45, 6.75, H, junta, .012)
    for (const [y, vanos] of [[4.55, [[7.6, 10.5, 5], [13.35, 15.35, 4]]], [8.2, [[7.7, 9.9, 4], [13.3, 15.2, 4]]]]) for (const [a, b, n] of vanos) { m.ventana(a, b, y, y + 1.5, rojo, { hojas: n, tile: 'cortina' }); m.caja(a - .12, b + .12, y - .16, y, 0, .2, 0xc9694a) }
    m.fino(() => { for (const [k, c] of [[0, 0xc8364a], [1, 0xe3c33a], [2, 0x3f9a5a], [3, 0x9a5aa8]]) m.pano(13.5 + k * .42, 13.86 + k * .42, 4.95, 5.9, c, .062) })
    // Lona de la asociación.
    m.rotulo(10.75, 13.15, 4.3, 6.1, 0xdfe5ea, [], .05); m.pano(10.75, 13.15, 5.45, 6.1, 0x2c5aa0, .056); m.texto('ASOCIACIÓN DE', 11.25, 13.1, 5.94, .22, 0xf0d9d6, .064); m.texto('RENTISTAS MINEROS', 11.25, 13.1, 5.66, .22, 0xf0d9d6, .064)
    m.fino(() => { m.g.arch(m.X(11), 5.72, .068, .15, .16, .01, 0xa8352e, 0xa8352e, 12, 0); m.pano(10.8, 11.22, 5.68, 5.74, 0x4a2a26, .07); for (const [a, b, y, c] of [[11, 12.9, 5.32, 0x3f8a5a], [11.2, 12.7, 5.12, 0x2c4a8a], [11.7, 12.9, 4.6, 0xa9b3b9]]) m.pano(a, b, y - .03, y + .03, c, .062); m.pano(10.95, 11.3, 4.4, 5, 0xb5604a, .062); m.g.ring(m.X(11.12), 5.08, .064, 0, 0, .09, 0xe0c39a, 10); m.pano(11.5, 13.1, 4.34, 4.52, 0x9aa7ab, .062) })
  })
  e.derecha(c1, 0, v, (m) => { m.pano(0, v, 3.05, H, tinte(crema, .92), .006); for (const y of [3.75, 4.75, 5.75, 6.75, 7.7, 8.7, 9.7]) m.pano(0, v, y - .03, y + .03, junta, .012) })
  e.tubo(6.18, 3, H, 0x8a2f2c, v + .12); e.tubo(c1 - .1, 3.1, H, 0xc9c6bb, v + .1)
  // Cuerpo derecho: puerta blanca, dos ventanas y paño de baldosa rosa.
  e.puerta(16.4, 17.4, 3, 0xdfe4e6, { y0: .4, montante: .5, marco: 0xc3c9cb, paneles: 0xcdd3d5 }); e.caja(16.2, 17.6, 0, .4, 0, .3, 0x9a9388); barrotes(e, 16.4, 17.4, 2.5, 3, 0xe9ebea, .1, .2)
  for (const y of [4.9, 8.4]) { e.ventana(15.85, 17.3, y, y + 1.2, cal, { hojas: 3, tile: 'cristal' }); e.caja(15.75, 17.4, y - .14, y, 0, .14, 0xefe9dc) }
  e.pano(17.6, 20.2, 4.2, 9.7, 0xc06a72, .02); hiladas(e, 17.6, 20.2, 4.2, 9.7, .42, .43, 0xe6d3b0, { traba: 1, grosor: .03, d: .026 }); e.caja(20.18, 20.4, 0, H, -.1, .12, 0x8a2f2c); e.caja(c1, 20.4, H - .02, H + .16, -.3, .2, 0x8a2f2c)
  pintadas(e, [[11.2, 12.3, 1.2, 0xb0403a], [19, 19.9, 1.9, 0x33302e]])
  e.derecha(20.4, 8, 0, (m) => m.trama(0, 8, 4, H, 0xe0a58c, 'ladrillo', 1.6, 1.1))
})

// Instituto Nacional de Estadística: azulejo azul y blanco y portón en espiga.
const ineAyuW = medido(20.4, 30.6, (e) => {
  const blanco = 0xe6e7e2, azul = 0x6f8da3, rojo = 0x8d2b30, H = 4.2
  e.pano(20.4, 30.6, 2.85, H, blanco, .006); e.pano(20.4, 30.6, .4, 2.7, azul, .006); e.pano(20.4, 30.6, 2.68, 2.88, rojo, .02); e.pano(20.4, 30.6, .04, .42, rojo, .02); e.pano(20.4, 30.6, .95, 1.1, blanco, .012); hiladas(e, 20.4, 30.6, .42, 2.68, .3, .32, 0xb9c9d2, { traba: 1, grosor: .02 }); hiladas(e, 20.4, 30.6, 2.88, H, .33, .5, 0xcfd0ca, { traba: 1, grosor: .014 })
  for (const s of [20.4, 30.2]) e.pano(s, s + .4, .42, 2.68, blanco, .016); e.caja(20.4, 30.6, H - .1, H + .08, -.3, .38, 0x9a2f34); e.tubo(30.45, .1, H, 0x9a2f34, .16)
  // Portón de tablillas en espiga.
  e.pano(21.1, 24.05, .05, 2.72, 0x5a3a24, .02); e.pano(21.2, 23.95, .08, 2.66, 0xa9713c, .03); e.fino(() => { for (const [m, k] of [[21.9, .68], [23.26, .68]]) for (let i = 0; i < 9; i++) for (const q of [-1, 1]) { const y = .1 + i * .29; e.cara([[m, y + .24, .036], [m + q * k, y - .1 < .08 ? .08 : y - .1, .036], [m + q * k, y + .02, .036], [m, y + .36 > 2.66 ? 2.66 : y + .36, .036]], i % 2 ? 0x8a5628 : 0xb98148); e.cara([[m, y + .36 > 2.66 ? 2.66 : y + .36, .036], [m + q * k, y + .02, .036], [m + q * k, y - .1 < .08 ? .08 : y - .1, .036], [m, y + .24, .036]], i % 2 ? 0x8a5628 : 0xb98148) } e.pano(22.56, 22.6, .08, 2.66, 0x4a2f1e, .04); for (const s of [21.7, 23.35]) e.pano(s, s + .22, 1.9, 2.18, 0xf0eeea, .045) })
  e.caja(24.2, 26.1, 0, .16, 0, .55, rojo); e.caja(24.3, 25.5, .16, .32, 0, .3, rojo); e.puerta(24.4, 25.35, 2.75, 0xc9a878, { y0: .32, marco: 0x4a3a30, tile: 'cristal' })
  ventanaMarco(e, 27.75, 29.6, 1.15, 2.62, 0x8d2b30, blanco, { hojas: 3, tile: 'visillo', reja: 0x7a262b }); e.caja(27.6, 29.75, 1, 1.13, 0, .16, rojo)
  e.caja(23.45, 27.6, 2.9, 3.92, 0, .22, 0x9ba0a2); e.pano(23.5, 27.55, 2.94, 3.88, 0xf1f2f0, .226); e.fino(() => { const x = e.X(24.02); e.g.ring(x, 3.45, .234, 0, 0, .3, 0xb5343c, 22); e.g.quad([x - .24, 3.24, .24], [x + .24, 3.24, .24], [x, 3.62, .24], [x, 3.62, .24], 0x3a3f78) }); e.texto('INE', 24.7, 26.7, 3.62, .42, 0x43407c, .24); e.texto('Instituto Nacional de Estadística', 24.45, 27.4, 3.25, .19, 0x43407c, .24); e.texto('ORURO', 25.4, 26.6, 3.05, .13, 0x43407c, .24)
  e.medidor(20.85, 2.1); e.caja(25.3, 25.85, H, H + .75, -2.6, -2.1, 0xb5694c)
})

// Casa larga de calamina con el letrero pintado de Defensa Pública.
const defensaPublicaAyuW = medido(30.6, 47.6, (e) => {
  const crema = 0xdccdae, pardo = 0x9a8a78, H = 4
  e.trama(30.6, 43.6, .7, H, crema, 'estuco', 2.8, 2.8, .006); e.trama(43.6, 47.6, .7, H, pardo, 'estuco', 2.8, 2.8, .006); e.zocalo(.75, 0x9b958c, 'cemento'); e.tejado({ tipo: 'onda', sube: .75, vuelo: .3, color: 0x8d8378, hastial: 0xc4b392 }, H + .1)
  for (const [a, b, m] of [[31.8, 33.6, 0xd2c3a4], [40.6, 42.45, 0xe6dcc4]]) { ventanaMarco(e, a, b, 1.25, 2.75, 0x5a2f28, m, { hojas: 4, tile: 'oficina', reja: 0x43302a }); e.caja(a - .1, b + .1, 1.1, 1.22, 0, .14, 0xb9aa8c) }
  ventanaMarco(e, 44.5, 46.15, 1.6, 2.9, 0x5a2f28, 0xe0d6bf, { hojas: 3, tile: 'cortina', reja: 0x43302a, t: .18 })
  e.pano(36, 38.35, .1, 2.72, 0x4a2f28, .014); e.puerta(36.55, 37.9, 2.7, 0x6b3a30, { hojas: 2, y0: .2 }); for (const [a, b] of [[36, 36.5], [37.95, 38.35]]) e.en(.06, (m) => m.tijera(a, b, 2.7, 0x3a3a3a)); e.caja(36, 38.35, 0, .16, 0, .22, 0x9b958c)
  e.pano(36, 38.4, 2.95, 3.92, 0xe4e2da, .02); e.marco(36, 38.4, 2.95, 3.92, .03, 0x2f3134, .024, true)
  for (const [t, y, h] of [['MINISTERIO DE JUSTICIA', 3.78, .17], ['SERVICIO NACIONAL DE', 3.55, .17], ['DEFENSA PÚBLICA', 3.31, .19], ['ORURO    BOLIVIA', 3.08, .13]]) e.texto(t, 36.05, 38.35, y, h, 0x26282c, .03); e.texto('1030', 36.9, 37.5, 2.84, .13, 0x26282c, .03)
  e.pano(34.7, 35.6, 2.1, 2.3, 0xd99a3a, .02); e.pano(35.1, 35.5, 1.86, 2.08, 0xd99a3a, .02); desconchado(e, 31, 43.4, .8, 3.8, [0xcdbd9c, 0xe4d8bd, 0xc3b28f], 24); desconchado(e, 30.9, 35.8, .8, 1.2, [0xb9b2a4], 6); desconchado(e, 43.7, 47.4, .8, 3.8, [0x8d7d6c, 0xa89986], 14)
  pintadas(e, [[34.1, 35.6, 1.6, 0x33323a], [39.4, 40.2, 1.6, 0xd0a28e]]); e.caja(31, 31.3, H + .4, H + 1.35, -2.4, -2.1, 0xa8604a)
})

// SENASIR: zócalo azul, arcos rebajados almohadillados y verja blanca.
const senasirAyuW = medido(47.6, 56.8, (e) => {
  const crema = 0xe3d9bc, azul = 0x2a3f7c, H = 4.5
  e.trama(47.6, 56.8, 1.4, H, crema, 'estuco', 2.8, 2.8, .006); e.pano(47.6, 56.8, .04, 1.42, azul, .02); e.tejado({ tipo: 'onda', sube: .5, vuelo: .35, color: 0x8b867d, hastial: 0xd0c3a2 }, H + .1); e.caja(47.6, 56.8, H - .28, H, 0, .1, 0xd6caa9)
  for (const [a, b] of [[51.75, 52.65], [54.95, 55.9]]) {
    e.arco(a, b, 1.5, 3.12, { arranque: 2.95, rim: .1, marco: 0xd9cda9, reja: null, tile: 'cristal', d: .07 }); e.ventana(a + .04, b - .04, 1.52, 3, azul, { hojas: 2, cuadros: 2, tile: 'cristal', reja: 0x24386c })
    // Dovelas almohadilladas en jambas y arco.
    e.base(() => { for (let k = 0; k < 4; k++) for (const [p, q] of [[a - .55 - (k % 2) * .12, a - .1], [b + .1, b + .55 + (k % 2) * .12]]) e.caja(p, q, 1.5 + k * .4, 1.85 + k * .4, 0, .07, 0xebe2c8) }); e.fino(() => { const m = (a + b) / 2, x = e.X(m), R = (b - a) / 2 + .12; for (let k = 0; k < 7; k++) { const t0 = Math.PI * (k + .08) / 7, t1 = Math.PI * (k + .92) / 7, p = (t, r, h) => [x + Math.cos(t) * (R + r), 3 + Math.sin(t) * h, .075]; e.g.quad(p(t1, 0, .22), p(t0, 0, .22), p(t0, .34, .62), p(t1, .34, .62), 0xebe2c8) } })
  }
  for (const s of [51, 53.55, 56.45]) for (let k = 0; k < 7; k++) e.caja(s + (k % 2) * .06, s + .55 - (k % 2) * .06, 1.45 + k * .39, 1.79 + k * .39, 0, .08, 0xebe2c8)
  // Zaguán con puerta azul y verja de dibujo geométrico.
  e.pano(47.75, 49.4, .1, 2.45, 0x2c2a30, .024); e.puerta(48.2, 49.1, 2.4, 0x33488a, { marco: 0x24386c }); e.pano(49.5, 50.8, .06, 2.4, 0x3a3836, .024)
  e.marco(49.52, 50.78, .1, 2.36, .04, 0xf0f0ec, .16, true); e.fino(() => { e.en(.14, (m) => { m.fino(() => { for (const s of [49.95, 50.36]) m.pano(s - .02, s + .02, .1, 2.36, 0xf0f0ec, .01); for (let k = 0; k < 6; k++) { const y = .12 + k * .375; m.linea(49.52, y, 50.15, y + .19, .035, 0xf0f0ec, .012); m.linea(50.15, y + .19, 50.78, y, .035, 0xf0f0ec, .012); m.linea(49.52, y + .375, 50.15, y + .19, .035, 0xf0f0ec, .012); m.linea(50.15, y + .19, 50.78, y + .375, .035, 0xf0f0ec, .012) } }) }) })
  e.banderola(48.5, 3, 4.05, .1, 1.45, 0xd9e2ea, [['SENASIR', .34, 0x2f5688, .22], ['ADMINISTRACIÓN REGIONAL', .1, 0x3a4a5c, -.14], ['ORURO', .13, 0x3a4a5c, -.34]]); e.medidor(51.05, 1.6)
  desconchado(e, 48, 56.6, 3.3, 4.2, [0xd3c7a4, 0xece4cc], 14); desconchado(e, 51, 56.6, .2, 1.3, [0x35498a, 0x233670], 12, .026)
})

// Ministerio Público: baldosa crema de juntas pardas y zócalo de mosaico.
const ministerioPublicoAyuW = medido(56.8, 73.8, (e) => {
  const crema = 0xddd2b8, H = 4.9
  e.pano(56.8, 73.8, 1.1, 4.25, crema, .006); e.trama(56.8, 73.8, .04, 1.12, 0xb59a84, 'cemento', .7, .7, .014); e.fino(() => { for (let k = 0; k < 320; k++) { const r = e.g.r, s = 56.85 + r() * 16.8, y = .08 + r() * .94; e.pano(s, s + .1, y, y + .07, [0x9c7f69, 0xc9b19b, 0x8a6e5a][k % 3], .02) } })
  e.fino(() => { for (const y of [1.6, 2.12, 2.65, 3.17, 3.7]) e.pano(56.8, 73.8, y - .02, y + .02, 0x8d6f58, .016); for (let s = 57.3; s < 73.7; s += .52) e.pano(s - .006, s + .006, 1.12, 4.25, 0xc4b79b, .012) }); e.pano(56.8, 73.8, 1.1, 1.18, 0xc9bda2, .02)
  for (const [y, v] of [[4.25, .06], [4.4, .12], [4.55, .2]]) e.caja(56.8, 73.8, y, y + .16, 0, v, 0xd6cbb0); e.caja(56.8, 73.8, 4.7, H, -.3, .38, 0x9a9f9f); e.fino(() => e.caja(56.8, 73.8, H - .06, H + .02, .36, .42, 0x7d8284))
  for (const [a, b] of [[58.25, 58.95], [66, 67], [70.15, 70.85], [71.6, 72.2], [72.85, 73.45]]) { e.pano(a - .12, b + .3, 1.75, 3.6, 0xcabfa4, .02); e.ventana(a, b, 1.9, 3.5, 0x5a3a2e, { hojas: 2, tile: 'cortina', reja: 0x3a2f2a }); e.caja(a - .1, b + .16, 1.76, 1.88, 0, .12, 0xc4b79b) }
  e.pano(62.2, 63.55, .1, 3.4, 0xcabfa4, .02); e.puerta(62.4, 63.4, 3.3, 0x5f3629, { y0: .3, hojas: 2, montante: .6, marco: 0x41241b, paneles: 0x4e2b21 }); e.pano(62.7, 62.95, 1.9, 2.1, 0xf0eeea, .07); e.caja(62.2, 63.6, 0, .28, 0, .3, 0x9b9184)
  e.fino(() => e.g.label('MINISTERIO PÚBLICO', (e.X(61.1) + e.X(64.25)) / 2, 3.72, .06, 3, .3, 0x3a2f2a)); e.pano(61.1, 64.2, 3.56, 3.6, 0x8d7f68, .03)
  colgada(e, 64.35, 5.4, .9, 1.9); for (const s of [57, 69.6]) { e.tubo(s, .1, 4.3, 0x9aa2a4, .14); e.caja(s - .06, s + .06, 4.2, 4.75, .1, .4, 0x9aa2a4) } e.tubo(64.5, .1, 3.1, 0xb9b4a8, .08)
  for (const s of [66.9, 73.5]) e.caja(s, s + .5, H, H + .7, -2.4, -2, 0xb0907c)
})

// Cuarto gris y tapia encalada de una cancha de tierra, con malla y cobertizo.
const canchaAyuW = medido(73.8, 84.6, (e) => {
  const gris = 0xb5ada0, enc = 0xd9d5cc
  e.cara([[73.8, .03, 0], [84.6, .03, 0], [84.6, .03, -13], [73.8, .03, -13]], 0xa3917a)
  e.caja(73.8, 77.25, 0, 4.4, -4.5, 0, gris); e.trama(73.8, 77.25, 2.1, 4.4, gris, 'estuco', 2.6, 2.6, .006); e.pano(73.8, 77.25, .04, 2.1, enc, .008); e.caja(73.8, 77.3, 4.38, 4.5, -4.6, .08, 0x9d8a78)
  e.pano(75.3, 76.35, .1, 2.2, 0xc9c0b0, .02); e.puerta(75.42, 76.25, 2.1, 0x6b3a30, { y0: .35, marco: 0x45261f, paneles: 0x582e26 }); e.medidor(76.65, 1.55); pintadas(e, [[74, 74.9, 1.2, 0x2f2d30], [74, 75, .8, 0x2f2d30]])
  tapia(e, 77.25, 84.6, 2.55, enc, { grueso: .4, tapa: 0xa39780, canto: .03 }); desconchado(e, 77.4, 84.4, .5, 2.4, [0xb39a78, 0xa68d6c, 0xc4b08e, 0xe6e3dc], 20, .02); desconchado(e, 78.1, 80.4, 1.4, 2.2, [0xa68d6c, 0xb39a78], 16, .026); desconchado(e, 81.2, 84.2, .8, 1.6, [0xa68d6c, 0xb39a78], 16, .026)
  // Cobertizo de calaminas viejas.
  e.cara([[77.6, 4.05, -4.6], [84.4, 4.05, -4.6], [84.4, 3.15, -.9], [77.6, 3.15, -.9]].reverse(), 0x8d7866); e.caja(77.6, 84.4, .1, 3.9, -4.8, -4.6, 0x7a6858); e.caja(77.6, 84.4, 2.95, 3.12, -1, -.88, 0x5f4a3a); for (const s of [77.6, 84.35]) doble(e, [s, 2.6, -.9], [s, 2.6, -4.6], [s, 4.02, -4.6], [s, 3.12, -.9], 0x6d5a4a)
  e.fino(() => { const r = e.g.r, p = (s, u, y = .02) => [s, 3.15 + .9 * u + y, -.9 - 3.7 * u]; for (let k = 0; k < 44; k++) { const s = 77.65 + (k % 11) * .61, u = (k / 11 | 0) * .25; e.cara([p(s, u, .03), p(s + .58, u, .03), p(s + .58, u + .24, .03), p(s, u + .24, .03)], tinte([0x9a8470, 0x7a6554, 0xa58f7a, 0x8d6a54][Math.floor(r() * 4)], .9 + r() * .2)) } for (let s = 77.7; s < 84.4; s += .2) e.cara([p(s, 0, .045), p(s + .05, 0, .045), p(s + .05, 1, .045), p(s, 1, .045)], 0x6b5848) })
  for (const s of [77.4, 79.2, 81.4, 83.9]) { poste(e, s, 2.5, 5.3, -.25, 0x5f4c3c, .05); poste(e, s, .1, 3.1, -1, 0x5f4c3c, .05) }
  malla(e, 77.4, 84.5, 3.9, 5.2)
})
// Malla olímpica tendida entre pies derechos.
function malla(e, a, b, y0, y1, d = -.25) {
  e.fino(() => { const p = .42; for (let s = a; s < b - .05; s += p) { const q = Math.min(b, s + p); for (let y = y0; y < y1 - .1; y += p) { e.linea(s, y, q, Math.min(y1, y + p), .012, 0x8d8f8c, d); e.linea(s, Math.min(y1, y + p), q, y, .012, 0x8d8f8c, d) } } })
}

// Portón de calamina roja y tapia hasta la esquina del muro de los pinos.
const calaminaRojaAyuW = medido(84.6, 91.53, (e) => {
  const roja = 0x8d3f38, pila = 0xaca69a, enc = 0xd6d1c5
  e.cara([[84.6, .03, 0], [91.53, .03, 0], [91.53, .03, -13], [84.6, .03, -13]], 0xa3917a)
  for (const [a, b, h] of [[84.6, 85, 3.4], [88.25, 88.7, 3.55]]) { e.caja(a, b, 0, h, -.4, .04, pila); e.caja(a - .04, b + .04, h, h + .1, -.44, .08, tinte(pila, .9)) }
  e.en(-.1, (m) => { plancha(m, 85, 86.6, 3.25, roja); plancha(m, 86.65, 88.25, 3.35, tinte(roja, .94)); desconchado(m, 85, 88.2, .1, 3.1, [0x7a332d, 0xa3564c, 0x8d4a3a], 9, .02) }); e.pano(86.6, 86.66, .1, 3.2, 0x3a2622, -.08)
  tapia(e, 88.7, 91.53, 3.15, enc, { grueso: .4, tapa: 0xb98a76, canto: .04 }); e.pano(88.7, 89.9, .05, 3, 0xb9b3a6, .01, 'cemento'); desconchado(e, 88.8, 91.4, .2, 3, [0xc4bba8, 0xb09f86, 0xe3dfd5], 24, .02); pintadas(e, [[90.1, 91.2, 2, 0x8d8f90], [90, 91.1, 2.3, 0x8d8f90]])
  for (const s of [89, 91.1]) { e.cara([[s - .06, 3, -.2], [s + .06, 3, -.2], [s + .32, 5.6, -.2], [s + .2, 5.6, -.2]], 0x5f4c3c); poste(e, s, 3, 4.2, -.26, 0x5f4c3c, .05) } malla(e, 89.1, 91.4, 3.9, 5.4)
})

export const juninNorteAyuW = {
  comibolAyuW, comibolOchavaAyuW, asociacionAyuW, ineAyuW, defensaPublicaAyuW, senasirAyuW, ministerioPublicoAyuW, canchaAyuW, calaminaRojaAyuW,
}
