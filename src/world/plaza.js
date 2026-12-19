import * as T from 'three'
import { sample } from './path'
import { plazaTrees, marketTrees } from './plazaTrees'

// Coordinates in metres from -17.96957, -67.11473, along Adolfo Mier and La Plata.
// OSM (© OpenStreetMap contributors) supplies the perimeter, paths, bandstand,
// fountain, memorials and several individual trees. Other dimensions are estimates.
const { sin, cos, PI, hypot, atan2 } = Math,
  TAU = 2 * PI
const black = 0x293730,
  bronze = 0x70563b,
  copper = 0x977048,
  gold = 0xcca15d,
  cream = 0xe6d7c1,
  granite = 0x967971,
  paving = 0xdbcbba
const sides = [-1, 1]
const vec = (...v) => new T.Vector3(...v)
function texture(size, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  draw(canvas.getContext('2d'), size)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 4
  return tex
}

// Group repeated forms by geometry and finish, including all decorative ironwork.
function kit(root) {
  const matte = new T.MeshLambertMaterial()
  const groups = new Map()
  const groupedCylinders = new Map()
  const geometries = new Map()
  let frame = new T.Matrix4()
  const rotation = new T.Quaternion()
  const up = vec(0, 1, 0)
  function at(x, y, z, yaw, work, scale = 1) {
    const saved = frame
    frame = saved
      .clone()
      .multiply(new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z))
      .scale(vec(scale, scale, scale))
    work()
    frame = saved
  }
  function part(key, geom, c, x, y, z, w, h, d, yaw = 0, rx = 0, rz = 0, mat = matte) {
    if (!groups.has(key)) {
      if (!geometries.has(geom)) geometries.set(geom, geom())
      groups.set(key, { geom: geometries.get(geom), mat, items: [] })
    }
    const q = typeof yaw === 'number' ? rotation.setFromEuler(new T.Euler(rx, yaw, rz, 'YXZ')) : yaw
    const m = new T.Matrix4().compose(vec(x, y, z), q, vec(w, h, d)).premultiply(frame)
    groups.get(key).items.push([m, c])
  }
  const cube = () => new T.BoxGeometry(),
    ball = () => new T.IcosahedronGeometry(1, 1),
    pebble = () => new T.IcosahedronGeometry(1, 0)
  const plane = () => new T.PlaneGeometry()
  const box = (c, x, y, z, w, h, d, yaw, rx, rz) => part('box', cube, c, x, y, z, w, h, d, yaw, rx, rz)
  const sphere = (c, x, y, z, w, h = w, d = w, yaw, rx, rz) =>
    part('sphere', ball, c, x, y, z, w, h, d, yaw, rx, rz)
  const bud = (c, x, y, z, w, h = w, d = w, yaw, rx, rz) =>
    part('bud', pebble, c, x, y, z, w, h, d, yaw, rx, rz)
  const panel = (key, mat, c, x, y, z, w, h, yaw, rx = 0, rz = 0) =>
    part(key, plane, c, x, y, z, w, h, 1, yaw, rx, rz, mat)
  function cylinder(c, x, y, z, r, h, t = r, n = 10, yaw = 0) {
    const ratio = Math.round((t / r) * 100) / 100
    const id = 'c' + n + ':' + ratio
    if (!groupedCylinders.has(id)) groupedCylinders.set(id, () => new T.CylinderGeometry(ratio, 1, 1, n))
    part(id, groupedCylinders.get(id), c, x, y, z, r, h, r, yaw)
  }
  const rod = () => new T.CylinderGeometry(1, 1, 1, 5, 1, true)
  function beam(c, a, b, r) {
    const axis = vec(...b).sub(vec(...a))
    const length = axis.length()
    if (length < 0.0001) return
    part(
      'beam',
      rod,
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      length,
      r,
      rotation.setFromUnitVectors(up, axis.normalize()),
    )
  }
  function finish() {
    // Batch the varied tapered cylinders, with almost 30 different profiles, in one draw.
    const vertices = [],
      normals = [],
      colors = [],
      indices = []
    const transformed = vec(),
      normal = new T.Matrix3(),
      color = new T.Color()
    for (const [key, { geom, mat, items }] of groups) {
      if (key.startsWith('c')) {
        const { position: p, normal: n } = geom.attributes
        for (const [matrix, tint] of items) {
          const offset = vertices.length / 3
          normal.getNormalMatrix(matrix)
          color.set(tint)
          for (let i = 0; i < p.count; i++) {
            transformed.fromBufferAttribute(p, i).applyMatrix4(matrix).toArray(vertices, vertices.length)
            transformed
              .fromBufferAttribute(n, i)
              .applyNormalMatrix(normal)
              .toArray(normals, normals.length)
            color.toArray(colors, colors.length)
          }
          for (const i of geom.index.array) indices.push(offset + i)
        }
        geom.dispose()
        continue
      }
      const mesh = new T.InstancedMesh(geom, mat, items.length)
      mesh.name = 'Plaza · ' + key
      const col = new T.Color()
      items.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m)
        mesh.setColorAt(i, col.set(c))
      })
      mesh.receiveShadow = true
      mesh.castShadow = mat.userData.cast !== false
      root.add(mesh)
    }
    const g = new T.BufferGeometry()
    for (const [name, attr] of [
      ['position', vertices],
      ['normal', normals],
      ['color', colors],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(attr, 3))
    g.setIndex(indices)
    const turned = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true }))
    turned.receiveShadow = turned.castShadow = true
    root.add(turned)
    groups.clear()
  }
  return { at, box, sphere, bud, panel, cylinder, beam, finish }
}

