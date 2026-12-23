import * as T from 'three'
import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { balde, banquito, bolsa, botella, carton, estuche, golosinas, java, lata, panes, refrescos, ristra } from './generoCalle'

// Carritos de sombrilla de las esquinas y las puertas de colegio. Cuatro
// oficios que se alternan a lo largo de la cuadra: la vitrina de salteñas de
// Sucre y La Plata, golosinas, jugos y tostados en bolsa. La forma se dibuja
// con la cuadra; el género, sólo de cerca.
const { sin, cos, PI, hypot, atan2 } = Math, lados = [-1, 1], fierro = 0x747670, color = new T.Color()
const una = (r, l) => l[Math.floor(r() * l.length)]

// Ejes del puesto: s a lo largo de la acera y d hacia la calzada (cara = 1) o
// hacia el muro (cara = -1), porque al carrito se le compra por los dos lados.
function lapiz(batch, cylinder, esfera, { x, z, t: { dx, dz, nx, nz } }, cara = 1) {
  const pt = (s, y, d) => [x + (nx * d + dx * s) * cara, y + .122, z + (nz * d + dz * s) * cara], yaw = -atan2(dz * cara, dx * cara), mano = Math.sign(dx * nz - dz * nx)
  const caja = (s, y, d, l, h, f, c, giro = 0, rx = 0) => batch.box(...pt(s, y, d), l, h, f, c, yaw + mano * giro, rx * mano)
  return {
    caja, tubo: (s, y, d, r, h, c) => batch.model(cylinder, ...pt(s, y, d), r, h, r, c), globo: (s, y, d, r, c, ry = r) => batch.model(esfera, ...pt(s, y, d), r, ry, r, c),
    paño: (a, b, c, d, col) => batch.quad(pt(...a), pt(...b), pt(...c), pt(...d), color.set(col)),
    viga(a, b, grosor, c) {
      const A = pt(...a), B = pt(...b), u = B[0] - A[0], v = B[1] - A[1], w = B[2] - A[2]
      batch.box((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2, grosor, grosor, hypot(u, v, w), c, atan2(u, w), -atan2(v, hypot(u, w)))
    },
    sinSombra: (f) => batch.sinSombra(f),
  }
}
export const oficio = ({ color: c, x, z }) => (c + Math.abs(Math.round(x + z))) % 4

// Sombrilla de ocho varillas: copa, faja estampada y cenefa ondulada, un poco
// ladeada como quien busca la sombra.
function sombrilla(g, tonos, seed) {
  const n = 16, ladea = .1 * sin(seed), lado = .06 * cos(seed * 1.7), R = 1.02, alto = 2.12
  const p = (i, r, y) => { const a = i * 2 * PI / n, hunde = i % 2 ? .035 * r : 0, s = r * R * cos(a), d = r * R * sin(a); return [s + .03, alto + y - hunde + s * ladea + d * lado, d * .98] }
  g.tubo(0, 1.52, 0, .019, 1.4, 0xd9dad4); g.caja(.03, alto + .43, 0, .03, .09, .03, 0xe9e6dc)
  const [copa, faja, borde, cenefa] = tonos
  for (let i = 0; i < n; i++) {
    const k = i >> 1, luz = 1 - .05 * (i % 2)
    for (const [r0, y0, r1, y1, c] of [[.42, .32, 0, .4, copa], [.72, .19, .42, .32, copa], [.86, .09, .72, .19, faja], [1, -.03, .86, .09, borde]]) {
      const col = Array.isArray(c) ? c[k % c.length] : c
      g.paño(p(i, r0, y0), p(i + 1, r0, y0), p(i + 1, r1, y1), p(i, r1, y1), tinte(col, luz))
    }
    const c = Array.isArray(cenefa) ? cenefa[k % cenefa.length] : cenefa
    g.paño(p(i, .995, -.12 - .025 * (i % 2)), p(i + 1, .995, -.12 - .025 * ((i + 1) % 2)), p(i + 1, 1, -.03), p(i, 1, -.03), tinte(c, .9))
    if (!(i % 2)) g.viga(p(i, .98, -.045), p(i, .05, .355), .009, 0xb9bab4)
  }
  for (let k = 0; k < 4; k++) g.viga([.02, alto - .12, 0], p(k * 4, .5, .27), .009, 0xb9bab4)
}
const telas = [
  [0xe6d59a, 0xd98b43, 0x3a9aa6, 0x2d7f8d], [[0xb84a40, 0xece2cc], [0xb84a40, 0xece2cc], [0xb84a40, 0xece2cc], 0xa03c34],
  [[0x2f7f63, 0xe9e4d2], [0x2f7f63, 0xe9e4d2], 0x2f7f63, 0xe9e4d2], [[0x3f6fa3, 0xe4b93f, 0xbd473d, 0x4a8a5c], [0x3f6fa3, 0xe4b93f, 0xbd473d, 0x4a8a5c], 0xeae3cf, 0x3f6fa3],
]

// Ruedita con llanta y taza, y el freno de cuña.
function ruedas(g, L, F) {
  for (const s of lados) for (const d of lados) { g.caja(s * L, .09, d * F, .16, .16, .05, 0x2c2c2d); g.caja(s * L, .09, d * F, .16, .16, .046, 0x2c2c2d, 0, PI / 4); g.caja(s * L, .09, d * (F + .02), .06, .06, .03, 0xb9bab4); g.caja(s * L, .2, d * F, .05, .1, .03, fierro) }
}

const formas = [
  // Vitrina de salteñas sobre un mueble rojo con el anuncio pintado.
  (g) => {
    g.caja(0, .55, 0, .98, .74, .56, 0xb52f2b); g.caja(0, .935, 0, 1.04, .03, .62, 0xcfd2cf); g.caja(0, .2, 0, .94, .05, .52, 0x5a2320)
    const m = .015, c = 0xc3c6c2
    for (const s of lados) for (const d of lados) g.caja(s * .45, 1.17, d * .24, .025, .44, .025, c)
    for (const y of [.965, 1.38]) { for (const d of lados) g.caja(0, y, d * .24, .92, .025, .025, c); for (const s of lados) g.caja(s * .45, y, 0, .025, .025, .5, c) }
    g.paño([-.46, 1.395, .25], [.46, 1.395, .25], [.46, 1.395, -.25], [-.46, 1.395, -.25], 0xa9bfbf); g.caja(0, 1.16, 0, .88, m, .46, 0xb9c4c2)
  },
  // Mueble de madera con gradas para golosinas y varal de ristras.
  (g) => {
    g.caja(0, .5, 0, 1, .56, .5, 0x8b5b3a); for (const s of lados) for (const d of lados) g.caja(s * .46, .45, d * .22, .06, .8, .06, 0x6d4429)
    for (let i = 0; i < 5; i++) for (const d of lados) g.caja(-.36 + i * .18, .5, d * .255, .012, .52, .01, 0x5e3a24)
    g.caja(0, .84, 0, 1.12, .035, .62, 0xc29a66); for (const s of lados) g.caja(s * .5, 1.25, 0, .025, .85, .025, 0x6d4429); g.caja(0, 1.67, 0, 1.06, .025, .025, 0x6d4429)
    g.caja(0, .95, 0, 1, .18, .02, 0x6d4429)
  },
  // Carro verde de jugos, con cubierta de lata y prensa.
  (g) => {
    g.caja(0, .54, 0, 1, .7, .54, 0x2f7f5c); g.caja(0, .905, 0, 1.08, .03, .64, 0xc9ccc8); for (const d of lados) { g.caja(0, .54, d * .275, .88, .52, .012, 0xe6e1cf); g.caja(0, .84, d * .32, 1.08, .09, .01, 0xd7dad5) }
    g.caja(-.32, .95, 0, .2, .06, .22, 0x9a9d9b); g.caja(-.32, 1.2, -.07, .035, .5, .035, 0x9a9d9b); g.viga([-.32, 1.42, -.07], [-.06, 1.5, .1], .028, 0x9a9d9b); g.tubo(-.32, 1.12, .03, .055, .06, 0xb9bcbb)
  },
  // Mesa plegable con mantel y bolsas grandes de tostado.
  (g) => {
    for (let i = 0; i < 22; i++) for (const d of lados) { const a = -.56 + i * 1.12 / 22, b = a + 1.12 / 22, e = .014 * sin(i * 1.9), f = .014 * sin(i * 1.9 + 1.9), c = i % 4 < 2 ? 0x3f6fa3 : 0xe3dfd2; g.paño([a, .3 + e, d * (.33 + e)], [b, .3 + f, d * (.33 + f)], [b, .84, d * .315], [a, .84, d * .315], c) }
    for (const s of lados) for (let i = 0; i < 10; i++) g.paño([s * .57, .32, -.32 + i * .064], [s * .57, .32, -.256 + i * .064], [s * .56, .84, -.256 + i * .064], [s * .56, .84, -.32 + i * .064], i % 4 < 2 ? 0x3f6fa3 : 0xd2cec1)
    g.caja(0, .84, 0, 1.12, .015, .63, 0xe6e2d5); for (const s of lados) g.viga([s * .5, .82, -.25], [s * .3, .13, .22], .03, fierro)
  },
]

export function carritoBase(batch, cylinder, esfera, obj) {
  const g = lapiz(batch, cylinder, esfera, obj), k = oficio(obj)
  formas[k](g); if (k < 3) ruedas(g, .38, .2); else g.caja(0, .16, 0, .34, .08, .34, 0x8f8b80)
  sombrilla(g, telas[(Math.abs(Math.round(obj.x)) + obj.color) % 4], obj.x)
}

const generos = [
  (g, r) => {
    // Anuncio de las salteñas: plato, óvalo claro y renglones de letra.
    const z = .285, q = (a, b, c, d, col, e = 0) => g.paño([a, b, z + e], [c, b, z + e], [c, d, z + e], [a, d, z + e], col)
    q(-.46, .22, .46, .89, 0xc23a34, -.001); for (let i = 0; i < 12; i++) { const p = (k, w, h) => [w * cos(k * PI / 6) - .06, .47 + h * sin(k * PI / 6), z + .005]; g.paño(p(i, .3, .19), p(i + 1, .3, .19), [-.06, .47, z + .005], [-.06, .47, z + .005], 0xf1ece0); g.paño(p(i, .19, .07), p(i + 1, .19, .07), [-.06, .45, z + .01], [-.06, .45, z + .01], 0xc9c4b6) }
    for (const [a, b] of [[-.14, .47], [.0, .49], [-.06, .43]]) { for (let i = 0; i < 6; i++) { const p = (k) => [a + .075 * cos(k * PI / 3), b + .04 * sin(k * PI / 3), z + .015]; g.paño(p(i), p(i + 1), [a, b + .01, z + .022], [a, b + .01, z + .022], [0xc98a3f, 0xb8752f][i % 2]) } }
    for (const [y, a, b] of [[.78, -.4, .3], [.71, -.34, .22]]) for (let s = a; s < b; s += .085) q(s, y, s + .062, y + .045, 0xf6efe0, .004)
    botella(g, .36, .28, .27, .045, .34, refrescos[2])
    // Bandejas con salteñas y papel, en los dos pisos de la vitrina.
    for (const y of [.985, 1.17]) { g.caja(0, y, 0, .8, .012, .4, 0xb4b7b2); for (let i = 0; i < 12; i++) { const s = -.33 + (i % 6) * .13 + r() * .02, d = i > 5 ? .1 : -.06; g.globo(s, y + .032, d, .056, una(r, [0xcf9148, 0xbd7c36, 0xd9a257]), .034); g.caja(s, y + .058, d, .075, .012, .012, 0x9c6428) } }
    for (let i = 0; i < 4; i++) g.paño([-.44 + i * .05, 1.41, .1], [-.3 + i * .05, 1.41, .14], [-.28 + i * .05, 1.42, -.1], [-.42 + i * .05, 1.42, -.12], 0xefece0)
    balde(g, .3, 1.4, 0, .075, .14, 0xc23a34, { base: .85 }); for (let i = 0; i < 2; i++) botella(g, .08 + i * .1, 1.4, .02, .032, .2, [[0xc23a34, 0xc23a34], [0xe4c33f, 0xe4c33f]][i])
    // Reflejo claro del vidrio, sólo en una esquina.
    g.paño([.2, .99, .256], [.3, .99, .256], [.43, 1.36, .256], [.33, 1.36, .256], 0xdfe9ea)
  },
  (g, r) => {
    for (const [y, d, h] of [[.86, .27, .15], [.94, .17, .17], [1.03, .07, .19]]) { let c; for (let i = 0; i < 7; i++) { c = i && r() < .4 ? c : una(r, golosinas); bolsa(g, -.45 + i * .15 + (r() - .5) * .02, y, d, .14, h, c, { vira: (r() - .5) * .3 }) } }
    for (let i = 0; i < 4; i++) estuche(g, -.4 + i * .27, .86, .35, .23, .1, una(r, golosinas), 6)
    for (let i = 0; i < 6; i++) ristra(g, -.43 + i * .17, 1.65, .02, 3 + i % 2, .14, .16, una(r, golosinas), r)
  },
  (g, r) => {
    // Naranjas en pirámide, jarras y vasos boca abajo.
    for (let k = 0; k < 3; k++) for (let i = 0; i < 6 - k; i++) g.globo(-.02 + (i + k / 2) * .085, .96 + k * .07, .2 - k * .035, .045, una(r, [0xe5872c, 0xd97520, 0xeb9a3d]))
    for (const [s, c] of [[.18, 0xe8952f], [.34, 0xd8c74e]]) { g.tubo(s, 1.03, -.06, .062, .2, c); g.tubo(s, 1.16, -.06, .066, .06, 0xdfe6e4); g.tubo(s, 1.2, -.06, .055, .02, 0xf3f0e4) }
    for (let i = 0; i < 8; i++) balde(g, .1 + (i % 4) * .085, .925, .02 + (i > 3 ? -.18 : 0), .034, .1, 0xdfe9ea, { base: 1.15, dentro: 0xc5d4d5 })
    for (let i = 0; i < 3; i++) lata(g, .44, .92 + i * .1, .18, .035, .1, [[0xf0dcc0, 0xe2703a], [0x86bf3f, 0xf3f1e6]][i % 2])
    const z = .29; for (let i = 0; i < 12; i++) { const p = (k, w, e = 0) => [-.22 + w * cos(k * PI / 6), .54 + w * sin(k * PI / 6), z + e]; g.paño(p(i, .19), p(i + 1, .19), [-.22, .54, z], [-.22, .54, z], 0xdd7f24); g.paño(p(i + .12, .16, .005), p(i + .88, .16, .005), [-.22, .54, z + .005], [-.22, .54, z + .005], 0xf0a848) }
    for (const [y, a, b] of [[.64, .04, .4], [.52, .04, .34], [.42, .04, .4]]) for (let s = a; s < b; s += .08) g.paño([s, y, z], [s + .058, y, z], [s + .058, y + .06, z], [s, y + .06, z], 0x2f6b4c)
  },
  (g, r) => {
    const tostado = [[0xf0e3c4, 0xd9564a], [0xe9c98a, 0xf4ecd8], [0xeedfc6, 0x5a9a5e], [0xd9a861, 0xf3dfb4], [0xf2d9dc, 0xd98fa8]]
    for (const [y, d] of [[.85, .24], [.85, .06], [1.03, .12]]) for (let i = 0; i < 5; i++) { const c = una(r, tostado), s = -.42 + i * .21 + (r() - .5) * .03; bolsa(g, s, y, d, .2, .27 + r() * .05, c, { vira: (r() - .5) * .5 }); g.caja(s, y + .27, d + .01, .05, .03, .03, 0xc9464a) }
    balde(g, .4, .85, .22, .12, .1, 0xd9c08a, { dentro: 0x9a6a3a }); for (let i = 0; i < 6; i++) g.globo(.34 + (i % 3) * .055, .95, .18 + (i > 2 ? .07 : 0), .034, [0xb8864b, 0xd9b27a][i % 2])
  },
]

export function carritoGenero(batch, cylinder, esfera, obj) {
  const k = oficio(obj), desde = Math.round(obj.x * 3 + obj.z)
  batch.sinSombra(() => { for (const cara of lados) generos[k](lapiz(batch, cylinder, esfera, obj, cara), random(desde + 11 * cara)) })
  const g = lapiz(batch, cylinder, esfera, obj), r = random(desde + 5)
  // Lo que se guarda al pie: banquito de la vendedora, java, cartón o balde.
  banquito(g, -.78, 0, -.16, .26, .34, una(r, [0x2f6fb0, 0x9a6f45, 0x3f8a4a])); if (k === 0 || k === 2) java(g, .74, 0, -.1, .36, .24, .3, una(r, [0x2c5da0, 0x9c2f2b])), botella(g, .68, .24, -.05, .045, .3, refrescos[1]), botella(g, .8, .24, -.05, .045, .3, refrescos[0]); else carton(g, .74, 0, -.08, .36, .3, .3, { giro: .15, abierto: k === 1 })
  if (k === 3) bolsa(g, .74, .3, .04, .2, .28, panes[3])
}
