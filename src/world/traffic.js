import { estacionarCentro } from './actividadCentro'
import { arrimarCoches } from './arrimarCoches'
import { sinEncimar } from './cochesEncimados'
// Ordinary street view. Vehicle types and liveries interpreted from the panoramas.
// Signs, fleet numbers and plates are illustrative. No registration data is used.
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { pasajeOcupado } from './pasajesCentro'
import { marketBlocked } from './marketAisle'
import { streetEnamel } from './vehiclePaint'
import { rearPanel, rearLens, windowDetails } from './trafficFinish'
import { plazaParking, plazaPoint } from './frentePlaza'
import { northTraffic } from './northTraffic'
import { traficoSeisAgosto } from './traficoSeisAgosto'
import { marcasCentro } from './pavimentoCentro'
import { createStreetSurface, plazaBays } from './textures'
import { createPedestrians } from './pedestrians'
import { clear, nearest, nodes, profileAt, random, sample, underBridge } from './path'

const { abs, PI, sin, cos } = Math
const sides = [-1, 1]
const white = 0xf5f5ec,
  chrome = 0xc2c6c7,
  black = 0x171a20,
  rubber = 0x212329,
  grille = 0x333943,
  glass = 0x1e3445,
  amber = 0xf0a534,
  brake = 0xc71c1d,
  lamp = 0xfffae0,
  blue = 0x25649c
const paint = [white, 0xb2b8ba, 0x888e96, 0xd5d2c6, 0xb1bbc3, 0x303c52, white, 0x862d35, 0x3a4a45]
const stripes = [0x146548, 0x186fa5, 0xc33f29, 0xb42932, 0x167f77]
// Finishes beyond the standard body, glass, chrome and reflector layers.
// These share atlas rectangles and are distinguished only in streetEnamel.
const optics = { litLens: 5, reverse: 6, polished: 7, stopBar: 8, privacy: 9 }
const sizes = {
  // Complete length and body width, tyre radius and front / rear axle position.
  sedan: [4.39, 1.71, 0.301, 1.343, -1.274],
  jeep: [3.588, 1.647, 0.358, 1.121, -1.093],
  hatch: [3.847, 1.708, 0.296, 1.206, -1.26],
  compact: [3.755, 1.673, 0.302, 1.189, -1.237],
  taxi: [4.36, 1.728, 0.301, 1.335, -1.268],
  wagon: [4.589, 1.756, 0.305, 1.383, -1.288],
  pickup: [4.957, 1.778, 0.349, 1.535, -1.477],
  micro: [4.976, 1.848, 0.317, 1.478, -1.448],
  coach: [10.42, 2.489, 0.494, 3.17, -2.63],
}

function graphics() {
  const scale = isPhone() ? 0.5 : 1
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024 * scale
  const c = canvas.getContext('2d'),
    areas = {}
  if (scale !== 1) c.scale(scale, scale)
  const rnd = random(72)
  c.fillStyle = '#fff'
  c.fillRect(0, 0, 1024, 1024)
  function cell(name, x, y, w, h, background, draw) {
    areas[name] = [(x + 1) / 1024, (x + w - 1) / 1024, 1 - (y + h - 1) / 1024, 1 - (y + 1) / 1024]
    c.save()
    c.translate(x, y)
    c.beginPath()
    c.rect(0, 0, w, h)
    c.clip()
    c.fillStyle = background
    c.fillRect(0, 0, w, h)
    draw(w, h)
    c.restore()
  }
  function type(text, x, y, max, size, color) {
    c.fillStyle = color
    c.font = 'bold ' + size + 'px Arial'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(text, x, y, max)
  }
  for (let i = 0; i < 3; i++)
    cell(['glass', 'side', 'coach'][i], 4, 4 + i * 186, 1016, 178, '#182b42', (w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, '#111925')
      g.addColorStop(0.28, '#29363f')
      g.addColorStop(0.65, '#3a4245')
      g.addColorStop(1, '#14202c')
      c.fillStyle = g
      c.fillRect(0, 0, w, h)
      if (i < 2) {
        for (const x of [263, 739]) {
          c.fillStyle = '#0c1018b0'
          c.beginPath()
          c.roundRect(x - 77, 65, 154, 59, 20)
          c.fill()
          c.fillRect(x - 33, 124, 9, 28)
          c.fillRect(x + 23, 124, 9, 28)
          c.beginPath()
          c.roundRect(x - 144, 135, 288, 69, 38)
          c.fill()
        }
      }
      if (i === 0) {
        c.fillStyle = '#1b354296'
        c.fillRect(0, 0, w, 27)
        c.fillStyle = '#152530'
        c.fillRect(506, 0, 10, 37)
        c.fillRect(457, 24, 112, 21)
      }
      if (i === 2)
        for (let j = 0; j < 2; j++) {
          for (let k = 0; k < 5; k++) {
            c.fillStyle = k % 2 ? '#7b7567' : '#595550'
            c.fillRect(j * 504 + k * 20, 0, 21, h)
          }
          c.fillStyle = '#1b2839'
          c.fillRect(j * 504 + 101, 0, 14, h)
          c.fillStyle = '#c1c5bf'
          c.fillRect(j * 504 + 105, 0, 4, h)
        }
      c.transform(1, 0, -0.72, 1, 0, 0)
      for (let k = 0; k < 12; k++) {
        c.fillStyle = k % 3 ? '#daeeff04' : '#d9f6ff0a'
        c.fillRect(rnd() * (w + 100), 0, 11 + rnd() * 27, h)
      }
    })
  const text = (name, x, y, w, h, bg, fg, letters, font) =>
    cell(name, x, y, w, h, bg, () => type(letters, w * 0.5, h * 0.53, w * 0.94, font, fg))
  text('taxi', 4, 566, 244, 72, '#ffc432', '#151a25', 'TAXI', 63)
  text('door', 256, 566, 248, 72, '#fbf3d8', '#172639', 'RADIO TAXI', 43)
  text('coachName', 512, 566, 506, 72, '#f6e7bc', '#a74228', 'A N D I N O', 66)
  text('route', 4, 645, 366, 73, '#173951', '#ffdda2', 'ORURO', 68)
  text('market', 379, 645, 377, 73, '#ffebaf', '#233340', 'MERCADO', 58)
  text('center', 764, 645, 254, 73, '#e7de94', '#1c2542', 'CENTRO', 56)
  cell('check', 4, 728, 1012, 48, '#ffd130', () => {
    for (let j = 0; j < 42; j++) {
      c.fillStyle = '#172334'
      c.fillRect(j * 24, (j % 2) * 24, 24, 24)
    }
  })
  for (let i = 0; i < 11; i++)
    cell('tag' + i, 5 + (i % 4) * 255, 782 + Math.floor(i / 4) * 78, 246, 72, '#818891', () => {
      // The plate recess reads as a smudged patch at street-view distance.
      // A few defocused shapes replace registration data entirely.
      c.filter = 'blur(13px)'
      c.fillStyle = i % 2 ? '#b1b6b6' : '#adb4bc'
      c.fillRect(0, 5, 246, 64)
      c.fillStyle = '#39465c72'
      for (let j = 0; j < 7; j++) c.fillRect(26 + j * 29, 24, 8 + 7 * sin(i + j), 29)
      c.fillRect(40, 9, 165, 5)
    })
  // Faceted reflectors below clear polycarbonate. Reserve the lower right
  // corner of the same atlas, so lenses add no material switches.
  for (const tail of [true, false]) {
    cell(
      tail ? 'lens' : 'optic',
      770 + (tail ? 0 : 111),
      940,
      106,
      76,
      tail ? '#53060c' : '#575752',
      (w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h)
        for (const [a, col] of tail
          ? [
              [0, '#4c0b0b'],
              [0.12, '#9e0e12'],
              [0.19, '#df2921'],
              [0.37, '#a10c0c'],
              [0.45, '#730208'],
              [0.48, '#e2c6a3'],
              [0.63, '#f1dfcb'],
              [0.64, '#70120b'],
              [0.85, '#b5151c'],
              [1, '#520d0c'],
            ]
          : [
              [0, '#6c6c67'],
              [0.22, '#e6e7dc'],
              [0.44, '#afaba1'],
              [0.77, '#f8f4ea'],
              [1, '#8b8784'],
            ])
          g.addColorStop(a, col)
        c.fillStyle = g
        c.fillRect(0, 0, w, h)
        for (let j = 2; j < h; j += 3)
          for (let i = 1; i < w; i += 3) {
            c.fillStyle = rnd() > 0.53 ? '#fffde93e' : '#380f1931'
            c.fillRect(i, j, 2, 2)
          }
        if (!tail) {
          for (const [x, y, r] of [
            [29, 39, 27],
            [63, 38, 18],
          ]) {
            const bulb = c.createRadialGradient(x, y, 1, x, y, r)
            bulb.addColorStop(0, '#fffdee')
            bulb.addColorStop(0.21, '#d1cbb9')
            bulb.addColorStop(0.38, '#797e85')
            bulb.addColorStop(0.6, '#bfc5c9')
            bulb.addColorStop(0.82, '#eeeadd')
            bulb.addColorStop(0.92, '#585b636b')
            bulb.addColorStop(1, '#31333933')
            c.fillStyle = bulb
            c.beginPath()
            c.arc(x, y, r, 0, PI * 2)
            c.fill()
          }
          c.fillStyle = '#fff9e140'
          for (let x = 0; x < w; x += 3) c.fillRect(x, 3, 1, h - 9)
        }
        c.fillStyle = tail ? '#f2791257' : '#f279129a'
        c.fillRect(81, tail ? 35 : 6, 25, tail ? 12 : 65)
        for (const [x, y] of [
          [31, 18],
          [69, 42],
          [25, 61],
        ]) {
          const k = c.createRadialGradient(x, y, 0, x, y, 18)
          k.addColorStop(0, tail ? '#ffe6958d' : '#fffef4db')
          k.addColorStop(1, '#ffffff00')
          c.fillStyle = k
          c.fillRect(x - 18, y - 18, 36, 36)
        }
        c.fillStyle = '#fff2da94'
        c.fillRect(4, 7, w - 7, 2)
        c.strokeStyle = '#291f2193'
        c.lineWidth = 5
        c.strokeRect(0, 0, w, h)
      },
    )
  }
  areas.solid = [0.984, 0.984, 0.048, 0.048]
  areas.reverse = areas.optic
  areas.litLens = areas.lens
  areas.polished = areas.solid
  areas.stopBar = areas.solid
  areas.privacy = areas.side
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return { map, areas }
}

