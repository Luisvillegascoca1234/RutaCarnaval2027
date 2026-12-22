import * as T from 'three'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

// Piezas del corredor de Sucre (Camacho–Presidente Montes) y Presidente
// Montes (Bolívar–Sucre). Los vanos se anotan con la abscisa medida en la
// calle: p.o es la abscisa del extremo izquierdo del predio mirando desde la
// calzada. Alzado: y altura sobre la acera, d positivo hacia la calle.
export const lados = [-1, 1]
export const cal = 0xf3f0e8, blanco = 0xf6f5f0, hierro = 0x2e2f31, nogal = 0x5c3424
export const bolivia = [0xc22b32, 0xf2c230, 0x1e7d4b]

// Las muestras del atlas se multiplican por el color del vértice. Dividir por
// la media lineal de la muestra deja el paño en el tono pedido: así caben la
// madera clara, el ladrillo pintado o el rosado sin tocar el atlas.
const medias = {
  madera: [.1554, .0514, .026], porton: [.1693, .0583, .0269], ladrillo: [.5385, .2017, .1222],
  metal: [.4189, .4069, .3884], cortinaMetal: [.3723, .3611, .3496], cochera: [.3789, .3676, .3518],
  piedra: [.6476, .6199, .575], estuco: [.8964, .8785, .8448], cemento: [.8975, .8799, .8463],
  azulejos: [.751, .7308, .6874], baldosa: [.7442, .7241, .6802], visillo: [.266, .2444, .21],
  cortina: [.1062, .1084, .108], cristal: [.0304, .0418, .056],
}
const tonos = new Map()
export function tono(color, muestra) {
  const m = medias[muestra]
  if (!m) return color
  const k = `${color}${muestra}`
  if (!tonos.has(k)) {
    const c = new T.Color(color)
    tonos.set(k, c.setRGB(c.r / m[0], c.g / m[1], c.b / m[2]))
  }
  return tonos.get(k)
}

// Paño con la muestra a tamaño fijo en metros.
const modulo = {
  ladrillo: [1.94, .92], piedra: [2.4, 1.2], azulejos: [1.2, 1.2], baldosa: [1.8, 1.8], estuco: [4.2, 4.2],
  cemento: [4.6, 4.6], metal: [1.7, 3.4], afiches: [1.5, 1.7], pintado: [1.25, .93],
}
// El ladrillo pintado usa el despiece claro de la piedra a menor tamaño: la
// muestra de ladrillo crudo conserva demasiada diferencia entre piezas.
const muestra = t => t === 'pintado' ? 'piedra' : t
export function lienzo(g, a0, a1, y0, y1, d, color, tile) {
  if (a1 - a0 < .01 || y1 - y0 < .01) return
  const x = (a0 + a1) / 2, y = (y0 + y1) / 2
  if (!tile) return g.panel(x, y, d, a1 - a0, y1 - y0, color)
  const [b, h] = modulo[tile]
  g.mosaico(x, y, d, a1 - a0, y1 - y0, tono(color, muestra(tile)), muestra(tile), b, h)
}

// Prisma vertical sobre el polígono convexo [a,d], recorrido de izquierda a
// derecha por el frente.
export function prisma(g, pts, y0, y1, c, techo = c) {
  const { quad } = g, n = pts.length
  for (let i = 0; i < n; i++) {
    const [a, d] = pts[i], [b, e] = pts[(i + 1) % n]
    quad([a, y0, d], [b, y0, e], [b, y1, e], [a, y1, d], c)
  }
  if (techo == null) return
  for (let i = 1; i < n - 1; i++) {
    const [p, q, r] = [pts[0], pts[i], pts[i + 1]].map(([a, d]) => [a, y1, d])
    quad(p, q, r, r, techo)
    if (y0 > .5) {
      const [s, t, u] = [pts[0], pts[i], pts[i + 1]].map(([a, d]) => [a, y0, d])
      quad(s, u, t, t, c)
    }
  }
}
export const bloque = (g, a0, a1, d0, d1, y0, y1, c) =>
  g.box((a0 + a1) / 2, (y0 + y1) / 2, (d0 + d1) / 2, a1 - a0, y1 - y0, Math.abs(d1 - d0), c)

