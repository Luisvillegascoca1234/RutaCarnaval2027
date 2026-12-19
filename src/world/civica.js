// Sanjinés Vincenti. Local x points up towards the Socavón, z along the avenue to Junín.
// The geometry is a reconstruction, using the alignment of the two street intersections.
// The 2015 panorama predates the cableway. The platform, lower terminal architecture
// and the February 2026 colours are interpreted from the festival and operator photos.
import * as T from 'three'
import { random } from './path'
import { east, whitewash } from './civicaEast'
import { civicaDetalles, resting } from './civicaDetalles'
import { juninFloor } from './juninSlope'
import { westEnd, mierGrade } from './civicaMier'

const signs = [-1, 1],
  stone = 0xc1a995,
  white = 0xf2eee4,
  brick = 0xb5463f,
  wine = 0x923139,
  iron = 0x353943,
  silver = 0xb6bbbc,
  bronze = 0xa4773d,
  blue = 0x2d568a,
  gold = 0xebaf28
const { PI, sin, cos } = Math

// A small, fixed set of instanced primitives per group, including the public.
function kit(parent) {
  const root = new T.Group()
  parent.add(root)
  const mat = new T.MeshLambertMaterial()
  const groups = {},
    q = new T.Quaternion(),
    m = new T.Matrix4(),
    p = new T.Vector3(),
    s = new T.Vector3()
  const v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0),
    euler = new T.Euler(),
    c = new T.Color()
  function add(key, color, x, y, z, w, h, d) {
    const a = (groups[key] ??= { data: [], colors: [] })
    m.compose(p.set(x, y, z), q, s.set(w, h, d)).toArray(a.data, a.data.length)
    c.set(color).toArray(a.colors, a.colors.length)
  }
  function box(color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    q.setFromEuler(euler.set(rx, ry, rz, 'YXZ'))
    add('block', color, x, y, z, w, h, d)
  }
  function beam(color, a, b, r) {
    v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const h = v.length()
    q.setFromUnitVectors(up, v.normalize())
    add('block', color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, h, r)
  }
  function oval(color, x, y, z, w, h, d, rx = 0) {
    q.setFromEuler(euler.set(rx, 0, 0))
    add('round', color, x, y, z, w, h, d)
  }
  function post(color, x, y, z, r, h, r2 = r) {
    q.identity()
    add(String(r2 / r), color, x, y, z, r, h, r)
  }
  function panel(x, y, z, w, h, yaw, map, floor = false) {
    const plane = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshLambertMaterial({
        map,
        side: T.DoubleSide,
        polygonOffset: floor,
        polygonOffsetUnits: -2,
        polygonOffsetFactor: -1,
      }),
    )
    plane.rotation.set(floor ? -PI / 2 : 0, yaw, 0, 'YXZ')
    plane.receiveShadow = true
    plane.position.set(x, y, z)
    root.add(plane)
  }
  function finish() {
    for (const [key, { data, colors }] of Object.entries(groups)) {
      const geo =
        key === 'block'
          ? new T.BoxGeometry()
          : key === 'round'
            ? new T.IcosahedronGeometry(0.5)
            : new T.CylinderGeometry(+key, 1, 1, 12)
      const mesh = new T.InstancedMesh(geo, mat, data.length / 16)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.instanceMatrix.array.set(data)
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(colors), 3)
      root.add(mesh)
      delete groups[key]
    }
  }
  function dispose() {
    root.removeFromParent()
    for (const m of root.children) {
      m.geometry.dispose()
      m.dispose?.()
      if (m.material !== mat) {
        m.material.map?.dispose()
        m.material.dispose()
      }
    }
    mat.dispose()
  }
  return { root, box, post, beam, oval, panel, finish, dispose, mat }
}

