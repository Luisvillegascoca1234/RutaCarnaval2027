import { altitude } from '../grade'
import { random } from '../path'
import { ventana } from '../carpinteria'
import { garabato } from '../potosiNorteCasas'
import { tinte } from '../piezasBolivarEste'
import { mata } from '../fachadasMurguiaColegios'
import { mataRoca } from '../jardinFachada'
import { isPhone } from '../gpuMemory'
import { CHAPA, HIERRO, MADERA } from '../materia'
import { ADOBE, CALAMINA, HORMIGON, LADRILLO, MORTERO, PIEDRA, ROCA, TEJA, TIERRA, cara } from './materia'

// Casas de las laderas del oeste. Cada lote llega de tabla.js con su tipo,
// plantas, cubierta y muro, leídos del satélite o de las fotografías, y aquí se
// levanta su volumen completo. Los lotes van con `nivelar: { cota }`, la
// del terreno en su arista: las alturas de este módulo se miden desde ella y
// cada pieza se asienta sobre el terreno que tiene debajo. a va de izquierda a
// derecha mirando desde la calle y d es positivo hacia ella.
const { max, min, round, floor, ceil, abs } = Math
// La muestra de ladrillo es muy roja; estos tintes la acercan al ladrillo pardo,
// sin revocar, de la ladera.
const gambote = [0xccdcd0, 0xbfd6cc, 0xd6dccb, 0xc4cfbe]
const sombra = 0x2b2623, hormigon = 0xaaa59b, barro = 0xab8a6e, hierro = 0x3a3938
const metales = [0x5d6a64, 0x6b6f72, 0x7a4a3a, 0x46566a, 0x8a8478, 0x4f5f4c, 0x6d5a48, 0x9aa0a0, 0x7d3a34, 0x39506b]
const maderas = [0x5b4335, 0x6d4a38, 0x4b3a30, 0x7a5a42, 0x55605a, 0x70403a]
const marcos = [0x4a4038, 0x6a5344, 0x8d8f8c, 0xe4e0d6, 0x54606a, 0x5b3d30]
export const elige = (r, l) => l[floor(r() * l.length)]

// El mismo lienzo con el origen de alturas en y0.
export const elevar = (g, y0) => ({
  ...g, sube: (g.sube ?? 0) + y0,
  box: (a, y, ...o) => g.box(a, y + y0, ...o),
  panel: (a, y, ...o) => g.panel(a, y + y0, ...o),
  mosaico: (a, y, ...o) => g.mosaico(a, y + y0, ...o),
  quad: (p, q, s, t, c) => g.quad([p[0], p[1] + y0, p[2]], [q[0], q[1] + y0, q[2]], [s[0], s[1] + y0, s[2]], [t[0], t[1] + y0, t[2]], c),
  line: (a, y, b, t, ...o) => g.line(a, y + y0, b, t + y0, ...o),
  label: (t, a, y, ...o) => g.label(t, a, y + y0, ...o),
  frame: (a, y, ...o) => g.frame(a, y + y0, ...o),
  ring: (a, y, ...o) => g.ring(a, y + y0, ...o),
  arch: (a, y, ...o) => g.arch(a, y + y0, ...o),
  railing: (a, y, ...o) => g.railing(a, y + y0, ...o),
  round: (a, lo, hi, ...o) => g.round(a, lo + y0, hi + y0, ...o),
  arbol: (a, d, h, porte, o, y = 0) => g.arbol(a, d, h, porte, o, y + y0),
  plano: (...o) => elevar(g.plano(...o), y0),
})
// El mismo lienzo retirado q metros hacia el fondo del lote. alza sube el
// terreno que ven sus piezas: el de una terraza.
export const retirar = (g, q, alza = 0) => ({
  ...g, alza,
  pt: (a, y, d) => g.pt(a, y, d - q),
  box: (a, y, d, ...o) => g.box(a, y, d - q, ...o),
  panel: (a, y, d, ...o) => g.panel(a, y, d - q, ...o),
  mosaico: (a, y, d, ...o) => g.mosaico(a, y, d - q, ...o),
  quad: (p, u, s, t, c) => g.quad([p[0], p[1], p[2] - q], [u[0], u[1], u[2] - q], [s[0], s[1], s[2] - q], [t[0], t[1], t[2] - q], c),
  line: (a, y, b, t, d, ...o) => g.line(a, y, b, t, d - q, ...o),
  label: (t, a, y, d, ...o) => g.label(t, a, y, d - q, ...o),
  frame: (a, y, d, ...o) => g.frame(a, y, d - q, ...o),
  arch: (a, y, d, ...o) => g.arch(a, y, d - q, ...o),
  railing: (a, y, d, ...o) => g.railing(a, y, d - q, ...o),
  round: (a, lo, hi, d, ...o) => g.round(a, lo, hi, d - q, ...o),
  arbol: (a, d, ...o) => g.arbol(a, d - q, ...o),
  plano: (a, d, A, D) => g.plano(a, d - q, A, D - q),
})
// Cota del terreno bajo el punto (a, d) del lote.
export const terreno = (g) => (a, d = 0) => { const [x, , z] = g.pt(a, 0, d); return altitude(x, z) - g.p.nivelar.cota + (g.alza ?? 0) }
export const caja = (g, a0, a1, y0, y1, d0, d1, c) => g.box((a0 + a1) / 2, (y0 + y1) / 2, (d0 + d1) / 2, a1 - a0, y1 - y0, abs(d1 - d0), c)
export const pano = (g, a0, a1, y0, y1, c, d, tile) => g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, tile)

// Lo mismo, en la piel cercana y con su materia.
export const piel = (g, a0, a1, y0, y1, c, d, clase) => { const q = g.sube ?? 0; if (y1 - y0 > .04 && a1 - a0 > .04) cara(g.pt(a0, y0 + q, d), g.pt(a1, y0 + q, d), g.pt(a1, y1 + q, d), g.pt(a0, y1 + q, d), c, clase) }
const pielQuad = (g, p, q, s, t, c, clase, sube = 0) => { const y = (g.sube ?? 0) + sube; cara(...[p, q, s, t].map((v) => g.pt(v[0], v[1] + y, v[2])), c, clase) }
// Ladrillo pardo de la ladera, uno por casa.
export const cocidos = [0xb27450, 0xa86a48, 0xb97f5a, 0xa57252]
const revoques = { a: ADOBE, z: ADOBE, g: MORTERO }

// Planta del cuerpo: en las esquinas se recorta por la bisectriz para no
// atravesar la fachada de la otra calle.
export function planta(g, a0, a1, fondo) {
  const { W, w } = g, L = w.limites ?? {}, primero = a0 < .05, ultimo = a1 > W - .05, b = a1 - a0
  let D = min(fondo, L.fondo ?? fondo)
  // Tangente del recorte en cada extremo: la que impone la arista contigua o la
  // media vuelta de la esquina anotada en la tabla.
  const [ei = 0, ef = 0] = g.p.oe.esq ?? []
  const ti = max(L.fin ?? 0, primero && w.end ? ef : 0), tf = max(L.inicio ?? 0, ultimo && w.start ? ei : 0)
  const ri = primero ? L.der ?? 0 : (L.der ?? 0) + a0, rf = ultimo ? L.izq ?? 0 : (L.izq ?? 0) + W - a1
  if (ti) D = min(D, (ri + b * .46) / ti)
  if (tf) D = min(D, (rf + b * .46) / tf)
  D = max(D, .4)
  return { D, ci: max(0, ti * D - ri), cf: max(0, tf * D - rf) }
}

