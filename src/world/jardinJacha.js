import * as T from 'three'
import { conMateria } from './materia'
import { surfaceFinish } from './patina'
import {
  CONTORNO_PLAZUELA,
  YAW_BORDE_ESTE,
  uBordeEste,
  bordilloYViaPlazuela,
  porticoJachaMasonry,
  porticoJachaCartel,
} from './plazuelaJacha'

const { PI, sin, cos, abs } = Math
// Cada rojo envejece a su manera; el remate es cemento y el blanco, hierro pintado.
const rojos = [0xb0594a, 0xa64e42, 0xb7654f, 0xa9543f],
  terracotta = rojos[0],
  remate = 0xbfb3a4,
  stone = 0xe4d9c2

// Mural curvo al norte de la pileta, abierto hacia el sur (theta ≈ π en CylinderGeometry).
const arc = { x: 4.5, z: -21.4, r: 6.2, start: 2.22, length: 1.88 }

// Pies de los arbolitos y cardones: ahí la hierba no cierra.
const CEPAS = [
  [-36.5, 0.81], [-19.5, 0.81], [-9.2, 0.81], [8.5, 0.8], [12.5, 0.8], [24, 0.72], [-13, 0.85],
].map(([v, d]) => [uBordeEste(v) - d, v, 0.8]).concat([[-3.35, -24, 0.8], [-3.35, -13, 0.8], [-3.4, 12.5, 0.8]])

function paint() {
  const el = document.createElement('canvas')
  el.width = 1024
  el.height = 512
  const c = el.getContext('2d')
  let seed = 28
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const ground = c.createLinearGradient(0, 0, 878, 290)
  ground.addColorStop(0, '#173339')
  ground.addColorStop(0.59, '#7a4735')
  ground.addColorStop(1, '#2e242b')
  c.fillStyle = ground
  c.fillRect(0, 0, 1024, 512)
  function shape(path, from, to, stroke = '#38262a', width = 3) {
    const p = new Path2D(path),
      g = c.createLinearGradient(0, 0, 0, 490)
    g.addColorStop(0, from)
    g.addColorStop(0.6, to)
    g.addColorStop(1, from)
    c.fillStyle = g
    c.fill(p)
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke(p)
  }
  function spot(x, y, w, h, lit, dark, angle = 0) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.scale(w, h)
    const g = c.createRadialGradient(-0.25, -0.3, 0.16, 0, 0, 1)
    g.addColorStop(0, lit)
    g.addColorStop(1, dark)
    c.fillStyle = g
    c.beginPath()
    c.arc(0, 0, 1, 0, 2 * PI)
    c.fill()
    c.restore()
  }
  // Interpretación pictórica original de la máscara y de la banda.
  for (let i = 0; i < 70; i++)
    spot(
      rand() * 1024,
      rand() * 500,
      10 + rand() * 68,
      50 + rand() * 124,
      ['#e6991f39', '#2351617d', '#f3ad373b'][i % 3],
      '#81222400',
      rand() * 3,
    )
  for (let j = 0; j < 3; j++) {
    c.save()
    c.translate(631 + j * 148, 66 + 48 * sin(j * 4))
    c.scale(0.8, 0.8)
    shape('M-37 470 Q-17 195 58 200 Q168 187 163 498 Z', '#dd7840', '#291e29')
    spot(64, 153, 54, 69, '#f9bf6c', '#31191b')
    shape('M-27 130 L14 72 Q34 4 110 45 L126 93 L161 113 Q87 158 -27 130', '#fbba4b', '#332121')
    for (let k = 0; k < 6; k++) spot(15 + 17 * k, 78, 12, 67, '#eeae4b', '#76311b', 0.45)
    spot(39, 163, 15, 6, '#121929', '#5e221e')
    shape('M54 185 L-51 235 L-85 199 L-50 328 L-39 267 L55 193', '#fff1ae', '#ac5e1a', '#d19a48')
    spot(-65, 264, 27, 71, '#2b171d', '#984724', -0.27)
    spot(20, 226, 18, 40, '#ec9c55', '#5d251a', -0.65)
    for (let k = 0; k < 4; k++) spot(59, 269 + 36 * k, 9, 10, '#fff6ad', '#bc7517')
    c.restore()
  }
  shape(
    'M326 342 Q145 464 79 428 Q-31 398 42 327 Q150 218 165 268 Q247 119 328 266 Z',
    '#9b2a14',
    '#edb733',
    '#ffeda8',
    9,
  )
  for (let i = 0; i < 6; i++) spot(76 + 35 * i, 367 - 18 * i, 25, 55, '#70210b', '#1c2320', 0.5)
  for (let i = 0; i < 7; i++)
    spot(209 + i * 53, 468 - 18 * sin(i), 43, 107, '#ffbd38', '#7b1816', 0.28)
  shape('M354 223 C326 75 112 202 50 25 C59 206 235 154 306 270 Z', '#e8b221', '#4d731e', '#87601f')
  shape('M407 222 Q519 212 577 66 Q603 193 471 269 Z', '#d49927', '#802722')
  for (let j = 0; j < 7; j++)
    spot(260 + j * 36, 203 + 30 * cos(j * 1.3), 29, 87, '#8bdbec', '#092c52', -0.7 + j * 0.19)
  spot(356, 307, 115, 104, '#ff5540', '#550e13')
  spot(378, 295, 86, 79, '#fff8ad', '#457d98')
  spot(394, 294, 47, 45, '#ffffdb', '#926616')
  spot(410, 297, 23, 30, '#161b17', '#331506')
  spot(419, 285, 7, 9, 'white', '#e6d0ac')
  shape('M407 332 L526 283 L475 344 L524 369 L410 375 Z', '#187997', '#97caba')
  shape('M300 379 Q357 435 469 378 L491 413 Q382 476 300 379', '#4e151d', '#22111d')
  for (let i = 0; i < 8; i++) {
    const x = 333 + 18 * i,
      y = 401 + 11 * sin(i * 0.6)
    shape('M' + x + ' ' + y + ' l 16 1 -6 24 Z', '#ffe196', '#eee2c4')
  }
  for (let i = 0; i < 43000; i++) {
    c.fillStyle = i % 2 ? '#fff4d326' : '#1d1f1c33'
    c.fillRect(rand() * 1024, rand() * 512, rand() * 3, 1 + rand() * 2)
  }
  return el
}

