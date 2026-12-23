import { calaminas, jirones, pegada } from './cercosCalle'
import { achaflanada, C, calvas, hacia, juntas, medianera, medido, tinte, tono, punto, V, vidriera } from './piezasSanFelipe'
import { mataViva } from './jardinFachada'

// San Felipe entre Soria Galvarro y Tarija, con las vueltas a Soria, a 6 de
// Octubre y a Tarija. s=0 es siempre el extremo izquierdo mirando desde la
// calle: Soria en San Felipe, San Felipe en las aceras que se midieron al sur.
const blanco = 0xf0eee8, hierro = 0x2f3032, adobe = 0x92806c, horm = 0xa9a297
const azar = (n) => { const q = Math.sin(n * 12.9898) * 43758.5453; return q - Math.floor(q) }

// Tapia de adobe con la coronación comida por la lluvia.
function adobeRoto(e, a, b, alto, amp, c, { d0 = -.42, d1 = 0, paso = .55 } = {}) {
  const n = Math.max(2, Math.round((b - a) / paso)), h = (i) => alto - amp * azar(a * 7 + i * 1.7), S = (i) => a + (b - a) * i / n
  e.base(() => { for (let i = 0; i < n; i++) {
    const p = S(i), q = S(i + 1), y = h(i), z = h(i + 1)
    e.cara([[p, -.3, d1], [q, -.3, d1], [q, z, d1], [p, y, d1]], c); e.cara([[q, -.3, d0], [p, -.3, d0], [p, y, d0], [q, z, d0]], tinte(c, .9)); e.cara([[p, y, d1], [q, z, d1], [q, z, d0], [p, y, d0]], tinte(c, 1.12))
  } })
  e.base(() => e.trama(a, b, .02, alto - amp - .02, tono(c, 'estuco'), 'estuco', 2.6, 2.6, d1 + .006))
  // Hiladas apenas señaladas y regueros de la lluvia bajo la coronación.
  e.fino(() => { for (let y = .5, j = 0; y < alto - amp - .15; y += .3, j++) for (let s = a + azar(j + a) * .5; s < b - .2; s += .7 + azar(s + j)) e.pano(s, Math.min(b, s + .2 + .4 * azar(s * 5 + j)), y, y + .02, tinte(c, .87), d1 + .012); for (let s = a + .15; s < b - .1; s += .3 + .5 * azar(s)) { const h = .5 + 1.3 * azar(s * 9); e.cara([[s, alto - amp - h, d1 + .01], [s + .02, alto - amp - h, d1 + .01], [s + .1, alto - amp, d1 + .01], [s - .06, alto - amp, d1 + .01]], tinte(c, azar(s * 2) > .5 ? .88 : 1.12)) } })
}
// Hastial suelto de una casa que perdió la cubierta.
const hastial = (e, s, d0, d1, y, cima, c) => e.base(() => { const m = (d0 + d1) / 2; for (const t of [0, .4 / e.k]) e.cara([[s + t, -.3, d0], [s + t, -.3, d1], [s + t, y, d1], [s + t, y, d0]], tinte(c, t ? .9 : 1)), e.cara([[s + t, y, d0], [s + t, y, d1], [s + t, cima, m], [s + t, cima, m]], tinte(c, t ? .9 : 1)); for (const [p, q] of [[d0, m], [d1, m]]) e.cara([[s, y, p], [s + .4 / e.k, y, p], [s + .4 / e.k, cima, q], [s, cima, q]], tinte(c, 1.1)) })

// Esquina de Soria: tapias, una puerta vieja y los hastiales sin techo.
const ruinaSfeS = medido(1.9, 7.6, (e) => {
  const c = adobe, corte = 1.5, A = punto(e.g, ...hacia(V.soria, C.soriaN, corte)), s = 1.9 + corte / e.k, L = Math.hypot(e.X(s) - A[0], A[1])
  adobeRoto(e, s, 7.6, 2.95, .22, c)
  medido(0, L, (m) => { adobeRoto(m, 0, L, 3, .15, c); m.pano(.35, L - .5, .15, 2.55, 0x2f211d, .02); m.vano('porton', .42, L - .56, .18, 2.02, 0x5a3029, { hojas: 1, cuart: 4 }); m.pano(.42, L - .56, 2.08, 2.5, 0x46302a, .03); m.fino(() => { for (let k = 1; k < 5; k++) m.pano(.42 + k * .17, .45 + k * .17, 2.08, 2.5, 0x7a5a48, .036) }) })(e.g.plano(...A, e.X(s), 0), e.detalle)
  // Hastial de adobe en pie tras el muro, paralelo a San Felipe.
  e.base(() => { const f = tinte(c, .86), P = [[2.5, -.3], [7.1, -.3], [7.1, 2.85], [5.9, 3.35], [4.75, 4.62], [4.3, 4.55], [3.1, 3.5], [2.5, 3.25]]; for (const d of [-4.2, -4.6]) { e.cara([P[0], P[1], P[2], P[7]].map((q) => [...q, d]), f); e.cara([P[7], P[2], P[3], P[6]].map((q) => [...q, d]), f); e.cara([P[6], P[3], P[4], P[5]].map((q) => [...q, d]), f) } for (let i = 2; i < 7; i++) e.cara([[...P[i], -4.2], [...P[i + 1], -4.2], [...P[i + 1], -4.6], [...P[i], -4.6]], tinte(c, 1.08)) })
  hastial(e, 7.1, -8.4, -1.4, 3.1, 5.05, tinte(c, .95)); calvas(e, 3.6, 7.4, .5, 2.4, 9, 0xb79b74, .012)
  e.fino(() => { e.garabato(3.7, 4.5, 1.1, 0xc9bda6); e.pano(4.5, 6.9, .06, .42, 0x8f8677, .02) })
})
// La misma ruina a Soria Galvarro, con el paño de la cubierta perdida.
const ruinaSoriaSfeS = medido(0, 14, (e) => {
  const c = adobe; adobeRoto(e, 0, 9.4 - 1.5, 3, .3, c); adobeRoto(e, 7.9, 12.5, 3.4, .5, tinte(c, .95)); hastial(e, 3.2, -6.5, -.4, 2.9, 4.4, c)
  calvas(e, .4, 12, .4, 2.6, 14, 0xb79b74, .012); e.pano(4.6, 5.6, .1, 2.15, 0x3a2a22, .02); e.vano('tablas', 4.66, 5.54, .12, 2.08, 0x6b4a36, { hojas: 1 })
  for (const [a, b] of [[8.7, 9.6], [10.6, 11.4]]) { e.pano(a, b, 1.1, 2.15, 0x6f5a42, .02); e.caja(a - .12, b + .12, 2.15, 2.28, -.1, .05, 0x5a4432) }
  e.pano(0, 12.5, 0, .4, 0x8d8372, .018)
})