// Vanos ───────────────────────────────────────────────────────────────
// La misma mano de dibujo con cada pieza marcada de su materia (../materia.js).
const de = (g, m) => ({
  panel: (a, y, d, b, h, c, tile) => g.panel(a, y, d, b, h, tile ? c : m | c, tile),
  box: (a, y, d, b, h, f, c) => g.box(a, y, d, b, h, f, m | c),
})
export function porton(g, detalle, x, y0, b, h, c) {
  if (g.espia) return
  const { panel, box } = de(g, CHAPA), y = y0 + h / 2
  if (!detalle) { panel(x, y, .066, b + .16, h + .1, sombra); panel(x, y - .02, .074, b, h - .04, c); panel(x, y0 + h * .82, .078, b, .05, tinte(c, .7)); return }
  const n = max(4, round(b / .3)), m = tinte(c, .74)
  for (let k = 1; k < n; k++) panel(x - b / 2 + k * b / n, y0 + h * .4, .08, .035, h * .78, m)
  for (const s of [-1, 1]) panel(x + s * b / 2, y, .092, .07, h, m)
  panel(x, y, .086, .05, h, tinte(c, .5)); panel(x, y0 + h - .03, .092, b, .07, m); panel(x, y0 + .42, .083, b, .05, m)
  box(x + .16, y0 + 1.05, .11, .05, .16, .05, 0xc8b98c)
}
export function puerta(g, detalle, x, y0, b, h, c) {
  if (g.espia) return
  const { panel, box } = de(g, MADERA), y = y0 + h / 2
  if (!detalle) { panel(x, y, .066, b + .18, h + .12, sombra); panel(x, y, .074, b, h, c); return }
  const m = tinte(c, .72)
  for (const s of [-1, 1]) box(x + s * (b / 2 + .03), y, .08, .07, h + .06, .08, m)
  box(x, y0 + h + .03, .08, b + .12, .07, .08, m)
  for (const [f, k] of [[.27, .38], [.72, .34]]) panel(x, y0 + h * f, .08, b * .66, h * k, tinte(c, .84))
  box(x + b * .36, y0 + 1, .1, .04, .14, .05, 0xc9b27a)
}
function tienda(g, detalle, x, y0, b, h, c, abierta, r) {
  const { panel } = de(g, CHAPA), y = y0 + h / 2
  if (!detalle) { panel(x, y, .066, b + .14, h + .1, sombra); panel(x, y, .074, b, h, abierta ? 0xffffff : c, abierta ? 'abarrotes' : 'cortinaMetal'); return }
  if (abierta) for (const s of [-1, 1]) panel(x + s * b * .47, y, .1, .12, h, tinte(c, .8))
  panel(x, y0 + h + .02, .1, b + .1, .16, tinte(c, .7)); if (!abierta && r() < .3) garabato(g, x - b * .35, x + b * .3, y0 + 1.2, 0x3b3d45, .09)
}
function corredor(g, detalle, x, y0, b, h, marco, barra) {
  // Puerta de balcón con losa volada y baranda.
  ventana(g, detalle, x, y0 + h / 2, min(1.5, b * .7), h, marco, 'visillo', .05, 2)
  if (!detalle) { caja(g, x - b / 2, x + b / 2, y0 - .22, y0 - .06, 0, .85, hormigon); pano(g, x - b / 2, x + b / 2, y0 - .06, y0 + .1, tinte(barra, 1.1), .84); return }
  g.railing(x, y0 - .02, .82, b, .88, barra)
  for (const s of [-1, 1]) for (let k = .15; k < .8; k += .2) g.box(x + s * b / 2, y0 + .42, k, .03, .84, .03, HIERRO | barra)
}
// Anchos relativos de cada vano y su medida máxima en metros.
const peso = { L: .9, P: 1.35, G: 1.7, D: .62, T: 1.15, A: 1.15, V: 1, W: 1.45, v: .6, B: 1.2, '.': .7, _: 1.4, R: 1, C: 1.3 }
const patronBajo = (n, r, porton) => {
  const l = Array.from({ length: n }, () => (r() < .16 ? '.' : r() < .72 ? 'R' : 'v'))
  const i = floor(r() * n); if (porton && n > 1) l[i] = 'P'
  let j = floor(r() * n); if (l[j] === 'P') j = (j + 1) % n
  l[j] = 'D'; return l
}
export function patron(o, b, r) {
  if (o.f) return o.f.split('/').map((s) => [...s])
  const n = max(1, round(b / 2.9)), alto = Array.from({ length: n }, () => (r() < .13 ? '.' : r() < .8 ? 'V' : r() < .5 ? 'v' : 'W'))
  const pisos = [patronBajo(n, r, b > 4.6 && r() < .75)]
  for (let k = 1; k < o.n; k++) pisos.push(alto)
  if (o.n > 1 && r() < .3) pisos[o.n - 1] = pisos[o.n - 1].map((c, i) => (i === floor(n / 2) ? 'B' : c))
  return pisos
}

// Revoques ────────────────────────────────────────────────────────────
// l ladrillo con estructura, a adobe, z adobe encalado, g mortero en bruto,
// x bajos revocados y ladrillo arriba, r revoque pintado, q calamina.
function muro(g, detalle, a0, a1, y0, F, H, n, o, color, r) {
  const { mosaico } = g, m = (a0 + a1) / 2, b = a1 - a0, h = (H - F) / n
  const ladrillo = (lo, hi) => {
    if (hi - lo < .2) return
    mosaico(m, (lo + hi) / 2, .012, b, hi - lo, gambote[o.s % 4], 'ladrillo', 2.1, 1.25)
    const col = max(1, round(b / 4))
    for (let k = 0; k <= col; k++) { const a = a0 + .13 + (b - .26) * k / col; pano(g, a - .13, a + .13, lo, hi, hormigon, .022) }
    for (let k = 0; k <= n; k++) { const y = F + k * h; if (y > lo - .1 && y <= hi + .1) caja(g, a0, a1, y - .2, min(y, hi), 0, .045, tinte(hormigon, .96)) }
  }
  if (!detalle) {
    const zoc = o.zoc ?? (o.m === 'a' || o.m === 'z' ? 0x93856f : o.m === 'l' ? 0x9d978c : tinte(color, .78))
    caja(g, a0, a1, y0, max(F, y0 + .3) + (o.m === 'r' || o.zoc ? .55 : .12), -.05, .035, zoc)
    if (o.m === 'l') ladrillo(F, H)
    else if (o.m === 'x') { pano(g, a0, a1, F, F + h, color, .012); ladrillo(F + h, H) }
    else {
      pano(g, a0, a1, F, H, color, .012)
      if (o.alta && n > 1) pano(g, a0, a1, F + h, H, o.alta, .016)
      if (n > 1 && o.m !== 'a') for (let k = 1; k < n; k++) caja(g, a0, a1, F + k * h - .16, F + k * h, 0, .05, tinte(color, r() < .5 ? .84 : 1.1))
    }
  } else {
    // La piel va entre el paño y los listones de hormigón.
    if (revoques[o.m]) { piel(g, a0, a1, F, o.alta && n > 1 ? F + h : H, color, .02, revoques[o.m]); if (o.alta && n > 1) piel(g, a0, a1, F + h, H, o.alta, .022, revoques[o.m]) }
    else if (o.m === 'l' || o.m === 'x') piel(g, a0, a1, o.m === 'x' ? F + h : F, H, cocidos[o.s % 4], .0165, LADRILLO)
  }
}