export function muralJacha(parent) {
  const { x, z, r, start, length } = arc
  const floor = document.createElement('canvas')
  floor.width = floor.height = 768
  const g = floor.getContext('2d')
  g.fillStyle = '#998472'
  g.fillRect(0, 0, 768, 768)
  for (let i = -1; i < 17; i++)
    for (let j = -1; j < 18; j++) {
      const px = i * 48 + (j % 2 ? 24 : 0),
        py = j * 48
      const v = Math.round(193 + 6 * sin(i * 223 + j * 207.1))
      g.fillStyle = 'rgb(' + v + ',' + (v - 12) + ',' + (v - 21) + ')'
      g.beginPath()
      for (const [u, w] of [
        [-23, -14],
        [-13, -24],
        [13, -24],
        [23, -14],
        [23, 14],
        [13, 24],
        [-13, 24],
        [-23, 14],
      ])
        g.lineTo(px + u, py + w)
      g.fill()
      g.strokeStyle = '#efe3cda6'
      g.lineWidth = 0.84
      g.stroke()
      g.fillStyle = '#c1a397'
      g.fillRect(px + 22, py - 3, 3, 6)
    }
  for (let i = 0; i < 28000; i++) {
    g.fillStyle = i % 2 ? '#45363522' : '#f8e4c72a'
    g.fillRect((i * 587.23) % 768, 384 + 384 * sin(i * 64.925), 2.4, 1.53)
  }
  const tiles = new T.CanvasTexture(floor)
  tiles.colorSpace = T.SRGBColorSpace
  tiles.anisotropy = 4
  tiles.wrapS = tiles.wrapT = T.RepeatWrapping

  // Losa adoquinada de la plazuela elevada sobre su bordillo (y = 0,145 m).
  const geo = new T.BufferGeometry()
  const points = CONTORNO_PLAZUELA
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      points.flatMap(([px, pz]) => [px, 0.145, pz]),
      3,
    ),
  )
  geo.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      points.flatMap(([px, pz]) => [px / 6, pz / 6]),
      2,
    ),
  )
  geo.setIndex([0, 2, 1, 0, 3, 2, 0, 4, 3, 0, 5, 4, 0, 6, 5])
  geo.computeVertexNormals()
  const terrace = new T.Mesh(geo, new T.MeshLambertMaterial({ map: tiles }))
  terrace.receiveShadow = true
  parent.add(terrace)

  // Mural curvo pintado en cara exterior (norte/oeste) e interior (hacia la pileta)
  // reutilizando la misma textura.
  const map = new T.CanvasTexture(paint())
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const muralMat = new T.MeshLambertMaterial({ map, side: T.DoubleSide })
  const meshOut = new T.Mesh(
    new T.CylinderGeometry(r + 0.16, r + 0.16, 4.1, 40, 1, true, start, length),
    muralMat,
  )
  meshOut.position.set(x, 2.38, z)
  meshOut.receiveShadow = true
  parent.add(meshOut)

  const meshIn = new T.Mesh(
    new T.CylinderGeometry(r - 0.16, r - 0.16, 4.1, 40, 1, true, start, length),
    muralMat,
  )
  meshIn.position.set(x, 2.38, z)
  meshIn.receiveShadow = true
  parent.add(meshIn)

  const disposePortico = porticoJachaCartel(parent)

  return () => {
    disposePortico()
    parent.remove(terrace)
    geo.dispose()
    terrace.material.dispose()
    tiles.dispose()
    parent.remove(meshOut)
    meshOut.geometry.dispose()
    parent.remove(meshIn)
    meshIn.geometry.dispose()
    muralMat.dispose()
    map.dispose()
  }
}

