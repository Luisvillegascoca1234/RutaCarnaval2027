import data from './startBlocks'
import { enPlaya } from './playaEstacion'

// Los coches de las listas a mano se colocaron contra el bordillo que había
// entonces. Al corregir el ancho de una calle quedan con dos ruedas sobre la
// acera, así que los que la pisan de costado se arriman otra vez al bordillo
// real. Los de patios, garajes y playas están detrás de la línea de fachada, y
// los atravesados no son paralelos al borde: unos y otros se quedan como están.
const pisa = 0.12, separacion = 0.2, celda = 32, aceraMayor = 7.5
const clave = (i, j) => i * 4096 + j
const aristas = new Map()
for (const [tipo, anillo] of data.blocks) {
  if (tipo !== 0) continue
  let area = 0
  anillo.forEach(([x, z], i) => {
    const [a, b] = anillo[(i + 1) % anillo.length]
    area += x * b - a * z
  })
  const giro = area >= 0 ? 1 : -1
  anillo.forEach(([x, z], i) => {
    const [a, b] = anillo[(i + 1) % anillo.length]
    const L = Math.hypot(a - x, b - z)
    if (L < 3) return
    const ux = (a - x) / L, uz = (b - z) / L
    const e = { x, z, ux, uz, L, nx: uz * giro, nz: -ux * giro }
    for (let p = Math.floor((Math.min(x, a) - 6) / celda); p <= Math.floor((Math.max(x, a) + 6) / celda); p++)
      for (let q = Math.floor((Math.min(z, b) - 6) / celda); q <= Math.floor((Math.max(z, b) + 6) / celda); q++) {
        if (!aristas.has(clave(p, q))) aristas.set(clave(p, q), [])
        aristas.get(clave(p, q)).push(e)
      }
  })
}

const muros = data.blocks.filter(([tipo]) => tipo === 1).map(([, r]) => {
  const xs = r.map((p) => p[0]), zs = r.map((p) => p[1])
  return { r, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }
})
const trasFachada = (x, z) => muros.some(({ r, x0, x1, z0, z1 }) => {
  if (x < x0 || x > x1 || z < z0 || z > z1) return false
  let dentro = false
  r.forEach(([a, b], i) => {
    const [c, d] = r[(i + 1) % r.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) dentro = !dentro
  })
  return dentro
})

// Metros que el costado del coche entra en la acera de esa arista.
function entra(v, e) {
  const alineado = Math.abs(v.s * e.ux + v.c * e.uz)
  if (alineado < 0.966) return 0
  const t = (v.x - e.x) * e.ux + (v.z - e.z) * e.uz
  if (t < -v.l * 0.5 || t > e.L + v.l * 0.5) return 0
  const d = (v.x - e.x) * e.nx + (v.z - e.z) * e.nz
  const hondo = v.w - d
  if (hondo < v.w * 2) return hondo
  // Entero sobre la acera: el ensanche lo dejó entre el bordillo y la fachada.
  return hondo < aceraMayor && t > 0 && t < e.L && !trasFachada(v.x, v.z) ? hondo : 0
}

export function arrimarCoches(cars) {
  for (const v of cars) {
    if (enPlaya(v.x, v.z)) continue
    let peor = null, hondo = pisa
    for (const e of aristas.get(clave(Math.floor(v.x / celda), Math.floor(v.z / celda))) || []) {
      const h = entra(v, e)
      if (h > hondo) [peor, hondo] = [e, h]
    }
    if (!peor) continue
    v.x += peor.nx * (hondo + separacion)
    v.z += peor.nz * (hondo + separacion)
  }
}
