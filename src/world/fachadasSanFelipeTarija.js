import { achaflanada, C, calvas, cubiertaEsquina, juntas, losaCrema, medido, pintada, rejaTijera, tinte, tono, V } from './piezasSanFelipe'
import { botella, estuche, golosinas, plancha, refrescos, ristra } from './generoCalle'
import { balda, filas } from './puestosHospital'
import { sobreMuro } from './surtidoTiendas'
import { random } from './path'

// Manzana al este del hospital: San Felipe, Tarija, Arce y Potosí. San
// Felipe y Potosí se midieron con s=0 en la esquina común de las dos calles o
// en Arce; Tarija, de San Felipe a Arce; Arce, desde Tarija.
const blanco = 0xf0eee8, hierro = 0x2f3032, verdeP = 0x23695a

// Mostrador del puesto rojo: refrescos, golosinas y ristras colgadas.
function generoPuesto(e) {
  const m = sobreMuro(e.g), r = random(29), a = e.X(35.66), b = e.X(37.2), rojo = 0x9c2f2f
  plancha(m, [e.X(35.6), .505], [e.X(37.3), .505], .06, .84, rojo, { paso: .16 })
  for (let s = a + .06, i = 0; s < a + .66; s += .09, i++) botella(m, s, .92, .2 + .05 * (i % 2), .032, .26, refrescos[i % refrescos.length])
  for (let s = a + .84; s < b - .06; s += .24) estuche(m, s, .925, .36, .2, .16, golosinas[Math.floor(r() * golosinas.length)], 5)
  for (const [y, d] of [[1.28, .2], [1.6, .2]]) balda(m, a, b, y, d, .18, 0xb9b0a0, r)
  filas(m, r, a, b, 1.285, .22, .12, .2, golosinas, { capas: 1 }); filas(m, r, a, b, 1.605, .22, .14, .2, golosinas, { capas: 1 })
  for (let s = a + .1; s < b; s += .3) ristra(m, s, 2.12, .5, 3, .1, .13, golosinas[Math.floor(r() * golosinas.length)], r)
}

// Arco de medio punto con jambas: tímpano, rosca y hojas hasta la imposta.
function arcoPlano(e, a, b, y0, ya, c, rosca, { t = .24, d = .1, f = 1, n = 10, tim = tinte(c, .7) } = {}) {
  const m = (a + b) / 2, r = (b - a) / 2, R = r * e.k * f, p = (i, q) => { const w = Math.PI * i / n; return [m - Math.cos(w) * (r + q / e.k), ya + Math.sin(w) * (R + q)] }
  e.base(() => { for (let i = 0; i < n; i++) { e.cara([[m, ya, .02], [...p(i, 0), .02], [...p(i + 1, 0), .02], [m, ya, .02]], tim); e.cara([[...p(i, 0), d], [...p(i + 1, 0), d], [...p(i + 1, t), d], [...p(i, t), d]], rosca); e.cara([[...p(i, 0), .02], [...p(i + 1, 0), .02], [...p(i + 1, 0), d], [...p(i, 0), d]], tinte(rosca, .8)) } for (const s of [a - t / e.k, b]) e.caja(s, s + t / e.k, y0, ya, 0, d, rosca); e.pano(a, b, y0, ya, c, .02) })
}

