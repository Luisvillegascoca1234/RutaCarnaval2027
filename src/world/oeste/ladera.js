import * as T from 'three'
import { altitude } from '../grade'
import { caminosLadera } from './caminosLadera'
import { caserioOeste } from './caserio'
import { HORMIGON, PIEDRA, acabar } from './materia'

// Casas y caminos que se levantan sobre el cerro. Van en su misma malla y con su
// misma niebla: la de la ciudad se cierra a 225 m, y a esa distancia las casas
// quedaban grises sobre una roca que conserva el color. Se ve desde media ciudad:
// no lleva la textura de mampostería, y sus zócalos van con el grano calculado.
export function mallaLadera() {
  const p = [], c = [], tinte = new T.Color()
  const conjunto = (X, Z, giro, trazar) => trazar(() => {}, () => {})({
    paño: (a, b, q, d, color, clase = 0) => {
      tinte.set(color).multiplyScalar(.86)
      for (const [x, y, z] of [a, b, q, a, q, d]) { p.push(x + X, y - altitude(x + X, z + Z), z + Z); c.push(tinte.r * 255, tinte.g * 255, tinte.b * 255, clase === PIEDRA ? HORMIGON : clase) }
    },
  })
  caserioOeste(conjunto, true)
  caminosLadera(conjunto)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('color', new T.BufferAttribute(Uint8Array.from(c, Math.round), 4, true))
  g.computeVertexNormals()
  return new T.Mesh(g, acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { cota: true, piedra: false }))
}