// Cubiertas ───────────────────────────────────────────────────────────
function techo(g, detalle, a0, a1, H, P, o, c, medianera, r) {
  const { quad, box, round: cil } = g, { D, ci, cf } = P, b = a1 - a0, sesgo = ci > .05 || cf > .05
  const chapa = (p0, p1, q0, q1) => pielQuad(g, p0, p1, q1, q0, c, o.r === 't' ? TEJA : CALAMINA, .018)
  if (o.r === 'l' || o.r === '-') {
    const p = o.m === 'l' || o.m === 'x' ? .16 : .5 * r() + .15
    if (!detalle) {
      quad([a0, H, 0], [a1, H, 0], [a1 - cf, H, -D], [a0 + ci, H, -D], tinte(hormigon, .98))
      caja(g, a0, a1, H - .02, H + p, -.14, .05, o.m === 'l' || o.m === 'x' ? hormigon : tinte(o.color, .96))
      if (p > .2) { caja(g, a0, a1, H + p, H + p + .07, -.18, .09, tinte(o.color, .8)); if (!sesgo) for (const a of [a0 + .07, a1 - .07]) caja(g, a - .07, a + .07, H, H + p, -D, 0, medianera) }
      // Arranque de columnas para la planta que falta.
      if (o.m === 'l' || o.m === 'x') for (const a of [a0 + .16, a1 - .16]) { const e = .5 + .5 * r(); caja(g, a - .1, a + .1, H, H + e, -.24, -.04, hormigon) }
      if (r() < .3 && b > 4 && D > 5) { const x = a0 + b * (.3 + .4 * r()); caja(g, x - 1.3, x + 1.3, H, H + 2.1, -D * .8, -D * .8 + 2.4, barro); quad([x - 1.5, H + 2.1, -D * .8 + 2.7], [x + 1.5, H + 2.1, -D * .8 + 2.7], [x + 1.5, H + 2.4, -D * .8 - .2], [x - 1.5, H + 2.4, -D * .8 - .2], 0x9fa3a2) }
    } else {
      pielQuad(g, [a0, H, -.14], [a1, H, -.14], [a1 - cf, H, -D], [a0 + ci, H, -D], 0xb9b4aa, HORMIGON, .015)
      if (o.m === 'l' || o.m === 'x') for (const a of [a0 + .16, a1 - .16]) for (const [e, d] of [[-.06, -.08], [.06, -.2], [-.06, -.2], [.06, -.08]]) box(a + e, H + 1.05, d, .02, .8, .02, 0x6e4a3a)
      if (r() < .35) { const y = H + 1.5, d = -D * .5; for (const a of [a0 + .5, a1 - .5]) box(a, H + .8, d, .05, 1.6, .05, 0x7a6a58); g.line(a0 + .5, y, a1 - .5, y, d, .015, 0xd8d6cf); for (let a = a0 + .9; a < a1 - .9; a += .5 + .5 * r()) g.panel(a, y - .35, d, .36, .62, elige(r, [0xd8d4cc, 0x7089a8, 0xb06a62, 0xd9c08a, 0x5b6d5a])) }
    }
    if (!detalle && r() < .38 && D > 3) {
      const x = a0 + .8 + (b - 1.6) * r(), d = -D * .55, k = r() < .55 ? 0x26282b : 0x47719b
      cil(x, H, H + 1.15, d, .5, k, .5, 8); cil(x, H + 1.15, H + 1.4, d, .5, tinte(k, 1.2), .16, 8)
    }
    return
  }
  if (o.pretil === 't' && !detalle) {
    // Última planta roja con torreones de chapa oscura y pilastras de arriba abajo.
    const rojo = 0x84403a, y = H - 2.7
    pano(g, a0, a1, y, H, rojo, .02)
    for (const f of [0, .36, 1]) caja(g, max(a0, a0 + b * f - .28), min(a1, a0 + b * f + .28), H - o.n * 2.7, H, 0, .12, rojo)
    for (const f of [.2, .68]) { const x = a0 + b * f, e = min(1.15, b * .17), z = -1.2; for (const [p, q] of [[[-e, .1], [e, .1]], [[e, .1], [e, z - e]], [[e, z - e], [-e, z - e]], [[-e, z - e], [-e, .1]]]) quad([x + p[0], H, p[1]], [x + q[0], H, q[1]], [x, H + 2, (z - e) / 2], [x, H + 2, (z - e) / 2], 0x4a4744) }
  } else if (o.pretil && !detalle) {
    // Pretil de arcos sobre la cornisa.
    caja(g, a0, a1, H - .1, H + .35, -.2, .06, tinte(o.color, .95))
    for (const f of [.36, .64]) g.arch(a0 + b * f, H + .35, .06, .95, .85, .1, tinte(o.color, .85), o.color, 12, .02)
    for (const [f, k] of [[.09, .3], [.91, .3], [.5, .7]]) caja(g, a0 + b * f - 1, a0 + b * f + 1, H + .3, H + .3 + k, -.15, .04, o.color)
  }
  const vuelo = .32 + .16 * r(), s = o.r === 't' ? .42 : .16 + .12 * r()
  const dos = !sesgo && (o.r === 't' || r() < .42) && D > 3
  if (dos) {
    const m = -D / 2, Y = H + (D / 2 + vuelo) * s
    if (!detalle) {
      quad([a0 - .06, H - vuelo * s, vuelo], [a1 + .06, H - vuelo * s, vuelo], [a1 + .06, Y, m], [a0 - .06, Y, m], c)
      quad([a1 + .06, H - vuelo * s, -D - vuelo], [a0 - .06, H - vuelo * s, -D - vuelo], [a0 - .06, Y, m], [a1 + .06, Y, m], tinte(c, .93))
      for (const a of [a0, a1]) quad([a, H, 0], [a, H, -D], [a, Y - .06, m], [a, Y - .06, m], medianera)
      caja(g, a0 - .06, a1 + .06, H - vuelo * s - .1, H - vuelo * s + .02, vuelo - .05, vuelo, tinte(c, .62))
    } else { chapa([a0 - .06, H - vuelo * s, vuelo], [a1 + .06, H - vuelo * s, vuelo], [a0 - .06, Y, m], [a1 + .06, Y, m]); chapa([a1 + .06, H - vuelo * s, -D - vuelo], [a0 - .06, H - vuelo * s, -D - vuelo], [a1 + .06, Y, m], [a0 - .06, Y, m]) }
    return
  }
  const pretil = !sesgo && o.n > 1 && r() < .4 ? .55 : 0, Y = H + D * s
  if (!detalle) {
    if (pretil) {
      caja(g, a0, a1, H - .02, H + pretil, -.14, .012, o.m === 'l' || o.m === 'x' ? 0xb98468 : o.color); caja(g, a0, a1, H + pretil, H + pretil + .07, -.18, .06, hormigon)
      quad([a0, H + .3, -.1], [a1, H + .3, -.1], [a1, H + .02, -D - .2], [a0, H + .02, -D - .2], c)
    } else {
      const e = vuelo * s
      quad([a0 - .05, H - e + .03, vuelo], [a1 + .05, H - e + .03, vuelo], [a1 - cf, Y + .03, -D], [a0 + ci, Y + .03, -D], c)
      quad([a0 + ci, H, -D], [a1 - cf, H, -D], [a1 - cf, Y, -D], [a0 + ci, Y, -D], medianera)
      for (const [a, k] of [[a0, a0 + ci], [a1, a1 - cf]]) quad([a, H, 0], [k, H, -D], [k, Y, -D], [k, Y, -D], medianera)
      caja(g, a0 - .05, a1 + .05, H - e - .07, H - e + .04, vuelo - .05, vuelo, tinte(c, .62))
    }
  } else if (pretil) chapa([a0, H + .3, -.1], [a1, H + .3, -.1], [a0, H + .02, -D - .2], [a1, H + .02, -D - .2])
  else chapa([a0 - .05, H - vuelo * s + .03, vuelo], [a1 + .05, H - vuelo * s + .03, vuelo], [a0 + ci, Y + .03, -D], [a1 - cf, Y + .03, -D])
  // Piedras que sujetan las calaminas sueltas.
  if (detalle && !pretil && o.n < 3 && (o.r === 'o' || o.r === 'g' && o.s % 3)) for (let k = 0; k < b * 1.1; k++) { const f = .1 + .8 * r(); box(a0 + ci * f + .3 + (b - (ci + cf) * f - .6) * r(), H + D * s * f + .1, -D * f, .26, .16, .22, elige(r, [0x8e8475, 0x9f9585, 0x776d60])) }
}