export function jardin(b, block, lamp) {
  const { box, orb, beam, round, verde } = b
  const { x, z, r, start, length } = arc
  const y0 = 0.14

  // Bordillo perimetral de la plazuela y cordón raso junto a la vía férrea.
  bordilloYViaPlazuela(b)
  // Pórtico metálico de señalización sobre la calzada este.
  porticoJachaMasonry(b, block)

  // Cuerpo sólido y coronación del mural curvo + arriate en su base exterior.
  for (let i = 0; i < 20; i++) {
    const a = start + (length * (i + 0.5)) / 20
    const band = (d, y, w, h, color) =>
      box(color, x + d * sin(a), y, z + d * cos(a), (d * length) / 20 + 0.04, h, w, 0, a)
    band(r, 2.38, 0.28, 4.14, 0x564948)
    band(r, 4.5, 0.36, 0.1, remate)
    band(r, 0.25, 0.42, 0.28, terracotta)
    band(r + 1.25, y0 + 0.2, 0.18, 0.36, terracotta)
    band(r + 1.25, y0 + 0.4, 0.24, 0.06, remate)
    for (let j = 0; j < 2; j++) {
      const u = a + ((j - 0.5) * length) / 40
      const p = (f, y) => [
        x + (r + 1.24) * sin(u + f * 0.028),
        y,
        z + (r + 1.24) * cos(u + f * 0.028),
      ]
      beam(stone, p(-0.5, y0 + 0.4), p(-0.5, y0 + 0.84), 0.014, 4)
      beam(stone, p(-0.5, y0 + 0.84), p(0, y0 + 0.94), 0.014, 4)
      beam(stone, p(0, y0 + 0.94), p(0.5, y0 + 0.84), 0.014, 4)
    }
    if (i % 2 === 0) block(x + (r + 0.55) * sin(a), z + (r + 0.55) * cos(a), 0.95)
  }

  // Arriate al pie del mural, con matas sueltas contra el muro.
  const pie = (d) => Array.from({ length: 13 }, (_, i) => start + (length * i) / 12).map((a) => [x + d * sin(a), y0 + 0.32, z + d * cos(a)])
  verde.lecho(pie(r + 0.16), pie(r + 1.17), { desgaste: 0.42, seco: 0.5, maleza: 0.05 })
  for (let i = 0; i < 9; i++) {
    const a = start + length * (0.07 + i * 0.108 + 0.03 * sin(i * 5.1)), d = r + 0.5 + 0.16 * sin(i * 3.7)
    if (i % 3 === 1) verde.flores(x + d * sin(a), y0 + 0.33, z + d * cos(a), 0.36, 0.42, i % 2 ? 0xd9b23f : 0xc4584f)
    else verde.vaso(x + d * sin(a), y0 + 0.31, z + d * cos(a), 0.7 + 0.35 * abs(sin(i * 2.3)))
  }

  // Pileta circular y pirámide truncada frente al mural curvo.
  const fx = 4.4,
    fz = -19.8
  block(fx, fz, 3.85)
  for (const [radius, h, y, col] of [
    [3.85, 0.36, y0 + 0.18, terracotta],
    [3.88, 0.07, y0 + 0.4, remate],
    [3.64, 0.06, y0 + 0.43, 0x437788],
    [1.52, 0.44, y0 + 0.64, terracotta],
    [1.55, 0.11, y0 + 0.9, remate],
  ])
    round(col, fx, y, fz, radius, h, radius, 40)
  for (let i = 0; i < 56; i++) {
    const a = (i * PI) / 28
    const p = (u, y) => [fx + 3.74 * sin(u), y, fz + 3.74 * cos(u)]
    beam(stone, p(a, y0 + 0.42), p(a, y0 + 0.84), 0.016, 4)
    beam(stone, p(a, y0 + 0.84), p(a + 0.056, y0 + 0.95), 0.016, 4)
    beam(stone, p(a + 0.056, y0 + 0.95), p(a + 0.112, y0 + 0.84), 0.016, 4)
    if (i % 14 === 0) {
      box(0x6899ab, fx + sin(a) * 1.98, y0 + 0.7, fz + cos(a) * 1.98, 1.5, 0.1, 1.86, 0.2, a)
      for (const s of [-1, 1])
        box(
          stone,
          fx + sin(a) * 1.98 + s * 0.74 * cos(a),
          y0 + 0.77,
          fz + cos(a) * 1.98 - s * 0.74 * sin(a),
          0.11,
          0.21,
          1.88,
          0.2,
          a,
        )
    }
  }
  round(terracotta, fx, y0 + 1.94, fz, 1.48, 2.1, 0.76, 4, PI / 4)
  for (const s of [-1, 1]) {
    box(stone, fx + s * 0.82, y0 + 1.98, fz, 0.08, 1.48, 0.94, 0, 0, s * 0.24)
    box(0x947543, fx + s * 0.86, y0 + 1.98, fz, 0.09, 1.3, 0.76, 0, 0, s * 0.24)
  }
  round(remate, fx, y0 + 3.04, fz, 0.82, 0.1, 0.8, 4, PI / 4)

  // Jardineras de murete rojo con remate claro y reja blanca de arcos.
  let tramos = 0
  function strip(cx, cz, len, yaw, width = 1.32) {
    const p = (u, y, d = 0) => [
      cx + sin(yaw) * u + cos(yaw) * d,
      y,
      cz + cos(yaw) * u - sin(yaw) * d,
    ]
    box(rojos[tramos++ % 4], cx, y0 + 0.2, cz, width, 0.38, len, 0, yaw)
    box(remate, cx, y0 + 0.41, cz, width + 0.08, 0.065, len + 0.08, 0, yaw)
    // Cada jardinera lleva su riego: unas verdes, otras peladas.
    const riego = abs(sin(cx * 3.1 + cz * 1.7)), orilla = (d) => [-0.5, -0.17, 0.17, 0.5].map((k) => p(k * (len - 0.1), y0 + 0.46, d * (width / 2 - 0.07)))
    verde.lecho(orilla(-1), orilla(1), { desgaste: 0.16 + 0.3 * riego, seco: 0.25 + 0.5 * abs(sin(cz * 0.9)), troncos: CEPAS })
    const n = Math.max(4, Math.round(len / 0.42))
    const half = width * 0.44
    for (let i = 0; i < n; i++) {
      const u = len * (i / n - 0.5),
        w = len / n
      for (const side of [-half, half]) {
        beam(stone, p(u, y0 + 0.42, side), p(u, y0 + 0.82, side), 0.013, 4)
        beam(stone, p(u, y0 + 0.82, side), p(u + w * 0.5, y0 + 0.94, side), 0.012, 4)
        beam(stone, p(u + w * 0.5, y0 + 0.94, side), p(u + w, y0 + 0.82, side), 0.012, 4)
      }
      if (i % 3 === 0) {
        const [bx, , bz] = p(u, 0.5)
        block(bx, bz, width * 0.52)
      }
    }
  }

  // Borde este junto a la vía férrea (de norte a sur, dejando paso frente a la estatua).
  for (const [vA, vB, w] of [
    [-42.2, -29.0, 1.34],
    [-25.0, -6.5, 1.34],
    [3.5, 16.5, 1.24],
    [18.2, 30.8, 1.06],
  ]) {
    const vm = (vA + vB) * 0.5
    const um = uBordeEste(vm) - w * 0.52 - 0.14
    const len = Math.hypot(uBordeEste(vB) - uBordeEste(vA), vB - vA)
    strip(um, vm, len, YAW_BORDE_ESTE, w)
  }

  // Borde oeste retranqueado ~2,0 m desde el bordillo para dejar vereda peatonal (u = -6..-4,1).
  for (const [vA, vB, uC, w] of [
    [-46.2, -33.5, -3.35, 1.32],
    [-29.5, -8.5, -3.35, 1.32],
    [6.5, 18.0, -3.4, 1.2],
    [19.5, 30.8, -3.85, 1.0],
  ]) {
    const vm = (vA + vB) * 0.5
    strip(uC, vm, vB - vA, 0, w)
  }

  // Remate norte paralelo a Villarroel, flanqueando el acceso del extremo norte.
  strip(8.8, -45.4, 8.2, 1.38, 1.3)
  strip(-0.8, -47.4, 6.4, 1.38, 1.3)

  // Placa conmemorativa triangular en la punta sur de la plazuela (frente a Aroma).
  const px = -4.1,
    pz = 33.4
  box(terracotta, px, y0 + 0.32, pz, 1.45, 0.64, 1.08)
  box(remate, px, y0 + 0.68, pz, 1.56, 0.08, 1.18)
  box(remate, px, y0 + 0.86, pz - 0.08, 1.22, 0.44, 0.86, 0.34, 0)
  box(0x3a322c, px, y0 + 0.9, pz + 0.24, 0.88, 0.32, 0.08, 0.34, 0)
  block(px, pz, 0.85)

  // Cactus columnares andinos (cardones) en las jardineras sur y este.
  for (const [cx, cz, h, ang] of [
    [uBordeEste(12.5) - 0.8, 12.5, 2.55, 0.4],
    [uBordeEste(24.0) - 0.72, 24.0, 2.25, -0.5],
    [uBordeEste(-13.0) - 0.85, -13.0, 2.35, 0.9],
  ]) {
    verde.cactus(cx, y0 + 0.42, cz, h, { giro: ang, radio: 0.12 })
  }

  // Setos recortados bajos en el sector norte junto al mural: paños de tijera
  // de largo y altura desiguales, con algún hueco.
  for (const [a, d, len, angle] of [
    [9.4, -45.2, 6.0, 1.38],
    [-0.5, -47.2, 4.6, 1.38],
    [13.2, -35.5, 6.2, YAW_BORDE_ESTE],
    [-3.35, -39.5, 6.0, 0],
  ]) {
    for (let u = -len / 2, i = 0; u < len / 2 - 0.5; i++) {
      const l = Math.min(1.15 + 0.7 * abs(sin(i * 2.7 + a)), len / 2 - u), h = 0.82 + 0.2 * sin(i * 4.1 + d)
      const q = (t) => [a + sin(angle) * t, y0 + 0.44, d + cos(angle) * t]
      verde.seto(q(u), q(u + l), 0.74 + 0.08 * sin(i * 3.3), h, { especie: 'ligustro' })
      u += l + (i % 3 === 1 ? 0.34 : -0.05)
    }
  }

  // Bancos de madera y hierro mirando al patio adoquinado.
  for (const [u, v, rot] of [
    [6.4, -14.0, 0],
    [-1.2, -16.5, PI],
    [-1.4, -27.5, PI],
    [4.4, -9.5, PI / 2],
    [-1.6, 12.0, PI],
  ]) {
    const cs = cos(rot),
      sn = sin(rot)
    const pt = (a, b) => [u + a * cs + b * sn, v - a * sn + b * cs]
    for (let i = 0; i < 5; i++) {
      const [bx, bz] = pt(-0.18 + 0.09 * i, 0)
      box(0xab7145, bx, y0 + 0.54, bz, 0.07, 0.06, 2.0, 0, rot)
    }
    for (let i = 0; i < 3; i++) {
      const [bx, bz] = pt(-0.24 - i * 0.025, 0)
      box(0xac7040, bx, y0 + 0.72 + 0.1 * i, bz, 0.06, 0.08, 1.98, 0, rot)
    }
    for (const s of [-1, 1]) {
      const [lx, lz] = pt(0, s * 0.84)
      box(0x403830, lx, y0 + 0.3, lz, 0.44, 0.56, 0.06, 0, rot)
      block(lx, lz, 0.42)
    }
  }

  // Pequeños árboles ornamentales podados dentro de las jardineras.
  for (const [u, v] of [
    [uBordeEste(-36.5) - 0.81, -36.5],
    [uBordeEste(-19.5) - 0.81, -19.5],
    [uBordeEste(-9.2) - 0.81, -9.2],
    [-3.35, -24.0],
    [-3.35, -13.0],
    [uBordeEste(8.5) - 0.8, 8.5],
    [-3.4, 12.5],
  ]) {
    round(0x624837, u, y0 + 1.35, v, 0.14, 2.35, 0.06)
    for (let k = 0; k < 22; k++) {
      const ang = k * 2.4,
        y = y0 + 1.48 + 0.065 * k
      const dx = sin(ang),
        dz = cos(ang)
      beam(0x755335, [u, y - 0.85, v], [u + 0.72 * dx, y, v + 0.72 * dz], 0.03, 4)
      orb(
        [0x6e8048, 0x7f8852, 0x8d9b62][k % 3],
        u + 0.62 * dx,
        y,
        v + 0.62 * dz,
        0.32,
        0.46,
        0.32,
        0.38,
        ang,
        0.12,
      )
    }
    block(u, v, 0.26)
  }

  // Faroles de globo blanco a lo largo de la vereda oeste y las jardineras este.
  for (const [lx, lz] of [
    [-4.35, -40.0],
    [-4.35, -20.0],
    [-4.35, -2.5],
    [-4.35, 14.0],
    [-4.45, 28.0],
    [uBordeEste(-32.0) - 0.81, -32.0],
    [uBordeEste(-10.0) - 0.81, -10.0],
    [uBordeEste(10.0) - 0.8, 10.0],
    [uBordeEste(25.0) - 0.8, 25.0],
  ])
    lamp(lx, lz)
}