// ---------------------------------------------------------- San Felipe sur
const casaBlancaSfeS = medido(8.7, 22.3, (e) => {
  const c = 0xdad8d2, pie = 0x9b9a96, H = 4.95
  e.trama(8.7, 22.3, 1.4, H, tono(c, 'estuco'), 'estuco', 3, 3, .006); e.trama(8.7, 22.3, .04, 1.4, tono(0xb9b7b1, 'piedra'), 'piedra', 2.6, 1.4, .02); for (const [y, h, d, col] of [[4.05, .1, .1, 0xc9c6bf], [4.42, .1, .16, 0xc9c6bf], [H - .1, .16, .34, 0xa5a199]]) e.caja(8.7, 22.3, y, y + h, -.1, d, col); e.pano(8.7, 22.3, 4.52, H - .1, 0xa19c92, .014)
  // Portal de arco verde con fábrica de piedra.
  arcoPlano(e, 14.4, 15.75, .1, 2.45, 0x5f9b57, pie, { t: .3, tim: 0x6b4632 }); e.fino(() => { for (let s = 14.5; s < 15.75; s += .155) e.pano(s, s + .02, .1, 2.42, 0x4a7f45, .03); e.pano(15.05, 15.1, .1, 2.42, 0x3f6f3b, .034); for (const y of [.7, 1.6, 2.38]) e.pano(14.4, 15.75, y, y + .08, 0x6fae66, .034); for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.linea(15.075, 2.46, 15.075 + Math.cos(t) * .66, 2.46 + Math.sin(t) * .66, .03, 0x4e3222, .03) } })
  for (const [a, b, y1, col, g] of [[10.45, 11.45, 3.05, 0xb5b5b0, pie], [18.35, 19.35, 3, 0x5f8fb5, pie]]) { e.marco(a, b, .1, y1, .18, g, .07); e.caja(a - .45, b + .45, y1 + .3, y1 + .44, 0, .2, g); e.persiana(a, b, y1 - .5, col, .25); e.pano(a, b, y1 - .5, y1, tinte(col, .72), .03) }
  for (const [a, b, y0, y1, col] of [[12.3, 13.3, 1.75, 2.5, 0xe6e4de], [20.4, 21.6, 1.35, 2.05, 0x8d8f3f]]) { e.ventana(a, b, y0, y1, col, { hojas: 3, tile: 'cristal', reja: col }); e.caja(a - .08, b + .08, y0 - .12, y0 - .01, 0, .12, 0xb5b2ab) }
  for (const s of [16.1, 16.45, 16.95]) e.medidor(s, 1.55); e.marco(16.3, 16.65, .55, 1.1, .04, 0x5a5752, .05, true); e.fino(() => { e.linea(16.2, 1.8, 16.2, 3.85, .03, 0x3a3a3a, .04); e.linea(16.6, 1.8, 16.6, 3.75, .03, 0x3a3a3a, .04); e.linea(14.7, 4, 22, 3.65, .025, 0x2f2f2f, .06); e.pano(18.75, 19, 3, 3.5, 0x5a7a6a, .23) }); e.tubo(13.6, 1.5, 4.8, 0xc5c2bb, .06); calvas(e, 9, 22, 1.5, 3.8, 9, 0xb7b3aa, .012)
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .3, color: 0x8b8781, fondo: 7.5 }, H + .05)
})
// Casa vieja de adobe y piedra, con media cubierta vencida.
const casaHundidaSfeS = medido(22.3, 33.5, (e) => {
  const c = 0x958269, H = 4.35, pie = 0x8a7a64
  e.trama(22.3, 33.5, 1, H, tono(c, 'estuco'), 'estuco', 1.8, 1.8, .006); e.trama(22.3, 33.5, .04, 1.05, tono(0x8f8270, 'piedra'), 'piedra', 2, 1, .025); e.pano(29.9, 33.4, 1.05, 3.7, 0xa79379, .012); for (const [y, h, d] of [[3.75, .1, .12], [3.9, .08, .18]]) e.caja(22.3, 29.6, y, y + h, 0, d, 0xa5957c)
  e.pano(22.3, 33.5, 4.02, H, 0x4b3a2e, .014); e.fino(() => { for (let s = 22.5; s < 33.4; s += .55) e.caja(s, s + .12, 4.1, 4.24, .02, .34, 0x5b4636) })
  arcoPlano(e, 25.35, 26.5, .15, 2.35, 0x5b3a31, 0x7d6f5c, { t: .24, tim: 0x8d8a80 }); e.fino(() => { for (const s of [25.55, 25.95, 26.3]) e.pano(s, s + .02, .15, 2.35, 0x3f2822, .03); e.pano(25.9, 25.95, .15, 2.35, 0x2f1f1a, .034) })
  e.vano('tablas', 28.05, 28.65, .15, 2.2, 0x5d3a30, { hojas: 1 }); e.marco(28.05, 28.65, .15, 2.2, .14, pie, .05); e.vano('porton', 30.45, 31.5, .45, 2.65, 0x5a3026, { hojas: 2, cuart: 4 }); e.marco(30.45, 31.5, .3, 2.65, .2, 0xb3a48c, .06); e.caja(30.1, 31.85, .0, .42, 0, .3, 0x9a8d7a); e.pano(30.3, 31.8, 2.95, 3.5, 0xc3b8a4, .02)
  calvas(e, 22.5, 33.3, .6, 3.8, 26, 0xb19c80, .013); calvas(e, 23, 33, .3, 2.4, 14, 0x6f604e, .012); pintada(e, 27, 27.9, 1.6, 0x8a3a3a, 1)
  // Un faldón entero y otro a medio caer, con las vigas al aire.
  e.tejado({ tipo: 'chapa', sube: .75, vuelo: .38, color: 0x7d7468, fondo: 7 }, H + .02, 22.3, 29.4); e.base(() => { e.cara([[29.4, H + .05, .3], [33.5, H - .1, .3], [33.5, H + .2, -3], [29.4, H + .75, -3.4]], 0x6b6257); e.cara([[29.4, H - .9, -3.6], [33.5, H - 1.3, -3.6], [33.5, H - .7, -7], [29.4, H - .4, -7]], 0x5f564c) }); e.fino(() => { for (let s = 29.8; s < 33.4; s += .8) e.caja(s, s + .1, H + .1, H + .24, -6.6, .1, 0x6b513c) })
})
// Esquina amarilla con Tarija: chaflán con reja plegable y chapa a cuatro aguas.
const amar = 0xd2ab5c, HY = 3.95, corteY = 2.6, cubY = { P: V.hospital, corte: corteY, y: HY, sube: 1.45, vuelo: .5, fondo: 7.4, c: 0x77716b, canto: 0x4a423c }
const amarillaSfeS = medido(33.5, 41.3, (e) => {
  const fin = 41.3 - corteY / e.k, o = { lado: 'der', ...cubY, Q: V.arce }
  achaflanada(e, { ...o, H: HY, c: amar, fondo: 7.4, techo: null, losa: losaCrema, dibuja: (m, L) => {
    m.trama(0, L, .6, HY, tono(amar, 'estuco'), 'estuco', 2.4, 2.4, .006); m.pano(0, L, .04, .7, 0xe6e2d8, .012)
    m.pano(1, 2.6, .05, 2.75, 0xcbbf9f, .02); m.fino(() => { m.pano(1.05, 2.1, .1, 2.2, 0xb9ad8d, .03); for (let s = 1.1; s < 2.1; s += .16) m.pano(s, s + .02, .1, 2.2, 0x9a8f73, .034) }); rejaTijera(m, .75, 1.5, 2.75, 0x2b2a28, .1); rejaTijera(m, 2.3, 2.75, 2.75, 0x2b2a28, .1); m.caja(.7, 2.8, 2.72, 2.84, 0, .1, 0x9a7a3a); m.ventana(1.5, 2.2, 3.15, 3.55, 0x4a5a50, { hojas: 2, tile: 'cristal' })
  } }); cubiertaEsquina(e, o)
  e.trama(33.5, fin, .7, HY, tono(amar, 'estuco'), 'estuco', 2.4, 2.4, .006); e.pano(33.5, fin, .04, .75, 0xe6e2d8, .012); e.ventana(34.1, 35, 1.55, 2.9, 0xe9e6de, { hojas: 3, cuadros: 4, tile: 'cristal' }); e.fino(() => { for (let k = 0; k <= 4; k++) e.pano(34.1 + k * .225 - .02, 34.1 + k * .225 + .02, 1.55, 2.9, 0xefece4, .13) })
  // Puesto de comidas: caseta roja abierta y toldo azul sobre palos.
  e.base(() => { e.cara([[35.4, 2.35, .06], [37.4, 2.35, .06], [37.4, 2.15, .58], [35.4, 2.15, .58]], 0x3f55a5); e.caja(35.4, 37.4, 2.02, 2.16, .56, .59, 0x35498f); e.caja(35.6, 37.3, .05, .85, .05, .5, 0x9c2f2f); e.caja(35.55, 37.35, .85, .92, .03, .55, 0xc9c3b6); e.caja(37.25, 37.4, .05, 2.1, .05, .5, 0xb23434) }); e.fino(() => { for (const s of [35.45, 37.35]) e.caja(s - .025, s + .025, 0, 2.2, .52, .57, 0x7a6a54); generoPuesto(e) })
})
const amarillaTarSfeS = medido(0, 18.8, (e) => {
  const ini = corteY / e.k, o = { lado: 'izq', ...cubY, Q: C.potosiS, chaflan: false }
  achaflanada(e, { ...o, H: HY, c: amar, fondo: 7.4, techo: null }); cubiertaEsquina(e, { ...o, sube: 1.45 })
  e.trama(ini, 18.8, .8, HY, tono(0xcbb480, 'estuco'), 'estuco', 2.4, 2.4, .006); e.pano(ini, 18.8, .04, .82, 0xe9e6dd, .012); e.fino(() => { for (let y = .24; y < .8; y += .2) e.pano(ini, 18.8, y, y + .015, 0xc9c4b8, .016); e.pano(12.6, 18.8, 3, 3.06, 0xb08f4a, .014) })
  for (const [a, b, y0, y1] of [[8.7, 9.4, 1.4, 2.7], [13, 13.9, 1.1, 1.8]]) { e.pano(a - .1, b + .1, y0 - .1, y1 + .1, 0xa9864a, .012); e.ventana(a, b, y0, y1, 0x5b4a38, { hojas: 2, cuadros: 3, tile: 'cortina', reja: 0x4a3f36 }) }
  e.vano('porton', 16.75, 17.5, .15, 2, 0x7d2434, { hojas: 2, cuart: 2, vidrio: .4 }); e.marco(16.75, 17.5, .1, 2, .1, 0xa9864a, .04); e.marco(15.3, 15.65, .5, 1, .04, 0x55504a, .05, true); e.tubo(8.6, .1, 3.7, 0x9a7f42, .05)
})