function gardenMaterials(rand) {
  const pavement = texture(512, (c, n) => {
    c.fillStyle = '#8c827a'
    c.fillRect(0, 0, n, n)
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const x = i * 64,
          y = j * 64
        c.fillStyle = ['#d3c0ae', '#dbcbb8', '#cbbcae', '#d5c0b2', '#d1b9ac'][Math.floor(rand() * 5)]
        c.fillRect(x + 1, y + 1, 62.8, 62.8)
        c.strokeStyle = '#a4968e'
        c.lineWidth = 1.22
        c.beginPath()
        for (let k = 1; k < 5; k++) {
          c.moveTo(x + 12.8 * k, y)
          c.lineTo(x + 12.8 * k, y + 64)
          c.moveTo(x, y + 12.8 * k)
          c.lineTo(x + 64, y + 12.8 * k)
        }
        c.stroke()
        c.lineWidth = 1.9
        for (let k = 1; k < 4; k++) {
          c.beginPath()
          c.arc(x + 32, y + 32, k * 9, 0, TAU)
          c.stroke()
        }
      }
    const grit = document.createElement('canvas')
    grit.width = grit.height = 128
    const gc = grit.getContext('2d')
    for (let k = 0; k < 2560; k++) {
      gc.fillStyle = rand() > 0.5 ? '#291e1214' : '#fffeee30'
      gc.fillRect(rand() * 128, rand() * 128, 1.3, 1.3)
    }
    const gpat = c.createPattern(grit, 'repeat')
    if (gpat) {
      c.fillStyle = gpat
      c.fillRect(0, 0, n, n)
    }
  })
  const metal = texture(256, (c, n) => {
    c.strokeStyle = '#3d4034'
    c.lineWidth = 5
    for (let x = 0; x <= 256; x += 64) {
      c.fillStyle = '#414636'
      c.fillRect(x - 2.7, 28, 5.4, 229)
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(x + 7, 30)
      c.lineTo(x, 47)
      c.lineTo(x - 7, 30)
      c.closePath()
      c.fill()
      for (const s of sides) {
        c.beginPath()
        c.moveTo(x, 86)
        c.bezierCurveTo(x + s * 52, 91, x + s * 29, 150, x, 154)
        c.stroke()
        c.beginPath()
        c.moveTo(x, 192)
        c.quadraticCurveTo(x + 38 * s, 175, x + s * 32, 141)
        c.stroke()
      }
    }
    c.fillStyle = '#393830'
    for (let y of [54, 214]) c.fillRect(0, y, n, 6)
    for (let x = 32; x < 256; x += 128) {
      c.fillStyle = '#947140'
      c.beginPath()
      c.ellipse(x, 141, 19, 23, 0, 0, TAU)
      c.fill()
      c.fillStyle = '#ccae68'
      c.beginPath()
      c.ellipse(x, 141, 13, 17, 0, 0, TAU)
      c.fill()
      c.fillStyle = '#614a30'
      c.fillRect(x - 2, 130, 4, 20)
    }
  })
  const leaves = texture(256, (c) => {
    for (let i = 0; i < 145; i++) {
      const a = rand() * TAU,
        r = Math.sqrt(rand()) * 100
      const x = 128 + r * sin(a),
        y = 128 + r * cos(a)
      const lit = 142 - Math.floor(y * 0.31) + Math.floor(rand() * 78)
      for (let j = 0; j < 50; j++) {
        const t = rand() * TAU,
          d = rand() * 24,
          v = lit + Math.floor(rand() * 58)
        c.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'
        c.beginPath()
        c.ellipse(x + d * cos(t), y + d * sin(t), 2 + rand() * 4, 1 + rand() * 1.9, t, 0, TAU)
        c.fill()
      }
    }
  })
  const blades = texture(256, (c) => {
    for (let i = 0; i < 150; i++) {
      const a = rand() * TAU,
        r = rand() * 61 + 66,
        v = Math.floor(95 + rand() * 160)
      c.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'
      c.beginPath()
      c.moveTo(128 + 9 * cos(a), 128 - 9 * sin(a))
      c.quadraticCurveTo(
        128 + r * 0.54 * sin(a) + 7,
        128 + r * 0.52 * cos(a) - 11,
        128 + r * sin(a),
        128 + r * cos(a),
      )
      c.quadraticCurveTo(
        128 + r * 0.52 * sin(a) - 7,
        128 + r * 0.51 * cos(a) - 9,
        128 - 8 * cos(a),
        128 + 8 * sin(a),
      )
      c.fill()
    }
  })
  const floral = texture(256, (c) => {
    for (let i = 0; i < 120; i++) {
      const a = rand() * TAU,
        r = Math.sqrt(rand()) * 108
      const x = 128 + r * cos(a),
        y = 128 + r * sin(a)
      for (let k = 0; k < 7; k++) {
        const b = (k * TAU) / 7
        const v = 180 + rand() * 75
        c.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'
        c.beginPath()
        c.ellipse(x + 7 * cos(b), y + 7 * sin(b), 6, 4, b, 0, TAU)
        c.fill()
      }
      c.fillStyle = '#fff587'
      c.beginPath()
      c.arc(x, y, 4, 0, TAU)
      c.fill()
    }
  })
  const shadow = texture(128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#251611b0')
    g.addColorStop(0.48, '#2815086b')
    g.addColorStop(1, '#23150400')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
  const ao = new T.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false })
  ao.userData.cast = false
  const grass = texture(256, (c) => {
    c.fillStyle = '#687b45'
    c.fillRect(0, 0, 256, 256)
    for (let j = 0; j < 58; j++) {
      const x = rand() * 256,
        y = rand() * 256,
        size = 13 + rand() * 29
      const g = c.createRadialGradient(x, y, 0, x, y, size)
      g.addColorStop(0, j % 2 ? '#928453bb' : '#3e582ba9')
      g.addColorStop(1, '#6c7c4800')
      c.fillStyle = g
      c.fillRect(x - size, y - size, size * 2, size * 2)
    }
    const blades = document.createElement('canvas')
    blades.width = blades.height = 128
    const bc = blades.getContext('2d')
    for (let j = 0; j < 4625; j++) {
      bc.fillStyle = ['#869048', '#385a34', '#b09d54', '#787c3c', '#658d4d'][Math.floor(rand() * 5)]
      bc.fillRect(rand() * 128, rand() * 128, 1, 4)
    }
    const bpat = c.createPattern(blades, 'repeat')
    if (bpat) {
      c.fillStyle = bpat
      c.fillRect(0, 0, 256, 256)
    }
  })
  const cutout = (map, alphaTest) => new T.MeshLambertMaterial({ map, alphaTest, side: T.DoubleSide })
  const ground = (map) => new T.MeshLambertMaterial({ map, side: T.DoubleSide })
  return {
    walk: ground(pavement),
    grass: ground(grass),
    fence: cutout(metal, 0.37),
    leaves: cutout(leaves, 0.44),
    blades: cutout(blades, 0.37),
    floral: cutout(floral, 0.41),
    ao,
  }
}