function texture(w, h, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d'))
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function banner(line, bg = '#85253a', fg = '#fff4dc') {
  return texture(1024, 96, (c) => {
    c.fillStyle = bg
    c.fillRect(0, 0, 1024, 96)
    c.fillStyle = fg
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 64px Arial'
    c.fillText(line, 512, 51, 972)
  })
}

// Original pisal, painted across the roadway, also used in smaller panels along the east wall.
// Masks are composed from mirrored, shaded shapes, eye rings, tusks, crowns and feathers.
function pisal() {
  return texture(3072, 640, (c) => {
    const ink = '#241c37',
      cream = '#fce8b8',
      yellow = '#f8b527',
      red = '#d13a27'
    const oval = (x, y, w, h, col, line = ink, sw = 6) => {
      c.beginPath()
      c.ellipse(x, y, w, h, 0, 0, PI * 2)
      c.fillStyle = col
      c.fill()
      if (sw) {
        c.strokeStyle = line
        c.lineWidth = sw
        c.stroke()
      }
    }
    const path = (d, col, stroke = ink, sw = 6) => {
      const p = new Path2D(d)
      c.fillStyle = col
      c.fill(p)
      if (sw) {
        c.strokeStyle = stroke
        c.lineWidth = sw
        c.stroke(p)
      }
    }
    const gradient = (a, b, y = -100, h = 250) => {
      const g = c.createLinearGradient(0, y, 0, y + h)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    c.fillStyle = '#283566'
    c.fillRect(0, 0, 3072, 640)
    c.lineJoin = 'round'
    for (let i = 0; i < 5; i++) {
      c.save()
      c.translate(307.2 + i * 614.4, 320)
      const base = ['#206e78', '#bd3831', '#ea951b', '#346ba9', '#b82534'][i]
      const light = ['#44c99d', '#f4982b', '#efc433', '#51caba', '#ed7443'][i]
      const dark = ['#203453', '#6c2440', '#b23c2a', '#1f2950', '#652340'][i]
      c.fillStyle = gradient(light, dark, -300, 510)
      c.fillRect(-308, -271, 616, 542)
      for (let j = 0; j < 24; j++) {
        c.rotate(PI / 12)
        path('M0 0 L-30 -265 L0 -222 L31 -265Z', '#fde48732', '#ffdc5c37', 1)
      }
      for (const v of signs) {
        c.save()
        c.scale(v, 1)
        c.fillStyle = cream
        c.font = 'bold 43px Arial'
        c.textAlign = 'center'
        c.scale(1, v)
        c.fillText(i % 2 ? 'ORURO     •     2026' : 'CARNAVAL DE ORURO', 0, -277, 500)
        c.scale(1, v)
        for (let j = 0; j < 6; j++) {
          c.save()
          c.translate(185, 0)
          c.rotate((j - 2.5) * 0.45)
          path('M0 0 Q-2 -49 46 -140 Q54 -80 0 0', j % 2 ? light : yellow, ink, 4)
          c.restore()
        }
        c.restore()
      }
      c.rotate(((i % 3) - 1) * 0.122)
      const devil = i % 2 === 0
      oval(0, 16, 175, 179, gradient(cream, base))
      for (const v of signs) {
        c.save()
        c.scale(v, 1)
        if (devil) {
          path(
            'M105 -58 Q232 -101 197 -214 Q277 -116 219 -64 Q194 -41 125 -8Z',
            gradient(cream, '#b25222', -174, 102),
          )
          path('M-3 -120 Q77 -155 64 -234 Q154 -184 107 -106 L70 -77Z', gradient(yellow, red, -175, 80))
          path('M90 78 Q222 11 250 58 Q214 139 101 135Z', base)
          path('M107 99 Q179 30 237 63 L180 77 L149 128Z', yellow)
        } else {
          path(
            'M-4 -160 Q24 -256 190 -215 Q229 -197 193 -58 L167 -95 L148 -42Z',
            gradient(yellow, '#a34a29', -202, 120),
          )
          for (let j = 0; j < 6; j++)
            oval(22 + j * 30, -171 + 0.019 * j * j * 80, 11, 15, j % 2 ? red : light)
          path('M138 19 Q250 121 136 203 Q181 128 100 95Z', gradient('#f7c256', '#7f292b'))
        }
        path('M0 -94 Q110 -160 184 -63 L142 -16 L57 -67Z', base)
        oval(86, -16, 80, 74, yellow)
        oval(86, -16, 69, 63, gradient('#f7fbff', '#95c9ef', -50, 84), '#942c21', 4)
        oval(77, -11, 38, 40, devil ? '#269aba' : '#ae6423')
        oval(73, -14, 24, 27, ink)
        oval(61, -28, 10, 11, '#fff', ink, 0)
        path('M14 -52 Q77 -124 163 -81 Q103 -95 14 -52Z', ink)
        c.restore()
      }
      oval(0, 104, 121, 66, ink, '#852126', 13)
      oval(0, 129, 54, 21, red, ink, 2)
      for (let a = -3; a <= 3; a++) oval(a * 25, 81 + 1.36 * a * a, 13, 18, cream, '#6a3127', 3)
      for (const sign of signs) {
        c.save()
        c.scale(sign, 1)
        if (devil) path('M68 122 Q112 107 112 40 Q157 117 93 149Z', cream)
        path('M2 -17 Q19 11 33 19 Q89 57 9 68 L-1 62Z', gradient(light, red, 4, 58), ink, 4)
        oval(25, 46, 15, 11, ink)
        c.restore()
      }
      oval(0, -125, 25, 36, yellow)
      oval(0, -122, 15, 24, i % 2 ? '#297b7d' : red)
      c.restore()
    }
    const rnd = random(417)
    const grit = document.createElement('canvas')
    grit.width = grit.height = 128
    const gc = grit.getContext('2d')
    for (let k = 0; k < 960; k++) {
      gc.fillStyle = k % 2 ? '#ffe4c43c' : '#22212a35'
      gc.fillRect(rnd() * 128, rnd() * 128, rnd() * 3 + 1, rnd() * 2 + 1)
    }
    const gpat = c.createPattern(grit, 'repeat')
    if (gpat) {
      c.fillStyle = gpat
      c.fillRect(0, 0, 3072, 640)
    }
  })
}

function terminal(g, block) {
  const { box, post, beam, oval, panel } = g
  // Local +Z follows the uphill cables. The platform clears the returning cabins.
  const shell = 0xdadbd8,
    wood = 0xa96532,
    rib = 0x747d8a
  box(shell, 0, 1.64, 0, 13.4, 3.28, 20)
  block(-6.7, 6.7, -10, 10)
  box(0x37333a, 0, 3.21, 0, 13.54, 0.15, 20.23)
  for (const s of signs) {
    const x = s * 6.76
    box(0x29364e, x, 4.77, 0, 0.21, 9.52, 19.9)
    for (let j = -4; j <= 4; j++) {
      const z = j * 2.12
      box([0x2b4f88, 0x274477, 0x325583][(j + 4) % 3], x + s * 0.143, 4.74, z, 0.098, 9.41, 2.058)
      box(0x496ea0, x + s * 0.194, 8.34, z, 0.017, 2.15, 2.042)
      box(0x6684a4, x + s * 0.212, 4.8, z - 1.062, 0.105, 9.5, 0.069)
      box(iron, x + s * 0.22, 9.197, z, 0.73, 0.098, 0.123)
    }
    // Raised bronze procession across the blue glass, framed by the aluminium wings.
    for (let i = 0; i < 7; i++) {
      const z = (i - 3) * 2.38,
        dy = 0.46 * cos(i * 1.94),
        a = x + s * 0.386
      oval(bronze, a, 5.8 + dy, z, 0.43, 0.61, 0.51)
      oval(0x765236, a, 5.01 + dy, z, 0.518, 1.21, 0.831)
      for (const v of signs) {
        const tip = 5.47 + dy + 0.74 * cos(i + v * 2)
        beam(bronze, [a, 5.32 + dy, z], [a, tip, z + v * 0.848], 0.198)
        beam(bronze, [a, 4.64 + dy, z], [a, 3.48 + dy, z + v * 0.422], 0.225)
        oval(0x82532e, a, 3.45 + dy, z + v * 0.447, 0.18, 0.148, 0.45)
        for (let j = 0; j < 4; j++) {
          const angle = j * 0.274
          beam(
            0xba8646,
            [a, 5.95 + dy, z],
            [a, 6 + dy + cos(angle) * 0.76, z + v * sin(angle) * 0.78],
            0.107,
          )
        }
      }
      if (i % 2) post(bronze, a, 4.66 + dy, z, 0.686, 0.655, 0.267)
    }
    box(shell, x + s * 0.234, 9.82, 0, 0.61, 0.77, 21.1)
    for (const v of signs) {
      const wing = new T.Shape()
      wing.moveTo(0, 0)
      wing.bezierCurveTo(5.66, 0.46, 8.88, 4.05, 9.07, 8.9)
      wing.bezierCurveTo(9.54, 10.7, 11.88, 11.33, 13.71, 11.79)
      wing.quadraticCurveTo(14.48, 11.85, 14.11, 11.48)
      wing.bezierCurveTo(10.84, 10.32, 11.35, 9.44, 11.82, 8.87)
      wing.quadraticCurveTo(13.45, 6.22, 10.18, 4.47)
      wing.lineTo(10.18, 0)
      wing.closePath()
      const bevel = new T.Mesh(
        new T.ExtrudeGeometry(wing, { depth: 0.247, bevelEnabled: false, curveSegments: 12 }),
        new T.MeshLambertMaterial({ color: shell }),
      )
      bevel.rotation.y = (-v * PI) / 2
      bevel.position.set(x + s * 0.291, 0, 0)
      bevel.receiveShadow = bevel.castShadow = true
      g.root.add(bevel)
      box(iron, 0, 1.59, v * 10.027, 12.96, 2.99, 0.142)
      for (let k = -6; k <= 6; k++) box(k % 2 ? shell : silver, k, 1.5, v * 10.123, 0.069, 2.91, 0.08)
      for (let k = 0; k < 14; k++) box(rib, 0, 0.26 + k * 0.162, v * 10.184, 12.7, 0.024, 0.036)
      box(white, 0, 2.94, v * 10.23, 13.64, 0.635, 0.18)
      for (let k = -2; k <= 2; k++) box(0x787f87, 0, 3.02 + k * 0.063, v * 10.11, 13.52, 0.038, 0.122)
      for (let k = -6; k <= 6; k += 2) box(silver, k, 3.79, v * 10.02, 0.045, 1.061, 0.046)
      for (let k = 0; k < 4; k++) box(shell, 0, 3.51 + k * 0.237, v * 10.02, 13.17, 0.046, 0.045)
    }
    box(0xa77844, s * 3.23, 7.38, 1.23, 0.24, 0.878, 23.75)
    box(0x522032, s * 3.31, 7.89, 1.23, 0.071, 0.13, 23.76)
    box(shell, s * 5.25, 10.22, 0, 3.75, 0.18, 20, 0.0, 0, -s * 0.106)
    for (let j = -6; j <= 6; j++)
      box(white, s * 5.224, 10.071, j * 1.623, 3.93, 0.247, 0.116, 0, 0, -s * 0.106)
    for (let j = -4; j <= 4; j++) box(iron, s * 3.313, 7.466, 1.16 + j * 2.62, 0.085, 0.896, 0.096)
  }
  panel(
    0,
    2.945,
    10.34,
    13.44,
    0.598,
    0,
    banner('↓   ENTRADA      •      ESTACIÓN SOCAVÓN      •      SALIDA    ×'),
  )
  panel(0, 2.94, -10.34, 12.8, 0.6, PI, banner('TELEFÉRICO TURÍSTICO DE ORURO'))
  box(wood, 0, 7.285, 1.31, 6.47, 0.55, 23.63)
  for (let j = -2; j <= 2; j++) box(0x885527, j * 1.16, 6.993, 1.31, 0.061, 0.047, 23.63)
  for (let j = -3; j <= 3; j++) {
    const h = 3.2 * Math.sqrt(1 - ((j * 0.857) / 3.2) ** 2)
    for (const z of [-10.719, 13.245]) box(0x242b38, j * 0.857, 7.636 + h / 2, z, 0.054, h, 0.094)
  }
  for (let j = 0; j < 20; j++) {
    const a = ((j + 0.5) * PI) / 20
    box(0x515568, 3.23 * cos(a), 7.67 + 3.2 * sin(a), 1.31, 0.527, 0.164, 23.67, 0, 0, a + PI / 2)
    for (const z of [-10.56, 13.17]) {
      box(wine, 3.22 * cos(a), 7.67 + 3.25 * sin(a), z, 0.521, 0.159, 0.148, 0, 0, a + PI / 2)
      const h = 3.18 * sin(a)
      box(0x34445b, 3.18 * cos(a), 7.58 + h / 2, z - 0.069, 0.54 * sin(a), h, 0.069)
    }
  }
  post(0xb3a290, 0, 3.49, 12.16, 0.89, 6.98)
  box(0xae977c, 0, 3.52, 12.16, 1.522, 7, 0.948)
  box(0x58515b, 0, 6.944, 12.16, 5.61, 0.162, 1.29)
  block(-0.86, 0.86, 11.25, 13.09)
  // Latticework and pulley train at the first support in front of the station.
  const y = 10.72,
    z = 22.1
  post(0x8c9093, 0, y / 2, z, 0.486, y, 0.367)
  block(-0.55, 0.55, z - 0.55, z + 0.55)
  for (const v of signs) {
    beam(rib, [0, y - 1.42, z], [v * 2.93, y + 0.34, z], 0.19)
    box(iron, v * 2, y - 0.31, z, 0.19, 0.198, 4.66)
    for (let j = -4; j <= 4; j++) {
      oval(0x48515d, v * 2, y - 0.026, z + j * 0.51, 0.25, 0.486, 0.486)
      oval(silver, v * 2.107, y - 0.023, z + j * 0.51, 0.143, 0.34, 0.34)
    }
    for (const h of [0, 0.64]) box(silver, 0, y + h, z + v * 0.57, 6.4, 0.073, 0.061)
    for (let j = -3; j <= 3; j++) box(silver, j, y + 0.29, z + v * 0.57, 0.063, 0.745, 0.053)
  }
}

function rail(g, points, y, pillar = brick) {
  for (let j = 1; j < points.length; j++) {
    const [a, b] = points[j - 1],
      [c, d] = points[j]
    const n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 0.483))
    for (const level of [0.09, 0.879]) g.beam(pillar, [a, y + level, b], [c, y + level, d], 0.169)
    for (let k = 0; k < n; k++) {
      const x = a + ((c - a) * k) / n,
        z = b + ((d - b) * k) / n
      if (k % 7 === 0 && n > 3) g.box(pillar, x, y + 0.469, z, 0.243, 0.932, 0.331)
      else {
        g.post(white, x, y + 0.5, z, 0.065, 0.746)
        g.oval(white, x, y + 0.453, z, 0.262, 0.465, 0.262)
      }
    }
  }
}