// Cuerpo de casa entre a0 y a1 ─────────────────────────────────────────
function cuerpo(g, detalle, a0, a1, o, pisos, r) {
  const T = terreno(g), b = a1 - a0, P = planta(g, a0, a1, o.d ?? (o.n > 2 ? 9 : 7.6)), n = o.n
  // Reparto de vanos en planta.
  const colocar = (l) => { const t = l.reduce((q, c) => q + (peso[c] ?? 1), 0); let s = a0; return l.map((c) => { const k = b * (peso[c] ?? 1) / t, v = [c, s + k / 2, k]; s += k; return v }) }
  const bajo = colocar(pisos[0]), acceso = bajo.find(([c]) => c === 'D') ?? bajo.find(([c]) => c !== '.')
  const alto = max(T(a0), T(a1), T((a0 + a1) / 2)), F = max(T(acceso ? acceso[1] : (a0 + a1) / 2) + .14, alto - .75)
  const h = n === 1 ? 2.75 : 2.7, H = F + n * h
  // La trasera no puede quedar bajo la ladera.
  while (P.D > 3 && T((a0 + a1) / 2, -P.D) > H - .5) P.D -= .5
  const bajoTierra = min(T(a0), T(a1), T(a0 + P.ci, -P.D), T(a1 - P.cf, -P.D)) - .5
  const color = o.color, techoColor = o.techo, lateral = o.lateral, marco = elige(r, marcos), tinteP = elige(r, metales), tinteD = elige(r, maderas), barra = elige(r, [hierro, 0x6f7476, 0xd9d6cc, 0x5a3d33])
  const vidrio = elige(r, ['cristal', 'cortina', 'visillo'])
  if (!detalle) {
    const q = (a, d, A, E) => g.quad([a, bajoTierra, d], [A, bajoTierra, E], [A, H, E], [a, H, d], lateral)
    g.quad([a0, bajoTierra, 0], [a1, bajoTierra, 0], [a1, H, 0], [a0, H, 0], color)
    q(a1, 0, a1 - P.cf, -P.D); q(a1 - P.cf, -P.D, a0 + P.ci, -P.D); q(a0 + P.ci, -P.D, a0, 0)
    // Medianeras de ladrillo con su losa a la vista.
    if (o.lateral === 0xab8a6e) for (const [x, d, X, E] of [[a1, 0, a1 - P.cf, -P.D], [a0 + P.ci, -P.D, a0, 0]]) {
      const l = g.plano(x, d, X, E), L = Math.hypot(X - x, E - d); if (L < 2.5) continue
      l.mosaico(L / 2, (F + H) / 2, .015, L, H - F, gambote[(o.s + 1) % 4], 'ladrillo', 3.4, 2.1)
      for (let k = 1; k <= n; k++) l.panel(L / 2, F + k * h - .1, .028, L, .2, hormigon)
      for (const a of [.13, L - .13]) l.panel(a, (F + H) / 2, .028, .26, H - F, hormigon)
    }
  } else for (const [x, d, X, E] of [[a1, 0, a1 - P.cf, -P.D], [a0 + P.ci, -P.D, a0, 0]]) {
    const l = g.plano(x, d, X, E), L = Math.hypot(X - x, E - d); if (L < 1.5) continue
    if (o.lateral === 0xab8a6e) piel(l, 0, L, F, H, cocidos[(o.s + 1) % 4], .021, LADRILLO)
    else if (revoques[o.m]) piel(l, 0, L, bajoTierra + .3, H, lateral, .012, revoques[o.m])
  }
  if (!detalle && P.D > 3) {
    // Ventanas de atrás: en la ladera se ven desde la calle de abajo.
    const l = g.plano(a1 - P.cf, -P.D, a0 + P.ci, -P.D), L = b - P.ci - P.cf, m = round(L / 2.7), q = random(o.s + 211), t = T((a0 + a1) / 2, -P.D - .5) + .5
    for (let y = H - 1.45; y - .55 > t && L > 2; y -= h) for (let k = 0; k < m; k++) { const B = elige(q, [0, .6, 1, 1.2, 1.4]); if (B) l.panel(L * (k + .5) / m, y, .03, B, B < .7 ? .6 : 1.05, 0xb9c2c6, 'cristal') }
  }
  muro(g, detalle, a0, a1, bajoTierra, F, H, n, o, color, random(o.s + 71))
  techo(g, detalle, a0, a1, H, P, o, techoColor, lateral, random(o.s + 137))
  for (const [c, x, k] of bajo) {
    const t = max(T(x - .4), T(x + .4)) + .05, tope = F + 2.45
    if (c === 'P' || c === 'G') { const B = min(k - .3, c === 'G' ? 3.6 : 2.7), A = min(tope, t + 2.45) - t; if (A > 1.5) porton(g, detalle, x, t, B, A, o.p ?? tinteP) }
    else if (c === 'D') puerta(g, detalle, x, t, min(1, k - .2), max(1.7, min(2.1, tope - t)), o.p && r() < .5 ? o.p : tinteD)
    else if (c === 'T' || c === 'A') tienda(g, detalle, x, t, min(k - .3, 2.5), max(1.8, min(2.35, tope - t)), tinteP, c === 'A', random(o.s + 9))
    else if (c !== '.' && c !== '_') vanoAlto(c, x, k, max(F, t - .55), F + 2.2)
  }
  function base0(y) { return y + .95 }
  function vanoAlto(c, x, k, y, tope) {
    if (c === 'B') return corredor(g, detalle, x, y + .1, min(k - .2, 3.4), 2.1, marco, barra)
    if (c === 'C') {
      // Ventana con tejadillo de teja a dos aguas y antepecho de ladrillo.
      const B = min(k - .7, 1.7), a = B / 2 + .28, t = base0(y) + 1.25, teja = 0x8c4a38
      ventana(g, detalle, x, t - .62, B, 1.15, 0x7a3e34, vidrio, .05, 3)
      if (!detalle) {
        caja(g, x - B / 2 - .1, x + B / 2 + .1, t - 1.36, t - 1.2, 0, .16, 0x9a5a48)
        for (const [s, q] of [[-1, teja], [1, tinte(teja, .86)]]) { g.quad([x + s * a, t + .08, .62], [x, t + .5, .62], [x, t + .5, 0], [x + s * a, t + .08, 0], q); g.quad([x + s * a, t, .62], [x, t + .42, .62], [x, t + .5, .62], [x + s * a, t + .08, .62], tinte(teja, .7)) }
      } else for (const s of [-1, 1]) g.box(x + s * (a - .1), t - .05, .3, .07, .07, .58, 0x5b3a30)
      return
    }
    const B = min(k - .45, c === 'v' ? .7 : c === 'W' ? 2.3 : 1.4), A = c === 'v' ? .65 : 1.2, base = y + (c === 'v' ? 1.4 : .95), hh = min(A, tope - base)
    if (B < .4 || hh < .45) return
    if (c === 'L') {
      const l = min(1, k - .3), H2 = 2
      if (!detalle) { g.panel(x, base + H2 / 2 - .3, .05, l + .16, H2, sombra); g.panel(x, base + H2 / 2 - .3, .062, l, H2 - .1, 0xffffff, 'cristal'); g.arch(x, base + H2 - .3, .07, l / 2, l / 2, .13, tinte(o.color, 1.12), 0x3b4a55, 10, 0) }
      else for (const s of [-.33, 0, .33]) { g.panel(x + s * l, base + H2 / 2 - .3, .08, .04, H2, 0xe9e6dc); g.panel(x, base + H2 / 2 - .3 + s * 1.6, .08, l, .04, 0xe9e6dc) }
      return
    }
    ventana(g, detalle, x, base + hh / 2, B, hh, marco, vidrio, .05, B > 1.6 ? 3 : 2)
    if (detalle && c === 'R') for (let q = 0, m = ceil(B / .17); q <= m; q++) g.panel(x + B * (q / m - .5), base + hh / 2, .17, .024, hh + .05, barra)
  }
  for (let k = 1; k < n; k++) for (const [c, x, l] of colocar(pisos[min(k, pisos.length - 1)])) if (c !== '.' && c !== '_') vanoAlto(c === 'R' ? 'V' : c === 'D' ? 'B' : c, x, l, F + k * h, F + (k + 1) * h - .35)
  return { F, H, P }
}

