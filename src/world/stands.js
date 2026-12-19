import { profileAt, underBridge } from './path'
import { bolivarFixtures, foodSigns, marketFixture } from './marketSeats'
import * as THREE from 'three'

const { sin, cos, PI } = Math
const bright = [0xee2948, 0x12acb8, 0xffbe26, 0xf4781e, 0x3050b7, 0x26a55a, 0xf64996, 0xf8ede0]
const wool = [
  0x6e234c, 0xb62f35, 0xb33d67, 0x456c9d, 0x21375b, 0x432e46, 0xedc28d, 0x226761, 0x087391, 0xb27943,
  0x338079, 0x201f37, 0x333147, 0x44405d, 0x403134, 0xf7e9ce, 0xf4c23c, 0x944123, 0x931e24, 0x1b2331,
]
const skins = [0xb7734d, 0x9f5843, 0xd6966d, 0xe6b98c, 0xae6b52, 0xcb8055]
const bolivia = [0xde2338, 0xffcc21, 0x12884e]
const steel = 0x7e8795,
  iron = 0x414553,
  brass = 0xe4a235,
  white = 0xffffff
function random(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}

// One atlas shared by all sectors. The unprinted strip also supplies solid vertex colours.
function textiles() {
  const fabric = document.createElement('canvas')
  fabric.width = fabric.height = 1024
  const ctx = fabric.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, 1024, 1024)
  foodSigns(ctx)
  const phrases = [
    '¡VIVA ORURO!',
    'CARNAVAL • 2026',
    'BOLIVIA',
    'VIRGEN DEL SOCAVÓN',
    'ORURO',
    'SÁBADO DE PEREGRINACIÓN',
    '¡FUERZA, DANZARINES!',
    'CARNAVAL DE ORURO',
  ]
  const inks = ['#991530', '#164493', '#196653', '#a32355', '#d12b2f', '#672177', '#086573', '#20274d']
  phrases.forEach((phrase, i) => {
    ctx.save()
    ctx.translate(0, 64 + i * 120)
    ctx.fillStyle = inks[i]
    ctx.fillRect(0, 0, 1024, 120)
    for (let row of [0, 106]) {
      ctx.fillStyle = '#ffce54'
      ctx.fillRect(0, row, 1024, 14)
      ctx.fillStyle = inks[i]
      for (let x = 0; x < 1024; x += 16) ctx.fillRect(x, row + 3, 9, 8)
    }
    for (let x of [69, 955]) {
      ctx.save()
      ctx.translate(x, 60)
      ctx.rotate(PI / 4)
      for (let n = 0; n < 3; n++) {
        ctx.fillStyle = ['#ffcb29', inks[i], 'white'][n]
        ctx.fillRect(-30 + n * 10, -30 + n * 10, 60 - n * 20, 60 - n * 20)
      }
      ctx.restore()
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '900 76px Arial, sans-serif'
    ctx.fillStyle = '#320f32'
    ctx.fillText(phrase, 514, 68, 764)
    ctx.fillStyle = i % 3 === 1 ? '#ffdc67' : '#fff8e6'
    ctx.fillText(phrase, 512, 64, 764)
    ctx.restore()
  })
  const map = new THREE.CanvasTexture(fabric)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Local +Z faces the street. Flat faces, colours and small wind weights are baked once.
function batch() {
  const positions = [],
    colors = [],
    uv = [],
    anim = [],
    indices = []
  const palette = new Map()
  let motion = 0
  function face(a, b, c, d, col, print = -1) {
    if (!palette.has(col)) palette.set(col, new THREE.Color(col))
    const { r, g, b: blue } = palette.get(col)
    const k = positions.length / 3
    for (const p of d ? [a, b, c, d] : [a, b, c]) {
      positions.push(...p)
      colors.push(r, g, blue)
      anim.push(motion)
    }
    if (print < 0) {
      for (let i = 0; i < (d ? 4 : 3); i++) uv.push(0.995, 0.96)
    } else if (print >= 8) {
      const x = (print - 8) * 200
      const left = (x + 3) / 1024,
        right = (x + 197) / 1024
      uv.push(left, 0.947, right, 0.947, right, 0.996, left, 0.996)
    } else {
      const top = 1 - (64 + print * 120) / 1024
      uv.push(0, top - 119 / 1024, 1, top - 119 / 1024, 1, top - 0.001, 0, top - 0.001)
    }
    indices.push(k, k + 1, k + 2)
    if (d) indices.push(k, k + 2, k + 3)
  }
  function panel(x, y, z, w, h, col, print = -1) {
    face(
      [x - w / 2, y - h / 2, z],
      [x + w / 2, y - h / 2, z],
      [x + w / 2, y + h / 2, z],
      [x - w / 2, y + h / 2, z],
      col,
      print,
    )
  }
  function box(x, y, z, w, h, d, col) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2,
      n = z + d / 2,
      f = z - d / 2
    panel(x, y, n, w, h, col)
    face([r, b, f], [l, b, f], [l, t, f], [r, t, f], col)
    face([l, t, n], [r, t, n], [r, t, f], [l, t, f], col)
    face([l, b, f], [r, b, f], [r, b, n], [l, b, n], col)
    face([l, b, f], [l, b, n], [l, t, n], [l, t, f], col)
    face([r, b, n], [r, b, f], [r, t, f], [r, t, n], col)
  }
  function rod(a, b, r, col, sides = 4) {
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize()
    const u = new THREE.Vector3(0, Math.abs(axis.y) > 0.9 ? 0 : 1, Math.abs(axis.y) > 0.9 ? 1 : 0)
      .cross(axis)
      .normalize()
    const v = new THREE.Vector3().crossVectors(axis, u)
    let before, after
    for (let i = 0; i <= sides; i++) {
      const theta = (2 * PI * i) / sides
      const offset = u
        .clone()
        .multiplyScalar(cos(theta) * r)
        .addScaledVector(v, sin(theta) * r)
        .toArray()
      const next = a.map((n, j) => n + offset[j]),
        last = b.map((n, j) => n + offset[j])
      if (i) face(before, next, last, after, col)
      before = next
      after = last
    }
  }
  function cone(x, y, z, lower, upper, h, col, sides = 7, depth = 1) {
    const center = [x, y + h, z]
    let low, high
    for (let i = 0; i <= sides; i++) {
      const theta = (2 * PI * (i + 0.5)) / sides
      const a = [x + sin(theta) * lower, y, z + cos(theta) * lower * depth]
      const b = [x + sin(theta) * upper, y + h, z + cos(theta) * upper * depth]
      if (i) {
        face(low, a, b, high, col)
        face(high, b, center, null, col)
      }
      low = a
      high = b
    }
  }
  function finish() {
    const geo = new THREE.BufferGeometry()
    for (const [name, data, size] of [
      ['position', positions, 3],
      ['color', colors, 3],
      ['uv', uv, 2],
      ['motion', anim, 1],
    ]) {
      geo.setAttribute(name, new THREE.Float32BufferAttribute(data, size))
    }
    geo.setIndex(indices)
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    return geo
  }
  return {
    face,
    panel,
    box,
    rod,
    cone,
    finish,
    move: (n) => {
      motion = n
    },
  }
}

