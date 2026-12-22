import { altitude } from './grade'
import { casaJunM, eje } from './piezasJuninMercado'
import { tinte, vano } from './mierPetotPiezas'
import { caja } from './piezasBolivarEste'

// Manzanas al oeste del hospital y vía de atrás (ver arceSur.js y
// fuentes-centro.md). `a` va de izquierda a derecha mirando desde la calle y
// d es positivo hacia ella.
const lados = [-1, 1]
const hierro = 0x2f2e2d, hueso = 0xeeebe2, ladrillo = 0xb08672, visillo = 0xcfcfc8

// El mismo alzado con el origen movido: sirve para dibujar vanos en un
// cuerpo volado o en un muro retranqueado.
export const correr = (g, dd, da = 0, dy = 0) => {
  const p3 = (f) => (a, y, d, ...r) => f(a + da, y + dy, d + dd, ...r)
  return {
    ...g, box: p3(g.box), panel: p3(g.panel), mosaico: p3(g.mosaico), arch: p3(g.arch), ring: p3(g.ring), frame: p3(g.frame), railing: p3(g.railing), flag: p3(g.flag), grille: p3(g.grille),
    round: (a, lo, hi, d, ...r) => g.round(a + da, lo + dy, hi + dy, d + dd, ...r),
    line: (a, y, b, t, d, ...r) => g.line(a + da, y + dy, b + da, t + dy, d + dd, ...r),
    label: (t, a, y, d, ...r) => g.label(t, a + da, y + dy, d + dd, ...r),
    quad: (...q) => g.quad(...q.slice(0, 4).map(([a, y, d]) => [a + da, y + dy, d + dd]), q[4]),
  }
}

// ---------------------------------------------------------------------
// Cubiertas: [tipo, s0, s1, d0, d1, y, alto, color, opciones]. Cada faldón
// se guarda como alero (dos puntos) y cumbrera (otros dos).
// ---------------------------------------------------------------------
function faldones(tipo, a0, a1, d0, d1, y, alto, v) {
  const t = y + alto, am = (a0 + a1) / 2, dm = (d0 + d1) / 2
  if (tipo === 'agua') return [[[a0 - v, y, d0 + v], [a1 + v, y, d0 + v], [a1 + v, t, d1], [a0 - v, t, d1]]]
  if (tipo === 'par') return [
    [[a0 - v * .4, y, d0 + v], [a1 + v * .4, y, d0 + v], [a1 + v * .4, t, dm], [a0 - v * .4, t, dm]],
    [[a1 + v * .4, y, d1 - v], [a0 - v * .4, y, d1 - v], [a0 - v * .4, t, dm], [a1 + v * .4, t, dm]]]
  if (tipo === 'pinon') return [
    [[a0 - v, y, d1 - v], [a0 - v, y, d0 + v], [am, t, d0 + v], [am, t, d1 - v]],
    [[a1 + v, y, d0 + v], [a1 + v, y, d1 - v], [am, t, d1 - v], [am, t, d0 + v]]]
  // A cuatro aguas.
  a0 -= v; a1 += v; d0 += v; d1 -= v
  const k = Math.min(a1 - a0, d0 - d1) / 2, A = a0 + k, B = a1 - k, D = d0 - k, C = d1 + k
  return [
    [[a0, y, d0], [a1, y, d0], [B, t, D], [A, t, D]], [[a1, y, d1], [a0, y, d1], [A, t, C], [B, t, C]],
    [[a0, y, d1], [a0, y, d0], [A, t, D], [A, t, C]], [[a1, y, d0], [a1, y, d1], [B, t, C], [B, t, D]]]
}
export function cubierta(g, detalle, [tipo, a0, a1, d0, d1, y, alto, c, o = {}]) {
  const { quad } = g, { vuelo = .3, hastial = g.p.color, paso = .5, luz } = o
  const caras = faldones(tipo, a0, a1, d0, d1, y, alto, vuelo)
  if (!detalle) {
    caras.forEach((q, i) => quad(...q, tinte(c, 1 - .05 * i)))
    if (tipo === 'par') for (const a of [a0 + .02, a1 - .02]) quad([a, y - .1, d0], [a, y - .1, d1], [a, y + alto - .03, (d0 + d1) / 2], [a, y + alto - .03, (d0 + d1) / 2], hastial)
    if (tipo === 'pinon') for (const d of [d0, d1]) quad([a0, y - .1, d], [a1, y - .1, d], [(a0 + a1) / 2, y + alto - .03, d], [(a0 + a1) / 2, y + alto - .03, d], hastial)
    if (tipo === 'agua') for (const a of [a0, a1]) quad([a, y - .1, d0], [a, y - .1, d1], [a, y + alto - .03, d1], [a, y - .05, d0], hastial)
    return
  }
  // Nervios de la calamina y planchas translúcidas.
  const mezcla = ([a, y, d], [b, z, e], t) => [a + (b - a) * t, y + (z - y) * t + .025, d + (e - d) * t]
  for (const [A, B, C, D] of caras) {
    const L = Math.hypot(B[0] - A[0], B[2] - A[2]), n = Math.max(2, Math.round(L / paso)), w = .09 / L
    for (let k = 1; k < n; k++) {
      const t = k / n
      quad(mezcla(A, B, t - w), mezcla(A, B, t + w), mezcla(D, C, t + w), mezcla(D, C, t - w), tinte(c, .8))
    }
    for (const [t0, t1, cl] of luz || []) quad(mezcla(A, B, t0), mezcla(A, B, t1), mezcla(D, C, t1), mezcla(D, C, t0), cl)
  }
}

