import { PIEDRA, Tinta, rojoMarcado } from '../materia'
import { random } from '../path'
import { isPhone } from '../gpuMemory'
import { medianeras } from '../medianeras'
import { swatches } from '../materialesCentro'
import { tinte } from '../mierPetotPiezas'
import { hormigonado } from './lote'

// Materiales de los muros de la zona este: ladrillo visto, revoque sin pintar,
// adobe, bloque y revoque pintado, como se ven en las panorámicas de 2015. Todo
// sale de las celdas del atlas común: una misma celda repetida con la misma medida
// casa con lo que tiene debajo, y otro tono encima se lee como mancha o remiendo.
export const LAD = 0xb5745d
const tono = new Tinta()
const hormigon = 0xaea89d
// El adobe y el bloque tiñen la celda clara de piedra. Los de ladrillo van sobre la suya,
// terrosa, y sólo la templan un poco de casa en casa.
const ADOBE = [0x9c7f5c, 0x8b6f50, 0xa88a66, 0x7f674c], BLOQUE = [0xb9b4aa, 0xa9a59c, 0xc2bcb0]
const arcilla = [0xfcf5ec, 0xe8ded4, 0xf6eadd, 0xfff3e8, 0xdfd7ce, 0xf0e8e0]
// Medida de la muestra en metros: ancho y alto de una celda.
const aparejo = {
  ladrillo: () => isPhone() ? [2.7, 2.31] : [2.45, 1.89],
  adobe: () => [1.7, 1.19], bloque: () => [1.6, 1.83], pintado: () => isPhone() ? [2, 1.56] : [1, .78],
}
const tonoDe = (g, mat) => (mat === 'ladrillo' ? arcilla : mat === 'adobe' ? ADOBE : BLOQUE)[(g.w.seed >>> 2) % (mat === 'ladrillo' ? 6 : mat === 'adobe' ? 4 : 3)]
const celda = { ladrillo: 'ladrillo', adobe: 'piedra', bloque: 'piedra', pintado: 'piedra' }
export const azarDe = (g, k = 0) => random((g.w.seed ^ 0x51f3) + k * 977)

const canales = (c) => [c >> 16, c >> 8 & 255, c & 255]
export function mezcla(a, b, k) {
  const p = canales(a), q = canales(b)
  return p.reduce((s, v, i) => s * 256 + Math.round(v + (q[i] - v) * k), 0)
}
// Qué material tiene un muro del que sólo se anotó el color: los pardos y grises
// de la foto son barro o cemento sin pintar; lo demás es pintura.
export function materia(p, c, H, seed) {
  if (p.mat) return p.mat
  if (c === LAD) return 'ladrillo'
  const [r, g, b] = canales(c), alto = Math.max(r, g, b), s = (alto - Math.min(r, g, b)) / alto, k = (seed >>> 3) % 4
  if (r >= g && g > b && s > .4 && alto < 0xb8 && g < r * .72) return 'ladrillo'
  if (alto > 0xc6 || s > .42 || b > r) return 'pintura'
  if (s < .12) return p.tapia && H < 3.4 && k < 2 ? 'bloque' : 'cemento'
  return 'barro'
}

// Dos muros sin pintar nunca son del mismo gris: arena, barro y cemento de cada obra.
export function matiz(g, mat, c) {
  if (mat !== 'barro' && mat !== 'cemento') return c
  const k = (g.w.seed >>> 4) % 7
  return mezcla(tinte(c, [1, .92, 1.05, .96, 1.02, .88, .98][k]), [0xb09a7c, 0xa8a49b, 0x9d8a72, 0xb5ab9a][k % 4], .22)
}