export function casaOe(g, detalle) {
  const { q, qh = 2, z } = g.p.oe
  if (q) {
    // Casa retirada: delante, la tapia con su portón y el patio.
    const f = g.p.oe.f?.split('/')[0], { W } = g
    tapiaOe({ ...g, p: { ...g.p, oe: { ...g.p.oe, n: qh * 2, m: g.p.oe.m === 'r' ? 'r' : 'g', f: f && /[PGD]/.test(f) ? f : '.'.repeat(max(1, round(W / 3))), d: q } } }, detalle)
    return casa(retirar(g, q), detalle)
  }
  if (z) {
    // Casa sobre la terraza de un muro de piedra, con baranda.
    const { W } = g, T = terreno(g)
    for (const [a0, a1] of tramos(W, 1.5)) {
      const y0 = min(T(a0), T(a1)) - .4, Y0 = T(a0) + z, Y1 = T(a1) + z
      if (!detalle) { caja(g, a0, a1, y0, min(Y0, Y1), -2.3, 0, mortero); g.quad([a0, min(Y0, Y1), 0], [a1, min(Y0, Y1), 0], [a1, Y1, 0], [a0, Y0, 0], mortero); g.quad([a0, Y0, .03], [a1, Y1, .03], [a1, Y1, -2.3], [a0, Y0, -2.3], 0xa79d8d) }
      else cantos(g, random(g.p.oe.s + round(a0 * 9)), a0, a1, y0 + .3, (Y0 + Y1) / 2 - .05, .012)
    }
    // Baranda amarilla en zigzag con postes azules: sigue la escalera.
    const paso = tramos(W, 1.7), alto = (k) => T(W * k / paso.length) + z
    for (const [k, [a0, a1]] of paso.entries()) {
      const cae = alto(k + 1) - alto(k), ini = alto(k) + (k % 2 ? cae * .35 : 0), fin = alto(k + 1) + ((k + 1) % 2 ? cae * .35 : 0), m = a0 + (a1 - a0) * .45, media = ini + (fin - ini) * .1
      if (!detalle) { quadTubo(g, a0, ini + 1, m, media + 1, -.12, 0xd2a233); quadTubo(g, m, media + 1, a1, fin + 1, -.12, 0xd2a233); continue }
      for (const y of [.3, .55, .78]) { quadTubo(g, a0, ini + y, m, media + y, -.12, 0xe0c878); quadTubo(g, m, media + y, a1, fin + y, -.12, 0xe0c878) }
      g.box(a0 + .04, ini + .5, -.12, .08, 1.05, .1, 0x3f7fb0)
    }
    return casa(retirar(g, 2, z), detalle)
  }
  casa(g, detalle)
}
function casa(g, detalle) {
  const { W, p } = g, o = { ...p.oe, color: p.color }, r = random(o.s), T = terreno(g)
  const caida = abs(T(0) - T(W)), partes = W > 7 && caida > 1.5 ? min(ceil(caida / 1.3), floor(W / 3.4)) : 1, pisos = patron(o, W, r)
  let cuerpos = []
  for (let k = 0; k < partes; k++) {
    const trozo = (l) => { const q = l.slice(floor(l.length * k / partes), floor(l.length * (k + 1) / partes)); return q.length ? q : [k % 2 ? 'R' : 'D'] }
    cuerpos.push(cuerpo(g, detalle, W * k / partes, W * (k + 1) / partes, o, pisos.map(trozo), r))
  }
  if (o.rotulo && detalle) { const { F } = cuerpos[0], b = min(W * .8, 2.4); o.rotulo === 'tigo' ? W > 6 && [.3, .74].forEach((f) => g.label('tigo', W * f, F + 1.75, .1, 1.7, .95, 0xf4f1e8)) : g.label(o.rotulo, W / 2, F + 2.42, .09, b, .34, 0xf4f1e8) }
}

// Tapias, muros y solares ──────────────────────────────────────────────
const suelos = [0xa8947a, 0x9e8a70, 0xb09c82]
const tramos = (W, paso) => { const n = max(1, round(W / paso)); return Array.from({ length: n }, (_, k) => [W * k / n, W * (k + 1) / n]) }

// Mampostería de piedra sin labrar: cantos menudos y desiguales, rojizos,
// sobre un mortero oscuro.
const piedras = [0x8d715b, 0x9c8067, 0xae9477, 0x7b6250, 0xbda488, 0x957660, 0xa58c74, 0x86705f]
const mortero = 0x7d6955
export const tonosPiedra = [0xa58a72, 0xa98f7c, 0x9c8672, 0xaf957c]
export function cantos(g, r, a0, a1, y0, y1, s) { piel(g, a0, a1, y0, y1, tonosPiedra[floor(r() * 4)], s, PIEDRA) }