// Ventanal corrido de montantes metálicos: [a0, a1, y0, y1, paños, color].
export function corrida(g, detalle, a0, a1, y0, y1, d, n, marco, { tela = visillo, vidrio = 0x54616a, medio = .62 } = {}) {
  const { panel } = g, L = a1 - a0, b = L / n, m = (a0 + a1) / 2, y = (y0 + y1) / 2
  if (!detalle) {
    panel(m, y, d + .012, L + .08, y1 - y0 + .08, 0x3a3532)
    panel(m, y, d + .02, L, y1 - y0, vidrio)
    if (tela != null) for (let k = 0; k < n; k++) if ((k * 7 + n) % 5) panel(a0 + (k + .5) * b, y - .03, d + .026, b * .9, y1 - y0 - .14, tinte(tela, .9 + .04 * (k % 4)))
    return
  }
  for (let k = 0; k <= n; k++) panel(a0 + k * b, y, d + .05, .06, y1 - y0, marco)
  for (const v of [y0, y0 + (y1 - y0) * medio, y1]) panel(m, v, d + .052, L, .055, marco)
}

// Follaje: una masa interior en sombra y hojas sueltas alrededor.
export function mata(g, detalle, x, y0, d, r, h, c = 0x56683a, flor) {
  const { round, quad, r: al } = g, perfil = (v) => r * Math.sin(Math.PI * (.2 + .72 * v)) ** .7
  if (!detalle) {
    for (const [v0, v1, k] of [[0, .3, .62], [.3, .62, .74], [.62, .86, .84], [.86, 1, .92]]) round(x, y0 + v0 * h, y0 + v1 * h, d, perfil(v0) * .8, tinte(c, k), v1 === 1 ? r * .1 : perfil(v1) * .8, 9)
    return
  }
  for (let k = 0, n = Math.min(420, Math.round(60 + r * h * 60)); k < n; k++) {
    const t = al() * 6.283, v = al(), w = perfil(v) * (.8 + .34 * al()), q = .05 + .035 * Math.sqrt(r * h) + .05 * al(), b = al() * 6.3
    const X = x + Math.cos(t) * w, Y = y0 + v * h, D = d + Math.sin(t) * w, e = (u, l) => [X + Math.cos(b + u) * q * l, Y + Math.sin(b + u) * q * l * 1.1, D + .5 * q * Math.sin(u + t)]
    quad(e(0, 1.4), e(1.57, .8), e(3.14, 1.3), e(4.71, .8), flor != null && k % 6 === 0 ? flor : tinte(c, .74 + .4 * v + .3 * al()))
  }
}
// Árbol frondoso de patio o de paseo.
export function copa(g, detalle, x, y0, d, h, r, c = 0x5d7040) {
  if (!detalle) {
    g.round(x, y0, y0 + h * .5, d, .15, 0x6d5b49, .09, 7)
    for (const s of lados) g.line(x, y0 + h * .34, x + s * r * .55, y0 + h * .62, d, .1, 0x6d5b49)
  }
  for (const [u, v, w, k, m, t] of [[0, 0, .42, .78, .58, 1], [.62, .28, .38, .55, .4, .92], [-.6, -.22, .4, .55, .42, 1.06], [.12, -.6, .46, .5, .38, .96], [-.24, .6, .36, .48, .36, 1.02]]) mata(g, detalle, x + r * u, y0 + h * w, d + r * v, r * k, h * m, tinte(c, t))
}
// Conífera alta de copa irregular, de verde oscuro.
export function conifera(g, detalle, x, d, h, r, c = 0x42553a) {
  if (!detalle) g.round(x, 0, h * .8, d, .34, 0x6a5747, .1, 8)
  for (const [u, v, w, k, m] of [[.1, .1, .2, 1, .3], [-.5, .3, .32, .7, .3], [.5, -.3, .38, .72, .3], [0, 0, .45, .82, .32], [-.3, -.3, .58, .55, .26], [.26, .24, .64, .5, .26], [0, 0, .76, .4, .26]]) mata(g, detalle, x + r * u, h * w, d + r * v, r * k, h * m, tinte(c, .9 + .25 * w))
}