// Edificio blanco de dos columnas en damero, detrás del cerco de calamina.
const torreDameroSfeS = medido(23.2, 36.4, (e) => {
  const c = 0xe9e7e2, rosa = 0xc9a79d, ret = -3.1, fondo = 13.5, H = 13.6, filas = [[4.45, 5.65], [7.35, 8.6], [10.3, 11.5]], vid = 0x39363a
  e.base(() => { e.caja(23.4, 27.45, 0, H, -fondo, ret, c); e.caja(30.55, 34.9, 0, H, -fondo, ret, c); e.caja(27.45, 30.55, 0, H - .4, -fondo, ret - 1.5, 0xd8d5ce); e.caja(23.4, 34.9, H - .02, H + .1, -fondo, ret - .1, 0xb9b4aa); e.caja(23.2, 36.4, -.3, .05, ret, -.1, 0xa59c8d) })
  e.izquierda(23.39, fondo, ret, (m) => { medianera(m, fondo + ret, 3.6, H, { piso: 2.95 }); m.pano(0, fondo + ret, H - .5, H + .1, c, .024) }); e.derecha(34.91, fondo, ret, (m) => m.trama(0, fondo + ret, 0, H, 0xd9d6cf, 'cemento', 4, 4))
  e.en(ret, (m) => {
    // Damero gris de las dos columnas, que rebasan el pretil con un hueco.
    for (const [a, b] of [[26, 27.4], [30.6, 32.1]]) {
      m.base(() => { for (const [p, q, y0, y1] of [[a, b, 3.1, H + .3], [a, a + .34, H + .3, H + 1.1], [b - .34, b, H + .3, H + 1.1], [a, b, H + 1.1, H + 1.6]]) m.caja(p, q, y0, y1, -.5, .16, 0xc9c8c4) })
      m.fino(() => { for (let y = 3.15, j = 0; y < H + 1.5; y += .2, j++) for (let i = 0; i < 4; i++) { const w = (b - a) / 4, s = a + (i + (j % 2) * .5) * w; if (y > H + .2 && y < H + 1.05 && s + w > a + .36 && s < b - .36) continue; m.pano(Math.min(s, b - .02), Math.min(b, s + w - .03), y, y + .17, [0xe3e2de, 0xa9a9a6, 0xcfcecb][Math.floor(azar(j * 5 + i + a) * 3)], .168) } })
      m.caja(a - .05, b + .05, 3, 3.18, 0, .22, rosa); m.fino(() => { for (const y of [4, 7, 10]) m.g.ring(m.X((a + b) / 2), y, .18, 0, 0, .07, 0x4a4643, 10) })
    }
    for (const [y0, y1] of filas) {
      for (const [a, b] of [[23.95, 25.85], [32.5, 34.55]]) { m.ventana(a, b, y0, y1, 0x5d5148, { hojas: 3, tile: 'cristal' }); m.marco(a, b, y0, y1, .11, rosa, .08, true) }
      // Ventanas esviadas hacia el centro y terrazas del rehundido.
      for (const [a, da, b, db] of [[27.45, .1, 28.45, -.75], [29.45, -.75, 30.55, .1]]) m.pliegue(a, da, b, db, (q) => { if (y0 < 5) q.pano(a, b, .1, H, c, 0); q.ventana(a + .1, b - .1, y0, y1, 0x5d5148, { hojas: 1, tile: 'cristal' }); q.caja(a, b, y0 - .13, y0 - .02, -.02, .08, rosa); q.caja(a, b, y1 + .02, y1 + .13, -.02, .08, rosa) })
      m.caja(28.4, 29.5, y0 - 1.05, y0 - .1, -1, -.85, c); m.pano(28.45, 29.45, y0, y1 + .3, vid, -1.45)
    }
    m.pano(23.5, 25.9, .1, 2.9, 0x55504c, .02); m.pano(30.6, 34.6, .1, 2.9, 0x4a4541, .02); m.caja(23.4, 34.9, 2.92, 3.1, -.2, .12, 0xd8d5ce)
  })
  // Alero pardo del centro, antena y cerco de planchas con carteles.
  e.base(() => { for (const [a, b, s] of [[27.4, 28.95, 1], [28.95, 30.6, -1]]) e.cara([[a, H + (s > 0 ? .1 : 1), ret + .1], [b, H + (s > 0 ? 1 : .1), ret + .1], [b, H + (s > 0 ? 1 : .1), ret - 3], [a, H + (s > 0 ? .1 : 1), ret - 3]], 0x6a4a3c); e.cara([[27.4, H - .3, ret - .7], [30.6, H - .3, ret - .7], [28.95, H + .95, ret - .7], [28.95, H + .95, ret - .7]], 0x5b3d31) })
  for (const [a, b, h, filas, semilla] of [[23.25, 29.1, 2.35, 2, 11], [29.1, 32.7, 2.95, 3, 12], [32.7, 35, 2.4, 2, 13]]) {
    calaminas(e.g, e.detalle, e.X(a), e.X(b), h, .06, { semilla, rojas: .42, desnivel: .16 })
    e.fino(() => { pegada(e.g, e.X(a) + .08, e.X(b) - .05, .1, filas, .1, [[0x2c4a86, 0xe9ebee, 0xb9c4d4], [0x3a5f9e, 0xf0eee6, 0xc9a58b]], { semilla: semilla + 9, b: .46, h: .62, falta: .1 }); jirones(e.g, e.X(a) + .1, e.X(b) - .1, .1 + filas * .62, .5, .118, { semilla: semilla + 5, tintas: [0x3c568a, 0x6b83ab, 0xc3c4bf], densidad: 34 }) })
  }
  // Puerta marrón, pilar de adobe, número y medidores.
  e.base(() => { e.caja(35, 36.4, 2.75, 3.05, -.3, 0, 0x8f7a5c); e.caja(35.9, 36.4, -.3, 5.2, -.5, 0, 0xa98f66); e.pano(35, 35.9, 0, 2.75, 0x2c211d, -.02) }); e.vano('porton', 35.02, 35.88, .1, 2.25, 0x5c342b, { hojas: 1, cuart: 4 }); e.pano(35.02, 35.88, 2.3, 2.7, 0x4b322a, .03); e.medidor(36.14, 1.3); e.medidor(36.14, .72); e.numero(36.14, 2.45, '87', .02)
  e.fino(() => { e.linea(34.9, H + .1, 35.05, H + 3.4, .05, 0x7a4a42, ret); e.linea(23.3, H + .1, 25.9, H + .75, .06, 0x6b625b, ret) })
})

