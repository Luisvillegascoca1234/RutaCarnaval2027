import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { isPhone } from './gpuMemory'
import { prenda } from './prendas'
import { balde, banquito, bolsa, botella, carton, estuche, golosinas, java, lata, panes, refrescos, ristra } from './generoCalle'

// Lo que cada tienda saca a la puerta: la estampa del fondo sigue siendo la
// del atlas, y delante van mostrador, estantes y género en relieve según el
// rubro. Se dibuja sólo de cerca y nada pasa de 40 cm sobre la acera.
const { cos, sin, PI, floor, max, min } = Math, lados = [-1, 1], fino = !isPhone()
const una = (r, l) => l[floor(r() * l.length)]
const telasRopa = [0x74384a, 0x3b5273, 0xb09c7d, 0x4c6b5c, 0x7d5d7a, 0xcbc5b8, 0x34363b, 0xad6153, 0x6c879f, 0xc29a55, 0xa3546c, 0x4d7a82]
const plasticos = [0xb8433f, 0x2d6f9f, 0xcf9a3a, 0x3d7d57, 0xd8d3c4, 0xc06a35, 0xc66f92, 0x4aa0a8]

// Dibujante de género sobre los ejes del alzado, centrado en (x, y0, z).
export function sobreMuro({ box, quad }, x = 0, y0 = 0, z = 0) {
  const p = ([s, y, d]) => [x + s, y0 + y, z + d], paño = (a, b, c, d, col) => quad(p(a), p(b), p(c), p(d), col)
  const caja = (s, y, d, l, h, f, c) => box(x + s, y0 + y, z + d, l, h, f, c)
  const giro = (n, r, y, i, ry = r) => [r * cos(2 * PI * i / n), y, ry * sin(2 * PI * i / n)]
  return {
    paño, caja, sinSombra: (f) => f(),
    tubo(s, y, d, r, h, c) { for (let i = 0; i < 6; i++) { const [a, , b] = giro(6, r, 0, i), [e, , f] = giro(6, r, 0, i + 1); paño([s + a, y - h / 2, d + b], [s + e, y - h / 2, d + f], [s + e, y + h / 2, d + f], [s + a, y + h / 2, d + b], c); if (i < 3) { const [u, , v] = giro(6, r, 0, i + 3), [m, , n] = giro(6, r, 0, i + 4); if (i % 2 === 0) paño([s + a, y + h / 2, d + b], [s + e, y + h / 2, d + f], [s + u, y + h / 2, d + v], [s + m, y + h / 2, d + n], c) } } },
    globo(s, y, d, r, c, ry = r) {
      const p = (i, j) => { const a = -PI / 2 + PI * i / 4 + PI / 2, t = -PI / 2 + PI * j / 3; return [s - r * cos(a) * cos(t), y + ry * sin(t), d + r * sin(a) * cos(t)] }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) paño(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), c)
    },
    viga(a, b, g, c) {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...u) || 1, e = Math.abs(u[1]) > .8 * L ? [1, 0, 0] : [0, 1, 0]
      const n = [u[1] * e[2] - u[2] * e[1], u[2] * e[0] - u[0] * e[2], u[0] * e[1] - u[1] * e[0]].map((q) => q / L), k = Math.hypot(...n) || 1, m = n.map((q) => q / k * g / 2), w = [u[1] * m[2] - u[2] * m[1], u[2] * m[0] - u[0] * m[2], u[0] * m[1] - u[1] * m[0]].map((q) => q / L)
      const q = (o, i, j) => [0, 1, 2].map((t) => o[t] + m[t] * i + w[t] * j)
      for (const [i, j, k, l] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]]) paño(q(a, i, j), q(a, k, l), q(b, k, l), q(b, i, j), c)
    },
  }
}

// Prendas en percha (prendas.js): el gancho sube 7,5 cm sobre `y`.
export const polera = (g, s, y, d, w, h, c, { manga = .42, franja, frente = 1, semilla = Math.round(s * 97) } = {}) =>
  prenda(g, s, y - .075, d, w, h, c, { tipo: manga > .6 ? 'chompa' : 'polera', franja, frente, semilla })