// Cornisa en caveto de las casas de adobe revocado: nace a plomo del muro y
// se abre hacia la canaleta.
export function cornisa(g, y0, y1, v, c, a0 = 0, a1 = g.W, d = 0) {
  const n = 4, h = y1 - y0 - .1
  const p = i => {
    const t = i / n * Math.PI / 2
    return [d + .02 + (v - .04) * (1 - Math.cos(t)), y0 + h * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) {
    const [d0, h0] = p(i), [d1, h1] = p(i + 1)
    g.quad([a0, h0, d0], [a1, h0, d0], [a1, h1, d1], [a0, h1, d1], c)
    g.quad([a0, h0, d], [a0, h0, d0], [a0, h1, d1], [a0, h1, d], c)
    g.quad([a1, h0, d0], [a1, h0, d], [a1, h1, d], [a1, h1, d1], c)
  }
  bloque(g, a0, a1, d, d + v, y1 - .1, y1, c)
  bloque(g, a0, a1, d, d + .07, y0 - .1, y0, c)
}

// Faldones de calamina o de teja paralelos a la calle, con el canto visto.
export function faldones(g, { a0 = 0, a1 = g.W, d0 = .5, d1 = -8, y, alto = 1.2, c, cumbre = .45, canto = .07, canal = 1.05, ancho = .07, sombraCanal = 0x6f655d }) {
  const dc = d0 + (d1 - d0) * cumbre, t = y + alto
  g.quad([a0, y, d0], [a1, y, d0], [a1, t, dc], [a0, t, dc], c)
  g.quad([a1, y, d1], [a0, y, d1], [a0, t, dc], [a1, t, dc], c)
  g.quad([a0, y - .02, d0], [a0, y - .02, dc], [a1, y - .02, dc], [a1, y - .02, d0], 0x6d6259)
  bloque(g, a0, a1, d0 - .03, d0 + .02, y - canto, y + .03, c)
  for (const a of [a0, a1]) g.quad([a, y, d1], [a, y, d0], [a, t, dc], [a, t, dc], c)
  // Solapes de la calamina o canales de la teja, en líneas de pendiente.
  if (!canal) return
  const n = Math.round((a1 - a0) / canal), b = (a1 - a0) / n
  for (let i = 0; i < n; i++) {
    const a = a0 + (i + .5) * b, w = b * ancho / 2, e = .02
    g.quad([a - w, y + e, d0 + .01], [a + w, y + e, d0 + .01], [a + w, t + e, dc], [a - w, t + e, dc], sombraCanal)
    g.quad([a + w, y + e, d1], [a - w, y + e, d1], [a - w, t + e, dc], [a + w, t + e, dc], sombraCanal)
  }
}

// Tejado de teja vieja: canales marcados y bocas de teja en el alero.
export function tejado(g, detalle, { c = 0xa08670, d0 = .42, d1 = -8, y = g.H, alto = 1.5, a0 = 0, a1 = g.W } = {}) {
  if (!detalle) return faldones(g, { a0, a1, d0, d1, y: y + .1, alto, c, canto: .1, canal: .52, ancho: .4, sombraCanal: 0x7d6250 })
  const n = Math.round((a1 - a0) / .27), b = (a1 - a0) / n
  for (let i = 0; i < n; i++) g.box(a0 + (i + .5) * b, y + .1 + (i % 3) * .008, d0 - .06, b * .62, .1, .24, [0xb59b83, 0x93765f, 0xa88a72, 0x86685a][(i * 7) % 4], .28)
}

// Vidriera metálica: paño, bastidor y montantes, con cortinas teñidas.
export function vidriera(g, detalle, x, y, b, h, d, { marco = 0x9a9690, tile = 'visillo', tinte = 0xffffff, hojas = Math.max(2, Math.round(b / .6)), cruz = .24, alf } = {}) {
  const { panel, box } = g
  if (!detalle) {
    panel(x, y, d, b + .1, h + .1, 0x3a3532)
    panel(x, y, d + .012, b, h, tinte, tile)
    if (alf != null) box(x, y - h / 2 - .06, d + .08, b + .2, .1, .18, alf)
    return
  }
  for (const s of lados) {
    panel(x + s * b / 2, y, d + .03, .06, h + .06, marco)
    panel(x, y + s * h / 2, d + .031, b, .06, marco)
  }
  for (let i = 1; i < hojas; i++) panel(x - b / 2 + b * i / hojas, y, d + .033, .04, h, marco)
  if (cruz != null) panel(x, y + h * cruz, d + .034, b, .04, marco)
}

// Reja de barras horizontales, muy repetida en la cuadra.
function barrotes(g, x, y, d, b, h, c) {
  const n = Math.max(3, Math.round(h / .14))
  for (let i = 0; i <= n; i++) g.panel(x, y + h * (i / n - .5), d, b, .035, c)
  for (const f of [-.49, 0, .49]) g.panel(x + b * f, y, d + .004, .04, h, c)
}
// Antepecho ornamental de fundición en las puertaventanas.
function balaustre(g, x, y0, b, h, d, c) {
  for (const y of [y0, y0 + h]) g.panel(x, y, d, b, .05, c)
  const n = Math.max(3, Math.round(b / .22))
  for (let i = 0; i < n; i++) {
    const a = x + b * ((i + .5) / n - .5)
    g.panel(a, y0 + h / 2, d, .025, h, c)
    g.ring(a, y0 + h * .55, d + .004, b / n * .36, h * .2, .02, c, 8)
  }
}

// Vano: [tipo, a0, a1, y0, y1, opciones], ya en abscisas del predio.
// v ventana · p puerta o portón (hojas) · t vitrina · x paño liso.
export function hueco(g, detalle, [t, a0, a1, y0, y1, o = {}], p = g.p, d = 0) {
  const { panel, box, frame } = g
  const x = (a0 + a1) / 2, y = (y0 + y1) / 2, b = a1 - a0, h = y1 - y0
  const marco = o.marco ?? p.marco ?? nogal, rec = o.rec === undefined ? p.recerco : o.rec, m = o.m ?? p.m ?? .2
  if (!detalle && rec != null) {
    const bajo = t === 'v' && !o.puertaventana ? y0 - (o.pie ?? 0) : y0
    for (const s of lados) box(x + s * (b + m) / 2, (bajo + y1) / 2, d + .03, m, y1 - bajo, .07, rec)
    box(x, y1 + m / 2, d + .035, b + 2 * m, m, .08, rec)
    if (o.dintel) box(x, y1 + m + .05, d + .08, b + 2 * m + .3, .11, .18, rec)
    if (o.pie) box(x, y0 - o.pie / 2, d + .03, b + 2 * m, o.pie, .07, rec)
  }
  if (t === 'v') {
    ventana(g, detalle, x, y, b, h, detalle ? marco : o.alf ?? p.alfeizar ?? marco, o.tile ?? p.vidrio ?? 'visillo', d + .03, o.hojas ?? (b > 1.9 ? 4 : b > 1.15 ? 3 : 2))
    if (!detalle) return
    if (o.reja != null) (o.barras ? barrotes : rejas)(g, x, y, d + .125, b + .04, h + .04, o.reja)
    if (o.balaustre != null) balaustre(g, x, y0 + .04, b + .16, Math.min(.85, h * .42), d + .15, o.balaustre)
    return
  }
  if (t === 'x') {
    if (!detalle) panel(x, y, d + .02, b, h, o.col, o.tile)
    return
  }
  if (t === 't') {
    if (!detalle) {
      panel(x, y, d + .012, b + .1, h + .06, 0x211e1d)
      panel(x, y, d + .026, b, h, o.tinte ?? 0xffffff, o.tile ?? 'abarrotes')
    } else frame(x, y, d + .09, b, h, marco, .06, .08)
    return
  }
  const mon = o.montante || 0, hp = h - mon, n = o.hojas ?? Math.max(1, Math.round(b / 1.35))
  const tile = o.tile ?? 'madera', col = o.col ?? p.puerta ?? 0x6b3423
  if (!detalle) {
    panel(x, y, d + .012, b + .08, h + .05, 0x221d1a)
    for (let i = 0; i < n; i++) panel(a0 + (i + .5) * b / n, y0 + hp / 2, d + .026, b / n - .04, hp, tono(col, tile), tile)
    if (mon) panel(x, y1 - mon / 2, d + .03, b - .08, mon - .08, o.vidrio === 'visillo' ? 0xffffff : 0xdfe8ee, o.vidrio ?? 'cristal')
    return
  }
  const cerco = o.cerco ?? col
  frame(x, y, d + .075, b, h, cerco, .06, .07)
  if (mon) panel(x, y1 - mon, d + .045, b, .07, cerco)
  if (tile === 'madera' || tile === 'porton') for (let i = 0; i < n; i++) for (const s of n > 1 || b < 1.1 ? [1] : lados)
    box(a0 + (i + .5) * b / n + s * Math.min(.13, b / n * .36), y0 + 1.02, d + .07, .035, .15, .05, 0xb89755)
  if (o.reja != null) (o.barras ? barrotes : rejas)(g, x, y, d + .1, b, h, o.reja)
}

export const abscisa = g => {
  const { W, p } = g, k = W / p.width, o = p.o || 0
  return a => (a - o) * k
}
// Desplaza un vano medido en la calle a las abscisas del predio.
export const enPredio = (en, [t, a0, a1, ...resto]) => {
  const x = en((a0 + a1) / 2), b = a1 - a0
  return [t, x - b / 2, x + b / 2, ...resto]
}

export function mastil(g, x, y, alto = 2, vuelo = .55) {
  g.line(x, y, x + .05, y + alto, .12 + vuelo * .4, .05, 0xd9d9d6)
  g.box(x, y + .1, .15, .07, .07, .3, 0x8c8a86)
  g.flag(x + .06, y + alto - .45, .2 + vuelo * .4, 1.1, .7, bolivia)
}

// Pintada ilegible de aerosol: un trazo quebrado de ancho constante.
// Firmas de aerosol: trazos sueltos sin lectura. No hay S ni K y nunca se
// repite el trazo anterior, para que el azar no componga siglas.
const trazos = [
  [[0, 0], [.1, .9], [.55, 1], [.6, .55], [.1, .5]], [[.1, .8], [.45, 1], [.7, .6], [.3, .3], [.75, .05], [.95, .3]],
  [[.35, 1], [0, .5], [.35, 0], [.75, .5], [.35, 1], [.9, 1.15]], [[0, 1], [.1, 0], [.4, .6], [.7, 0], [.8, 1]],
  [[0, .1], [.25, .95], [.35, .3], [.65, .9], [.8, -.1]], [[0, .5], [.6, .65], [.35, 1], [.05, .5], [.4, 0], [.8, .25]],
]
function garabato(g, x, y, b, h, c, semilla, d) {
  let k = semilla * 7919 + 13
  const r = () => (k = (k * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 4; i++) r()
  const n = Math.max(2, Math.min(7, Math.round(b / h * 1.3))), paso = b / n
  let u0 = Math.floor(r() * trazos.length)
  for (let i = 0; i < n; i++) {
    u0 = (u0 + 1 + Math.floor(r() * (trazos.length - 1))) % trazos.length
    const t = trazos[u0], e = .7 + r() * .45, y0 = y - h * .5 + (r() - .5) * h * .25
    const pts = t.map(([u, v]) => [x - b * .5 + paso * (i + u * 1.15 + (r() - .5) * .16), y0 + h * v * e])
    for (let q = 1; q < pts.length; q++) g.line(...pts[q - 1], ...pts[q], d, .03, c)
  }
  if (r() < .55) g.line(x - b * .5, y - h * .68, x + b * .45, y - h * .56, d, .03, c)
}
// Arbusto de vereda.
function mata(g, x, h, d) {
  g.round(x, 0, h * .55, d, .24, 0x5d7a3f, .4, 8)
  g.round(x, h * .55, h, d, .4, 0x7d9b4b, .14, 8)
  g.round(x - .2, h * .3, h * .85, d + .02, .26, 0x6b8a44, .1, 7)
}

// Azotea de losa detrás del pretil, para los volúmenes sin cubierta propia.
export function losa(g, c = 0xaea79b) {
  const { W, H, p } = g, F = -(p.fondo ?? 8)
  g.quad([0, H - .03, 0], [W, H - .03, 0], [W, H - .03, F], [0, H - .03, F], c)
}

// Medianeras vistas sobre la casa vecina: [lado, d0, d1, y0, y1, color,
// muestra, textos], con d0 el extremo interior y d1 el de la calle.
export function medianeras(g, detalle) {
  for (const [lado, d0, d1, y0, y1, c, tile, textos = []] of g.p.medianeras || []) {
    const m = lado === 'izq' ? g.plano(0, d0, 0, d1) : g.plano(g.W, d1, g.W, d0)
    if (!detalle) lienzo(m, 0, m.W, y0, y1, .012, c, tile)
    else for (const [t, f, y, b, h, col] of textos) m.label(t, m.W * f, y, .03, b, h, col)
  }
}

// Portada de medio punto con jambas, clave y abanico.
function portada(g, detalle, a0, a1, y, { col = 0x6b4a3a, rec = cal, m = .3, tile = 'madera' }) {
  const { panel, arch, box, line } = g, x = (a0 + a1) / 2, r = (a1 - a0) / 2
  if (!detalle) {
    for (const s of lados) {
      box(x + s * (r + m / 2), y / 2, .05, m, y, .1, rec)
      box(x + s * (r + m / 2), y, .08, m + .12, .12, .2, rec)
    }
    arch(x, y, .1, r, r, m, rec, 0x4a4038, 14, .08)
    box(x, y + r + m * .6, .1, .24, m + .2, .22, rec)
    panel(x, y / 2, .02, 2 * r, y, tono(col, tile), tile)
    return
  }
  for (let j = 1; j < 6; j++) line(x, y, x + r * .95 * Math.cos(j * Math.PI / 6), y + r * .95 * Math.sin(j * Math.PI / 6), .035, .04, col)
  panel(x, y, .05, 2 * r, .08, col)
  panel(x, y / 2, .04, .05, y, 0x2f2622)
}

// Casa corriente con todos sus vanos, cornisas, cuerpos volados, zócalos,
// bajantes y rótulos declarados desde el alzado rectificado de la cuadra.
export function casaSucM(g, detalle) {
  const { W, H, p, box, label } = g
  const en = abscisa(g)
  const tramo = (a0, a1) => [a0 == null ? 0 : Math.max(-.02, en(a0)), a1 == null ? W : Math.min(W + .02, en(a1))]
  const cuerpos = (p.cuerpos || []).map(([a0, a1, ...r]) => [...tramo(a0, a1), ...r])
  const salida = (a, y) => cuerpos.reduce((d, [a0, a1, y0, y1, v]) => a > a0 && a < a1 && y > y0 && y < y1 ? Math.max(d, v) : d, 0)
  if (!detalle) {
    lienzo(g, 0, W, 0, p.muro ?? H, .004, p.color, p.tile ?? 'estuco')
    for (const [a0, a1, y0, y1, v, c = p.color, tile] of cuerpos) {
      bloque(g, a0, a1, 0, v, y0, y1, c)
      if (tile) lienzo(g, a0, a1, y0, y1, v + .004, c, tile)
    }
    for (const [A0, A1, y0, y1, c, tile] of p.panos || []) {
      const [a0, a1] = tramo(A0, A1)
      lienzo(g, a0, a1, y0, y1, salida((a0 + a1) / 2, (y0 + y1) / 2) + .009, c, tile)
    }
    if (p.zocalo) {
      const [h, c, tile, canto] = p.zocalo
      lienzo(g, 0, W, 0, h, .014, c, tile)
      if (canto != null) bloque(g, 0, W, 0, .05, h, h + .07, canto)
    }
    for (const [y0, y1, v, c, A0, A1] of p.cornisas || []) {
      const [a0, a1] = tramo(A0, A1)
      cornisa(g, y0, y1, v, c, a0, a1, salida((a0 + a1) / 2, (y0 + y1) / 2))
    }
    for (const [y0, y1, v, c, A0, A1] of p.bandas || []) {
      const [a0, a1] = tramo(A0, A1), d = salida((a0 + a1) / 2, (y0 + y1) / 2)
      bloque(g, a0, a1, d, d + v, y0, y1, c)
    }
    for (const [A0, A1, y0, y1, v, c, tile] of p.pilastras || []) {
      const [a0, a1] = tramo(A0, A1), d = salida((a0 + a1) / 2, (y0 + y1) / 2)
      bloque(g, a0, a1, d, d + v, y0, y1, c)
      if (tile) lienzo(g, a0, a1, y0, y1, d + v + .004, c, tile)
    }
    for (const [a, c, y0 = .1, y1 = H - .1] of p.bajantes || []) {
      const d = salida(en(a), (y0 + y1) / 2)
      box(en(a), (y0 + y1) / 2, d + .09, .1, y1 - y0, .1, c)
    }
    for (const [A0, A1, y, v, c] of p.balcones || []) {
      const [a0, a1] = tramo(A0, A1)
      bloque(g, a0, a1, 0, v, y - .32, y, c)
    }
    for (const [A0, A1, y0, y1, c, , d = .1] of p.carteles || []) {
      const [a0, a1] = tramo(A0, A1), s = salida((a0 + a1) / 2, (y0 + y1) / 2)
      bloque(g, a0, a1, s + .01, s + d, y0, y1, c)
    }
    if (p.canaleta != null) bloque(g, -.02, W + .02, (p.vueloCanaleta ?? .33) - .02, (p.vueloCanaleta ?? .33) + .12, H - .12, H + .03, p.canaleta)
    if (p.faldon) faldones(g, p.faldon)
    if (p.losa) losa(g, p.losa)
    // Cobertizo de calamina plástica sobre la terraza.
    if (p.terraza) {
      const { y, alto, d0, d1 } = p.terraza, n = Math.round(W / .62), b = W / n
      for (let i = 0; i < n; i++) g.quad([i * b, y, d0], [(i + 1) * b, y, d0], [(i + 1) * b, y + alto, d1], [i * b, y + alto, d1], [0xe58a3c, 0xd9702c, 0xeca45a, 0xdf7d33, 0xf0d3a6][(i * 3) % 5])
      for (const a of [.1, W * .5, W - .1]) box(a, (H + y) / 2 + .1, d0 - .5, .07, y - H + .3, .07, hierro)
    }
  } else {
    for (const [A0, A1, y, v, , c, h = .9] of p.balcones || []) if (c != null) {
      const [a0, a1] = tramo(A0, A1)
      g.railing((a0 + a1) / 2, y, v - .06, a1 - a0, h, c, p.barandaOrnada)
    }
    for (const [A0, A1, y0, y1, , textos = [], d = .1] of p.carteles || []) {
      const [a0, a1] = tramo(A0, A1), s = salida((a0 + a1) / 2, (y0 + y1) / 2)
      for (const [texto, fx, fy, fb, fh, c] of textos)
        label(texto, a0 + (a1 - a0) * fx, y0 + (y1 - y0) * fy, s + d + .012, (a1 - a0) * fb, (y1 - y0) * fh, c)
    }
    for (const [texto, a, y, b, h, c, giro = 0] of p.pintadas || []) label(texto, en(a), y, salida(en(a), y) + .035, b, h, c, 0, giro)
    for (const [a0, a1, y, h, c, d] of p.verjas || []) g.railing(en((a0 + a1) / 2), y, d, en(a1) - en(a0), h, c)
    for (const [a, h, d = .5] of p.matas || []) mata(g, en(a), h, d)
    for (const [i, [a, y, b, h, c = 0x35312f]] of (p.garabatos || []).entries()) garabato(g, en(a), y, b, h, c, i + p.o * 3 + 1, salida(en(a), y) + .035)
    if (p.mastil) mastil(g, en(p.mastil[0]), p.mastil[1])
  }
  for (const [a0, a1, y, o = {}] of p.arcos || []) portada(g, detalle, en(a0), en(a1), y, o)
  medianeras(g, detalle)
  if (p.tejado) tejado(g, detalle, p.tejado)
  for (const v of p.vanos || []) {
    const h = enPredio(en, v)
    hueco(g, detalle, h, p, salida((h[1] + h[2]) / 2, (h[3] + h[4]) / 2))
  }
}