// One indexed body mesh per block. +Z is the nose and X is the axle.
function batch(areas) {
  const positions = [],
    colors = [],
    finishes = [],
    roads = [],
    uv = [],
    indices = [],
    locales = []
  const rgb = new T.Color()
  let car, finishType, dir, m0, offset, cross, along, round
  function begin(v) {
    car = v
    round =
      v.kind === 'hatch'
        ? 0.129
        : v.kind === 'sedan'
          ? 0.087
          : v.kind === 'compact'
            ? 0.099
            : v.kind === 'jeep'
              ? 0.036
              : 0.042
    const p = sample(v.m)
    dir = p.yaw
    const u = cos(dir),
      w = sin(dir)
    m0 = v.m + (v.x - p.x) * w + (v.z - p.z) * u
    offset = (v.x - p.x) * u - (v.z - p.z) * w
    cross = u * v.c + w * v.s
    along = u * v.s - w * v.c
  }
  function vertex([x, y, z], u, v) {
    locales.push([x, y, z])
    // Roll the common outer shell at both extremities. The lights, bumper,
    // badges and panels share this transform so their seams stay together.
    if (y > 0.246) {
      const xn = abs(x) / car.w,
        zn = abs(z) / car.l
      if (zn > 0.737) {
        const t = Math.min(1, (zn - 0.737) * 3.802)
        const q = t * t * (3 - 2 * t) * round
        z -= Math.sign(z) * q * xn ** 4
        x *= 1 - 0.57 * q * xn * xn
      }
      if (car.kind === 'hatch' || car.kind === 'compact' || car.kind === 'sedan') {
        const t = Math.max(0, y - 0.834)
        x *= 1 - 0.131 * t * t
        y -= t * t * (0.193 * zn * zn + 0.084 * xn * xn)
      }
    }
    positions.push(car.x + x * car.c + z * car.s, y + (car.elevacion || 0), car.z - x * car.s + z * car.c)
    roads.push(m0 + z * cross - x * along, offset + x * cross + z * along, dir)
    uv.push(u, v)
    colors.push(rgb.r, rgb.g, rgb.b)
    finishes.push(finishType)
  }
  function tint(color, id) {
    rgb.set(color)
    if (optics[id]) {
      finishType = optics[id]
      return
    }
    finishType =
      id === 'glass' || id === 'side' || id === 'coach'
        ? 2
        : id === 'lens' || id === 'optic'
          ? 4
          : color === car.body
            ? 1
            : color === chrome || color === 0xa7c0cc
              ? 3
              : color === brake || color === amber || color === lamp
                ? 4
                : 0
  }
  // Share pole vertices so a car's reflected roof, curved panels and glass are
  // continuous across triangles. Keep the sharp edges of trim on separate faces.
  function patch(nx, ny, point, col, id = 'solid') {
    const n = positions.length / 3
    const [l, r, y, t] = areas[id]
    tint(col, id)
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const u = i / nx,
          v = j / ny
        vertex(point(u, v), l + u * (r - l), y + v * (t - y))
        if (i && j) {
          const d = n + j * (nx + 1) + i
          indices.push(d - nx - 2, d - nx - 1, d, d - nx - 2, d, d - 1)
        }
      }
  }
  function face(a, b, c, d, color, id = 'solid') {
    const n = positions.length / 3
    const [l, r, y, t] = areas[id]
    tint(color, id)
    vertex(a, l, y)
    vertex(b, r, y)
    vertex(c, r, t)
    indices.push(n, n + 1, n + 2)
    if (d) {
      vertex(d, l, t)
      indices.push(n, n + 2, n + 3)
    }
  }
  // El sesgo de la sombra sigue a la normal del vértice. Un costado trazado del
  // revés se la proyecta a sí mismo en rayas, así que cada pieza de la
  // carrocería se gira hasta que mira hacia fuera del coche.
  const e1 = new T.Vector3(),
    e2 = new T.Vector3(),
    fuera = new T.Vector3()
  const haciaFuera = (trazar) => (...args) => {
    const desde = indices.length,
      n = positions.length / 3
    locales.length = 0
    trazar(...args)
    let suma = 0
    for (let i = desde; i < indices.length; i += 3) {
      const [a, b, c] = [0, 1, 2].map((j) => locales[indices[i + j] - n])
      e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
      e2.set(c[0] - a[0], c[1] - a[1], c[2] - a[2])
      const z = (a[2] + b[2] + c[2]) / 3,
        tope = car.l - 0.9
      fuera.set((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 - 0.62, z - Math.max(-tope, Math.min(tope, z)))
      suma += e1.cross(e2).dot(fuera)
    }
    if (suma < 0)
      for (let i = desde; i < indices.length; i += 3)
        [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]]
  }
  function box(col, x, y, z, w, h, d) {
    const a = x - w / 2,
      b = x + w / 2,
      u = y - h / 2,
      v = y + h / 2,
      p = z - d / 2,
      q = z + d / 2
    face([a, u, q], [b, u, q], [b, v, q], [a, v, q], col)
    face([b, u, p], [a, u, p], [a, v, p], [b, v, p], col)
    face([b, u, q], [b, u, p], [b, v, p], [b, v, q], col)
    face([a, u, p], [a, u, q], [a, v, q], [a, v, p], col)
    face([a, v, q], [b, v, q], [b, v, p], [a, v, p], col)
    face([a, u, p], [b, u, p], [b, u, q], [a, u, q], col)
  }
  function rod(col, a, b, w) {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      dir = B.clone().sub(A).normalize()
    const U = new T.Vector3(0, 1, 0)
    if (abs(dir.y) > 0.975) U.set(1, 0, 0)
    const X = U.cross(dir).setLength(w / 2),
      Y = dir
        .clone()
        .cross(X)
        .setLength(w / 2)
    let u, v
    for (let j = 0; j < 5; j++) {
      const off = X.clone()
        .multiplyScalar(j === 1 || j === 2 ? 1 : -1)
        .addScaledVector(Y, j & 2 ? 1 : -1)
      const p = A.clone().add(off).toArray(),
        q = B.clone().add(off).toArray()
      if (j) face(u, p, q, v, col)
      u = p
      v = q
    }
  }
  function end(side, y, z, w, h, texture, col = 0xffffff, x = 0) {
    const a = x - (side * w) / 2,
      b = x + (side * w) / 2,
      l = y - h / 2,
      u = y + h / 2
    face([a, l, z], [b, l, z], [b, u, z], [a, u, z], col, texture)
  }
  function flank(side, x, y, z, w, h, texture, col = 0xffffff) {
    const a = z + (side * w) / 2,
      b = z - (side * w) / 2,
      l = y - h / 2,
      u = y + h / 2
    face([x, l, a], [x, l, b], [x, u, b], [x, u, a], col, texture)
  }
  function finish(material) {
    const g = new T.BufferGeometry()
    for (const [name, data, n] of [
      ['position', positions, 3],
      ['color', colors, 3],
      ['uv', uv, 2],
      ['road', roads, 3],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, n))
    g.setAttribute('coat', new T.Uint8BufferAttribute(finishes, 1))
    // Body panels are indexed once, including both sides of the glazing.
    g.setIndex(indices)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    const mesh = new T.Mesh(g, material)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
  return {
    face: haciaFuera(face),
    patch: haciaFuera(patch),
    // Piezas que ya se trazan alrededor de su propio centro.
    cara: face,
    box,
    rod,
    end,
    flank,
    finish,
    begin,
  }
}

function wheels(g, w, r, z, truck) {
  for (const s of sides) {
    const x = w + 0.018,
      n = truck ? 24 : 20
    const point = (a, d, h = 0) => [s * (x + h), r + sin(a) * r * d, z + cos(a) * r * d]
    const band = (a, b, d1, d2, h1, h2, col) =>
      g.face(point(a, d1, h1), point(b, d1, h1), point(b, d2, h2), point(a, d2, h2), col)
    const torus = (d1, d2, h1, h2, col) =>
      g.patch(n, 1, (u, v) => point(u * PI * 2, d1 + (d2 - d1) * v, h1 + (h2 - h1) * v), col)
    torus(1, 1, -0.203, -0.023, black)
    torus(1, 0.899, -0.023, 0.003, rubber)
    torus(0.899, 0.73, 0.003, 0.008, 0x292b32)
    torus(0.73, 0.643, 0.008, 0.004, 0x18191d)
    torus(0.643, 0.602, 0.004, 0.023, chrome)
    torus(0.602, 0.546, 0.023, 0.022, 0x858689)
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * PI) / n,
        b = ((i + 1) * 2 * PI) / n
      g.face(point(a, 0.546, 0.022), point(b, 0.546, 0.022), point(0, 0, 0.022), null, black)
    }
    for (let j = 0; j < (truck ? 8 : 6); j++) {
      const a = (j * 2 * PI) / (truck ? 8 : 6)
      g.face(
        point(a - 0.281, 0.214, 0.038),
        point(a + 0.281, 0.214, 0.038),
        point(a + 0.168, 0.577, 0.029),
        point(a - 0.168, 0.577, 0.029),
        0xbfc1c3,
      )
      band(a - 0.164, a - 0.103, 0.224, 0.563, 0.044, 0.034, chrome)
      band(a + 0.11, a + 0.158, 0.242, 0.549, 0.039, 0.031, 0x727476)
      const p = point(a - 0.53, 0.137, 0.05)
      g.box(0x4e5259, ...p, 0.016, 0.019, 0.019)
    }
    for (let j = 0; j < 8; j++) {
      g.face(
        point((j * PI) / 4, 0.247, 0.044),
        point(((j + 1) * PI) / 4, 0.247, 0.044),
        point(0, 0, 0.053),
        null,
        chrome,
      )
      g.face(
        point((j * PI) / 4, 0.081, 0.059),
        point(((j + 1) * PI) / 4, 0.081, 0.059),
        point(0, 0, 0.059),
        null,
        0x46494f,
      )
    }
  }
}

function lower(g, car, deck) {
  const { w, l, r, front, rear, body, kind } = car
  const { face, box } = g
  const coach = kind === 'coach',
    low = r * 0.853,
    corner = coach ? 0.127 : 0.156
  box(black, 0, low + 0.041, 0, w * 1.69, 0.119, l * 1.872)
  // Lift the sill over each wheel and bevel the corners of the lower shell.
  const profile = [
    [-l, kind === 'jeep' ? 0.415 : low],
    [-l + corner, kind === 'jeep' ? 0.404 : low],
  ]
  for (const z of [rear, front]) {
    const arch = r + 0.041
    profile.push([z - arch, low])
    for (let i = 0; i <= 12; i++) {
      const t = (i * PI) / 12
      profile.push([z - arch * cos(t), r + arch * sin(t)])
    }
    profile.push([z + arch, low])
    wheels(g, w, r, z, coach)
    box(black, 0, r, z, w * 1.877, 1.892 * r, 0.737 * r)
  }
  profile.push([l - corner, low], [l, low])
  const width = (z) => w - Math.max(0, abs(z) - l + corner) * 0.61
  for (const side of sides) {
    for (let j = 1; j < profile.length; j++) {
      const [a, y0] = profile[j - 1],
        [b, y1] = profile[j]
      const x = side * width(a),
        u = side * width(b)
      const p = [x, y0, a],
        q = [u, y1, b]
      if (b > a) face(p, q, [u, deck, b], [x, deck, a], body)
      if (y0 > low || y1 > low) {
        face(p, q, [0.84 * u, y1, b], [0.84 * x, y0, a], black)
        face([0.84 * x, y0, a], [0.84 * u, y1, b], [0.84 * u, low, b], [0.84 * x, low, a], rubber)
      }
    }
    const z = l * side
    const skirt = kind === 'jeep' && side < 0 ? 0.406 : low
    face(
      [-width(l), skirt, z],
      [width(l), skirt, z],
      [width(l), deck, z],
      [-width(l), deck, z],
      body,
    )
    box(0x34393e, side * w, low + 0.055, 0, 0.04, 0.095, front - rear - 2 * r - 0.069)
  }
  box(body, 0, deck - 0.021, 0, w * 2, 0.042, l * 2 - corner * 2)
}

function fittings(g, car) {
  const { l, w, r, body, tag, kind } = car
  const { box, end, rod } = g
  const coach = kind === 'coach',
    van = kind === 'micro',
    truck = kind === 'pickup'
  const h = coach ? 0.98 : truck ? 0.763 : van ? 0.78 : 0.68,
    bumper = r + 0.086
  for (const side of sides) {
    const nose = side === 1
    const paint = van || truck ? 0x454850 : body
    box(paint, 0, bumper, side * l, 2 * w - 0.126, 0.182, 0.133)
    box(black, 0, bumper - 0.087, side * (l + 0.047), 1.9 * w, 0.035, 0.064)
    box(chrome, 0, bumper + 0.047, side * (l + 0.068), 1.82 * w, 0.026, 0.015)
    box(0x292934, 0, bumper + 0.027, side * (l + 0.093), 0.461, 0.168, 0.053)
    end(side, bumper + 0.028, side * (l + 0.122), 0.438, 0.139, tag)
    if (nose) {
      box(grille, 0, h, l + 0.006, 0.76 * w, 0.187, 0.038)
      for (let j = -2; j <= 2; j++)
        box(j === 2 ? chrome : 0x4f5c62, 0, h + j * 0.038, l + 0.029, 0.74 * w, 0.016, 0.013)
      box(chrome, 0, h, l + 0.043, 0.091, 0.057, 0.021)
      box(black, 0, bumper - 0.016, l + 0.073, 1.069, 0.089, 0.025)
    } else if (!truck) {
      box(black, 0, h - 0.024, -l - 0.011, 0.883 * w, 0.104, 0.026)
      box(chrome, 0, h + 0.037, -l - 0.025, 0.886 * w, 0.019, 0.025)
      box(0x737674, 0.47, bumper - 0.133, -l + 0.013, 0.083, 0.063, 0.179)
      box(black, 0.47, bumper - 0.133, -l - 0.078, 0.067, 0.044, 0.01)
    }
    for (const s of sides) {
      if (truck && !nose) {
        if (s === 1) {
          box(body, 0, 0.845, -l - 0.016, 1.628, 0.558, 0.062)
          box(black, 0, 1.024, -l - 0.059, 0.238, 0.061, 0.036)
        }
        box(0x76101b, s * (w - 0.089), 0.838, -l - 0.057, 0.157, 0.433, 0.056)
        box(brake, s * (w - 0.087), 0.911, -l - 0.083, 0.132, 0.228, 0.032)
        box(0xffdbb3, s * (w - 0.087), 0.728, -l - 0.081, 0.132, 0.052, 0.031)
        continue
      }
      const x = w * 0.639 * s,
        z = side * l
      box(grille, x, h, z, 0.438 * w, 0.19, 0.048)
      box(nose ? lamp : brake, x - s * 0.035, h, z + side * 0.024, 0.323 * w, 0.151, 0.028)
      box(nose ? amber : 0xf57221, x + s * w * 0.152, h, z + side * 0.027, 0.095 * w, 0.148, 0.03)
      box(
        nose ? 0xffffff : 0xffebe2,
        x - s * w * 0.037,
        h + 0.023,
        z + side * 0.042,
        w * 0.291,
        nose ? 0.057 : 0.026,
        0.011,
      )
      if (nose) {
        box(0xd4cac0, x, h, l + 0.051, 0.013, 0.163, 0.011)
        box(lamp, s * w * 0.713, bumper - 0.011, l + 0.08, 0.104, 0.059, 0.023)
      } else if (van || coach) {
        box(black, s * (w - 0.133), h + 0.37, z, 0.127, 0.563, 0.051)
        for (let k = 0; k < 4; k++)
          box(
            k === 1 ? amber : brake,
            s * (w - 0.133),
            h + 0.19 + k * 0.119,
            z - 0.025,
            0.111,
            0.105,
            0.057,
          )
      }
      // Wrap-around light at each chamfer.
      rod(
        nose ? amber : brake,
        [s * (w - 0.133), h, z + side * 0.019],
        [s * (w - 0.012), h, z - side * 0.139],
        0.083,
      )
    }
  }
}