function square(root, b, rand, block, rings) {
  const { box, beam, bud, at, cylinder, sphere, panel } = b
  const mats = gardenMaterials(rand)
  const shade = (x, z, w, d, y = 0.133, a = 0) =>
    panel('shade', mats.ao, 0xffffff, x, y, z, w, d, a, -PI / 2)
  const grove = plazaTrees(root, b, block, shade)
  function surface(material) {
    const pos = [],
      uv = [],
      idx = []
    return {
      polygon(ring, y, size = 3.6) {
        const k = pos.length / 3
        for (const [x, z] of ring) {
          pos.push(x, y, z)
          uv.push(x / size, z / size)
        }
        const tris = T.ShapeUtils.triangulateShape(
          ring.map((p) => new T.Vector2(...p)),
          [],
        )
        for (const [a, b, c] of tris) idx.push(k + a, k + c, k + b)
      },
      wall(a, d) {
        const k = pos.length / 3,
          L = hypot(a[0] - d[0], a[1] - d[1])
        for (const [x, z] of [a, d]) pos.push(x, 0.27, z, x, 0.83, z)
        uv.push(0, 0, 0, 1, L / 0.89, 0, L / 0.89, 1)
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      },
      finish() {
        const g = new T.BufferGeometry()
        g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
        g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
        g.setIndex(idx)
        g.computeVertexNormals()
        const mesh = new T.Mesh(g, material)
        mesh.receiveShadow = true
        root.add(mesh)
      },
    }
  }
  const lawn = surface(mats.grass),
    path = surface(mats.walk),
    iron = surface(mats.fence)
  // La Plata has a wide paved apron with newspaper and information booths.
  const rim = [
    [-31.9, -37.8],
    [44.6, -38.1],
    [48, -34.5],
    [44, 34],
    [40, 37.9],
    [-30.1, 38.4],
    [-33.45, 35.6],
    [-33.45, -35.6],
  ]
  path.polygon(rim, 0.122)
  shade(-1.5, 0.6, 16.76, 16.76)
  shade(-26.5, 1, 13.5, 13.5)
  shade(21.9, 0.7, 6.85, 6.85)
  function edge(a, d, y, w, h, c) {
    box(
      c,
      (a[0] + d[0]) / 2,
      y,
      (a[1] + d[1]) / 2,
      hypot(a[0] - d[0], a[1] - d[1]),
      h,
      w,
      atan2(a[1] - d[1], d[0] - a[0]),
    )
  }
  const each = (arr, fn) => arr.forEach((a, i) => fn(a, arr[(i + 1) % arr.length]))
  each(rim, (a, d) => edge(a, d, 0.053, 0.24, 0.134, 0xafa499))
  for (let x = 33; x < 45; x += 4) edge([x, -37], [x - 2.4, 37], 0.127, 0.14, 0.008, granite)
  function rail(a, d) {
    const L = hypot(a[0] - d[0], a[1] - d[1])
    edge(a, d, 0.192, 0.17, 0.176, 0xad9d8d)
    iron.wall(a, d)
    for (let i = 0, n = Math.ceil(L / 2.45); i < n; i++) {
      const t = i / n,
        x = a[0] + t * (d[0] - a[0]),
        z = a[1] + t * (d[1] - a[1])
      box(black, x, 0.553, z, 0.05, 0.69, 0.05)
      bud(copper, x, 0.903, z, 0.055, 0.078, 0.055)
    }
  }
  function mass(x, z, r, tint) {
    foliage(x, 0.395, z, r * 2.7, 0.68, 0x688634)
    shade(x, z, r * 3.67, r * 3.06, 0.223)
    for (let i = 0; i < 3; i++)
      panel('flowers', mats.floral, tint, x, 0.52, z, r * 2.3, 0.55, (i * PI) / 3 + rand() * 0.23, -0.45)
    panel('flowers', mats.floral, tint, x, 0.67, z, r * 1.88, r * 1.9, rand() * TAU, -PI / 2)
  }
  function bed(ring, openBack = false) {
    lawn.polygon(ring, 0.215, 2.4)
    rings.push(ring)
    if (openBack) {
      for (let i = 0; i < 4; i++) rail(ring[i], ring[i + 1])
      rail(ring.at(-1), ring[0])
    } else each(ring, rail)
  }
  // The four small parterres wrap the staircases at the foot of the fountain.
  for (const s of sides)
    for (const t of sides) {
      const p = (x, z) => [-1.5 + s * x, 0.6 + t * z]
      const ring = [p(1.67, 7.55), p(7.02, 7.55), p(7.55, 7.02), p(7.55, 1.67)]
      for (let i = 0; i <= 10; i++) {
        const a = 0.302 + i * 0.097
        ring.push(p(5.32 * cos(a), 5.32 * sin(a)))
      }
      bed(ring, true)
      palm(...p(5.39, 5.48), 3.22)
      for (let i = 0; i < 8; i++) {
        const shade = i % 2 ? 0xffc526 : 0xf55e23
        mass(...p(2.18 + i * 0.665, 7.03), 0.349, shade)
        mass(...p(7.03, 2.18 + i * 0.665), 0.349, shade)
      }
    }
  // Mirrored diagonal walks; the south pair bends around the semicircular parterre.
  for (const s of sides) {
    const west = s < 0,
      px = (u) => -1.5 + s * u
    for (const t of sides) {
      const p = (u, v) => [px(u), v * t + 0.43]
      const a = [
        p(2.6, 11.3),
        p(3.4, 10.9),
        p(7.8, 10.9),
        p(8.6, 11.3),
        p(west ? 24.3 : 26.7, 29.7),
        p(west ? 22.7 : 25, 31.3),
      ]
      if (t === 1) a.push(p(17.6, 31.3), p(14, 26), p(9, 22), p(4, 20.6), p(2.6, 20.2))
      else a.push(p(3.4, 31.3), p(2.6, 30.4))
      bed(a)
      const d = [
        p(11, 3.15),
        p(17, 3.15),
        p(20.7, 6.15),
        p(24.2, 7.56),
        p(27.7, 7.56),
        p(28.4, 8.12),
        p(28.4, 24.7),
        p(27.5, 25.4),
        p(11.4, 8.6),
        p(11, 7.5),
      ]
      if (!west) d.splice(1, 5, p(28.3, 3.15), p(29.4, 4.15), p(29.4, 24.65))
      bed(d)
      const flowers = [0xe74933, 0xf8b72d, 0xfff8d4, 0xcd4479]
      for (let i = 0; i < 7; i++) {
        const shade = flowers[(i + (west ? 1 : 0) + (t > 0 ? 1 : 0)) % 4]
        mass(...p(4.5 + i * 2.72, 12.2 + i * 2.8), 0.54, shade)
        mass(...p(13 + i * 2.14, 6 + i * 2.29), 0.56, shade)
      }
      for (let i = 0; i < 3; i++) {
        const [x, z] = p(6 + i * 2, 16 + i * 2)
        foliage(x, 0.76, z, 1.29, 1.45, 0x667c37)
        shade(x, z, 2.76, 2.38, 0.223)
      }
      for (let i = 0; i < 3; i++) {
        bench(...p(5.7 + i * 7.84, 35.22), t === 1 ? 0 : PI)
        bench(...p(west ? 30.22 : 31.98, 10 + i * 7.3), (s * PI) / 2)
      }
      bench(...p(6.3, 10.16), t === 1 ? PI : 0)
      bench(...p(10.2, 5.1), (-s * PI) / 2)
      lamp(...p(8.53, 9.02))
      lamp(...p(26.7, 28.2))
      lamp(...p(29.77, 7.6))
      lamp(...p(2.94, 32.54))
      palm(...p(5.3, 14.96), 2.82)
      palm(...p(14, 5.37), 2.47)
      grove.tree(...p(25, 16.77), west ? 9.35 : 14.36, west && t === 1 ? 'pruned' : 'pine')
      grove.tree(...p(18.8, 27.95), t > 0 ? 6.43 : 8.6, t > 0 ? 'pruned' : 'thin')
      grove.tree(...p(15.9, 7.3), 6.88 + rand() * 1.3, 'pruned')
      grove.tree(...p(9.63, 17.4), 7.1 + rand() * 4.5, t === 1 ? 'pruned' : 'pine')
    }
  }
  const island = [
    [-16.1, 31.6],
    [-13, 28.4],
    [-10.7, 26.45],
    [-6.5, 24.87],
    [-2.1, 24.3],
    [3.1, 25.3],
    [6.95, 27.3],
    [9.5, 31.6],
  ]
  bed(island)
  block(-2, 28.19, 3.77)
  block(-8.4, 28.96, 2.89)
  block(4.24, 29.45, 2.15)
  for (let i = 0; i < 15; i++) mass(-13 + i * 1.45, 30.65, 0.51, i % 2 ? 0xf19d18 : 0xc13636)
  // Clipped evergreen shrubs framing the southern parterre.
  for (const s of sides)
    for (let i = 0; i < 9; i++) {
      const x = -2 + s * (1.87 + i * 0.88),
        z = 25.73 + i * 0.427
      foliage(x, 0.67, z, 1.54, 1.04 + rand() * 0.23, 0x557338)
      shade(x, z, 2.01, 1.98, 0.224)
    }
  // Street View looks across these three rows from La Plata (#88–92),
  // Adolfo Mier (#94–100) and Presidente Montes (#102–107).
  for (const row of [
    [42.23, 24.4, 10.7, 'bare'],
    [43.52, 11.33, 6.3, 'pruned'],
    [44.2, -4.62, 7.42, 'pruned'],
    [44.6, -15.51, 12.4, 'broad'],
    [43.5, -24.84, 9.45, 'broad'],
    [34.03, -36.88, 11.5, 'broad'],
    [19.38, -37.1, 10.62, 'broad'],
    [8.64, -37.03, 11.36, 'thin'],
    [-11.41, -36.96, 10.62, 'bare'],
    [-22.32, -37.04, 9.4, 'thin'],
    [-32.67, -27.69, 9.4, 'thin'],
    [-32.56, -11.56, 10.67, 'broad'],
    [-32.57, -1.25, 6.7, 'pruned'],
    [-32.62, 15.12, 10.51, 'bare'],
    [-32.63, 23.04, 11.91, 'broad'],
  ])
    grove.tree(...row, true)
  for (const row of [
    [-14.7, -27.9, 11.7, 'pine'],
    [7.9, -19, 6.84, 'pruned'],
    [21.2, -16.5, 9.45, 'broad'],
    [34.1, -14.1, 14.42, 'pine'],
    [-27.2, -16.2, 10.73, 'broad'],
    [36.7, 24.3, 10.31, 'broad'],
    [39, -28.72, 12.27, 'pine'],
    [-22.3, -7.9, 6.27, 'pruned'],
    [16.6, 28.3, 11.67, 'broad'],
    [9.9, -28.8, 9.71, 'thin'],
    [34.8, 8.7, 13.81, 'pine'],
    [-24.3, 20.7, 7.23, 'pruned'],
  ])
    grove.tree(...row)
  for(const row of [
    [-23.32,37.22,11.1,'broad'],[-13.31,37.11,10.6,'thin'],
    [-3.23,37.28,12.6,'broad'],[9.91,37.07,11.98,'broad'],
    [20.12,36.91,10.31,'thin'],[32.22,36.81,12.3,'broad'],
  ]) grove.tree(...row,true)
  // Semáforos y brazo sobre Bolívar, en los dos extremos de la cuadra.
  for(const [x,z,side] of [[-31.39,52.07,1],[42.35,52.1,-1]]){
    block(x,z,.153)
    cylinder(black,x,2.748,z,.093,5.487,.071)
    beam(black,[x,5.318,z],[x,5.812,z-1.43],.07)
    beam(black,[x,5.812,z-1.43],[x,5.829,z-5.2],.058)
    for(const [y,d] of [[3.136,.29],[5.355,4.856]]){
      box(black,x,y,z-d,.29,1.045,.414)
      for(let j=0;j<3;j++){
        const h=y+.322*(1-j)
        sphere(0x191e1d,x+.158*side,h,z-d,.091,.144,.144)
        sphere(j===2?0x47a487:j?0x56402b:0x5e2822,x+.233*side,h,z-d,.034,.11,.11)
      }
    }
  }
  for(const x of [-16.24,4.32,28.74]){
    block(x,38.004,.105)
    cylinder(black,x,4.25,38.004,.089,8.5,.043)
    beam(black,[x,8.38,38.004],[x,8.969,40.213],.047)
    box(0x807e70,x,8.996,40.402,.392,.147,.86)
    box(0xfff1c6,x,8.912,40.41,.337,.066,.68)
  }
  grove.finish()
  function foliage(x, y, z, r, h, color) {
    for (let k = 0; k < 4; k++)
      panel(
        'foliage',
        mats.leaves,
        color,
        x,
        y,
        z,
        r,
        h,
        (k * PI) / 2 + rand() * 0.27,
        k === 3 ? 1.32 : k * 0.3 - 0.45,
        rand() * 0.3,
      )
  }
  function palm(x, z, h) {
    grove.yucca(x, z, h)
    for (let k = 0; k < 5; k++)
      panel('yucca', mats.blades, k === 0 ? 0xb4c957 : 0x8ea040, x, h, z, 2.21, 2.16, k * 1.34, k * 0.36)
  }
  function bench(x, z, a) {
    shade(x, z, 3.17, 1.18, 0.137, a)
    for (const t of [-0.81, 0, 0.81]) block(x + t * cos(a), z - t * sin(a), 0.28)
    at(x, 0, z, a, () => {
      for (let i = 0; i < 4; i++) {
        box(i % 2 ? 0xba763d : 0x99552c, 0, 0.568, -0.18 + i * 0.13, 2.26, 0.053, 0.104)
        box(
          i % 2 ? 0xae6534 : 0xca8642,
          0,
          0.726 + i * 0.103,
          -0.21 - i * 0.016,
          2.26,
          0.087,
          0.045,
          0,
          -0.16,
        )
      }
      for (const s of sides) {
        let u = 0.848 * s
        for (const j of sides) beam(black, [u, 0.118, 0.25 * j], [u, 0.56, 0.115 * j], 0.048)
        beam(black, [u, 0.53, -0.225], [u, 0.53, 0.225], 0.051)
        beam(black, [u, 0.53, -0.18], [u, 1.074, -0.3], 0.039)
        beam(black, [u, 0.78, -0.204], [u, 0.78, 0.18], 0.039)
        beam(black, [u, 0.56, 0.14], [u, 0.78, 0.18], 0.032)
      }
    })
  }
  function lamp(x, z) {
    shade(x, z, 1.24, 1.24)
    block(x, z, 0.21)
    cylinder(black, x, 1.96, z, 0.09, 3.72, 0.056)
    cylinder(black, x, 0.61, z, 0.182, 0.978, 0.136)
    for (const y of [0.17, 0.3, 1.07, 1.26, 3.14, 3.63])
      cylinder(y === 1.26 ? copper : black, x, y, z, 0.176, 0.089)
    for (let i = 0; i < 5; i++) {
      const a = (i * PI) / 2,
        r = i === 4 ? 0 : 0.49,
        y = r ? 3.77 : 4.135
      const tx = x + r * sin(a),
        tz = z + r * cos(a)
      beam(black, [x, 3.14, z], [tx, y - 0.246, tz], 0.038)
      beam(black, [x, 3.45, z], [tx, y - 0.246, tz], 0.033)
      cylinder(black, tx, y - 0.202, tz, 0.077, 0.139, 0.132, 8)
      sphere(0xfff6d6, tx, y, tz, 0.189, 0.201, 0.189)
    }
  }
  for (const [x, z] of [
    [-30.4, 36.6],
    [37.6, 33.1],
    [37, -33.3],
  ]) {
    block(x, z, 1.05)
    cylinder(0x904936, x, 1.16, z, 1, 2.09, 1, 8)
    cylinder(0xb06547, x, 2.455, z, 1.26, 0.51, 0.07, 8)
    for (let j = 0; j < 8; j++)
      at(x, 0, z, ((j + 0.5) * PI) / 4, () => {
        box(0xf9e5c7, 0, 1.296, 0.937, 0.68, 1.39, 0.056)
        for (let i = 0; i < 5; i++)
          box(i % 2 ? 0x3d5975 : 0x894b36, 0, 1.839 - 0.216 * i, 0.971, 0.56, 0.12, 0.018)
      })
  }
  lawn.finish()
  iron.finish()
  path.finish()
  return grove.materials
}