function obelisk(g, block) {
  const { box, post, beam, oval } = g
  const x = -12.1,
    z = 50.17
  box(0xeae5dc, x, 0.412, z, 6.81, 0.81, 14.39)
  block(x - 3.45, x + 3.43, z - 7.21, z + 7.21)
  const ends = []
  for (const v of signs) {
    post(0xeae5dc, x, 0.409, z + v * 7.19, 3.395, 0.817)
    block(x - 2.825, x + 2.825, z + v * 8.38 - 1.5, z + v * 8.38 + 1.5)
    const arc = []
    for (let k = 0; k <= 12; k++) {
      const a = (k / 12) * PI
      arc.push([x + 3.24 * cos(a) * v, z + v * (7.11 + 3.24 * sin(a))])
    }
    ends.push(...arc)
  }
  rail(g, [...ends.slice(12), ends[0]], 0.806, white)
  rail(g, ends.slice(0, 13), 0.806, white)
  post(0xeeeae3, x, 2.138, z, 2.479, 2.659)
  for (const [dy, c] of [white, 0xe3dfd9, white, 0xe3dfd9, white, 0x898f68].entries())
    post(c, x, 3.087 + 0.156 * dy, z, 2.518, 0.16)
  box(white, x, 2.484, z, 5.471, 3.36, 3.297)
  box(0x433638, x + 2.77, 1.927, z, 0.144, 2.252, 1.058)
  for (let k = -3; k <= 3; k++) box(iron, x + 2.85, 2.052, z + k * 0.134, 0.042, 1.972, 0.035)
  for (const v of signs) {
    box(white, x + 2.77, 1.828, z + 1.235 * v, 0.511, 2.079, 0.561)
    box(white, x + 2.77, 2.928, z + 1.235 * v, 0.627, 0.106, 0.687)
    box(0x778158, x + v * 1.271, 5.796, z, 0.162, 3.749, 0.382)
    box(0x778158, x, 5.796, z + v * 1.271, 0.382, 3.749, 0.162)
    box(bronze, x, 5.751, z + v * 1.394, 0.696, 1.156, 0.071)
    oval(0xcd9e53, x, 5.9, z + v * 1.457, 0.461, 0.438, 0.081)
  }
  box(0x656053, x + 2.874, 3.511, z, 0.063, 0.348, 1.164)
  for (const s of signs) {
    const a = x + 1.29 * s
    box(0x987d54, a, 5.88, z, 0.125, 1.19, 0.82)
    oval(0xbf995f, a + s * 0.062, 5.925, z, 0.257, 0.746, 0.553)
    box(0x776046, a + s * 0.103, 5.495, z, 0.106, 0.128, 0.624)
    for (const v of signs) {
      box(0x72835a, x + s * 1.136, 5.91, z + v * 1.119, 0.339, 3.851, 0.391)
      box(white, x + s * 1.136, 4.175, z + v * 1.119, 0.498, 0.222, 0.466)
    }
  }
  box(white, x, 5.634, z, 2.546, 3.42, 2.546)
  box(white, x, 7.76, z, 1.833, 0.948, 1.833)
  for (let j = 0; j < 4; j++) {
    box(
      0x778158,
      x + cos((PI * j) / 2) * 0.926,
      7.695,
      z + sin((PI * j) / 2) * 0.926,
      0.282,
      1.199,
      0.281,
    )
  }
  post(white, x, 12.269, z, 0.838, 8.171, 0.33)
  beam(iron, [x, 16.33, z], [x, 18.95, z], 0.06)
}