export function pantalon({ paño }, s, y, d, w, h, c) {
  for (const k of lados) paño([s + k * w * .27 - w * .2, y - h, d + .015], [s + k * w * .27 + w * .2, y - h, d + .015], [s + k * w * .24 + w * .24, y, d + .02], [s + k * w * .24 - w * .24, y, d + .02], tinte(c, k < 0 ? .88 : 1.05))
  paño([s - w * .48, y - .06, d + .028], [s + w * .48, y - .06, d + .028], [s + w * .48, y, d + .028], [s - w * .48, y, d + .028], tinte(c, .6))
}
export function pollera({ paño }, s, y, d, w, h, c) {
  const n = 7; for (let i = 0; i < n; i++) { const a = -1 + 2 * i / n, b = -1 + 2 * (i + 1) / n, e = i % 2 ? .03 : 0; paño([s + a * w / 2, y - h, d + .05 - e], [s + b * w / 2, y - h, d + .02 + e], [s + b * w * .2, y, d + .02], [s + a * w * .2, y, d + .02], tinte(c, i % 2 ? .82 : 1.06)); paño([s + a * w / 2, y - h, d + .056 - e], [s + b * w / 2, y - h, d + .026 + e], [s + b * w * .48, y - h * .93, d + .026 + e], [s + a * w * .48, y - h * .93, d + .056 - e], tinte(c, 1.5)) }
}
export function perchero(g, r, s0, s1, y, d, alto = .66) {
  g.viga([s0, y + .03, d], [s1, y + .03, d], .022, 0x9a9c98)
  const n = max(1, Math.round((s1 - s0) / .3))
  for (let i = 0; i < n; i++) {
    const s = s0 + (i + .5) * (s1 - s0) / n, w = min(.44, (s1 - s0) / n * 1.2), c = una(r, telasRopa), t = r(), e = d + .015 * (i % 2)
    const tipo = t < .3 ? 'polera' : t < .45 ? 'chompa' : t < .62 ? 'camisa' : t < .7 ? 'vestido' : ''
    if (tipo) prenda(g, s, y - .075, e + .05, w, alto * { polera: .88, chompa: .86, camisa: .98, vestido: 1.3 }[tipo], c, { tipo, franja: r() < .45 ? una(r, telasRopa) : undefined, semilla: Math.round(r() * 999) })
    else if (t < .84) pantalon(g, s, y, e, w * .72, alto * 1.35, una(r, [0x2c3f63, 0x3a4d74, 0x2b2d33, 0x6b5a45])); else pollera(g, s, y, e, w * 1.1, alto * .85, c)
  }
}
export function escoba(g, s, d, h, c, palo = 0xc9a878) {
  g.viga([s, .24, d], [s + .03, h, d - .1], .025, palo)
  for (let i = 0; i < 4; i++) { const a = -.13 + i * .065; g.paño([s + a * 1.25, 0, d + .02], [s + (a + .065) * 1.25, 0, d + .02], [s + a * .7 + .046, .24, d + .015], [s + a * .7, .24, d + .015], tinte(c, i % 2 ? .86 : 1.06)) }
  g.caja(s, .25, d, .2, .05, .05, tinte(c, .7))
}
export function pala(g, s, d, h) {
  g.viga([s, .32, d], [s, h, d - .06], .03, 0xb98f5e); g.viga([s - .07, h, d - .06], [s + .07, h, d - .06], .03, 0x8a5f3c)
  g.paño([s - .11, .1, d + .02], [s + .11, .1, d + .02], [s + .1, .38, d + .04], [s - .1, .38, d + .04], 0x4a4d50); g.paño([s, 0, d + .02], [s, 0, d + .02], [s + .11, .1, d + .02], [s - .11, .1, d + .02], 0x5d6063)
}
export function rollo({ paño }, s, y, d, R, c, grueso = .05) {
  const n = 12, p = (i, k, e) => [s + k * cos(i * 2 * PI / n), y + k * sin(i * 2 * PI / n), d + e]
  for (let i = 0; i < n; i++) for (const [a, b, e, t] of [[R, R * .84, .02, 1], [R * .82, R * .66, .032, .82]]) paño(p(i, a, e), p(i + 1, a, e), p(i + 1, b, e), p(i, b, e), tinte(c, t * (i % 2 ? .94 : 1.04)))
  for (const i of [1, 5, 9]) paño(p(i, R * 1.02, .04), p(i + .5, R * 1.02, .04), p(i + .5, R * .64, .04), p(i, R * .64, .04), 0xe8e4d8)
  void grueso
}
export function cajon(g, s, y, d, w, f, frutos, r) {
  const c = 0xb98e5b, h = .15
  for (const t of [.02, .1]) g.caja(s, y + t + .025, d + f / 2, w, .055, .02, t > .05 ? c : tinte(c, .9)); for (const k of lados) g.caja(s + k * w / 2, y + h / 2, d, .02, h, f, tinte(c, .85))
  g.paño([s - w / 2, y + h * .7, d + f / 2], [s + w / 2, y + h * .7, d + f / 2], [s + w / 2, y + h * .95, d - f / 2], [s - w / 2, y + h * .95, d - f / 2], tinte(frutos[0], .5))
  const R = frutos[1], n = max(2, floor(w / R / 2)), m = max(1, min(3, floor(f / R / 2)))
  for (let j = 0; j < m; j++) for (let i = 0; i < n - (j === 1 ? 1 : 0); i++) g.globo(s - w / 2 + (i + .5 + (j === 1 ? .5 : 0)) * w / n, y + h * .82 + j * .03 + r() * .015, d + f / 2 - (j + .55) * f / m, R * (.92 + r() * .2), tinte(frutos[0], .88 + r() * .24), R * (frutos[2] ?? .95))
}
export const frutas = [[0xe5872c, .05], [0xc23a2f, .048], [0xe6c23f, .055, .7], [0x8fae43, .05], [0x6d8f3a, .075, .85], [0xb7884f, .052, .8], [0x7f3b52, .05], [0xd9d0b4, .055, .8]]
export function saco(g, s, y, d, R, h, tela, dentro) {
  const n = 8, p = (i, k, t) => [s + k * cos(2 * PI * i / n), y + t, d + k * .8 * sin(2 * PI * i / n)]
  for (let i = 0; i < n; i++) { for (const [a, b, u, v, t] of [[.86, 1, 0, h * .4, .9], [1, .9, h * .4, h * .86, 1], [1.06, 1, h * .8, h, 1.12]]) g.paño(p(i, R * a, u), p(i + 1, R * a, u), p(i + 1, R * b, v), p(i, R * b, v), tinte(tela, t * (i % 2 ? .95 : 1.03))); g.paño(p(i, R * .95, h * .96), p(i + 1, R * .95, h * .96), p(i + 1, 0, h * 1.08), p(i, 0, h * 1.08), tinte(dentro, i % 2 ? .9 : 1.06)) }
}
// Mostrador de vidrio con dos baldas y marco de aluminio.
function mostrador(g, s0, s1, h, f, c, llenar) {
  const m = (s0 + s1) / 2, L = s1 - s0, a = 0xb9bcb8
  g.caja(m, h * .16, f / 2, L, h * .32, f, c); g.caja(m, h, f / 2, L + .03, .03, f + .03, a); g.paño([s0, h * .33, .012], [s1, h * .33, .012], [s1, h, .012], [s0, h, .012], 0x4a4c4a)
  for (const s of [s0 + .012, s1 - .012]) g.caja(s, h * .66, f - .012, .024, h * .66, .024, a); g.caja(m, h * .34, f - .012, L, .024, .024, a); g.caja(m, h * .67, f / 2, L - .03, .012, f - .03, 0xb9c6c4)
  llenar(h * .34 + .012, h * .67 + .006)
}
function hilera(g, r, s0, s1, y, d, w, h, gama) {
  const n = max(1, floor((s1 - s0) / w)); let c
  for (let i = 0; i < n; i++) { c = i && r() < .5 ? c : una(r, gama); bolsa(g, s0 + (i + .5) * (s1 - s0) / n, y, d, w * .95, h * (.9 + r() * .2), c, { vira: (r() - .5) * .3 }) }
}
const frasco = (g, s, y, d, w, h, c, tapa) => { g.caja(s, y + h * .42, d, w, h * .84, w * .7, c); g.caja(s, y + h * .92, d, w * .6, h * .16, w * .5, tapa); if (fino) g.paño([s - w * .4, y + h * .2, d + w * .36], [s + w * .4, y + h * .2, d + w * .36], [s + w * .4, y + h * .56, d + w * .36], [s - w * .4, y + h * .56, d + w * .36], 0xf1eee4) }