// -------------------------------------------------------- Tarija, este
// Torre blanca de miradores quebrados y columna cóncava de vidrio.
const miradoresTarijaSfeS = medido(18.9, 29.9, (e) => {
  const H = 15.4, bl = 0xe4e2dc, gr = 0x7c2f38, rojo = 0xa3474a, fondo = 12, v = .9, paso = 2.8, vid = 0x3d4a50, roble = 0xb98246
  e.base(() => { e.caja(18.95, 29.85, -.3, H, -fondo, 0, bl); e.caja(18.95, 24, H, H + 1.1, -fondo, -2, bl); e.caja(18.95, 29.85, H - .05, H + .1, -fondo, .1, 0xb5b1a8) })
  // Medianera norte sin huecos y retorno de bandas a la calle.
  e.izquierda(18.94, fondo, 0, (m) => m.trama(0, fondo, 3.6, H, tono(0xe6e4de, 'cemento'), 'cemento', 5, 5)); e.derecha(29.86, fondo, 0, (m) => m.trama(0, fondo, 6.5, H, tono(0xb3aba0, 'cemento'), 'cemento', 5, 5))
  // Dos bahías facetadas: tres paños, uno de ellos adelantado.
  const bahia = (P) => {
    for (let i = 1; i < P.length; i++) { const [a, da] = P[i - 1], [b, db] = P[i], L = Math.hypot(e.X(b) - e.X(a), db - da); medido(0, L, (m) => {
      m.pano(0, L, 3.1, H, bl, 0)
      for (let k = 0; k < 4; k++) { const y = 4.65 + paso * k; m.pano(.02, L - .02, y, y + 1.55, tinte(vid, .85 + .18 * ((i + k) % 3)), .012, 'espejo'); m.caja(-.03, L + .03, y - .24, y, -.02, .1, rojo); for (const q of [y - .5, y - .85, y + 1.7]) m.pano(0, L, q, q + .06, gr, .012); m.fino(() => m.reticula(.02, L - .02, y, y + 1.55, Math.max(1, Math.round(L / .9)), [], 0x2b3034, .03, .04)) }
      m.caja(-.03, L + .03, H - .12, H + .1, -.1, .08, rojo)
    })(e.g.plano(e.X(a), da, e.X(b), db), e.detalle) }
    e.base(() => { for (const y of [3.1, H]) for (let i = 1; i < P.length; i++) if (P[i][0] > P[i - 1][0]) e.cara([[P[i - 1][0], y, 0], [P[i][0], y, 0], [P[i][0], y, P[i][1]], [P[i - 1][0], y, P[i - 1][1]]], 0xc9c5bc) })
  }
  bahia([[18.95, .1], [19.5, v], [20.7, v], [21.3, v - .25], [21.9, v - .25], [21.9, 0]]); bahia([[26.2, 0], [26.2, v - .3], [27.6, v - .3], [28.2, v], [29.85, v], [29.86, .05]])
  // Paño alto de vidrio gris entre marcos rojos, con reflejos verticales.
  e.base(() => { e.caja(21.9, 24.95, 3.1, H - .4, 0, .3, 0x78827f); e.caja(21.9, 22.12, 3.1, H, 0, .8, bl); e.caja(22.12, 22.26, 3.1, H - .2, 0, .72, rojo); e.caja(24.88, 25.02, 3.1, H - .2, 0, .82, rojo); e.caja(25.02, 25.3, 3.1, H + .3, 0, .62, tinte(rojo, .82)); e.caja(21.9, 25.3, H - .45, H + .1, 0, .7, bl); e.caja(18.95, 29.85, 2.98, 3.12, 0, .74, 0xa9713f) })
  e.fino(() => { [0x8f9a97, 0x6a7471, 0xb3bcb9, 0x7e8886, 0x9fa9a5, 0x66706d, 0x87928e].forEach((c, i) => e.pano(22.3 + i * .368, 22.3 + (i + 1) * .368, 3.12, H - .45, c, .305)); [0xc3cbc8, 0x55605e].forEach((c, i) => e.pano(23.12 + i * 1.05, 23.2 + i * 1.05, 3.12, H - .45, c, .31)); for (let y = 4.55; y < H - .8; y += 1.4) e.pano(22.26, 24.88, y, y + .035, 0x59625f, .315) })
  e.pano(25.25, 26.2, 3.1, H, bl, .02); for (let k = 0; k < 5; k++) { const y = 3.2 + paso * k; e.caja(26.6, 27.3, y, y + .8, v - .32, v - .2, rojo); e.pano(25.25, 26.2, y + .35, y + .41, gr, .026) }
  // Bajo claveteado: portones de roble, reja de sol y sillares.
  e.pano(18.9, 29.9, .05, 3.1, 0xdedcd6, .006); juntas(e, 18.9, 29.9, .05, 3.1, 1.1, .45, 0x5f6a68, .012, .02)
  for (const [a, b, n] of [[19.05, 21.3, 6], [25.75, 28.05, 6], [22.15, 22.85, 2]]) { e.pano(a - .05, b + .05, .1, 2.95, 0x33291f, .012); e.vano('porton', a, b, .15, 2.45, roble, { hojas: n, cuart: 7 }); e.pano(a, b, 2.5, 2.9, 0x3a3f40, .03, 'cristal') }
  e.pano(23.35, 24.95, 1.2, 2.75, 0x23282a, .02); e.fino(() => { const m = 24.15, y = 1.97, g = 0x8a8375; for (const q of [.72, .4]) for (const [u, w] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) e.linea(m + u * q, y, m, y + w * q, .035, g, .11); for (let i = -2; i <= 2; i++) e.linea(m + .28 + i * .06, y - .4 + i * .1, m + .5 + i * .06, y - .18 + i * .1, .03, g, .11); e.linea(m - .72, y, m + .72, y, .025, g, .11); e.linea(m, y - .72, m, y + .72, .025, g, .11); e.marco(23.35, 24.95, 1.2, 2.75, .05, 0x111214, .1, true); for (let s = 23.5; s < 24.9; s += .2) e.pano(s, s + .02, 1.2, 2.75, 0x111214, .095) }); e.marco(24.75, 25.15, .3, .75, .04, 0x55504a, .05, true); e.medidor(21.65, 1.75); e.medidor(25.45, 1.75)
  e.pano(28.75, 29.8, 1.5, 3.05, 0xc79a55, .014); e.pano(28.6, 29.9, .05, .55, 0x4f7480, .02)
})

// Casona blanca con líneas verdes y paños ocres.
const clasicaTarijaSfeS = medido(29.9, 42.3, (e) => {
  const c = 0xe6e5df, ocre = 0xcfb28a, H = 6.9, lin = 0x7fa39a
  e.trama(29.9, 42.3, .05, H, tono(c, 'cemento'), 'cemento', 4, 4, .006); e.pano(29.9, 42.3, .04, .68, 0x3f6f6f, .012); e.fino(() => { for (const y of [1.55, 2.15, 2.75, 3.3, 4.45, 5, 5.55]) for (let s = 30, i = 0; s < 42; s += 2.05, i++) if ((i + Math.round(y * 3)) % 4) e.pano(s, s + 1.7, y, y + .035, lin, .012) })
  e.caja(29.9, 42.3, 3.45, 3.56, 0, .14, 0xc9cfc9); e.caja(29.9, 42.3, 5.85, 5.95, 0, .1, 0xc9cfc9); e.caja(29.9, 42.3, 6.05, 6.35, 0, .08, 0xdad7cc); e.fino(() => { for (const s of [34.2, 34.6, 35, 37.8, 38.2, 38.7]) e.caja(s, s + .22, 6, 6.35, .05, .14, 0xd0cdc2) })
  for (const [a, b] of [[33, 33.65], [36.3, 37.3], [40.2, 41.3]]) for (const [y0, y1] of [[1.3, 2.9], [4, 5.55]]) e.pano(a, b, y0, y1, ocre, .012)
  // Arco ciego de laja con el ventanuco enrejado.
  arcoPlano(e, 33.75, 35.85, .75, 2.05, 0xe9e8e2, 0xc4a47c, { t: .3, d: .06, f: 1, tim: 0xe9e8e2 }); e.caja(33.3, 34.2, .1, .8, 0, .12, 0xc4a47c); e.caja(35.6, 37.2, .1, .72, 0, .1, 0xc4a47c); e.ventana(34.25, 35.35, 1.3, 1.92, verdeP, { hojas: 3, tile: 'cristal', reja: verdeP }); e.caja(33.4, 36.2, 3.4, 3.56, 0, .32, 0xc9c9c2); e.caja(34.6, 34.95, 3.56, 4.2, 0, .12, c)
  e.ventana(34.2, 35.4, 4.35, 5.15, verdeP, { hojas: 3, cuadros: 2, tile: 'visillo' }); e.caja(34.1, 35.5, 4.2, 4.33, 0, .14, 0xb9beb8)
  for (const [a, b] of [[30.3, 31.3], [38, 39.1]]) { e.marco(a, b, 3.7, 5.7, .2, 0xeceae4, .06); e.vano('balconera', a, b, 3.68, 5.65, verdeP); e.caja(a - .4, b + .4, 3.5, 3.64, 0, .5, 0xc9cfc9); e.baranda(a - .35, b + .35, 3.64, .46, .85, verdeP, true) }
  for (const [a, b] of [[30.45, 31.4], [38.1, 39.25]]) { e.marco(a, b, .1, 2.95, .22, 0xeceae4, .06); e.vano('porton', a, b, .12, 2.1, verdeP, { hojas: 2, cuart: 3, vidrio: .45 }); e.pano(a, b, 2.14, 2.9, 0x4a5f5a, .03, 'cristal'); e.fino(() => { for (let s = a + .1; s < b; s += .15) e.pano(s, s + .02, 2.14, 2.9, verdeP, .06) }) }
  e.tejado({ tipo: 'teja', sube: 1.2, vuelo: .5, color: 0x8a7258, fondo: 7.5 }, H + .02); e.tubo(42.15, .1, 6.6, 0xd6d4cc, .06)
})