function mirror(g, s, w, y, z, big, col) {
  const d = big ? 0.143 : 0.13
  const x = s * (w + d)
  g.rod(black, [s * (w - 0.079), y - 0.089, z], [x, y, z - 0.033], 0.045)
  if (!big) {
    const point = (k, u, d) => [
      x + 0.109 * u * cos((k * PI) / 6),
      y + 0.069 * u * sin((k * PI) / 6),
      z + d,
    ]
    for (let i = 0; i < 12; i++) {
      const band = (u, d, U, D, c) =>
        g.cara(point(i, u, d), point(i + 1, u, d), point(i + 1, U, D), point(i, U, D), c)
      band(0.847, -0.05, 1, -0.051, rubber)
      band(1, -0.051, 1.019, -0.009, black)
      band(1.019, -0.009, 0.887, 0.036, col)
      g.cara(point(i, 0.887, 0.036), point(i + 1, 0.887, 0.036), point(0, 0, 0.061), null, col)
      g.cara(
        point(i, 0.847, -0.05),
        point(i + 1, 0.847, -0.05),
        point(0, 0, -0.053),
        null,
        0xa7c0cc,
      )
    }
    return
  }
  g.box(black, x, y, z, 0.187, big ? 0.334 : 0.128, 0.119)
  g.box(col, x, y + 0.017, z + 0.036, 0.209, big ? 0.324 : 0.118, 0.092)
  g.box(0xa7c0cc, x, y, z - 0.061, 0.157, big ? 0.291 : 0.098, 0.014)
  if (big) g.rod(black, [s * w, y + 0.47, z - 0.216], [x, y + 0.14, z], 0.037)
}

// Transparent-looking surfaces are opaque illustrated panes. Taper each front
// and side to match the A, B and C pillars without needing alpha sorting.
function cab(g, car, { bottom, top, front, rear, upperFront, upperRear, upperWidth, divisions }) {
  const { body, w, kind, destination } = car
  const { face, rod, box } = g
  const coach = kind === 'coach',
    van = kind === 'micro',
    pickup = kind === 'pickup'
  const low = w - 0.019,
    high = upperWidth,
    h = top - bottom
  for (const s of sides) {
    const b = s === 1 ? front : rear,
      a = s === 1 ? upperFront : upperRear
    const p = (u, t, d = 0) => [
      u * (low * (1 - t) + high * t),
      bottom + t * h,
      b + (a - b) * t + s * d,
    ]
    face(p(-s, 0), p(s, 0), p(s, 1), p(-s, 1), body)
    const edge = coach ? 0.94 : 0.939
    face(
      p(-s * edge, 0.035, 0.009),
      p(s * edge, 0.035, 0.009),
      p(s * edge, 0.967, 0.009),
      p(-s * edge, 0.967, 0.009),
      black,
    )
    const id = s === 1 ? 'glass' : 'side'
    g.patch(
      6,
      3,
      (u, v) => {
        const x = u * 2 - 1,
          y = v * 2 - 1,
          r = 0.061 * x ** 6 * y ** 6
        const lift = van || coach ? 0.009 : 0.026
        return p(
          s * x * (0.913 - r),
          0.495 + y * (0.432 - r),
          0.018 + lift * (1 - x * x) * (1 - y * y),
        )
      },
      0xffffff,
      id,
    )
    for (const v of sides) {
      rod(body, p(v * 0.985, 0), p(v * 0.985, 1), 0.051)
      if (s === 1)
        rod(
          black,
          p(v * 0.43, 0.083, 0.035),
          p(v * 0.43 - 0.338, 0.163, 0.035),
          coach ? 0.028 : 0.016,
        )
    }
    if (s === 1 && (van || coach)) {
      face(
        p(-0.689, 0.698, 0.028),
        p(0.689, 0.698, 0.028),
        p(0.689, 0.916, 0.028),
        p(-0.689, 0.916, 0.028),
        white,
        coach ? 'route' : destination,
      )
      face(
        p(0.39, 0.143, 0.03),
        p(0.823, 0.143, 0.03),
        p(0.823, 0.416, 0.03),
        p(0.39, 0.416, 0.03),
        white,
        coach ? 'coachName' : 'route',
      )
    }
    if (s < 0) {
      box(brake, 0, top - 0.035, a - 0.03, w * 0.313, 0.035, 0.031)
      if (van || pickup || coach) rod(black, p(0.04, 0.086, 0.033), p(-0.573, 0.302, 0.033), 0.022)
      if (van) {
        for (const v of sides)
          for (let k = 0; k < 3; k++)
            rod(
              k === 1 ? amber : brake,
              p(v * 0.955, 0.373 + 0.092 * k, 0.045),
              p(v * 0.77, 0.521 + 0.092 * k, 0.045),
              0.038,
            )
      }
    }
    const point = (u, t, d = 0) => [
      s * (d + low + (high - low) * t),
      bottom + t * h,
      rear + (front - rear) * u + t * ((upperRear - rear) * (1 - u) + (upperFront - front) * u),
    ]
    face(point(0, 0), point(1, 0), point(1, 1), point(0, 1), body)
    face(
      point(0.033, 0, 0.006),
      point(0.965, 0, 0.006),
      point(0.965, 0.953, 0.006),
      point(0.033, 0.953, 0.006),
      black,
    )
    for (let j = 1; j < divisions.length; j++) {
      const begin = divisions[j - 1],
        finish = divisions[j]
      const inset = 0.031 / (front - rear),
        u = begin + inset,
        v = finish - inset
      g.patch(
        3,
        3,
        (a, b) => {
          const x = a * 2 - 1,
            y = b * 2 - 1,
            r = 0.046 * x ** 6 * y ** 6
          return point(
            u + (v - u) * (a - x * r),
            0.055 + 0.859 * (b - y * r),
            0.013 + 0.012 * (1 - x * x) * (1 - y * y),
          )
        },
        white,
        coach && j < divisions.length - 1 ? 'coach' : 'side',
      )
      if (j !== 1)
        rod(
          van ? body : rubber,
          point(begin, 0.018, 0.016),
          point(begin, 0.952, 0.016),
          van ? 0.049 : 0.041,
        )
      if (j === divisions.length - 1)
        mirror(g, s, w, bottom + h * 0.248, point(v - 0.061, 0.25)[2], coach, coach ? body : grille)
    }
    rod(0x35363b, point(0.021, 0, 0.017), point(0.989, 0, 0.017), 0.037)
    if (!coach) {
      for (const u of divisions.slice(-3)) {
        const z = point(u, 0)[2]
        box(0x424245, s * (w + 0.005), bottom * 0.693, z, 0.013, bottom * 0.565, 0.011)
        if (u < 0.88) box(grille, s * (w + 0.02), bottom - 0.134, z + 0.156, 0.035, 0.043, 0.17)
      }
    }
  }
  // Recessed roof panel with sloping rolled edges.
  const z = (upperFront + upperRear) / 2,
    half = (upperFront - upperRear) / 2
  const roofY = top + (van ? 0.14 : 0.084)
  box(body, 0, top + 0.012, z, 2 * high + 0.034, 0.044, 2 * half + 0.043)
  for (const s of sides) {
    face(
      [s * (high + 0.017), top + 0.033, z - half],
      [s * (high + 0.017), top + 0.033, z + half],
      [s * (high - 0.141), roofY, z + half - 0.124],
      [s * (high - 0.141), roofY, z - half + 0.124],
      body,
    )
    face(
      [-high - 0.017, top + 0.033, z + s * half],
      [high + 0.017, top + 0.033, z + s * half],
      [high - 0.141, roofY, z + s * (half - 0.124)],
      [-high + 0.141, roofY, z + s * (half - 0.124)],
      body,
    )
  }
  box(body, 0, roofY - 0.021, z, high * 2 - 0.269, 0.044, 2 * half - 0.235)
  if (kind === 'wagon' || (van && car.number % 3 === 0)) {
    for (const v of sides) {
      for (const end of sides)
        box(grille, v * high * 0.746, roofY + 0.054, z + end * half * 0.728, 0.041, 0.116, 0.222)
      box(grille, v * high * 0.746, roofY + 0.11, z, 0.057, 0.056, half * 1.643)
      box(chrome, 0, roofY + 0.112, z + v * half * 0.557, high * 1.761, 0.033, 0.055)
    }
  }
  if (kind === 'taxi') {
    box(black, 0, roofY + 0.021, 0.034, 0.558, 0.054, 0.243)
    box(0xf2a625, 0, roofY + 0.116, 0.034, 0.508, 0.161, 0.221)
    for (const s of sides) g.end(s, roofY + 0.115, 0.034 + s * 0.115, 0.481, 0.132, 'taxi')
  }
}

// Roll the shoulder in from the wheel arches, slope the bonnet towards the grille.
function shoulder(g, car, deck, bottom, front, rear) {
  const { l, w, body } = car,
    { box, face, rod } = g
  const low = w - 0.019
  face([-low, bottom, rear], [low, bottom, rear], [low, bottom, front], [-low, bottom, front], body)
  for (const s of sides) {
    face(
      [s * w, deck, -l + 0.156],
      [s * w, deck, l - 0.156],
      [s * low, bottom, front],
      [s * low, bottom, rear],
      body,
    )
    const zz = s === 1 ? front : rear
    const endHeight = deck + Math.min(0.054, (bottom - deck) * 0.47)
    const edge = l * 0.999,
      mid = w - 0.093
    face(
      [-low, bottom, zz],
      [low, bottom, zz],
      [mid, endHeight, s * edge],
      [-mid, endHeight, s * edge],
      body,
    )
    face(
      [-mid, deck, s * l],
      [mid, deck, s * l],
      [mid, endHeight, s * edge],
      [-mid, endHeight, s * edge],
      body,
    )
    for (const t of sides) {
      face(
        [t * mid, deck, s * l],
        [t * w, deck, s * (l - 0.156)],
        [t * low, bottom, zz],
        [t * mid, endHeight, s * edge],
        body,
      )
      if (abs(zz - l * s) > 0.51)
        rod(
          0x83898a,
          [t * (low - 0.134), bottom, zz],
          [t * (mid - 0.159), endHeight, s * edge],
          0.009,
        )
    }
  }
}

