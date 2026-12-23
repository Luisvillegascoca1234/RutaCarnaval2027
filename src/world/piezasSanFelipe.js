import { casaCochaM } from './piezasCochabambaMercado'
import { medido, tinte } from './piezasAyacuchoMercado'
import { prisma } from './piezasSucreMontes'
import { letraTigo } from './piezasPetotMercado'
import { desconches, laguna, parche } from './desconche'
import { random } from './path'
import ciudad from './startBlocks'
import { originalRing } from './lineaMunicipal'

// Piezas de San Felipe y de las calles que bajan a ella. Reciben el estuche
// de medido(): abscisas en metros desde el extremo izquierdo de la acera,
// mirando desde la calle, tomadas de los alzados rectificados de 2015.
export { medido, tinte } from './piezasAyacuchoMercado'
export { almenas, cartela, cerco, chapas, cornisa, espigaAncha, juntas, letraTigo, medianera, papeles, paves, recercado, rejaLabrada, rejaTijera, tono, trapecio, verja, vidriera } from './piezasPetotMercado'
export { arcoLadrillo, bloques, ola } from './piezasCocW'
export { tejadillo } from './piezasCamachoMercado'
export { prisma } from './piezasSucreMontes'

// Revoque caído en un tramo del frente: pocas lagunas de borde natural.
export const calvas = (e, a, b, y0, y1, n, c, d = .013) => e.fino(() =>
  desconches({ r: e.g.r, quad: (...q) => e.cara(q.slice(0, 4), q[4]) }, a, b, y0, y1, n * 1.3, c, d))
// Cuerpo de ladrillo a la vista bajo una laguna: hiladas dentro del óvalo.
export function calvaLadrillo(g, a0, a1, y0, y1, c = 0xa87a62, d = .014) {
  const x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0, r = random(Math.round((x * 31 + y * 17) * 9) + 3)
  laguna(g, r, x, y, b * 1.12, h * 1.12, 0xb9a58c, d)
  laguna(g, r, x, y - h * .02, b * .98, h * .96, tinte(c, .72), d + .003, false)
  for (let v = -h * .36, k = 0; v < h * .36; v += .085, k++) {
    const m = b * .37 * Math.sqrt(Math.max(0, 1 - (v / (h * .42)) ** 2)) * (.86 + .2 * r())
    for (let s = -m + .12 * (k % 2); s < m - .08; s += .265) if (r() < .92) g.panel(x + Math.min(s + .125, m), y + v, d + .007, .24, .066, tinte(c, .88 + .3 * r()))
  }
}

// La casa corriente por datos. Con nombre propio se queda en el bloque sur
// y no obliga a cargar el del mercado.
export function casaSfeS(g, detalle) {
  casaCochaM(g, detalle)
  if (!detalle) return
  for (const [f, y, w, h, c] of g.p.parches || []) parche(g, f * g.W, y, w * 1.1, h * 1.1, c, .014, f * 3 + y)
  // Grietas quebradas y adhesivos redondos de recarga.
  for (const L of g.p.grietas || []) for (let i = 1; i < L.length; i++) g.line(L[i - 1][0] * g.W, L[i - 1][1], L[i][0] * g.W, L[i][1], .02, i % 2 ? .022 : .014, 0x7d7364)
  for (const [f, y, rad, txt, c] of g.p.pegatinas || []) { g.ring(f * g.W, y, .13, 0, 0, rad, c, 14); g.label(txt, f * g.W, y - .04, .14, rad * 1.5, rad * .5, 0xf2f2ee) }
}

// Vértices de las esquinas: [x, z] y el siguiente de la calle que dobla. Se
// escriben como en el mapa y se leen donde quedó el muro al medir la calle.
const muros = new Map()
for (const [tipo, ...anillos] of ciudad.blocks) if (tipo) for (const r of anillos) originalRing(r)?.forEach((p, i) => muros.set(p.join(), r[i]))
const enMuro = (o) => Object.fromEntries(Object.entries(o).map(([k, p]) => [k, muros.get(p.join()) || p]))
export const V = enMuro({
  soria: [-1049.6, 1769.43], octubre: [-966.9, 1783.74], cunaO: [-956.1, 1786.2], cunaE: [-938.92, 1789.34],
  tarija: [-928.09, 1791.13], potosi: [-829, 1808.47], potosiE: [-810.3, 1811.6],
  hospital: [-857.94, 1818.88], arce: [-876.49, 1922.23], potosiS: [-812.65, 1826.84],
})
export const C = enMuro({
  soriaN: [-1033.27, 1725.65], octubreN: [-954.65, 1750.2], cunaON: [-944.12, 1753.5], cunaEN: [-929.8, 1758],
  tarijaN: [-920.06, 1760.99], potosiN: [-826.63, 1789.19], potosiEN: [-811.8, 1797.2],
  potosiS: [-812.65, 1826.84], potosiS2: [-817.45, 1863.14], arceE: [-825.4, 1928.48],
})

