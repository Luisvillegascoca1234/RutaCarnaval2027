import datos from './continuidad.json'

// El muro de una cuadra sigue en la siguiente. Las capas de anchos miden cada cuadra
// por su lado y dejaban la línea de fachada a saltos en los cruces: ésta, la última,
// corre muros y bordillos lo justo para que casen. La genera scripts/continuidad.mjs,
// con los quiebres comprobados de scripts/quiebres-*.txt; no se edita a mano.
// Vértice del contorno original → metros que se desplaza; ejes: nudo → sitio nuevo.
const capas = [new Map(Object.entries(datos.bordillos)), new Map(Object.entries(datos.muros))]
const clave = ([x, z]) => x + ',' + z

export const continuar = (ring, fuente, tipo) => {
  const capa = capas[tipo]
  if (!capa?.size || !fuente.some((v) => capa.has(clave(v)))) return ring
  return ring.map((p, i) => {
    const d = capa.get(clave(fuente[i]))
    return d ? [p[0] + d[0], p[1] + d[1]] : p
  })
}

export const descontinuar = (p, fuente, tipo) => {
  const d = capas[tipo].get(clave(fuente))
  return d ? [p[0] - d[0], p[1] - d[1]] : p
}

// Metros que se retira el muro a-b en la dirección n.
export const retiroContinuo = (a, b, nx, nz) => {
  const p = capas[1].get(clave(a)), q = capas[1].get(clave(b))
  return ((p ? p[0] * nx + p[1] * nz : 0) + (q ? q[0] * nx + q[1] * nz : 0)) / 2
}

const ejes = new Map(Object.entries(datos.ejes))
export const centrarContinuos = ([nombre, ancho, p]) => [nombre, ancho, p.map((v) => ejes.get(clave(v)) || v)]