// Hiladas de ladrillo gambote con estructura de hormigón: [a0, a1, y0, y1].
export function obraVista(g, a0, a1, y0, y1, d = .006, c = 0xa3a39b) {
  g.mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, 'ladrillo', 1.7, 1.7)
}

// Piedras irregulares de un muro: celdas de Voronoi de una retícula movida,
// encogidas para dejar la junta. Devuelve polígonos en [0..L] x [0..alto].
function mampuestos(L, alto, canto, junta, r) {
  const n = Math.max(1, Math.round(L / canto)), m = Math.max(1, Math.round(alto / (canto * .84))), b = L / n, h = alto / m, P = [], celdas = []
  for (let j = -1; j <= m; j++) for (let i = -1; i <= n; i++) P.push([(i + .5 + (j % 2 ? .25 : -.25) + (r() - .5) * .62) * b, (j + .5 + (r() - .5) * .6) * h])
  const ancho = n + 2
  for (let j = 1; j <= m; j++) for (let i = 1; i <= n; i++) {
    const [x, y] = P[j * ancho + i]
    let q = [[0, 0], [L, 0], [L, alto], [0, alto]].map(([a, c]) => [a ? Math.min(L, x + b * 2) : Math.max(0, x - b * 2), c ? Math.min(alto, y + h * 2) : Math.max(0, y - h * 2)])
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) {
      const o = (u || v) && i + u >= 0 && i + u < ancho && P[(j + v) * ancho + i + u]
      if (!o) continue
      // Semiplano de la bisectriz, corrida hacia dentro media junta.
      const dx = o[0] - x, dy = o[1] - y, l = Math.hypot(dx, dy), k = l / 2 - junta / 2, f = ([a, c]) => k - ((a - x) * dx + (c - y) * dy) / l, z = []
      for (let e = 0; e < q.length; e++) {
        const A = q[e], B = q[(e + 1) % q.length], fa = f(A), fb = f(B)
        if (fa >= 0) z.push(A)
        if (fa * fb < 0) { const t = fa / (fa - fb); z.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]) }
      }
      q = z
      if (q.length < 3) break
    }
    if (q.length > 2) celdas.push(q)
  }
  return celdas
}
const cantos = [0x8d8a88, 0x7c7879, 0x98938d, 0x857d7c, 0x74736f, 0x918680]
// Muro de mampostería con las juntas pintadas de blanco. ycima(a) da el
// borde superior, que puede ir en pendiente.
export function cantoPintado(g, detalle, a0, a1, y0, ycima, d, { junta = 0xd9d5ca, canto = .44 } = {}) {
  const { quad, r } = g
  if (!detalle) return quad([a0, y0, d], [a1, y0, d], [a1, ycima(a1), d], [a0, ycima(a0), d], junta)
  const alto = Math.max(ycima(a0), ycima(a1)) - y0
  if (alto < .2 || a1 - a0 < .2) return
  for (const q of mampuestos(a1 - a0, alto, canto, .052, r)) {
    const c = cantos[Math.floor(r() * 6)], V = q.map(([a, y]) => [a0 + a, y0 + y * (ycima(a0 + a) - y0) / alto, d + .012])
    for (let i = 1; i < V.length - 1; i += 2) quad(V[0], V[i], V[i + 1], V[Math.min(i + 2, V.length - 1)], c)
  }
}

