import * as T from 'three'
import { bridgeConcrete } from './textures'
import { random } from './path'

// Metros a lo largo de la avenida desde la vía férrea. El tablero de ida
// arranca en Cochabamba. El de vuelta baja al este de la 6 de Agosto.
// Trazado según las aéreas de julio de 2025 y Bing. Cotas y apoyos estimados.
const x0 = -285.7, z0 = 1058.1, yaw = -0.247
const c = Math.cos(yaw), s = Math.sin(yaw)
const lados = [-1, 1], mitad = 2.22, alto = 7.85
const cemento = 0xb3b0a9, canto = 0xc7c4bc, sombra = 0x78766f
const negro = 0x292e35, amarillo = 0xf6b12c, blanco = 0xe3dfcb

function curva(x, a, b) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function eje(x, sentido) {
  if (x < 102) return sentido > 0
    ? 3.6 - 1.88 * curva(x, -22, 42)
    : -4.6 + 1.88 * curva(x, 18, 102)
  return -0.5 + 4.1 * curva(x, 102, 154) - 1.3 * curva(x, 164, 328)
    - 5.6 * curva(x, 330, 600) + sentido * mitad
}

// Acuerdos parabólicos para llegar a nivel tanto al pie como en la cresta.
function rasante(x, sentido) {
  const t = Math.min(1, (660 - x) / 86, sentido > 0 ? (x + 96) / 82 : (x - 18) / 84)
  const r = 0.15
  const y = t < r ? t * t / (2 * r) : t > 1 - r ? 1 - r - (1 - t) ** 2 / (2 * r) : t - r / 2
  return 0.015 + (alto - 0.015) * y / (1 - r)
}

export function muroCochabamba(x, z) {
  if (x < -385 || x > 362 || z < 1025 || z > 1235) return false
  const u = (x - x0) * c - (z - z0) * s
  const v = (x - x0) * s + (z - z0) * c
  if (u >= -96 && u <= -36) return Math.abs(v - eje(u, 1)) < mitad + 0.12
  if (u >= 18 && u <= 78) return Math.abs(v - eje(u, -1)) < mitad + 0.12
  return u >= 594 && u <= 660 && Math.abs(v - eje(u, 1) + mitad) < 2 * mitad + 0.12
}

const apoyos = [-17, 16, 44, 72, 100, 134, 165, 199, 245, 275, 305, 333, 363,
  393, 423, 450, 479, 508, 537, 566]
function pilas({ box, round, beam }, block, a, b, centro) {
  for (const u of apoyos) {
    if (u < a || u >= b) continue
    const x = u - centro
    for (const sentido of u < 100 ? [1] : lados) {
      const z = eje(u, sentido), y = rasante(u, sentido)
      block(x, z, 0.87)
      round(0x898780, x, 0.2, z, 0.93, 0.4, 0.88, 12)
      round(cemento, x, (y - 1.56) / 2, z, 0.78, y - 1.56, 0.84, 16)
      for (const h of [1.42, 3.12, 4.9]) round(0x928e87, x, h, z, 0.85, 0.034, 0.85, 16)
      round(cemento, x, y - 2.25, z, 0.83, 0.96, 1.25, 12)
      box(cemento, x, y - 1.82, z, 1.92, 0.72, 4.05)
      box(sombra, x, y - 1.47, z, 1.88, 0.09, 3.95)
      for (const d of lados) box(negro, x, y - 1.35, z + d * 1.09, 0.76, 0.22, 0.63)
    }
  }
  if (a !== 199) return
  // Arcos gemelos de Brasil, péndolas y travesaños sobre el cruce.
  const arco = (x) => alto + 0.35 + 8.5 * (1 - ((x - 222) / 23) ** 2)
  for (const d of lados) {
    const p = (x, h) => [x - centro, h, eje(x, d) + d * (mitad - 0.14)]
    for (let x = 199; x < 245; x += 2)
      beam(cemento, p(x, arco(x)), p(x + 2, arco(x + 2)), 0.52, 8)
    for (let x = 202; x < 245; x += 4)
      beam(0x817e75, p(x, alto + 0.7), p(x, arco(x)), 0.092)
  }
  for (let x = 210; x <= 234; x += 6)
    box(cemento, x - centro, arco(x), eje(x, 1) - mitad, 0.77, 0.68, 8.54)
}

