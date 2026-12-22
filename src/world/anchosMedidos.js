import medidos from './anchosMedidos.json'

// Ancho real de las calles de toda la ciudad, medido cuadra por cuadra en las
// panorámicas (fuentes-anchos.md). Es la última corrección del trazado: se suma a
// las anteriores, antes de ensanchar esquinas y ochavas. La genera
// scripts/anchos.mjs a partir de scripts/anchos-medidas.txt; no se edita a mano.
// muros y bordillos: vértice en el contorno original → metros que se desplaza.
const capas = [new Map(Object.entries(medidos.bordillos)), new Map(Object.entries(medidos.muros))]
const clave = ([x, z]) => x + ',' + z

export const desplazar = (ring, fuente, tipo) => {
  const capa = capas[tipo]
  if (!capa?.size || !fuente.some((v) => capa.has(clave(v)))) return ring
  return ring.map((p, i) => {
    const d = capa.get(clave(fuente[i]))
    return d ? [p[0] + d[0], p[1] + d[1]] : p
  })
}

// Dónde estaba un vértice ya corregido antes de la medida.
export const sinMedir = (p, fuente, tipo) => {
  const d = capas[tipo].get(clave(fuente))
  return d ? [p[0] - d[0], p[1] - d[1]] : p
}

// Los predios con la distancia al eje escrita a mano la conservan si su muro no se mueve.
export const avanceDelMuro = (a, b, nx, nz) => {
  const p = capas[1].get(clave(a)), q = capas[1].get(clave(b))
  return ((p ? p[0] * nx + p[1] * nz : 0) + (q ? q[0] * nx + q[1] * nz : 0)) / 2
}

const ejes = new Map(Object.entries(medidos.ejes))
export const centrarMedidos = ([nombre, ancho, p]) => [nombre, ancho, p.map((v) => ejes.get(clave(v)) || v)]