// ---------------------------------------------------------------------
// Casa corriente de estas manzanas: la descripción por datos de Junín y lo
// que añaden aquí los vuelos, los patios y las cubiertas a la vista.
//   vuelos    [s0, s1, y0, y1, vuelo, color]
//   sobre     [d, [vanos]] vanos de un cuerpo volado o retirado
//   corridas  [s0, s1, y0, y1, d, paños, marco, opciones]
//   detras    [s0, s1, d0, d1, y0, y1, color, ladrillo] volúmenes del patio
//   cubiertas [tipo, s0, s1, d0, d1, y, alto, color, opciones]
//   caras     [lado, y0, y1, d0, d1, color] medianera de otro material
//   obra      [s0, s1, y0, y1] ladrillo visto; marcos, su estructura
//   verde     [tipo, s, d, alto, radio, color] arbolado del lote
//   vereda    alto de la acera levantada sobre murete de piedra
// ---------------------------------------------------------------------
// En una cuesta la casa queda a nivel y el suelo pasa por delante. Cada puerta
// guarda su alto sobre la acera que tiene delante y las rejas del lado alto
// suben, hasta donde deja la planta de arriba. La faja sigue al dintel.
function aNivel(g) {
  const { p, W, H } = g
  if (p.nivelar !== true || p.vereda) return g
  const cota = (a) => { const [x, , z] = g.pt(a, 0, 0); return altitude(x, z) }
  const centro = cota(W / 2), sube = (f) => cota(f * W) - centro
  if (Math.abs(sube(0)) < .25 && Math.abs(sube(1)) < .25) return g
  const altos = [...(p.vanos || []).map((v) => v[5]), ...(p.vuelos || []).map((v) => v[2]), p.vuelo ? 2.95 : H, H].filter((y) => y > 2.7)
  const tope = Math.min(...altos) - .22
  let dintel = 0
  const vanos = p.vanos?.map((v) => {
    const [t, f, b, h, c, y0 = .1, o] = v
    if (y0 > 2.7) return v
    const d = sube(f), puerta = y0 < .5
    const alto = puerta ? Math.max(1.25, Math.min(Math.max(tope, y0 + h), y0 + h + d)) - y0 : h
    const base = puerta ? y0 : y0 + Math.max(0, Math.min(d, tope - y0 - h))
    dintel = Math.max(dintel, base + alto)
    return [t, f, b, alto, c, base, o]
  })
  const losa = Math.min(dintel + .12, tope + .08)
  const subir = (y) => (y > 2.4 && y < losa ? losa : y)
  return { ...g, p: { ...p, vanos, bandas: p.bandas?.map(([y, ...r]) => [subir(y), ...r]), armazon: p.armazon && { ...p.armazon, primera: subir(p.armazon.base ?? 3) } } }
}

export function casaArcS(g, detalle) {
  g = aNivel(g)
  const { p, W, box, panel } = g, S = eje(g)
  casaJunM(g, detalle)
  if (!detalle) {
    for (const [s0, s1, y0, y1, d, c] of p.vuelos || []) caja(g, S(s0), S(s1), y0, y1, 0, d, c)
    for (const [s0, s1, d0, d1, y0, y1, c] of p.detras || []) caja(g, S(s0), S(s1), y0, y1, d1, d0, c)
    for (const [lado, y0, y1, d0, d1, c] of p.caras || []) {
      const izq = lado === 'izq', a = izq ? -.03 : W + .03, L = Math.abs(d1 - d0)
      if (c != null) caja(g, a - .03, a + .03, y0, y1, d1, d0, c)
      else obraVista(g.plano(a, izq ? d0 : d1, a, izq ? d1 : d0), 0, L, y0, y1)
    }
    for (const [s0, s1, y0, y1, d = .006, c] of p.obra || []) obraVista(g, S(s0), S(s1), y0, y1, d, c)
    for (const [s0, s1, y0, y1, d = .03, c = 0xb4ada2] of p.marcos || []) panel((S(s0) + S(s1)) / 2, (y0 + y1) / 2, d, S(s1) - S(s0), y1 - y0, c)
  }
  for (const [s0, s1, ...r] of p.corridas || []) corrida(g, detalle, S(s0), S(s1), ...r)
  for (const [d, lista] of p.sobre || []) { const q = correr(g, d); for (const [t, s, ...r] of lista) vano(q, detalle, [t, S(s) / W, ...r]) }
  for (const [t, s0, s1, ...r] of p.cubiertas || []) cubierta(g, detalle, [t, S(s0), S(s1), ...r])
  for (const [t, s, d, h, r, c] of p.verde || []) {
    if (t === 'cipres') conifera(g, detalle, S(s), d, h, r)
    else if (t === 'copa') copa(g, detalle, S(s), 0, d, h, r, c)
    else mata(g, detalle, S(s), t === 'alto' ? h * .3 : 0, d, r, h, c)
  }
  if (p.barandas) for (const [s0, s1, y, d, c = hierro, h = .95] of p.barandas) {
    if (detalle) g.railing((S(s0) + S(s1)) / 2, y, d, S(s1) - S(s0), h, c)
    else box((S(s0) + S(s1)) / 2, y - .07, d / 2, S(s1) - S(s0) + .1, .14, d + .06, 0xb7b0a4)
  }
  if (p.vereda) {
    const h = p.vereda, d = 1.5
    if (!detalle) box(W / 2, h - .05, d / 2, W, .1, d, 0xb3ada1)
    cantoPintado(g, detalle, 0, W, -.9, () => h - .1, d + .004, { canto: .44 })
    if (detalle && h > .7) baranda(g, 0, W, () => h, d - .08, { paso: 1.6 })
  }
}

