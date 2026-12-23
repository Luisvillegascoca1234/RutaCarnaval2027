import { isPhone } from './gpuMemory'
import { con, tinte } from './piezasBolivarEste'
import { CHAPA, TELA } from './materia'

// Género de los puestos de acera, armado con caras sueltas: sólo se dibuja lo
// que da a la calle, así una bolsa cuesta lo mismo que un cubo liso. s corre a
// lo largo del puesto, y sube y d sale hacia el comprador. Ningún envase copia
// una marca: son franjas, óvalos y tapas de los colores que se ven en la acera.
const { cos, sin, PI, max } = Math, lados = [-1, 1]
export const golosinas = [
  [0xd3312c, 0xf4d23c], [0xf1c22e, 0xc9302b], [0x2f8a45, 0xf3e6a0], [0x2a62ad, 0xf2f0ea], [0xe5752a, 0xfff0c4],
  [0x8b3a8e, 0xf5c9dd], [0xe46f9e, 0xfdf6ec], [0x9fcf3c, 0x2f7a3c], [0x7a4326, 0xe9c27a], [0x35a5b8, 0xf7e14e], [0xe9e4d6, 0xc9302b], [0xb71f38, 0xf6f2ea],
]
export const panes = [[0xe8c98d, 0xf6ead0], [0xd9a861, 0xf3dfb4], [0xefe0b8, 0xd98f3d], [0xe2b777, 0xd2453a], [0xf0e6cf, 0x9fbf5a]]
export const refrescos = [[0xe8731f, 0x2c5fa8], [0xf0a81f, 0xd1302c], [0x2b120f, 0xc4222b], [0x35200f, 0x2457a6], [0x86bf3f, 0xf3f1e6], [0xd8eef2, 0x3a8fd0], [0xf3b53a, 0xf5f2e8], [0xcf3a3f, 0xf3efe2]]
const una = (r, l) => l[Math.floor(r() * l.length)]
const fino = !isPhone()

// La acera queda 12 cm por encima de la rasante en la que nace el conjunto.
export function sobreAcera({ caja, tubo, globo, paño, viga, sinSombra }, alto = .122) {
  const p = ([s, y, d]) => [s, y + alto, d]
  return { caja: (s, y, ...r) => caja(s, y + alto, ...r), tubo: (s, y, ...r) => tubo(s, y + alto, ...r), globo: (s, y, ...r) => globo(s, y + alto, ...r), paño: (a, b, c, d, col) => paño(p(a), p(b), p(c), p(d), col), viga: (a, b, ...r) => viga(p(a), p(b), ...r), sinSombra }
}

// Cara vuelta: el perfil [radio, altura, color] gira de frente en tres paños.
function torno({ paño }, s, y, d, perfil, { n = 3, abre = 1.35 } = {}) {
  const p = (i, r, h) => { const a = -abre + 2 * abre * i / n; return [s + r * sin(a), y + h, d + r * cos(a)] }
  for (let k = 1; k < perfil.length; k++) {
    const [r0, h0] = perfil[k - 1], [r1, h1, c] = perfil[k]
    for (let i = 0; i < n; i++) paño(p(i, r0, h0), p(i + 1, r0, h0), p(i + 1, r1, h1), p(i, r1, h1), c)
  }
}