// Casa roja de los rayos X.
const rayosSfeS = medido(36.4, 48, (e) => {
  const c = 0x9f4038, pie = 0x4a4140
  e.trama(36.4, 48, .5, 4.6, c, 'estuco', 3.4, 3.4, .006); e.zocalo(.5, 0x574c49, 'piedra'); e.caja(36.4, 48, 4.58, 4.76, -.35, .1, 0xb7a68c); e.fino(() => { e.linea(39.2, .5, 39.2, 4.5, .02, 0x3c2a28, .02) })
  e.ventana(38.95, 39.85, .5, 1.7, 0x5a4a40, { hojas: 2, cuadros: 2 }); e.marco(38.95, 39.85, .5, 1.7, .1, blanco, .05, true)
  e.marco(43.25, 44.6, 0, 2.55, .11, blanco, .06); e.pano(43.25, 44.6, .05, 2.55, 0x2a211d, .012); e.vano('porton', 43.6, 44.55, .1, 2.05, 0x6f4a2c, { hojas: 2, vidrio: .6, cuart: 1 }); e.pano(43.25, 44.6, 2.1, 2.5, 0x3b302a, .03, 'cristal')
  // Letreros verticales junto a la puerta.
  for (const [s, y0, y1] of [[44.78, .55, 2.2], [45.12, .5, 2.25]]) { e.caja(s - .15, s + .15, y0, y1, 0, .07, 0xe7e4e0); e.vertical('RAYOS X', s, y0 + .05, y1 - .05, .19, 0xa1384a, .085) }
  e.pano(44.2, 44.5, .7, 2, 0xe3dde0, .06); e.vertical('RAYOS X', 44.35, .72, 1.98, .15, 0x9a3550, .068)
  e.marco(46.85, 47.75, .45, 2.35, .1, blanco, .05); e.vano('porton', 46.85, 47.75, .5, 1.85, 0x7a5530, { hojas: 1, cuart: 4, }); e.pano(46.85, 47.75, 1.88, 2.32, 0x2f2723, .03); e.caja(46.7, 47.9, .0, .45, 0, .3, 0x6d625b)
  // Tejadillo a dos aguas sobre la segunda puerta.
  e.base(() => { const m = 47.3; for (const [p, q] of [[46.5, m], [48, m]]) e.cara([[p, 2.45, 0], [p, 2.45, .62], [m, 3.2, .62], [m, 3.2, 0]], 0xb98a4a); e.cara([[46.6, 2.45, .58], [47.95, 2.45, .58], [m, 3.1, .58], [m, 3.1, .58]], 0xe6e0d2) })
  // Rótulo de caja sobre un brazo, gastado.
  e.base(() => { e.caja(41.76, 41.84, 3.2, 5.9, .1, .18, 0x7d7a74); e.caja(41.68, 41.92, 3.55, 5.3, .25, 1.3, 0xc9c7c2) }); e.fino(() => { for (const [y, l, col] of [[4.95, .8, 0xb5504a], [4.55, .7, 0x7d8a94], [4.2, .75, 0x7d8a94]]) for (const s of [41.67, 41.93]) e.cara([[s, y, .35], [s, y, .35 + l], [s, y + .14, .35 + l], [s, y + .14, .35]], col) })
  calvas(e, 36.6, 47.8, .7, 4.2, 7, 0xb3594f, .012); e.pano(36.4, 48, .04, .06, pie, .02)
})