// Casa coral de pilastras blancas y pretil en ondas, con su portón y su ala.
const coralC = 0xc67a70
function ondas(e, a, b, y, alto, n) { e.base(() => { const w = (b - a) / n; for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const u = (q) => Math.abs(Math.cos(Math.PI * q / 8)), p = a + (i + j / 8) * w, q = p + w / 8, h0 = y + alto * u(j), h1 = y + alto * u(j + 1); e.cara([[p, y - .5, .03], [q, y - .5, .03], [q, h1, .03], [p, h0, .03]], coralC); e.cara([[p, h0 - .02, .08], [q, h1 - .02, .08], [q, h1 + .13, .08], [p, h0 + .13, .08]], blanco); e.cara([[p, h0 + .13, .08], [q, h1 + .13, .08], [q, h1 + .13, -.16], [p, h0 + .13, -.16]], 0xdeddd6) } }) }
const coralSfeS = medido(46.7, 60.1, (e) => {
  const v = .55, fondo = 9
  e.base(() => {
    e.caja(46.75, 52.9, -.3, 7.6, -fondo, 0, coralC); e.caja(46.7, 52.9, 3.35, 7.6, 0, v, coralC); e.caja(46.7, 52.9, 3.2, 3.5, 0, v + .06, blanco); e.caja(56.5, 60.05, -.3, 6.1, -fondo, 0, coralC); e.caja(56.3, 60.1, 2.6, 6.1, 0, v, coralC); e.caja(56.3, 60.1, 2.45, 2.72, 0, v + .06, blanco); e.caja(56.3, 60.1, 5.7, 6.15, -fondo, v + .06, blanco)
    e.caja(52.9, 56.5, -.3, .04, -fondo, 0, 0xa79f92); e.caja(52.9, 56.5, -.3, 3.4, -fondo - .2, -fondo, 0xb7a08c); e.caja(46.75, 52.9, 7.55, 7.65, -fondo, 0, 0xa79f92)
  })
  e.en(v, (m) => {
    ondas(m, 46.7, 52.9, 7.75, .7, 3); m.caja(46.7, 52.9, 6.75, 6.95, 0, .08, blanco); for (const s of [46.85, 48.8, 50.9, 52.75]) m.caja(s - .14, s + .14, 3.5, 8.3, 0, .12, blanco)
    for (const [a, b, n] of [[47.35, 48.45, 2], [49.05, 50.7, 3], [51.1, 52.5, 3]]) { m.ventana(a, b, 4.75, 6.6, 0xeeece6, { hojas: n, cuadros: 2, tile: 'cortina' }); m.caja(a - .06, b + .06, 4.62, 4.74, 0, .1, blanco) } m.fino(() => { for (const y of [6.15, 6.4]) m.pano(46.72, 47.15, y, y + .08, blanco, .03); for (let i = 0; i < 3; i++) m.linea(47.6 + i * 2.1, 7.1, 47.85 + i * 2.1, 7.75, .05, 0xd9d6ce, .05) })
    for (const s of [56.45, 57.7, 59.95]) m.caja(s - .14, s + .14, 2.7, 6, 0, .12, blanco); for (const [a, b] of [[56.75, 57.45], [58.1, 59]]) { m.ventana(a, b, 3.9, 5.7, 0xeeece6, { hojas: 2, cuadros: 2, tile: 'cortina' }) } m.fino(() => { for (const y of [5.3, 5.5]) m.pano(59.3, 59.75, y, y + .08, blanco, .03) })
  })
  e.base(() => { const n = 14; for (let i = 0; i < n; i++) { const s = 56.3 + 3.8 * i / n, w = 3.8 / n, h = (q) => 6.35 + .09 * Math.sin(q * Math.PI * 2 / 3.6); e.cara([[s, h(i) , v + .3], [s + w, h(i + 1), v + .3], [s + w, h(i + 1) + .4, -4], [s, h(i) + .4, -4]], i % 2 ? 0xb98a7a : 0xa67869) }
    // Costados y caída trasera de la chapa.
    for (const s of [56.3, 60.1]) e.cara([[s, 6.15, v], [s, 6.15, -4], [s, 6.75, -4], [s, 6.35, v]], coralC); e.cara([[56.3, 6.75, -4], [60.1, 6.75, -4], [60.1, 6.15, -fondo], [56.3, 6.15, -fondo]], 0xa67869) })
  // Bajo de laja, rejas, puerta de roble y portón negro del patio.
  e.laja(46.7, 52.9, .04, 1.35, 0x6d6450, 0x4f493c, .02); e.pano(46.7, 52.9, 1.35, 3.2, coralC, .008); for (const [a, b] of [[47.65, 48.65], [51.05, 52.3]]) e.ventana(a, b, 1.55, 3, 0xe9e6de, { hojas: 2, tile: 'cortina', reja: 0x1f2022 }); e.marco(49.45, 50.4, .1, 3, .06, 0x7a4a28, .05); e.vano('porton', 49.45, 50.4, .15, 2.35, 0xb5742f, { hojas: 1, cuart: 4 }); e.pano(49.45, 50.4, 2.4, 2.95, 0x3a3f40, .03, 'cristal')
  e.base(() => { e.caja(52.95, 53.5, 0, 1.25, -.3, .05, 0xdad8d0); e.caja(53.6, 56.45, .08, 1.95, -.1, -.03, 0x2b2c2e) }); e.fino(() => { for (let s = 53.65; s < 56.4; s += .14) e.pano(s, s + .04, .1, 2.15, 0x17181a, -.02); for (const y of [.3, 1.1, 1.85]) e.pano(53.6, 56.45, y, y + .06, 0x17181a, -.016) })
  e.vano('porton', 56.65, 57.55, .15, 2.2, 0x8a3d30, { hojas: 1, cuart: 4 }); e.ventana(58, 59.2, 1, 2.3, 0xe9e6de, { hojas: 2, tile: 'cortina', reja: 0x1f2022 }); e.marco(58, 59.2, 1, 2.3, .08, blanco, .05, true)
})