// Carved upper body and glazing. The two hatchbacks differ in roof, wheelbase,
// tailgate and pillar rake. The two-tone 4x4 carries its spare outside.
function passenger(g, car) {
  const { l, w, r, body, kind, front, rear, tag } = car
  const { box, rod, face, end, flank } = g
  const jeep = kind === 'jeep',
    sedan = kind === 'sedan',
    tall = kind === 'compact'
  const trim = 0x454e56
  const shortHatch = kind === 'hatch'
  const blueTouring = car.touring
  const deck = jeep ? 0.824 : 0.717,
    waist = jeep ? 1.175 : sedan ? 0.903 : shortHatch ? 1.163 : 0.953,
    top = jeep ? 1.732 : blueTouring ? 1.502 : sedan ? 1.368 : tall ? 1.492 : 1.638
  const wind = jeep ? 0.747 : blueTouring ? 1.277 : sedan ? 1.096 : 1.054,
    tail = jeep ? -l + 0.06 : sedan ? -1.617 : -l + 0.135
  const a = jeep ? 0.399 : blueTouring ? 0.296 : sedan ? 0.331 : 0.352,
    c = jeep ? tail + 0.173 : sedan ? -0.893 : tall ? tail + 0.218 : tail + 0.284
  const low = w - 0.026,
    high = w - (jeep ? 0.103 : blueTouring ? 0.133 : 0.186)
  lower(g, car, deck)
  // The rear-mounted tyre has a moulded cover, tread, centre disc and five lugs.
  if (jeep) {
    const pt = (i, d, b) => [
      -0.031 + Math.cos((i * PI) / 12) * d * 0.97,
      1.071 + Math.sin((i * PI) / 12) * d * 0.97,
      -l - b,
    ]
    // Revolve the cover profile so its outer radius rolls into the recessed cap.
    const ring = (col, path, material = 'solid') =>
      g.patch(
        32,
        path.length - 1,
        (u, v) => {
          const [radius, depth] = path[Math.round(v * (path.length - 1))]
          return pt(24 * u, radius, depth)
        },
        col,
        material,
      )
    ring(black, [
      [0.298, 0.024],
      [0.326, 0.066],
      [0.331, 0.107],
    ])
    ring(body, [
      [0.332, 0.077],
      [0.339, 0.13],
      [0.338, 0.218],
      [0.327, 0.267],
      [0.307, 0.289],
      [0.261, 0.302],
      [0.216, 0.302],
      [0.207, 0.294],
    ])
    ring(0x181a1b, [
      [0.209, 0.293],
      [0.2, 0.26],
      [0.176, 0.264],
    ])
    ring(0x4e5259, [
      [0.201, 0.292],
      [0.193, 0.303],
      [0.184, 0.302],
    ])
    // The dark convex centre reflects the road and overhead sky separately.
    ring(
      0x333a44,
      [
        [0.184, 0.286],
        [0.176, 0.312],
        [0.156, 0.343],
        [0.127, 0.357],
        [0.075, 0.363],
        [0.001, 0.364],
      ],
      'polished',
    )
    ring(
      0x252931,
      [
        [0.131, 0.358],
        [0.095, 0.368],
        [0.002, 0.375],
      ],
      'polished',
    )
    for (let i = 0; i < 6; i++) {
      const t = i * 4
      face(
        pt(t - 0.71, 0.151, 0.35),
        pt(t + 0.71, 0.151, 0.35),
        pt(t + 0.58, 0.168, 0.33),
        pt(t - 0.58, 0.168, 0.33),
        0x181c21,
      )
    }
    for (let j = 0; j < 5; j++) box(0x535a61, ...pt(j * 4.8, 0.083, 0.371), 0.016, 0.016, 0.014)
    ring(
      0x343a43,
      [
        [0.052, 0.376],
        [0.035, 0.383],
        [0.001, 0.386],
      ],
      'polished',
    )
    box(grille, -0.054, 0.775, -l - 0.054, 0.236, 0.294, 0.148)
    box(black, 0.396, 0.752, -l - 0.041, 0.228, 0.043, 0.077)
    for (const y of [0.73, 1.019]) box(trim, -0.602, y, -l - 0.027, 0.123, 0.038, 0.065)
  }
  for (const s of sides) {
    const frontEnd = s > 0
    // Crown of bonnet / boot lid and folded shoulder, curved in plan view.
    const base = frontEnd ? wind : tail,
      edge = s * l
    const h = jeep
      ? frontEnd
        ? 0.97
        : waist - 0.058
      : frontEnd
        ? 0.784
        : sedan
          ? 0.856
          : shortHatch
            ? 1.104
            : 0.899
    const rad = jeep ? 0.15 : 0.249
    const line = (u, v) => [
      u * (low - 0.092 * (1 - v)),
      h +
        (waist - h) * v +
        (blueTouring ? 0.058 : 0.031) * (1 - u * u) * sin(v * PI) +
        0.017 * (1 - u ** 4) * (1 - v),
      edge + (base - edge) * v - s * 0.063 * (1 - v) * u * u + s * 0.03 * (1 - u * u) * v,
    ]
    g.patch(16, 7, (u, v) => line(2 * u - 1, v), body)
    g.patch(
      10,
      3,
      (u, v) => {
        const x = 2 * u - 1,
          p = line(x, 0)
        return [
          x * (w - 0.094) * (1 - v) + p[0] * v,
          deck + (p[1] - deck) * v,
          edge * (1 - v) + p[2] * v + s * 0.016 * sin(v * PI),
        ]
      },
      body,
    )
    for (const t of sides) {
      const p = [t * w, deck, edge - s * 0.156],
        q = [t * (w - 0.094), deck, edge]
      face(p, q, line(t, 0), [t * (w - 0.024), h - 0.021, edge - s * rad], body)
      face(p, [t * (w - 0.024), h - 0.021, edge - s * rad], line(t, 1), [t * w, deck, base], body)
      face([t * (w - 0.024), h - 0.021, edge - s * rad], line(t, 0), line(t, 0.5), line(t, 1), body)
      if (frontEnd || sedan) {
        const seam = (v, d) => {
          const p = line(t * (0.819 + 0.038 * v), v)
          p[1] += d
          return p
        }
        for (let i = 0; i < 6; i++)
          rod(0x2c3036, seam(i / 6, 0.003), seam((i + 1) / 6, 0.003), 0.007)
      }
    }
    g.patch(
      6,
      3,
      (u, v) => [
        s * (w + (low - w) * v + 0.009 * sin(v * PI) * sin(u * PI)),
        deck + v * (waist - deck),
        tail + (wind - tail) * u,
      ],
      body,
    )
    if (!frontEnd && !sedan) {
      // Tailgate slightly convex in plan. Carve the recess just above the handle.
      g.patch(
        10,
        4,
        (u, v) => {
          const q = u * 2 - 1
          return [
            q * (w - 0.111),
            0.49 + v * (deck - 0.49),
            -l - 0.002 - 0.029 * (1 - q * q) * sin(PI * v),
          ]
        },
        body,
      )
    }
    // Layered bumper with wraparound corners, rub strips and reflectors.
    const f = jeep ? trim : body
    const bumper = jeep ? (frontEnd ? 0.446 : 0.532) : 0.378
    const corner = (t, u, v, d = 0) => [
      t * (w - 0.204 + (0.222 + d) * sin((u * PI) / 2)),
      bumper + v,
      s * (l - 0.133 + (0.225 + d) * cos((u * PI) / 2)),
    ]
    const levels = [
      [-0.131, -0.045],
      [-0.078, 0],
      [0.059, 0.015],
      [0.127, -0.004],
      [0.149, -0.033],
    ]
    for (let j = 1; j < levels.length; j++) {
      const [b, d] = levels[j - 1],
        [y, e] = levels[j],
        col = j === 1 ? grille : f
      g.patch(
        10,
        1,
        (u, v) => {
          const t = u * 2 - 1,
            p = corner(t, 0, b + v * (y - b), d + v * (e - d))
          p[2] += s * 0.013 * (1 - t * t)
          return p
        },
        col,
      )
      for (const t of sides)
        g.patch(6, 1, (u, v) => corner(t, u, b + v * (y - b), d + v * (e - d)), col)
    }
    if (frontEnd) {
      const y = jeep ? 0.746 : 0.647
      box(black, 0, y, edge + 0.017, w * 0.896, 0.209, 0.044)
      for (let i = -2; i <= 2; i++)
        box(i === 2 ? chrome : grille, 0, y + i * 0.04, edge + 0.044, w * 0.874, 0.016, 0.015)
      g.patch(
        16,
        4,
        (u, v) => {
          const r = [0.41, 0.68, 0.864, 1, 0.988][Math.round(v * 4)]
          return [
            cos(u * 2 * PI) * 0.061 * r,
            y + sin(u * 2 * PI) * 0.04 * r,
            edge + 0.056 + 0.017 * sin(v * PI),
          ]
        },
        chrome,
      )
      box(black, 0, y, edge + 0.051, 0.079, 0.052, 0.004)
      box(black, 0, bumper, edge + 0.112, w * 1.65, 0.087, 0.016)
      for (const t of sides) {
        const lampPt = (u, v) => {
          const q = 2 * u - 1,
            j = 2 * v - 1,
            k = q ** 6 * j ** 6
          const x = u - 0.052 * q * k,
            b = v - 0.083 * j * k
          return [
            t * (w * 0.456 + x * (w * 0.585)),
            y + 0.174 * (b - 0.5) + 0.021 * x * x,
            l + 0.064 - 0.218 * x ** 7 + 0.018 * (1 - j * j),
          ]
        }
        g.patch(11, 6, lampPt, white, 'optic')
        g.patch(
          12,
          1,
          (u, v) => {
            const p = lampPt(u, 0.016 + v * 0.067)
            p[2] += 0.004
            return p
          },
          chrome,
        )
        if (blueTouring) {
          for (const band of [0, 1])
            g.patch(
              10,
              1,
              (u, v) => {
                const p = lampPt(0.776 + u * 0.207, band ? 0.859 + v * 0.052 : 0.076 + v * 0.056)
                p[2] += 0.008
                return p
              },
              chrome,
            )
          rod(chrome, [t * 0.794, 0.361, l + 0.078], [t * 0.837, 0.731, l - 0.046], 0.024)
          rod(0x363841, [t * 0.79, 0.358, l + 0.053], [t * 0.832, 0.733, l - 0.073], 0.04)
        }
        box(lamp, t * 0.622, bumper, edge + 0.106, 0.082, 0.054, 0.019)
      }
    } else {
      if (!jeep) {
        const ey = shortHatch ? 0.971 : 0.726
        // Raised oval escutcheon with a bright rim and an inset centre.
        g.patch(
          16,
          3,
          (u, v) => {
            const radius = [0.32, 0.82, 1, 0.92][Math.round(v * 3)]
            return [
              0.068 * cos(u * 2 * PI) * radius,
              ey + 0.043 * sin(u * 2 * PI) * radius,
              -l - 0.032 - 0.022 * sin(v * PI),
            ]
          },
          chrome,
        )
        g.patch(
          14,
          2,
          (u, v) => [0.058 * cos(PI * 2 * u) * v, ey + 0.037 * sin(PI * 2 * u) * v, -l - 0.042],
          0x353e48,
        )
        rod(chrome, [-0.031, ey - 0.014, -l - 0.049], [0.029, ey + 0.014, -l - 0.049], 0.008)
        box(grille, 0, 0.653, -l - 0.03, 0.41, 0.028, 0.032)
        box(0xb3b8bc, 0.397, 0.654, -l - 0.021, 0.123, 0.022, 0.027)
      }
      if (jeep || shortHatch) rearPanel(g, car, trim)
      for (const t of sides) {
        rearLens(g, car, t)
        if (!jeep) box(brake, t * 0.626, bumper, -l - 0.107, 0.118, 0.047, 0.016)
      }
      if (!jeep) {
        const tip = (u, d, t) => [
          0.449 + 0.035 * d * cos(2 * PI * u),
          bumper - 0.143 + 0.028 * d * sin(2 * PI * u),
          -l - t,
        ]
        g.patch(10, 1, (u, v) => tip(u, 1, -0.109 + 0.185 * v), 0x737674)
        g.patch(10, 1, (u, v) => tip(u, 0.8 + 0.2 * v, 0.076), 0xa1a1a2)
        g.patch(10, 1, (u, v) => tip(u, 0.81 * v, 0.064 + 0.011 * v), black)
      }
    }
    const px = jeep && !frontEnd ? 0.381 : 0
    box(grille, px, bumper, s * (l + 0.118), 0.432, 0.16, 0.04)
    end(s, bumper, s * (l + 0.14), 0.394, 0.134, tag, 0xe1e3e4, px)
    // Wheel lip and scuff guards wrap around each opening of the sill.
    for (const axle of [front, rear]) {
      const pt = (i, d, depth) => [
        s * (w + depth),
        r + (r + d) * sin((PI * i) / 14),
        axle + (r + d) * cos((PI * i) / 14),
      ]
      for (let i = 0; i < 14; i++) {
        face(
          pt(i, 0.03, 0.038),
          pt(i + 1, 0.03, 0.038),
          pt(i + 1, 0.083, 0.027),
          pt(i, 0.083, 0.027),
          f,
        )
        face(
          pt(i, 0.083, 0.027),
          pt(i + 1, 0.083, 0.027),
          pt(i + 1, 0.103, -0.005),
          pt(i, 0.103, -0.005),
          f,
        )
        face(
          pt(i, 0.03, 0.038),
          pt(i + 1, 0.03, 0.038),
          pt(i + 1, 0.03, -0.028),
          pt(i, 0.03, -0.028),
          grille,
        )
      }
    }
    const gap = front - rear - 2 * r - 0.091,
      mid = (front + rear) * 0.5
    box(f, s * (w + 0.007), jeep ? 0.446 : 0.297, mid, 0.036, jeep ? 0.285 : 0.064, gap)
    if (jeep) {
      for (const y of [0.364, 0.445, 0.526])
        box(0x85878b, s * (w + 0.027), y, mid, 0.023, 0.027, gap)
      for (const t of sides) box(trim, s * (w + 0.007), 0.433, t * (l - 0.202), 0.033, 0.233, 0.167)
      box(black, s * w, 0.277, mid, 0.171, 0.064, gap * 0.931)
      box(chrome, s * (w + 0.086), 0.291, mid, 0.021, 0.039, gap * 0.87)
      box(chrome, s * (w + 0.029), 0.755, mid, 0.013, 0.017, gap)
      box(0x393d42, s * (w + 0.019), 0.74, mid, 0.025, 0.046, gap)
      for (const j of [-1, 1]) {
        const z = j < 0 ? rear - 0.51 : front + 0.5
        box(trim, s * (w + 0.011), 0.492, z, 0.028, 0.16, 0.183)
        box(0x7a8186, s * (w + 0.03), 0.527, z, 0.017, 0.017, 0.178)
      }
      for (const z of [front + 0.388, rear - 0.383])
        box(0xff8721, s * (w + 0.016), 0.804, z, 0.018, 0.038, 0.084)
    }
    const y = jeep ? 0.832 : 0.735
    g.patch(
      12,
      1,
      (u, t) => [s * (w + 0.018), y - 0.015 + t * 0.031, (u - 0.5) * l * 1.74],
      jeep ? trim : grille,
    )
    g.patch(12, 1, (u, t) => [s * (w + 0.022), y + 0.006 + t * 0.009, (u - 0.5) * l * 1.74], chrome)
    const pivot = jeep ? -0.506 : -0.199
    for (const z of [wind - 0.102, pivot, ...(jeep ? [] : [rear + 0.147])]) {
      const inner = Math.abs(z - rear) < 0.53
      rod(black, [s * (w - 0.022), waist, z], [s * (w + 0.005), deck, z], 0.008)
      rod(
        black,
        [s * (w + 0.005), deck, z],
        [s * (w + 0.005), inner ? 0.599 : 0.311, inner ? z + 0.162 : z],
        0.008,
      )
      if (z < pivot + 0.047) {
        box(grille, s * (w - 0.001), waist - 0.114, z + 0.151, 0.037, 0.05, 0.171)
        box(jeep ? black : chrome, s * (w + 0.021), waist - 0.107, z + 0.149, 0.025, 0.026, 0.156)
      }
    }
    // Arched glass, curved pillars, rolled roof and window seals. The
    // longitudinal and transverse profiles share their boundary curves.
    const last = frontEnd ? a : c
    const hatch = !jeep && !tall && !sedan
    const crown = jeep ? 0.023 : 0.045,
      bow = jeep ? 0.039 : blueTouring ? 0.165 : 0.086
    const screen = (u, t, d = 0) => {
      const q = 1 - u * u
      return [
        u * (low + (high - low) * t + 0.024 * sin(PI * t)),
        waist + t * (top - waist) + q * t * crown,
        base + (last - base) * t + s * (d + q * bow * (0.47 + 0.53 * t) + 0.021 * sin(t * PI)),
      ]
    }
    const curve = (u, t, r) => {
      const i = u * 2 - 1,
        j = t * 2 - 1
      const k = i ** 6 * j ** 6
      return [u - r * i * k, t - 1.58 * r * j * k]
    }
    const glassLayer = (edge, bottom, upper, d, col, id, radius) =>
      g.patch(
        12,
        7,
        (u, v) => {
          const [i, j] = curve(u, v, radius)
          const x = i * 2 - 1
          const arch = frontEnd ? 0 : x * x * (0.04 - 0.093 * j)
          return screen(
            x * edge * (1 - (frontEnd ? 0 : 0.02 * j)),
            bottom + j * (upper - bottom) + arch,
            d,
          )
        },
        col,
        id,
      )
    g.patch(8, 5, (u, v) => screen(2 * u - 1, v), body)
    glassLayer(jeep ? 0.914 : 0.953, 0.032, 0.977, 0.011, 0x101317, 'solid', 0.047)
    glassLayer(
      jeep ? 0.877 : 0.913,
      0.067,
      0.913,
      0.024,
      0xffffff,
      frontEnd ? 'glass' : jeep || hatch ? 'privacy' : 'side',
      0.052,
    )
    for (const t of sides) {
      for (let i = 0; i < 4; i++)
        rod(body, screen(t * 0.992, i / 4), screen(t * 0.992, (i + 1) / 4), 0.048)
      if (frontEnd) {
        rod(black, screen(t * 0.484, 0.087, 0.037), screen(t * 0.484 - 0.414, 0.144, 0.037), 0.014)
        rod(
          black,
          screen(t * 0.484 + 0.024, 0.064, 0.031),
          screen(t * 0.484 - 0.155, 0.127, 0.041),
          0.013,
        )
      }
    }
    if (!frontEnd) {
      windowDetails(g, car, screen, tail)
      // Fine heating traces and rubber gasket follow the rear screen's curvature.
      for (let j = 0; j < 8; j++) {
        const y = 0.183 + 0.09 * j
        g.patch(
          6,
          1,
          (u, v) => screen((u - 0.5) * (jeep ? 1.58 : 1.65), y + v * 0.004, 0.029),
          0x42383a,
        )
      }
      g.patch(
        12,
        2,
        (u, v) => {
          const x = u * 2 - 1
          return screen(
            x * 0.762,
            0.914 - 0.033 * x * x + v * 0.077,
            0.023 + 0.019 * Math.sin(v * PI),
          )
        },
        0x191a1f,
      )
      if (jeep || tall) {
        const radius = 0.039
        const sticker = (i, r) =>
          screen(
            0.647 + (cos((i * PI) / 6) * r) / low,
            0.236 + (sin((i * PI) / 6) * r) / (top - waist),
            0.038,
          )
        for (let j = 0; j < 12; j++) {
          face(
            sticker(j, radius),
            sticker(j + 1, radius),
            sticker(j + 1, radius * 0.72),
            sticker(j, radius * 0.72),
            0xc0c9bd,
          )
          face(
            sticker(j, radius * 0.72),
            sticker(j + 1, radius * 0.72),
            sticker(j, 0),
            null,
            0x58819b,
          )
        }
      }
      if (!hatch && !jeep) box(brake, 0, top + crown - 0.033, c - bow - 0.042, 0.298, 0.028, 0.042)
      if (!sedan) {
        rod(black, screen(0.034, 0.086, 0.041), screen(-0.702, 0.152, 0.042), 0.018)
        for (let i = 0; i < 3; i++)
          rod(
            black,
            screen(-0.223 - 0.171 * i, 0.114 + 0.016 * i, 0.047),
            screen(-0.394 - 0.171 * i, 0.13 + 0.016 * i, 0.047),
            0.015,
          )
      }
    }
    const pane = (z, t, d = 0) => [
      s * (low + (high - low) * t + d + 0.024 * sin(PI * t)),
      waist + t * (top - waist),
      z,
    ]
    const sidePane = (z0, z1, z2, z3, d, col, id = 'solid', inset = 0.054) => {
      const glass = id !== 'solid'
      g.patch(
        5,
        5,
        (u, v) => {
          const [i, j] = d ? curve(u, v, glass ? 0.046 : 0.031) : [u, v]
          const z = (z0 + (z1 - z0) * i) * (1 - j) + (z3 + (z2 - z3) * i) * j
          return pane(z, inset + (1 - 2 * inset) * j, d + (glass ? 0.009 * sin(i * PI) : 0))
        },
        col,
        id,
      )
    }
    sidePane(tail, wind, a, c, 0, body, 'solid', 0)
    sidePane(tail + 0.063, wind - 0.058, a - 0.015, c + 0.062, 0.009, black, 'solid', 0.029)
    sidePane(pivot + 0.039, wind - 0.125, a - 0.071, pivot + 0.011, 0.019, 0xffffff, 'side', 0.072)
    sidePane(
      tail + (jeep ? 0.135 : 0.18),
      pivot - 0.06,
      pivot - 0.107,
      c + 0.147,
      0.019,
      0xd4d8d9,
      jeep ? 'privacy' : 'side',
      0.072,
    )
    for (let i = 0; i < 3; i++) {
      const p = (t) => pane(pivot - 0.031 * t, t * 0.947, 0.024)
      rod(jeep ? body : black, p(i / 3), p((i + 1) / 3), 0.045)
    }
    rod(
      jeep ? 0x383c40 : chrome,
      pane(tail + 0.107, 0.027, 0.01),
      pane(wind - 0.079, 0.027, 0.01),
      0.019,
    )
    if (jeep) {
      rod(chrome, pane(tail + 0.136, 0.044, 0.025), pane(wind - 0.135, 0.044, 0.025), 0.011)
      for (const z of [pivot - 0.064, pivot + 0.026]) {
        const trace = (t) => pane(z - 0.03 * t, t * 0.887 + 0.044, 0.028)
        for (let i = 0; i < 4; i++) rod(0x7c7e82, trace(i / 4), trace((i + 1) / 4), 0.009)
      }
    }
    mirror(g, s, w, waist + 0.113, wind - 0.268, false, jeep ? grille : body)
    const roof = (u, v) => {
      const q = 1 - u * u,
        d = sin(PI * v)
      return [
        u * (high + 0.046 * d),
        top + crown * q + (jeep ? 0.043 : 0.083) * d * (0.54 + 0.46 * q) + 0.022 * (1 - u ** 6),
        c + (a - c) * v + bow * q * (2 * v - 1),
      ]
    }
    if (frontEnd) g.patch(18, 12, (u, v) => roof(2 * u - 1, v), body)
    // Rolled perimeter with a rubber drip rail on each side.
    const sill = (v, t) => {
      const p = pane(c + (a - c) * v, 1)
      const q = roof(s, v)
      return [
        p[0] + (q[0] - p[0]) * t + s * 0.017 * sin(t * PI),
        p[1] + (q[1] - p[1]) * t,
        p[2] + (q[2] - p[2]) * t,
      ]
    }
    g.patch(8, 3, sill, body)
    for (let i = 0; i < 8; i++) {
      const p = (t) => roof(0.917 * s, t)
      rod(jeep ? black : 0x28252c, p(i / 8), p((i + 1) / 8), jeep ? 0.018 : 0.009)
    }
    g.patch(
      12,
      2,
      (x, t) => {
        const u = 2 * x - 1,
          p = screen(u, 1),
          q = roof(u, frontEnd ? 1 : 0)
        return [p[0], p[1] * (1 - t) + q[1] * t, p[2] + s * 0.008 * sin(PI * t)]
      },
      body,
    )
    if (!frontEnd && hatch) {
      const wing = (u, v) => {
        const p = roof(u, 0.024)
        return [p[0], p[1] + 0.012 + 0.033 * v - 0.008 * v * v, p[2] - 0.153 * v]
      }
      g.patch(10, 3, (u, v) => wing(2 * u - 1, v), body)
      g.patch(
        10,
        1,
        (u, v) => {
          const p = wing(2 * u - 1, 1)
          p[1] -= v * 0.031
          return p
        },
        body,
      )
      const stop = (u, v, scale, depth) => {
        const end = 2 * u - 1
        const p = wing(end * 0.234 * scale, 1)
        return [
          p[0],
          p[1] - 0.016 + (v - 0.5) * 0.034 * scale * (1 - 0.44 * end ** 6),
          p[2] - depth,
        ]
      }
      g.patch(12, 3, (u, v) => stop(u, v, 1.147, 0.005), 0x32141c)
      g.patch(12, 3, (u, v) => stop(u, v, 1, 0.01), 0xbe0a1c, car.lit ? 'stopBar' : 'solid')
      if (car.lit)
        for (let j = 0; j < 17; j++) {
          const p = stop((j + 0.5) / 17, 0.566, 1, 0.013)
          box(0xfd9042, ...p, 0.008, 0.009, 0.004)
        }
    }
    if ((jeep && !car.bareRoof) || tall) {
      const x = s * (high - 0.086)
      for (const z of [a - 0.22, c + 0.229]) box(grille, x, top + 0.079, z, 0.071, 0.07, 0.187)
      const p = (t) => [x, top + 0.113 + 0.024 * sin(PI * t), c + 0.151 + t * (a - c - 0.302)]
      for (let i = 0; i < 4; i++) rod(0x39383b, p(i * 0.25), p((i + 1) * 0.25), 0.035)
    }
  }
  if (!sedan) rod(black, [-0.158, top + 0.092, c + 0.29], [-0.158, top + 0.283, c + 0.103], 0.009)
}