// Bolsa inflada con sus dos cierres. El dibujo depende de los colores, para
// que las iguales se repitan juntas y las vecinas no compartan estampado.
export function bolsa({ paño }, s, y, d, w, h, [c, c2], { cae = 0, vira = 0 } = {}) {
  const b = w * .24, m = h * .085, q = (k, t, f = 0) => [s + k * w / 2 * cos(vira), y + t, d + k * w / 2 * sin(vira) + cae * (1 - t / h) + (1 - Math.abs(k)) * b + f]
  // Las dos mitades del vientre reciben distinta luz; el estampado las sigue.
  const cara = (k0, k1, a0, a1, b0, b1, col, f = .005) => paño(q(k0, h * a0, f), q(k1, h * a1, f), q(k1, h * b1, f), q(k0, h * b0, f), col)
  const faja = (k, a0, a1, b0, b1, col, f) => { cara(-k, 0, a0, (a0 + a1) / 2, b0, (b0 + b1) / 2, col, f); cara(0, k, (a0 + a1) / 2, a1, (b0 + b1) / 2, b1, tinte(col, 1.05), f) }
  cara(-1, 0, .085, .085, .915, .915, tinte(c, .92), 0); cara(0, 1, .085, .085, .915, .915, tinte(c, 1.05), 0)
  const tipo = ((c >> 4) + (c2 >> 9)) % 4
  if (tipo === 0) { faja(.94, .24, .44, .5, .72, c2); if (fino) faja(.5, .4, .46, .52, .58, tinte(c, .8), .01) }
  else if (tipo === 1) {
    cara(-.7, 0, .46, .3, .56, .72, c2); cara(0, .7, .3, .46, .72, .56, tinte(c2, 1.05))
    if (fino) { faja(.4, .47, .5, .54, .57, c, .012); faja(.92, .12, .12, .2, .2, tinte(c2, .9)) }
  } else if (tipo === 2) { faja(.97, .56, .5, .9, .9, c2); if (fino) { faja(.6, .66, .66, .76, .76, c, .01); cara(-.5, .5, .16, .16, .36, .36, tinte(c, 1.3), b * .55) } }
  else { faja(.97, .1, .1, .34, .26, c2); if (fino) { cara(-.75, -.05, .52, .56, .8, .8, c2, .007); cara(.1, .7, .5, .48, .62, .6, tinte(c2, .85), .007) } }
  if (!fino) return
  paño(q(-1, 0), q(1, 0), q(1, m), q(-1, m), tinte(c, .78)); paño(q(-1, h - m), q(1, h - m), q(1, h), q(-1, h), tinte(c, 1.18))
}
// Ristra colgada: cada bolsa tapa el cierre de la siguiente.
export function ristra(g, s, y, d, n, w, h, colores, r) {
  g.caja(s, y + .02, d, .012, .05, .012, 0xd9d2c0)
  for (let i = 0; i < n; i++) bolsa(g, s + (r() - .5) * .025, y - h - i * h * .74, d + .012 * (i % 2), w, h, Array.isArray(colores[0]) ? una(r, colores) : colores, { cae: .035, vira: (r() - .5) * .5 })
}
// Botella de refresco con etiqueta, hombro y tapa.
export function botella(g, s, y, d, r, h, [liq, et], tapa = et) {
  torno(g, s, y, d, [[r * .86, 0], [r, h * .05, tinte(liq, .8)], [r, h * .3, liq], [r * 1.03, h * .3, et], [r * 1.03, h * .56, et], [r, h * .56, liq], [r * .96, h * .68, tinte(liq, 1.1)], [r * .36, h * .88, tinte(liq, 1.2)], [r * .42, h * .885, tapa], [r * .42, h, tapa]])
  if (fino) g.paño([s - r * .42, y + h * .38, d + r * 1.06], [s + r * .42, y + h * .38, d + r * 1.06], [s + r * .42, y + h * .48, d + r * 1.06], [s - r * .42, y + h * .48, d + r * 1.06], 0xf4f1e6)
}
export function lata(g, s, y, d, r, h, [c, c2]) {
  torno(g, s, y, d, [[r, 0], [r, h * .06, 0xb9bcbd], [r, h * .3, c], [r * 1.01, h * .3, c2], [r * 1.01, h * .66, c2], [r, h * .66, c], [r, h * .94, c], [r * .9, h, 0xc9ccca]])
  g.paño([s - r * .9, y + h, d + r * .5], [s + r * .9, y + h, d + r * .5], [s + r * .7, y + h, d - r * .7], [s - r * .7, y + h, d - r * .7], 0xd5d7d4)
}
// Vaso, balde o fuente: ancho arriba, con canto y fondo oscuro.
export function balde(g, s, y, d, r, h, c, { base = .78, dentro = tinte(c, .5), asa } = {}) {
  const n = 9, p = (i, k, t) => [s + k * sin(2 * PI * i / n), y + t, d + k * cos(2 * PI * i / n)]
  for (let i = 0; i < n; i++) {
    g.paño(p(i, r * base, 0), p(i + 1, r * base, 0), p(i + 1, r * .97, h * .9), p(i, r * .97, h * .9), c)
    g.paño(p(i, r * 1.05, h * .88), p(i + 1, r * 1.05, h * .88), p(i + 1, r * 1.05, h), p(i, r * 1.05, h), tinte(c, 1.12))
    g.paño(p(i, r, h * .985), p(i + 1, r, h * .985), p(i + 1, 0, h * .78), p(i, 0, h * .78), dentro)
  }
  if (asa) for (let i = 0; i < 6; i++) { const q = (k) => [s + r * cos(PI * k / 6), y + h * .9 - r * .9 * sin(PI * k / 6), d + r * .9]; g.viga(q(i), q(i + 1), .008, 0xd8d8d2) }
}
// Cartón con cinta, solapas y el sello impreso en la cara.
export function carton(g, s, y, d, w, h, f, { giro = 0, abierto = false, c = 0xb98a58 } = {}) {
  g.caja(s, y + h / 2, d, w, h, f, c, giro)
  const p = (a, t, e = 0) => [s + a * cos(giro) + (f / 2 + e) * sin(giro), y + t, d - a * sin(giro) + (f / 2 + e) * cos(giro)], P = (a, b, t0, t1, e, col) => g.paño(p(a, t0, e), p(b, t0, e), p(b, t1, e), p(a, t1, e), col)
  P(-w * .47, w * .47, h * .02, h * .1, .005, tinte(c, .8)); P(-w * .06, w * .06, h * .62, h, .005, 0xd9c79a)
  if (fino) { P(-w * .4, -w * .1, h * .3, h * .5, .006, tinte(c, .62)); P(w * .16, w * .4, h * .28, h * .34, .006, tinte(c, .62)); P(w * .16, w * .34, h * .4, h * .46, .006, tinte(c, .62)) }
  if (abierto) {
    g.paño(p(-w / 2, h), p(w / 2, h), p(w / 2, h * .84, f * .32), p(-w / 2, h * .84, f * .32), tinte(c, 1.1))
    g.paño([s - w * .46, y + h + .006, d + f * .44], [s + w * .46, y + h + .006, d + f * .44], [s + w * .46, y + h + .006, d - f * .46], [s - w * .46, y + h + .006, d - f * .46], tinte(c, .45))
  }
}
// Estuche de chicles o galletas: bandeja inclinada con sus piezas en fila.
export function estuche(g, s, y, d, w, f, [c, c2], n = 6) {
  const a = y + .035, b = y + .1
  g.paño([s - w / 2, y, d], [s + w / 2, y, d], [s + w / 2, a + .012, d], [s - w / 2, a + .012, d], c)
  g.paño([s - w / 2, y, d - f], [s + w / 2, y, d - f], [s + w / 2, b + .1, d - f], [s - w / 2, b + .1, d - f], c)
  if (fino) g.paño([s - w * .36, b + .03, d - f + .006], [s + w * .36, b + .03, d - f + .006], [s + w * .3, b + .08, d - f + .006], [s - w * .3, b + .08, d - f + .006], c2)
  for (const k of lados) g.paño([s + k * w / 2, y, d], [s + k * w / 2, y, d - f], [s + k * w / 2, b, d - f], [s + k * w / 2, a, d], tinte(c, .8))
  for (let i = 0; i < n; i++) { const l = s - w * .47 + i * w * .94 / n, e = l + w * .94 / n * .86; g.paño([l, a, d - .008], [e, a, d - .008], [e, b, d - f + .015], [l, b, d - f + .015], i % 2 ? c2 : tinte(c2, .86)) }
}
// Banquito: asiento con canto y cuatro patas abiertas.
export function banquito(g, s, y, d, w, h, c, f = w) {
  g.caja(s, y + h - .02, d, w, .04, f, c); g.caja(s, y + h - .06, d, w * .86, .05, f * .86, tinte(c, .78))
  for (const a of lados) { for (const b of lados) g.viga([s + a * w * .36, y + h - .05, d + b * f * .36], [s + a * w * .47, y, d + b * f * .47], .035, tinte(c, .88)); g.viga([s + a * w * .43, y + h * .38, d - f * .42], [s + a * w * .43, y + h * .38, d + f * .42], .024, tinte(c, .8)) }
}
// Javas de botellas: cajón calado de plástico.
export function java(g, s, y, d, w, h, f, c) {
  g.caja(s, y + h / 2, d - .012, w - .03, h - .02, f - .03, tinte(c, .42))
  for (const t of [.06, .5, .94]) g.caja(s, y + h * t, d, w, h * (t === .5 ? .16 : .13), f, c)
  for (let i = 0; i <= 4; i++) g.caja(s + (i / 4 - .5) * (w - .03), y + h / 2, d, .03, h * .98, f + .008, tinte(c, .9))
}