function flood(g, x, z, n = 1) {
  const { box, beam, oval, post } = g
  post(0xa13c38, x, 6.13, z, 0.086, 12.26, 0.059)
  for (let j = 0; j < 20; j++) box(iron, x, 12.07 - j * 0.235, z, 0.058, 0.037, 0.399)
  const w = n > 1 ? 0.479 : 0.94
  box(iron, x, 12.251, z, 0.076, 0.079, 2 * w + 0.322)
  for (const s of signs) {
    beam(iron, [x, 11.226, z], [x, 12.231, z + s * w], 0.041)
    oval(0x51535b, x, 12.517, z + s * w, 0.476, 0.602, 0.603)
    const a = x > 0 ? -1 : 1
    oval(0xc1b288, x + a * 0.13, 12.473, z + s * w, 0.339, 0.485, 0.502)
    oval(0xf4e7cb, x + a * 0.218, 12.437, z + s * w, 0.224, 0.251, 0.248)
  }
}

function plaza(g, block) {
  const { box, post, oval, panel, beam } = g,
    rnd = random(233)
  // This paved link stays clear of the church atrium and of the route on Junín.
  const paving = texture(640, 2048, (c) => {
    const h = 2048 / 80
    c.fillStyle = '#968773'
    c.fillRect(0, 0, 640, 2048)
    for (let j = 0; j < 80; j++)
      for (let i = 0; i < 25; i++) {
        const edge = i === 1 || i === 23 || j === 1 || j === 78
        const bands = i === 4 || i === 20 || j % 12 === 0
        c.fillStyle = edge ? '#9d5c49' : bands ? '#b08d76' : rnd() < 0.44 ? '#d9c4ae' : '#d3c0aa'
        c.fillRect(i * h, j * h, h - 0.82, h - 0.81)
      }
    const grit = document.createElement('canvas')
    grit.width = grit.height = 128
    const gc = grit.getContext('2d')
    for (let j = 0; j < 810; j++) {
      gc.fillStyle = rnd() < 0.5 ? '#6a543b22' : '#fff2c624'
      gc.fillRect(rnd() * 128, rnd() * 128, 1.45, 1.41)
    }
    const gpat = c.createPattern(grit, 'repeat')
    if (gpat) {
      c.fillStyle = gpat
      c.fillRect(0, 0, 640, 2048)
    }
  })
  panel(33.35, 0.032, 55.82, 23.11, 89.77, 0, paving, true)
  for (const z of [17, 35, 54, 71, 91]) {
    const x = 41.64
    box(0xa54b3d, x, 0.211, z, 2.53, 0.427, 5.8)
    box(0xd3b99e, x, 0.436, z, 2.719, 0.092, 5.957)
    box(0x705242, x, 0.489, z, 2.439, 0.051, 5.587)
    for (let j = 0; j < 20; j++) {
      const xx = x + rnd() * 1.67 - 0.835,
        zz = z + rnd() * 4.85 - 2.425
      oval(j % 2 ? 0x697b38 : 0x527148, xx, 0.706, zz, 0.922, 0.73, 0.919)
      oval([0xae3237, 0xe2aa28, 0xc73763][j % 3], xx, 1.019, zz, 0.221, 0.205, 0.273)
    }
    block(x - 1.277, x + 1.277, z - 2.99, z + 2.99)
    post(0x34494b, x, 2.434, z, 0.071, 4.872)
    for (const s of signs) {
      beam(iron, [x, 4.11, z], [x + s * 0.631, 4.62, z], 0.061)
      post(iron, x + s * 0.632, 4.604, z, 0.14, 0.17)
      oval(0xffedbe, x + s * 0.632, 4.871, z, 0.478, 0.52, 0.478)
      const xx = x - 1.833
      box(iron, xx, 0.235, z + s * 0.941, 0.512, 0.471, 0.11)
    }
    for (let j = 0; j < 4; j++) {
      box(0x96532d, x - 2.055 + j * 0.139, 0.508, z, 0.124, 0.084, 2.486)
      box(0x86502d, x - 1.595, 0.71 + j * 0.098, z, 0.072, 0.076, 2.486)
    }
    block(x - 2.12, x - 1.542, z - 1.24, z + 1.24)
  }
  // Rear stone cladding, recessed steel doors and vertical buttresses under the seats.
  box(0xad937c, 21.98, 1.12, 51.25, 0.114, 2.224, 81.51)
  for (let j = 0; j <= 20; j++) {
    const z = 10.918 + j * 4.027
    box(0xdac5ac, 22.069, 3.111, z, 0.287, 6.233, 0.326)
    if (j % 4 === 1) {
      box(0x4a4141, 22.109, 1.39, z + 1.984, 0.06, 2.731, 2.576)
      for (let k = 0; k < 13; k++) box(0x736357, 22.153, 1.37, z + 0.81 + k * 0.197, 0.033, 2.643, 0.044)
      box(wine, 22.221, 2.914, z + 1.99, 0.511, 0.155, 2.904)
    }
  }
  for (const y of [2.252, 5.959]) box(0xe1cbb7, 22.171, y, 51.245, 0.145, 0.155, 81.33)
  for (let j = 0; j < 22; j++) {
    const a = rnd() * PI * 2
    oval(
      j % 2 ? 0x9f7c65 : 0xb59680,
      23.18 + cos(a) * rnd() * 0.97,
      0.402,
      62.7 + sin(a) * rnd() * 1.84,
      1.262,
      1.78 * rnd() + 0.45,
      1.374,
    )
  }
  block(22.047, 24.59, 60.818, 64.603)
}