// Dos plantas grises con el revoque ocre asomando en calvas grandes.
// El borde se muerde a trechos de un palmo, como lo deja la paleta.
function parche(e, P, c, d) {
  const x = P.reduce((q, p) => q + p[0], 0) / P.length, y = P.reduce((q, p) => q + p[1], 0) / P.length
  const Q = P.flatMap(([a, b], i) => { const [m, n] = P[(i + 1) % P.length], l = Math.hypot(m - a, n - b), k = Math.max(1, Math.round(l / .24)); return Array.from({ length: k }, (_, j) => { const t = j / k, v = (azar(a * 3 + b * 7 + j * 1.9) - .5) * .17; return [a + (m - a) * t + (n - b) / l * v, b + (n - b) * t - (m - a) / l * v] }) })
  e.base(() => Q.forEach(([a, b], i) => { const [m, n] = Q[(i + 1) % Q.length]; e.cara([[x, y, d], [a, b, d], [m, n, d], [m, n, d]], c) }))
}
const remendadaSfeS = medido(56.7, 65.4, (e) => {
  const gris = 0x77746a, oc = 0xb29a66, alt = 7.5, rojo = 0x7a3a34
  e.trama(56.7, 65.4, .45, 6.9, tono(gris, 'cemento'), 'cemento', 3.4, 3.4, .006); e.base(() => { e.caja(61.4, 65.4, 6.8, alt, -6, 0, gris); e.caja(56.7, 61.4, 6.86, 7, -.2, .08, 0x605d56); e.caja(61.4, 65.45, alt - .04, alt + .1, -6, .1, 0x605d56) }); e.trama(61.4, 65.4, 6.9, alt - .04, tono(gris, 'cemento'), 'cemento', 3.4, 3.4, .006); e.zocalo(.45, 0x837d72, 'piedra')
  parche(e, [[57, 3.3], [58.3, 3.55], [60, 3.35], [61.8, 3.5], [61.9, 2.1], [60.9, 1.85], [59, 1.8], [58.4, .9], [56.75, .75], [56.75, 2.4]], oc, .012); parche(e, [[61.9, 3.4], [63.6, 3.75], [65.35, 3.6], [65.35, 2.4], [63.9, 2.35], [62.6, 2.5]], oc, .012)
  for (const P of [[[56.8, 2.6], [57.8, 2.75], [58, 2.3], [57.2, 2.05], [56.8, 2.2]], [[59, 2.5], [60.4, 2.75], [61.2, 2.3], [60.6, 1.95], [59.4, 1.85], [58.6, 2.15]], [[63, 3.05], [64.3, 3.2], [64.1, 2.85], [63.2, 2.8]], [[60.7, 3.3], [61.5, 3.4], [61.6, 3.05], [60.9, 2.95]]]) parche(e, P, tinte(gris, .97), .016)
  for (const [a, b, y0, y1, n, c] of [[58.75, 60.45, 3.75, 4.7, 3, rojo], [61.55, 62.3, 4.3, 5.35, 1, rojo], [64.05, 65.05, 4.4, 5.35, 2, 0xd9d4c8]]) { e.ventana(a, b, y0, y1, c, { hojas: n, cuadros: 2, d: .045 }); e.caja(a - .1, b + .1, y0 - .14, y0 - .02, 0, .14, 0xa39c8c) }
  for (const [a, b, y0, y1, n] of [[58.8, 60.65, .55, 1.7, 3], [61.55, 62.4, 1.2, 2.45, 1]]) e.ventana(a, b, y0, y1, rojo, { hojas: n, tile: 'cortina', reja: 0x8f4038, d: .045 })
  e.vano('porton', 63.9, 65.05, .1, 2.2, 0x7d2a30, { hojas: 2, cuart: 5 }); e.pano(63.95, 65, 2.4, 2.6, 0x9a948a, .03); e.fino(() => { for (let s = 64.05; s < 65; s += .12) e.pano(s, s + .03, 2.4, 2.6, 0x5a5650, .036); e.g.ring(e.X(64.4), 2.85, .03, 0, 0, .13, 0x7a4a34, 10) }); e.marco(62.75, 63.15, .3, .8, .04, 0x5b5750, .05, true); e.tubo(65.2, 3.4, 7.3, 0x6a665c, .06)
})