function auto(g, car) {
  const { kind, w, l, body, number } = car
  const { box, flank } = g
  const pickup = kind === 'pickup',
    wagon = kind === 'wagon',
    taxi = kind === 'taxi'
  const deck = pickup ? 0.846 : 0.773,
    bottom = pickup ? 1.027 : wagon ? 0.956 : 0.916
  const front = pickup ? 1.201 : 1.094,
    rear = pickup ? -0.895 : wagon ? -2.105 : -1.617
  lower(g, car, deck)
  shoulder(g, car, deck, bottom, front, rear)
  cab(g, car, {
    bottom,
    top: pickup ? 1.649 : wagon ? 1.533 : 1.376 + (number % 4) * 0.013,
    front,
    rear,
    upperFront: pickup ? 0.812 : 0.443,
    upperRear: pickup ? -0.822 : wagon ? -1.909 : -1.04,
    upperWidth: w - (pickup ? 0.098 : 0.146),
    divisions: pickup
      ? [0.044, 0.497, 0.948]
      : wagon
        ? [0.047, 0.308, 0.634, 0.953]
        : [0.067, 0.512, 0.945],
  })
  for (const s of sides) {
    box(0x444a4d, s * (w + 0.009), bottom - 0.21, 0, 0.029, 0.038, 2 * l - 0.627)
    box(chrome, s * (w + 0.019), bottom - 0.195, 0, 0.016, 0.013, 2 * l - 0.611)
    if (taxi) {
      flank(s, s * (w + 0.037), bottom - 0.209, 0, l * 1.705, 0.098, 'check')
      flank(s, s * (w + 0.032), bottom - 0.349, 0.528, 0.618, 0.161, 'door')
    }
    if (pickup) {
      box(body, s * (w - 0.066), 1.037, -1.601, 0.151, 0.198, 1.549)
      box(black, s * (w - 0.066), 1.146, -1.601, 0.144, 0.028, 1.542)
      box(chrome, s * (w + 0.023), 0.297, -0.03, 0.111, 0.089, 2.096)
    }
  }
  if (pickup) {
    box(0x28262a, 0, 1.024, -1.624, 1.531, 0.043, 1.392)
    for (let i = -6; i <= 6; i++) box(0x3d3d42, i * 0.114, 1.051, -1.626, 0.038, 0.016, 1.314)
    box(body, 0, 0.972, -2.382, 1.696, 0.307, 0.118)
    box(black, 0, 1.056, -2.448, 0.25, 0.047, 0.028)
    box(black, 0, 1.13, -2.385, 1.695, 0.027, 0.129)
  }
  fittings(g, car)
}