// Lona tensada entre cuatro puntas: cae por su peso, hace arrugas hacia los
// amarres y lleva el ruedo cosido. Orden: frente izq., frente der., fondo der., fondo izq.
export function lona(g, [a, b, c, d], color, { cae = .14, nu = 14, nv = 4, ruedo = .11, costuras = 2, seed = 1, polvo = .06 } = {}) {
  const col = con(TELA, color)
  const p = (u, v) => {
    const q = [0, 1, 2].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v)
    q[1] -= cae * 4 * u * (1 - u) * (1 - v * .55) * (.75 + .25 * sin(PI * v)) + .016 * sin(u * 13 + seed + v * 4) * (1 - v) + .01 * sin(u * 8 + v * 9 + seed * 2)
    return q
  }
  const tono = (u, v) => tinte(col, 1 + .05 * sin(u * 9 + v * 5 + seed) + polvo * sin(u * 23 + seed * 3) * sin(v * 11 + seed))
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) g.paño(p(i / nu, j / nv), p((i + 1) / nu, j / nv), p((i + 1) / nu, (j + 1) / nv), p(i / nu, (j + 1) / nv), tono((i + .5) / nu, (j + .5) / nv))
  const baja = (q, k) => [q[0], q[1] - ruedo * (.92 + .2 * sin(k * .9 + seed)), q[2] - .02 - .018 * sin(k * 1.6)]
  for (let i = 0; i < nu; i++) {
    const m = p(i / nu, 0), n = p((i + 1) / nu, 0)
    g.paño(baja(m, i), baja(n, i + 1), n, m, tinte(col, .84 + .05 * sin(i * 1.6)))
  }
  for (let k = 1; k <= costuras; k++) for (let j = 0; j < nv; j++) {
    const u = k / (costuras + 1), e = .012, q = (x, v) => { const t = p(x, v); return [t[0], t[1] + .006, t[2]] }
    g.paño(q(u - e, j / nv), q(u + e, j / nv), q(u + e, (j + 1) / nv), q(u - e, (j + 1) / nv), tinte(col, .78))
  }
  return p
}