// Todas las secciones comparten la misma textura y los mismos extremos.
function superficie(grupo, material, a, b, centro, detalle) {
  const posiciones = [], colores = [], indices = [], uv = []
  const color = new T.Color()
  function cara(tinte, p, q, r, t) {
    const i = posiciones.length / 3
    color.set(tinte)
    for (const [x, y, z] of [p, q, r, t]) {
      posiciones.push(x - centro, y, z)
      colores.push(color.r, color.g, color.b)
      uv.push((x + y * 0.22) / 3.4, (z + y * 0.87) / 3.4)
    }
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  for (const sentido of lados) {
    const inicio = sentido > 0 ? -96 : 18
    const estribo = sentido > 0 ? -36 : 78
    const p = (x, d, h = 0) => [x, rasante(x, sentido) + h, eje(x, sentido) + d]
    const banda = (tinte, x, fin, d, e, h, k = h) =>
      cara(tinte, p(x, d, h), p(x, e, k), p(fin, e, k), p(fin, d, h))
    const piso = (x, d, h) => [x, h, eje(x, sentido) + d]
    const r = random(1423 + a * 3 + sentido)
    for (let x = Math.max(a, inicio); x < b;) {
      const muro = x < estribo || x >= 594
      const fin = Math.min(b, x + (muro || x < 104 || x >= 574 ? 1 : 4))
      if (!detalle) {
        banda(0x77797a, x, fin, -mitad, mitad, 0)
        banda(sombra, x, fin, mitad, -mitad, -0.38)
        for (const d of lados) {
          const z = d * mitad
          banda(cemento, x, fin, z, z, -0.38, 0.96)
          banda(canto, x, fin, z, z - d * 0.23, 0.96)
          banda(cemento, x, fin, z - d * 0.23, z - d * 0.27, 0.96, 0.42)
          banda(amarillo, x, fin, z - d * 0.27, z - d * 0.46, 0.42, 0)
          banda(blanco, x, fin, z - d * 0.55, z - d * 0.64, 0.016)
          if (x < 102 || d === sentido) {
            banda(sombra, x, fin, z + d * 0.012, z + d * 0.012, -0.29, -0.15)
            banda(canto, x, fin, z + d * 0.02, z + d * 0.02, -0.15, -0.07)
          }
          if (muro) {
            if (x >= 594 && d !== sentido) continue
            const v = z - d * 0.13
            cara(cemento, piso(x, v, 0), piso(fin, v, 0), p(fin, v, -0.31), p(x, v, -0.31))
          } else {
            const v = d * 1.09
            banda(0x97938c, x, fin, v - 0.19, v - 0.19, -0.38, -1.15)
            banda(0x97938c, x, fin, v + 0.19, v + 0.19, -0.38, -1.15)
            banda(sombra, x, fin, v + 0.32, v - 0.32, -1.26)
            for (const j of lados)
              banda(cemento, x, fin, v + j * 0.19, v + j * 0.32, -1.15, -1.26)
          }
        }
      } else {
        for (const d of lados) {
          const z = d * mitad
          for (let t = x; t < fin; t += 0.5)
            banda(negro, t, t + 0.24, z - d * 0.28, z - d * 0.47, 0.42, 0.005)
          if (x >= 102 && d !== sentido) continue
          if (x % 4 === 0) {
            banda(sombra, x, x + 0.028, z + d * 0.01, z + d * 0.01, -0.33, 0.96)
            banda(0x646765, x, x + 0.028, z - d * 0.24, z - d * 0.28, 0.96, 0.43)
          }
          if (muro && rasante(x, sentido) > 0.8) {
            const pared = (u, y, extra = 0) => piso(u, z - d * (0.12 - extra), y)
            const y = rasante(x, sentido) - 0.31
            cara(0x827d72, pared(x, 0), pared(x + 1, 0), pared(x + 1, 0.22), pared(x, 0.22))
            if (x % 4 === 0)
              cara(sombra, pared(x, 0.22), pared(x + 0.04, 0.22), pared(x + 0.04, y), pared(x, y))
            if (r() < 0.46) {
              const w = 0.09 + r() * 0.34, h = y * (0.44 + r() * 0.44)
              cara(0x969287, pared(x, y), pared(x + w, y), pared(x + w * 0.64, h), pared(x + 0.05, h - 0.13))
            }
          }
        }
      }
      x = fin
    }
    if (!detalle) {
      for (const x of [estribo, 594]) if (x >= a && x < b) {
        const v = mitad - 0.13
        cara(sombra, piso(x, -v, 0), piso(x, v, 0), p(x, v, -0.35), p(x, -v, -0.35))
      }
      for (const x of [inicio, 660]) if (x === a || x === b) {
        for (const d of lados) {
          const v = (q, y, e = 0) => p(x + (x === inicio ? -e : e), d * (mitad - q), y)
          cara(negro, v(0, 0), v(0.46, 0), v(0.23, 0.96), v(0, 0.96))
          for (const y of [0.06, 0.39, 0.72])
            cara(amarillo, v(0, y, 0.01), v(0.24, y + 0.11, 0.01), v(0.23, y + 0.23, 0.01), v(0, y + 0.12, 0.01))
        }
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(posiciones, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colores, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(indices)
  g.computeVertexNormals()
  const mesh = new T.Mesh(g, material)
  mesh.castShadow = !detalle
  mesh.receiveShadow = true
  grupo.add(mesh)
}

export function puenteCochabamba(place) {
  let material
  const limites = [-96, -36, 18, 78, 102, 199, 245, 332, 422, 508, 594, 660]
  for (let i = 1; i < limites.length; i++) {
    const a = limites[i - 1], b = limites[i], centro = (a + b) / 2
    const origen = { x: x0 + c * centro, z: z0 - s * centro, yaw }
    for (const detalle of [false, true]) {
      const construir = (g, block) => {
        if (!detalle) pilas(g, block, a, b, centro)
      }
      const puente = place(origen, construir, detalle ? 115 : 338, false, (grupo) => {
        if (!material) {
          material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, map: bridgeConcrete() })
          material.color.setScalar(1.64)
        }
        superficie(grupo, material, a, b, centro, detalle)
      })
      puente.name = 'Paso a desnivel de la avenida del Ejército'
      puente.userData.viaduct = true
    }
  }
}