function terraces(g, block, seat) {
  const { box, beam } = g
  box(0xe3dfd7, 12.055, 1.095, 51.25, 3.97, 2.19, 81.5)
  box(0xb6cf8c, 12.064, 2.21, 51.25, 4.079, 0.095, 81.59)
  block(10.11, 21.62, 10.5, 92)
  for (let j = 0; j < 2; j++)
    g.panel(9.986, 1.096, 30.875 + 40.75 * j, 40.75, 2.165, -PI / 2, whitewash(texture, 852 + j, true))
  for (let j = 0; j < 40; j++) {
    box(j % 4 ? 0xdfdcd8 : 0xe6e5e2, 10.052, 1.086, 11.51 + j * 2.032, 0.052, 2.116, 2.014)
    for (let k = 0; k < 3; k++)
      box(0x6e665d, 9.977, 0.365 + k * 0.71, 11.494 + j * 2.032, 0.034, 0.076, 0.071)
  }
  rail(
    g,
    [
      [10.23, 10.68],
      [10.23, 91.82],
    ],
    2.245,
    0x9db77c,
  )
  for (const z of [10.63, 91.85])
    rail(
      g,
      [
        [10.24, z],
        [13.67, z],
      ],
      2.21,
    )
  const tones = [
    0x40815c, 0x32754e, 0xd7ab5f, 0xd5b666, 0xa25851, 0xae5b57, 0x457955, 0xa09560, 0xc7ad60, 0xa84947,
  ]
  const enamel = random(1833)
  const seatColor = (j, z) => {
    if (z < 41.5 + Math.min(j, 6) * 0.62) return tones[j]
    if (z < 65.88 - Math.max(0, j - 3) * 0.56) return 0xb25f56
    const gap = Math.abs(z - 74.764)
    return Math.abs(gap - (0.854 + j * 1.328)) < 1.79 ||
      (j >= 6 && Math.abs(gap - 1.822 * (j - 6)) < 1.38)
      ? 0x315c76
      : 0xd3d0c5
  }
  // Ten concrete tiers, separated by two-step circulation aisles.
  const edges = [10.5, 17.4, 31, 44.95, 57.5, 71.95, 85.08, 92]
  for (let j = 0; j < 10; j++) {
    const x = 14.24 + j * 0.716,
      y = 2.663 + j * 0.398
    for (let b = 0; b < edges.length - 1; b++) {
      const a = edges[b],
        length = edges[b + 1] - a - 1.436,
        z = a + 0.718 + length / 2
      if (b === 0 || b === 6) continue
      box(0x987362, x, y / 2, z, 0.718, y, length)
      box(0xad9781, x - 0.044, y + 0.018, z, 0.773, 0.069, length)
      box(0x392633, x - 0.367, y - 0.071, z, 0.041, 0.053, length)
      // Subdivide the broad tiers into individual enamelled seats.
      for (let k = 0.347; k < length; k += 0.627) {
        const zz = a + 0.717 + k
        const shade = new T.Color(seatColor(j, zz)).multiplyScalar(0.8 + 0.31 * enamel()).getHex()
        box(shade, x - 0.102, y + 0.064, zz, 0.603, 0.094, 0.561)
        box(shade, x + 0.124, y + 0.219, zz, 0.099, 0.353, 0.541, -0.017, 0, -0.14)
        box(shade, x + 0.151, y + 0.382, zz, 0.108, 0.074, 0.417, 0, 0, -0.14)
        box(0xd8c8b7, x - 0.356, y - 0.126, zz + 0.273, 0.038, 0.238, 0.031)
        seat(x - 0.159, y + 0.046, zz, 1, false)
      }
    }
    for (const a of edges) {
      const z = a === 10.5 ? a + 0.359 : a === 92 ? a - 0.359 : a
      for (const v of signs) {
        const h = y + (v === -1 ? -0.172 : 0.028)
        box(0xe2cdb6, x + v * 0.179, h / 2, z, 0.357, h, z === a ? 1.437 : 0.721)
        box(gold, x + v * 0.179 - 0.136, h, z, 0.077, 0.037, z === a ? 1.437 : 0.721)
      }
    }
  }
  for (const z of edges) {
    beam(iron, [13.98, 3.47, z], [21.11, 7.44, z], 0.059)
    for (let j = 0; j <= 5; j++) box(iron, 13.986 + 1.426 * j, 2.916 + j * 0.796, z, 0.071, 1.111, 0.071)
  }
  box(stone, 21.49, 3.17, 51.25, 0.914, 6.341, 81.555)
  box(brick, 21.461, 6.376, 51.25, 0.982, 0.089, 81.54)
  rail(
    g,
    [
      [21.704, 10.49],
      [21.704, 92],
    ],
    6.393,
    0x9db77c,
  )
  for (const z of [8.2, 35.14, 61.65, 91.27]) flood(g, 11.337, z, 2)
  for (const z of [27.35, 70.85]) flood(g, 14.033, z, 1)
  for (const z of [20.1, 49.8, 83.1]) flood(g, 21.69, z, 2)
  for (const z of [14.432, 88.195]) {
    box(0xe8e7e3, 17.511, 4.218, z, 7.413, 4.074, 7.647)
    box(0x9db77c, 17.488, 6.25, z, 7.688, 0.146, 7.728)
    rail(
      g,
      [
        [13.81, z - 3.71],
        [13.81, z + 3.71],
      ],
      6.241,
      0x9db77c,
    )
    for (const s of signs)
      rail(
        g,
        [
          [13.892, z + 3.731 * s],
          [21.312, z + 3.731 * s],
        ],
        6.241,
        0x9db77c,
      )
  }
  // Rear walkway and stairs, open to the plaza behind the seating.
  for (const z of [10.57, 92]) {
    beam(iron, [13.83, 3.327, z], [21.401, 7.46, z], 0.079)
    for (let j = 0; j < 12; j++) {
      const y = (j + 1) * 0.185
      box(0xb39880, 11.87, y / 2, z + (z < 50 ? -1 : 1) * (3.6 - j * 0.297), 3.09, y, 0.301)
    }
    block(10.3, 13.45, z < 50 ? 6.87 : 92, z < 50 ? 10.55 : 95.67)
  }
  for (const z of [10.63, 91.84]) {
    const s = z < 50 ? -1 : 1
    for (let i = 0; i < 12; i++) {
      const h = 2.323 + i * 0.328
      box(0xe3ded5, 14.191 + i * 0.598, h / 2, z + s * 0.047, 0.61, h, 0.225)
    }
  }
  // A white cross is visible over the north section from Adolfo Mier.
  box(white, 22.91, 5.49, 62.72, 0.371, 10.98, 0.371)
  box(white, 22.91, 9.58, 62.72, 0.365, 0.307, 2.56)
  block(22.609, 23.18, 62.45, 63.011)
}