// Casa blanca con portada de piedra y bandera; su vecina de cuerpo volado.
const portadaTarijaSfeS = medido(75.9, 80.6, (e) => {
  const pie = 0xa08064, H = 7.9
  e.trama(75.9, 80.6, .05, H, tono(0xe9e7e2, 'cemento'), 'cemento', 4, 4, .006); e.caja(75.9, 80.6, H - .08, H + .08, -.2, .08, 0x9a8a78); e.caja(75.95, 76.25, 0, 4.2, 0, .12, pie); for (const [y, h, d] of [[4.05, .12, .12], [4.2, .18, .22]]) e.caja(75.9, 80.7, y, y + h, 0, d, pie)
  e.marco(78.35, 79.45, 0, 2.9, .3, pie, .12); e.caja(77.9, 79.9, 3.2, 3.45, 0, .26, pie); e.caja(78.05, 79.75, 3.1, 3.2, 0, .18, tinte(pie, .9)); e.vano('porton', 78.35, 79.45, .1, 2.3, 0x5d3a34, { hojas: 2, cuart: 1 }); e.pano(78.35, 79.45, 2.35, 2.88, 0x3a3f40, .03, 'cristal'); e.fino(() => { e.pano(78.74, 79.02, 2.48, 2.68, 0x2f5f86, .05); e.texto('45', 78.76, 79, 2.58, .15, 0xf0f2f2, .056) })
  e.ventana(77.45, 79.25, 5.85, 6.85, 0x6a4a3c, { hojas: 4, cuadros: 2, tile: 'cortina' }); e.ventana(77.8, 79.1, 3.65, 4.5, 0x6a4a3c, { hojas: 2, tile: 'cortina' }); e.zocalo(.3, 0x8d8578, 'piedra'); e.medidor(80.05, 1.55); e.marco(76.5, 76.9, .15, .65, .04, 0x55504a, .05, true)
  e.fino(() => { e.linea(78.6, 3.6, 78.15, 5.8, .035, 0xe2ddd0, .4); e.g.plano(e.X(78.15), .42, e.X(77.1), .55).flag(.02, 5.1, 0, .95, .85, [0xc22b32, 0xf2c230, 0x1e7d4b]) }); calvas(e, 76.4, 80.4, .8, 3.6, 5, 0xc9c4ba, .012)
})
const voladaTarijaSfeS = medido(80.6, 90.4, (e) => {
  const c = 0xe6e4de, v = .7, gr = 0x7c3038, cr = 0xd9cfb8
  const teja = 0x9a4038, alero = (a, b, y, d) => { e.caja(a, b, y - .04, y + .02, -.2, d, 0xeeece6); e.caja(a - .04, b + .04, y, y + .16, d - .1, d + .04, teja); e.cara([[a, y + .16, d], [b, y + .16, d], [b, y + 1.25, -4.4], [a, y + 1.25, -4.4]], teja); e.cara([[b, y, -.2], [b, y, -4.4], [b, y + 1.22, -4.4], [b, y + 1.22, -4.4]], c); e.cara([[a, y, -4.4], [a, y, -.2], [a, y + 1.22, -4.4], [a, y + 1.22, -4.4]], c); e.cara([[b, y + 1.25, -4.4], [a, y + 1.25, -4.4], [a, y, -8.2], [b, y, -8.2]], tinte(teja, .9)) }
  e.base(() => { e.caja(80.65, 83.6, -.3, 5.8, -8, 0, c); alero(80.6, 83.55, 5.8, .5); e.caja(83.6, 90.35, -.3, 5.4, -8, 0, cr); e.caja(83.6, 90.3, 2.65, 5.4, 0, v, c); alero(83.6, 90.4, 5.4, v + .5); e.cara([[83.6, 2.64, 0], [90.3, 2.64, 0], [90.3, 2.64, v], [83.6, 2.64, v]], 0xc9c4b8); for (const s of [84.1, 89.9]) e.cara([[s - .08, 2.3, .02], [s + .08, 2.3, .02], [s + .08, 2.64, v - .1], [s - .08, 2.64, v - .1]], c) })
  e.ventana(81.2, 83.1, 4.05, 5.2, 0x7a4238, { hojas: 4, cuadros: 2, tile: 'cortina' }); e.en(v, (m) => { for (const [a, b, n] of [[84.3, 86, 4], [86.75, 89.2, 6]]) { m.ventana(a, b, 3.72, 4.85, 0x7a4238, { hojas: n, cuadros: 2, tile: 'cortina' }); m.caja(a - .05, b + .05, 3.62, 3.71, 0, .06, 0xefede7) } })
  // Portón rayado en granate y blanco.
  e.pano(81.05, 83.35, .1, 2.75, 0xe6ddd8, .03); e.fino(() => { for (let s = 81.1; s < 83.3; s += .2) e.pano(s, s + .11, .12, 2.7, gr, .04); for (const s of [81.7, 82.55]) e.pano(s, s + .28, 1.1, 1.3, 0xf0eee8, .05); e.pano(82.18, 82.22, .1, 2.75, 0x4a2a2c, .05); e.pano(83.45, 83.75, .4, .9, 0xc9c6bd, .03) }); e.caja(80.95, 83.45, 2.7, 2.85, 0, .06, gr); e.tubo(83.6, .1, 5.4, 0x8a3f3a, .14)
  e.vano('porton', 86.5, 87.5, .15, 2.05, 0x7d3032, { hojas: 1, cuart: 4 }); e.marco(86.5, 87.5, .1, 2.35, .28, 0xefece4, .05); e.pano(86.5, 87.5, 2.08, 2.35, 0x3a3230, .03); e.zocalo(.35, 0x9a9184, 'piedra', 83.6, 90.4); pintada(e, 88.2, 89.5, .85, 0x9a958a, 1); e.pano(83.7, 90.3, .35, 2.65, cr, .006)
})
// Esquina crema con Arce: Tarija cae y la casa conserva una sola coronación,
// así que las alturas se cuentan desde la cota del vértice.
const cremaZ = 0xdcd0b2, ocreZ = 0xd8bd92, HZ = 5.6, corteZ = 1.9, cornZ = 0xe9e3d4
const cremaArceTarSfeS = medido(90.4, 101.5, (e) => {
  const fin = 101.5 - corteZ / e.k
  achaflanada(e, { lado: 'der', P: V.arce, Q: C.arceE, corte: corteZ, H: HZ, c: cremaZ, fondo: 8, techo: 0xa5a095, losa: losaCrema, dibuja: (m, L) => { m.trama(0, L, .5, HZ, tono(ocreZ, 'estuco'), 'estuco', 2, 2, .006); m.zocalo(.45, 0x8f887b, 'piedra'); m.marco(L * .2, L * .74, 3.15, 4.05, .09, 0xf0ece2, .05, true); m.ventana(L * .2, L * .74, 3.15, 4.05, verdeP, { hojas: 3, cuadros: 1 }); m.caja(L * .14, L * .8, 2.98, 3.08, 0, .16, ocreZ); m.vano('porton', L * .16, L * .6, .1, 1.95, 0x7d2834, { hojas: 1, cuart: 3 }); m.marco(L * .16, L * .6, .1, 1.95, .09, 0xf0ece2, .05); m.caja(0, L, HZ - .04, HZ + .14, -.2, .1, cornZ) } })
  e.trama(90.4, fin, .5, HZ, tono(cremaZ, 'cemento'), 'cemento', 4, 4, .006); e.caja(90.4, fin, HZ - .04, HZ + .14, -.2, .1, cornZ); e.laja(90.4, fin, .04, .5, 0x8a8880, 0xd9d7cf, .02)
  for (const [a, b, y0, y1] of [[91.5, 93.1, 3.2, 4.15], [94.7, 96.3, 3.2, 4.15], [92.95, 94.7, .95, 1.95]]) { e.marco(a, b, y0, y1, .09, 0xeeebe2, .05, true); e.ventana(a, b, y0, y1, verdeP, { hojas: 4, cuadros: 2, tile: 'visillo' }) } e.fino(() => { for (let y = 1.02; y < 1.92; y += .13) e.pano(92.95, 94.7, y, y + .03, 0x2f5a4e, .13) }); pintada(e, 95, 96.2, 1, 0x23242a, 1); pintada(e, 98.4, 99.4, 1.2, 0xb7b0a0, 1)
})