// Esquina ocre de 6 de Octubre: bandas blancas partidas y chaflán de tienda.
const ocreO = 0xcaa373, cinB = 0xe9dfc8, HO = 7.2, corteO = 1.6
function bandasOcre(e, a, b) { for (const y of [2.92, 3.3, 3.68, 6, 6.38, 6.76]) e.caja(a, b, y, y + .18, 0, .05, cinB) }
const esquinaOcreSfeS = medido(72.8, 82.6, (e) => {
  const fin = 82.6 - corteO / e.k
  achaflanada(e, { lado: 'der', P: V.octubre, Q: C.octubreN, corte: corteO, H: HO, c: ocreO, fondo: 8, techo: 0x9c7a5c, dibuja: (m, L) => {
    m.trama(0, L, .6, HO, tono(ocreO, 'cemento'), 'cemento', 3, 3, .006); m.pano(0, L, .05, .6, 0xb6636a, .012); m.caja(0, L, HO - .06, HO + .14, -.2, .1, 0xa8493d)
    // Relieve blanco de listones sobre las dos ventanas del chaflán.
    m.fino(() => { for (let s = .3; s < L - .25; s += .2) m.caja(s, s + .1, 5.4, 6.7, 0, .05, 0xd8c39a) })
    m.ventana(.35, L - .35, 3.75, 4.85, 0x7a3a34, { hojas: 2, cuadros: 2, tile: 'visillo' }); m.caja(.2, L - .2, 3.3, 3.42, 0, .16, 0xe0d2b4)
    m.tienda(.45, L - .45, 2.35, hierro, 'abarrotes'); m.fino(() => { m.pano(.3, .44, .5, 2.2, 0xe9e5dc, .03); m.pano(L - .44, L - .3, .3, 2, 0xb9343c, .03); m.pano(.55, L - .55, 2.4, 2.75, 0xd8ccb2, .03); m.texto('TELÉFONO', .5, L - .5, 2.57, .19, 0x3f3b39, .036); m.pano(L - .42, L - .12, 2.05, 2.55, 0x2a4392, .03); m.texto('AQUÍ TIGO', L - .42, L - .12, 2.3, .07, blanco, .036) })
  } })
  e.trama(72.8, fin, .62, HO, tono(ocreO, 'cemento'), 'cemento', 3.6, 3.6, .006); e.pano(72.8, fin, .05, .62, 0xb6636a, .012); e.caja(72.8, fin + .05, HO - .06, HO + .14, -.2, .1, 0xa8493d); bandasOcre(e, 72.8, 79)
  for (const [a, b] of [[72.85, 74.4], [75.7, 77.4]]) { e.marco(a, b, 4.15, 5.3, .06, cinB, .05, true); e.ventana(a, b, 4.15, 5.3, 0x7a3a34, { hojas: 3, cuadros: 2, tile: 'visillo' }) }
  e.ventana(73, 74.25, 1.05, 2.45, 0x7a3a34, { hojas: 2, cuadros: 2, tile: 'visillo', reja: 0x9a8f7e }); e.marco(75.95, 77.4, 0, 2.45, .07, 0xd9b888, .05); e.vano('porton', 75.95, 77.4, .1, 2.42, 0x5a2f2a, { hojas: 2, cuart: 4, mont: .35 })
  // Placa, luminoso y luces.
  e.fino(() => { e.pano(79.3, 80, 2.45, 2.95, 0x22577b, .03); e.texto('CALLE', 79.32, 79.98, 2.8, .1, blanco, .036); e.texto('SAN FELIPE', 79.32, 79.98, 2.62, .11, blanco, .036); e.linea(77.6, 2.9, 80, 2.75, .02, 0x3a332c, .03) })
  e.base(() => { e.caja(79.95, 80.08, 3.15, 4.5, .15, .95, 0xe3e2dc) }); e.tubo(81, .2, 6.6, 0xb07a3e, .05); calvas(e, 73, 80.6, .8, 6.8, 9, 0xb98a58, .012)
})
// Su costado a 6 de Octubre, con la tienda de recargas en ola azul.
const ocreOctubreSfeS = medido(0, 11, (e) => {
  const ini = corteO / e.k, az = 0x2f79a8
  achaflanada(e, { lado: 'izq', P: V.octubre, Q: V.soria, corte: corteO, H: HO, c: ocreO, fondo: 7, techo: 0x9c7a5c })
  e.trama(ini, 11, .62, HO, tono(ocreO, 'cemento'), 'cemento', 3.6, 3.6, .006); e.pano(ini, 6, .05, .62, 0xb6636a, .012); e.caja(ini - .05, 11, HO - .06, HO + .14, -.2, .1, 0xa8493d); bandasOcre(e, ini + .5, 11)
  for (const [a, b] of [[2.6, 3.9], [7.1, 8.3]]) { e.marco(a, b, 4.15, 5.3, .06, cinB, .05, true); e.ventana(a, b, 4.15, 5.3, 0x7a3a34, { hojas: 2, cuadros: 2 }) }
  e.ventana(2.4, 4.1, 1.1, 2.4, 0x7a3a34, { hojas: 3, cuadros: 2, reja: 0x9a8f7e })
  e.base(() => { const n = 14; for (let i = 0; i < n; i++) { const p = 4.9 + 6.1 * i / n, q = 4.9 + 6.1 * (i + 1) / n, f = (s) => 1.5 - .8 * Math.sin((s - 4.9) * .75); e.cara([[p, .05, .014], [q, .05, .014], [q, 2.8, .014], [p, 2.8, .014]], 0xeef0f2); e.cara([[p, .05, .02], [q, .05, .02], [q, f(q), .02], [p, f(p), .02]], az) } })
  e.texto('aquí', 5, 6.9, 2.25, .55, 0x3aa1b8, .03); e.fino(() => { e.g.ring(e.X(9.7), 2, .03, 0, 0, .5, 0x2a5fae, 20); e.texto('entel', 9.3, 10.1, 2, .24, blanco, .036) }); e.vano('tienda', 7.2, 8.4, .1, 2.35, hierro, { tile: 'celulares' }); e.vano('porton', 10.2, 10.9, .1, 2.1, 0x5a2f2a, { hojas: 1 })
})