// Barandilla amarilla de tubo: pasamanos en pendiente, montantes y una
// varilla que cuelga entre ellos.
export function baranda(g, a0, a1, cota, d, { c = 0xd9a83a, alto = .95, paso = 1.35, adorno = true } = {}) {
  const { line, panel } = g, n = Math.max(1, Math.round((a1 - a0) / paso)), b = (a1 - a0) / n
  for (let i = 0; i <= n; i++) { const a = a0 + i * b, y = cota(a); panel(a, y + alto / 2, d, .05, alto, c) }
  for (let i = 0; i < n; i++) {
    const a = a0 + i * b, e = a + b, y = cota(a), z = cota(e)
    line(a, y + alto, e, z + alto, d + .004, .06, c)
    if (!adorno) { line(a, y + alto * .5, e, z + alto * .5, d + .004, .035, c); continue }
    const P = [[0, .62], [.18, .62], [.26, .36], [.5, .24], [.74, .36], [.82, .62], [1, .62]]
    P.slice(1).forEach(([u, v], k) => { const [t, w] = P[k]; line(a + t * b, y + (z - y) * t + w * alto, a + u * b, y + (z - y) * u + v * alto, d + .006, .032, tinte(c, .94)) })
  }
}

// ---------------------------------------------------------------------
// San Felipe
// ---------------------------------------------------------------------
// Esquina de 6 de Octubre: planta alta volada con ventanal corrido, paños
// de granulado rosa viejo y losa de alero rojiza. `vuelta` dice en qué
// extremo está la esquina para cerrar el vuelo con el de la otra calle.
function voladaArcS(g, detalle) {
  const { W, p, box, panel, quad } = g, S = eje(g), d = .8, blanco = 0xf0eee8
  casaArcS(g, detalle)
  const [s0, s1] = p.vuelo, a0 = p.vuelta === 'izq' ? -d : S(s0), a1 = p.vuelta === 'der' ? W + d : S(s1), m = (a0 + a1) / 2, L = a1 - a0, n = Math.round(L / 2.9)
  if (!detalle) {
    caja(g, a0, a1, 2.95, 6, 0, d, blanco)
    caja(g, a0 - .1, a1 + .1, 5.92, 6.2, -.2, d + .22, 0xa9635a); panel(m, 6.02, d + .225, L + .2, .1, 0x8f4f48)
    for (let i = 0; i < n; i++) panel(a0 + (i + .5) * L / n, 3.62, d + .012, L / n - .36, .82, 0x9a7a77)
    box(m, 4.2, d + .05, L, .12, .12, 0xf6f4ee)
    // Ménsulas en cuña bajo el vuelo.
    for (let a = S(s0) + .7; a < S(s1); a += 2.6) for (const e of lados) quad([a + e * .07, 2.95, .02], [a + e * .07, 2.95, d - .1], [a + e * .07, 2.62, .02], [a + e * .07, 2.62, .02], 0xb7ab92)
  } else {
    // Granulado del revoque.
    for (let i = 0; i < n * 60; i++) panel(a0 + .3 + g.r() * (L - .6), 3.26 + g.r() * .7, d + .016, .05, .035, i % 2 ? 0xb58a86 : 0x85595a)
  }
  corrida(g, detalle, a0 + .12, a1 - .12, 4.32, 5.78, d, Math.round(L / .72), 0x8f4a42, { medio: .4 })
}