function spectator(g, lod, rnd, x, y, z, market = false) {
  const { cone, box, panel, rod, face, move } = g
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)]
  const shirt = pick(wool),
    skin = pick(skins),
    hat = pick(bright),
    hair = pick([0x26161a, 0x311a23, 0x191622, 0x54332b])
  const style = Math.floor(rnd() * 7),
    waving = rnd() < 0.36,
    glasses = rnd() < 0.26,
    scarf = rnd() < 0.46
  const side = rnd() < 0.5 ? -1 : 1,
    raised = rnd() < 0.26
  const h = 0.46 + rnd() * 0.2,
    top = y + h,
    head = top + 0.135,
    w = 0.16 + rnd() * 0.065
  if (lod === 2) {
    panel(x, y + h * 0.43, z, w * 2, h * 1.08, shirt)
    panel(x, head, z, 0.217, 0.29, skin)
    panel(x, head + 0.112, z + 0.012, 0.265, 0.11, style < 4 ? hat : hair)
    if (waving) panel(x + side * 0.24, top + 0.09, z, 0.085, 0.38, shirt)
    return
  }
  if (lod === 1) {
    cone(x, y, z, w, w + 0.025, h, shirt, 5, 0.76)
    cone(x, head - 0.11, z, 0.11, 0.14, 0.227, skin, 5)
    box(x, head + 0.124, z, 0.265, 0.122, 0.246, style < 4 ? hat : hair)
    if (glasses) panel(x, head + 0.024, z + 0.132, 0.19, 0.06, 0x141828)
    if (scarf) panel(x, top - 0.036, z + 0.183, w * 1.72, 0.08, hat)
    if (waving)
      rod([x + side * 0.15, top - 0.12, z], [x + side * 0.3, top + 0.23, z + 0.13], 0.06, shirt, 3)
    panel(x, y - 0.076, z + 0.28, 0.34, 0.198, 0x222531)
    return
  }
  // Bent legs with feet resting on the next step.
  for (const sign of [-1, 1]) {
    const leg = x + sign * 0.1
    if (market && style < 2) {
      rod([leg, y - 0.193, z + 0.292], [leg, y - 0.341, z + 0.323], 0.06, 0x332a30, 6)
    } else {
      rod([leg, y + 0.06, z + 0.03], [leg, y - 0.006, z + 0.335], 0.102, 0x263344, 4)
      rod([leg, y + 0.016, z + 0.31], [leg, y - 0.335, z + 0.345], 0.083, 0x202a39, 4)
    }
    box(leg, y - 0.346, z + 0.36, 0.14, 0.095, 0.191, 0x181927)
  }
  cone(x, y - 0.015, z, w * 0.95, w * 1.15, h, shirt, 7, 0.76)
  if (market) {
    // In this sector the crowd is at eye level and there is no advertising
    // sheet hiding the lap. Cardigans, pleats and shawls sit above the seats.
    if (style < 2) {
      cone(x, y - 0.219, z + 0.209, 0.25, 0.194, 0.346, shirt, 12, 0.884)
      cone(x, y - 0.194, z + 0.209, 0.25, 0.247, 0.024, hat, 12, 0.89)
      cone(x, y - 0.16, z + 0.209, 0.245, 0.246, 0.01, 0xe5cb9e, 12, 0.891)
      cone(x, top - 0.135, z, w * 1.35, 0.153, 0.147, hat, 9, 0.827)
      cone(x, top - 0.131, z, w * 1.357, w * 1.228, 0.023, 0xedc58e, 9, 0.831)
      for (const a of [-1, 1]) {
        rod(
          [x + a * 0.108, head - 0.02, z - 0.041],
          [x + a * 0.106, top - 0.232, z - 0.175],
          0.032,
          hair,
          5,
        )
        box(x + a * 0.106, top - 0.232, z - 0.175, 0.075, 0.049, 0.047, hat)
      }
    } else {
      const zipper = (t) => [x, y + h * t, z + w * (0.736 + t * 0.16)]
      rod(zipper(0.085), zipper(0.966), 0.007, 0xbbbec2)
      for (const a of [-1, 1])
        rod(
          [x + 0.103 * a, y + h * 0.21, z + w * 0.633],
          [x + 0.069 * a, y + h * 0.312, z + w * 0.741],
          0.013,
          0x40393f,
        )
    }
  }
  cone(x, top - 0.025, z, 0.082, 0.088, 0.082, skin, 5)
  cone(x, head - 0.092, z, 0.096, 0.139, 0.213, skin, 8, 0.91)
  cone(x, head + 0.036, z - 0.014, 0.145, 0.107, 0.111, hair, 8)
  face(
    [x - 0.023, head - 0.015, z + 0.112],
    [x, head - 0.038, z + 0.149],
    [x + 0.023, head - 0.015, z + 0.112],
    [x, head + 0.022, z + 0.111],
    skin,
  )
  if (glasses) {
    box(x, head + 0.022, z + 0.113, 0.224, 0.063, 0.036, 0x1b1927)
  } else
    for (let sign of [-1, 1]) {
      panel(x + 0.047 * sign, head + 0.021, z + 0.114, 0.023, 0.022, 0x311c18)
    }
  panel(x, head - 0.054, z + 0.104, 0.054, 0.013, 0x81312c)
  if (style === 0 || style === 1) {
    const fabric = style ? 0xb28861 : 0x3c2735
    cone(x, head + 0.11, z, 0.201, 0.175, 0.019, fabric, 9)
    cone(x, head + 0.129, z, 0.146, 0.124, 0.128, fabric, 9)
    cone(x, head + 0.13, z, 0.149, 0.145, 0.029, 0x271522, 9)
  } else if (style === 2 || style === 3) {
    cone(x, head + 0.079, z, 0.154, 0.115, 0.105, hat, 7)
    box(x, head + 0.087, z + 0.147, 0.239, 0.024, 0.135, hat)
  } else if (style === 4) {
    cone(x, head + 0.074, z, 0.146, 0.065, 0.193, hat, 7)
    cone(x, head + 0.114, z, 0.133, 0.129, 0.035, 0xf9dc9f, 7)
    cone(x, head + 0.26, z, 0.05, 0.04, 0.056, white, 5)
  } else if (style === 5) {
    cone(x, head - 0.185, z - 0.057, 0.17, 0.133, 0.25, hair, 7, 0.65)
  }
  if (scarf) {
    cone(x, top - 0.069, z, 0.152, 0.129, 0.082, hat, 7)
    panel(x + 0.073, top - 0.189, z + w * 0.9, 0.07, 0.307, hat)
  }
  for (let sign of [-1, 1]) {
    const up = waving && sign === side
    const joint = [x + sign * 0.252, top + (up ? 0.053 : -0.276), z + 0.077]
    const hand = [
      x + sign * (up ? 0.263 : 0.112),
      top + (up ? 0.314 : raised ? -0.055 : -0.347),
      z + (up ? 0.134 : 0.29),
    ]
    rod([x + sign * w * 0.76, top - 0.079, z], joint, 0.085, shirt, 5)
    if (up) move(0.045)
    rod(joint, hand, 0.068, shirt, 5)
    cone(hand[0], hand[1] - 0.04, hand[2], 0.053, 0.045, 0.092, skin, 5)
    if (up && raised) {
      rod(hand, [hand[0], hand[1] + 0.43, hand[2]], 0.013, 0xeed4a9, 3)
      for (let stripe = 0; stripe < 3; stripe++) {
        const edge = hand[1] + 0.418 - stripe * 0.066
        panel(hand[0] + sign * 0.142, edge - 0.033, hand[2], 0.284, 0.067, bolivia[stripe])
      }
    }
    move(0)
  }
}