// Casa de la planta volada con paños rojos y amarillos (vista en oblicuo).
const voladaColorSfeS = medido(11, 20, (e) => {
  const crema = 0xddcfae, v = .75, H = 6.6
  e.base(() => { e.caja(11, 20, 3, H, 0, v, crema); e.caja(11, 20, 2.86, 3.06, 0, v + .05, 0xb9ab90); e.caja(11, 20, H - .05, H + .12, -.4, v + .1, 0x8e5b4a) })
  e.en(v, (m) => { for (const [a, b, c] of [[11.2, 12.4, 0xb04a3c], [14.4, 15.3, 0xd9ab45], [17.2, 18, 0xb04a3c]]) m.pano(a, b, 3.35, 6.3, c, .012); for (const [a, b] of [[12.6, 14.2], [15.5, 17], [18.2, 19.7]]) { m.ventana(a, b, 4.2, 5.55, 0x6b4a35, { hojas: 3, cuadros: 2, tile: 'cortina' }); m.caja(a - .1, b + .1, 4.05, 4.18, 0, .1, 0xc9b88f) } })
  e.trama(11, 20, .7, 2.9, 0xcbb994, 'cemento', 3, 3, .006); e.pano(11, 20, .05, .7, 0x8a5a48, .012); for (const [a, b] of [[11.4, 14], [15, 17.4]]) { e.vano('tablas', a, b, .1, 2.5, 0xb5793f, { hojas: 4 }); e.marco(a, b, .1, 2.5, .1, 0x7f5a3a, .06) } e.vano('porton', 18.2, 19.1, .1, 2.35, 0x7a4a30, { hojas: 1, mont: .35 }); e.medidor(19.5, 1.6)
})
// Bloque sin pintar de cuatro plantas y mirador, revoque malva.
const crudoMalvaSfeS = medido(20, 28.6, (e) => {
  const c = 0x9a857c, H = 11.6, v = .7
  e.base(() => { e.caja(20.05, 28.55, -.3, H, -9.5, 0, c); e.caja(20.3, 28.3, 3, H - .6, 0, v, tinte(c, 1.06)); for (const y of [3, 5.75, 8.5]) e.caja(20.25, 28.35, y - .1, y + .14, 0, v + .05, horm); e.caja(23, 27, H, H + 1.9, -7, -2.5, tono(0xb56c50, 'ladrillo')) })
  e.en(v, (m) => { m.trama(20.3, 28.3, 3.1, H - .6, tono(tinte(c, 1.05), 'cemento'), 'cemento', 3, 3, .006); for (const y of [3.95, 6.7, 9.3]) for (const [a, b] of [[20.8, 22.7], [23.4, 25.2], [25.9, 27.8]]) { m.ventana(a, b, y, y + 1.4, 0x8d8a84, { hojas: 3, tile: 'cristal' }); m.caja(a - .08, b + .08, y - .12, y, 0, .1, tinte(c, .85)) } })
  for (const [s, f] of [[20.04, 'izquierda'], [28.56, 'derecha']]) e[f](s, 9.5, 0, (m) => medianera(m, 9.5, 3, H, { piso: 2.75 }))
  e.persiana(20.6, 23.2, 2.6, 0x8f9390); e.persiana(23.7, 26.1, 2.6, 0x8f9390); e.puerta(26.8, 27.8, 2.4, 0x5b3a2c, { hojas: 1, montante: .4 })
})

// ------------------------------------------------------ cuña de Tarija
// Farmacia San Juan de Dios: cuatro plantas blancas sobre baldosa rosa.
const HF = 11.9, rosaF = 0xb98f7e, corteF = 2.2, bl = 0xeae7e0, filasF = [[4.2, 5.75], [6.65, 8.05], [9.15, 10.65]]
function plantasFarmacia(m, vanos, a, b) {
  m.trama(a, b, 3.35, HF, tono(bl, 'cemento'), 'cemento', 4, 4, .006)
  for (const [y0, y1] of filasF) { m.pano(a, b, y0 - .42, y0 - .39, 0xb9b3aa, .012); for (const [p, q] of vanos) { m.ventana(p, q, y0, y1, 0x3a3634, { hojas: q - p > 1.2 ? 3 : 1, tile: 'cristal' }); m.pano(p + .06, q - .06, y0 + .06, y1 - .06, 0x5a5656, .036, 'cortina'); m.caja(p - .1, q + .1, y0 - .13, y0 - .02, 0, .12, bl) } }
  m.caja(a, b, HF - .1, HF + .06, -.2, .06, 0xb5ada0)
}
const farmaciaSfeS = medido(0, 8.2, (e) => {
  const v = .35, ini = corteF / e.k
  achaflanada(e, { lado: 'izq', P: V.cunaO, Q: C.cunaON, corte: corteF, H: 3.3, c: rosaF, fondo: 9 })
  achaflanada(e, { lado: 'izq', P: V.cunaO, Q: C.cunaON, corte: corteF, y0: 3.3, H: HF, c: bl, fondo: 9, techo: 0xa79f94, dibuja: (m, L) => {
    m.pano(0, L, 3.35, HF, bl, v); m.en(v, (q) => plantasFarmacia(q, [[.35, 1.35], [1.7, L - .35]], 0, L))
    m.pano(0, L, .05, 3.3, rosaF, .01); juntas(m, 0, L, .05, 3.3, .36, .3, 0xd8b9aa, .014); m.pano(.35, L - .35, .1, 2.35, 0x2b2623, .02); m.tienda(.45, L - .45, 2.3, hierro, 'abarrotes')
    // Rótulo amarillo de la botica en el paño oblicuo.
    m.caja(.05, L - .05, 2.45, 3.25, 0, .16, 0xf0cf2e); m.texto('FARMACIA', .15, L - .15, 3, .36, 0x1f3f8f, .175); m.texto('SAN JUAN DE DIOS', .3, L - .3, 2.62, .15, 0xb2322f, .175)
  } })
  e.base(() => { e.caja(ini, 8.2, 3.3, HF, 0, v, bl); e.cara([[ini, 3.29, 0], [8.2, 3.29, 0], [8.2, 3.29, v], [ini, 3.29, v]], 0xcfcac0) })
  e.en(v, (m) => plantasFarmacia(m, [[ini + .2, ini + .75], [3.2, 4.75], [5.55, 7.3]], ini, 8.2)); e.derecha(8.19, 9, 0, (m) => m.pano(0, 9, 3.3, HF, 0xd8d4cb, .01))
  e.pano(ini, 8.2, .05, 3.3, rosaF, .01); juntas(e, ini, 8.2, .05, 3.3, .36, .3, 0xd8b9aa, .014)
  e.pano(3.4, 5.1, 1.1, 2.4, 0x2a2523, .02, 'cristal'); e.fino(() => { for (let s = 3.45; s < 5.1; s += .15) e.pano(s, s + .025, 1.1, 2.4, 0xc9a24f, .1); for (const y of [1.12, 1.75, 2.38]) e.pano(3.4, 5.1, y - .02, y + .02, 0xc9a24f, .104) })
  e.vano('porton', 5.75, 7.95, .15, 2.2, 0xa9713f, { hojas: 4, cuart: 4 }); e.pano(5.75, 7.95, 2.22, 2.55, 0x4a3a30, .03); e.fino(() => { for (let s = 5.85; s < 7.95; s += .16) e.pano(s, s + .05, 2.22, 2.55, 0xa9713f, .036) })
  e.banderola(2.75, 2.3, 3.05, .1, .85, 0xf0cf2e, [['FARMACIA', .14, 0x1f3f8f, .2], ['+', .3, 0x2f8a4c, -.12]]); e.medidor(8.05, 2.6)
})
const farmaciaOctSfeS = medido(0, 9.4, (e) => {
  const v = .35, fin = 9.4 - corteF / e.k
  achaflanada(e, { lado: 'der', P: V.cunaO, Q: V.cunaE, corte: corteF, H: 3.3, c: rosaF, fondo: 7 }); achaflanada(e, { lado: 'der', P: V.cunaO, Q: V.cunaE, corte: corteF, y0: 3.3, H: HF, c: bl, fondo: 7, techo: 0xa79f94 })
  e.base(() => e.caja(0, fin, 3.3, HF, 0, v, bl)); e.en(v, (m) => plantasFarmacia(m, [[.6, 2.4], [3.3, 5], [5.7, 6.7]], 0, fin)); e.izquierda(.01, 7, 0, (m) => m.trama(0, 7, 3.3, HF, 0xc9c4ba, 'cemento', 4, 4))
  e.pano(0, fin, .05, 3.3, rosaF, .01); juntas(e, 0, fin, .05, 3.3, .36, .3, 0xd8b9aa, .014); e.persiana(.6, 2.9, 2.6, 0x8d918f); e.ventana(3.8, 5.6, 1.1, 2.4, hierro, { hojas: 3, tile: 'cristal', reja: 0xc9a24f })
})