// The east monument points toward the railway. Its base has three plaques,
// two flagpoles and a stepped granite plinth.
function monuments(b, block) {
  const { at, cylinder, beam, sphere, box, bud } = b
  function figure(child = false, raised = false) {
    const h = child ? 1.72 : 2.37
    for (const s of sides) {
      const foot = s * 0.147
      sphere(bronze, foot, 0.087, 0.071, 0.108, 0.091, 0.185)
      beam(copper, [foot, 0.14, 0], [s * 0.172, 0.76, 0.054 * s], 0.116)
      beam(bronze, [s * 0.172, 0.76, 0.054 * s], [s * 0.137, 1.21, 0], 0.151)
      sphere(copper, s * 0.149, 1.69, 0, 0.208, 0.218, 0.17)
      const lift = raised && s < 0
      const elbow = [s * 0.422, lift ? 1.99 : 1.408, lift ? 0.11 : 0.182]
      const hand = [
        s * (lift ? 0.32 : 0.53),
        lift ? 2.38 : s > 0 ? 1.215 : 1.59,
        lift ? 0.031 : s > 0 ? 0.215 : 0.552,
      ]
      beam(copper, [s * 0.273, 1.706, 0.029], elbow, 0.099)
      beam(bronze, elbow, hand, 0.081)
      sphere(copper, ...hand, 0.097, 0.103, 0.083)
      if (s < 0 && !lift) beam(gold, hand, [hand[0] - 0.1, hand[1], hand[2] + 0.152], 0.036)
    }
    cylinder(bronze, 0, 1.12, 0, 0.345, 0.66, 0.27, 12)
    sphere(copper, 0, 1.522, 0, 0.311, 0.433, 0.222)
    cylinder(bronze, 0, 1.942, 0, 0.112, 0.267)
    sphere(copper, 0, 2.116, 0.036, 0.157, 0.228, 0.17)
    sphere(bronze, 0, 2.228, -0.02, 0.176, 0.131, 0.176)
    for (const s of sides) {
      sphere(bronze, s * 0.067, 2.153, 0.182, 0.048, 0.022, 0.029)
      beam(gold, [s * 0.206, 1.815, 0.138], [0, 1.517, 0.236], 0.021)
    }
    sphere(gold, 0, 2.117, 0.19, 0.041, 0.054, 0.051)
    for (let i = 0; i < 4; i++) bud(gold, 0, 1.347 - i * 0.091, 0.318, 0.019)
    if (child)
      for (let i = 0; i < 8; i++)
        bud(gold, 0.174 * sin(i * 0.78), h + 0.474, 0.159 * cos(i * 0.78), 0.072, 0.128, 0.079)
  }
  block(21.9, 0.7, 2.05)
  at(21.9, 0, 0.7, PI / 2, () => {
    const blocks = [
      [3.8, 0.44],
      [3.47, 0.42],
      [3.28, 0.89],
      [2.38, 0.24],
      [1.67, 0.77],
      [1.39, 0.13],
      [1.22, 1.15],
      [1.54, 0.19],
      [1.33, 0.115],
    ]
    let y = 0.118
    for (const [w, h] of blocks) {
      box(h < 0.3 ? 0xc6b9aa : 0xe9e1d2, 0, y + h / 2, 0, w, h, w)
      if (h > 0.74)
        for (const x of w > 3 ? [-0.95, 0, 0.95] : [0]) {
          box(bronze, x, y + h * 0.54, w / 2 + 0.024, 0.764, 0.496, 0.057)
          for (let i = 0; i < 6; i++)
            box(
              gold,
              x,
              y + h * 0.54 + 0.135 - i * 0.054,
              w / 2 + 0.058,
              i === 0 ? 0.39 : 0.599,
              0.016,
              0.014,
            )
        }
      y += h
    }
    at(0, y, 0, 0, () => figure(), 1.163)
    for (const s of sides) {
      cylinder(0xbcb8aa, 3 * s, 4.54, 1.63, 0.052, 8.84, 0.032)
      bud(gold, 3 * s, 9, 1.63, 0.089, 0.159, 0.089)
    }
  })
  for (const [x, z] of [
    [-0.6, -17.3],
    [-2, 18.3],
    [-2.1, 27.2],
  ]) {
    block(x, z, 1.09)
    at(x, 0, z, z < 0 ? 0 : PI, () => {
      const tall = z > 22
      cylinder(granite, 0, 0.3, 0, 1.08, 0.36, 0.97, 12)
      cylinder(cream, 0, 0.91, 0, 0.78, 0.972, 0.55, 12)
      cylinder(granite, 0, 1.374, 0, 0.839, 0.17, 0.839, 12)
      if (tall) at(0, 1.46, 0, 0, () => figure(false, true), 0.877)
      else
        for (let j = 0; j < 3; j++)
          at(0, 1.454, 0, (j * TAU) / 3, () => at(0, 0, 0.321, 0, () => figure(true, j === 0), 0.481))
    })
  }
  block(-26.5, 1, 4.39)
  at(-26.5, 0, 1, 0, () => {
    // Polygonal cast-iron bandstand, rolled metal roof and decorative spandrels.
    const n = 8,
      f = PI / 8
    cylinder(granite, 0, 0.52, 0, 4.58, 0.834, 4.58, n, f)
    cylinder(cream, 0, 0.949, 0, 4.71, 0.17, 4.71, n, f)
    for (let i = 0; i < n; i++)
      at(0, 0, 0, (i * TAU) / n, () => {
        const d = 3.872,
          x = 1.605
        box(0x9c7564, 0, 0.532, 4.239, 2.856, 0.531, 0.049)
        box(0xd7b799, 0, 0.532, 4.269, 2.569, 0.381, 0.02)
        cylinder(black, x, 2.972, d, 0.097, 3.92, 0.065)
        for (const y of [1.256, 1.765, 2.091, 4.074, 4.74]) cylinder(copper, x, y, d, 0.144, 0.089)
        for (const t of sides) {
          beam(black, [x * t, 3.739, d], [x * 0.44 * t, 4.684, d], 0.061)
          beam(copper, [x * t, 4.52, d], [x * 0.68 * t, 4.247, d], 0.043)
          sphere(copper, x * t, 4.541, d, 0.148, 0.261, 0.148)
        }
        box(black, 0, 4.721, d, 3.262, 0.175, 0.14)
        for (let k = 0; k < 15; k++) bud(copper, -1.49 + k * 0.213, 4.62, d, 0.137, 0.164, 0.079)
        if (i !== 2) {
          for (let k = 0; k < 20; k++)
            beam(black, [-1.52 + k * 0.16, 1.086, d], [-1.52 + k * 0.16, 2.016, d], 0.018)
          for (const y of [1.209, 1.865, 1.998]) box(black, 0, y, d, 3.27, 0.067, 0.069)
          for (let k = 0; k < 8; k++) bud(copper, -1.4 + k * 0.4, 1.52, d, 0.093, 0.202, 0.051)
        } else
          for (let k = 0; k < 5; k++)
            box(cream, 0, 0.195 + k * 0.164, 5.735 - 0.31 * k, 2.653, 0.166, 0.324)
      })
    cylinder(0x35463c, 0, 4.889, 0, 5.073, 0.155, 5.073, n, f)
    cylinder(0x7aa18e, 0, 5.572, 0, 5.067, 1.23, 1.1, n, f)
    cylinder(0x3f6958, 0, 6.29, 0, 1.147, 0.226, 0.727, n, f)
    cylinder(0x587b68, 0, 6.689, 0, 0.87, 0.601, 0.058, n, f)
    for (let i = 0; i < 32; i++) {
      const a = (TAU * i) / 32
      const r = 4.686 / cos(((a + f) % (PI / 4)) - f)
      beam(0x4a745e, [r * sin(a), 4.973, r * cos(a)], [1.07 * sin(a), 6.213, 1.07 * cos(a)], 0.029)
    }
    cylinder(black, 0, 7.25, 0, 0.046, 0.87)
    sphere(gold, 0, 7.13, 0, 0.17)
    sphere(0xffe3a3, 0, 4.265, 0, 0.31, 0.45, 0.31)
  })
  block(-21.44, 1, 1.18)
  // Fountain on the raised circular terrace, reached by four flights.
  block(-1.5, 0.6, 5.66)
  at(-1.5, 0, 0.6, 0, () => {
    cylinder(granite, 0, 0.544, 0, 5.35, 0.858, 5.35, 56)
    cylinder(cream, 0, 0.975, 0, 5.394, 0.099, 5.394, 56)
    cylinder(0x9b806e, 0, 1.148, 0, 3.459, 0.239, 3.25, 48)
    cylinder(0xc2ac92, 0, 1.418, 0, 3.25, 0.37, 3.24, 48)
    cylinder(cream, 0, 1.639, 0, 3.315, 0.104, 3.315, 48)
    cylinder(0x4fadb8, 0, 1.702, 0, 3.07, 0.027, 3.07, 48)
    cylinder(granite, 0, 1.996, 0, 1, 0.611, 0.91, 12)
    cylinder(bronze, 0, 2.881, 0, 0.591, 1.24, 0.448, 8)
    for (let i = 0; i < 4; i++)
      at(0, 0, 0, (i * PI) / 2, () => {
        for (let j = 0; j < 5; j++)
          box(j % 2 ? paving : 0xcfbca8, 0, 0.202 + j * 0.18, 6.622 - j * 0.32, 2.56, 0.185, 0.34)
        for (const s of sides) {
          const x = s * 1.756
          box(0xaf8b77, x, 1.009, 5.01, 1.02, 0.507, 1.435)
          box(cream, x, 1.263, 5.01, 1.117, 0.121, 1.528)
          const species = i % 2 ? 'lion' : s === 1 ? 'dog' : i === 0 ? 'wolf' : 'boar'
          at(x, 1.331, 4.924, s * 0.33, () => animal(b, species))
        }
        box(copper, 0, 2.879, 0.481, 0.52, 1.068, 0.165)
        box(gold, 0, 2.879, 0.569, 0.423, 0.908, 0.024)
        sphere(bronze, 0, 2.974, 0.581, 0.169, 0.179, 0.084)
        cylinder(copper, 0, 2.568, 0.622, 0.078, 0.517, 0.129)
      })
    for (let j = 0; j < 2; j++) {
      const y = j ? 4.714 : 3.65,
        r = j ? 0.81 : 1.786
      cylinder(bronze, 0, y - 0.22, 0, j ? 0.182 : 0.552, 0.38, r, 32)
      cylinder(copper, 0, y, 0, r, 0.124, r, 32)
      cylinder(0x53a8aa, 0, y + 0.072, 0, r * 0.958, 0.025, r * 0.958, 32)
      for (let i = 0; i < 32; i++) {
        const a = (TAU * i) / 32
        sphere(i % 2 ? copper : gold, sin(a) * r, y, cos(a) * r, r * 0.11, 0.097, 0.076, a)
      }
    }
    cylinder(bronze, 0, 4.128, 0, 0.337, 1.129, 0.185)
    for (let i = 0; i < 10; i++)
      at(0, 0, 0, (i * TAU) / 10, () => beam(gold, [0, 3.794, 0.138], [0, 4.693, 0.718], 0.037))
    at(
      0,
      4.79,
      0,
      PI / 2,
      () => {
        figure(false, true)
        cylinder(copper, 0, 0.616, 0, 0.418, 1.221, 0.278)
      },
      0.566,
    )
    sphere(gold, 0, 6.26, 0.178, 0.162)
    cylinder(bronze, 0, 6.42, 0.178, 0.083, 0.237, 0.02)
  })
}