export function tapiaOe(g, detalle) {
  const { W, p, mosaico } = g, o = p.oe, r = random(o.s), T = terreno(g), color = p.color, h = o.n ? o.n * .5 : 1.95 + .5 * r(), l = tramos(W, 2.7)
  const f = o.f ? [...o.f] : W > 2.6 && r() < .62 ? [r() < .6 && W > 3.6 ? 'P' : 'D'] : [], en = o.f ? 0 : floor(r() * l.length), tp = o.p ?? elige(r, metales)
  for (const [k, [a0, a1]] of l.entries()) {
    const t0 = min(T(a0), T(a1)), t1 = max(T(a0), T(a1)), y1 = (t0 + t1) / 2 + h, y0 = t0 - .4
    const c = o.f ? f[floor(k * f.length / l.length)] : k === en ? f[0] : undefined
    if (o.m === 'q') {
      // Calaminas clavadas de pie sobre un bastidor.
      const n = max(1, round((a1 - a0) / .9))
      for (let j = 0; j < n; j++) { const x0 = a0 + (a1 - a0) * j / n, x1 = a0 + (a1 - a0) * (j + 1) / n, q = tinte(elige(r, [0x9aa0a2, 0x8c8f8e, 0x8a6f5c, 0x7f8c99]), .9 + .2 * r()), z = r() * .14; if (!detalle) caja(g, x0, x1, y0, y1 - z, -.03, .02, q); else for (let x = x0 + .1; x < x1; x += .16) pano(g, x - .02, x + .02, y0 + .4, y1 - z, tinte(q, .78), .026) }
    } else if (!detalle) {
      caja(g, a0, a1, y0, y1, -.2, 0, color)
      if (o.m === 'l') { mosaico((a0 + a1) / 2, (t0 + y1) / 2, .012, a1 - a0, y1 - t0, gambote[o.s % 4], 'ladrillo', 2.1, 1.25); pano(g, a0, a0 + .24, t0, y1 + .1, hormigon, .024) }
      if (o.zoc) mosaico((a0 + a1) / 2, (y0 + t1 + .45) / 2, .014, a1 - a0, t1 + .45 - y0, tinte(o.zoc, 1.25), 'piedra', 2.2, 1.6)
      if (o.s % 3 && o.m !== 'a') caja(g, a0, a1, y1, y1 + .08, -.25, .05, tinte(color, .82))
      else if (o.m === 'a') caja(g, a0, a1, y1, y1 + .1, -.26, .07, 0x8a6f56)
    } else if (o.m === 'p') cantos(g, random(o.s), a0, a1, t0 - .1, y1, .012)
    else if (revoques[o.m]) piel(g, a0, a1, t0 - .1, y1, color, .01, revoques[o.m])
    else if (o.m === 'l') piel(g, a0 + .24, a1, t0 - .1, y1, cocidos[o.s % 4], .018, LADRILLO)
    if (detalle && o.zoc) piel(g, a0, a1, y0 + .2, t1 + .45, 0xb09a86, .022, PIEDRA)
    if (c && c !== '.') {
      const x = (a0 + a1) / 2, t = T(x) + .05
      if (c === 'P' || c === 'G') { if (!detalle) for (const s of [-1, 1]) caja(g, x + s * (a1 - a0) * .47 - .13, x + s * (a1 - a0) * .47 + .13, t0 - .2, max(y1, t + 2.5), -.22, .1, tinte(color, .9)); porton(g, detalle, x, t, (a1 - a0) * .86, 2.3, tp) }
      else if (c === 'D') { if (!detalle) caja(g, x - .68, x + .68, t, max(y1, t + 2.3), -.22, .05, tinte(color, .94)); puerta(g, detalle, x, t, .95, 2.05, tp) }
    }
  }
  if (!detalle && o.m !== 'q' && r() < .22) mata(g, false, W * (.2 + .6 * r()), T(W / 2, -1.6) + h * .5, -1.6, .8 + .4 * r(), 2.4 + r(), elige(r, [0x66763f, 0x6f7a45, 0x5d6e3d]))
}

export function muroOe(g, detalle) {
  const { W, p } = g, o = p.oe, r = random(o.s), T = terreno(g), tono = tonosPiedra[o.s % 4]
  for (const [k, [a0, a1]] of tramos(W, 3.2).entries()) {
    const m = (a0 + a1) / 2, y0 = min(T(a0), T(a1)) - .5, y1 = max(T(m) + (o.n || 1.1), T(m, -2.4) + .55), w = (a1 - a0) / 5
    if (!detalle) caja(g, a0, a1, y0, y1, -.42, 0, mortero)
    else {
      piel(g, a0, a1, y0 + .3, y1, tono, .012, PIEDRA)
      for (const [a, s] of [[a0, -1], [a1, 1]]) pielQuad(g, [a + s * .006, y0 + .3, s < 0 ? -.42 : 0], [a + s * .006, y0 + .3, s < 0 ? 0 : -.42], [a + s * .006, y1, s < 0 ? 0 : -.42], [a + s * .006, y1, s < 0 ? -.42 : 0], tono, PIEDRA)
    }
    // Coronación de cantos sueltos a distinta altura.
    for (let q = 0; q < 5; q++) {
      const alto = y1 + .02 + .16 * r(), x = a0 + w * q
      if (!detalle) { caja(g, x, x + w, y1 - .1, alto, -.44, .03, elige(r, piedras)); continue }
      r(); piel(g, x, x + w, y1 - .1, alto, tono, .036, PIEDRA)
      pielQuad(g, [x, alto + .006, .03], [x + w, alto + .006, .03], [x + w, alto + .006, -.44], [x, alto + .006, -.44], tono, PIEDRA)
    }
    if (detalle && k % 5 === 2) garabato(g, a0 + .3, a1 - .3, T(m) + 1, elige(random(o.s + k), [0x31343c, 0x7a3032, 0x2f4d7a]), .045)
  }
}