function grandstand(type, lod) {
  const g = batch()
  const { box, rod, face, panel } = g
  const full = lod === 0
  const canopy = type % 4 !== 3
  const paint = [0xc02438, 0x154d9f, 0x008576, 0xe0a328, 0x33366d, 0x13649a, 0xb32146, 0xe0622c][type]
  const deck = type % 3 === 2 ? 0xb4977b : 0x666976
  const rows = type % 3 === 1 ? 3 : 4
  const eave = 2.84 + (rows - 1) * 0.54
  const rnd = random(type * 941 + 391)
  for (let i = 0; i < rows; i++) {
    const y = 0.68 + i * 0.54,
      z = 0.941 - i * 0.673
    box(0, y - 0.058, z, 8, 0.11, 0.674, deck)
    if (full) box(0, y - 0.275, z + 0.246, 7.97, 0.44, 0.05, iron)
    for (let j = 0; j < 12; j++) {
      const x = (j - 5.5) * 0.655 + (i % 2 ? 0.118 : -0.118) + 0.054 * (rnd() - 0.5)
      if (rnd() > 0.06) spectator(g, lod, rnd, x, y, z)
    }
  }
  if (lod !== 2) {
    for (let side of [-1, 1]) {
      const x = side * 3.97
      for (let i = 0; i < rows; i++) {
        const y = 0.68 + i * 0.54,
          z = 0.97 - i * 0.673
        box(x, y * 0.5, z, 0.052, y, 0.052, steel)
      }
      rod([x, 0.03, -1.44], [x, 0.739, 1.21], 0.043, iron)
      rod([x, 2.23, -1.39], [x, 0.48, 1.22], 0.051, steel)
      rod([x, 0.03, 1.2], [x, 2.07, -1.42], 0.043, iron)
      for (let y of [1.04, 1.57]) {
        rod([x, y, 1.33], [x, y + 1.6, -1.36], 0.039, steel)
      }
      box(x, 1.63, -1.38, 0.057, 3.24, 0.057, steel)
    }
    for (let x of [-3.94, -2, 0, 2, 3.94]) {
      box(x, 0.625, 1.352, 0.046, 1.25, 0.046, steel)
      box(x, 1.11, -1.358, 0.069, 2.22, 0.069, iron)
      if (full) {
        box(x, 0.406, 1.339, 0.153, 0.81, 0.14, iron)
        box(x, 0.07, 1.342, 0.231, 0.135, 0.246, iron)
        box(x, 1.24, 1.352, 0.066, 0.047, 0.065, brass)
      }
    }
    box(0, 1.104, 1.352, 8, 0.055, 0.045, steel)
    box(0, 0.965, 1.352, 8, 0.049, 0.043, steel)
    box(0, 2.52, -1.372, 8, 0.05, 0.05, steel)
    box(0, 3.13, -1.372, 8, 0.05, 0.05, iron)
    if (full)
      for (let x of [-3, -1, 1, 3]) {
        rod([x - 1, 0.01, -1.35], [x + 1, 2.23, -1.35], 0.041, steel)
        rod([x + 1, 0.01, -1.35], [x - 1, 2.23, -1.35], 0.041, steel)
      }
  }
  panel(0, 0.48, 1.46, 7.98, 0.893, white, type)
  if (canopy) {
    const back = eave + 0.31
    panel(0, back - 0.402, -1.417, 7.89, 0.8, paint)
    panel(0, back - 0.794, -1.403, 7.89, 0.073, 0xffdda0)
    panel(0, back - 0.635, -1.401, 7.89, 0.034, 0xffdda0)
    panel(0, (back - 1.72) * 0.5, -1.425, 7.91, back - 1.72, 0x3a3849)
    for (let x of [-3.94, 0, 3.94]) {
      if (x !== 0) box(x, eave * 0.5, 1.33, 0.06, eave, 0.06, steel)
      box(x, back * 0.5, -1.38, 0.068, back, 0.068, steel)
      if (full) rod([x, back, -1.4], [x, eave, 1.46], 0.057, iron)
    }
    const folds = 16
    for (let i = 0; i < folds; i++) {
      const x = -4 + i * 0.5
      const cloth = (type === 0 || type === 4 || type === 6) && i % 2 ? 0xffebc8 : paint
      face([x, eave, 1.5], [x + 0.5, eave, 1.5], [x + 0.5, back, -1.47], [x, back, -1.47], cloth)
      panel(x + 0.25, eave - 0.089, 1.5, 0.502, 0.18, cloth)
      if (lod !== 2)
        face(
          [x, eave - 0.178, 1.5],
          [x + 0.25, eave - 0.267, 1.493],
          [x + 0.5, eave - 0.178, 1.5],
          null,
          cloth,
        )
    }
    panel(0, back - 0.137, -1.47, 8, 0.279, paint)
    if (full) box(0, eave - 0.015, 1.39, 7.98, 0.054, 0.072, iron)
  } else {
    // A tricolour ripples over uncovered stands.
    rod([-3, 0, -1.37], [-3, eave + 0.63, -1.37], 0.035, iron)
    const height = (i, j) => eave + 0.62 - j * 0.31 - 0.045 * i
    const point = (i, j) => [-3 + i * 0.24, height(i, j), -1.27 + 0.13 * sin(i * 1.32 + j * 0.41)]
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++) {
        g.move((i + 1) * 0.016)
        face(point(i, j + 1), point(i + 1, j + 1), point(i + 1, j), point(i, j), bolivia[j])
      }
  }
  return g.finish()
}

