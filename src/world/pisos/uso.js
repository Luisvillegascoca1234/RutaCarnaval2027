import { random } from '../path'
import { ACEITE, BREA, GRIETA, JUNTA, PARCHE, PARCHE_VIEJO, PIEL, RODADA, SUMIDERO, TAPA, VALVULA, tonoDeParche } from './pintura'
import { juntasDePanos, paralela, red } from './red'

const PI2 = Math.PI / 2

// Cuadra recta por el eje de la calzada, de (x, z) a (a, b): lo que piden las funciones de abajo.
export function tramo(x, z, a, b, semi, semilla = Math.abs(Math.round(x * 131 + z * 17))) {
  const L = Math.hypot(a - x, b - z), dx = (a - x) / L, dz = (b - z) / L
  return { L, semi, semilla, giro: Math.atan2(dx, dz), punto: (s, d) => [x + dx * s - dz * d, z + dz * s + dx * d] }
}

// Las huellas de una cuadra, cada una donde se hacen: la zanja del agua corre junto a un
// bordillo y de ella salen las acometidas a las casas; el asfalto se cuartea y se mancha
// donde frenan los minibuses; los sumideros están en las esquinas y las tapas en el eje.
// Cada calle tiene su historia: unas están enteras, otras selladas con brea y otras abiertas.
//   punto(s, d): metros a lo largo y metros desde el eje de la calzada
//   semi: medio ancho de la calzada · giro: atan2(dx, dz) de la calle
//   obra: cuánto remiendo (0 recién asfaltada, 1 lo corriente, 2 mercado)
export function usoDeCalle(e, { punto, L, semi, giro, semilla, obra = 1, sumideros = true, asfalto = true }) {
  const r = random(semilla)
  const poner = (pieza, s, d, a, l, vuelta = 0, color = 0xffffff, sesgo, trozo) => e.poner(pieza, ...punto(s, d), giro + vuelta, a, l, color, sesgo, trozo)
  const lado = r() < 0.5 ? -1 : 1, doble = semi > 4.4
  if (L > 24) poner(TAPA, L * (0.42 + 0.2 * r()), (r() - 0.5) * 0.5, 1.02, 1.02, r() * 6)
  if (L > 40) poner(VALVULA, L * (0.2 + 0.5 * r()), -lado * (semi - 0.75), 0.3, 0.3, r() * 6)
  if (sumideros && L > 16) for (const s of [2.6, L - 2.6]) for (const k of [-1, 1]) if (r() < 0.7) poner(SUMIDERO, s, k * (semi - 0.24), 0.42, 0.84)
  if (!asfalto) return
  const historia = r() / obra, edad = r(), corte = () => [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5]
  const parche = (s, d, a, l, vuelta = 0, sesgo = corte(), trozo) => poner(edad < 0.45 ? PARCHE : PARCHE_VIEJO, s, d, a, l, vuelta, tonoDeParche(Math.min(1, Math.max(0, edad + (r() - 0.5) * 0.3))), sesgo, trozo)
  if (obra > 0 && L > 18) {
    const zanja = historia < 0.24, selladas = historia > 0.5 && historia < 0.68, linea = lado * semi * (0.3 + 0.36 * r())
    if (zanja) {
      const a = L * 0.45 * r(), b = Math.min(L, a + L * (0.25 + 0.6 * r())), n = Math.max(1, Math.round((b - a) / 2.8)), w = 0.42 + 0.75 * r() ** 2, l = (b - a) / n
      const color = tonoDeParche(edad), pieza = edad < 0.45 ? PARCHE : PARCHE_VIEJO
      // Un solo relleno de punta a punta: sólo el primero y el último llevan corte.
      for (let k = 0; k < n; k++) poner(pieza, a + (k + 0.5) * l, linea, w, l, 0, color, [k ? 0 : (r() - 0.5) * w, k < n - 1 ? 0 : (r() - 0.5) * w], [k ? 0.12 : 0, k < n - 1 ? 0.88 : 1])
      // La cata donde se buscó el tubo.
      if (r() < 0.6) parche(r() < 0.5 ? a : b, linea, w + 0.4 + 0.5 * r(), 1 + 0.9 * r())
    }
    // Acometidas a las casas y baches tapados.
    if (historia < 0.5) {
      for (let s = 6 + 18 * r(); s < L - 5; s += (18 + 44 * r()) / obra) {
        const desde = zanja ? linea : lado * semi * (0.7 * r() - 0.2), hasta = (zanja || r() < 0.7 ? lado : -lado) * (semi - 0.12), largo = Math.abs(hasta - desde)
        if (largo > 0.8) parche(s, (desde + hasta) / 2, 0.38 + 0.4 * r(), largo, PI2)
      }
      for (let s = 9 + 40 * r(); s < L - 8; s += (34 + 60 * r()) / obra)
        parche(s, (r() < 0.5 ? -1 : 1) * Math.min(semi - 1.1, 0.8 + r()), 0.7 + 1.3 * r(), 0.9 + 2 * r(), (r() - 0.5) * 0.2)
    }
    // Las grietas de frío cruzan la calzada de lado a lado; en unas calles se sellaron con brea.
    for (let s = 11 + 24 * r(); s < L - 6; s += 13 + 26 * r()) {
      if (!selladas) poner(GRIETA, s, (r() - 0.5) * semi * 0.5, semi * (1.1 + 0.7 * r()), 0.7, (r() - 0.5) * 0.3)
      else e.cinta(BREA, punto(s, -semi + 0.2), punto(s + (r() - 0.5) * 3, semi * (0.2 + 0.75 * r())), 0.3, 0xffffff, s)
    }
    if (selladas) for (let s = L * 0.3 * r(); s < L * 0.7; s += 30 + 30 * r()) e.cinta(BREA, punto(s, (r() - 0.5) * 0.8), punto(Math.min(L, s + 8 + 16 * r()), (r() - 0.5) * 0.8), 0.3, 0xffffff, s)
  }
  // Donde se frena y se espera.
  for (const s of L > 26 ? [5.5 + 3 * r(), L - 5.5 - 3 * r()] : [L / 2])
    for (const k of doble ? [-1, 1] : [0]) {
      poner(ACEITE, s, k * semi * 0.45 + (r() - 0.5) * 0.4, 1.1 + 0.8 * r(), 1.7 + 1.6 * r(), (r() - 0.5) * 0.4)
      if (obra && r() < 0.34 * obra) poner(PIEL, s + (r() - 0.5) * 3, k * semi * 0.45 + 0.8, 1.6 + r(), 1.9 + 1.4 * r(), r() * 6)
    }
}

