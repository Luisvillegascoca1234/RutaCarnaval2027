import { Color } from 'three'
import { random } from '../path'
import { isPhone } from '../gpuMemory'
import { medianeras } from '../medianeras'
import { swatches } from '../materialesCentro'
import { tinte } from '../mierPetotPiezas'

// Materiales de los muros de la zona este: ladrillo visto, revoque sin pintar,
// adobe, bloque y revoque pintado, como se ven en las panorámicas de 2015. Todo
// sale de las celdas del atlas común: una misma celda repetida con la misma medida
// casa con lo que tiene debajo, y otro tono encima se lee como mancha o remiendo.
export const LAD = 0xb5745d
const hormigon = 0xaea89d
// Tintes sobre la celda de ladrillo, que ya es roja: enfrían el tono hasta el de la foto.
const ADOBE = [0xaadccf, 0x9ccabf, 0xb8e6da, 0x92beb2], BLOQUE = [0xb9b4aa, 0xa9a59c, 0xc2bcb0]
const arcilla = [0xdcefe8, 0xc6d2cc, 0xd4e2d6, 0xe4f2ea, 0xbfcac6, 0xcfe4e2]
// Medida de la muestra en metros: ancho y alto de una celda.
const aparejo = {
  ladrillo: () => isPhone() ? [2.3, 2.34] : [1.62, 2.2],
  adobe: () => [2.3, 1.72], bloque: () => [1.6, 1.83],
}
const tonoDe = (g, mat) => (mat === 'ladrillo' ? arcilla : mat === 'adobe' ? ADOBE : BLOQUE)[(g.w.seed >>> 2) % (mat === 'ladrillo' ? 6 : mat === 'adobe' ? 4 : 3)]
const celda = { ladrillo: 'ladrillo', adobe: 'ladrillo', bloque: 'piedra' }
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

// Paño de un material. El tono del ladrillo y la medida del revoque cambian de casa en casa.
export function pared(g, mat, a, y0, y1, w, c, d = 0) {
  const { seed } = g.w, m = a + w / 2, y = (y0 + y1) / 2, h = y1 - y0
  if (h < .02 || w < .02) return
  if (celda[mat]) {
    const [sw, sh] = aparejo[mat]()
    const t = mat === 'bloque' ? mezcla(tonoDe(g, mat), c, .4) : tonoDe(g, mat)
    return g.mosaico(m, y, d + .002, w, h, t, celda[mat], sw, sh)
  }
  const [sw, sh] = medidaRevoque(g), tile = mat === 'pintura' ? 'cemento' : 'estuco'
  // En el teléfono, los menos paños posibles aunque la muestra se estire.
  if (isPhone()) for (let j = 0, n = Math.ceil(w / 7), k = Math.ceil(h / 7); j < n * k; j++) g.panel(a + (j % n + .5) * w / n, y0 + (Math.floor(j / n) + .5) * h / k, d, w / n, h / k, c, tile)
  else g.mosaico(m, y, d, w, h, c, tile, sw, sh)
}
const medidaRevoque = (g) => [4.2 + (g.w.seed >>> 4) % 5 * .37, 3.7 + (g.w.seed >>> 6) % 5 * .41]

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
  if (mat !== 'ladrillo') return pared(e, mat, 0, desde, h, L, c, .02)
  pared(e, 'ladrillo', 0, desde, h, L, c, .02)
  if (isPhone()) return
  const n = Math.max(1, Math.round(L / 3.6)), gris = [0xb6b0a5, 0xa8a297, 0xbdb4a4][(g.w.seed >>> 5) % 3]
  for (let i = 0; i <= n; i++) e.panel(Math.min(L - .14, Math.max(.14, i * L / n)), m, .034, .26, a, gris)
  for (let y = h - .12; y > desde + .2; y -= 2.8) e.panel(L / 2, y, .04, L, .24, tinte(gris, .96))
}
// Medianeras de un predio según lo que levantan sus vecinos (`vec`: izquierda y derecha).
export function costados(g, c) {
  const { p, w, H } = g, { dz, inicio, fin } = medianeras(w), [vi, vd] = p.vec ?? [0, 0]
  const vieja = H < 4.4, k = (w.seed >>> 7) % 5
  const mat = c === LAD || c === 0xab8574 ? k ? 'ladrillo' : 'cemento' : vieja && c === 0xa98f72 ? k < 3 ? 'adobe' : 'barro' : 'pintura'
  const tono = mat === 'cemento' ? 0xa79f92 : mat === 'barro' ? 0xa98f72 : c
  medianera(g, false, Math.max(0, vi - .35), { dz, corte: fin, h: H, c: tono, mat })
  medianera(g, true, Math.max(0, vd - .35), { dz, corte: inicio, h: H, c: tono, mat })
}

