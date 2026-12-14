import * as T from 'three'
const { PI, sin, cos } = Math
const terracotta = 0xb85e4b,
  stone = 0xefe4cb,
  leaf = 0x627342
// Patio al oeste de los rieles. Coordenadas locales referidas al pedestal.
const arc = { x: 1.8, z: -22.6, r: 7.7, start: 1.39, length: 1.29 }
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
      const x = i * 48 + (j % 2 ? 24 : 0),
        y = j * 48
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
        g.lineTo(x + u, y + w)
      g.fill()
      g.strokeStyle = '#efe3cda6'
      g.lineWidth = 0.84
      g.stroke()
      g.fillStyle = '#c1a397'
      g.fillRect(x + 22, y - 3, 3, 6)
    }
  for (let i = 0; i < 28000; i++) {
    g.fillStyle = i % 2 ? '#45363522' : '#f8e4c72a'
    g.fillRect((i * 587.23) % 768, 384 + 384 * sin(i * 64.925), 2.4, 1.53)
  }
  const tiles = new T.CanvasTexture(floor)
  tiles.colorSpace = T.SRGBColorSpace
  tiles.anisotropy = 4
  tiles.wrapS = tiles.wrapT = T.RepeatWrapping
  const geo = new T.BufferGeometry()
  const points = [
    [-3.8, -42.7],
    [16.87, -42.7],
    [17.87, -40.8],
    [4.38, 22.8],
    [2.4, 24.2],
    [-2, 24.2],
    [-3.8, 22.8],
  ]
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      points.flatMap(([x, z]) => [x, 0.061, z]),
      3,
    ),
  )
  geo.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      points.flatMap(([x, z]) => [x / 6, z / 6]),
      2,
    ),
  )
  geo.setIndex([0, 2, 1, 0, 3, 2, 0, 4, 3, 0, 5, 4, 0, 6, 5])
  geo.computeVertexNormals()
  const terrace = new T.Mesh(geo, new T.MeshLambertMaterial({ map: tiles }))
  terrace.receiveShadow = true
  parent.add(terrace)
  const map = new T.CanvasTexture(paint())
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mesh = new T.Mesh(
    new T.CylinderGeometry(r, r, 4.48, 48, 1, true, start, length),
    new T.MeshLambertMaterial({ map }),
  )
  mesh.position.set(x, 2.63, z)
  mesh.receiveShadow = true
  parent.add(mesh)
  return () => {
    parent.remove(terrace)
    geo.dispose()
    terrace.material.dispose()
    tiles.dispose()
    parent.remove(mesh)
    mesh.geometry.dispose()
    mesh.material.dispose()
    map.dispose()
  }
}