// -------------------------------------------------------------------- Arce
const ocreArceSfeS = medido(3, 11.5, (e) => {
  const ini = 3 + corteZ / e.k, H = HZ
  achaflanada(e, { lado: 'izq', P: V.arce, Q: V.hospital, corte: corteZ, H, c: ocreZ, fondo: 7, techo: 0xa5a095 }); e.trama(ini, 11.5, .05, H, tono(ocreZ, 'cemento'), 'cemento', 3, 3, .006); e.zocalo(.5, 0x9a958a, 'sillar', 8.9, 10.65); e.zocalo(.2, 0x9a958a, 'piedra', ini, 8.9); e.caja(ini, 11.5, H - .04, H + .14, -.2, .1, cornZ)
  e.ventana(9.35, 10.75, 3.1, 4, verdeP, { hojas: 4, cuadros: 1 }); e.marco(9.35, 10.75, 3.1, 4, .09, 0xf0ece2, .05, true); e.vano('porton', 10.65, 11.4, .1, 1.95, 0x7d2834, { hojas: 1, cuart: 4 }); e.marco(10.65, 11.4, .1, 1.95, .08, 0xf0ece2, .05); e.pano(5.15, 5.28, 2.35, 2.52, 0x3a5a86, .03); e.tubo(11.42, 2, 5.4, 0x8a7a5c, .06)
  pintada(e, 6.4, 7.9, 1.5, 0x2a2b2e, 1); pintada(e, 8.2, 8.9, 1.5, 0x2a2b2e, 1); pintada(e, 6.6, 7.4, 1.15, 0x2a2b2e, 1)
})
// Casa blanca de arcos: dos cuerpos volados con roscas de ladrillo y, entre
// ellos, el balconcillo de hierro. Bajo de cemento pardo con siete huecos.
const pardoA = 0x4a2f26
function arcoRosca(e, a, b, y0, ya, relleno, { t = .15, d = .05, cruz = true, y = (y0 + ya) / 2 } = {}) {
  const m = (a + b) / 2, r = (b - a) / 2, R = r * e.k
  e.base(() => { e.pano(a, b, y0, ya, relleno, .02); for (let i = 0; i < 10; i++) { const p = (q, k) => { const w = Math.PI * q / 10; return [m - Math.cos(w) * (r + k / e.k), ya + Math.sin(w) * (R + k)] }; e.cara([[m, ya, .02], [...p(i, 0), .02], [...p(i + 1, 0), .02], [m, ya, .02]], relleno); if (t) { e.cara([[...p(i, .02), d], [...p(i + 1, .02), d], [...p(i + 1, t), d], [...p(i, t), d]], 0xb07a58); e.cara([[...p(i, t), .01], [...p(i + 1, t), .01], [...p(i + 1, t), d], [...p(i, t), d]], 0x8f6248) } } })
  e.fino(() => {
    if (t) for (let i = 0; i <= 18; i++) { const w = Math.PI * i / 18, c = Math.cos(w), s = Math.sin(w); e.linea(m - c * (r + .03 / e.k), ya + s * (R + .03), m - c * (r + t / e.k), ya + s * (R + t), .018, 0x7a4a38, d + .004) }
    for (const s of [a, b - .05]) e.pano(s, s + .05, y0, ya, pardoA, .035); for (let i = 0; i < 10; i++) { const w = Math.PI * i / 10, v = Math.PI * (i + 1) / 10; e.linea(m - Math.cos(w) * (r - .025), ya + Math.sin(w) * (R - .025), m - Math.cos(v) * (r - .025), ya + Math.sin(v) * (R - .025), .05, pardoA, .035) }
    if (cruz) { e.pano(m - .025, m + .025, y0, ya + R, pardoA, .036); e.pano(a, b, y - .03, y + .03, pardoA, .036); e.pano(a, b, y0, y0 + .05, pardoA, .036) }
  })
}
const arcosArceSfeS = medido(20.3, 29.3, (e) => {
  const c = 0xddd2bd, bajo = 0xbfb096, H = 5.45, v = .6, teja = 0x5f3a33, L = 0xa8694e
  e.trama(20.3, 29.3, .05, 2.2, tono(bajo, 'estuco'), 'estuco', 3, 3, .006); e.trama(24.2, 26.5, 2.2, 5.1, tono(c, 'estuco'), 'estuco', 3, 3, .006); e.zocalo(.62, 0x857d6c, 'sillar')
  e.base(() => { for (const [a, b, h] of [[20.3, 24.2, H], [26.5, 29.3, H]]) { e.caja(a, b, 2.1, h, 0, v, c); e.cara([[a, 2.09, 0], [b, 2.09, 0], [b, 2.09, v], [a, 2.09, v]], 0xa89c86); e.caja(a - .05, b + .05, h, h + .1, -.3, v + .12, teja) } e.caja(24.2, 26.5, 5.1, 5.2, -.3, .2, teja); e.caja(20.3, 29.3, 5.05, H, -6, 0, c); e.cara([[20.3, H + .1, v], [29.3, H + .1, v], [29.3, H + .75, -6], [20.3, H + .75, -6]], 0x86807a) })
  e.izquierda(20.29, 6, 0, (m) => m.trama(0, 6, 3.1, H, tono(0xb0684f, 'ladrillo'), 'ladrillo', 2.3, 2.1))
  e.en(v, (m) => { m.trama(20.3, 24.2, 2.1, H, tono(c, 'estuco'), 'estuco', 3, 3, .006); m.trama(26.5, 29.3, 2.1, H, tono(c, 'estuco'), 'estuco', 3, 3, .006); for (const [a, b] of [[20.8, 21.95], [22.5, 23.65], [27.45, 28.6]]) arcoRosca(m, a, b, 3.55, 4.4, a > 27 ? 0xa8805c : 0x5b676c, { y: 4.12 }) })
  e.en(v, (m) => { m.fino(() => { for (const s of [23.95, 26.62]) { m.caja(s - .06, s + .06, 3.3, 5.3, .02, .14, teja); m.linea(s, 3.32, s - (s < 25 ? .25 : -.05), 3.05, .11, teja, .1) } m.g.ring(m.X(26.62), 3, .16, 0, 0, .16, 0x6a4a38, 10) }) })
  // Balconcillo del centro.
  arcoRosca(e, 24.6, 25.4, 2.35, 4.05, pardoA, { cruz: false }); e.fino(() => { e.pano(24.99, 25.01, 2.4, 4.4, 0x24170f, .03); for (const y of [2.55, 3.05, 3.55]) for (const s of [24.7, 25.08]) e.marco(s, s + .22, y, y + .36, .03, 0x6d4838, .032, true) }); e.caja(24.25, 25.85, 2.1, 2.24, 0, .62, 0xb5ab98); e.baranda(24.28, 25.82, 2.24, .58, .85, 0x6a5a4a)
  for (const [a, b, y] of [[20.7, 21.6, 1.62], [24.4, 25.35, 1.58], [27.6, 28.7, 1.52]]) { arcoRosca(e, a, b, .1, y, pardoA, { t: 0, cruz: false }); e.fino(() => { const m = (a + b) / 2; e.pano(m - .015, m + .015, .1, y + .4, 0x24170f, .03); for (const q of [.25, .8, 1.3]) for (const p of [a + .1, m + .07]) e.marco(p, p + (b - a) / 2 - .17, q, q + .36, .03, 0x6d4838, .035, true) }) }
  for (const [a, b] of [[22.05, 22.7], [23, 23.65], [25.8, 26.4], [26.55, 27.2]]) { arcoRosca(e, a, b, .92, 1.66, 0x4f524e, { t: 0, cruz: false }); e.caja(a - .08, b + .08, .8, .92, 0, .12, L); e.fino(() => { const m = (a + b) / 2; for (let k = 1; k < 6; k++) { const w = Math.PI * k / 6; e.linea(m, .98, m - Math.cos(w) * .3, .98 + Math.sin(w) * .95, .018, 0x2a201a, .05) } e.g.ring(e.X(m), 1.35, .05, .14, .16, .018, 0x2a201a, 10) }) }
  // Guirnalda de la puerta central y número del contador.
  e.fino(() => { e.g.ring(e.X(24.95), 2, .3, .09, .12, .05, 0x3f7a4a, 9); for (const [x, y, q] of [[25.05, 2.02, 0xc0393b], [24.86, 1.9, 0xe0b53a], [25, 1.84, 0xf0e6d2]]) e.g.ring(e.X(x), y, .33, 0, 0, .07, q, 8) }); e.pano(23.8, 24.1, .75, 1.2, 0xb9b0a0, .06); e.marco(23.8, 24.1, .75, 1.2, .03, 0x8f8676, .07, true)
})
// Cuarto de coronación caída, casita y tapia de teja, y hastial con su mural.
const tapiaArceSfeS = medido(36.1, 55, (e) => {
  const c = 0xcdbf9f, gr = 0x8a3a30, cal = 0x9a8468, Hq = 4.75, Hd = 4.05, He = 4, pico = 6.05, ini = 49.2
  e.base(() => {
    e.cara([[36.1, -.3, 0], [42, -.3, 0], [42, Hd, 0], [36.1, Hq, 0]], c); e.cara([[36.1, -.3, -6], [36.1, -.3, 0], [36.1, Hq, 0], [36.1, Hq, -6]], tinte(c, .9)); e.cara([[36.05, Hq + .08, .2], [42.05, Hd + .08, .2], [42.05, Hd + .08, -6.1], [36.05, Hq + .08, -6.1]], 0x857d74); e.cara([[36.05, Hq - .05, .2], [42.05, Hd - .05, .2], [42.05, Hd + .08, .2], [36.05, Hq + .08, .2]], 0x4f473f); e.caja(36.1, 42, -.3, 4, -6, -5.8, c)
    e.caja(42, 45.6, -.3, He, -6, 0, c); e.caja(45.6, ini, -.3, He, -.4, 0, c); e.caja(ini, 55, -.3, He, -.3, 0, c); e.cara([[ini, He, 0], [55, He, 0], [52.1, pico, 0], [52.1, pico, 0]], c); e.cara([[55, He, -.3], [ini, He, -.3], [52.1, pico, -.3], [52.1, pico, -.3]], tinte(c, .9))
    for (const [a, y0, b, y1] of [[ini - .1, He, 52.1, pico], [52.1, pico, 55.05, He]]) { e.cara([[a, y0, .16], [b, y1, .16], [b, y1 + .16, .16], [a, y0 + .16, .16]], 0x8f6d58); e.cara([[a, y0 + .16, .16], [b, y1 + .16, .16], [b, y1 + .16, -.4], [a, y0 + .16, -.4]], 0xa8806a) }
  })
  e.fino(() => { for (let i = 0; i < 11; i++) for (const [a, y0, b, y1] of [[ini, He, 52.1, pico], [52.1, pico, 55, He]]) { const u = (i + .5) / 11, s = a + (b - a) * u, y = y0 + (y1 - y0) * u; e.caja(s - .07, s + .07, y + .1, y + .24, -.1, .22, i % 3 ? 0xb08a74 : 0x8f6a58) } })
  e.trama(42, 55, .9, He - .05, tono(c, 'estuco'), 'estuco', 3, 3, .006); e.trama(36.1, 42, .9, Hd - .1, tono(c, 'estuco'), 'estuco', 3, 3, .006); e.pano(36.1, 55, .04, 1, gr, .012)
  e.ventana(38.1, 40.45, 1.45, 2.9, 0x4a2f28, { hojas: 4, cuadros: 3, tile: 'cristal', reja: 0x4a2f28 }); e.caja(38, 40.55, 1.33, 1.44, 0, .1, 0xa99c84)
  // Teja corrida sobre la casita y la tapia.
  e.tejado({ tipo: 'teja', sube: .9, vuelo: .35, color: 0xa8806a, fondo: 6 }, He + .02, 42, 45.65); e.base(() => { e.cara([[45.6, He + .42, -.25], [ini, He + .42, -.25], [ini, He, .28], [45.6, He, .28]], 0x9a7462); e.cara([[ini, He, -.7], [45.6, He, -.7], [45.6, He + .42, -.25], [ini, He + .42, -.25]], 0x86624f) }); e.fino(() => { for (let s = 45.7, i = 0; s < ini; s += .27, i++) e.cara([[s - .07, He + .47, -.25], [s + .07, He + .47, -.25], [s + .07, He + .06, .32], [s - .07, He + .06, .32]], [0xb58f78, 0x9f7a66, 0xc2a08a][i % 3]) })
  e.marco(42.45, 43.55, .1, 2.85, .2, 0xb0a184, .05); e.vano('tablas', 42.45, 43.55, .1, 2.8, 0x55302a, { hojas: 2 }); e.fino(() => e.g.ring(e.X(43), 3.2, .02, .1, .07, .04, 0x4a3a30, 10)); e.tubo(42.12, 1, Hd, 0x8a99a2, .12); e.pano(42.05, 42.3, .3, 1, 0xa39a84, .02)
  // Corazón verde a brocha, pintadas y desconchones de la cal.
  e.fino(() => { const P = Array.from({ length: 25 }, (_, i) => { const t = 2 * Math.PI * i / 24; return [47.95 + .046 * 16 * Math.sin(t) ** 3, 1.95 + .046 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))] }); for (let i = 1; i < P.length; i++) e.linea(...P[i - 1], ...P[i], .09, 0x2f8a55, .02) }); pintada(e, 45.2, 47, 1.65, 0x37573f, 1); pintada(e, 45.5, 46.8, 1.3, 0x37573f, 1); pintada(e, 45.5, 46.6, 2.1, 0xb3483f, 1); pintada(e, 44, 45, 1.9, 0x7f8f9f, 1)
  calvas(e, 36.4, 41.8, 1, 3.7, 12, cal, .014); calvas(e, 43.9, 49, 1, 3.6, 7, cal, .014); calvas(e, 49.5, 54.6, 3, 3.95, 9, cal, .016); e.pano(49.12, 49.3, .9, 2.5, cal, .015); e.marco(48.75, 49.15, .55, 1.25, .04, 0x3a3734, .05, true); e.pano(48.79, 49.11, .59, 1.21, 0xc9c4b6, .04)
  // Mural azul y verde con el lema leído en 2015.
  e.pano(50.4, 52.4, .95, 2.8, 0x2a62a5, .018); e.pano(52.4, 53.7, .95, 2.75, 0x2f8f78, .018); e.pano(52.1, 52.5, 1.2, 2.5, 0x2d7a90, .019); e.fino(() => { e.texto('JALA', 52.45, 53.65, 1.95, .5, 0xd6dfcf, .024); e.texto('para ORURO', 52.2, 53.6, 1.5, .24, 0xe6ebe0, .024) }); calvas(e, 50.6, 53.6, 1, 2.7, 6, cal, .026); pintada(e, 53.9, 54.7, 1.7, 0x4a6a8f, 1)
})

