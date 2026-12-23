import { isPhone } from '../gpuMemory'
import { CHAPA, Tinta, rojoMarcado } from '../materia'
import { medianeras } from '../medianeras'
import { swatches } from '../materialesCentro'
import { tinte } from '../mierPetotPiezas'
import { azarDe, mezcla } from './muros'

// Calamina de los techos de la zona este, plancha a plancha: unas brillan, otras
// están mates y alguna se ha oxidado. Sólo en el nivel cercano, sobre el faldón liso.
const tono = new Tinta(), oxido = 0x8a5638, alza = .022
// Un faldón: `en(s, t)` da el punto a s metros por el alero y t metros por la pendiente.
function planchas(g, r, en, L, largo, c, onda) {
  const { paint, pt } = g, [u0, u1, v0, v1] = swatches.metal, grande = isPhone()
  const n = Math.max(1, Math.round(L / (grande ? 1.7 : .84))), m = Math.max(1, Math.round(largo / (grande ? 4 : 1.9))), vano = onda ? .3 : .62
  for (let i = 0; i < n; i++) {
    const banda = .93 + r() * .12
    for (let j = 0; j < m; j++) {
      const k = r(), viejo = k < .16 ? .35 + r() * .4 : k < .4 ? .12 : 0, col = mezcla(tinte(c, Math.min(1, banda * (.84 + r() * .2))), oxido, viejo)
      const a = i * L / n, b = (i + 1) * L / n, p = j * largo / m, q = (j + 1) * largo / m, u = u0 + (u1 - u0) * r() * (1 - vano), w = u + (u1 - u0) * vano, z = paint.c?.length
      paint.quad(...[[a, p], [b, p], [b, q], [a, q]].map(([s, t]) => pt(...en(s, t, alza))), tono.set(CHAPA | col), u, w, v0 + (v1 - v0) * .22, v0 + (v1 - v0) * .86)
      // La plancha de arriba solapa a la de abajo: bajo el solape queda polvo y sombra.
      if (z == null) continue
      tono.set(CHAPA | tinte(mezcla(col, oxido, .14), .74))
      for (const h of [2, 3]) { paint.c[z + h * 3] = rojoMarcado(tono); paint.c[z + h * 3 + 1] = tono.g; paint.c[z + h * 3 + 2] = tono.b }
    }
  }
}
const punto = (A, B, C, D, L, largo) => (s, t, alza) => {
  const u = s / L, v = t / largo
  return A.map((_, i) => (A[i] * (1 - u) + B[i] * u) * (1 - v) + (D[i] * (1 - u) + C[i] * u) * v + (i === 1 ? alza : 0))
}
const lejos = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]))
// A y B son los extremos del alero; C y D, los de la cumbrera encima de B y de A.
function faldon(g, r, A, B, C, D, c, onda) {
  const L = lejos(A, B), largo = (lejos(A, D) + lejos(B, C)) / 2
  if (L > .6 && largo > .5) planchas(g, r, punto(A, B, C, D, L, largo), L, largo, c, onda)
}

// Las tres cubiertas de casas.js, con las mismas cotas que su faldón liso.
export function chapa(g, { sube, vuelo, color, fondo: hondo, tipo }) {
  if (!g.paint) return
  const { W, H, p } = g, m = g.w && !p.customBlock ? medianeras(g.w) : null
  const fondo = Math.min(hondo ?? p.fondo ?? Math.min(7.5, W * .8), m?.dz ?? Infinity), dr = -fondo / 2
  const k0 = m ? m.fin / m.dz : 0, k1 = m ? m.inicio / m.dz : 0
  faldon(g, azarDe(g, 3), [0, H - .03, vuelo], [W, H - .03, vuelo], [W + k1 * dr, H + sube, dr], [-k0 * dr, H + sube, dr], color ?? 0xb9b6ae, tipo === 'onda')
}
export function chapaAgua(g, sube, c, vuelo) {
  if (!g.paint || sube < .15) return
  const { W, H, p } = g, z = p.fondo ?? Math.min(7.5, W * .8)
  faldon(g, azarDe(g, 3), [-.05, H + .04, vuelo], [W + .05, H + .04, vuelo], [W + .05, H + sube, -z - .1], [-.05, H + sube, -z - .1], c)
}
export function chapaHastial(g, sube, c, vuelo, d) {
  if (!g.paint) return
  const { W, H, p } = g, z = p.fondo ?? Math.min(7.5, W * .8), y = H + sube + .06, m = W / 2, k = sube / m * vuelo * .6, r = azarDe(g, 3)
  for (const s of [-1, 1]) {
    const a = m + s * (m + vuelo * .6)
    faldon(g, r, [a, H - k, d + vuelo], [a, H - k, -z - .1], [m, y, -z - .1], [m, y, d + vuelo], s > 0 ? c : tinte(c, .92))
  }
}
