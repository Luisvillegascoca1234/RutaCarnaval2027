import { random } from '../path'
import { ACEITE, BREA, GRIETA, JUNTA, PARCHE, PARCHE_VIEJO, PIEL, SUMIDERO, TAPA, VALVULA } from './pintura'

const PI2 = Math.PI / 2

// Cuadra recta por el eje de la calzada, de (x, z) a (a, b): lo que piden las funciones de abajo.
export function tramo(x, z, a, b, semi, semilla = Math.abs(Math.round(x * 131 + z * 17))) {
  const L = Math.hypot(a - x, b - z), dx = (a - x) / L, dz = (b - z) / L
  return { L, semi, semilla, giro: Math.atan2(dx, dz), punto: (s, d) => [x + dx * s - dz * d, z + dz * s + dx * d] }
}

// Las huellas de una cuadra, cada una donde se hacen: la zanja del agua corre junto a un
// bordillo y de ella salen las acometidas a las casas; el asfalto se cuartea y se mancha
// donde frenan los minibuses; los sumideros están en las esquinas y las tapas en el eje.
//   punto(s, d): metros a lo largo y metros desde el eje de la calzada
//   semi: medio ancho de la calzada · giro: atan2(dx, dz) de la calle
//   obra: cuánto remiendo (0 recién asfaltada, 1 lo corriente, 2 mercado)
export function usoDeCalle(e, { punto, L, semi, giro, semilla, obra = 1, sumideros = true, asfalto = true }) {
  const r = random(semilla)
  const poner = (pieza, s, d, a, l, vuelta = 0, color = 0xffffff) => e.poner(pieza, ...punto(s, d), giro + vuelta, a, l, color)
  const lado = r() < 0.5 ? -1 : 1, doble = semi > 4.4
  if (L > 24) poner(TAPA, L * (0.42 + 0.2 * r()), (r() - 0.5) * 0.5, 1.02, 1.02, r() * 6)
  if (L > 40) poner(VALVULA, L * (0.2 + 0.5 * r()), -lado * (semi - 0.75), 0.3, 0.3, r() * 6)
  if (sumideros && L > 16) for (const s of [2.6, L - 2.6]) for (const k of [-1, 1]) if (r() < 0.7) poner(SUMIDERO, s, k * (semi - 0.24), 0.42, 0.84)
  if (!asfalto) return
  if (obra > 0 && L > 18) {
    // Junta de las dos pasadas de la asfaltadora, sellada a trechos.
    const eje = doble ? 0 : (r() - 0.5) * 0.3
    for (let s = r() * 8; s < L - 4; ) {
      const t = Math.min(L, s + 9 + 22 * r())
      e.cinta(BREA, punto(s, eje), punto(t, eje + (r() - 0.5) * 0.06), 0.2, 0xffffff, s)
      s = t + 5 + 26 * r()
    }
    const zanja = r() < 0.36 * obra, linea = lado * semi * (0.42 + 0.2 * r()), vieja = r() < 0.6 ? PARCHE_VIEJO : PARCHE
    if (zanja) {
      const a = L * 0.3 * r(), b = L * (0.7 + 0.3 * r()), n = Math.max(1, Math.round((b - a) / 2.6)), w = 0.62 + 0.2 * r()
      for (let k = 0; k < n; k++) poner(vieja, a + ((k + 0.5) * (b - a)) / n, linea, w, (b - a) / n + 0.03, k % 2 ? Math.PI : 0)
    }
    for (let s = 6 + 9 * r(); s < L - 5; s += (14 + 24 * r()) / obra) {
      const desde = zanja ? linea : 0, k = r() < 0.7 ? lado : -lado, hasta = k * (semi - 0.12), largo = Math.abs(hasta - desde)
      if (largo > 0.8) poner(r() < 0.4 ? PARCHE : PARCHE_VIEJO, s, (desde + hasta) / 2, 0.46 + 0.2 * r(), largo, PI2)
    }
    // Baches tapados en la huella de las ruedas.
    for (let s = 9 + 20 * r(); s < L - 8; s += (30 + 40 * r()) / obra)
      poner(r() < 0.5 ? PARCHE : PARCHE_VIEJO, s, (r() < 0.5 ? -1 : 1) * Math.min(semi - 1.1, 0.8 + r()), 0.9 + 0.9 * r(), 1.1 + 1.6 * r(), r() < 0.5 ? 0 : Math.PI)
    // Las grietas de frío cruzan la calzada de lado a lado.
    for (let s = 11 + 14 * r(); s < L - 6; s += 13 + 22 * r()) poner(GRIETA, s, (r() - 0.5) * semi * 0.5, semi * (1.1 + 0.7 * r()), 0.7, (r() - 0.5) * 0.3)
  }
  // Donde se frena y se espera.
  for (const s of L > 26 ? [5.5 + 3 * r(), L - 5.5 - 3 * r()] : [L / 2])
    for (const k of doble ? [-1, 1] : [0]) {
      poner(ACEITE, s, k * semi * 0.45 + (r() - 0.5) * 0.4, 1.1 + 0.8 * r(), 1.7 + 1.6 * r(), (r() - 0.5) * 0.4)
      if (obra && r() < 0.34 * obra) poner(PIEL, s + (r() - 0.5) * 3, k * semi * 0.45 + 0.8, 1.6 + r(), 1.9 + 1.4 * r(), r() * 6)
    }
}

// Juntas de una calzada de losa: transversales cada `paso` metros y una por el eje, o por
// los tercios si es ancha. Alguna losa rajada en diagonal.
export function losas(e, { punto, L, semi, giro, semilla, paso = 3.6 }) {
  const r = random(semilla), n = Math.max(1, Math.round(L / paso)), carriles = semi > 4.6 ? [-semi / 3, semi / 3] : [0]
  for (const d of carriles) e.cinta(JUNTA, punto(0, d), punto(L, d), 0.14)
  for (let k = 0; k <= n; k++) {
    const s = (k * L) / n
    e.cinta(JUNTA, punto(s, -semi), punto(s, semi), 0.14, 0xffffff, k * 1.7)
    if (k < n && r() < 0.16) e.poner(GRIETA, ...punto(s + paso / 2, (r() - 0.5) * semi), giro + 0.5 + r() * 2, paso * 1.05, 0.5)
  }
}

// Paso peatonal: n franjas entre bordillos y la raya donde paran los coches.
//   punto(s, d) como arriba; s: a qué altura de la cuadra; alto: a qué lado para el coche
export function pasoPeatonal(e, { punto, semi, giro, s, alto = 0, largo = 2.9, franja = 0.45, color = 0xe9e5da, semilla = 1 }) {
  const r = random(semilla * 7919 + 13), n = Math.max(3, Math.round((2 * semi - 0.5) / (franja * 1.95))), paso = (2 * semi - 0.5) / n
  for (let k = 0; k < n; k++) e.poner(Math.floor(r() * 4), ...punto(s, (k - (n - 1) / 2) * paso), giro, franja, largo, color)
  if (alto) for (const k of [-1, 1]) e.poner(Math.floor(r() * 4), ...punto(s + alto * (largo / 2 + 1.1), (k * semi) / 2), giro + PI2, 0.32, semi - 0.2, color)
}