// ------------------------------------------------------------------ Potosí
// Tramo de adobe visto con las cales caídas (ladrillo de tierra).
const adobePotosiSfeS = medido(41.5, 49.8, (e) => {
  const c = 0x9d8370, H = 5.9, y0 = 3.5
  e.trama(41.5, 49.8, .3, H, tono(c, 'estuco'), 'estuco', 1.6, 1.6, .006); e.zocalo(.4, 0x857a6c, 'cemento')
  // Adobes a la vista bajo el alero, con la junta hundida y tonos desiguales.
  e.fino(() => {
    e.pano(41.5, 49.8, y0, H - .05, 0x7a6353, .01); const r = e.g.r
    for (let y = y0, j = 0; y < H - .1; y += .2, j++) for (let s = 41.5 - (j % 2) * .24; s < 49.8; s += .48) { const a = Math.max(41.5, s + .015), b = Math.min(49.8, s + .465); if (b - a > .06) e.pano(a, b, y + .015 + .012 * r(), Math.min(H - .05, y + .185), tinte(j % 5 ? 0xa88a74 : 0xb59680, .88 + .2 * r()), .02) }
    for (let i = 0; i < 26; i++) { const s = 41.6 + 8 * r(), w = .2 + .5 * r(); e.cara([[s, y0 - .25 * r(), .024], [Math.min(49.8, s + w), y0 - .2 * r(), .024], [Math.min(49.8, s + w * .8), y0 + .1 + .3 * r(), .024], [s + .05, y0 + .08 + .35 * r(), .024]], tinte(0x97806e, .92 + .14 * r())) }
    // Goterones de cal donde asoman los rollizos.
    for (let s = 42.1; s < 49.6; s += 1.25) { e.cara([[s - .13, H - .06, .03], [s + .14, H - .06, .03], [s + .06, H - .5 - .15 * r(), .03], [s - .05, H - .42 - .2 * r(), .03]], 0xddd6c8); e.caja(s - .05, s + .05, H - .3, H - .18, 0, .14, 0x6b5140) }
  })
  calvas(e, 41.8, 49.6, .5, 3.3, 22, 0x7f6a5a, .014); calvas(e, 41.8, 49.6, .5, 3.3, 14, 0xb9a48f, .015)
  e.pano(46.5, 48.05, .4, 3.5, 0xd3c9b6, .016); e.fino(() => { for (const [s, y, q] of [[46.7, 1.2, 3.3], [46.95, 1.8, 3.4], [47.3, 2, 3.45]]) e.pano(s, s + .05, y, q, 0xb0a48f, .019) }); e.pano(48.05, 49.8, .4, 2.75, 0xb9ac9a, .016); e.tubo(47.9, 1.9, 3.3, 0xb5b8b2, .06)
  e.caja(42.6, 44.4, 2.85, 2.97, 0, .06, 0xd9d2c2); e.vano('porton', 42.85, 44.15, .35, 2.8, 0x5b3326, { hojas: 2, cuart: 4 }); e.vano('porton', 48.35, 49.2, .1, 2.2, 0x55342a, { hojas: 1, cuart: 4 }); e.marco(48.35, 49.2, .1, 2.2, .14, 0xa49684, .05); for (const s of [47.3, 47.7]) e.medidor(s, 1.6)
  e.caja(41.5, 49.8, H - .02, H + .1, -.2, .28, 0xb5813f); e.tejado({ tipo: 'chapa', sube: .8, vuelo: .3, color: 0x8f8980, fondo: 7 }, H + .1)
})

