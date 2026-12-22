import { random } from './path'
import { tinte } from './piezasBolivarEste'

// Género de los puestos. g: { ancho, y, d, fondo, alto, estantes, de } es el
// plano de la mesa y la altura de la vara del toldo. Cada función usa pocas
// decenas de cajas y sólo se construye al entrar en la cuadra.
const vivos = [0xb5464a, 0x456f9f, 0xd9b557, 0x568a67, 0xcb7f4a, 0x74598a, 0xc98199, 0xebe7dc, 0x3a3a3f, 0x679fa8, 0x8a5a4c, 0xd8d2c2]
const una = (r, lista) => lista[Math.floor(r() * lista.length)]

function rejilla(g, n, m, f) {
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++)
    f(-g.ancho / 2 + (i + .5) * g.ancho / n, g.d - g.fondo / 2 + (j + .5) * g.fondo / m, i, j)
}
// Prendas colgadas de la vara, por delante del toldo.
function colgar({ caja }, r, g, n, tonos, alto = .62) {
  if (!g.alto) return
  for (let i = 0; i < n; i++) {
    const s = -g.ancho / 2 + (i + .5) * g.ancho / n, h = alto * (.75 + r() * .45), c = una(r, tonos), y = g.alto - .16 - h / 2
    caja(s, y, g.d + g.fondo / 2 + .1, g.ancho / n * .66, h, .05, c)
    caja(s, y + h * .32, g.d + g.fondo / 2 + .1, g.ancho / n * .95, h * .26, .055, tinte(c, .92))
  }
}
function cajon({ caja }, s, y, d, w, f, c) {
  caja(s, y + .02, d, w, .04, f, 0xa57d4e)
  for (const k of [-1, 1]) { caja(s, y + .1, d + k * f / 2, w, .16, .025, 0xb98e5b); caja(s + k * w / 2, y + .1, d, .025, .16, f, 0xb98e5b) }
  caja(s, y + .11, d, w - .05, .1, f - .05, tinte(c, .8))
}