// Lo que dejan los coches en todos los cruces de la ciudad: goma en las frenadas y en los
// giros, y la junta donde el asfalto de una calle topa con el de otra.
export function usoDeCruces(e, esAsfalto) {
  const { arcos, nudos } = red(), r = random(5519)
  const goma = (linea, fuerza) => { for (const k of [-0.74, 0.74]) e.curva(RODADA, linea.map(([x, z], i) => {
    const [a, b] = linea[Math.max(0, i - 1)], [c, d] = linea[Math.min(linea.length - 1, i + 1)], L = Math.hypot(c - a, d - b) || 1
    return [x - ((d - b) / L) * k, z + ((c - a) / L) * k]
  }), 0.42 + 0.2 * fuerza, 0xffffff, r() * 6) }
  for (const { giros, brazos, x, z } of nudos) if (brazos.length > 2 && esAsfalto(x, z)) for (const g of giros || []) if (r() < 0.7) goma(g, r())
  for (const a of arcos) {
    if (a.corta || a.largo < 40) continue
    for (const fin of [0, 1]) for (const d of a.carriles) {
      if (r() > 0.4) continue
      const l = paralela(a, d), [q, p] = fin ? [l[l.length - 1], l[l.length - 2]] : l, L = Math.hypot(p[0] - q[0], p[1] - q[1]), k = (4 + 5 * r()) / L
      if (k < 1 && esAsfalto(...q)) goma([q, [q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k]], r())
    }
  }
  juntasDePanos((p, q) => { if (esAsfalto(...p) && esAsfalto(...q)) e.cinta(BREA, p, q, 0.26, 0xffffff, p[0]) })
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
  for (let k = 0; k < n; k++) e.poner(Math.floor(r() * 4), ...punto(s, (k - (n - 1) / 2) * paso), giro + (r() - 0.5) * 0.02, franja, largo * (0.96 + 0.05 * r()), color)
  if (alto) for (const k of [-1, 1]) e.poner(Math.floor(r() * 4), ...punto(s + alto * (largo / 2 + 1.1), (k * semi) / 2), giro + PI2, 0.32, semi - 0.2, color)
}