// Anexo blanco de la casona: planta alta volada sobre un jabalcón corrido.
const anexoTarijaSfeS = medido(42.3, 46.7, (e) => {
  const c = 0xe6e5df, v = .85, lin = 0x3f7f78, H = 6.1, hueso = 0xb9ad86
  e.trama(42.3, 46.7, .05, 2.7, tono(c, 'cemento'), 'cemento', 4, 4, .006); e.pano(42.3, 46.7, .04, .3, 0xb9c4bf, .012)
  e.base(() => { e.caja(42.75, 46.5, 2.7, 5.75, 0, v, c); e.cara([[42.75, 2.15, .02], [46.5, 2.15, .02], [46.5, 2.7, v], [42.75, 2.7, v]], 0xc4cbbd); e.cara([[42.75, 2.15, .02], [42.75, 2.7, v], [42.75, 2.7, 0], [42.75, 2.7, 0]], c); e.cara([[46.5, 2.7, v], [46.5, 2.15, .02], [46.5, 2.7, 0], [46.5, 2.7, 0]], c); e.caja(42.6, 46.65, 5.75, H + .05, -.2, v + .18, 0xd3dcdc); e.cara([[42.6, H + .05, v + .18], [46.65, H + .05, v + .18], [46.65, H + .5, -4], [42.6, H + .5, -4]], 0x9fa9aa) })
  e.en(v, (m) => {
    m.trama(42.75, 46.5, 2.7, 5.75, tono(c, 'cemento'), 'cemento', 4, 4, .006); m.ventana(43.4, 45.65, 4, 5.35, hueso, { hojas: 3, cuadros: 1, tile: 'cristal' }); m.fino(() => { for (const s of [43.78, 44.52, 45.28]) m.pano(s - .025, s + .025, 4, 4.95, hueso, .07); m.pano(43.4, 45.65, 4.93, 4.99, hueso, .075); for (const [y, a, b] of [[3.3, 42.8, 46.1], [4.05, 42.8, 43.25], [4.05, 45.75, 46.2], [4.9, 42.8, 43.25], [5.2, 45.75, 46.2]]) m.pano(a, b, y, y + .045, lin, .014); for (const y of [2.95, 3.4, 3.85, 4.3, 4.75, 5.2]) m.caja(46.18, 46.44, y, y + .36, 0, .025, 0xdcdbd4) })
  })
  // Bajo: dos puertas verdes con dovelas y la reja entre ellas.
  for (const [a, b] of [[42.6, 43.2], [45.45, 46.25]]) { e.vano('porton', a, b, .1, 1.95, 0x1f6a55, { hojas: b - a > .7 ? 2 : 1, cuart: 3 }); e.fino(() => { for (let k = -2; k <= 2; k++) { const s = (a + b) / 2 + k * .26; e.caja(s - .1, s + .1, 2.02, 2.32 + (k ? 0 : .06), 0, .035, 0xd6d8d2) } }) }
  e.ventana(43.55, 45, .95, 1.85, 0x1f6a55, { hojas: 4, tile: 'cristal', reja: 0x1f6a55 }); e.caja(43.45, 45.1, .82, .94, 0, .14, 0xb5b2a8); e.fino(() => { for (const y of [1.15, 1.35, 1.55, 1.72]) e.pano(43.55, 45, y, y + .02, 0x1f6a55, .1) })
  e.marco(43.2, 43.5, .3, .75, .04, 0x77736a, .05, true); e.pano(45.6, 45.75, 1.35, 1.55, 0xeceae2, .06); e.fino(() => { for (const y of [.7, 1.2]) e.pano(42.35, 42.55, y, y + .04, lin, .014) }); e.tubo(42.5, 2.6, 5.8, 0xd5d3cc, .5)
})

export const fachadasSanFelipeTarija = { anexoTarijaSfeS, casaBlancaSfeS, casaHundidaSfeS, amarillaSfeS, amarillaTarSfeS, miradoresTarijaSfeS, clasicaTarijaSfeS, coralSfeS, portadaTarijaSfeS, voladaTarijaSfeS, cremaArceTarSfeS, ocreArceSfeS, arcosArceSfeS, tapiaArceSfeS, adobePotosiSfeS }