// Ladrillo visto sin dibujo repetido. La pared va por franjas de hiladas, cada una corrida
// unos ladrillos; al cerrar una muestra, la siguiente toma otras hiladas de la celda.
// Los saltos son de dos en dos, y así la traba sigue de una franja a otra.
export function ladrillos(g, x0, x1, y0, y1, d, c, k0 = 1) {
  const { paint, pt } = g, movil = isPhone(), sw = movil ? 2.7 : 2.45 * k0, n = movil ? 14 : 10, sh = n * (movil ? .165 : .135 * k0), [u0, u1, v0, v1] = swatches.ladrillo
  const suerte = (i, j) => Math.imul(i * 73 + j * 151 + (g.w.seed & 1023), 2654435761) >>> 12
  tono.set(c)
  for (let j = Math.floor(y0 / sh + 1e-6); j * sh < y1 - 1e-4; j++) {
    const corre = suerte(77, j) % 10 / 10, e = Math.max(y0, j * sh), f = Math.min(y1, (j + 1) * sh)
    for (let i = Math.floor(x0 / sw + corre + 1e-6); (i - corre) * sw < x1 - 1e-4; i++) {
      const a = Math.max(x0, (i - corre) * sw), b = Math.min(x1, (i + 1 - corre) * sw), k = suerte(i, j), s = movil ? 0 : k % 3 * 2
      const U = (x) => u0 + (u1 - u0) * (x / sw + corre - i), V = (y) => v1 - (v1 - v0) * (s + n - (y / sh - j) * n) / 14
      if (b - a > .004) paint.quad(pt(a, e, d), pt(b, e, d), pt(b, f, d), pt(a, f, d), tono, U(a), U(b), V(e), V(f))
    }
  }
}

// Paño de un material. El tono del ladrillo y la medida del revoque cambian de casa en casa.
export function pared(g, mat, a, y0, y1, w, c, d = 0) {
  const { seed } = g.w, m = a + w / 2, y = (y0 + y1) / 2, h = y1 - y0
  if (h < .02 || w < .02) return
  if (mat === 'ladrillo') return ladrillos(g, a, a + w, y0, y1, d + .002, tonoDe(g, mat))
  if (celda[mat]) {
    const [sw, sh] = aparejo[mat]()
    const t = mat === 'pintado' ? tinte(c, 1.1) : mat === 'bloque' ? mezcla(tonoDe(g, mat), c, .4) : tonoDe(g, mat)
    return g.mosaico(m, y, d + .002, w, h, t, celda[mat], sw, sh)
  }
  const [sw, sh] = medidaRevoque(g), tile = mat === 'pintura' ? 'cemento' : 'estuco'
  // En el teléfono, los menos paños posibles aunque la muestra se estire.
  if (isPhone()) for (let j = 0, n = Math.ceil(w / 7), k = Math.ceil(h / 7); j < n * k; j++) g.panel(a + (j % n + .5) * w / n, y0 + (Math.floor(j / n) + .5) * h / k, d, w / n, h / k, c, tile)
  else g.mosaico(m, y, d, w, h, c, tile, sw, sh)
}
const medidaRevoque = (g) => [4.2 + (g.w.seed >>> 4) % 5 * .37, 3.7 + (g.w.seed >>> 6) % 5 * .41]

// En el teléfono, las piezas pegadas al muro van sin las caras que nadie ve: la de atrás,
// la de arriba o la de abajo según la altura del ojo y los cantos de los listones finos.
export function ligera(g) {
  if (!isPhone()) return g
  const { box, quad } = g
  return Object.assign(g, { box(a, y, d, w, h, fondo, c, giro = 0) {
    const z = d - fondo / 2, f = d + fondo / 2, l = a - w / 2, r = a + w / 2, b = y - h / 2, t = y + h / 2
    if (giro || z < -.05 || z > .09) return box(a, y, d, w, h, fondo, c, giro)
    quad([l, b, f], [r, b, f], [r, t, f], [l, t, f], c)
    if (t < 2.2) quad([l, t, f], [r, t, f], [r, t, z], [l, t, z], c)
    if (b > 1.2) quad([l, b, z], [r, b, z], [r, b, f], [l, b, f], c)
    if (fondo < .1) return
    quad([l, b, z], [l, b, f], [l, t, f], [l, t, z], c)
    quad([r, b, f], [r, b, z], [r, t, z], [r, t, f], c)
  } })
}

// Ladrillo visto con pilares y losas de hormigón.
export function obra(g, y0, y1, plantas, d = 0) {
  const { W, box } = g, n = Math.max(1, Math.round(W / 4))
  pared(g, 'ladrillo', 0, y0, y1, W, LAD, d)
  for (let i = 0; i <= n; i++) box(Math.min(W - .13, Math.max(.13, i * W / n)), (y0 + y1) / 2, d + .02, .26, y1 - y0, .06, hormigon)
  for (const y of plantas) box(W / 2, y - .1, d + .03, W, .24, .08, 0xb4aea3)
}