// Corte de roca al pie de la avenida, con arbustos en las repisas.
export function taludOe(g, detalle) {
  if (g.espia) return
  const { W, p, quad } = g, o = p.oe, r = random(o.s), T = terreno(g), alto = o.n || 2.5, roca = alto >= 3, n = max(2, round(W / (roca ? 1.15 : 1.7))), F = roca ? 6 : 4, cae = roca ? .15 : .42
  const P = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: F + 1 }, (_, j) => { const f = j / F, borde = i === 0 || i === n ? 0 : 1; return [W * i / n + borde * (r() - .5) * .7, f * alto * (.86 + .28 * r()), -.1 - f * alto * cae - (j ? borde * r() * (roca ? .5 : .55) : 0)] }))
  const q = P.map((l, i) => l.map(([a, y, d]) => [a, T(W * i / n) - .15 + y, d])), rocas = roca ? [0x96785c, 0x7d624b, 0xad8e6d, 0x6a5341, 0x8c7360, 0xb79a78] : [0x9a8265, 0x87715a, 0xab9070, 0x7a6752, 0xa28b71]
  const trasera = (a, y, e) => [a, min(max(T(a, e) + .1, y - .5), y + (a < .1 || a > W - .1 ? 0 : .8)), e]
  if (!detalle) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < F; j++) quad(q[i][j], q[i + 1][j], q[i + 1][j + 1], q[i][j + 1], elige(r, rocas))
      // Coronación hasta el terreno de detrás.
      const [a, y, d] = q[i][F], [A, Y, D] = q[i + 1][F], e = d - 2.6, E = D - 2.6
      quad(q[i][F], q[i + 1][F], trasera(A, Y, E), trasera(a, y, e), elige(r, suelos))
    }
    // El canto llega tan atrás como la repisa: si no, asoma en el aire.
    for (const i of [0, n]) for (let j = 0; j < F; j++) quad(q[i][j], q[i][j + 1], [q[i][j + 1][0], q[i][j + 1][1], q[i][F][2] - 2.6], [q[i][j][0], q[i][j][1], q[i][F][2] - 2.6], rocas[1])
  }
  else {
    // La misma peña partida en lajas menores, siempre por delante de la lisa.
    const S = isPhone() ? 1 : 3, tono = roca ? 0xa48a6e : 0xad9474
    const nudo = (i, j) => { const u = i / S, v = j / S, I = min(n - 1, floor(u)), J = min(F - 1, floor(v)), f = u - I, h = v - J, z = random(o.s * 131 + i * 977 + j * 7)
      const M = [0, 1, 2].map((k) => (q[I][J][k] * (1 - f) + q[I + 1][J][k] * f) * (1 - h) + (q[I][J + 1][k] * (1 - f) + q[I + 1][J + 1][k] * f) * h), libre = i && i < n * S ? 1 : 0
      return [M[0] + libre * (z() - .5) * .16, M[1] + (j ? (z() - .5) * .14 : 0), M[2] + .05 + (S > 1 ? z() * z() * .24 : 0)] }
    const R = Array.from({ length: n * S + 1 }, (_, i) => Array.from({ length: F * S + 1 }, (_, j) => nudo(i, j)))
    for (let i = 0; i < n * S; i++) for (let j = 0; j < F * S; j++) pielQuad(g, R[i][j], R[i + 1][j], R[i + 1][j + 1], R[i][j + 1], tinte(tono, .86 + .26 * r()), ROCA)
    for (let i = 0; i < n; i++) { const [a, y, d] = q[i][F], [A, Y, D] = q[i + 1][F]; pielQuad(g, [a, y, d + .1], [A, Y, D + .1], trasera(A, Y, D - 2.6), trasera(a, y, d - 2.6), elige(r, suelos), TIERRA, .05) }
    for (const i of [0, n]) for (let j = 0; j < F; j++) { const a = q[i][0][0] + (i ? .03 : -.03), e = q[i][F][2] - 2.6, y0 = q[i][j][1], y1 = q[i][j + 1][1]; pielQuad(g, [a, y0, q[i][j][2] + .05], [a, y1, q[i][j + 1][2] + .05], [a, y1, e], [a, y0, e], tono, ROCA) }
  }
  for (let k = 0, m = round(W / 2.4); k < m; k++) { const i = floor(r() * n), j = 1 + floor(r() * (F - .01)), [a, y, d] = q[i][j], radio = .26 + .2 * r(); r(); r(); if (!detalle) mataRoca(g, a, y, d + .08, radio, k) }
  // Al pie se junta la tierra que cae y crece la paja.
  if (!detalle) for (let k = 0, m = round(W / 1.1); k < m; k++) { const a = W * (k + .2 + .6 * r()) / m, i = min(n, round(a / W * n)); if (r() < .62) g.planta('mata', [[a, T(a) + .02, q[i][0][2] + .2]], .22 + .3 * r(), { paja: r() < .55 ? true : 'verde', hojas: 7 }) }
}

// Baranda metálica amarilla sobre el bordillo, abierta a la vista.
export function barandaOe(g, detalle) {
  const { W, box } = g, T = terreno(g), l = tramos(W, 2.2), c = 0xc9a23c
  for (const [a0, a1] of l) {
    const t = min(T(a0), T(a1))
    if (!detalle) { caja(g, a0, a1, t - .4, max(T(a0), T(a1)) + .22, -.3, -.02, 0xb1a897); for (const y of [.62, 1.02]) quadTubo(g, a0, T(a0) + y, a1, T(a1) + y, -.16, c) }
    else { box(a0 + .05, T(a0) + .62, -.16, .07, .95, .07, c) }
  }
}
const quadTubo = (g, a, y, b, Y, d, c) => { for (const [e, f] of [[-.03, 0], [0, .03]]) { g.quad([a, y - .03, d + f], [b, Y - .03, d + f], [b, Y + .03, d - e], [a, y + .03, d - e], c) } }

export function solarOe(g, detalle) {
  const { W, p } = g, o = p.oe, r = random(o.s), T = terreno(g), murete = r() < .55
  // Murete y bolos salen iguales en las dos pasadas: la cercana los viste de piedra.
  const bajos = murete ? tramos(W, 2.4).flatMap(([a0, a1]) => { if (r() >= .85) return []; const t = min(T(a0), T(a1)); return [[a0, a1, t - .3, t + .35 + .4 * r(), elige(r, [0x94866f, 0x877a66, 0xa09078])]] }) : []
  const bolos = Array.from({ length: min(14, round(W * .7)) }, () => { const a = W * r(), d = -.6 - 4.5 * r(), s = .2 + .5 * r(); return [a, T(a, d), d, s, elige(r, [0x93826b, 0x7f715f, 0xa3957e])] })
  if (!detalle) {
    for (const [a0, a1, y0, y1, c] of bajos) caja(g, a0, a1, y0, y1, -.4, 0, c)
    for (const [a, y, d, s, c] of bolos) g.box(a, y + s * .2, d, s, s * .6, s * .8, c)
  } else {
    for (const [a0, a1, y0, y1] of bajos) {
      const l = a0 - .02, m = a1 + .02, y = y1 + .02, C = 0x9c8f7c
      piel(g, l, m, y0, y, C, .02, PIEDRA)
      pielQuad(g, [l, y, .02], [m, y, .02], [m, y, -.42], [l, y, -.42], tinte(C, 1.1), PIEDRA)
      for (const q of [l, m]) pielQuad(g, [q, y0, .02], [q, y, .02], [q, y, -.42], [q, y0, -.42], C, PIEDRA)
    }
    // Cada bolo, un canto rodado de dos anillos por encima de su caja.
    for (const [a, y, d, s, c] of bolos) {
      const k = 7, n = Array.from({ length: k }, () => .8 + .4 * r()), en = (i, e, h) => { const t = 6.2832 * (i % k) / k; return [a + Math.cos(t) * s * e * n[i % k], y + s * h, d + Math.sin(t) * s * .85 * e * n[i % k]] }
      for (let i = 0; i < k; i++) for (const [e, h, E, H] of [[.72, -.1, .78, .24], [.78, .24, .4, .58], [.4, .58, 0, .64]]) pielQuad(g, en(i, e, h), en(i + 1, e, h), en(i + 1, E, H), en(i, E, H), c, ROCA)
    }
    // Tierra pisada con ripio sobre todo el fondo del lote.
    const L = g.w.limites ?? {}, { D, ci, cf } = planta(g, 0, W, min(L.fondo ?? 5, (L.manzana ?? 10) / 2)), m = max(1, round(W / 1.6)), n = max(1, round(D / 1.6)), tono = elige(r, suelos)
    const V = (i, j) => { const f = j / n, a = ci * f + (W - (ci + cf) * f) * i / m, d = -.04 - D * f; return [a, T(a, d) + .175, d] }
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) pielQuad(g, V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1), tono, TIERRA)
  }
  if (detalle) for (let k = 0, n = min(26, round(W * 1.6)); k < n; k++) {
    // Paja brava.
    const a = W * r(), d = -.5 - 5 * r(), t = T(a, d), h = .25 + .3 * r(), c = elige(r, [0xa79a5c, 0x8f8a52, 0xb6a768])
    for (let j = 0; j < 4; j++) { const e = (j - 1.5) * .13; g.quad([a + e * .3 - .02, t, d], [a + e * .3 + .02, t, d], [a + e * 1.6, t + h, d + .05 * j], [a + e * 1.6, t + h, d + .05 * j], c) }
  }
}