// Plancha de puesto: pliegues trapeciales, marco de ángulo y óxido abajo.
export function plancha(g, a, b, y0, y1, color, { paso = .17, marco = true, fuera = 1 } = {}) {
  const c = con(CHAPA, color)
  const u = b[0] - a[0], v = b[1] - a[1], L = Math.hypot(u, v), n = max(1, Math.round(L / paso)), nx = -v / L * fuera, nz = u / L * fuera
  const p = (t, y, e) => [a[0] + u * t + nx * e, y, a[1] + v * t + nz * e], oxido = 0x6e4a33
  for (let i = 0; i < n; i++) {
    const t = i / n, w = 1 / n
    for (const [k0, k1, e0, e1] of [[0, .62, 0, 0], [.62, .72, 0, .022], [.72, .9, .022, .022], [.9, 1, .022, 0]]) {
      const cara = (h0, h1, col) => g.paño(p(t + k0 * w, h0, e0), p(t + k1 * w, h0, e1), p(t + k1 * w, h1, e1), p(t + k0 * w, h1, e0), col)
      cara(y0 + .1, y1, tinte(c, i % 3 ? 1 : .95)); if (e0 === e1 || fino) cara(y0, y0 + .1, i % 2 ? oxido : tinte(c, .68))
    }
  }
  if (!marco) return
  for (const y of [y0 + .03, y1 - .02]) g.viga(p(0, y, .012), p(1, y, .012), .045, tinte(c, .72))
  for (const t of [0, 1]) g.viga(p(t, y0, .012), p(t, y1, .012), .045, tinte(c, .72))
}