// Muro medianero: casi todos quedan de ladrillo con la estructura a la vista, y se
// ven por encima del vecino. `desde` es la altura que tapa la casa de al lado.
export function medianera(g, derecha, desde, { dz, corte = 0, h, c, mat }) {
  if (h - desde < (isPhone() ? 1.4 : .5) || dz < 1) return
  const { W } = g, e = derecha ? g.plano(W, -.02, W - corte, -dz) : g.plano(corte, -dz, 0, -.02)
  const L = e.W, m = (desde + h) / 2, a = h - desde
  if (mat !== 'ladrillo') return mat === 'pintura' && !isPhone() && L > 7 && a > 3.5 ? cuarteles(e, L, desde, h, c) : pared(e, mat, 0, desde, h, L, c, .02)
  // El ladrillo hueco de las medianeras es mayor que el de fachada.
  ladrillos(e, 0, L, desde, h, .022, tonoDe(g, mat), 1.1)
  if (isPhone()) return
  const n = Math.max(1, Math.round(L / 3.6)), gris = [0xb6b0a5, 0xa8a297, 0xbdb4a4][(g.w.seed >>> 5) % 3]
  for (let i = 0; i <= n; i++) e.panel(Math.min(L - .14, Math.max(.14, i * L / n)), m, .034, .26, a, gris)
  for (let y = h - .12; y > desde + .2; y -= 2.8) e.panel(L / 2, y, .04, L, .24, tinte(gris, .96))
}
// Cuerpo volado de ladrillo: losa de hormigón por debajo y ladrillo también en los costados.
export function voladizo(g, x0, x1, y0, y1, vuelo) {
  g.box((x0 + x1) / 2, (y0 + y1) / 2, vuelo / 2, x1 - x0, y1 - y0, vuelo, isPhone() ? 0x9c7d6c : 0xa59c90)
  if (isPhone()) return
  for (const e of [g.plano(x1, vuelo, x1, 0), g.plano(x0, 0, x0, vuelo)]) ladrillos(e, 0, e.W, y0, y1, .008, tonoDe(g, 'ladrillo'))
}
// Medianera grande revocada: la estructura se marca y cada paño envejece por su cuenta.
function cuarteles(e, L, y0, y1, c) {
  const r = azarDe(e, 5), n = Math.round(L / 4.4), m = Math.max(1, Math.round((y1 - y0) / 3.1)), b = L / n, h = (y1 - y0) / m
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) pared(e, 'pintura', i * b, y0 + j * h, y0 + (j + 1) * h, b, tinte(c, .96 + r() * .06), .02)
  for (let i = 0; i <= n; i++) e.panel(Math.min(L - .15, Math.max(.15, i * b)), (y0 + y1) / 2, .036, .3, y1 - y0, tinte(c, .93))
  for (let j = 1; j <= m; j++) e.panel(L / 2, y0 + j * h - .12, .042, L, .24, tinte(c, .95))
}
// Medianeras de un predio según lo que levantan sus vecinos (`vec`: izquierda y derecha).
export function costados(g, c) {
  const { p, w, H } = g, { dz, inicio, fin } = medianeras(w), [vi, vd] = p.vec ?? [0, 0]
  const vieja = H < 4.4, k = (w.seed >>> 7) % 5
  const mat = c === LAD || c === hormigonado ? k || H > 7 ? 'ladrillo' : 'cemento' : vieja && c === 0xa98f72 ? k < 3 ? 'adobe' : 'barro' : 'pintura'
  const tono = mat === 'cemento' ? 0xa79f92 : mat === 'barro' ? 0xa98f72 : c
  medianera(g, false, Math.max(0, vi - .35), { dz, corte: fin, h: H, c: tono, mat })
  medianera(g, true, Math.max(0, vd - .35), { dz, corte: inicio, h: H, c: tono, mat })
}