function temporary(g, block, seat) {
  const { box, beam, panel } = g
  // Lower bleachers, steel braces and wooden treads. Keep the sightline open above.
  for (const side of signs) {
    const starts = side === 1 ? [12, 25.46, 38.92, 52.38, 65.84, 79.3] : [12, 25.46, 67.4, 80.86]
    for (const [n, a] of starts.entries()) {
      const length = 12.47
      const rows = side === 1 ? 5 : 8,
        front = side === 1 ? 7.265 : 8.021
      const edge = front + rows * 0.529
      block(
        ...(side === 1 ? [front - 0.428, edge] : [-edge, -front + 0.428]),
        a - 0.077,
        a + length + 0.079,
      )
      for (let k = 0; k < rows; k++) {
        const x = (front + 0.249 + k * 0.529) * side,
          y = 0.606 + 0.384 * k
        box(iron, x, y - 0.053, a + length * 0.5, 0.517, 0.066, length)
        box(n % 2 ? 0x6485a1 : 0x658993, x, y, a + length * 0.5, 0.483, 0.064, length)
        for (let z = a + 0.415; z < a + length; z += 0.63)
          seat(x - 0.082 * side, y + 0.039, z, side, k === 0 ? 2 : 1)
      }
      for (let i = 0; i <= 6; i++) {
        const z = a + (i * length) / 6,
          h = rows * 0.384 + 0.188
        box(iron, (edge - 0.084) * side, h * 0.5, z, 0.073, h, 0.081)
        beam(iron, [front * side, 0.34, z], [side * (edge - 0.171), h, z], 0.111)
        beam(iron, [side * (edge - 0.072), 0.06, z], [side * (front + 0.117), 0.362, z], 0.065)
        if (i < 6) {
          beam(iron, [(edge - 0.084) * side, 0.14, z], [(edge - 0.084) * side, h, z + length / 6], 0.059)
          beam(iron, [(edge - 0.084) * side, h, z], [(edge - 0.084) * side, 0.14, z + length / 6], 0.059)
        }
        box(silver, side * (front - 0.431), 0.552, z, 0.056, 1.103, 0.061)
        box(silver, side * (front - 0.431), 0.069, z, 0.419, 0.083, 0.071)
      }
      for (const y of [0.153, 1.081])
        box(silver, side * (front - 0.431), y, a + length * 0.5, 0.053, 0.064, length)
      for (let z = a + 0.15; z < a + length; z += 0.266)
        box(silver, side * (front - 0.431), 0.616, z, 0.022, 0.925, 0.026)
      if (n % 2 === 0) {
        box(wine, side * (front - 0.478), 0.585, a + 6.23, 0.073, 0.656, 6.32)
        panel(
          side * (front - 0.522),
          0.585,
          a + 6.23,
          6.23,
          0.633,
          (-side * PI) / 2,
          banner('ORURO   •   2026'),
        )
      }
      if (side < 0) {
        for (const z of [a + 0.12, a + length - 0.12]) {
          box(iron, -edge, 3.03, z, 0.099, 6.05, 0.092)
          beam(iron, [-edge, 5.89, z], [-front, 5.23, z], 0.112)
          beam(iron, [-edge, 4.29, z], [-front, 5.23, z], 0.082)
        }
        box(
          n % 2 ? 0xbe2b34 : 0xe77a28,
          -(front + edge) / 2,
          5.599,
          a + length / 2,
          4.89,
          0.082,
          length,
          0,
          0,
          -0.154,
        )
        box(n % 2 ? 0xbe2b34 : 0xe77a28, -front + 0.274, 5.03, a + length / 2, 0.059, 0.43, length)
      }
    }
  }
  // Two southern lookouts and one by the station, as in the 2026 concession.
  for (const [x, z] of [
    [12.01, 14.74],
    [12.01, 22.45],
    [12.01, 83.71],
  ]) {
    for (const s of signs)
      for (const v of signs) {
        box(iron, x + s * 1.48, 4.165, z + v * 2.31, 0.113, 3.811, 0.113)
        beam(iron, [x + s * 1.48, 2.366, z - v * 2.31], [x + s * 1.48, 4.228, z + v * 2.31], 0.066)
      }
    box(iron, x, 4.249, z, 3.14, 0.132, 4.89)
    box(wine, x, 6.093, z, 3.762, 0.16, 5.431)
    for (let j = 0; j < 7; j++) seat(x - 1.152, 4.671, z - 1.91 + j * 0.64, 1, true)
    box(wine, x - 1.518, 4.566, z, 0.147, 0.636, 4.85)
    panel(x - 1.622, 4.55, z, 4.714, 0.586, -PI / 2, banner('AV. CÍVICA'))
  }
}