function animal({ sphere, beam, bud, at }, species) {
  const lion = species === 'lion',
    boar = species === 'boar'
  const shade = lion ? 0x996a3d : bronze,
    y = boar ? 0.61 : 0.888
  sphere(shade, 0, 0.357, -0.056, 0.316, 0.276, 0.656)
  sphere(shade, 0, 0.531, 0.32, 0.29, 0.345, 0.277)
  for (const s of sides) {
    sphere(shade, s * 0.214, 0.288, -0.384, 0.163, 0.189, 0.292)
    sphere(shade, s * 0.158, 0.121, 0.34, 0.106, 0.095, 0.414)
    sphere(copper, s * 0.155, 0.098, 0.72, 0.119, 0.079, 0.128)
    for (const j of [-1, 0, 1]) bud(0xc1985e, s * 0.155 + j * 0.063, 0.089, 0.795, 0.044, 0.055, 0.087)
  }
  at(0, y, 0.405, lion ? -0.26 : 0.16, () => {
    sphere(shade, 0, 0, 0.012, 0.213, 0.25, 0.221)
    sphere(0x88603b, 0, -0.142, 0.177, 0.12, 0.081, 0.117)
    sphere(0x3d2d1b, 0, -0.12, 0.225, 0.099, 0.022, 0.085)
    sphere(copper, 0, 0.017, 0.197, 0.074, 0.083, 0.097)
    for (const s of sides) {
      sphere(0xba8b55, s * 0.068, -0.062, 0.236, 0.089, 0.071, boar ? 0.245 : 0.104)
      sphere(0x302014, s * 0.096, 0.05, 0.207, 0.034, 0.023, 0.017)
      sphere(0xdda961, s * 0.096, 0.052, 0.22, 0.013, 0.012, 0.01)
      sphere(copper, s * 0.108, 0.099, 0.186, 0.093, 0.033, 0.038, 0, 0, s * 0.28)
      bud(copper, s * 0.16, 0.177, -0.025, 0.087, lion ? 0.087 : 0.185, 0.064)
      if (boar) beam(cream, [s * 0.089, -0.12, 0.298], [s * 0.183, 0.032, 0.39], 0.026)
    }
    sphere(0x422d1e, 0, -0.009, boar ? 0.452 : 0.314, 0.067, 0.039, 0.042)
    if (lion)
      for (let j = 0; j < 18; j++) {
        const a = (j * TAU) / 18
        const fur = [0x79522d, 0x865533, 0x66432c, 0xad7440][j % 4]
        bud(fur, 0.248 * sin(a), -0.093 + 0.291 * cos(a), -0.078, 0.131, 0.243, 0.153, a, 0, -a)
        bud(fur, 0.22 * sin(a), -0.028 + 0.227 * cos(a), 0.052, 0.086, 0.135, 0.075, 0, 0.13, -a)
        if (cos(a) < -0.25)
          bud(fur, 0.26 * sin(a), -0.386, 0.074, 0.091, 0.201, 0.121, 0, -0.21, sin(a) * 0.48)
      }
  })
}