function publicTransport(g, car) {
  const { kind, w, l, stripe, body } = car
  const { box, flank, rod } = g
  const coach = kind === 'coach',
    deck = coach ? 1.569 : 0.948,
    bottom = coach ? 1.957 : 1.102
  const front = l - (coach ? 0.111 : 0.344),
    rear = -l + 0.111
  const top = coach ? 3.176 : 2.003
  lower(g, car, deck)
  shoulder(g, car, deck, bottom, front, rear)
  cab(g, car, {
    bottom,
    top,
    front,
    rear,
    upperFront: l - (coach ? 0.296 : 0.697),
    upperRear: -l + 0.222,
    upperWidth: w - (coach ? 0.076 : 0.101),
    divisions: coach
      ? [0.026, 0.156, 0.278, 0.4, 0.522, 0.644, 0.766, 0.87, 0.974]
      : [0.04, 0.249, 0.478, 0.735, 0.961],
  })
  for (const s of sides) {
    const x = w * s
    // Side graphics stop at the edges of both wheel arches.
    const radius = car.r + 0.056
    for (const [a, b] of [
      [-l + 0.17, car.rear - radius],
      [car.rear + radius, car.front - radius],
      [car.front + radius, l - 0.17],
    ]) {
      box(stripe, x, 0.76, (a + b) / 2, 0.024, coach ? 0.338 : 0.252, b - a)
      box(coach ? 0xe6ad45 : 0xf0cf73, x, 0.538, (a + b) / 2, 0.025, 0.063, b - a)
      if (!coach) box(stripe, x, 0.41, (a + b) / 2, 0.027, 0.113, b - a)
    }
    if (!coach)
      for (const z of [car.front, car.rear]) box(stripe, x, 0.787, z, 0.024, 0.197, 2 * radius)
    if (coach) {
      // Cream coach, blue skirts, baggage doors, curbside passenger entry and air vents.
      box(stripe, x, 1.429, 0, 0.019, 0.144, 2 * l - 0.343)
      flank(s, x + s * 0.033, 1.166, -0.356, 4.096, 0.439, 'coachName')
      for (let j = 0; j < 4; j++) {
        box(0x625d51, x + s * 0.021, 0.897, (j - 1.5) * 1.335, 0.013, 0.778, 0.022)
        box(chrome, x + s * 0.043, 0.689, (j - 1.5) * 1.335 + 0.187, 0.045, 0.046, 0.22)
      }
      for (let k = 0; k < 7; k++)
        box(grille, x + s * 0.029, 0.914 + k * 0.072, -4.149, 0.035, 0.029, 1.448)
      for (let j = 0; j < 6; j++)
        box(amber, x + s * 0.033, 0.527, -4.91 + j * 1.852, 0.035, 0.047, 0.125)
      if (s === -1) {
        box(0x253242, x - 0.021, 1.701, 4.335, 0.106, 2.539, 1.041)
        for (const t of sides) {
          const z = 4.335 + t * 0.248
          flank(s, x - 0.084, 2.203, z, 0.398, 1.275, 'side')
          box(blue, x - 0.083, 0.962, z, 0.043, 0.757, 0.41)
        }
        box(black, x - 0.176, 0.316, 4.34, 0.421, 0.104, 1.114)
      }
    } else {
      box(0x5a6371, x + s * 0.023, 0.898, -1.209, 0.021, 0.029, 1.692)
      box(black, x + s * 0.022, 0.313, 0.47, 0.168, 0.072, 1.076)
      flank(s, x + s * 0.039, 0.749, -0.121, 1.034, 0.194, 'route')
      // Pinstripes curve up the rear pillar.
      for (const k of [-1, 0, 1])
        rod(
          k === 0 ? 0xf1b22e : stripe,
          [x, 0.734 + 0.078 * k, -1.43],
          [x, 0.815 + 0.078 * k, -2.317],
          0.043,
        )
    }
    const band = s === 1 ? 0.919 : 0.846,
      z = s * (l + 0.021)
    if (!coach) {
      box(stripe, 0, band, z, 1.632, 0.155, 0.023)
      box(amber, 0, band + 0.092, z, 1.642, 0.025, 0.021)
    } else if (s < 0) {
      for (let k = 0; k < 4; k++) box(grille, 0, 1.066 + k * 0.092, z, 1.616, 0.051, 0.028)
      g.end(-1, 1.723, -l - 0.044, 2.011, 0.314, 'coachName')
    } else {
      for (const k of sides) {
        rod(stripe, [0, 1.287, l + 0.031], [k * (w - 0.153), 1.453, l + 0.032], 0.077)
        rod(amber, [0, 1.357, l + 0.034], [k * (w - 0.153), 1.526, l + 0.032], 0.045)
        box(black, k * 0.709, 1.774, l - 0.036, 0.593, 0.174, 0.077)
        for (const n of [-1, 0, 1])
          box(chrome, k * 0.709 + n * 0.156, 1.774, l + 0.014, 0.054, 0.104, 0.044)
      }
      box(chrome, 0, 1.343, l + 0.083, 0.18, 0.161, 0.035)
      box(stripe, 0, 1.343, l + 0.107, 0.12, 0.094, 0.026)
    }
  }
  if (coach) {
    box(0xe5dfca, 0, 3.402, -1.073, 1.626, 0.314, 3.492)
    for (let i = 0; i < 17; i++) box(0x575c65, 0, 3.565, -2.615 + i * 0.184, 1.147, 0.03, 0.079)
    for (const z of [-4.11, 2.368]) box(chrome, 0, 3.29, z, 0.98, 0.094, 0.86)
    for (const s of sides)
      for (let j = 0; j < 5; j++)
        box(s === 1 ? amber : brake, (j - 2) * 0.409, 3.193, s * (l - 0.234), 0.151, 0.057, 0.1)
  }
  fittings(g, car)
}