// Edificio crema de tres plantas: los pisos altos vuelan sobre rejas de
// barrotes y los cinco paños de cada ventana llevan cortinas claras.
function tresPisosArcS(g, detalle) {
  casaArcS(g, detalle)
  const { box, panel } = g, S = eje(g), a0 = S(16.6), a1 = S(24.6), m = (a0 + a1) / 2
  if (!detalle) for (const y of [3.02, 5.86, 8.52]) box(m, y, .42, a1 - a0 + .06, .1, .86, 0xd9d2c0)
  else {
    // Barrotes salientes de la planta baja.
    for (const s of [18.5, 21.4]) for (let k = 0; k <= 11; k++) { const x = S(s) - 1.02 + k * 2.04 / 11; panel(x, 2.12, .24, .035, 1.72, 0x5f2a2c); if (k % 11 === 0) box(x, 2.12, .12, .03, .03, .24, 0x5f2a2c) }
    for (const s of [18.5, 21.4]) for (const y of [1.5, 2.72]) panel(S(s), y, .245, 2.1, .04, 0x5f2a2c)
    g.lamp(S(20.9), 4.0, .95)
  }
}

// Chalet de tablillas blancas tras su verja: pilares de arenisca, portones
// negros de listones, rosales y seto recortado.
function chaletArcS(g, detalle) {
  const { W, box, panel, quad, round, railing, line, r } = g, S = eje(g), tabla = 0xe9e8e2, arenisca = 0xa08d72, rosa = 0xc4a097, negro = 0x25272b, verdin = 0x9a9f94
  const ventanaFondo = ['ventana', S(34.4) / W, 1.7, 1.25, 0x55585a, 1.55, { hojas: 3, cuadros: 3 }]
  const bloques = [[27.2, 32.4, -3.3, 5.05], [32.4, 36.6, -4.4, 4.75], [36.6, 40.4, -5, 4.6]]
  if (!detalle) {
    quad([0, .06, 0], [W, .06, 0], [W, .06, -11], [0, .06, -11], 0xa9a297)
    for (const [s0, s1, d, h] of bloques) {
      caja(g, S(s0), S(s1), 0, h, -11, d, tabla)
      caja(g, S(s0) - .06, S(s1) + .06, h - .62, h - .06, -11, d + .07, rosa); caja(g, S(s0) - .1, S(s1) + .1, h - .06, h + .06, -11, d + .11, 0xa05a50)
    }
    // Esquina redondeada del ala derecha, en crema.
    round(S(40.4), 0, 3.98, -6.6, 1.6, 0xe3d6ae, 1.6, 20); round(S(40.4), 3.98, 4.54, -6.6, 1.67, rosa, 1.67, 20); round(S(40.4), 4.54, 4.66, -6.6, 1.72, 0xa05a50, 1.72, 20)
    round(S(40.4), 4.62, 4.64, -6.6, 1.7, 0xb8a090, .02, 20)
    caja(g, S(32.9), S(33.7), 4.7, 5.5, -7.4, -6.7, ladrillo); caja(g, S(32.75), S(33.85), 5.5, 5.62, -7.5, -6.6, 0xc9c0b0)
    // Hastial rojizo de la casa del fondo.
    caja(g, S(35), S(41.8), 0, 4.3, -20, -13, 0xb58468); cubierta(g, false, ['pinon', S(35), S(41.8), -13, -20, 4.3, 1.5, 0x9c4a42, { hastial: 0xa04f46 }])
    caja(g, S(36.5), S(37), 0, 3.9, -4.9, -4.6, 0xd9c98f); panel(S(38.6), 1.3, -4.96, 1.1, 2.5, 0xcbb27c)
    vano(correr(g, -4.4), false, ventanaFondo)
    // Verja: murete de baldosa rosada y pilares de sillar.
    for (const [s0, s1] of [[31.8, 34.2], [36.1, 38.4]]) { caja(g, S(s0), S(s1), 0, .92, -.28, 0, rosa); caja(g, S(s0), S(s1), .92, 1, -.32, .04, 0xb9b1a0) }
    for (const s of [27.45, 28.6, 31.6, 34.4, 35.9, 38.55, 41.9]) { box(S(s), 1.1, -.12, .5, 2.2, .46, arenisca); box(S(s), 2.24, -.12, .56, .1, .52, 0x8f9a8c) }
    // Portones de listones negros con los claros blancos de la cochera.
    panel(S(30.1), 1.35, -.2, 2.5, 2.5, 0xd6d8d8); panel(S(28), 1.35, -.2, .62, 2.3, 0xc9cccc)
    for (const u of [28.93, 29.6, 30.27, 30.94, 31.27]) panel(S(u), 1.38, -.14, .3, 2.58, negro)
    panel(S(40.2), 1.32, -.1, 2.9, 2.5, negro); panel(S(35.15), 1.2, -.3, 1.05, 2.3, 0x8f8a7c)
    // Marquesinas de hormigón verdoso con las puntas vueltas.
    for (const [s0, s1, y, k] of [[28.2, 32.7, 2.68, .3], [33.8, 36.5, 2.42, .26], [38.1, 42.5, 2.6, .3]]) {
      const a = S(s0), b = S(s1)
      caja(g, a, b, y, y + .16, -.9, .55, verdin); quad([a, y + .16, .55], [b, y + .16, .55], [b, y + k + .16, -.2], [a, y + k + .16, -.2], tinte(verdin, 1.1))
      for (const [x, e] of [[a, -1], [b, 1]]) quad([x, y + .04, -.7], [x, y + .04, .5], [x + e * .24, y + .34, .4], [x + e * .24, y + .34, -.6], tinte(verdin, .82))
    }
    // Cobertizo de calamina amarillenta sobre la cochera.
    quad([S(36.2), 2.98, -.1], [S(42.4), 2.98, -.1], [S(42.4), 3.35, -4.9], [S(36.2), 3.35, -4.9], 0xc9b67a)
    caja(g, S(36.2), S(38.4), .3, 2.62, -.75, -.32, 0x4c6030)
    return
  }
  // Tablillas: líneas de sombra corridas.
  for (const [s0, s1, d, h] of bloques) {
    for (let y = .5; y < h - .7; y += .2) panel((S(s0) + S(s1)) / 2, y, d + .012, S(s1) - S(s0), .035, 0x8f908c)
    for (let a = S(s0) + .16; a < S(s1); a += .32) panel(a, h - .34, d + .085, .02, .52, 0xe3c4bb)
    for (let k = 0; k < (s1 - s0) * 7; k++) panel(S(s0) + r() * (S(s1) - S(s0)), h - .56 + r() * .44, d + .084, .09, .06, r() > .5 ? 0xd8a99e : 0xad7468)
  }
  vano(correr(g, -4.4), true, ventanaFondo)
  box(S(32.6), 2.4, -4.3, .1, 3.2, .1, 0xd9d8d2)
  for (const s of [27.45, 28.6, 31.6, 34.4, 35.9, 38.55, 41.9]) for (const y of [.55, 1.1, 1.65]) { panel(S(s), y, .112, .5, .025, 0xd8cdb6); panel(S(s) + (y === 1.1 ? .12 : -.08), y + .27, .112, .02, .52, 0xd8cdb6) }
  for (const [s0, s1] of [[31.8, 34.2], [36.1, 38.4]]) {
    railing((S(s0) + S(s1)) / 2, 1, -.12, S(s1) - S(s0), 1.15, negro)
    for (let a = S(s0) + .2; a < S(s1); a += .4) panel(a, .46, .006, .018, .9, 0xe6cfc6)
    for (const y of [.24, .46, .68]) panel((S(s0) + S(s1)) / 2, y, .006, S(s1) - S(s0), .018, 0xe6cfc6)
  }
  railing(S(35.15), .08, -.1, 1.05, 2.1, negro)
  for (let a = S(28.75); a < S(31.4); a += .11) panel(a, 1.3, -.12, .02, 2.4, negro)
  for (let a = S(38.85); a < S(41.6); a += .24) panel(a, 1.32, -.09, .025, 2.46, 0x4a4d52)
  for (let a = S(36.3); a < S(42.4); a += .3) quad([a, 3.03, -.08], [a + .12, 3.03, -.08], [a + .12, 3.38, -4.9], [a, 3.38, -4.9], 0xa8965e)
  // Rosales y las hojas del seto que asoman entre los barrotes.
  for (const s of [32.2, 32.9, 33.7]) mata(g, true, S(s), .7, -.8, .42, .95, 0x4f6a3c, 0xd98a96)
  for (let k = 0; k < 170; k++) { const x = S(36.2) + r() * (S(38.4) - S(36.2)), y = 1 + r() * 1.64, t = r() * 3; quad([x, y, -.29], [x + .08 * Math.cos(t), y + .08 * Math.sin(t), -.27], [x + .1, y + .1, -.28], [x - .05, y + .07, -.3], tinte(0x5f7a3a, .7 + .6 * r())) }
  line(S(29.7), 2.05, S(29.7), 2.3, -.05, .03, 0xc9a94a)
}