function water(root) {
  const mesh = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial({ color: 0xa0ddea, emissive: 0x184552 }),
    16 * 22 * 2,
  )
  root.add(mesh)
  mesh.frustumCulled = false
  const matrix = new T.Matrix4()
  return (time) => {
    let j = 0
    for (let i = 0; i < 32; i++) {
      const a = (i * TAU) / 16,
        h = i < 16 ? 3.713 : 4.795,
        drop = i < 16 ? 2.011 : 1.09
      for (let k = 0; k < 22; k++) {
        const t = (k + ((time * (i < 16 ? 30 : 42) + i * 0.34) % 1)) / 22
        const y = h + t * 0.265 - (drop + 0.265) * t * t,
          r = (i < 16 ? 1.799 : 0.822) + t * 0.546 + 0.014 * sin(i * 10 + k)
        const w = 0.017 + 0.008 * sin(k * 7 + a)
        matrix
          .makeScale(w, 0.026 + t * drop * 0.045, w)
          .setPosition(-1.5 + r * sin(a), y, 0.6 + r * cos(a))
        mesh.setMatrixAt(j++, matrix)
      }
    }
    mesh.instanceMatrix.needsUpdate = true
  }
}
function collectPlazaLayout(centre) {
  const obstacles = [],
    beds = []
  const block = (u, v, r) =>
    obstacles.push({
      x: centre.x + cos(0.3) * u - sin(0.3) * v,
      z: centre.z + sin(0.3) * u + cos(0.3) * v,
      r,
    })
  const treeBlock = (x, z, h, style, edge = false) => {
    const radius = Math.min(0.317, h * 0.024) * (style === 'bare' ? 0.79 : 1)
    block(x, z, edge ? 0.71 : radius + 0.04)
  }
  const benchBlock = (x, z, a) => {
    for (const t of [-0.81, 0, 0.81]) block(x + t * cos(a), z - t * sin(a), 0.28)
  }
  for (const s of sides)
    for (const t of sides) {
      const p = (x, z) => [-1.5 + s * x, 0.6 + t * z]
      const ring = [p(1.67, 7.55), p(7.02, 7.55), p(7.55, 7.02), p(7.55, 1.67)]
      for (let i = 0; i <= 10; i++) {
        const a = 0.302 + i * 0.097
        ring.push(p(5.32 * cos(a), 5.32 * sin(a)))
      }
      beds.push(ring)
    }
  for (const s of sides) {
    const west = s < 0,
      px = (u) => -1.5 + s * u
    for (const t of sides) {
      const p = (u, v) => [px(u), v * t + 0.43]
      const a = [
        p(2.6, 11.3),
        p(3.4, 10.9),
        p(7.8, 10.9),
        p(8.6, 11.3),
        p(west ? 24.3 : 26.7, 29.7),
        p(west ? 22.7 : 25, 31.3),
      ]
      if (t === 1) a.push(p(17.6, 31.3), p(14, 26), p(9, 22), p(4, 20.6), p(2.6, 20.2))
      else a.push(p(3.4, 31.3), p(2.6, 30.4))
      beds.push(a)
      const d = [
        p(11, 3.15),
        p(17, 3.15),
        p(20.7, 6.15),
        p(24.2, 7.56),
        p(27.7, 7.56),
        p(28.4, 8.12),
        p(28.4, 24.7),
        p(27.5, 25.4),
        p(11.4, 8.6),
        p(11, 7.5),
      ]
      if (!west) d.splice(1, 5, p(28.3, 3.15), p(29.4, 4.15), p(29.4, 24.65))
      beds.push(d)
      for (let i = 0; i < 3; i++) {
        benchBlock(...p(5.7 + i * 7.84, 35.22), t === 1 ? 0 : PI)
        benchBlock(...p(west ? 30.22 : 31.98, 10 + i * 7.3), (s * PI) / 2)
      }
      benchBlock(...p(6.3, 10.16), t === 1 ? PI : 0)
      benchBlock(...p(10.2, 5.1), (-s * PI) / 2)
      block(...p(8.53, 9.02), 0.21)
      block(...p(26.7, 28.2), 0.21)
      block(...p(29.77, 7.6), 0.21)
      block(...p(2.94, 32.54), 0.21)
      treeBlock(...p(25, 16.77), west ? 9.35 : 14.36, west && t === 1 ? 'pruned' : 'pine')
      treeBlock(...p(18.8, 27.95), t > 0 ? 6.43 : 8.6, t > 0 ? 'pruned' : 'thin')
      treeBlock(...p(15.9, 7.3), 7.5, 'pruned')
      treeBlock(...p(9.63, 17.4), 9.3, t === 1 ? 'pruned' : 'pine')
    }
  }
  beds.push([
    [-16.1, 31.6],
    [-13, 28.4],
    [-10.7, 26.45],
    [-6.5, 24.87],
    [-2.1, 24.3],
    [3.1, 25.3],
    [6.95, 27.3],
    [9.5, 31.6],
  ])
  block(-2, 28.19, 3.77)
  block(-8.4, 28.96, 2.89)
  block(4.24, 29.45, 2.15)
  for (const row of [
    [42.23, 24.4, 10.7, 'bare'],
    [43.52, 11.33, 6.3, 'pruned'],
    [44.2, -4.62, 7.42, 'pruned'],
    [44.6, -15.51, 12.4, 'broad'],
    [43.5, -24.84, 9.45, 'broad'],
    [34.03, -36.88, 11.5, 'broad'],
    [19.38, -37.1, 10.62, 'broad'],
    [8.64, -37.03, 11.36, 'thin'],
    [-11.41, -36.96, 10.62, 'bare'],
    [-22.32, -37.04, 9.4, 'thin'],
    [-32.67, -27.69, 9.4, 'thin'],
    [-32.56, -11.56, 10.67, 'broad'],
    [-32.57, -1.25, 6.7, 'pruned'],
    [-32.62, 15.12, 10.51, 'bare'],
    [-32.63, 23.04, 11.91, 'broad'],
  ])
    treeBlock(...row, true)
  for (const row of [
    [-14.7, -27.9, 11.7, 'pine'],
    [7.9, -19, 6.84, 'pruned'],
    [21.2, -16.5, 9.45, 'broad'],
    [34.1, -14.1, 14.42, 'pine'],
    [-27.2, -16.2, 10.73, 'broad'],
    [36.7, 24.3, 10.31, 'broad'],
    [39, -28.72, 12.27, 'pine'],
    [-22.3, -7.9, 6.27, 'pruned'],
    [16.6, 28.3, 11.67, 'broad'],
    [9.9, -28.8, 9.71, 'thin'],
    [34.8, 8.7, 13.81, 'pine'],
    [-24.3, 20.7, 7.23, 'pruned'],
  ])
    treeBlock(...row)
  for (const row of [
    [-23.32, 37.22, 11.1, 'broad'],
    [-13.31, 37.11, 10.6, 'thin'],
    [-3.23, 37.28, 12.6, 'broad'],
    [9.91, 37.07, 11.98, 'broad'],
    [20.12, 36.91, 10.31, 'thin'],
    [32.22, 36.81, 12.3, 'broad'],
  ])
    treeBlock(...row, true)
  for (const [x, z] of [
    [-31.39, 52.07],
    [42.35, 52.1],
  ])
    block(x, z, 0.153)
  for (const x of [-16.24, 4.32, 28.74]) block(x, 38.004, 0.105)
  for (const [x, z] of [
    [-30.4, 36.6],
    [37.6, 33.1],
    [37, -33.3],
  ])
    block(x, z, 1.05)
  block(21.9, 0.7, 2.05)
  for (const [x, z] of [
    [-0.6, -17.3],
    [-2, 18.3],
    [-2.1, 27.2],
  ])
    block(x, z, 1.09)
  block(-26.5, 1, 4.39)
  block(-21.44, 1, 1.18)
  block(-1.5, 0.6, 5.66)
  for (const [m, d, h] of [
    [1551, 8.04, 13.8],
    [1590, 8.64, 11.85],
    [1593, 7.64, 14.54],
  ]) {
    const q = sample(m)
    obstacles.push({
      x: q.x + d * cos(q.yaw),
      z: q.z - d * sin(q.yaw),
      r: Math.min(0.317, h * 0.024) + 0.04,
    })
  }
  return { obstacles, beds }
}

