import { random } from '../path'
import { tinte } from '../piezasBolivarEste'
import { balde, bolsa, botella, carton, java, golosinas, panes, refrescos } from '../generoCalle'
import { cajon, costal, escoba, frutas, perchero, rollo, sobreMuro } from '../surtidoTiendas'

// Mercadería arrimada al muro: nada pasa de 0,6 m sobre la acera. La primera
// pasada deja los bultos y la segunda, de cerca, el género. Las dos sacan la
// suerte de la misma semilla para que uno caiga encima del otro.
const lados = [-1, 1], suelo = .13, { sin, max, min, round, floor } = Math
const suerte = (g, a) => random(g.w.seed + round(a * 41) + 9), una = (r, l) => l[floor(r() * l.length)]
const listas = [[0x3b78c4, 0xe9edf2], [0xb7323a, 0xf0e4d8], [0x2f8fa3, 0xe6f0f0], [0x4b57a5, 0xd8b24a], [0x7a3f7d, 0xe8dfe6]]
const bultos = [0xb98d5c, 0xe3dccb, 0x9a6f45, 0x5f86a8, 0xd0b48b, 0x8b3a35], plasticos = [0xb8433f, 0x2d6f9f, 0xcf9a3a, 0x3d7d57, 0xd8d3c4, 0x4a4a52, 0xc06a35, 0x7f8f9a]