function parking(city) {
  const rand = random(30311),
    cars = []
  const pick = (arr) => arr[Math.floor(rand() * arr.length)]
  function park(m, side, kind, color, accent, reverse = false) {
    const [length, width, r, front, rear] = sizes[kind],
      l = length / 2,
      w = width / 2
    if (m - l < 8 || m + l > 2817 || underBridge(m - l) || underBridge(m + l)) return
    // Keep market stalls, ceremonial squares, turns and pedestrian crossings open.
    if ((m > 1418 && m < 1618) || (m > 2082 && m < 2415 && (m < 2120 || m > 2181 || side === 1)))
      return
    if (side < 0 && m > 190 && m < 305) return
    if (nodes.some((n) => n.i && abs(n.meter - m) < 12.7 + l)) return
    const sec = profileAt(m),
      curb = side === 1 ? sec.left : sec.right
    if (profileAt(m - l) !== sec || profileAt(m + l) !== sec) return
    // The park at Villarroel has trees close to the line of the kerb.
    // West of Bolívar, the simplified pavement cuts inside the bend on Petot.
    let margin = curb < 3.6 ? 0.264 : 0.311
    if (side < 0 && m > 195 && m < 284) margin = 1.447
    if (side < 0 && m > 2737 && m < 2757) margin = 0.796
    const offset = curb - w - margin - rand() * 0.071
    if (offset - w < 0.9) return
    if (
      cars.some(
        (v) =>
          abs(v.m - m) < v.l + l + (v.side === side ? 0.944 : 6.61) &&
          (v.side === side || curb < 5),
      )
    )
      return
    const p = sample(m),
      x = p.x + side * offset * cos(p.yaw),
      z = p.z - side * offset * sin(p.yaw)
    const yaw = p.yaw + ((side === 1) !== reverse ? PI : 0) + (rand() - 0.5) * 0.018
    const c = cos(yaw),
      s = sin(yaw)
    for (const t of [-l, 0, l]) {
      // Probe both extremities against the actual curbline and mapped intersections.
      const a = x + s * t,
        b = z + c * t
      const outward = Math.max(0, 2.87 - offset) * side
      if (!clear(a + cos(p.yaw) * outward, b - sin(p.yaw) * outward)) return
      for (const d of [-w - 0.185, w + 0.185]) {
        const u = a + c * d,
          v = b - s * d,
          hit = nearest(u, v)
        if (hit.dist > curb - 0.027 || hit.dist < 0.8 || city.blocked(u, v)) return
      }
    }
    const number = cars.length,
      coach = kind === 'coach'
    const body = color ?? (coach ? 0xf3e6bf : kind === 'micro' ? white : pick(paint))
    const stripe = accent ?? (coach ? blue : pick(stripes))
    cars.push({
      kind,
      m,
      side,
      x,
      z,
      c,
      s,
      l,
      w,
      body,
      r,
      front,
      rear,
      stripe,
      number,
      tag: 'tag' + (number % 11),
      destination: number % 2 ? 'market' : 'center',
    })
  }
  park(1722, 1, 'micro', white, blue)
  park(2159, -1, 'micro', white, 0xc14825)
  park(2174, -1, 'sedan', 0x8d999d)
  park(2700, -1, 'sedan', white)
  park(2716, 1, 'sedan', 0xb03c2f)
  park(2747, -1, 'wagon', 0x435677)
  for (const m of [1641, 1758, 1854, 1954, 2038, 2431, 2523, 2618, 2807])
    park(m, rand() < 0.5 ? 1 : -1, pick(['sedan', 'taxi', 'wagon']))
  // Adolfo Mier, looking past the pharmacy to Presidente Montes. These
  // placements are relative to the corrected camera at 2268.87 / -1.33 m.
  function place(m, offset, kind, body, angle = 0, extra = 0) {
    const p = sample(m),
      [length, width, r, front, rear] = sizes[kind]
    const x = p.x + offset * cos(p.yaw) + extra * sin(p.yaw),
      z = p.z - offset * sin(p.yaw) + extra * cos(p.yaw)
    const number = cars.length
    cars.push({
      m,
      side: Math.sign(offset),
      x,
      z,
      c: cos(p.yaw + angle),
      s: sin(p.yaw + angle),
      l: length / 2,
      w: width / 2,
      r,
      front,
      rear,
      body,
      kind,
      number,
      tag: 'tag' + (number % 11),
    })
  }
  place(2254.2, -4.67, 'hatch', 0xd9dbd1, PI)
  place(2262.8, -4.62, 'jeep', 0x273238, 0.012)
  place(2270.37, -4.326, 'sedan', 0x1e2750, 0.113)
  cars.at(-1).touring = true
  place(2277.43, -4.493, 'jeep', 0x650b14, 0.059)
  cars.at(-1).bareRoof = true
  cars.at(-1).lit = true
  place(2282.09, -4.557, 'compact', 0x819cb4, -0.046)
  place(2281.03, -1.407, 'hatch', 0x080a0b, -0.054)
  cars.at(-1).lit = true
  // The uphill continuation is visible beyond the corner where the parade turns.
  place(2294.8, 0.57, 'hatch', 0x201922, -0.025, 17.37)
  cars.at(-1).lit = true
  place(2294.8, -1.67, 'compact', 0xbebdb3, -0.036, 12.9)
  place(2294.8, -2.05, 'sedan', 0x7f7c72, -0.036, 21.8)
  place(2294.8, -2.35, 'hatch', white, -0.036, 28.3)
  place(2294.8, -2.68, 'jeep', 0x5a3431, -0.036, 43.3)
  place(2294.8, -3.42, 'compact', white, -0.036, 51.9)
  // La calle transversal al norte de Mier se ve desde la ochava del banco.
  for (const [dist, lateral, kind, tone, turn] of [
    [22.8, -2.29, 'sedan', 0xedeade, 0.011],
    [31.83, -1.43, 'micro', 0xa6211a, -0.055],
    [38.26, 2.14, 'wagon', 0x8e9891, PI - 0.1],
    [49.78, -0.46, 'compact', 0x8b6559, -0.05],
    [60.55, 4, 'jeep', white, PI - 0.07],
    [73.29, 0.68, 'compact', 0x38525f, -0.05],
  ]) {
    place(2295.4, lateral, kind, tone, turn, -dist)
    cars.at(-1).extension = 100 + Math.floor(dist / 30)
  }
  // Velasco Galvarro. Se dejan libres la bocacalle y ambos pasos del mercado.
  for (const [off, z, kind, color] of [
    [-16, -2.86, 'micro', white],
    [-22.48, -2.65, 'compact', 0x984439],
    [-26.81, 1.3, 'sedan', 0x96a6ae],
    [-33, -2.17, 'wagon', 0x284456],
    [-39, 1.87, 'micro', white],
    [-46, -2.91, 'jeep', 0xcabfa3],
    [-48, 1.94, 'compact', white],
    [-57.61, 1.75, 'micro', 0xa4422d],
    [-73, -2.87, 'sedan', white],
    [9.64, 2.21, 'compact', 0x3e6369],
    [18, -2.75, 'sedan', white],
    [21.81, 1.48, 'micro', white],
    [32.57, -1.35, 'wagon', 0xc8c8bb],
    [47, 1.95, 'hatch', 0x762f34],
    [56, 1.73, 'jeep', white],
    [66, -1.82, 'micro', white],
  ]) {
    place(1603, off, kind, color, Math.sign(z) * PI * 0.5 + 0.009, z)
    cars.at(-1).extension = 160 + Math.floor(off / 30)
  }
  place(2125.74, -4.73, 'micro', white, 0.009)
  Object.assign(cars.at(-1), { stripe: 0xb44929, destination: 'center' })
  // Diagonal bays on the three plaza fronts. Leave clear gaps for crossings,
  // promenade entrances, and the street-level viewpoints along these blocks.
  const cityCars = [
    'sedan',
    'compact',
    'wagon',
    'sedan',
    'hatch',
    'jeep',
    'wagon',
    'compact',
    'sedan',
    'hatch',
  ]
  const cityPaint = [
    0xb4b4af,
    0x465665,
    white,
    0x31343c,
    0x6e7377,
    0x872d30,
    0x9dabad,
    white,
    0x294436,
    0xcdc8bc,
    0x29333f,
    0xaea7a0,
  ]
  const bayRand = random(21175)
  for (const [start, count, step, angle, gaps] of plazaBays) {
    for (let i = 0; i < count; i++) {
      if (gaps.includes(i)) continue
      const m = start + step * i
      const kind =
        i === 0 && start < 2200 ? 'pickup' : cityCars[Math.floor(bayRand() * cityCars.length)]
      const body = kind === 'pickup' ? white : cityPaint[Math.floor(bayRand() * cityPaint.length)]
      const yaw = angle + 0.048 * (bayRand() - 0.5)
      const [len, width] = sizes[kind]
      const lateral = 6.05 - 0.5 * (len * sin(yaw) + width * cos(yaw)) - bayRand() * 0.089
      place(m, lateral, kind, body, yaw + (bayRand() < 0.54 ? PI : 0))
    }
  }
  place(2312, -2.361, 'sedan', white, 0.016)
  place(2323.57, -2.624, 'sedan', 0xb5bdc3, 0.012)
  place(2358.3, -3.016, 'sedan', white, 0.004)
  // Trufis past the counters on Bolívar and along the sides of the forecourt.
  function minibus(m, x, z, yaw, stripe) {
    place(m, 0, 'micro', white)
    Object.assign(cars.at(-1), { x, z, s: sin(yaw), c: cos(yaw), stripe, destination: 'market' })
  }
  for (const [m, side, stripe] of [
    [1632, -1.73, 0x228557],
    [1625, -1.82, 0x224e83],
    [1618, 1.76, 0xc15641],
  ]) {
    const p = sample(m)
    minibus(m, p.x + cos(p.yaw) * side, p.z - sin(p.yaw) * side, p.yaw, stripe)
  }
  minibus(3073, -1425.8, 988.0, 2.95, 0x8f3332)
  minibus(3073, -1426.2, 981.2, 3.04, 0x2b5796)
  minibus(3082, -1434.8, 954.8, 1.85, 0x316841)
  northTraffic(cars, place, city)
  traficoSeisAgosto(cars, place, city)
  place(2843.3, -2.15, 'compact', 0x1c5558, -PI / 2, -4.74)
  Object.assign(cars.at(-1), { x: -1370.73, z: 1040.55 })
  // Vehículos frente a la baranda de la Cívica en la captura de 2015.
  for (const [metre, d, type, color, offset] of [
    [2856.45, 7.35, 'sedan', 0x842234, 0.092],
    [2859.22, 7.42, 'wagon', 0xd9d5bc, 0.04],
    [2861.89, 7.28, 'sedan', 0xa9aebb, -0.041],
    [2864.53, 7.375, 'wagon', white, 0.027],
    [2936.68, 7.32, 'hatch', white, -0.225],
  ])
    place(metre, d, type, color, PI / 2 + offset)
  // West beyond the parade turn: break up the line of vehicles near the
  // intersections. Group these independently from cars on the main route.
  const backs = [
    [61, -4.68, 'wagon', 0x8b765f],
    [67, -4.64, 'sedan', white],
    [75.4, -4.58, 'compact', 0x555561],
    [81, -4.62, 'micro', 0xd8e0dc],
    [55, -1.29, 'compact', 0xb59d7c],
    [70.4, -1.22, 'hatch', 0x8c2123],
    [109.8, -4.62, 'jeep', 0x46535c],
    [117.1, -4.6, 'compact', 0xdfddd6],
    [124.8, -4.68, 'sedan', 0xb29b89],
    [131.1, -4.72, 'wagon', 0x841c1a],
    [149.5, -4.72, 'micro', white],
    [157.1, -4.68, 'sedan', 0x554747],
    [167.09, -4.56, 'hatch', 0xc8c2ad],
    [174.4, -4.58, 'jeep', 0x65808b],
    [110.4, -1.1, 'wagon', 0xbcc4c1],
    [129.75, -1.404, 'jeep', 0x393743],
    [154.4, -1.116, 'compact', 0xc5c3b7],
  ]
  for (const [metre, off, kind, paint] of backs) {
    place(2294.8, off, kind, paint, (off > -2 ? PI : 0) + sin(metre) * 0.034, metre)
    const v = cars.at(-1)
    v.extension = Math.floor(metre / 30)
    if (kind === 'micro') Object.assign(v, { stripe: 0x296f61, destination: 'center' })
  }
  // Fila hacia Bolívar desde el sur de 6 de Octubre, según el punto 68.
  for (const [d, lane, type, color] of [
    [9.8, -0.66, 'jeep', 0xbcb29c],
    [10.6, 2.65, 'sedan', white],
    [15.82, 2.71, 'hatch', 0x9aaba9],
    [16.71, -0.64, 'wagon', white],
    [21.95, -0.73, 'compact', 0x4b3947],
    [22.51, 2.65, 'pickup', 0x47444a],
    [29.29, 2.62, 'sedan', white],
    [32.49, -0.41, 'compact', 0x583837],
    [43.38, 2.67, 'micro', white],
    [54.13, -0.561, 'hatch', 0x3b424c],
    [62.75, 2.53, 'sedan', 0xbeb7b4],
    [68.265, 2.53, 'sedan', white],
  ]) {
    place(1908.07, d, type, color, -PI / 2 - 0.064 + sin(d) * 0.017, lane + 0.064 * d - (lane > 0 ? 0.51 : 0))
    cars.at(-1).extension = 180 + Math.floor(d / 30)
  }
  // Vehiculos en las transversales de Villarroel y Aroma y al otro lado
  // del jardin de Jach'a Flores. Las dos calzadas bordean el paseo central.
  for (const [d, side, type, color] of [
    [16.3, 6.7, 'sedan', white],
    [26.8, -12.14, 'micro', white],
    [37.4, 7.3, 'sedan', 0x515449],
    [46, 7.33, 'wagon', 0x3a4343],
    [53, 7.1, 'hatch', white],
    [57, -13.87, 'compact', 0xbfbfc5],
    [-19.7, -8.18, 'compact', 0x292631],
    [-26.8, 8.22, 'micro', white],
    [-32.6, -7.73, 'sedan', white],
    [-45.1, 7.48, 'wagon', 0x858885],
    [-53, -7.18, 'hatch', white],
    [-59, 10.56, 'micro', white],
  ]) {
    place(187.22, d, type, color, PI / 2 + (side < 0 ? 0 : PI), side)
    cars.at(-1).extension = 211 + Math.floor(d / 24)
  }
  for (const [m, d, type, color] of [
    [227, -31.71, 'micro', white],
    [234, -29.8, 'sedan', 0xbdbbb4],
    [246, -27.24, 'wagon', 0x9a3732],
    [258, -24.33, 'micro', white],
    [272, -20.84, 'sedan', 0xb4b6aa],
    [279, -19.32, 'wagon', 0x313636],
  ]) {
    place(m, d, type, color, 0.227)
    cars.at(-1).extension = 218 + Math.floor((m - 220) / 26)
  }
  for (const [m, d, off, type, color] of [
    [290.8, 19.1, 2.26, 'sedan', 0x999997],
    [290.8, 28, 2.37, 'wagon', white],
    [290.8, 46, 2.32, 'hatch', 0x3c4333],
    [415.3, 22.52, -3.01, 'hatch', white],
    [415.3, -24.4, 3.3, 'sedan', 0xd6d3c8],
  ]) {
    place(m, d, type, color, PI / 2, off)
    cars.at(-1).extension = 225 + Math.sign(d) + Math.floor((m - 290) / 45) * 3
  }
  // Avenida, comercios de Bolivar y acceso por Petot. Dejar el eje libre
  // para recorrerlo a pie aun al ocultar las comparsas.
  for (const [at, d, type, tone, tilt = 0, stripe] of [
    [581.5, -9.3, 'sedan', white],
    [618.75, 8.84, 'compact', 0xb01c27, PI],
    [625.1, 8.94, 'wagon', 0x589890, PI],
    [669.96, -8.095, 'sedan', white, 1.18],
    [673.2, -8.38, 'taxi', white, 1.25],
    [768.85, -4.86, 'jeep', 0x191e24],
    [785.6, 8.82, 'jeep', 0x2e3936, PI],
    [819.68, -4.01, 'hatch', 0x272525],
    [838, 8.95, 'sedan', 0x3a3335, PI],
    [843, 3.85, 'wagon', 0x9aaba9, PI],
    [848.41, 8.4, 'micro', white, PI, 0x33675d],
    [866, 8.95, 'micro', white, PI, 0x2c8491],
    [882.4, 8.74, 'jeep', 0x457f83, PI + 0.31],
    [882.59, 3.82, 'wagon', 0xb6b3a2, PI],
    [885.91, -5.8, 'sedan', 0x23292b],
    [902.69, 8.6, 'micro', 0x3076a9, PI, 0x124484],
    [911.49, 3.94, 'wagon', white, PI],
    [918.88, 4.44, 'compact', 0x817784, PI],
    [922.44, 9.26, 'hatch', white, PI],
    [940.08, -8.71, 'pickup', white],
    [1004.06, -9.46, 'sedan', 0x882227],
    [1020.06, 9.06, 'wagon', white, PI],
    [1026, 8.82, 'wagon', 0x858887, PI],
    [1054.01, -8.93, 'jeep', 0x37483f],
    [1071.4, -9.3, 'hatch', 0xaab1aa],
    [1098.5, 3.718, 'wagon', 0xacaaa6],
    [1109.23, -4.68, 'hatch', 0x373e36],
    [1166.91, 9.19, 'compact', white, PI],
    [1172.57, 8.623, 'hatch', 0x7a3034, PI],
    [1210.52, 9.14, 'compact', 0x8a1421, PI],
    [1217.25, 8.97, 'wagon', 0x393c3b, PI],
    [1253.23, 8.94, 'wagon', 0x484646, PI],
    [1262.1, 4.8, 'sedan', white, PI],
    [1317.97, 5.644, 'micro', white, 1.53, 0x278164],
    [1366.4, 5.925, 'micro', white, PI, 0x22499c],
    [1699.84, 2.115, 'micro', white, PI, 0x1b775a],
    [1706.61, 2.061, 'micro', white, PI, 0x1c5c92],
    [1715.79, -2.241, 'compact', white, PI],
    [1732.75, -2.142, 'micro', white, PI, 0x2a516d],
    [1740.18, -2.167, 'sedan', 0x777b85, PI],
    [1749.51, -2.06, 'compact', white, PI],
    [1767.5, 2.18, 'hatch', 0xba2827, PI],
    [1772.92, -2.035, 'hatch', 0x40424c, PI],
    [1786.45, -2.15, 'sedan', 0x8a9294, PI],
    [1792.05, -2.01, 'wagon', white, PI],
    [1798.2, -2.04, 'micro', white, PI, 0x29836e],
    [1816.88, -4.88, 'sedan', white, 1.34],
    [1819.99, 4.313, 'taxi', white, 1.57],
    [1828.45, -2.03, 'micro', white, PI, 0x8b2924],
    [1834.21, -2.21, 'sedan', 0x8b9a9e, PI],
    [2042.58, -2.531, 'micro', 0xcbb48c, PI, 0x257a5f],
    [2069.6, -2.217, 'wagon', white, PI],
    [2076.04, -1.91, 'sedan', 0xacaead, PI],
    [2081.85, -1.91, 'jeep', 0x983039, PI],
    [2088.96, -1.94, 'micro', white, PI, 0x1a6a75],
    [2095.55, -2.03, 'compact', 0x435164, PI],
    [2407.5, 1.91, 'pickup', white, PI],
    [2420.67, -1.82, 'wagon', 0xbcbfc2, PI],
    [2424.3, 1.92, 'compact', white, PI],
    [2437.47, -2.18, 'wagon', 0x454d51, PI],
    [2444.44, -2.26, 'micro', white, PI, 0x2b5681],
    [2457.91, -2.31, 'compact', 0xb5a8a3, PI],
    [2630.12, 2.59, 'compact', white],
    [2636.31, 2.51, 'sedan', 0xabacae],
    [2643.11, 2.65, 'jeep', white],
    [2689.11, 2.623, 'compact', 0xd8dcda],
    [2695.45, 2.691, 'compact', 0xb54326],
    [2702.11, 2.57, 'micro', white, 0, 0x397961],
    [2709.34, 2.63, 'jeep', white],
    [2724.11, 2.56, 'sedan', 0xabadb2],
    [2732.31, -2.41, 'compact', 0xbdc0bd],
    [2751.55, 2.313, 'sedan', white],
    [2756.64, 2.44, 'compact', white],
    [2761.93, 2.478, 'jeep', 0x8a6c65],
    [2767.9, 2.47, 'sedan', white],
    [2754.77, -2.392, 'hatch', 0xc9cecd],
    [2760.42, -2.584, 'jeep', white],
    [2766.19, -2.43, 'wagon', white],
  ]) {
    place(at, d, type, tone, tilt + sin(at) * 0.018)
    if (stripe) Object.assign(cars.at(-1), { stripe, destination: at < 1500 ? 'market' : 'center' })
  }
  // Continuation uphill from the turn at Petot, in the local Bolivar frame.
  for (const [t, offset, kind, paint] of [
    [10.247, 1.91, 'sedan', 0x33383b],
    [15.81, 2.01, 'hatch', white],
    [21.33, 2.04, 'jeep', white],
    [26.916, 2.16, 'micro', white],
    [32.87, 2.28, 'wagon', 0x6b706f],
    [38.94, 2.42, 'sedan', 0x8c8f8f],
    [45.38, 2.54, 'compact', 0x7b3438],
    [57.67, 2.619, 'compact', 0x848e9b],
    [64.11, 2.67, 'wagon', white],
    [71.93, 2.73, 'micro', 0xedece5],
    [79.55, 2.81, 'jeep', 0xa7aaa1],
    [87.23, 2.86, 'sedan', 0xc2bdbb],
    [42.78, -1.2, 'jeep', 0x70201a],
    [68.3, -1.24, 'hatch', white],
  ]) {
    place(2680.39, offset, kind, paint, (offset > 0 ? PI : 0) + 0.013 + sin(t) * 0.012, t)
    Object.assign(cars.at(-1), {
      extension: 265 + Math.floor(t / 30),
      stripe: 0x3f796e,
      destination: 'center',
    })
  }
  // South branch of Petot and the line waiting on the opposite kerb.
  for (const [t, d, kind, paint] of [
    [12.02, 2.08, 'pickup', 0x802d2c],
    [18.17, 2.19, 'jeep', white],
    [24.36, 2.21, 'sedan', 0xb3b3af],
    [31.23, 2.26, 'hatch', 0x393d43],
    [44.11, 2.75, 'wagon', white],
    [61.18, 3.49, 'sedan', 0x8c2527],
  ]) {
    place(2680.39, t, kind, paint, PI * 0.5 - 0.016, d)
    cars.at(-1).extension = 269 + Math.floor(t / 30)
  }
  place(2650.48, 2.481, 'pickup', 0x99312b, PI)
  place(2657.05, 2.43, 'sedan', 0x862e31, PI)
  place(2663.12, 2.46, 'hatch', 0x223334, PI)
  place(2668.54, 2.467, 'sedan', 0x737677, PI)
  place(2690.51, -3.29, 'wagon', white, PI)
  place(2707.1, -3.31, 'compact', 0x25398a, PI)
  place(2725.19, -3.38, 'sedan', white, PI)
  // Bolívar frente al jardín. Se agregan al final para conservar la
  // numeración y las libreas de los vehículos de la ruta.
  const {start,step,count,angle,gaps}=plazaParking
  function plazaCar(u, v, yaw, kind, color) {
    const [x,z]=plazaPoint(u,v)
    place(2300,0,kind,color)
    Object.assign(cars.at(-1),{x,z,c:cos(yaw-.3),s:sin(yaw-.3),extension:300+Math.floor((u+35)/24)})
  }
  for (let i=0;i<count;i++){
    if(gaps.includes(i))continue
    plazaCar(start+step*i,41.894,angle+(i%4?0:PI)+sin(i)*.028,cityCars[(i*7)%10],cityPaint[(i*5+4)%12])
  }
  for(const [u,kind,tone] of [[-24,'jeep',0x52606c],[-16,'sedan',0xdbd6c9],[-7,'compact',0xa7a19e],[8,'sedan',white],[29,'pickup',white]])
    plazaCar(u,49.64,PI*.5+.013*sin(u),kind,tone)
  estacionarCentro(city,cars,place)
  arrimarCoches(cars)
  return sinEncimar(cars)
}