// Cada rubro: L es el ancho del hueco, h su alto, k el lado que queda libre
// para pasar y m el borde del género por ese lado.
const rubros = {
  abarrotes(g, r, L, h, k, a, b) {
    mostrador(g, a, b, .86, .3, una(r, [0x8a5f3c, 0x5f7f8a, 0xb9b0a0]), (y0, y1) => { hilera(g, r, a + .03, b - .03, y0, .2, .15, .2, golosinas); hilera(g, r, a + .03, b - .03, y1, .2, .15, .19, golosinas) })
    for (let s = a + .16; s < b - .1; s += .31) estuche(g, s, .875, .27, .25, .16, una(r, golosinas), 6)
    for (let s = -L / 2 + .16, i = 0; s < L / 2 - .1; s += .24, i++) if (r() < .75) ristra(g, s, h - .1, .12, 2 + floor(r() * 3), .16, .19, una(r, golosinas), r)
    const t = k * (L / 2 - .2); java(g, t, 0, .22, .36, .26, .3, una(r, [0x2c5da0, 0x9c2f2b, 0x2f7d45])); for (let i = 0; i < 3; i++) botella(g, t - .11 + i * .11, .27, .26, .048, .33, refrescos[floor(r() * 8)])
  },
  verdulera(g, r, L, h, k, a, b) {
    for (const [y, d, e] of [[.28, .3, .26], [.56, .16, .26]]) { const n = max(1, Math.round((b - a) / .45)); for (let i = 0; i < n; i++) cajon(g, a + (i + .5) * (b - a) / n, y, d - .05, (b - a) / n - .03, e, una(r, frutas), r); g.caja((a + b) / 2, y - .02, d - .05, b - a, .03, e, 0x8a6240) }
    for (const s of [a + .03, b - .03]) g.caja(s, .28, .2, .05, .56, .05, 0x7a5536); saco(g, k * (L / 2 - .24), 0, .22, .2, .44, 0xe3dccb, una(r, [0xb7884f, 0xd9d0b4, 0x7f3b52]))
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.globo(-L * .3 + i * L * .2 + .03 * sin(j * 2), h - .25 - j * .09, .1, .05, [0xe6c23f, 0xd9d0b4, 0xb23a2c, 0xe6c23f][i], .055)
  },
  ropa(g, r, L, h, k, a, b) {
    perchero(g, r, -L / 2 + .04, L / 2 - .04, h - .08, .14); perchero(g, r, a, b, min(1.2, h * .56), .22, .6)
    for (const s of [a, b]) { g.viga([s, 0, .22], [s, min(1.23, h * .56 + .03), .22], .026, 0x9a9c98); g.viga([s, .02, .06], [s, .02, .36], .026, 0x9a9c98) }
  },
  telas(g, r, L, h, k, a, b) {
    for (let s = a + .08; s < b; s += .15) { const c = una(r, telasRopa), t = .85 + r() * .5, R = .06, e = .14 + r() * .06; for (let i = 0; i < 4; i++) { const p = (j) => [s - R * cos(PI * j / 4), e + R * sin(PI * j / 4)], [x0, d0] = p(i), [x1, d1] = p(i + 1); g.paño([x0, .02, d0], [x1, .02, d1], [x1 + .02, t, d1 - .06], [x0 + .02, t, d0 - .06], tinte(c, .84 + .08 * i)); if (fino && i % 2) g.paño([x0, .3, d0 + .004], [x1, .3, d1 + .004], [x1, .36, d1 + .002], [x0, .36, d0 + .002], tinte(c, 1.35)) } g.paño([s - R + .02, t, e - .06], [s + R + .02, t, e - .06], [s + .05, t, e + R - .06], [s - .01, t, e + R - .06], 0xd8c9a8) }
    for (let s = -L / 2 + .2; s < L / 2 - .15; s += .42) { const c = una(r, telasRopa); for (let i = 0; i < 4; i++) g.paño([s - .16 + i * .08, h - 1 - .06 * (i % 2), .1 + .03 * (i % 2)], [s - .08 + i * .08, h - 1 - .06 * ((i + 1) % 2), .13 - .03 * (i % 2)], [s - .08 + i * .08, h - .06, .1], [s - .16 + i * .08, h - .06, .1], tinte(c, i % 2 ? .84 : 1.06)) }
  },
  ferreteria(g, r, L, h, k, a, b) {
    for (let s = a + .1, i = 0; s < b - .05; s += .24, i++) { const t = (i + floor(r() * 2)) % 4; t === 0 ? pala(g, s, .24, 1.25) : t === 1 ? escoba(g, s, .24, 1.35, una(r, plasticos)) : t === 2 ? balde(g, s, 0, .22, .12, .24, una(r, [0x9a9d9b, 0x2f5f9c, 0x2b2c2e]), { asa: true }) : (lata(g, s, 0, .2, .1, .22, [[0xd9d5c8, 0xb8433f], [0xd9d5c8, 0x2d6f9f], [0xe9e4d6, 0x3d7d57]][i % 3]), lata(g, s, .22, .2, .1, .22, [0xd9d5c8, una(r, plasticos)])) }
    for (let s = -L / 2 + .24; s < L / 2 - .2; s += .44) r() < .6 ? rollo(g, s, h - .3, .08, .19, una(r, [0x2f7d45, 0xcf6a2f, 0x2a2b2d, 0xd9b23a, 0x2d6f9f])) : [0, 1, 2].forEach((i) => { g.viga([s - .1 + i * .1, h - .1, .08], [s - .1 + i * .1, h - .42 - r() * .1, .08], .018, 0xb98f5e); g.caja(s - .1 + i * .1, h - .44, .08, .08, .06, .035, 0x4a4d50) })
  },
  zapatos(g, r, L, h, k, a, b) {
    for (let j = 0; j < 4; j++) { const y = .12 + j * .27, d = .3 - j * .06; g.caja((a + b) / 2, y, d - .06, b - a, .02, .18, 0xb9a27e); for (let s = a + .12; s < b - .06; s += .23) { const c = una(r, [0x2d2622, 0x6b4128, 0xe9e4d8, 0xb5333b, 0x2f3f66, 0xc66f92, 0x4a4a4c]); for (const e of [-.045, .045]) { g.caja(s + e, y + .02, d - .02, .07, .02, .2, 0xd8d3c4); g.caja(s + e, y + .06, d - .07, .066, .07, .1, c); g.paño([s + e - .035, y + .03, d + .08], [s + e + .035, y + .03, d + .08], [s + e + .033, y + .095, d - .02], [s + e - .033, y + .095, d - .02], tinte(c, 1.15)) } } }
    for (const s of [a, b]) g.viga([s, 0, .34], [s, 1.12, .04], .03, 0x8a6240)
    for (let s = -L / 2 + .15; s < L / 2 - .1; s += .2) { const c = una(r, [0xe9e4d8, 0xb5333b, 0x2f3f66, 0x2d2622]); for (const e of [-.03, .03]) { g.viga([s, h - .06, .1], [s + e, h - .2, .1], .008, 0xe9e4d8); g.caja(s + e, h - .28, .1, .05, .17, .07, c); g.caja(s + e, h - .28, .14, .05, .18, .014, 0xe4e0d4) } }
  },
  celulares(g, r, L, h, k, a, b) {
    mostrador(g, a, b, .92, .32, 0xd8dcdc, (y0, y1) => { for (const y of [y0, y1]) for (let s = a + .08; s < b - .04; s += .115) { const c = una(r, [0x17181b, 0x17181b, 0x2a3d63, 0xd8dcdc, 0x5a2f44]); g.caja(s, y + .085, .2, .075, .15, .014, c); g.paño([s - .03, y + .025, .209], [s + .03, y + .025, .209], [s + .03, y + .145, .209], [s - .03, y + .145, .209], una(r, [0x4a86c8, 0x3a9a7a, 0x7a5ac0, 0xd87a3a, 0x20242c])) } })
    // Fundas y cables colgados en su cartoncito.
    for (let j = 0; j < 3; j++) for (let s = -L / 2 + .12; s < L / 2 - .06; s += .15) if (r() < .86) { const y = h - .12 - j * .26, c = una(r, plasticos); g.paño([s - .05, y - .2, .07], [s + .05, y - .2, .07], [s + .05, y, .07], [s - .05, y, .07], 0xe9e7df); g.paño([s - .034, y - .18, .078], [s + .034, y - .18, .078], [s + .034, y - .05, .078], [s - .034, y - .05, .078], c); if (fino) g.paño([s - .024, y - .08, .084], [s - .006, y - .08, .084], [s - .006, y - .06, .084], [s - .024, y - .06, .084], 0x202226) }
  },
  botica(g, r, L, h, k, a, b) {
    mostrador(g, a, b, .92, .32, 0xe9ebe6, (y0, y1) => { for (const y of [y0, y1]) for (let s = a + .08; s < b - .04; s += .12) r() < .5 ? frasco(g, s, y, .2, .075, .17, una(r, [0x8a5a2f, 0xe9ebe6, 0x3f8f7a, 0xd8e4ea]), 0xf1f1ec) : (g.caja(s, y + .06, .2, .1, .12, .06, 0xf1f1ec), g.paño([s - .05, y + .03, .232], [s + .05, y + .03, .232], [s + .05, y + .07, .232], [s - .05, y + .07, .232], una(r, [0x2f8f6a, 0x2d6fb0, 0xc23a3a, 0xe0862f]))) })
    for (let s = a + .14; s < b - .1; s += .27) { g.caja(s, 1.0, .16, .2, .12, .1, 0xf1f1ec); g.paño([s - .1, .97, .214], [s + .1, .97, .214], [s + .1, 1.01, .214], [s - .1, 1.01, .214], una(r, [0x2f8f6a, 0x2d6fb0, 0xc23a3a])) }
    const y = h - .32; g.caja(k * (L / 2 - .24), y, .06, .3, .1, .02, 0x2f9a62); g.caja(k * (L / 2 - .24), y, .062, .1, .3, .02, 0x2f9a62)
  },
  libros(g, r, L, h, k, a, b) {
    for (let j = 0; j < 4; j++) { const y = .1 + j * .3, d = .28 - j * .05; g.caja((a + b) / 2, y, d, b - a, .02, .08, 0x8a6240); for (let s = a + .11; s < b - .06; s += .2) { const c = una(r, plasticos), w = .085; g.paño([s - w, y + .02, d + .02], [s + w, y + .02, d + .02], [s + w, y + .25, d - .03], [s - w, y + .25, d - .03], c); g.paño([s - w * .8, y + .19, d - .008], [s + w * .8, y + .19, d - .008], [s + w * .8, y + .235, d - .018], [s - w * .8, y + .235, d - .018], 0xf3efe2); if (fino) g.paño([s - w * .6, y + .05, d + .02], [s + w * .6, y + .05, d + .02], [s + w * .5, y + .16, d - .003], [s - w * .5, y + .16, d - .003], tinte(c, 1.45)) } }
    for (const s of [a, b]) g.viga([s, 0, .32], [s, 1.3, .06], .028, 0x8a6240)
    g.viga([-L / 2 + .05, h - .12, .1], [L / 2 - .05, h - .12, .1], .008, 0xd9d2c0); for (let s = -L / 2 + .16; s < L / 2 - .1; s += .25) { const c = una(r, plasticos); g.paño([s - .1, h - .42, .11], [s + .1, h - .42, .11], [s + .1, h - .12, .1], [s - .1, h - .12, .1], 0xeeebe0); g.paño([s - .085, h - .3, .118], [s + .085, h - .3, .118], [s + .085, h - .15, .11], [s - .085, h - .15, .11], c); g.caja(s, h - .12, .115, .02, .04, .02, 0xc99a55) }
  },
  repuestos(g, r, L, h, k, a, b) {
    for (let s = a + .3; s < b; s += .62) { const m = 2 + floor(r() * 3); for (let j = 0; j < m; j++) { const y = .1 + j * .19, n = 10, p = (i, R, t) => [s + R * cos(-PI * .05 + PI * 1.1 * i / n), y + t, .1 + R * .8 * sin(-PI * .05 + PI * 1.1 * i / n)]; for (let i = 0; i < n; i++) { g.paño(p(i, .3, -.07), p(i + 1, .3, -.07), p(i + 1, .3, .07), p(i, .3, .07), i % 2 ? 0x2c2c2e : 0x232325); g.paño(p(i, .3, .07), p(i + 1, .3, .07), p(i + 1, .24, .095), p(i, .24, .095), 0x343436); g.paño(p(i, .24, .095), p(i + 1, .24, .095), p(i + 1, .16, .085), p(i, .16, .085), 0x1c1c1d) } } }
    for (let s = -L / 2 + .16; s < L / 2 - .1; s += .3) { const t = r(); if (t < .4) rollo(g, s, h - .28, .08, .15, 0x2a2b2d); else if (t < .7) { g.caja(s, h - .25, .1, .16, .2, .1, una(r, [0xd9b23a, 0x2d6f9f, 0xb8433f])); g.caja(s, h - .25, .154, .12, .07, .006, 0xf1eee4) } else { g.tubo(s, h - .3, .1, .05, .34, 0x9a9d9b); g.tubo(s, h - .3, .1, .062, .2, 0xb9bcb8) } }
  },
  gastronomia(g, r, L, h, k, a, b) {
    mostrador(g, a, b, .98, .32, una(r, [0xb5443a, 0xd9b23a, 0xe4e0d4]), (y0, y1) => { for (const y of [y0, y1]) { g.caja((a + b) / 2, y + .01, .17, b - a - .06, .015, .22, 0xc9ccc8); for (let s = a + .11; s < b - .05; s += .125) g.globo(s, y + .05, .2, .055, una(r, [0xcf9148, 0xbd7c36, 0xd9a257, 0xe2b777]), .036) } })
    for (let i = 0; i < 2; i++) botella(g, a + .1 + i * .08, .995, .2, .028, .19, [[0xc23a34, 0xc23a34], [0xe4c33f, 0xe4c33f]][i]); balde(g, b - .14, .995, .18, .07, .12, 0xd8d3c4)
    // Pizarra de precios, en tiza.
    const s = k * (L / 2 - .22), y = .5; g.paño([s - .2, 0, .34], [s + .2, 0, .34], [s + .18, .8, .16], [s - .18, .8, .16], 0x7a5536); g.paño([s - .17, .06, .335], [s + .17, .06, .335], [s + .155, .75, .18], [s - .155, .75, .18], 0x25302b); for (let j = 0; j < 5; j++) for (const [p, q] of [[-.13, .02], [.06, .12]]) g.paño([s + p, .18 + j * .11, .315 - j * .025], [s + p + (q - p) * (.7 + .3 * r()), .18 + j * .11, .315 - j * .025], [s + p + (q - p) * .7, .21 + j * .11, .308 - j * .025], [s + p, .21 + j * .11, .308 - j * .025], j === 4 ? 0xe4c33f : 0xd9dcd4); void y
  },
  oficina(g, r, L, h, k, a, b) {
    for (let s = a + .16; s < b - .1; s += .33) { const y = .8 + .4 * (r() < .5), c = una(r, plasticos); g.paño([s - .13, y, .03], [s + .13, y, .03], [s + .13, y + .38, .03], [s - .13, y + .38, .03], 0xf1eee4); g.paño([s - .11, y + .2, .036], [s + .11, y + .2, .036], [s + .11, y + .35, .036], [s - .11, y + .35, .036], c); for (let j = 0; j < 3; j++) g.paño([s - .1, y + .04 + j * .045, .036], [s + .02 + r() * .08, y + .04 + j * .045, .036], [s + .02, y + .06 + j * .045, .036], [s - .1, y + .06 + j * .045, .036], 0x5a5a58) }
    banquito(g, a + .2, 0, .24, .32, .44, 0x3a3d42, .3)
  },
  bazar(g, r, L, h, k, a, b) {
    for (let s = a + .16; s < b - .08; s += .33) { const c = una(r, plasticos), t = r(); if (t < .45) for (let j = 0; j < 4; j++) balde(g, s, j * .07, .2, .15 - j * .004, .2, j % 2 ? c : tinte(c, .85), { asa: j === 3 }); else if (t < .75) for (let j = 0; j < 5; j++) balde(g, s, j * .045, .2, .16, .1, una(r, plasticos), { base: .7 }); else { escoba(g, s - .06, .24, 1.3, c); escoba(g, s + .1, .22, 1.25, una(r, plasticos)) } }
    for (let s = -L / 2 + .16; s < L / 2 - .1; s += .27) { const c = una(r, plasticos), t = r(); if (t < .4) for (let j = 0; j < 2; j++) balde(g, s, h - .34 - j * .22, .12, .1, .16, tinte(c, 1 - j * .1)); else if (t < .7) g.globo(s, h - .3, .14, .11, c); else { g.paño([s - .1, h - .5, .1], [s + .1, h - .5, .1], [s + .08, h - .12, .1], [s - .08, h - .12, .1], c); for (let i = 0; i < 4; i++) g.paño([s - .09 + i * .05, h - .5, .106], [s - .08 + i * .05, h - .5, .106], [s - .07 + i * .042, h - .12, .106], [s - .08 + i * .042, h - .12, .106], tinte(c, 1.3)) } }
  },
}
const vivos = [0xc9403a, 0x2f6cae, 0xe0b23c, 0x3f9460, 0xd0719a, 0x7a55a0, 0x35a0b4, 0xd9782f]
// Oso de peluche sentado: hocico claro, orejas y patas al frente.
function oso(g, s, y, d, k, c) {
  g.globo(s, y + .3 * k, d, .24 * k, c, .3 * k); g.globo(s, y + .74 * k, d + .02, .21 * k, tinte(c, 1.05)); g.globo(s, y + .69 * k, d + .16 * k, .09 * k, tinte(c, 1.4))
  for (const e of lados) { g.globo(s + e * .17 * k, y + .92 * k, d, .08 * k, tinte(c, .9)); g.globo(s + e * .26 * k, y + .42 * k, d + .1 * k, .09 * k, c, .17 * k); g.globo(s + e * .17 * k, y + .09 * k, d + .24 * k, .11 * k, tinte(c, .92)) }
  if (fino) for (const [u, v, q] of [[-.07, .8, .02], [.07, .8, .02], [0, .73, .025]]) g.caja(s + u * k, y + v * k, d + (v < .75 ? .25 : .2) * k + .02, q * 2 * k, q * 2 * k, .02, 0x231c1a)
}
// Volquete de plástico, de lado: cabina, tolva y ruedas.
function volquete(g, s, y, d, k, c, c2, e = 1) {
  g.caja(s, y + .1 * k, d, .5 * k, .05 * k, .2 * k, 0x2b2c2e); g.caja(s + e * .17 * k, y + .22 * k, d, .15 * k, .2 * k, .2 * k, c); g.caja(s + e * .19 * k, y + .27 * k, d, .12 * k, .08 * k, .206 * k, 0xbcd3dc)
  const [a, b] = [s - e * .26 * k, s + e * .07 * k], z = d + .1 * k; g.paño(...(e > 0 ? [[a + .05 * k, y + .13 * k, z], [b, y + .13 * k, z], [b, y + .3 * k, z], [a, y + .33 * k, z]] : [[b, y + .13 * k, z], [a - .05 * k, y + .13 * k, z], [a, y + .33 * k, z], [b, y + .3 * k, z]]), c2); g.caja((a + b) / 2, y + .22 * k, d - .01, .3 * k, .16 * k, .18 * k, tinte(c2, .85))
  for (const u of [-.17, .15]) for (let i = 0; i < 6; i++) { const t = (j) => [s + e * u * k + .07 * k * cos(PI * j / 3), y + .07 * k + .07 * k * sin(PI * j / 3), d + .11 * k]; if (i % 2 < 1) g.paño([s + e * u * k, y + .07 * k, d + .112 * k], t(i), t(i + 1), t(i + 2), 0x1d1d1f) }
}
// Pelota de gajos y caja con muñeca tras su ventana de celofán.
function pelota(g, s, y, d, R, c, c2) { for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const p = (i, j) => { const a = PI * i / 6, t = -PI / 2 + PI * j / 4; return [s - R * cos(a) * cos(t), y + R * sin(t), d + R * sin(a) * cos(t)] }; g.paño(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), i % 2 ? c : c2) } }
function muneca(g, s, y, d, c, vestido) {
  g.caja(s, y + .19, d, .17, .38, .09, c)
  const z = d + .049
  const q = (a, u, v, k, col, o) => g.paño([s - a, y + u, z + o], [s + a, y + u, z + o], [s + a * k, y + v, z + o], [s - a * k, y + v, z + o], col)
  q(.066, .05, .31, 1, tinte(c, .35), 0); q(.05, .07, .17, .4, vestido, .005); q(.022, .17, .215, 1, vestido, .005); q(.036, .205, .285, .8, 0x4a2f22, .004); q(.022, .215, .268, .9, 0xe0b294, .009); q(.07, .325, .365, 1, 0xf3efe6, .004)
}
rubros.juguetes = (g, r, L, h, k, a, b) => {
  // Tres baldas en grada: muñecas arriba, volquetes en medio y osos al pie.
  for (const [y, d] of [[.42, .24], [.84, .14], [1.26, .06]]) g.caja((a + b) / 2, y - .015, d, b - a, .03, .22, 0xb9a27e)
  for (let s = a + .17, i = 0; s < b - .1; s += .34, i++) i % 3 === 2 ? pelota(g, s, .15, .26, .14, una(r, vivos), 0xf0ece0) : oso(g, s, .0, .24, .4 + .06 * r(), una(r, [0xa87443, 0xc9a06a, 0x7b4f33, 0xd9c3ad, 0xc07f92]))
  for (let s = a + .19; s < b - .12; s += .37) volquete(g, s, .43, .25, .64, una(r, vivos), una(r, vivos), r() < .5 ? 1 : -1)
  for (let s = a + .11; s < b - .06; s += .2) muneca(g, s, .855, .14, una(r, [0xcf5f91, 0xb0407a, 0x7a55a0, 0xd0719a]), una(r, vivos))
  for (let s = a + .17, i = 0; s < b - .08; s += .33, i++) i % 2 ? pelota(g, s, 1.4, .08, .12, una(r, vivos), una(r, vivos)) : oso(g, s, 1.275, .07, .3, una(r, [0xe3d7c6, 0xa87443, 0x8a8f98]))
  // Del dintel cuelgan pelotas en malla y bolsas de surtido con cabecera.
  for (let s = -L / 2 + .16, i = 0; s < L / 2 - .1; s += .25, i++) if (i % 3 === 1) { g.viga([s, h - .02, .16], [s, h - .2, .16], .008, 0xe9e4d8); pelota(g, s, h - .32, .16, .12, una(r, vivos), 0xf0ece0) } else ristra(g, s, h - .06, .13, 2, .17, .22, [una(r, vivos), una(r, vivos)], r)
}
const alias = { frutas: 'verdulera', optica: 'libros' }

// Escaparate de un hueco: x es su eje, y0 el pie y z el plano de la estampa.
export function surtido(g, tipo, x, y0, b, h, z, semilla, { paso = b > 1.5 ? .7 : 0, vuelo = .06 } = {}) {
  const f = rubros[alias[tipo] ?? tipo] ?? rubros.abarrotes, r = random(semilla), k = r() < .5 ? -1 : 1, L = b - .16
  const a = k < 0 ? -L / 2 + paso : -L / 2, e = k < 0 ? L / 2 : L / 2 - paso
  f(sobreMuro(g, x, y0, z + vuelo), r, L, h - .06, k, a, e)
}
export { panes, golosinas, carton, saco as costal }