const generos = {
  ropa(t, p, g, r) {
    rejilla(g, 5, 2, (s, d) => { for (let k = 0, n = 1 + Math.floor(r() * 3); k < n; k++) t.caja(s, g.y + .04 + k * .07, d, .3, .065, .3, una(r, vivos), (r() - .5) * .3) })
    colgar(t, r, g, 6, vivos)
  },
  telas(t, p, g, r) {
    for (let i = 0; i < 9; i++) t.caja(-g.ancho / 2 + (i + .5) * g.ancho / 9, g.y + .42 + r() * .1, g.d - g.fondo * .3, .15, .86, .15, una(r, vivos), r())
    rejilla({ ...g, d: g.d + g.fondo * .2, fondo: g.fondo * .5 }, 4, 1, (s, d) => t.caja(s, g.y + .08, d, .42, .16, .3, una(r, vivos)))
    colgar(t, r, g, 3, [0xe06f9b, 0xf1efe8, 0x6b8fc4, 0xe8c95a], .8)
  },
  zapatos(t, p, g, r) {
    rejilla(g, 7, 2, (s, d) => { const c = una(r, [0x2d2622, 0x6b4128, 0xf1efe8, 0xc9333b, 0x2f3f66, 0xe06f9b]); for (const k of [-.06, .06]) t.caja(s + k, g.y + .06, d, .085, .1, .24, c) })
    for (let i = 0; i < 6; i++) t.caja(-g.ancho / 2 + .3 + (i % 3) * .34, g.y + .1 + Math.floor(i / 3) * .14, g.d - g.fondo / 2 + .05, .32, .13, .2, una(r, [0xe9e4d8, 0xb5483e, 0x3f6ea3]))
  },
  juguetes(t, p, g, r) {
    rejilla(g, 6, 2, (s, d) => t.caja(s, g.y + .1 + r() * .05, d, .2 + r() * .08, .2 + r() * .14, .16, una(r, vivos), (r() - .5) * .5))
    if (g.alto) for (let i = 0; i < 7; i++) t.globo(-g.ancho / 2 + (i + .5) * g.ancho / 7, g.alto - .3 - (i % 2) * .2, g.d + g.fondo / 2 + .15, .13, una(r, vivos))
  },
  plasticos(t, p, g, r) {
    rejilla(g, 5, 2, (s, d, i, j) => { const c = una(r, vivos); for (let k = 0; k < 2 + (i + j) % 3; k++) t.tubo(s, g.y + .06 + k * .055, d, .17 - k * .004, .1, tinte(c, k % 2 ? 1 : .88)) })
    for (const s of [-.32, .32]) t.tubo(g.ancho * s, .26, g.d + g.fondo / 2 + .16, .16, .3, una(r, vivos))
  },
  ollas(t, p, g, r) {
    rejilla(g, 5, 2, (s, d, i) => { const h = .14 + r() * .16, c = una(r, [0xb9bcbd, 0x8e9294, 0xd0d2d0, 0x7a2f2a]); t.tubo(s, g.y + h / 2, d, .15, h, c); t.tubo(s, g.y + h + .015, d, .158, .03, 0xdadbd8); if (i % 2) t.globo(s, g.y + h + .05, d, .03, 0x262424) })
    colgar(t, r, g, 5, [0x3a3a3c, 0xb9bcbd, 0x8a5a3a], .3)
  },
  papeleria(t, p, g, r) {
    rejilla(g, 7, 3, (s, d) => t.caja(s, g.y + .03 + r() * .05, d, .22, .05 + r() * .09, .17, una(r, vivos), (r() - .5) * .2))
    for (let i = 0; i < 8; i++) t.caja(-g.ancho / 2 + (i + .5) * g.ancho / 8, g.y + .42, g.d - g.fondo / 2, .19, .3, .02, una(r, vivos))
  },
  celulares(t, p, g, r) {
    t.caja(0, g.y + .5, g.d - g.fondo / 2, g.ancho, .9, .03, 0x2d3440)
    for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) t.caja(-g.ancho / 2 + (i + .5) * g.ancho / 9, g.y + .22 + j * .28, g.d - g.fondo / 2 + .03, .11, .19, .02, una(r, vivos))
    rejilla(g, 6, 1, (s, d) => t.caja(s, g.y + .05, d + .1, .2, .1, .26, una(r, [0x232326, 0xdfe2e4, 0x3f6ea3])))
  },
  abarrotes(t, p, g, r) {
    rejilla(g, 7, 2, (s, d, i, j) => { const h = .16 + r() * .16; t.caja(s, g.y + h / 2 + (j ? 0 : .12), d, .19, h, .14, una(r, vivos)) })
    for (const s of [-.3, .05, .36]) { t.tubo(g.ancho * s, .34, g.d + g.fondo / 2 + .24, .2, .46, 0xe9e2cf); t.globo(g.ancho * s, .57, g.d + g.fondo / 2 + .24, .17, una(r, [0xe9dfc2, 0xc99b55, 0xb5482e, 0xf4efe2]), .07) }
  },
  frutas(t, p, g, r) {
    const n = Math.max(2, Math.round(g.ancho / .52))
    rejilla(g, n, 2, (s, d) => {
      const c = una(r, [0xe9812d, 0xf0c53e, 0xc9333b, 0x6fa83f, 0xd9b04a, 0x7a3550])
      cajon(t, s, g.y, d, g.ancho / n * .9, g.fondo * .44, c)
      for (let k = 0; k < 5; k++) t.globo(s + (k % 3 - 1) * .13, g.y + .19 + (k > 2 ? .06 : 0), d + (k > 2 ? 0 : (k - 1) * .05), .068, tinte(c, .9 + r() * .2))
    })
  },
  verduras(t, p, g, r) {
    rejilla(g, 5, 2, (s, d) => { const c = una(r, [0x6fa83f, 0x3f7a3a, 0xc9333b, 0xe9812d, 0xf1efe8, 0x8a4c78]); for (let k = 0; k < 3; k++) t.globo(s + (k - 1) * .1, g.y + .09, d + (k % 2) * .06, .1, tinte(c, .85 + r() * .25), .085) })
    for (const s of [-.33, .33]) { t.tubo(g.ancho * s, .32, g.d + g.fondo / 2 + .22, .19, .42, 0xd8c79a); t.globo(g.ancho * s, .54, g.d + g.fondo / 2 + .22, .17, una(r, [0x6fa83f, 0xe9812d, 0xd9c08a]), .1) }
  },
  papas(t, p, g, r) {
    const n = Math.max(2, Math.round(g.ancho / .5)), suelo = g.alto ? 0 : g.y
    for (let i = 0; i < n; i++) {
      const s = -g.ancho / 2 + (i + .5) * g.ancho / n, d = g.alto ? g.d + g.fondo / 2 + .22 : g.d, c = una(r, [0xf0c53e, 0xeceadf, 0xf0c53e, 0xd9c79c])
      t.tubo(s, suelo + .27, d, .2, .54, c); t.globo(s, suelo + .56, d, .17, una(r, [0x8a5f3c, 0x6b4634, 0xc9a25e, 0xefe4c4]), .08)
      if (g.alto) t.caja(s, g.y + .07, g.d, .34, .14, .34, una(r, [0x8a5f3c, 0xd9c08a, 0x7a4d5a]))
    }
  },
  hierbas(t, p, g, r) {
    rejilla(g, 6, 2, (s, d) => { t.tubo(s, g.y + .08, d, .12, .16, 0xe9e2cf); t.globo(s, g.y + .18, d, .12, una(r, [0x5f7f3f, 0x7f9550, 0xb59a4f, 0x8a5f3c]), .07) })
    for (let i = 0; i < 6; i++) t.globo(-g.ancho / 2 + (i + .5) * g.ancho / 6, g.alto - .3, g.d + g.fondo / 2 + .05, .1, una(r, [0x5f7f3f, 0x7f9550, 0x8f8a4a]), .2)
  },
  comida(t, p, g, r) {
    for (const [i, s] of [-.32, 0, .32].entries()) { t.tubo(g.ancho * s, g.y + .15, g.d - .05, .17, .3, [0xb9bcbd, 0x3a3a3c, 0xd0d2d0][i]); t.tubo(g.ancho * s, g.y + .31, g.d - .05, .178, .03, 0xdadbd8) }
    for (let i = 0; i < 6; i++) t.tubo(-g.ancho / 2 + (i + .5) * g.ancho / 6, g.y + .05, g.d + g.fondo * .36, .05, .1, una(r, [0xf1efe8, 0xe06f9b, 0x46b1bd]))
    t.caja(0, .4, g.d + g.fondo / 2 + .28, g.ancho * .8, .05, .24, 0x9a6f45)
    for (const s of [-.35, .35]) t.caja(g.ancho * s, .2, g.d + g.fondo / 2 + .28, .05, .38, .2, 0x7d5a38)
  },
  jugos(t, p, g, r) {
    t.caja(0, g.y + .34, g.d, g.ancho, .68, g.fondo * .8, 0x2b5fa6)
    for (let i = 0; i < 5; i++) { const s = -g.ancho / 2 + (i + .5) * g.ancho / 5, c = una(r, [0xe9812d, 0xf0c53e, 0xc9333b]); t.tubo(s, g.y + .82, g.d, .1, .27, c); t.tubo(s, g.y + .98, g.d, .105, .05, 0xf1efe8) }
  },
  helados(t, p, g) {
    t.caja(0, g.y + .16, g.d, g.ancho * .9, .32, g.fondo * .8, 0xd9e4e8); t.caja(0, g.y + .34, g.d, g.ancho * .95, .04, g.fondo * .9, 0xb9bcbd)
    t.caja(0, .68, g.d + g.fondo / 2 + .06, g.ancho * .7, .2, .02, 0xf0c53e)
  },
  // Mesas para la k'oa: pliegos blancos con misterios de azúcar y lanas de
  // color, atados de incienso y copal, hojas y sullus colgados de la vara.
  ritual(t, p, g, r) {
    rejilla(g, 4, 2, (s, d) => {
      t.caja(s, g.y + .02, d, .36, .03, .26, 0xf4f1e6)
      for (let k = 0; k < 6; k++) t.caja(s + (k % 3 - 1) * .1, g.y + .05, d + (k > 2 ? .06 : -.06), .075, .035, .085, una(r, [0xe06f9b, 0xf0c53e, 0x7fc08a, 0xf4f1e6, 0xc9333b, 0xd9b04a]))
    })
    for (const y of g.estantes ?? []) for (let i = 0; i < 8; i++) t.tubo(-g.ancho / 2 + (i + .5) * g.ancho / 8, y + .11, g.de, .07, .2, una(r, [0x8a5f3c, 0xd9b04a, 0xb9854a, 0x5f7f3f, 0xf4f1e6, 0xc9333b]))
    for (let i = 0; i < 5; i++) {
      const s = -g.ancho / 2 + (i + .5) * g.ancho / 5, y = g.alto - .34 - (i % 2) * .06, d = g.d + g.fondo / 2 + .08, c = una(r, [0x8c6f55, 0xa58a6c, 0x6f5644, 0xc4b092])
      t.caja(s, y, d, .075, .24, .09, c, .3); t.caja(s, y + .19, d + .03, .035, .2, .04, c, .3, .3); t.caja(s, y + .29, d + .07, .045, .05, .1, tinte(c, .85), .3)
      for (const k of [-1, 1]) for (const q of [.07, -.1]) t.caja(s + k * .03, y + q - .1, d + .05, .016, .19, .02, tinte(c, .8), 0, .25)
      t.caja(s, y + .38, d, .008, .2, .008, 0xd9d2c0)
    }
    colgar(t, r, { ...g, d: g.d - .3 }, 4, [0xc9333b, 0xf0c53e, 0x3c9a5d, 0xe06f9b], .3)
  },
}

export function mercaderia(t, p, g) {
  const r = random(p.seed + 31)
  generos[p.venta ?? 'abarrotes'](t, p, g, r)
  if (!g.estantes) {
    // Cajas y bultos guardados bajo el toldo, detrás de la mesa.
    if (p.tipo === 'toldo') for (let i = 0; i < 3; i++) t.caja((r() - .5) * p.w * .8, .2, -p.f / 2 + .24, .4, .38, .3, una(r, [0xb98e5b, 0xc9a26b, 0xe9e2cf, 0x3f6ea3]), r() * .6)
    return
  }
  if (p.venta !== 'ritual') for (const y of g.estantes) for (let i = 0; i < 8; i++) { const h = .2 + r() * .14; t.caja(-g.ancho / 2 + (i + .5) * g.ancho / 8, y + h / 2, g.de, g.ancho / 9, h, .16, una(r, vivos)) }
}