function garland(type) {
  const g = batch()
  const rnd = random(type * 213 + 1114)
  const h = 6.0 + rnd() * 0.57
  const low = 1.02 + rnd() * 0.25
  const slope = rnd() * 2 - 1
  for (let sign of [-1, 1]) {
    g.rod([sign * 5.08, 0, sign * slope], [sign * 5.08, h + 0.09, sign * slope], 0.034, iron, 5)
  }
  const wire = (t) => [5.08 * t, h - low * (1 - t * t), slope * t]
  for (let i = 0; i < 26; i++) {
    const a = wire((2 * i) / 26 - 1),
      b = wire((2 * (i + 1)) / 26 - 1)
    if (i % 2 === 0) g.rod(a, wire((2 * (i + 2)) / 26 - 1), 0.011, 0x392732, 3)
    const x = (a[0] + b[0]) * 0.5,
      y = (a[1] + b[1]) * 0.5,
      z = (a[2] + b[2]) * 0.5
    const color = type === 1 ? bolivia[i % 3] : bright[Math.floor(rnd() * bright.length)]
    if (i % 3 === 0) {
      g.rod([x, y, z], [x, y - 0.085, z], 0.022, iron, 4)
      g.move(-1)
      g.cone(x, y - 0.157, z, 0.032, 0.061, 0.071, 0xffdd8f, 5)
      g.cone(x, y - 0.087, z, 0.061, 0.031, 0.054, 0xfff3c8, 5)
      g.move(0)
    } else {
      const tip = [x + 0.09 * rnd(), y - 0.445 - 0.104 * rnd(), z + 0.115 + rnd() * 0.15]
      const fold = [x, y + 0.005, z - 0.038]
      g.move(0.041)
      g.face(a, tip, fold, null, color)
      g.face(fold, tip, b, null, color)
      g.move(0)
    }
  }
  return g.finish()
}