export function createPlaza(scene, project) {
  const centre = project([-17.96957, -67.11473]),
    marketOrigin = sample(1571),
    root = new T.Group(),
    marketHolder = new T.Group()
  root.name = 'Plaza 10 de Febrero'
  root.position.set(centre.x, 0, centre.z)
  root.rotation.y = -0.3
  root.visible = false
  marketHolder.visible = false
  scene.add(root, marketHolder)
  const { obstacles, beds } = collectPlazaLayout(centre)
  const bounds = beds.map((ring) => {
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    return {
      ring,
      left: Math.min(...xs) - 0.24,
      right: Math.max(...xs) + 0.24,
      top: Math.min(...zs) - 0.24,
      bottom: Math.max(...zs) + 0.24,
    }
  })
  function blocked(x, z) {
    const dx = x - centre.x,
      dz = z - centre.z
    if (Math.abs(dx) > 49 || Math.abs(dz) > 49) return false
    const u = dx * cos(0.3) + dz * sin(0.3),
      v = dz * cos(0.3) - dx * sin(0.3)
    for (const { ring, left, right, top, bottom } of bounds) {
      if (u < left || u > right || v < top || v > bottom) continue
      let inside = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [a, p] = ring[j],
          [b, q] = ring[i]
        if (p > v !== q > v && u < ((b - a) * (v - p)) / (q - p) + a) inside = !inside
        const du = b - a,
          dv = q - p
        const t = Math.max(0, Math.min(1, ((u - a) * du + (v - p) * dv) / (du * du + dv * dv)))
        if ((u - a - t * du) ** 2 + (v - p - t * dv) ** 2 < 0.0576) return true
      }
      if (inside) return true
    }
    return false
  }
  let built = false,
    market = null,
    flow = null
  function ensureBuilt() {
    if (built) return
    built = true
    let seed = 1606
    const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
    const b = kit(root)
    const noop = () => {}
    const materials = square(root, b, rand, noop, [])
    market = marketTrees([], materials)
    marketHolder.add(market)
    monuments(b, noop)
    b.finish()
    flow = water(root)
    flow(0)
  }
  return {
    obstacles,
    blocked,
    update(time, x, z) {
      const dist = hypot(x - centre.x, z - centre.z)
      const marketDist = hypot(x - marketOrigin.x, z - marketOrigin.z)
      if (dist < 340 || marketDist < 310) ensureBuilt()
      root.visible = built && dist < 315
      marketHolder.visible = built && marketDist < 288
      if (built && dist < 85) flow(time)
    },
    dispose() {
      scene.remove(root, marketHolder)
      if (!built) return
      const geometries = new Set(),
        materials = new Set()
      for (const group of [marketHolder, root])
        group.traverse((m) => {
          if (m.isMesh) {
            geometries.add(m.geometry)
            materials.add(m.material)
            if (m.isInstancedMesh) m.dispose()
          }
        })
      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => {
        m.map?.dispose()
        m.dispose()
      })
    },
  }
}