function crowd(g) {
  const rand = random(1986)
  const knit = [
    0x19416a, 0x292831, 0x393a4d, 0x903452, 0x12898e, 0x46756b, 0xb83023, 0xc57a43, 0xebe1ce, 0x4275b8,
    0x564569,
  ]
  const pick = (a) => a[Math.floor(rand() * a.length)]
  const clock = { value: 0 }
  g.mat.onBeforeCompile = (shader) => {
    shader.uniforms.clock = clock
    shader.vertexShader =
      'uniform float clock;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float id=instanceMatrix[3].z;
      transformed.y+=0.04*sin(id*8.5+clock*2.4);
    `,
      )
  }
  function seat(x, y, z, side, close) {
    if (rand() > (close ? 0.83 : 0.64)) return
    const shirt = pick(knit),
      skin = pick([0xae6844, 0xc88c5b, 0xebb88c, 0x975337])
    const hat = rand() < 0.56 ? pick(knit) : 0x292328,
      h = 0.463 + rand() * 0.153
    const top = y + h,
      face = x - 0.093 * side
    g.box(shirt, x, y + h / 2, z, 0.324, h, 0.401, 0, 0, 0.133 * side)
    g.oval(skin, face, top + 0.118, z, 0.261, 0.286, 0.244)
    g.box(hat, face, top + 0.239, z, 0.286, 0.107, 0.279)
    g.box(0x282841, x - 0.258 * side, y - 0.037, z, 0.367, 0.226, 0.354)
    if (rand() < 0.214) g.beam(shirt, [x, top - 0.14, z + 0.133], [face, top + 0.32, z + 0.348], 0.101)
    if (!close) return
    g.box(hat, face - 0.058 * side, top + 0.206, z, 0.347, 0.024, 0.311)
    if (close === 2)
      for (const v of signs) {
        g.box(0x20202a, x - 0.402 * side, y - 0.188, z + v * 0.093, 0.135, 0.335, 0.123)
        g.box(0x272532, x - 0.463 * side, y - 0.343, z + v * 0.093, 0.236, 0.088, 0.129)
        g.beam(
          shirt,
          [x, top - 0.113, z + v * 0.159],
          [face - 0.191 * side, y + 0.155, z + v * 0.226],
          0.116,
        )
        g.box(skin, face - 0.202 * side, y + 0.159, z + v * 0.226, 0.112, 0.094, 0.096)
        g.box(0x241926, face - 0.109 * side, top + 0.131, z + v * 0.049, 0.031, 0.019, 0.027)
        g.box(0x92312a, face - 0.109 * side, top + 0.067, z, 0.032, 0.017, 0.056)
      }
    if (close !== 2 || rand() < 0.3)
      g.box(0x241926, face - 0.119 * side, top + 0.138, z, 0.035, 0.037, 0.173)
  }
  return { seat, clock }
}

function makeBlocker(origin, angle, out) {
  return (x0, x1, z0, z1) => {
    const r = Math.max(0.15, Math.min(1.57, (x1 - x0) / 2, (z1 - z0) / 2))
    const w = Math.max(0, x1 - x0 - 2 * r),
      d = Math.max(0, z1 - z0 - 2 * r)
    const nx = Math.ceil(w / (1.47 * r)),
      nz = Math.ceil(d / (1.47 * r))
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= nz; j++) {
        if (i && j && i < nx && j < nz) continue
        const x = x0 + r + (w * i) / (nx || 1),
          z = z0 + r + (d * j) / (nz || 1)
        out.push({
          x: origin.x + cos(angle) * x + sin(angle) * z,
          z: origin.z - sin(angle) * x + cos(angle) * z,
          r,
        })
      }
  }
}

function collectCivicaObstacles(start, yaw, cable, cableYaw) {
  const obstacles = [],
    festivalObstacles = []
  const block = makeBlocker(start, yaw, obstacles)
  const temp = makeBlocker(start, yaw, festivalObstacles)
  const terminalBlock = makeBlocker(cable, cableYaw, obstacles)
  // terraces
  block(10.11, 21.62, 10.5, 92)
  for (const z of [10.57, 92]) block(10.3, 13.45, z < 50 ? 6.87 : 92, z < 50 ? 10.55 : 95.67)
  block(22.609, 23.18, 62.45, 63.011)
  // westEnd (civicaMier)
  for (const z of [-5.45, 5.57]) block(10.29, 46.25, z - 0.077, z + 0.094)
  block(45.76, 46.19, -5.5, 5.59)
  for (const [x, z, w] of [
    [17.29, -9.143, 13.18],
    [29.58, -9.143, 11.337],
    [41.67, -9.143, 12.764],
  ])
    block(x - w * 0.5, x + w * 0.5, z - 3.341, z + 3.341)
  block(10.056, 11.93, 3.859, 5.151)
  // east + obelisk
  block(-20.05, -18.52, 6.5, 95.7)
  block(-12.1 - 3.45, -12.1 + 3.43, 50.17 - 7.21, 50.17 + 7.21)
  for (const v of signs)
    block(-12.1 - 2.825, -12.1 + 2.825, 50.17 + v * 8.38 - 1.5, 50.17 + v * 8.38 + 1.5)
  for (const z of [7.24, 26, 35.36, 64.63, 75.571, 91.78]) block(-14.535, -14.25, z - 0.144, z + 0.144)
  block(-13.54, -12.348, 12.42, 14.16)
  // civicaDetalles
  for (const dx of [-16, -6, 6, 18]) block(dx - 0.12, dx + 0.12, 109.501, 109.739)
  block(4.474, 5.961, 111.372, 111.749)
  for (const [x, z] of [
    [28.51, 55.71],
    [26.33, 60.34],
    [29.86, 65.72],
  ])
    block(x - 0.71, x + 0.71, z - 0.71, z + 0.71)
  // plaza
  for (const z of [17, 35, 54, 71, 91]) {
    const x = 41.64
    block(x - 1.277, x + 1.277, z - 2.99, z + 2.99)
    block(x - 2.12, x - 1.542, z - 1.24, z + 1.24)
  }
  block(22.047, 24.59, 60.818, 64.603)
  // terminal
  terminalBlock(-6.7, 6.7, -10, 10)
  terminalBlock(-0.86, 0.86, 11.25, 13.09)
  terminalBlock(-0.55, 0.55, 22.1 - 0.55, 22.1 + 0.55)
  // temporary bleachers
  for (const side of signs) {
    const starts = side === 1 ? [12, 25.46, 38.92, 52.38, 65.84, 79.3] : [12, 25.46, 67.4, 80.86]
    const length = 12.47,
      rows = side === 1 ? 5 : 8,
      front = side === 1 ? 7.265 : 8.021,
      edge = front + rows * 0.529
    for (const a of starts) {
      temp(
        ...(side === 1 ? [front - 0.428, edge] : [-edge, -front + 0.428]),
        a - 0.077,
        a + length + 0.079,
      )
    }
  }
  return { obstacles, festivalObstacles }
}

export function createCivica(scene, project, festival = scene) {
  const start = project([-17.9680793, -67.1181127]),
    end = project([-17.9671616, -67.1178305])
  const cable = project([-17.96724, -67.11815]),
    summit = project([-17.9745098, -67.1206075])
  const yaw = Math.atan2(end.x - start.x, end.z - start.z)
  const cableYaw = Math.atan2(summit.x - cable.x, summit.z - cable.z)
  const { obstacles, festivalObstacles } = collectCivicaObstacles(start, yaw, cable, cableYaw)

  let built = false,
    avenue = null,
    station = null,
    lower = null,
    people = null,
    locals = null,
    paint = null,
    clock = null,
    all = []

  function ensureBuilt() {
    if (built) return
    built = true
    avenue = kit(scene)
    station = kit(scene)
    lower = kit(festival)
    people = kit(festival)
    locals = kit(scene)
    const noop = () => {}
    for (const [g, origin, angle] of [
      [avenue, start, yaw],
      [lower, start, yaw],
      [people, start, yaw],
      [locals, start, yaw],
      [station, cable, cableYaw],
    ]) {
      g.root.position.set(origin.x, 0, origin.z)
      g.root.rotation.y = angle
    }
    const c = crowd(people)
    clock = c.clock
    const art = pisal()
    avenue.panel(0.221, 0.008, 53.015, 69.4, 16.48, -PI / 2, art, true)
    paint = avenue.root.children.at(-1)
    paint.material.transparent = true
    paint.material.depthWrite = false
    terraces(avenue, noop, c.seat)
    westEnd(avenue, noop, texture)
    east(avenue, noop, texture, obelisk, flood)
    civicaDetalles(avenue, noop, texture)
    resting(locals)
    plaza(avenue, noop)
    terminal(station, noop)
    temporary(lower, noop, c.seat)
    all = [avenue, station, people, lower, locals]
    for (const g of all) g.finish()
    for (const mesh of people.root.children) mesh.castShadow = false
  }

  return {
    obstacles,
    festivalObstacles,
    update(time, x, z) {
      const d = Math.hypot((start.x + end.x) / 2 - x, (start.z + end.z) / 2 - z)
      if (d < 360) ensureBuilt()
      if (!built) return
      station.root.visible = avenue.root.visible = d < 329
      lower.root.visible = d < 236
      people.root.visible = d < 159
      locals.root.visible = d < 148 && !festival.visible
      paint.material.opacity = festival.visible ? 1 : 0.138
      clock.value = time
    },
    dispose() {
      for (const g of all) g.dispose()
    },
  }
}

// Approach steps and the raised limestone walk on the east side of Cívica.
export function civicaFloor(x, z) {
  if (x < -1385 && z < 947) return juninFloor(x, z)
  const dx = x + 1372.122479,
    dz = z - 1037.371514
  if (dx < -49 || dx > 56 || dz > 15 || dz < -98) return 0
  const a = dx * cos(2.85702597) - dz * sin(2.85702597)
  const b = dx * sin(2.85702597) + dz * cos(2.85702597)
  if (a > 9) return mierGrade(a, b)
  if (a < -19.88 || a > -11.77 || b < 4.93 || b > 97.59) return 0
  if (a > -13.57) {
    if (Math.abs(b - 74.598) < 0.909 && a < -12.51)
      return Math.min(0.938, 0.184 * (1 + Math.floor((-12.51 - a) / 0.225)))
    if (Math.abs(b - 39.55) < 0.769 && a < -12.57)
      return Math.min(0.683, 0.136 * (1 + Math.floor((-12.57 - a) / 0.221)))
    return 0
  }
  if (b < 6.5) return Math.min(0.8, (1 + Math.floor((b - 4.93) / 0.31)) * 0.16)
  if (b > 96) return Math.min(0.704, (1 + Math.floor((97.59 - b) / 0.31)) * 0.1408)
  return 0.032 + (b < 39.55 ? 0.799 : b < 53.36 ? 0.625 : b < 74.45 ? 0.979 : 0.733)
}
