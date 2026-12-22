import { tinte } from '../piezasBolivarEste'
import { vias } from './trazado'

// Playa de vías de la estación, según el satélite de 2026: andén de 200 m,
// siete vías con vagones parados, la nave larga de calamina parda, los talleres
// azules de dos naves y el depósito de la vía de los fondos. e crece al este
// desde el borde del andén y s al sur desde su extremo norte.
const X = -492.91, Z = 1618.74, giro = .265, cg = Math.cos(giro), sg = Math.sin(giro)
const punto = (e, s) => [X + e * cg - s * sg, Z + e * sg + s * cg]
const borde = vias.map(([x, z]) => [(x - X) * cg + (z - Z) * sg, (z - Z) * cg - (x - X) * sg])
// Extensión de la playa a la altura s: cruces con el contorno.
const cruces = (s) => borde.flatMap(([a, b], i) => { const [c, d] = borde[(i + 1) % borde.length]; return b > s !== d > s ? [a + (c - a) * (s - b) / (d - b)] : [] }).sort((a, b) => a - b)

const oxido = [0x7a4f3a, 0x8a5a40, 0x6b4636, 0x94664a], crema = [0xc9c4b8, 0xb9b4a8, 0xd3cec2], mezcla = [0x7a4f3a, 0xa87840, 0x8f8f8a, 0x6b4636, 0xb08048]
// Vía: posición, tramo con vagones, colores y largo del vagón.
const filas = [[29, -58, 205, crema, 15], [35.6, -38, 222, oxido, 13.4], [42.8, -58, 198, mezcla, 13.4], [48, 40, 136, [0xa87840, 0xb08048, 0x8f6a44], 12.6], [63.8, -56, 66, mezcla, 13], [69.4, -74, 60, oxido, 11.4]]

function vagon({ caja }, e, s, L, k, i) {
  caja(e, .62, s, 2.2, .28, L - .5, 0x35302c)
  for (const q of [-1, 1]) caja(e, .4, s + q * (L / 2 - 2.6), 1.7, .5, 2.4, 0x2b2826)
  if (i % 6 === 4) { caja(e, 1.05, s, 2.7, .55, L - .7, k); return } // plataforma baja
  caja(e, 2.05, s, 2.75, 2.55, L - .7, k)
  caja(e, 3.4, s, 2.3, .2, L - .7, tinte(k, .82))
  caja(e, 1.95, s, 2.83, 2.2, 2.1, tinte(k, 1.14))
}

export function nave({ paño }, a, b, c, d, alero, cumbre, techo, muro) {
  const m = (a + b) / 2, n = Math.max(1, Math.round((d - c) / 12)), v = .5
  for (let i = 0; i < n; i++) {
    const p = c + (d - c) * i / n, q = c + (d - c) * (i + 1) / n, k = tinte(techo, [1, .93, 1.06, .97][i % 4])
    paño([a - v, alero - .15, p], [a - v, alero - .15, q], [m, cumbre, q], [m, cumbre, p], k)
    paño([b + v, alero - .15, q], [b + v, alero - .15, p], [m, cumbre, p], [m, cumbre, q], tinte(k, .92))
  }
  paño([a, 0, c], [a, 0, d], [a, alero, d], [a, alero, c], muro)
  paño([b, 0, d], [b, 0, c], [b, alero, c], [b, alero, d], muro)
  for (const [s, l, r] of [[d, a, b], [c, b, a]]) {
    paño([l, 0, s], [r, 0, s], [r, alero, s], [l, alero, s], tinte(muro, .95))
    paño([l, alero, s], [r, alero, s], [m, cumbre, s], [m, cumbre, s], tinte(muro, .95))
  }
}