export function jardinOe(g, detalle) {
  const { W, p } = g, r = random(p.oe.s + 5), T = terreno(g)
  tapiaOe(g, detalle)
  for (let k = 0, n = max(1, min(5, round(W / 3.6))); k < n; k++) { const a = W * (k + .3 + .4 * r()) / n, d = -1.9 - 2.4 * r(); const q = [a, T(a, d) + .4, d, 1 + .5 * r(), 3 + 1.8 * r(), elige(r, [0x55703a, 0x66763f, 0x4e6638, 0x76824a])]; if (!detalle || k < 2) mata(g, detalle, ...q) }
}

// Naves, talleres y salones: testero ancho con portón y cubierta de chapa.
export function galponOe(g, detalle) {
  const { W, p, quad } = g, o = { ...p.oe, color: p.color }, r = random(o.s), T = terreno(g), P = planta(g, 0, W, o.d ?? 14), { D, ci, cf } = P
  const F = max(T(W / 2), max(T(0), T(W)) - .8) + .1, H = F + max(3.6, (o.n || 1) * 2.8 + .6), y0 = min(T(0), T(W), T(ci, -D), T(W - cf, -D)) - .5, c = o.techo, sube = min(1.9, W * .11), n = max(2, round(W / 4.6))
  if (!detalle) {
    const q = (a, d, A, E) => quad([a, y0, d], [A, y0, E], [A, H, E], [a, H, d], o.lateral)
    q(W, 0, W - cf, -D); q(W - cf, -D, ci, -D); q(ci, -D, 0, 0)
    for (const [a, d, A, E] of [[W, 0, W - cf, -D], [W - cf, -D, ci, -D], [ci, -D, 0, 0]]) {
      const l = g.plano(a, d, A, E), L = Math.hypot(A - a, E - d), v = round(L / 4.4)
      for (let k = 0; k < v; k++) for (let y = H - 1.3; y > max(T(a, d), T(A, E)) + 1.2; y -= 2.9) l.panel(L * (k + .5) / v, y, .03, 2, .95, 0xaeb8bc, 'cristal')
      if (H - max(T(a, d), T(A, E)) > 4.6) for (let k = 0; k <= v; k++) l.panel(.15 + (L - .3) * k / max(1, v), (y0 + H) / 2, .02, .28, H - y0, tinte(o.lateral, .9))
    }
    quad([0, y0, 0], [W, y0, 0], [W, H, 0], [0, H, 0], o.color)
    for (let k = 0; k <= n; k++) { const a = .15 + (W - .3) * k / n; caja(g, a - .15, a + .15, y0, H, 0, .1, tinte(o.color, .88)) }
    caja(g, 0, W, H - .22, H + .04, 0, .12, tinte(o.color, .82)); caja(g, 0, W, y0, F + .7, 0, .04, tinte(o.color, .75))
    if (ci + cf < .3) { quad([-.2, H, .3], [W / 2, H + sube, .3], [W / 2, H + sube, -D], [-.2, H, -D], c); quad([W / 2, H + sube, .3], [W + .2, H, .3], [W + .2, H, -D], [W / 2, H + sube, -D], tinte(c, .92)); for (const d of [0, -D]) quad([0, H, d], [W, H, d], [W / 2, H + sube, d], [W / 2, H + sube, d], o.color) }
    else quad([-.1, H, .3], [W + .1, H, .3], [W - cf, H + sube, -D], [ci, H + sube, -D], c)
  }
  const f = o.f ? [...o.f.split('/')[0]] : Array.from({ length: n }, (_, k) => (k === floor(n / 2) ? 'G' : r() < .8 ? 'V' : '.'))
  for (const [k, v] of f.entries()) {
    const x = W * (k + .5) / f.length, b = W / f.length, t = T(x) + .05
    if (v === 'G' || v === 'P') porton(g, detalle, x, t, min(3.8, b - .5), min(3.1, H - t - .5), o.p ?? elige(r, metales))
    else if (v === 'D') puerta(g, detalle, x, t, 1.1, 2.2, o.p ?? 0x5b4335)
    else if (v !== '.') ventana(g, detalle, x, H - 1.25, min(2.6, b - .8), 1.05, 0x6a6e6e, 'cristal', .05, 4)
  }
}

// Escalera de paso entre dos calles, entre muretes y con pasamanos.
export function escaleraOe(g, detalle) {
  const { W, p } = g, D = p.oe.d ?? 13, T = terreno(g), m = W / 2, e = .22
  const n = max(6, min(36, round(max(abs(T(m, -D) - T(m)) / .19, D / .8)))), c = [0xaaa498, 0x9f998e]
  if (!detalle) {
    for (let k = 0; k < n; k++) {
      const d0 = -D * k / n, d1 = -D * (k + 1) / n, y = max(T(m, d0), T(m, d1)) + .06
      caja(g, e, W - e, min(T(m, d0), T(m, d1)) - .3, y, d1, d0, c[k % 2])
    }
    for (const a of [e / 2, W - e / 2]) for (let k = 0; k < 6; k++) {
      const d0 = -D * k / 6, d1 = -D * (k + 1) / 6
      caja(g, a - e / 2, a + e / 2, min(T(a, d0), T(a, d1)) - .4, max(T(a, d0), T(a, d1)) + .55, d1, d0, 0xb4ad9f)
    }
  } else for (let k = 0; k <= 6; k++) {
    const d = -D * k / 6, y = T(e, d), q = -D * (k + 1) / 6, Y = T(e, q)
    g.box(e * 1.4, y + .75, d, .05, 1.1, .05, 0x5e6a72)
    if (k < 6) g.quad([e * 1.4, y + 1.24, d], [e * 1.4, Y + 1.24, q], [e * 1.4, Y + 1.3, q], [e * 1.4, y + 1.3, d], 0x5e6a72)
  }
}

// Canchas: malla sobre postes y piso verde o de tierra.
export function canchaOe(g, detalle) {
  const { W, p, box, panel } = g, o = p.oe, T = terreno(g), l = tramos(W, 3)
  for (const [a0, a1] of l) {
    const m = (a0 + a1) / 2, t = T(m)
    if (!detalle) { caja(g, a0, a1, min(T(a0), T(a1)) - .4, t + .55, -.2, 0, 0xb3a897); box(a0 + .06, t + 1.9, -.1, .08, 2.9, .08, 0x8d9494); caja(g, a0, a1, t + 3.28, t + 3.34, -.13, -.07, 0x8d9494) }
    else { for (let a = a0; a < a1; a += .3) g.line(a, t + .6, a + .3, t + 3.3, -.1, .012, 0xa9afae); for (let a = a0; a < a1; a += .3) g.line(a + .3, t + .6, a, t + 3.3, -.1, .012, 0xa9afae); panel(m, t + 1.9, -.1, a1 - a0, .02, 0x8d9494) }
  }
}

export const casas = { casaOe, tapiaOe, muroOe, solarOe, jardinOe, galponOe, canchaOe, taludOe, barandaOe, escaleraOe }