// ---------------------------------------------------------------------
// Desgaste: sólo en el nivel cercano.
// ---------------------------------------------------------------------
const tono = new Color(), cuatro = [0, 1, 2, 3]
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
  if (c[0] != null) cuatro.forEach((i) => { tono.set(c[i]); paint.c[k + i * 3] = tono.r; paint.c[k + i * 3 + 1] = tono.g; paint.c[k + i * 3 + 2] = tono.b })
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
// Revoque caído: asoman las hiladas de debajo dentro de un cerco de mortero pelado.
// Si arranca del suelo (y = 0) se deshace hacia arriba; si no, es un hueco suelto.
export function desconche(g, r, x, y, b, alto, debajo, d, c, cerco) {
  if (!g.paint) return
  const [sw, sh] = aparejo[debajo](), paso = sw / 12, t = tonoDe(g, debajo), max = g.W - .06
  const i0 = Math.ceil(Math.max(.06, x - b / 2) / paso), n = Math.floor(Math.min(max, x + b / 2) / paso) - i0
  if (n < 3) return
  const arriba = [], abajo = [], fuera = [], bajo = []
  let k = .5 + r() * .5, q = .5 + r() * .5
  for (let i = 0; i <= n; i++) {
    // El borde va a saltos: se rompe por piezas y no por una curva.
    if (r() < .6) k = Math.max(.18, Math.min(1, k + (r() - .5) * 1.1))
    if (r() < .6) q = Math.max(.2, Math.min(1, q + (r() - .5)))
    const s = i && i < n ? Math.min(1, .45 + Math.min(i, n - i) / (n * .35)) : 0
    const hi = y + alto * k * s * (y ? .5 : 1), lo = y ? y - alto * .5 * q * s : .015, m = .1 + r() * .16
    arriba.push(hi); abajo.push(lo); fuera.push(hi + m * (s ? 1 : .1)); bajo.push(lo - m * .7 * (s ? 1 : .1))
  }
  // Mortero pelado alrededor, que se funde con la pintura que queda.
  silueta(g, i0, paso, arriba, fuera, d, [cerco, cerco, c, c], 'estuco', sw, sh)
  if (y) silueta(g, i0, paso, bajo, abajo, d, [c, c, cerco, cerco], 'estuco', sw, sh)
  silueta(g, i0, paso, abajo, arriba, d + .005, t, celda[debajo], sw, sh)
  // Canto del revoque que sigue en pie: sólo da sombra donde el borde es casi llano.
  for (let i = 0; i < n; i++) if (Math.abs(arriba[i + 1] - arriba[i]) < paso * .8) g.line((i0 + i) * paso, arriba[i], (i0 + i + 1) * paso, arriba[i + 1], d + .01, .012, 0x6b5c4e)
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
  if (roto) for (let x = r() * 2; x < W; x += 2.8 + r() * 6 * (1 - roto)) {
    const b = 1.6 + r() * 3.4
    if (libre(Math.max(.1, x), Math.min(W - .1, x + b), 0, .7)) desconche(g, r, x + b / 2, 0, b, (.25 + r() * .5) * (.6 + roto * .8), debajo, .008, c, cerco)
  }
  for (const [a, b, y0, y1, n] of p.rota || []) for (let i = 0; i < Math.max(1, n / 4); i++) {
    const w = 1 + r() * 1.6, h = .5 + r() * .8, x = X(a) + r() * (X(b) - X(a)), y = y0 + r() * (y1 - y0)
    desconche(g, r, x, Math.max(.9, y), w, h, debajo, .008, c, cerco)
  }
}
