import * as T from 'three'
import { altitude } from '../grade'
import { caminosLadera } from './caminosLadera'
import { caserioOeste } from './caserio'

// Casas y caminos que se levantan sobre el cerro. Van en su misma malla y con su
// misma niebla: la de la ciudad se cierra a 225 m, y a esa distancia las casas
// quedaban grises sobre una roca que conserva el color.
export function mallaLadera() {
  const p = [], c = [], tinte = new T.Color()
  const conjunto = (X, Z, giro, trazar) => trazar(() => {}, () => {})({
    paño: (a, b, q, d, color) => {
      tinte.set(color).multiplyScalar(.86)
      for (const [x, y, z] of [a, b, q, a, q, d]) { p.push(x + X, y - altitude(x + X, z + Z), z + Z); c.push(tinte.r, tinte.g, tinte.b) }
    },
  })
  caserioOeste(conjunto, true)
  caminosLadera(conjunto)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  g.computeVertexNormals()
  return new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
}