// Torre de vidrio malva: bahías quebradas, fajas crema y molduras ocres.
const cremaT = 0xe0cba0, ocreT = 0xd9a24a, vidT = 0x807789, pardT = 0x6b443c, HT = 22.6, plantasT = 7, corteT = 2.6, voT = 1.05, esqT = voT * .41
function lienzoTorre(m, L, k0 = 0) {
  m.pano(0, L, 3.2, HT, cremaT, 0)
  for (let k = k0; k < plantasT; k++) {
    const y = 4.55 + 2.6 * k, h = 1.42
    m.pano(.04, L - .04, y, y + h, L < 1.4 ? pardT : vidT, .014); m.caja(-.05, L + .05, y - .17, y - .02, -.02, .13, ocreT); m.caja(-.03, L + .03, y - .27, y - .17, -.02, .07, tinte(ocreT, .86)); m.pano(0, L, y - .68, y - .54, 0xf3e6c6, .012); m.pano(0, L, y - .98, y - .92, 0xc9b184, .01); m.pano(0, L, y + h, y + h + .1, 0xf0e2c0, .012)
    // Reflejos: cada hoja devuelve un tono distinto del cielo y de la calle.
    m.fino(() => { const n = Math.max(1, Math.round(L / .85)), w = (L - .08) / n; for (let i = 0; i < n; i++) { const q = (i * 7 + k * 5 + Math.round(L * 3)) % 6, c = L < 1.4 ? [0x6b3f38, 0x7d5046, 0x5a3634][q % 3] : [0x807789, 0x938896, 0x6e6577, 0xa89ea9, 0x7a686f, 0x8b8292][q], s = .04 + i * w; m.pano(s, s + w, y, y + h, c, .018); if (q % 2) m.cara([[s, y + h * .35, .022], [s + w, y + h * .6, .022], [s + w, y + h, .022], [s, y + h, .022]], tinte(c, 1.16)) } })
    m.fino(() => m.reticula(.04, L - .04, y, y + h, Math.max(1, Math.round(L / .85)), L > 1.6 ? [y + 1.05] : [], 0x3d2a2f, .03, .045))
  }
  m.caja(-.04, L + .04, HT - .16, HT + .04, -.1, .14, ocreT)
}
// Planta quebrada: cada par de puntos [s, d] es un paño de la torre.
function bahias(e, pts) {
  for (let i = 1; i < pts.length; i++) { const [a, da] = pts[i - 1], [b, db] = pts[i], L = Math.hypot(e.X(b) - e.X(a), db - da); medido(0, L, (m) => lienzoTorre(m, L))(e.g.plano(e.X(a), da, e.X(b), db), e.detalle) }
  e.base(() => { for (const [y, c] of [[3.2, 0xcbb68c], [HT, 0xb98d5a]]) for (let i = 1; i < pts.length; i++) { const [a, da] = pts[i - 1], [b, db] = pts[i]; e.cara([[a, y, -.2], [b, y, -.2], [b, y, db], [a, y, da]], c) } })
}
function bajoTorre(e, a, b, pilares) {
  vidriera(e, a, b, .35, 2.75, Math.round((b - a) / 1.2), [2.2], 0xcfcabd, 0x8fa39b, .02, 'espejo', .05); e.caja(a, b, 2.75, 3.2, -.3, .1, cremaT); e.caja(a, b, -.3, .35, -.3, .06, 0xbcae90)
  for (const s of pilares) { e.caja(s - .2, s + .2, 0, 3.2, -.15, .16, 0xddcfae); juntas(e, s - .2, s + .2, .1, 3.1, .4, .6, 0xb9a888, .165) }
}
const torreMalvaSfeS = medido(8.2, 18.3, (e) => {
  const fin = 18.3 - corteT / e.k, A = punto(e.g, ...hacia(V.cunaE, C.cunaEN, corteT)), sA = e.s0 + A[0] / e.k
  achaflanada(e, { lado: 'der', P: V.cunaE, Q: C.cunaEN, corte: corteT, H: HT - .05, c: cremaT, fondo: 9.5, techo: 0xb9683f, dibuja: (m, L) => { bajoTorre(m, 0, L, [.25, L - .25]); m.fino(() => { m.pano(.5, 1.4, 2.8, 3.1, 0xdfe5e3, .11) }) } })
  bahias(e, [[8.2, .1], [8.35, voT], [10.9, voT], [12.1, .1], [12.3, voT], [14.7, voT], [15.05, .15], [15.35, voT], [fin + esqT, voT], [sA + voT / e.k, A[1] + esqT]])
  bajoTorre(e, 8.2, fin, [8.4, 11.4, 13, fin - .1]); e.izquierda(8.21, 9.5, 0, (m) => { medianera(m, 9.5, HF, HT, { piso: 2.6 }) })
  // Remate: antepecho, cubierta anaranjada y casetas de ladrillo.
  e.base(() => { e.caja(9.5, 13.5, HT, HT + 1.9, -8.2, -3.4, tono(0xb8684c, 'ladrillo')); e.caja(9.3, 13.7, HT + 1.9, HT + 2.05, -8.4, -3.2, horm); for (const [s, h] of [[14.6, 1.1], [15.6, .8], [16.5, 1.2]]) e.caja(s, s + .3, HT, HT + h, -4.4, -4.1, tono(0xb8684c, 'ladrillo')) }); e.fino(() => { for (const s of [14.7, 15.7, 16.6]) e.linea(s, HT + .8, s + .1, HT + 2, .04, 0x7a5a48, -4.2) })
  // Jardineras de la acera, a la altura de la rodilla.
  for (const [a, b] of [[9.2, 11.6], [12.8, 14.6]]) { e.caja(a, b, 0, .42, .1, .55, 0xa9a090); e.caja(a + .1, b - .1, .36, .44, .18, .47, 0x6f5f48); e.base(() => { for (let s = a + .3; s < b - .15; s += .42) mataViva(e.g, e.X(s), .43, .325, .2, .36 + .14 * azar(s)) }) }
})
const torreMalvaTarSfeS = medido(0, 15.5, (e) => {
  const ini = corteT / e.k
  achaflanada(e, { lado: 'izq', P: V.cunaE, Q: V.cunaO, corte: corteT, H: HT - .05, c: cremaT, fondo: 9.5, techo: 0xb9683f })
  bahias(e, [[ini - esqT, voT], [5, voT], [5.3, .15], [5.6, voT], [8.4, voT], [9.5, .1], [9.7, voT], [12.2, voT], [12.5, .15], [12.8, voT], [15.4, voT], [15.5, .1]])
  bajoTorre(e, ini, 15.5, [ini + .1, 5.4, 9.2, 12.6, 15.3]); e.derecha(15.49, 9.5, 0, (m) => { medianera(m, 9.5, 5.5, HT, { piso: 2.6 }) })
})