// ---------------------------------------------------------------------
// Desgaste: sólo en el nivel cercano.
// ---------------------------------------------------------------------
const cuatro = [0, 1, 2, 3]
// Cuadrilátero cualquiera con la muestra puesta en metros desde (ox, oy), sin
// salirse de una celda. Con cuatro colores se funde de un vértice al otro.
export function retal(g, puntos, c, tile, sw, sh, ox, oy) {
  const { paint, pt } = g, [u0, u1, v0, v1] = swatches[tile], n = paint.u?.length, k = paint.c?.length
  paint.quad(...puntos.map((q) => pt(...q)), tono.set(c[0] ?? c))
  if (n == null) return
  puntos.forEach(([x, y], i) => {
    paint.u[n + i * 2] = u0 + (u1 - u0) * Math.min(1, Math.max(0, (x - ox) / sw))
    paint.u[n + i * 2 + 1] = v0 + (v1 - v0) * Math.min(1, Math.max(0, (y - oy) / sh))
  })
  if (c[0] != null) cuatro.forEach((i) => { tono.set(c[i]); paint.c[k + i * 3] = rojoMarcado(tono); paint.c[k + i * 3 + 1] = tono.g; paint.c[k + i * 3 + 2] = tono.b })
}
// Franja de borde irregular entre dos perfiles. `x0` cae en un múltiplo del paso, así
// que ninguna columna cruza el borde de la celda y la trama casa con la del muro.
function silueta(g, i0, paso, abajo, arriba, d, c, tile, sw, sh) {
  const n = Math.round(sw / paso), oy = Math.floor(Math.min(...abajo) / sh) * sh, alto = Math.max(...arriba) - oy, y = alto > sh ? Math.min(...abajo) : oy
  for (let i = 0; i < arriba.length - 1; i++) {
    const a = (i0 + i) * paso, b = a + paso
    if (arriba[i] - abajo[i] + arriba[i + 1] - abajo[i + 1] < .015) continue
    retal(g, [[a, abajo[i], d], [b, abajo[i + 1], d], [b, arriba[i + 1], d], [a, arriba[i], d]], c, tile, sw, sh, Math.floor((i0 + i) / n) * sw, y)
  }
}
// Revoque caído: asoman las hiladas de debajo, rotas por piezas enteras, dentro de un
// cerco de mortero pelado que sigue el mismo contorno.
export function desconche(g, r, x, y, b, alto, debajo, d, c, cerco) {
  const [sw, sh] = aparejo[debajo](), t = tonoDe(g, debajo), k = sh / (debajo === 'ladrillo' ? 14 : 9), medio = sw / (debajo === 'ladrillo' ? 20 : 8), j0 = Math.round(y / k), n = Math.max(3, Math.round(alto / k)), [rw, rh] = medidaRevoque(g)
  const cabe = (v) => Math.min(g.W - .08, Math.max(.08, v))
  let o = 0, m = 1, q = 1
  for (let j = 0; j < n; j++) {
    const f = Math.sin(Math.PI * (j + .7) / (n + .4)) ** .7
    o += (r() - .5) * .16; m = Math.max(.4, Math.min(1.2, m + (r() - .5) * .7)); q = Math.max(.4, Math.min(1.2, q + (r() - .5) * .7))
    const x0 = cabe(Math.round((x + o - b / 2 * f * m) / medio) * medio), x1 = cabe(Math.round((x + o + b / 2 * f * q) / medio) * medio), yc = (j0 + j + .5) * k
    if (x1 - x0 < medio) continue
    const a = .03 + r() * .1, e = .03 + r() * .1
    g.mosaico((x0 + x1 + e - a) / 2, yc, d - .002 * (j % 2), x1 - x0 + a + e, k * 1.7, cerco, 'estuco', rw, rh)
    g.mosaico((x0 + x1) / 2, yc, d + .006, x1 - x0, k, t, celda[debajo], sw, sh)
  }
}
// Mampostería: cada piedra es un bloque de la celda, con su bisel, encajado en un hueco
// irregular del mortero. `laja` son las piezas grandes y anchas de los zócalos de los chalets.
const piedras = { canto: [0x847564, 0x9a8871, 0x716255, 0x8d8276, 0xa08f7a, 0x7c6a59, 0x887361], laja: [0xc9a469, 0xb58a55, 0xd6b67f, 0xa67c4e, 0xc49a66, 0xcfae7a, 0xb3895c], damero: [0xc48a84, 0xd8c49c, 0xb97c78, 0xdfcda8, 0xc99690, 0xd0ba90, 0xbd827e] }
export const esPiedra = { piedra: 'canto', laja: 'laja', damero: 'damero' }
export function mamposteria(g, detalle, x0, x1, y0, y1, d, tipo = 'canto', c = tipo === 'laja' ? 0x6f6354 : 0x9f9484) {
  const L = x1 - x0, alto = y1 - y0
  if (!detalle && isPhone() && tipo === 'damero') return ceramica(g, x0, x1, y0, y1, d, 0xd3a49a, .22)
  if (!detalle) return g.mosaico((x0 + x1) / 2, (y0 + y1) / 2, d, L, alto, isPhone() ? tipo === 'canto' ? 0xb8a893 : 0xc9a878 : c, isPhone() ? 'piedra' : 'estuco', isPhone() ? 1.5 : 3.6, isPhone() ? 1.7 : 3.6)
  if (isPhone() || !g.paint || g.p.lejano) return
  const r = random((g.w.seed ^ 0x2f1b) + Math.round(x0 * 90))
  const fijo = tipo === 'damero', k = tipo === 'laja' ? .42 : fijo ? .2 : .235, filas = Math.max(1, Math.round(alto / k)), h = alto / filas, tonos = piedras[tipo]
  if (tipo === 'laja') return losetas(g, r, x0, x1, y0, y1, d, tonos)
  for (let j = 0; j < filas; j++) for (let x = x0, n = j; x < x1 - .05; n++) {
    let w = fijo ? L / Math.max(1, Math.round(L / .22)) : k * (.8 + r() * 1.3)
    if (x1 - x - w < k * .5) w = x1 - x
    const b = y0 + j * h, m = .012, t = () => fijo ? 0 : (r() - .5) * h * .22
    const q = (X, Y) => [Math.min(x1, Math.max(x0, X)), Math.min(y1, Math.max(y0, Y))]
    sillar(g, r, [q(x + m + t() * .3, b + m + (j ? t() : 0)), q(x + w - m + t() * .3, b + m + (j ? t() : 0)), q(x + w - m + t() * .3, b + h - m + t()), q(x + m + t() * .3, b + h - m + t())],
      d + .006, tinte(tonos[fijo ? (Math.floor(r() * 3) * 2 + n % 2) % 7 : Math.floor(r() * 7)], .9 + r() * .14))
    x += w
  }
}
// Una piedra: cuatro esquinas, grano al azar y la cara algo más clara por arriba, que abulta.
function sillar(g, r, p, d, c) {
  const { paint, pt } = g, [u0, u1, v0, v1] = swatches.estuco, u = u0 + (u1 - u0) * r() * .7, v = v0 + (v1 - v0) * r() * .7, k = paint.c?.length
  paint.quad(...p.map(([x, y]) => pt(x, y, d)), tono.set(PIEDRA | tinte(c, .84)), u, u + (u1 - u0) * .28, v, v + (v1 - v0) * .28)
  if (k == null) return
  tono.set(PIEDRA | tinte(c, 1.06))
  for (const h of [2, 3]) { paint.c[k + h * 3] = rojoMarcado(tono); paint.c[k + h * 3 + 1] = tono.g; paint.c[k + h * 3 + 2] = tono.b }
}
// Laja: piezas poligonales que comparten vértices descolocados, con la junta honda entre ellas.
function losetas(g, r, x0, x1, y0, y1, d, tonos) {
  const L = x1 - x0, A = y1 - y0, n = Math.max(2, Math.round(L / .46)), m = Math.max(1, Math.round(A / .4))
  const w = L / n, h = A / m, clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  const P = Array.from({ length: m + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => [
    i && i < n ? clamp(x0 + (i + (j % 2 ? .22 : -.22) + (r() - .5) * .62) * w, x0, x1) : x0 + i * w, j && j < m ? clamp(y0 + (j + (r() - .5) * .66) * h, y0, y1) : y0 + j * h]))
  const k = .9 + (g.w.seed >>> 4) % 5 * .04
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const q = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]], cx = q.reduce((s, p) => s + p[0], 0) / 4, cy = q.reduce((s, p) => s + p[1], 0) / 4
    const mete = (v, c) => v + Math.sign(c - v) * Math.min(.014, Math.abs(c - v))
    sillar(g, r, q.map(([x, y]) => [mete(x, cx), mete(y, cy)]), d + .006, tinte(tonos[Math.floor(r() * 7)], k * (.94 + r() * .14)))
  }
}
// Murete de antejardín: bloque labrado, revoque, laja o ladrillo, según la casa.
const muretes = ['bloque', 'revoque', 'laja', 'revoque', 'bloque', 'ladrillo', 'revoque', 'pintado']
export function murete(g, detalle, c) {
  const { W, H, p, w } = g, clase = p.murete ?? muretes[(w.seed >>> 6) % 8]
  if (clase === 'laja') return mamposteria(g, detalle, 0, W, 0, H, .006, 'laja', 0x6f6354)
  if (!detalle) clase === 'bloque' ? g.mosaico(W / 2, H / 2, .006, W, H, c, 'piedra', 1.9, 1.9) : pared(g, clase === 'revoque' ? 'pintura' : clase, 0, 0, H, W, c, .006)
}
// Rombos de hierro o de yeso pintado sobre un paño: [desde, hasta, y0, y1, color, paso].
export function rombos(g, [a, b, y0, y1, c, paso = .36], X, d = .02) {
  const x0 = X(a), x1 = X(b), n = Math.max(1, Math.round((x1 - x0) / paso)), m = Math.max(1, Math.round((y1 - y0) / paso / 1.3)), w = (x1 - x0) / n, h = (y1 - y0) / m
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (const s of [0, 1]) g.line(x0 + (i + s) * w, y0 + j * h, x0 + (i + 1 - s) * w, y0 + (j + 1) * h, d + s * .005, .035, c)
}
// Celosía de bloque calado: marco y rombo en cada pieza, con el hueco en sombra.
export function celosia(g, detalle, [a, b, y0, y1, c], X) {
  const x0 = X(a), x1 = X(b), m = (x0 + x1) / 2, n = Math.max(1, Math.round((x1 - x0) / .4)), w = (x1 - x0) / n, k = Math.max(1, Math.round((y1 - y0) / .4)), h = (y1 - y0) / k
  if (!detalle) return g.panel(m, (y0 + y1) / 2, .012, x1 - x0, y1 - y0, tinte(c, isPhone() ? .7 : .38))
  if (isPhone()) return
  for (let i = 0; i <= n; i++) g.panel(x0 + i * w, (y0 + y1) / 2, .032, .06, y1 - y0, c)
  for (let j = 0; j <= k; j++) g.panel(m, y0 + j * h, .037, x1 - x0, .06, c)
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
    const x = x0 + (i + .5) * w, y = y0 + (j + .5) * h
    for (const [s, t] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) g.line(x + s * w * .42, y + t * h * .42, x + (s ? 0 : t) * w * .42, y + (s ? -s : 0) * h * .42, .027, .045, tinte(c, .92))
  }
}
// Juntas de color de un aplacado: [desde, hasta, y0, y1, ancho, alto, color].
export function juntas(g, [a, b, y0, y1, w, h, c], X, d = .018) {
  const x0 = X(a), x1 = X(b), n = Math.round((x1 - x0) / w), m = Math.round((y1 - y0) / h)
  for (let i = 0; i <= n; i++) g.panel(x0 + (x1 - x0) * i / n, (y0 + y1) / 2, d, .03, y1 - y0, c)
  for (let j = 0; j <= m; j++) g.panel((x0 + x1) / 2, y0 + (y1 - y0) * j / m, d + .005, x1 - x0, .03, c)
}
// Corazón del emblema de Fe y Alegría, con las tres figuras en blanco.
export function corazon(g, x, y, r, c, d = .02) {
  const q = (i) => { const t = i / 14 * Math.PI * 2; return [x + r * Math.sin(t) ** 3, y + r * (.8 * Math.cos(t) - .31 * Math.cos(2 * t) - .12 * Math.cos(3 * t) - .05 * Math.cos(4 * t)), d] }
  for (let i = 0; i < 14; i++) g.quad([x, y, d], q(i + 1), q(i), [x, y, d], c)
  for (const s of [-1, 0, 1]) {
    g.ring(x + s * r * .42, y + r * .3, d + .006, 0, 0, r * .13, 0xf1ece2, 8)
    g.panel(x + s * r * .42, y - r * .06, d + .006, r * .26, r * .42, 0xf1ece2)
  }
}
// Placas de cerámica con su junta: lado de la pieza en metros.
export const ceramica = (g, x0, x1, y0, y1, d, c, lado = .3) => g.mosaico((x0 + x1) / 2, (y0 + y1) / 2, d, x1 - x0, y1 - y0, c, 'azulejos', lado * 6, lado * 6)

