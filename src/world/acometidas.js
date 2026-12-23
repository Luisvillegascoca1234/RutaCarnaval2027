// Dónde se sujeta la acometida de una casa. El ancho medido de las calles
// desplaza los muros respecto del eje del mapa: se busca el predio real, y donde
// hay un patio, una reja o un muro bajo no llega ningún cable.
const LADO = 24, clave = (i, j) => i * 4096 + j

export function murosDe(lots) {
  const celdas = new Map()
  for (const w of lots) {
    const f = w.front, alto = f?.h ?? w.h
    if (!(alto > 4) || w.width < 1.2 || f && (f.customBlock || f.retiro || f.ochava)) continue
    const r = w.width / 2
    for (let i = Math.floor((w.x - r) / LADO); i <= Math.floor((w.x + r) / LADO); i++)
      for (let j = Math.floor((w.z - r) / LADO); j <= Math.floor((w.z + r) / LADO); j++) {
        const id = clave(i, j)
        if (!celdas.has(id)) celdas.set(id, [])
        celdas.get(id).push([w, alto])
      }
  }
  // Primer frente que corta la recta desde (x,z) en la dirección (nx,nz).
  function muro(x, z, nx, nz, hasta, y) {
    let cerca = hasta, punto = null
    const vistas = new Set()
    for (let q = 0; q <= hasta + 6; q += 6) {
      const id = clave(Math.floor((x + nx * q) / LADO), Math.floor((z + nz * q) / LADO))
      if (vistas.has(id)) continue
      vistas.add(id)
      for (const [w, alto] of celdas.get(id) || []) {
        // (v,-u) mira a la calle: el muro tiene que dar la cara al poste.
        const cara = w.v * nx - w.u * nz
        if (cara > -.94) continue
        const d = ((w.x - x) * w.v - (w.z - z) * w.u) / cara
        if (d < .2 || d >= cerca) continue
        const X = x + nx * d, Z = z + nz * d
        if (Math.abs((X - w.x) * w.u + (Z - w.z) * w.v) > w.width / 2 - .25) continue
        cerca = d
        punto = [X, Math.min(y, alto - .55), Z]
      }
    }
    return punto
  }
  return {
    bajadas(a, b, red) {
      const { t } = a, largo = b.s - a.s
      let cerca = null, enfrente = null
      for (const k of [.362, .5, .25, .65, .15]) {
        const [x, z] = t.punto(a.s + largo * k, .9)
        cerca = muro(x, z, -t.nx, -t.nz, 3.5 + (t.ensanche || 0), 3.516)
        if (cerca) break
      }
      if (red && t.principal) for (const s of [1.91, 4, 0, 6]) {
        const [x, z] = t.punto(a.s + s, 3)
        enfrente = muro(x, z, t.nx, t.nz, t.mitad * 2 + 4, 4.108)
        if (enfrente) break
      }
      return { cerca, enfrente }
    },
  }
}