// Edificio de ladrillo en obra de 6 de Octubre y su cerco.
const obraOctubreSfeS = medido(28.6, 35.7, (e) => {
  const H = 8.8, L = 0xb5694e
  e.base(() => { e.caja(28.65, 35.65, -.3, H, -9, -.1, L); for (const y of [3, 5.8, 8.55]) e.caja(28.6, 35.7, y, y + .26, -9, .02, horm); for (const s of [28.65, 32, 35.35]) e.caja(s, s + .3, 0, H + .9, -.3, .03, horm) }); e.trama(28.7, 35.6, .1, H, tono(L, 'ladrillo'), 'ladrillo', 2.3, 2.1, -.09)
  for (const y of [3.95, 6.7]) for (const [a, b] of [[29.4, 31.4], [32.8, 34.8]]) { e.pano(a, b, y, y + 1.35, 0x37302b, -.07); e.pano(a, a + (b - a) * .45, y, y + 1.35, 0x8c8577, -.06) }
  e.vano('chapa', 29.4, 31.6, .1, 2.6, 0x7c5a4a, { hojas: 2 }); e.vano('chapa', 33, 34, .1, 2.2, 0x6a6e70, { hojas: 1 }); for (const s of [28.64, 35.66]) e[s < 30 ? 'izquierda' : 'derecha'](s, 9, 0, (m) => medianera(m, 9, 3, H))
})

export const fachadasSanFelipeOeste = { ruinaSfeS, ruinaSoriaSfeS, torreDameroSfeS, rayosSfeS, remendadaSfeS, esquinaOcreSfeS, ocreOctubreSfeS, voladaColorSfeS, crudoMalvaSfeS, farmaciaSfeS, farmaciaOctSfeS, torreMalvaSfeS, torreMalvaTarSfeS, obraOctubreSfeS }