function shadeTexture() {
  const area = document.createElement('canvas')
  area.width = 256
  area.height = 128
  const c = area.getContext('2d')
  c.shadowColor = '#130c18'
  c.shadowBlur = 7
  c.fillStyle = '#130c18'
  c.fillRect(13, 16, 230, 96)
  return new THREE.CanvasTexture(area)
}

// Airborne scraps fall at different terminal velocities and flutter on two axes.
// Wrapping occurs outside the visible cluster; the particles stay in world space as you walk.
function makePaper(root) {
  const rnd = random(1794)
  const N = 448
  const geometry = new THREE.PlaneGeometry(1, 1)
  const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
  const mesh = new THREE.InstancedMesh(geometry, mat, N)
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  mesh.frustumCulled = false
  root.add(mesh)
  const spin = new THREE.Object3D()
  const seeds = Array.from({ length: N }, (_, i) => {
    mesh.setColorAt(i, new THREE.Color(bright[i % bright.length]))
    return {
      x: rnd() * 34,
      z: rnd() * 34,
      height: rnd() * 9,
      rate: 0.48 + rnd() * 0.86,
      offset: rnd() * 6.28,
      size: 0.02 + rnd() * 0.024,
    }
  })
  const wrap = (v, c) => v - Math.round((v - c) / 34) * 34
  function update(time, x, z, enabled) {
    mesh.visible = enabled
    if (!enabled) return
    for (let i = 0; i < N; i++) {
      const s = seeds[i],
        q = time * s.rate + s.offset
      const y = (9 + s.height - ((time * s.rate) % 9)) % 9
      const px = wrap(s.x + sin(q * 2.5) * 0.39 + time * 0.54, x)
      const pz = wrap(s.z + cos(q * 2.18) * 0.34 + time * 0.19, z)
      const edge = 17 - Math.max(Math.abs(px - x), Math.abs(pz - z))
      const size = s.size * 1.32 * Math.min(1, edge * 0.6, (9 - y) * 2, y * 5)
      spin.position.set(px, y, pz)
      spin.rotation.set(q * 5.7, q * 2.6, q * 3.2)
      spin.scale.set(size * 0.71, size * 1.52, 1)
      spin.updateMatrix()
      mesh.setMatrixAt(i, spin.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }
  return {
    update,
    dispose() {
      mesh.dispose()
      geometry.dispose()
      mat.dispose()
    },
  }
}

function confettiFloor(variant) {
  const g = batch(),
    rnd = random(variant * 901 + 442)
  for (let i = 0; i < 90; i++) {
    const x = (rnd() - 0.5) * 9.6,
      z = (rnd() - 0.5) * 8.6
    const a = rnd() * PI,
      r = 0.016 + 0.024 * rnd(),
      y = 0.011 + rnd() * 0.005
    const pt = (i, j) => [x + r * (i * cos(a) - j * sin(a)), y, z + r * (i * sin(a) + j * cos(a))]
    g.face(pt(-1, -0.54), pt(-1, 0.54), pt(1, 0.54), pt(1, -0.54), bright[i % bright.length])
  }
  return g.finish()
}

export function createStands(scene, sample, length, clear) {
  const root = new THREE.Group()
  root.name = 'Graderías y banderines'
  const clock = { value: 0 }
  const map = textiles(),
    shadow = shadeTexture()
  const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, map, side: THREE.DoubleSide })
  cloth.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock
    shader.vertexShader =
      'uniform float uTime; attribute float motion; varying float lightBulb;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
    #include <begin_vertex>
    lightBulb = step(motion,-.5);
    if(motion>0.){
      float w=position.x*7.+position.y*4.+instanceMatrix[3].x*.3;
      transformed.x+=motion*sin(uTime*3.7+w);
      transformed.z+=motion*cos(uTime*2.6+w);
    }
    `,
      )
    shader.fragmentShader =
      'varying float lightBulb;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    outgoingLight+=lightBulb*vec3(1.8,1.04,.36);
    #include <opaque_fragment>
    `,
      )
  }
  const shaded = new THREE.MeshBasicMaterial({
    map: shadow,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  const pools = []
  function pool(geometry, capacity, material = cloth, cast = false) {
    const mesh = new THREE.InstancedMesh(geometry, material, capacity)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    mesh.count = 0
    mesh.castShadow = cast
    mesh.receiveShadow = material === cloth
    mesh.frustumCulled = false
    mesh.visible = false
    pools.push(mesh)
    root.add(mesh)
    return mesh
  }
  const contact = pool(new THREE.PlaneGeometry(9.34, 4.26).rotateX(-PI / 2), 120, shaded)
  const stands = [[], [], []]
  function standPool(level, variant) {
    if (!stands[level][variant])
      stands[level][variant] = pool(grandstand(variant, level), 44, cloth, level !== 2)
    return stands[level][variant]
  }
  const fixtures = [[], [], []]
  function marketPool(level, variant) {
    if (!fixtures[level][variant]) {
      const g = batch()
      marketFixture(g, variant, level, spectator, random(413 * variant + 6521))
      fixtures[level][variant] = pool(g.finish(), 24, cloth, level !== 2)
    }
    return fixtures[level][variant]
  }
  const ropes = []
  function ropePool(n) {
    return (ropes[n] ??= pool(garland(n), 32, cloth, true))
  }
  const scraps = []
  function scrapPool(n) {
    return (scraps[n] ??= pool(confettiFloor(n), 32))
  }
  const airborne = makePaper(root)
  const sections = [],
    spans = [],
    loose = []
  const rnd = random(33144)
  function matrix(x, y, z, yaw) {
    return new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z)
  }
  for (let m = 4.6, n = 0; m < length; m += 8.85, n++) {
    const { x, z, yaw } = sample(m)
    loose.push({ x, z, mat: matrix(x, 0, z, yaw), variant: n % 3 })
    if ((m > 2833 && m < 2959) || m > 2986 || underBridge(m)) continue
    const { stand, depth } = profileAt(m)
    if (n % 2 === 0 && m < 2949 && !underBridge(m + 4.425)) {
      const a = sample(Math.min(m + 4.425, length))
      // The model's end poles are 5.08 m from its centre. Sit them on the
      // front rail, keeping the walking and dancing lanes clear of supports.
      const span = m < 176 ? 4.32 : m > 1490 && m < 1690 ? 4.61 : stand - depth * 1.52
      spans.push({
        x: a.x,
        z: a.z,
        mat: matrix(a.x, 0, a.z, a.yaw).scale(new THREE.Vector3(span / 5.08, 1, 1)),
        variant: (n / 2) % 4,
      })
    }
    if (m > length - 95 || (m > 2289 && m < 2399)) continue
    const plaza = m >= 2100 && m < 2398
    if (Math.cos(sample(m - 4.5).yaw - sample(m + 4.5).yaw) < 0.97) continue
    for (let sign of [-1, 1]) {
      if (plaza && (sign === 1 || rnd() > 0.27)) continue
      if (m > 60 && rnd() < 0.07) continue
      const offset = m < 176 ? (sign === 1 ? 4.8 : 6.7) : stand
      const scale = new THREE.Vector3(1, Math.min(1, 0.64 + depth * 0.39), depth)
      const sx = x + sign * offset * cos(yaw),
        sz = z - sign * offset * sin(yaw)
      if (!clear(sx, sz)) continue
      const rot = yaw - (sign * PI) / 2
      const variant = Math.floor(rnd() * 8)
      // Consume the standard variant draw before replacing this stretch.
      // Identical seeded seating elsewhere, including the plaza, is preserved.
      if (m >= 1490 && m < 1690) continue
      sections.push({
        x: sx,
        z: sz,
        ux: cos(rot),
        uz: sin(rot),
        variant,
        half: 1.7 * depth,
        mat: matrix(sx, 0, sz, rot).scale(scale),
        shade: matrix(sx, 0.013, sz, rot).scale(scale),
      })
    }
  }
  for (const [m, side, d, variant, width, depth] of bolivarFixtures()) {
    const p = sample(m)
    const x = p.x + side * d * cos(p.yaw),
      z = p.z - side * d * sin(p.yaw)
    if (!clear(x, z)) continue
    const yaw = p.yaw - (side * PI) / 2
    sections.push({
      x,
      z,
      ux: cos(yaw),
      uz: sin(yaw),
      variant,
      market: true,
      wide: width / 2 + 0.19,
      half: depth / 2 + 0.15,
      mat: matrix(x, 0, z, yaw),
      shade: matrix(x, 0.018, z, yaw).scale(new THREE.Vector3(width / 8, 1, depth / 3)),
    })
  }
  // Navigation checks ahead of the camera. Keep the collision index independent
  // of visible instances; one cell contains just the stands that can touch it.
  const cells = new Map()
  const key = (i, j) => i * 65536 + j
  for (const s of sections) {
    for (let i = Math.floor((s.x - 5) / 16); i <= Math.floor((s.x + 5) / 16); i++) {
      for (let j = Math.floor((s.z - 5) / 16); j <= Math.floor((s.z + 5) / 16); j++) {
        const id = key(i, j)
        if (!cells.has(id)) cells.set(id, [])
        cells.get(id).push(s)
      }
    }
  }
  function blocked(x, z) {
    const bucket = cells.get(key(Math.floor(x / 16), Math.floor(z / 16)))
    if (!bucket) return false
    for (const s of bucket) {
      const dx = x - s.x,
        dz = z - s.z
      if (Math.abs(dx * s.ux - dz * s.uz) < (s.wide ?? 4.23) && Math.abs(dx * s.uz + dz * s.ux) < s.half)
        return true
    }
    return false
  }
  function add(mesh, mat) {
    mesh.setMatrixAt(mesh.count++, mat)
  }
  let oldX = Infinity,
    oldZ = Infinity
  function update(time, x, z, meter, inside) {
    clock.value = time
    const p = sample(meter)
    airborne.update(
      time,
      x,
      z,
      !inside && meter < length - 2 && (x - p.x) ** 2 + (z - p.z) ** 2 < 32 ** 2,
    )
    if ((oldX - x) ** 2 + (oldZ - z) ** 2 < 0.35) return
    oldX = x
    oldZ = z
    for (const pool of pools) pool.count = 0
    for (const s of sections) {
      const d = (s.x - x) ** 2 + (s.z - z) ** 2
      if (d > 104 ** 2) continue
      const level = d < 12.5 ** 2 ? 0 : d < 39 ** 2 ? 1 : 2
      add(s.market ? marketPool(level, s.variant) : standPool(level, s.variant), s.mat)
      add(contact, s.shade)
    }
    for (const s of spans) if ((s.x - x) ** 2 + (s.z - z) ** 2 < 107 ** 2) add(ropePool(s.variant), s.mat)
    for (const s of loose) if ((s.x - x) ** 2 + (s.z - z) ** 2 < 28 ** 2) add(scrapPool(s.variant), s.mat)
    for (const pool of pools) {
      pool.visible = pool.count > 0
      if (pool.visible) pool.instanceMatrix.needsUpdate = true
    }
  }
  function dispose() {
    scene.remove(root)
    for (const pool of pools) {
      pool.dispose()
      pool.geometry.dispose()
    }
    airborne.dispose()
    cloth.dispose()
    map.dispose()
    shadow.dispose()
    shaded.dispose()
  }
  scene.add(root)
  return { update, blocked, dispose }
}