export const mercancias = {
  // Colchones apoyados de canto, con sus listas y el ribete.
  c(g, detalle, a0, a1, h) {
    const n = max(1, round((a1 - a0) / .95)), r = suerte(g, a0)
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + .5) * (a1 - a0) / n, b = (a1 - a0) / n * .94, [c, k] = listas[floor(r() * 5)], t = h * (.86 + r() * .18)
      if (!detalle) { g.quad([a - b / 2, suelo, .52], [a + b / 2, suelo, .52], [a + b / 2, t, .16], [a - b / 2, t, .16], c); g.quad([a + b / 2, suelo, .52], [a + b / 2, suelo, .3], [a + b / 2, t, .02], [a + b / 2, t, .16], tinte(c, .7)); continue }
      const p = (x, v, e = 0) => [a + x * b / 2, suelo + (t - suelo) * v, .52 - .36 * v + .012 + e]
      g.quad(p(-1, 0, -.005), p(1, 0, -.005), p(1, 1, -.005), p(-1, 1, -.005), c)
      for (let j = 0; j < 4; j++) { const x = -.8 + j * .5; g.quad(p(x, .02), p(x + .2, .02), p(x + .2, .98), p(x, .98), k) }
      for (let j = 1; j < 6; j++) g.quad(p(-.97, j / 6 - .006, .006), p(.97, j / 6 - .006, .006), p(.97, j / 6 + .006, .006), p(-.97, j / 6 + .006, .006), tinte(c, .62))
      for (const s of lados) g.quad(p(s - .03, 0, .01), p(s + .03, 0, .01), p(s + .03, 1, .01), p(s - .03, 1, .01), tinte(k, .92)); g.quad(p(-1, .975, .012), p(1, .975, .012), p(1, 1, .012), p(-1, 1, .012), tinte(k, .92))
      // El plástico que lo cubre brilla en una franja.
      g.quad(p(.42, .1, .012), p(.5, .1, .012), p(.74, .92, .012), p(.62, .92, .012), tinte(c, 1.5))
    }
  },
  // Mesas, catres, repisas y roperos.
  m(g, detalle, a0, a1, h) {
    const { box, quad } = g, r = suerte(g, a0)
    for (let a = a0; a < a1 - .5;) {
      const b = min(a1 - a, .8 + r() * .7), t = r(), c = [0xa8673c, 0xc08a56, 0x8a4a2f, 0xd9b98c, 0xefe6d6][floor(r() * 5)], x = a + b / 2, liso = (x0, x1, y0, y1, d, k) => quad([x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d], k)
      if (t < .4) {
        const k = min(h, 1.2 + r() * .7), ropero = floor(k * 100) % 2
        if (!detalle) { box(x, suelo + k / 2, .2, b - .1, k, .34, tinte(c, ropero ? .95 : .55)); for (const s of lados) box(x + s * (b / 2 - .07), suelo + k / 2, .28, .05, k, .42, c) }
        else if (ropero) {
          // Ropero de dos hojas con cajones abajo y espejo en una puerta.
          for (const s of lados) { const l = x + s * (b / 4 - .03), w = b / 4 - .06; for (const [u, v] of [[.32, .96], [.18, .29], [.04, .16]]) { liso(l - w, l + w, suelo + k * u, suelo + k * v, .378, tinte(c, .62)); liso(l - w + .012, l + w - .012, suelo + k * u + .012, suelo + k * v - .012, .384, tinte(c, 1.08)) } box(x + s * .04, suelo + k * .6, .395, .02, .12, .02, 0xb9a878); for (const u of [.235, .1]) box(l, suelo + k * u, .395, .1, .015, .02, 0xb9a878) }
          const l = x + b / 4 - .03, w = b / 4 - .12; liso(l - w, l + w, suelo + k * .4, suelo + k * .9, .39, 0x8fa3a8); quad([l - w * .6, suelo + k * .42, .395], [l - w * .2, suelo + k * .42, .395], [l + w * .5, suelo + k * .88, .395], [l + w * .1, suelo + k * .88, .395], 0xb9c9cc); box(x, suelo + k + .02, .28, b - .04, .05, .46, tinte(c, .8))
        } else { for (let j = 0; j <= 4; j++) box(x, suelo + .02 + j * k / 4, .3, b - .1, .04, .42, c); for (let j = 0; j < 4; j++) liso(x - b / 2 + .1, x + b / 2 - .1, suelo + .03 + j * k / 4, suelo + .05 + j * k / 4, .515, tinte(c, .5)) }
      } else if (!detalle) {
        box(x, suelo + .72, .32, b - .1, .06, .5, c)
        for (const s of lados) for (const d of [.12, .52]) box(x + s * (b / 2 - .12), suelo + .35, d, .06, .7, .06, tinte(c, .85))
        if (t > .7) box(x, 1.15, .3, b * .7, .5, .36, tinte(c, .9))
      } else {
        for (const s of lados) box(x + s * (b / 2 - .12), suelo + .2, .32, .035, .035, .4, tinte(c, .75)); box(x, suelo + .63, .5, b - .3, .1, .025, tinte(c, .78)); liso(x - b / 2 + .06, x + b / 2 - .06, suelo + .735, suelo + .748, .573, tinte(c, 1.25))
        if (t > .7) for (let j = 0; j < 3; j++) { liso(x - b * .33, x + b * .33, .93 + j * .15, 1.05 + j * .15, .485, tinte(c, .7)); liso(x - b * .33 + .01, x + b * .33 - .01, .94 + j * .15, 1.045 + j * .15, .49, tinte(c, 1.05)); box(x, .99 + j * .15, .5, .08, .015, .02, 0xb9a878) }
      }
      a += b
    }
  },
  // Colgadores de ropa: la barra, las prendas y su sombra al fondo.
  r(g, detalle, a0, a1, h) {
    const { box, panel } = g, r = suerte(g, a0), s = suerte(g, a0 + 1)
    for (let a = a0; a < a1 - .4; a += .95) {
      const b = min(.9, a1 - a), x = a + b / 2, c = [0x7d2f44, 0x2f4c78, 0xb9a27e, 0x406a58, 0x8a5a86][floor(r() * 5)]
      if (!detalle) { panel(x, .3 + h / 2, .26, b, h - .1, tinte(c, .55), 'ropa'); continue }
      const k = sobreMuro(g, x, 0, 0); for (const e of lados) { box(x + e * b / 2, suelo + h / 2, .3, .03, h + .1, .03, 0x8a8a86); box(x + e * b / 2, suelo + .02, .3, .03, .03, .44, 0x8a8a86) }
      perchero(k, s, -b / 2 + .02, b / 2 - .02, .3 + h - .1, .34, min(.72, h * .5)); if (h > 1.35) perchero(k, s, -b / 2 + .02, b / 2 - .02, .3 + h * .45, .33, .52)
    }
  },
  // Bultos, sacos y cajas apiladas.
  b(g, detalle, a0, a1, h) {
    const { box } = g, r = suerte(g, a0)
    for (let a = a0; a < a1 - .3; a += .62) {
      const n = max(1, round(h / .45)), m = n - (r() < .4 ? 1 : 0), s = a + .31, tipo = r(), c = una(r, bultos), k = detalle && sobreMuro(g, 0, suelo, 0)
      if (tipo < .55) for (let j = 0; j < max(1, m); j++) { const x = s + (r() - .5) * .07, w = .5 + r() * .07, abre = r() < .4 && j === m - 1; if (!detalle) box(x, suelo + .2 + j * .4, .3, w - .02, .385, .42, 0xb98a58); else carton(k, x, j * .4, .3, w, .39, .44, { abierto: abre, c: una(r, [0xb98a58, 0xa87d52, 0xc59a68]) }) }
      else if (tipo < .85) for (let j = 0; j < max(1, min(2, m)); j++) { const d = j ? una(r, [0xb7884f, 0xd9d0b4, 0xe3dccb]) : c; if (!detalle) box(s, suelo + .24 + j * .42, .3, .4, .44, .36, 0xd9d0bc); else if (j) for (let i = 0; i < 2; i++) k.globo(s + (i - .5) * .16, .58, .3, .19, tinte(0xd9d0bc, .95 + i * .08), .13); else costal(k, s, 0, .3, .24, .5, una(r, [0xe3dccb, 0xd9c9a4, 0xdfe2df]), d) }
      else if (!detalle) for (let j = 0; j < max(1, m); j++) box(s, suelo + .15 + j * .3, .3, .46, .26, .34, 0x2c5da0)
      else for (let j = 0; j < max(1, m); j++) { java(k, s, j * .3, .3, .5, .28, .38, una(r, [0x2c5da0, 0x9c2f2b, 0x2f7d45])); if (j === max(1, m) - 1) for (let i = 0; i < 4; i++) botella(k, s - .17 + i * .11, j * .3 + .2, .38, .048, .32, una(r, refrescos)) }
    }
  },
  // Puesto de fruta, verdura, jugos o bolsas: mesa con hule y género.
  v(g, detalle, a0, a1) {
    const { box, quad } = g, x = (a0 + a1) / 2, b = a1 - a0, r = suerte(g, a0), tela = una(r, [[0x3b6fa8, 0xe3dfd2], [0xb7473f, 0xe9dcc8], [0x4f8a6a, 0xe6e2d0], [0x8a6240, 0x8a6240]]), tipo = r()
    const mantel = (z) => { const n = max(4, round(b / .16)); for (let i = 0; i < n; i++) { const s = a0 + i * b / n, e = .012 * sin(i * 1.8), f = .012 * sin(i * 1.8 + 1.8); quad([s, suelo + .14, .58 + e + z], [s + b / n, suelo + .14, .58 + f + z], [s + b / n, suelo + .73, .572 + z], [s, suelo + .73, .572 + z], tinte(tela[i >> 1 & 1], i % 2 ? .93 : 1)) } }
    if (!detalle) {
      box(x, suelo + .7, .3, b, .04, .54, tinte(tela[0], .8)); mantel(0)
      for (const s of lados) box(x + s * (b / 2 - .05), suelo + .35, .12, .05, .7, .05, 0x6d4429); box(x, suelo + .8, .28, b - .1, .12, .44, 0x8a6240); return
    }
    mantel(.008)
    const k = sobreMuro(g, 0, suelo + .72, 0), n = max(1, round(b / .44)), w = b / n
    for (let i = 0; i < n; i++) {
      const s = a0 + (i + .5) * w
      if (tipo < .66) { cajon(k, s, .02, .43, w - .03, .26, una(r, frutas), r); cajon(k, s, .13, .18, w - .03, .24, una(r, frutas), r) }
      else for (let j = 0; j < 3; j++) { const m = max(2, floor((w - .02) / .15)); for (let q = 0; q < m; q++) bolsa(k, s - w / 2 + (q + .5) * w / m, .02 + j * .1, .52 - j * .14, .14, .2, una(r, tipo < .85 ? golosinas : panes), { vira: (r() - .5) * .3 }) }
    }
    if (b > .9) { for (let i = 0; i < 3; i++) botella(k, a1 - .1 - i * .1, .25, .14, .042, .3, una(r, refrescos)) }
  },
  // Llantas y repuestos.
  l({ ring, r }, detalle, a0, a1, h) {
    for (let a = a0 + .34; a < a1 - .2; a += .7) for (let j = 0; j * .66 + .6 < h + .2; j++) if (detalle) { ring(a, .47 + j * .66, .34, .13, .13, .06, 0x9a9a98, 10); ring(a, .47 + j * .66, .345, .22, .22, .02, 0x3a3a3b, 12); ring(a, .47 + j * .66, .342, .3, .3, .035, 0x181818, 14) } else if (r() > .12) ring(a, .47 + j * .66, .33, .17, .17, .17, 0x242424, 12)
  },
  // Quincalla y plásticos colgados de la puerta y arrimados al zócalo.
  x(g, detalle, a0, a1, h) {
    const { box, round: cilindro } = g, r = suerte(g, a0)
    for (let a = a0; a < a1 - .25; a += .42) {
      const x = a + .21, t = r(), c = una(r, plasticos), k = detalle && sobreMuro(g, x, suelo, 0)
      if (!detalle) { if (t < .62) cilindro(x, suelo, suelo + .3, .3, .13, c, .16, 7); else if (t < .82) box(x, suelo + .2, .28, .3, .4, .34, 0xb98a58); continue }
      if (t < .34) for (let j = 0; j < 4; j++) balde(k, 0, j * .075, .3, .165 - j * .004, .26, j % 2 ? c : tinte(c, .86), { asa: j === 3 })
      else if (t < .62) for (let j = 0; j < 5; j++) balde(k, 0, j * .06, .3, .19, .13, una(r, plasticos), { base: .72 })
      else if (t < .82) carton(k, 0, 0, .28, .34, .42, .36, { abierto: true })
      else { escoba(k, -.07, .32, 1.35, c); escoba(k, .09, .28, 1.3, una(r, plasticos)) }
      if (h > 1.2) { const y = h + .1; if (t < .3) rollo(k, 0, y - .2, .16, .16, una(r, [0x2f7d45, 0xcf6a2f, 0x2a2b2d, 0xd9b23a])); else if (t < .6) for (let j = 0; j < 3; j++) balde(k, 0, y - .15 - j * .2, .18, .1, .15, tinte(una(r, plasticos), 1 - j * .06)); else { k.globo(-.08, y - .1, .2, .1, una(r, plasticos)); k.globo(.09, y - .22, .22, .1, una(r, plasticos)) } }
    }
  },
}
mercancias.z = mercancias.x; mercancias.u = mercancias.v