export function jardin(b, block, lamp) {
  const { box, orb, beam, round } = b
  const { x, z, r, start, length } = arc
  for (let i = 0; i < 24; i++) {
    const a = start + (length * (i + 0.5)) / 24
    const band = (d, y, w, h, color) =>
      box(color, x + d * sin(a), y, z + d * cos(a), (d * length) / 24 + 0.017, h, w, 0, a)
    band(r - 0.15, 2.62, 0.249, 4.52, 0x564948)
    band(r + 0.44, 0.2, 1.56, 0.31, leaf)
    band(r + 1.13, 0.226, 0.19, 0.381, terracotta)
    band(r + 1.13, 0.438, 0.24, 0.062, stone)
    for (let j = 0; j < 2; j++) {
      const u = a + ((j - 0.5) * length) / 48
      const p = (f, y) => [
        x + (r + 1.12) * sin(u + f * 0.0275),
        y,
        z + (r + 1.12) * cos(u + f * 0.0275),
      ]
      beam(stone, p(-0.5, 0.42), p(-0.5, 0.89), 0.014, 4)
      beam(stone, p(-0.5, 0.89), p(0, 0.987), 0.014, 4)
      beam(stone, p(0, 0.987), p(0.5, 0.89), 0.014, 4)
    }
    if (i % 2 === 0) block(x + (r + 0.39) * sin(a), z + (r + 0.39) * cos(a), 0.926)
  }
  // Pileta circular y pirámide truncada del centro.
  const fx = 2.18,
    fz = -19.9
  block(fx, fz, 4.18)
  for (const [radius, h, y, col] of [
    [4.18, 0.37, 0.19, terracotta],
    [4.2, 0.07, 0.411, stone],
    [3.96, 0.06, 0.438, 0x437788],
    [1.64, 0.46, 0.65, terracotta],
    [1.67, 0.12, 0.92, stone],
  ])
    round(col, fx, y, fz, radius, h, radius, 48)
  for (let i = 0; i < 64; i++) {
    const a = (i * PI) / 32
    const p = (u, y) => [fx + 4.06 * sin(u), y, fz + 4.06 * cos(u)]
    beam(stone, p(a, 0.43), p(a, 0.87), 0.017, 4)
    beam(stone, p(a, 0.87), p(a + 0.049, 0.985), 0.017, 4)
    beam(stone, p(a + 0.049, 0.985), p(a + 0.098, 0.87), 0.017, 4)
    if (i % 16 === 0) {
      box(0x6899ab, fx + sin(a) * 2.16, 0.72, fz + cos(a) * 2.16, 1.64, 0.1, 2.02, 0.203, a)
      for (const s of [-1, 1])
        box(
          stone,
          fx + sin(a) * 2.16 + s * 0.8 * cos(a),
          0.79,
          fz + cos(a) * 2.16 - s * 0.8 * sin(a),
          0.12,
          0.22,
          2.04,
          0.203,
          a,
        )
    }
  }
  round(terracotta, fx, 1.996, fz, 1.61, 2.21, 0.813, 4, PI / 4)
  for (const s of [-1, 1]) {
    box(stone, fx + s * 0.883, 2.04, fz, 0.088, 1.58, 1.007, 0, 0, s * 0.25)
    box(0x947543, fx + s * 0.925, 2.04, fz, 0.096, 1.39, 0.82, 0, 0, s * 0.25)
  }
  round(stone, fx, 3.15, fz, 0.88, 0.11, 0.86, 4, PI / 4)
  // Borde paralelo al trazado de la vía, interrumpido frente al monumento.
  function strip(x, z, len, yaw) {
    const p = (u, y, d = 0) => [x + sin(yaw) * u + cos(yaw) * d, y, z + cos(yaw) * u - sin(yaw) * d]
    box(terracotta, x, 0.213, z, 1.33, 0.382, len, 0, yaw)
    box(stone, x, 0.426, z, 1.37, 0.065, len, 0, yaw)
    box(leaf, x, 0.469, z, 1.134, 0.031, len - 0.12, 0, yaw)
    const n = Math.round(len / 0.387)
    for (let i = 0; i < n; i++) {
      const u = len * (i / n - 0.5),
        w = len / n
      for (const side of [-0.6, 0.6]) {
        beam(stone, p(u, 0.43, side), p(u, 0.86, side), 0.014, 4)
        beam(stone, p(u, 0.86, side), p(u + w * 0.5, 0.993, side), 0.013, 4)
        beam(stone, p(u + w * 0.5, 0.993, side), p(u + w, 0.86, side), 0.013, 4)
      }
      if (i % 3 === 0) {
        const [x, , z] = p(u, 0.5)
        block(x, z, 0.705)
      }
    }
  }
  strip(14.65, -25.42, 36.2, -0.206)
  strip(6.83, 12.43, 16.49, -0.206)
  strip(4.37, -39.42, 13.7, PI / 2)
  // Setos recortados, asientos y pequeños árboles en el extremo norte.
  for (const [a, d, len, angle] of [
    [13.4, -37, 9, 0],
    [10.91, -40, 3, 0],
    [7.9, -39.45, 6, PI / 2],
    [0.4, -39.4, 6.2, PI / 2],
    [15.6, -28.3, 4.6, -0.21],
    [14, -20.2, 2.8, -0.21],
    [-2.22, -31, 6, 0],
  ]) {
    for (let i = 0; i < len * 4; i++) {
      const u = i / 4 - len / 2,
        x = a + sin(angle) * u,
        z = d + cos(angle) * u
      box(0x5b5336, x, 0.56, z, 0.075, 0.89, 0.077)
      for (let j = 0; j < 4; j++)
        orb(
          [0x4b5c2e, 0x667338, 0x858a40, 0x6a782f][(j + i) % 4],
          x + 0.224 * sin(i * 3 + j),
          1.03 + j * 0.121,
          z + 0.28 * cos(i + j * 5),
          0.48,
          0.48 + 0.1 * cos(i * 63),
          0.46,
          0,
          i,
        )
      if (i % 4 === 0) block(x, z, 0.64)
    }
  }
  for (const [u, v] of [
    [9.24, -11.74],
    [1.2, -31],
    [-1.94, -13.26],
    [3.2, 9.32],
  ]) {
    for (let i = 0; i < 6; i++) box(0xab7145, u - 0.21 + 0.087 * i, 0.58, v, 0.069, 0.063, 2.13)
    for (let i = 0; i < 4; i++)
      box(0xac7040, u - 0.265 - i * 0.026, 0.768 + 0.1 * i, v, 0.067, 0.081, 2.11)
    for (const s of [-1, 1]) {
      beam(0x403830, [u - 0.21, 0, v + s * 0.88], [u - 0.386, 1.23, v + s * 0.88], 0.045)
      box(0x403830, u + 0.157, 0.32, v + s * 0.89, 0.068, 0.61, 0.054)
      box(0x403830, u, 0.773, v + s * 0.89, 0.568, 0.061, 0.066)
      block(u, v + s * 0.61, 0.47)
    }
  }
  for (const [u, v] of [
    [12.51, -15],
    [11.3, -9.6],
    [6.54, 12.4],
    [-2.82, -24],
    [9.61, -5.37],
    [6.66, -38.32],
  ]) {
    round(0x624837, u, 1.3, v, 0.154, 2.56, 0.062)
    for (let k = 0; k < 26; k++) {
      const ang = k * 2.4,
        y = 1.44 + 0.065 * k
      const dx = Math.sin(ang),
        dz = Math.cos(ang)
      beam(0x755335, [u, y - 0.9, v], [u + 0.79 * dx, y, v + 0.79 * dz], 0.034, 4)
      orb(
        [0x73844a, 0x868d56, 0x94a167][k % 3],
        u + 0.687 * dx,
        y,
        v + 0.687 * dz,
        0.352,
        0.512,
        0.348,
        0.41,
        ang,
        0.12,
      )
    }
    block(u, v, 0.28)
  }
  for (const [x, z] of [
    [13, -32.1],
    [9.52, -7.62],
    [7.21, 6.19],
    [-2.22, -36.4],
  ])
    lamp(x, z)
}