// Portón de calamina roja oxidada entre muros encalados.
function corralArcS(g, detalle) {
  casaArcS(g, detalle)
  const { panel, box, r } = g, S = eje(g), [s, b, h] = g.p.oxido, x = S(s)
  if (!detalle) { panel(x, h / 2, .02, b + .1, h + .04, 0x3a2a26); panel(x, h / 2 + .04, .03, b, h - .06, 0x9c4c45); box(x, h + .05, .1, b + .3, .1, .2, 0xb9ae98); return }
  for (let k = 0; k * .1 < b; k++) panel(x - b / 2 + k * .1, h / 2, .036, .035, h - .08, 0x7d3a35)
  for (let k = 0; k < 60; k++) panel(x + (r() - .5) * (b - .2), .1 + r() * (h - .3), .04, .03 + .06 * r(), .12 + .5 * r(), r() > .35 ? 0xb9aaa0 : 0x6f3a33)
  for (const y of [.25, h * .66]) panel(x, y, .044, b, .06, 0x8a5a50)
}

// ---------------------------------------------------------------------
// 6 de Octubre y vía de atrás
// ---------------------------------------------------------------------
// Muro de ladrillo entre postes de hormigón, enlucido hasta media altura y
// con carteles pegados. Detrás, el galpón verdoso y la casa crema.
function cercoArcS(g, detalle) {
  casaArcS(g, detalle)
  const { box, panel, H, r } = g, S = eje(g), [s0, s1] = g.p.cerco, a0 = S(s0), a1 = S(s1), n = Math.round((a1 - a0) / 3.1)
  if (!detalle) {
    obraVista(g, a0, a1, 1.45, H - .12, .008, 0xa8a89e); panel((a0 + a1) / 2, .74, .01, a1 - a0, 1.44, 0x9b8370)
    box((a0 + a1) / 2, H - .06, -.02, a1 - a0, .13, .3, 0xb9b0a2)
    for (let i = 0; i <= n; i++) box(a0 + i * (a1 - a0) / n, H / 2, .04, .22, H, .12, 0xa79a8a)
    return
  }
  for (let k = 0; k < 26; k++) panel(a0 + r() * (a1 - a0), .5 + r() * .9, .02, .25 + .5 * r(), .1 + .25 * r(), r() > .5 ? 0xae9886 : 0x86705f)
  for (const s of g.p.carteles || []) { const x = S(s); panel(x, 1.5, .024, .42, .58, 0xe6e2d8); panel(x, 1.68, .028, .34, .08, 0xb0524a); for (const y of [1.55, 1.46, 1.37]) panel(x, y, .028, .32, .03, 0x7d7a74) }
}

