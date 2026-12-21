// Inferred uphill lanes beyond the ends of the street network. The axes
// extend the last mapped course, with a slight bend below the upper houses.
import * as T from 'three'
import { random } from './path'
import { smooth } from './altiplano'

const lanes = [
  // origin, cross-slope, length, gradient, turn, roadway width
  [-1574, 973, 0.314, 156, 0.296, -0.0054, 7.7], // Adolfo Mier
  [-1648, 1063, 0.303, 183, 0.326, 0.0042, 7.6], // Bolívar
  [-1691, 1151, 0.276, 112, 0.272, -0.0081, 6.3], // Sucre
]
function centre(l, t) {
  return l[1] - t * l[2] + l[5] * Math.max(t - l[3] * 0.67, 0) ** 2
}
function grade(l, t) {
  // Vertical curve onto the slope, then a short landing at each cross street.
  const u = Math.max(0, t)
  const h = (u - 8 * (1 - Math.exp(-u / 8))) * l[4]
  return h + Math.sin(u * 0.105) * 0.41 * smooth(u / 18)
}
export function onAscent(x, z, margin) {
  return lanes.some((l) => {
    const t = l[0] - x
    return t > -6 && t < l[3] + 8 && Math.abs(z - centre(l, t)) < margin
  })
}
export function bench(x, z, h) {
  for (const l of lanes) {
    const t = l[0] - x
    const d = Math.abs(z - centre(l, t))
    if (t < -18 || t > l[3] + 52 || d > 52) continue
    const weight = smooth((t + 18) / 18) * smooth((l[3] + 52 - t) / 46) * smooth((52 - d) / 36)
    h += (grade(l, t) - h) * weight
  }
  return h
}

export function createAscents(field, homes, props) {
  const pos = [],
    colors = [],
    idx = []
  const r = random(9404),
    tint = new T.Color()
  function paving(a, b, c, d, col, k = 1) {
    const i = pos.length / 3
    pos.push(...a, ...b, ...c, ...d)
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
    tint.set(col).multiplyScalar(k)
    for (let j = 0; j < 4; j++) colors.push(tint.r, tint.g, tint.b)
  }
  for (const l of lanes) {
    const [x0, , s, length, , , width] = l
    const radius = width / 2
    function point(t, d, y = 0) {
      const x = x0 - t,
        z = centre(l, t) + d
      return [x, field.at(x, z) + 0.088 + y, z]
    }
    // Staggered slabs and illuminated gutters, with a broad shoulder against
    // the retaining walls. The surface follows the triangulated walking mesh.
    for (let i = -42; i < length; i += 1.5) {
      const j = i + 1.5
      const k = 0.955 + 0.062 * r()
      const brightness = 0.72 + 0.36 * smooth((i + 37) / 52)
      const strip = (a, b, h, g, col, shade = 1) =>
        paving(point(i, a, h), point(j, a, h), point(j, b, g), point(i, b, g), col, shade * k)
      const crossing = Math.abs(i - 74) < 4.1 || Math.abs(i - 134) < 4.1 || i > length - 6.5
      const shade = brightness * (0.84 + 0.11 * Math.sin(i * 0.19) + 0.045 * Math.sin(i * 0.72))
      const stone = l === lanes[0] ? 0xbfb39e : l === lanes[1] ? 0xa8a097 : 0xae9683
      strip(-radius * 0.52, radius * 0.52, 0.014, 0.014, stone, shade)
      if (crossing) strip(-13, 13, 0.151, 0.151, 0xae9f88, 0.82)
      for (const side of [-1, 1]) {
        const gutter = radius * side
        strip(gutter * 0.52, gutter * 0.71, 0.014, 0.041, stone, shade * 0.932)
        strip(gutter * 0.71, gutter, 0.041, 0, stone, shade * (side > 0 ? 0.743 : 0.88))
        if (crossing) continue
        strip(gutter, gutter + side * 0.39, 0, 0, 0x958b7d)
        strip(gutter + side * 0.39, gutter + side * 0.43, 0, 0.154, 0x877764)
        strip(gutter + side * 0.43, gutter + side * 1.95, 0.154, 0.158, 0xc0b199)
        if (i < 0) continue
        const stair = side * (radius + 2.3)
        strip(gutter + side * 1.95, stair, 0.158, 0.158, 0xb5a189)
        strip(stair, stair, 0.158, 1.21, 0x987856)
        strip(stair, stair + side * 0.35, 1.21, 1.21, 0xe8d2b1)
      }
    }
    // Narrow houses facing the ascent. Gaps between rows leave access paths.
    for (const side of [-1, 1]) {
      for (let t = 13; t < length - 6; t += 12.35) {
        if (Math.abs(t - 75) < 6 || Math.abs(t - 135) < 5) continue
        const angle = Math.atan((centre(l, t - 1) - centre(l, t + 1)) / 2)
        const depth = 6.42 + r() * 2.24
        const [x, y, z] = point(t, side * (radius + 4.4 + depth * 0.5))
        const floors = r() < 0.35 ? 1 : r() < 0.84 ? 2 : 3
        homes.house(x, z, y + 0.66, depth, 9.6 + r() * 1.41, floors * 3.14, angle - side * 1.571, floors)
        if (t > 36 && r() < 0.24) {
          props.box(0x514b47, x, y + floors * 3.14 + 1.55, z, 1.27, 1.65, 1.21)
        }
      }
      for (let t = 16; t < length; t += 37) {
        const [x, y, z] = point(t, side * (radius + 1.7))
        props.round(0x655c51, x, y + 3.4, z, 0.091, 6.24, 0.046)
        props.beam(0x554b43, [x, y + 6.3, z], [x, y + 6.73, z - side * 1.22], 0.04)
        props.box(0xefe5c5, x, y + 6.71, z - side * 1.31, 0.28, 0.119, 0.66)
      }
    }
    // The steep ascent meets a terrace, with a final row facing downhill.
    for (let i = -1; i <= 1; i++) {
      const [x, y, z] = point(length + 5.61, i * 11)
      const levels = i === 0 ? 2 : 1
      homes.house(x, z, y, 7.91, 9.87, levels * 3.17, 0.043, levels)
    }
    // A few vehicles along the kerb give scale at a distance.
    for (const [t, side] of [
      [32, -1],
      [63, 1],
      [107, -1],
      [137, 1],
    ]) {
      if (t > length - 12 || t === 137 || r() < 0.21) continue
      const [x, y, z] = point(t, side * (radius - 1.33))
      const a = Math.atan((centre(l, t - 1) - centre(l, t + 1)) / 2)
      const paint = [0x853b33, 0xd7cec0, 0x5b6467, 0xc9c0b4][Math.floor(r() * 4)]
      props.box(0x493b32, x, y + 0.24, z, 1.74, 0.31, 3.78, 0.28, -a - 1.571)
      props.box(paint, x, y + 0.67, z, 1.88, 0.69, 4.12, 0.28, -a - 1.571)
      props.box(0x39424b, x, y + 1.198, z, 1.66, 0.54, 2.42, 0.28, -a - 1.571)
      props.box(paint, x, y + 1.468, z, 1.67, 0.139, 2.146, 0.28, -a - 1.571)
      for (const mirror of [-1, 1]) {
        props.box(
          0xedd7b6,
          x + 1.975 * Math.cos(a) - mirror * 0.63 * Math.sin(a),
          y + 0.157,
          z + 1.975 * Math.sin(a) + mirror * 0.63 * Math.cos(a),
          0.344,
          0.152,
          0.14,
          0.28,
          -a - 1.571,
        )
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
}