export function medianVillarroel({ box, round, orb }, block) {
  for (const s of [-1, 1]) {
    const z = s * 8.6
    round(0xb3a697, 0, 0.09, z, 4.78, 0.15, 4.78, 32)
    round(terracotta, 0, 0.216, z, 3.22, 0.168, 3.22, 32)
    round(stone, 0, 0.326, z, 3.24, 0.064, 3.24, 32)
    round(leaf, 0, 0.372, z, 3.048, 0.081, 3.048, 32)
  }
  for (const [col, y, w, h] of [
    [0xb3a697, 0.092, 9.56, 0.15],
    [terracotta, 0.217, 6.44, 0.168],
    [stone, 0.329, 6.48, 0.064],
    [leaf, 0.38, 6.123, 0.066],
  ])
    box(col, 0, y, 0, w, h, 17.21)
  for (let i = 0; i < 80; i++) {
    const z = 8.9 * sin(84.6 * i),
      x = 1.06 * cos(4.69 * i)
    orb(
      [0x536430, 0x747c46, 0x727344, 0x626637][i % 4],
      x,
      0.372,
      z,
      1.79,
      0.913 - 0.347 * Math.abs(x),
      1.96,
      0,
      sin(i) * 0.34,
    )
  }
  for (let j = -8; j <= 8; j += 2) block(0, j, 3.071)
}