// Edificio de ladrillo sin revocar con su estructura de hormigón a la
// vista: [plantas, alto de planta, ejes de pilares].
function armazonArcS(g, detalle) {
  casaArcS(g, detalle)
  if (detalle) return
  g = aNivel(g)
  const { W, H, box } = g, S = eje(g), { pisos, base = 3, alto = 2.8, pilares } = g.p.armazon, gris = 0xb2aca1
  obraVista(g, 0, W, g.p.armazon.desde ?? 0, H, .008)
  for (let k = 0; k < pisos; k++) { const y = k ? base + k * alto : g.p.armazon.primera ?? base; if (y < H) box(W / 2, y, .03, W, .26, .1, gris) }
  for (const s of pilares) box(S(s), H / 2, .035, .28, H, .1, tinte(gris, .97))
}

// Galpón largo de la vía: muro bajo, portones y un hastial de calamina.
function galponArcS(g, detalle) {
  casaArcS(g, detalle)
  const { panel, W, H, r } = g
  if (detalle) for (let k = 0; k < W * 1.6; k++) panel(r() * W, .3 + r() * (H - .6), .018, .1 + .4 * r(), .06 + .2 * r(), tinte(g.p.color, r() > .5 ? .86 : 1.1))
}

export const fachadasArceSur = { casaArcS, voladaArcS, tresPisosArcS, chaletArcS, corralArcS, cercoArcS, armazonArcS, galponArcS }