// Del plano de la ciudad a las coordenadas del alzado: [a, d].
export function punto(g, X, Z) {
  const { x, z, u, v, front } = g.w, dx = X - x, dz = Z - z
  return [g.W / 2 - (dx * u + dz * v), dx * v - dz * u + (front.retiro || 0)]
}
// Punto a c metros del vértice P en la dirección de Q.
export const hacia = (P, Q, c) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * c / L, P[1] + (Q[1] - P[1]) * c / L] }

// ---------------------------------------------------------------------
// Casa en chaflán. Las dos calles dibujan su frente hasta el corte y sólo
// una, con dibuja, el paño oblicuo. El cuerpo sigue la planta achaflanada.
// lado: extremo que da a la esquina. P: vértice; Q: el siguiente de la otra
// calle; corte: metros que pierde cada frente.
// ---------------------------------------------------------------------
// Losa de la acera bajo el chaflán: gris al norte, clara al sur de San Felipe.
export const losaS = 0x8b9296, losaCrema = 0xc9bfb0
// Losas del paño de acera que cierra un chaflán: siguen la modulación de la
// calle y se recortan contra el polígono convexo [a, d].
export function losas(g, pts, c, y = .17, paso = .98) {
  const area = pts.reduce((s, [a, d], i) => { const [b, e] = pts[(i + 1) % pts.length]; return s + a * e - b * d }, 0), P = area > 0 ? [...pts].reverse() : pts
  const corta = (poly, k, v, s) => poly.flatMap((p, i) => { const q = poly[(i + 1) % poly.length], m = (p[k] - v) * s, n = (q[k] - v) * s, r = m >= 0 ? [p] : []; if (m * n < 0) { const t = m / (m - n); r.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) } return r })
  const abanico = (poly, h, col) => { for (let i = 1; i < poly.length - 1; i += 2) g.quad(...[poly[0], poly[i], poly[i + 1], poly[Math.min(i + 2, poly.length - 1)]].map(([a, d]) => [a, h, d]), col) }
  abanico(P, y, tinte(c, .6))
  const en = (k, f) => Math.floor(f(...P.map((p) => p[k])) / paso)
  for (let i = en(0, Math.min); i <= en(0, Math.max); i++) for (let j = en(1, Math.min); j <= en(1, Math.max); j++) {
    const t = [[0, i * paso + .009, 1], [0, (i + 1) * paso - .009, -1], [1, j * paso + .009, 1], [1, (j + 1) * paso - .009, -1]].reduce((q, r) => q.length ? corta(q, ...r) : q, P)
    if (t.length > 2) abanico(t, y + .006, tinte(c, .95 + .1 * (((i * 7 + j * 13) % 5 + 5) % 5) / 4))
  }
}
export function achaflanada(e, { lado, P, Q, corte, H = e.H, y0 = -.3, c, fondo = 8, techo = tinte(c, .72), dibuja, losa = losaS }) {
  const { g } = e, W = g.W, der = lado === 'der', borde = der ? W - corte : corte, A = cantoOpuesto(g, lado, P, Q, corte)
  const B = punto(g, ...hacia(P, Q, fondo))
  e.base(() => prisma(g, der ? [[0, 0], [borde, 0], A, B, [0, -fondo]] : [B, A, [borde, 0], [W, 0], [W, -fondo]], y0, H, c, techo))
  if (dibuja) {
    // La acera llega hasta el paño oblicuo.
    e.base(() => { const O = punto(g, ...P), f = O[1] + .16; losas(g, [[borde, f], [O[0], f], A, [borde, 0]], losa) })
    const [p, q] = der ? [[borde, 0], A] : [A, [borde, 0]], L = Math.hypot(q[0] - p[0], q[1] - p[1])
    medido(0, L, (m) => dibuja(m, L))(g.plano(p[0], p[1], q[0], q[1]), e.detalle)
  }
  return A
}
// Fin del chaflán en la otra calle, a ras de su lienzo: los dos frentes de la
// esquina llevan el mismo retiro.
export function cantoOpuesto(g, lado, P, Q, corte) {
  const A = punto(g, ...hacia(P, Q, corte)), B = punto(g, ...hacia(P, Q, corte + 1)), r = -(g.p.retiro || 0), s = lado === 'der' ? 1 : -1
  return [A[0] - s * (B[1] - A[1]) * r, A[1] + s * (B[0] - A[0]) * r]
}