// The three sides of the square can contain more than sixty cars. Farther
// away they use the same silhouettes and glass with simplified trim and hubs.
function distantCar(g, car) {
  const { body, w, l, r, front, rear, kind } = car
  const van = kind === 'micro',
    truck = kind === 'pickup',
    jeep = kind === 'jeep'
  const long = kind === 'wagon' || van || jeep || kind === 'hatch' || kind === 'compact'
  const high = van ? 2.14 : jeep || truck ? 1.73 : long ? 1.561 : 1.442
  const waist = van ? 1.105 : truck || jeep ? 1.01 : 0.927
  const back = truck ? -0.849 : long ? -l + 0.115 : -1.617,
    nose = van ? l - 0.324 : jeep ? 0.772 : 1.094
  const a = van ? l - 0.712 : truck ? 0.814 : 0.413,
    b = back + (truck ? 0.063 : long ? 0.24 : 0.635)
  const t = w - (van || jeep ? 0.081 : 0.16)
  g.box(body, 0, 0.5 * (waist + 0.277), 0, 2 * w, waist - 0.277, 2 * l)
  g.box(body, 0, high - 0.045, (a + b) / 2, 2 * t, 0.09, a - b)
  g.box(black, 0, 0.259, 0, w * 1.91, 0.096, 1.95 * l)
  for (const s of sides) {
    const base = s > 0 ? nose : back,
      end = s > 0 ? a : b
    g.face(
      [-w, waist, base],
      [w, waist, base],
      [t, high - 0.075, end],
      [-t, high - 0.075, end],
      white,
      s > 0 ? 'glass' : 'side',
    )
    g.face(
      [s * w, waist, back],
      [s * w, waist, nose],
      [s * t, high - 0.075, a],
      [s * t, high - 0.075, b],
      white,
      'side',
    )
    g.rod(body, [s * w, waist, back], [s * t, high - 0.075, b], 0.107)
    g.rod(body, [s * w, waist, nose], [s * t, high - 0.075, a], 0.075)
    g.rod(black, [s * w, waist, -0.18], [s * t, high - 0.075, -0.18], 0.068)
    if (van) {
      g.box(car.stripe, s * w, 0.694, 0, 0.02, 0.25, 2 * l)
      g.box(car.stripe, 0, 0.773, s * l, 1.99 * w, 0.152, 0.022)
      g.box(black, 0, 0.466, s * l, 1.94 * w, 0.119, 0.069)
      g.box(black, 0, 0.684, s * l, w, 0.182, 0.037)
      g.box(body, 0, 0.673, s * (l + 0.025), w * 0.94, 0.033, 0.014)
    }
    g.box(brake, s * w * 0.823, 0.681, -l, 0.261, 0.191, 0.044)
    g.box(lamp, s * w * 0.71, 0.696, l, 0.328, 0.119, 0.042)
    const segs = isPhone() ? 6 : 10
    for (const z of [front, rear]) {
      const pt = (j, d, h) => [
        s * (w + h),
        r + sin((j * PI * 2) / segs) * d * r,
        z + cos((j * PI * 2) / segs) * d * r,
      ]
      for (let i = 0; i < segs; i++) {
        g.face(pt(i, 1, -0.164), pt(i + 1, 1, -0.164), pt(i + 1, 1, 0.031), pt(i, 1, 0.031), black)
        g.face(
          pt(i, 1, 0.031),
          pt(i + 1, 1, 0.031),
          pt(i + 1, 0.57, 0.031),
          pt(i, 0.57, 0.031),
          rubber,
        )
        g.face(pt(i, 0.57, 0.031), pt(i + 1, 0.57, 0.031), pt(i, 0, 0.044), null, chrome)
      }
    }
  }
}

function shadowMaterial() {
  const can = document.createElement('canvas')
  can.width = can.height = 128
  const c = can.getContext('2d')
  const pixels = c.createImageData(128, 128)
  for (let i = 0; i < 128; i++)
    for (let j = 0; j < 128; j++) {
      const a = (i - 63.5) / 56,
        b = (j - 63.5) / 57
      const k = Math.max(0, 1 - (a ** 6 + b ** 6) ** (1 / 6))
      const contact = Math.max(0, 1 - ((abs(a) - 0.6) ** 2 * 23 + (abs(b) - 0.528) ** 2 * 57))
      pixels.data[(i * 128 + j) * 4 + 3] = Math.max(214 * contact, Math.min(179, k * 578))
    }
  c.putImageData(pixels, 0, 0)
  return new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    map: new T.CanvasTexture(can),
  })
}

export function createTraffic(scene, city, { streetSurface = true } = {}) {
  const street = streetSurface ? createStreetSurface(scene, marcasCentro) : null
  const chunks = new Map(),
    grid = new Map(),
    root = new T.Group()
  root.name = 'Vehículos estacionados'
  root.visible = false
  scene.add(root)
  const key = (ix, iz) => ix * 4096 + iz
  const coches = parking(city)
  for (const v of coches) {
    const detail = v.m < 1490 || (v.m > 2106 && v.m < 2392)
    const size = detail ? 23 : 96,
      index = Math.floor(v.m / size)
    const id = v.extension ? 512 + v.extension : detail ? index + 256 : index
    if (v.extension && !chunks.has(id)) chunks.set(id, { x: v.x, z: v.z, cars: [], detail: true, barrio:v.barrio })
    if (!chunks.has(id)) chunks.set(id, { ...sample((index + 0.5) * size), cars: [], detail })
    chunks.get(id).cars.push(v)
    const d = v.l + 1
    for (let i = Math.floor((v.x - d) / 12); i <= Math.floor((v.x + d) / 12); i++)
      for (let j = Math.floor((v.z - d) / 12); j <= Math.floor((v.z + d) / 12); j++) {
        if (!grid.has(key(i, j))) grid.set(key(i, j), [])
        grid.get(key(i, j)).push(v)
      }
  }
  let atlas, material, shadow, strip, pedestrians
  const plane = new T.PlaneGeometry(1, 1).rotateX(-PI / 2)
  function build(chunk, far) {
    chunk.far = far
    if (!atlas) {
      atlas = graphics()
      material = new T.MeshPhongMaterial({
        map: atlas.map,
        vertexColors: true,
        side: T.DoubleSide,
        shininess: 69,
        specular: 0x39393f,
      })
      strip = streetEnamel(material)
      shadow = shadowMaterial()
    }
    const g = batch(atlas.areas),
      mat = new T.Matrix4()
    const contact = new T.InstancedMesh(plane, shadow, chunk.cars.length)
    chunk.cars.forEach((car, i) => {
      g.begin(car)
      if (far && car.kind !== 'coach') distantCar(g, car)
      else if (car.kind === 'micro' || car.kind === 'coach') publicTransport(g, car)
      else if (['jeep', 'compact', 'hatch', 'sedan'].includes(car.kind)) passenger(g, car)
      else auto(g, car)
      mat.makeRotationY(Math.atan2(car.s, car.c))
      mat.scale(new T.Vector3(car.w * 2.976, 1, car.l * 2.54))
      mat.setPosition(car.x, 0.012 + (car.elevacion || 0), car.z)
      contact.setMatrixAt(i, mat)
    })
    chunk.mesh = g.finish(material)
    chunk.mesh.castShadow = !far
    chunk.mesh.frustumCulled = false
    contact.frustumCulled = false
    chunk.mesh.add(contact)
    root.add(chunk.mesh)
  }
  function release(chunk) {
    root.remove(chunk.mesh)
    chunk.mesh.children[0].dispose()
    chunk.mesh.geometry.dispose()
    chunk.mesh = null
  }
  return {
    coches,
    blocked(x, z) {
      if (marketBlocked(x, z) || pasajeOcupado(x, z)) return true
      const local = grid.get(key(Math.floor(x / 12), Math.floor(z / 12)))
      if (!local) return false
      for (const v of local) {
        const a = x - v.x,
          b = z - v.z
        if (abs(a * v.c - b * v.s) < v.w + 0.225 && abs(a * v.s + b * v.c) < v.l + 0.283)
          return true
      }
      return false
    },
    update(time, x, z, show, camera, landmarks) {
      root.visible = !!show
      if (!show) return
      pedestrians ??= createPedestrians(root, city, landmarks)
      pedestrians.update(time, x, z, camera, this.blocked)
      const phone = isPhone()
      const loadD2 = (phone ? 105 : 253) ** 2
      const dropD2 = (phone ? 135 : 327) ** 2
      for (const chunk of chunks.values()) {
        const d = (x - chunk.x) ** 2 + (z - chunk.z) ** 2
        const alcance = phone
          ? chunk.barrio
            ? chunk.far ? 18 : 24
            : chunk.far ? 26 : 34
          : chunk.barrio
            ? chunk.far ? 29 : 38
            : chunk.far ? 68 : 84
        const far = d > alcance ** 2
        if (chunk.mesh && chunk.far !== far) release(chunk)
        if (!chunk.mesh && d < loadD2) build(chunk, far)
        if (chunk.mesh && d > dropD2) release(chunk)
      }
    },
    dispose() {
      pedestrians?.dispose()
      street?.dispose()
      root.removeFromParent()
      for (const chunk of chunks.values()) if (chunk.mesh) release(chunk)
      plane.dispose()
      atlas?.map.dispose()
      strip?.dispose()
      material?.dispose()
      shadow?.map.dispose()
      shadow?.dispose()
    },
  }
}