// Los muretes y sus remates pasan de la pintura lisa común al revoque viejo de
// la ciudad: placas saltadas, humedad del riego y polvo al pie.
export function revocarJardin(malla) {
  const { color } = malla.geometry.attributes,
    materia = new Uint8Array(color.count),
    tono = new T.Color()
  for (const [c, m] of [...rojos.map((c) => [c, 15]), [remate, 14]]) {
    tono.set(c)
    for (let i = 0; i < color.count; i++) {
      const k = color.getX(i) / tono.r
      if (Math.abs(color.getY(i) - k * tono.g) + Math.abs(color.getZ(i) - k * tono.b) > 2e-4) continue
      // Un solo color por pieza: de él sale la edad del muro.
      color.setXYZ(i, tono.r, tono.g, tono.b)
      materia[i] = m
    }
  }
  malla.geometry.setAttribute('materia', new T.BufferAttribute(materia, 1))
  const acabado = surfaceFinish()
  const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  malla.material = conMateria(acabado.finish(material), acabado.texture)
  return () => {
    material.dispose()
    acabado.dispose()
  }
}

export function medianVillarroel({ box, round, verde }, block) {
  for (const s of [-1, 1]) {
    const z = s * 8.6
    round(0xb3a697, 0, 0.09, z, 4.78, 0.15, 4.78, 32)
    round(terracotta, 0, 0.216, z, 3.22, 0.168, 3.22, 32)
    round(remate, 0, 0.326, z, 3.24, 0.064, 3.24, 32)
  }
  for (const [col, y, w, h] of [
    [0xb3a697, 0.092, 9.56, 0.15],
    [terracotta, 0.217, 6.44, 0.168],
    [remate, 0.329, 6.48, 0.064],
  ])
    box(col, 0, y, 0, w, h, 17.21)
  // Césped con la forma del murete y macizos de arbusto que no se repiten.
  const perfil = [-1, 1].map((k) => {
    const vuelta = (z, d) => [0.2, 0.55, 0.9, 1.25, PI / 2].map((t) => [k * 3.02 * sin(t), 0.385, z + d * 3.02 * cos(t)])
    return [...vuelta(-8.6, -1), ...vuelta(8.6, 1).reverse()]
  })
  verde.lecho(...perfil, { desgaste: 0.24, seco: 0.42, maleza: 0.05 })
  for (let i = 0; i < 26; i++) {
    const z = -10.4 + 0.82 * i + 0.3 * sin(i * 5.3), ancho = 1.9 * Math.sqrt(Math.max(0.2, 1 - Math.max(0, abs(z) - 8.6) / 3)), x = ancho * sin(i * 2.4)
    if (i % 4 === 0) verde.recortado(x, 0.36, z, [0.62, 0.85, 0.6], { especie: 'ligustro' })
    else if (i % 4 === 2) verde.flores(x, 0.37, z, 0.5, 0.45, [0xd9b23f, 0xc4584f, 0xe3dccb][i % 3])
    else if (i % 5 === 1) verde.mata(x, 0.37, z, 0.62, { paja: 'verde' })
    else verde.vaso(x, 0.36, z, 0.8 + 0.45 * abs(sin(i * 1.9)))
  }
  for (let j = -8; j <= 8; j += 2) block(0, j, 3.071)
}