// Faldón entre un alero y una cumbre dados como puntos [a, d]; canales de
// chapa o de teja en la pasada de detalle.
export function agua(e, [p, q], [r, s], y0, y1, c, { paso = .22, ancho = .34, tono = .72, teja } = {}) {
  const { g, detalle } = e, en = (t, k) => { const a = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], b = [r[0] + (s[0] - r[0]) * t, r[1] + (s[1] - r[1]) * t]; return [a[0] + (b[0] - a[0]) * k, y0 + (y1 - y0) * k, a[1] + (b[1] - a[1]) * k] }
  if (!detalle) { g.quad(en(0, 0), en(1, 0), en(1, 1), en(0, 1), c); return }
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / paso)), sube = ([a, y, d]) => [a, y + .025, d]
  for (let i = 0; i < n; i++) { const t0 = (i + .5 - ancho / 2) / n, t1 = (i + .5 + ancho / 2) / n; g.quad(sube(en(t0, 0)), sube(en(t1, 0)), sube(en(t1, 1)), sube(en(t0, 1)), tinte(c, tono)); if (teja) { const [a, y, d] = en((i + .5) / n, 0); g.box(a, y + .04, d, paso * .5, .1, .1, tinte(c, 1.08)) } }
}
// Cubierta de la casa en chaflán, con limatesas en los tres quiebros.
export function cubiertaEsquina(e, { lado, P, Q, corte, y, sube = 1.6, vuelo = .5, fondo = 7.6, c, canto = tinte(c, .7), teja, chaflan = true, hastial = tinte(c, .8) }) {
  const { g, detalle } = e, W = g.W, der = lado === 'der', k = Math.tan(Math.PI / 8), X = (a) => der ? a : W - a, r = fondo / 2
  const A = cantoOpuesto(g, lado, P, Q, corte), s = der ? 1 : -1
  const p0 = [X(0), vuelo], p1 = [X(W - corte + vuelo * k), vuelo], p2 = [A[0] + s * vuelo, A[1] + vuelo * k], q0 = [X(0), -r], q1 = [X(W - r), -r], y1 = y + sube, o = { teja, paso: teja ? .29 : .22, ancho: teja ? .42 : .34 }
  const orden = (a, b) => der ? [a, b] : [b, a]
  agua(e, orden(p0, p1), orden(q0, q1), y, y1, c, o)
  if (chaflan) agua(e, orden(p1, p2), [q1, q1], y, y1, tinte(c, .95), o)
  if (detalle) return
  // Vertiente del patio, hastial, tabla del alero y cielo del vuelo.
  agua(e, orden([X(W - 2 * r), -2 * r], [X(0), -2 * r]), orden(q1, q0), y, y1, tinte(c, .88))
  g.quad([X(0), y, vuelo * .2], [X(0), y1 - .03, -r], [X(0), y, -2 * r], [X(0), y, -2 * r], hastial)
  for (const [a, b, m, n] of [[p0, p1, [X(0), 0], [X(W - corte), 0]], ...(chaflan ? [[p1, p2, [X(W - corte), 0], A]] : [])]) {
    const [i, j] = orden(a, b), [t, u] = orden(m, n)
    g.quad([i[0], y - .16, i[1]], [j[0], y - .16, j[1]], [j[0], y + .02, j[1]], [i[0], y + .02, i[1]], canto)
    g.quad([t[0], y - .15, t[1]], [u[0], y - .15, u[1]], [j[0], y - .15, j[1]], [i[0], y - .15, i[1]], tinte(canto, .7))
  }
}

// Mural de telefonía: disco azul, aro blanco, palabra y globos.
export function muralTigo(e, s, y, r, { globos = true, d = .02, aro = 0xf1f2f4 } = {}) {
  const { g } = e, x = e.X(s)
  e.base(() => { if (globos) for (const [u, v, q, c] of [[-.75, 1.75, .17, 0xc23c40], [-1.12, 1.35, .36, 0x86a93f], [-.62, .92, .52, 0xd9ac62]]) g.ring(x + u * r, y + v * r, d + q * .004, 0, 0, q * r, c, 16); g.ring(x, y, d + .006, 0, 0, r, 0x2a439a, 26); g.ring(x, y, d + .01, r * .97, r * .97, .05 * r + .01, aro, 28) })
  letraTigo(e, s, y + r * .02, r * .72, d + .02)
}

// Balconcillo bajo de hierro delante de una ventana.
export function antepecho(e, a, b, y0, y1, c = 0x6c6660, d = .14) {
  e.fino(() => { const n = Math.max(3, Math.round((b - a) / .24)), w = (b - a) / n, h = y1 - y0; for (let i = 0; i <= n; i++) e.pano(a + i * w - .012, a + i * w + .012, y0, y1, c, d); for (let i = 0; i < n; i++) { e.g.ring(e.X(a + (i + .5) * w), y0 + h * .66, d + .004, w * .4, h * .2, .02, c, 10); e.g.ring(e.X(a + (i + .5) * w), y0 + h * .28, d + .004, w * .3, h * .13, .02, c, 8) } for (const y of [y0, y0 + h * .46, y1]) e.pano(a - .04, b + .04, y - .022, y + .022, c, d + .006) })
}

// Letrero de chapa perpendicular u oblicuo, visto por las dos caras.
export const oblicuo = (e, a, da, b, db, y0, y1, fondo, dibuja) => {
  e.base(() => { e.cara([[a, y0, da], [b, y0, db], [b, y1, db], [a, y1, da]], fondo); e.cara([[b, y0, db - .05], [a, y0, da - .05], [a, y1, da - .05], [b, y1, db - .05]], tinte(fondo, .85)) })
  if (dibuja) e.pliegue(a, da, b, db, dibuja)
}

// Pintada de varios trazos sin lectura posible.
export const pintada = (e, a, b, y, c, n = 1) => { for (let i = 0; i < n; i++) e.garabato(a + (b - a) * i / n, a + (b - a) * (i + .85) / n, y + (i % 2) * .22, c) }