export function playaVias(conjunto) {
  const paso = 58
  for (let s0 = -174; s0 < 230; s0 += paso) {
    const s1 = Math.min(s0 + paso, 232), m = (s0 + s1) / 2
    // Cada tramo nace en su propia celda.
    conjunto(...punto(30, m), giro, (_, arbol) => {
      if (s0 < -150) for (const [e, s, h] of [[4, -168, 9], [7, -158, 11], [3, -148, 10], [5, -136, 8]]) arbol(e - 30, s - m, h, 'copa')
      return (t) => {
        const { caja, tubo } = t, paño = (...p) => t.paño(...p.slice(0, 4).map(([e, y, s]) => [e - 30, y, s - m]), p[4])
        const u = { caja: (e, y, s, ...r) => caja(e - 30, y, s - m, ...r) }
        const suelo = (a, b, y, p, q, k) => paño([a, y, p], [a, y, q], [b, y, q], [b, y, p], k)
        for (let s = s0; s < s1; s += 14.5) {
          const q = Math.min(s1, s + 14.5), A = cruces(s + .01), B = cruces(q - .01)
          if (A.length > 1 && B.length > 1) paño([A[0], .19, s], [B[0], .19, q], [B.at(-1), .19, q], [A.at(-1), .19, s], [0xa58f70, 0x9f8a6c, 0xaa9474][Math.round((s + 174) / 14.5) % 3])
        }
        const en = (a, b) => [Math.max(a, s0), Math.min(b, s1)]
        // Andenes: el principal, de losas, y el bajo entre las dos primeras vías.
        let [p, q] = en(6, 205)
        if (q > p) { suelo(0, 9.4, .42, p, q, 0xc3b89f); u.caja(9.45, .3, (p + q) / 2, .3, .36, q - p, 0x8f8672); for (let s = Math.ceil(p / 7) * 7; s < q; s += 7) suelo(.2, 9.2, .435, s, s + .12, 0xa99e86) }
        ;[p, q] = en(4, 190)
        if (q > p) suelo(13.4, 17.4, .32, p, q, 0xb9ad94)
        // Vías: balasto y dos rieles.
        for (const [e, a, b] of [[11.4, -10, 215], [22.5, -120, 214], ...filas.map(([e, a, b]) => [e, a - 45, b + 14])]) {
          const [p, q] = en(a, b)
          if (q - p < 2) continue
          suelo(e - 1.5, e + 1.5, .235, p, q, 0x7d6c57)
          for (const r of [-.55, .55]) u.caja(e + r, .3, (p + q) / 2, .09, .13, q - p, 0x5b4c42)
        }
        for (const [e, a, b, tonos, L] of filas) for (let i = 0, s = a; s + L < b; s += L, i++) {
          const v = (i * 7 + Math.round(e)) % 11, c = s + L / 2
          if (c >= s0 && c < s1 && v !== 5) vagon(u, e, c, L, tonos[(i * 5 + v) % tonos.length], v)
        }
        // Faroles de brazo largo sobre el segundo andén.
        for (let s = 14; s < 190; s += 27.5) if (s >= s0 && s < s1) { tubo(15.2 - 30, 4, s - m, .1, 7.6, 0x6b6a64); u.caja(13.9, 7.7, s, 2.8, .1, .1, 0x6b6a64); u.caja(12.6, 7.62, s, .6, .14, .3, 0xd9d6cc) }
      }
    })
  }
  // Nave de carga de calamina parda, con portones a ambos lados.
  conjunto(...punto(79.5, -3), giro, () => (t) => {
    nave(t, -5.4, 5.4, -40.5, 40.5, 5.2, 7.6, 0x6b3f34, 0xb59a7c)
    for (let i = 0; i < 7; i++) for (const q of [-1, 1]) t.caja(q * 5.45, 1.7, -34.5 + i * 11.5, .12, 3.2, 3.6, i % 3 ? 0x5a463a : 0x3f3732)
    for (const q of [-1, 1]) t.caja(q * 6.6, .55, 0, 2.2, .7, 80, 0xa3967e)
  })
  // Talleres: dos naves azules juntas.
  conjunto(-396.7, 1741.4, .7205, () => (t) => {
    for (const q of [-1, 1]) nave(t, q * 5.6 - 5.6, q * 5.6 + 5.6, -31.5, 31.5, 7.6, 10.2, q > 0 ? 0x8393b0 : 0x7587a8, 0xb9ab90)
    for (const q of [-1, 1]) { t.caja(q * 5.6, 2.6, 31.55, 5, 5.2, .15, 0x4b4a48); for (let i = 0; i < 9; i++) t.caja(q * 11.25, 4.6, -27.5 + i * 6.9, .1, 1.8, 3, 0x55646c) }
  })
  // Depósito de la vía de los fondos y restos de material rodante.
  conjunto(-436, 1823.5, -.9045, () => (t) => {
    nave(t, -4, 4, -26, 26, 5, 6.8, 0x8f8d86, 0xa88f72)
    t.caja(0, 2, 26.05, 4, 4, .12, 0x453c36)
  })
  conjunto(-428, 1764, .72, () => (t) => { for (const [e, s, k] of [[0, 0, 0x6b4636], [0, -14, 0x8a4038]]) vagon(t, e, s, 11, k, 0) })
}
