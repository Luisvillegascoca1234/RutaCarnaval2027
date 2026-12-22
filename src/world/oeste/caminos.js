import data from '../startBlocks'

// Caminos cerrados de la ladera: pasan por el cerro, sin manzanas al lado.
// Ancho y firme leídos en la imagen de satélite de 2026.
const tierra = { col: 0xb9a07b, talud: 0x94795a }, hormigon = { col: 0xb3ada1, talud: 0x8f8577, muro: true }
const asfalto = { col: 0x77736d, borde: 0xb1aa9d, talud: 0x8c8172, muro: true }, losa = { col: 0x9a9386, borde: 0xb7ae9e, talud: 0x8f8372, muro: true }
const vistos = {
  '-1926,882': [6.4, tierra], '-1466,372': [7, hormigon], '-1851,998': [4, tierra], '-1718,1488': [7, losa],
  'Av. Panamericana': [8.4, asfalto], 'Av. Panorámica': [7.6, losa], 'Av. del Minero': [7.6, losa], Baptista: [8, losa],
}
export const caminos = data.roads.flatMap(([nombre, tipo, q]) => {
  if (tipo < 5 || q.length < 2 || !q.some(([x, z]) => x < -1290 && z > 330 && z < 2000)) return []
  const [ancho, firme] = vistos[nombre] ?? vistos[q[0].slice(0, 2).map(Math.round).join()] ?? [4.6, tierra]
  // Un punto cada cuatro metros, con su tangente.
  const puntos = []
  for (let i = 1; i < q.length; i++) {
    const [a, b] = q[i - 1], [c, d] = q[i], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(l / 4))
    if (l < .05) continue
    for (let k = i > 1 ? 1 : 0; k <= n; k++) puntos.push([a + (c - a) * k / n, b + (d - b) * k / n])
  }
  return [{ nombre, ancho, firme, puntos }]
})
const celda = (x, z) => Math.floor(x / 24) * 4096 + Math.floor(z / 24)
let indice
// ¿Pisa alguno de esos caminos una pieza de radio r?
export function pisaCamino(x, z, r) {
  if (!indice) {
    indice = new Map()
    for (const { ancho, puntos } of caminos) for (const [a, b] of puntos) {
      const id = celda(a, b)
      if (!indice.has(id)) indice.set(id, [])
      indice.get(id).push([a, b, ancho / 2])
    }
  }
  for (const u of [-24, 0, 24]) for (const v of [-24, 0, 24])
    for (const [a, b, m] of indice.get(celda(x + u, z + v)) ?? []) if (Math.hypot(a - x, b - z) < m + r) return true
  return false
}
