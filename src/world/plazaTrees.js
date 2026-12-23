import * as T from 'three'
import { Arboleda } from './arboles/arboleda'
import { reparto } from './arboles/reparto'
import { sample } from './path'

export { Arboleda, reparto }
const { sin, cos, PI, min } = Math
const TAU = 2 * PI

// Árboles de las plazas: alcorque, sombra de contacto y pie. Las posiciones
// son estimaciones sobre las panorámicas; block registra la colisión.
export function plazaTrees(root, { box, beam }, block, shade) {
  const arboleda = new Arboleda()
  root.add(arboleda)
  function planter(x, z) {
    box(0x817766, x, 0.147, z, 1.18, 0.068, 1.18)
    for (const s of [-1, 1]) {
      box(0xbca990, x + s * 0.634, 0.232, z, 0.106, 0.19, 1.39)
      box(0xbca990, x, 0.232, z + s * 0.634, 1.17, 0.19, 0.11)
      for (let k = 0; k < 6; k++) {
        const a = -0.518 + k * 0.173,
          b = a + 0.173
        for (const swap of [true, false]) {
          const p = (v, h) => (swap ? [x + v, h, z + s * 0.519] : [x + s * 0.519, h, z + v])
          beam(0x37362c, p(a, 0.226), p((a + b) * 0.5, 0.596), 0.009)
          beam(0x37362c, p((a + b) * 0.5, 0.596), p(b, 0.226), 0.009)
        }
      }
    }
  }
  function tree(x, z, h, especie, edge = false, alza = 0) {
    block(x, z, edge ? 0.71 : min(0.317, h * 0.024) + 0.04)
    if (edge) planter(x, z)
    shade(x, z, 3.42, 3.42, 0.229)
    shade(x, z, 2.23, 2.23)
    arboleda.plantar(x, alza + (edge ? 0.17 : 0.09), z, h, especie)
  }
  function yucca(x, z, h) {
    arboleda.plantar(x, 0.08, z, h - 0.08, 'palmera')
    shade(x, z, 1.73, 1.79, 0.233)
  }
  return { tree, yucca, soltar: () => arboleda.soltar() }
}

// Tres árboles del Mercado Campero, con la copa por encima de los toldos. Los
// techos de los puestos son una sola lámina: cada pie sale por un hueco con
// reborde metálico y fondo en sombra.
export function marketTrees() {
  const root = new T.Group()
  const origin = sample(1571)
  root.name = 'Mercado Campero · arbolado'
  root.position.set(origin.x, 0, origin.z)
  const arboleda = new Arboleda()
  root.add(arboleda)
  const p = [], c = [], n = [], indices = [], tinte = new T.Color()
  for (const [m, d, h, roof] of [
    [1551, 8.04, 13.8, 4.08],
    [1590, 8.64, 11.85, 4.27],
    [1593, 7.64, 14.54, 4.24],
  ]) {
    const q = sample(m)
    const x = q.x - origin.x + d * cos(q.yaw), z = q.z - origin.z - d * sin(q.yaw)
    arboleda.plantar(x, 0.05, z, h, 'pinoAlto')
    let prev = -1
    for (const [radio, dy, tono] of [[0.645, -0.43, 0x433d37], [0.645, 0.115, 0xb9bdbe], [0.565, 0.144, 0xe9e8e4], [0.55, 0.063, 0x39352f], [0, 0.063, 0x201e1c]]) {
      const primero = p.length / 3
      tinte.set(tono)
      for (let k = 0; k <= 20; k++) {
        const a = (k * TAU) / 20
        p.push(x + cos(a) * radio, roof + dy, z + sin(a) * radio)
        n.push(...(dy <= 0 ? [cos(a), 0.12, sin(a)] : [0, 1, 0]))
        c.push(tinte.r, tinte.g, tinte.b)
        if (k && prev >= 0) indices.push(prev + k - 1, primero + k - 1, prev + k, prev + k, primero + k - 1, primero + k)
      }
      prev = primero
    }
  }
  const g = new T.BufferGeometry()
  for (const [clave, lista] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(clave, new T.Float32BufferAttribute(lista, 3))
  g.setIndex(indices)
  const huecos = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true }))
  huecos.receiveShadow = true
  root.add(huecos)
  root.userData.soltar = () => arboleda.soltar()
  return root
}