// Pie roído por la humedad: una franja baja y larga de tierra comida, con el borde a
// mordiscos y la sombra arriba. `piedra` deja ver la hilada de sillares del cimiento.
function roido(g, r, a, b, fuerza, c, piedra) {
  const paso = .15, i0 = Math.ceil(a / paso), n = Math.floor(b / paso) - i0, suelo = piedra ? .26 : .01
  if (n < 5 || !g.paint) return
  const arriba = [], bajo = [], borde = [], alto = (.12 + r() * .3) * (.5 + fuerza * .8), pico = r()
  let k = .6
  for (let i = 0; i <= n; i++) {
    const f = i / n, cae = Math.max(0, 1 - Math.abs(f - pico) * 1.15), fin = Math.min(1, Math.min(i, n - i) / 2)
    k = Math.max(.35, Math.min(1, k + (r() - .5) * .7))
    const h = suelo + alto * k * (.35 + cae * .65) * fin
    arriba.push(h); bajo.push(suelo); borde.push(h + (.02 + r() * .05) * fin)
  }
  silueta(g, i0, paso, arriba, borde, .008, [0x3d3024, 0x3d3024, mezcla(c, 0x6a5843, .45), mezcla(c, 0x6a5843, .45)], 'estuco', 1.8, 1.5)
  silueta(g, i0, paso, bajo, arriba, .013, [0x8a7257, 0x8a7257, 0x5c4a37, 0x5c4a37], 'estuco', 1.8, 1.5)
  if (piedra) { g.panel((i0 + n / 2) * paso, .13, .008, n * paso, .26, 0x54442f, 'estuco'); mamposteria(g, true, i0 * paso, (i0 + n) * paso, 0, .26, .008, 'canto') }
}
// Lo que ya ocupa el muro: pintura mural, rótulos y zócalos no se pisan.
const ocupado = (g, X, p) => [
  ...(p.pinta || []).map(([a, b, y0, y1]) => [X(a), X(b), y0, y1]),
  ...(p.rot || []).map(([, s, y, a, h]) => [X(s) - a / 2, X(s) + a / 2, y - h / 2, y + h / 2]),
  ...(p.tigo || []).map(([s, y, q]) => [X(s) - q, X(s) + q, y - q, y + q]),
  ...(p.disco || []).map(([s, y, q]) => [X(s) - q, X(s) + q, y - q, y + q]),
]
export function desgaste(g, mat, c, H, X) {
  const { W, p } = g, r = azarDe(g), pie = p.pie, zoc = p.zoc?.[0] ?? 0
  if (W < 1.6 || H < 1 || p.lejano || isPhone() && !pie && !p.rota) return
  const lleno = ocupado(g, X, p), libre = (a, b, y0, y1) => a > .08 && b < W - .08 && !lleno.some(([p, q, s, t]) => a < q && b > p && y0 < t && y1 > s)
  if (celda[mat]) {
    // Pegotes y remiendos de mortero sobre las hiladas.
    const [sw, sh] = medidaRevoque(g)
    for (let i = 0, m = Math.round(W / 4); i < m; i++) {
      const b = .3 + r() * 1.1, h = .16 + r() * .5, x = r() * W, y = zoc + .1 + r() * Math.max(.2, Math.min(H, 3) - .9)
      if (y + h < H - .1 && libre(x - b / 2, x + b / 2, y, y + h)) g.mosaico(x, y + h / 2, .008, b, h, mezcla(0xb3aa9b, 0x8f8474, r()), 'estuco', sw, sh)
    }
    return
  }
  const cerco = mezcla(c, 0xb3a289, .7), debajo = p.nuevo || H > 4.6 ? 'ladrillo' : 'adobe'
  // El revoque se cae por la humedad del pie y deja ver el adobe o el ladrillo.
  const roto = pie ?? (zoc > .3 || mat === 'pintura' ? 0 : r() < (p.tapia ? .6 : .25) ? .4 : 0)
  if (roto) for (let x = r() * 1.5; x < W - .8;) {
    const b = 2.4 + r() * 5 * roto, a = Math.max(.1, x), e = Math.min(W - .1, x + b)
    if (e - a > .8 && libre(a, e, 0, .44)) roido(g, r, a, e, roto, c, pie)
    x += b + (1 - roto) * (1 + r() * 5) + .1
  }
  for (const [a, b, y0, y1, n] of p.rota || []) for (let i = 0; i < Math.max(1, n / 4); i++) {
    const w = 1 + r() * 1.6, h = .5 + r() * .8, x = X(a) + r() * (X(b) - X(a)), y = y0 + r() * (y1 - y0)
    desconche(g, r, x, Math.max(.3, y), w, h, debajo, .008, c, cerco)
  }
}
