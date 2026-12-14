// Dry folds of the western edge of Oruro. All surface maps are synthesized
// here, so the skyline also works in the standalone/offline view.
import * as T from 'three'
import { random, clamp } from './path'

const { floor, sin, cos, abs, PI } = Math
const mix = (a, b, t) => a + (b - a) * t
export const smooth = (v) => {
  const t = clamp(v, 0, 1)
  return t * t * (3 - 2 * t)
}
function sample(x, z) {
  let i = Math.imul(x, 1597334677) ^ Math.imul(z, 3812015801)
  i = Math.imul(i ^ (i >>> 16), 0x7feb352d)
  i = Math.imul(i ^ (i >>> 15), 0x846ca68b)
  return ((i ^ (i >>> 16)) >>> 0) / 2147483648 - 1
}
export function noise(x, z) {
  const i = floor(x),
    j = floor(z),
    u = smooth(x - i),
    v = smooth(z - j)
  return mix(mix(sample(i, j), sample(i + 1, j), u), mix(sample(i, j + 1), sample(i + 1, j + 1), u), v)
}
export function erosion(x, z) {
  const u = x + noise(x * 0.017, z * 0.023) * 11
  const v = z + noise(x * 0.009, z * 0.013) * 19
  return (
    8 * noise(x / 68, z / 49) +
    6 * noise(u / 36, v / 28) -
    7 * abs(noise(u / 42, v / 17)) +
    2.7 * noise(x / 12, v / 11) +
    1.7 * noise(u / 6, z / 7) +
    0.72 * noise(x, z)
  )
}

// Periodic multi-scale scree with pale quartz, weathered soil and darker
// mineral seams. A small tile is repeated on oblique world-space axes.
export function rockMap() {
  const n = 256,
    r = random(73501),
    data = new Uint8Array(n * n * 4)
  function periodic(x, z, f) {
    const u = x * f,
      v = z * f,
      i = floor(u),
      j = floor(v),
      a = smooth(u - i),
      b = smooth(v - j)
    const s = (x, y) => sample((x + f) % f, (y + f) % f)
    return mix(mix(s(i, j), s(i + 1, j), a), mix(s(i, j + 1), s(i + 1, j + 1), a), b)
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = i / n,
        z = j / n,
        k = (j * n + i) * 4
      const fleck = periodic(x, z, 29)
      const t = periodic(x, z + 0.032 * fleck, 9)
      const strata = abs(periodic(x, z + 0.053 * t, 18))
      const value = clamp(
        177 +
          t * 29 +
          fleck * 33 +
          periodic(x, z, 70) * 45 +
          (r() - 0.5) * 72 +
          (strata < 0.098 ? 29 : 0) -
          (fleck > 0.5 ? 26 : 0),
        65,
        246,
      )
      data[k] = value + 8
      data[k + 1] = value
      data[k + 2] = value - 9 + 12 * t
      data[k + 3] = 255
    }
  const tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.needsUpdate = true
  return tex
}

// Deep, overlapping silhouettes surrounding the plain. A lower strip towards
// the western peaks keeps the local crags visible from the town centre.
export function altiplano() {
  const root = new T.Group()
  const haze = new T.Color(0xa6b4bf)
  for (let layer = 0; layer < 3; layer++) {
    const pos = [],
      color = [],
      idx = [],
      uv = []
    const N = layer === 2 ? 488 : 352,
      L = layer === 2 ? 12 : 7
    const col = new T.Color(),
      shadow = new T.Color([0x939eac, 0x8f898a, 0x806f66][layer])
    const lit = new T.Color([0xd1cac0, 0xddc9ad, 0xdab995][layer])
    for (let i = 0; i <= N; i++) {
      const t = ((i % N) * 2 * PI) / N,
        u = sin(t),
        v = cos(t)
      const off = 71 * layer
      const band = (f) => noise(u * f + off, v * f)
      // Keep an open horizon over the southern and eastern plain. Along
      // Héroes del Chaco (195°) even the far ridge falls below the roofs.
      const west = smooth((-u - 0.43) / 0.46)
      const north = smooth((-v - 0.25) / 0.63)
      const open = 0.046 + west * 0.54 + north * 0.31 + 0.135 * smooth((u - 0.29) / 0.67)
      const summit =
        Math.max(
          22,
          (layer === 0 ? 274 : layer === 1 ? 229 : 151) +
            band(3) * 90 +
            band(8) * 47 +
            band(18) * 19 +
            band(39) * 11 +
            band(112) * 6,
        ) * open
      const extent = [3710, 3160, 2680][layer] + band(5) * 175
      for (let j = 0; j <= L; j++) {
        const y = j / L
        const folds = noise(u * 37 + y * 3.1, v * 37 + off + y * 1.49)
        const wash = noise(u * 102 + folds * 1.3, v * 102 + 4 * y)
        const d = extent - (1 - y) * (590 + 121 * folds) + wash * 19
        const h = -44 + y * (summit + 44) + (y - y * y) * (81 * folds + 53 * wash) * open
        uv.push((102 * i) / N + folds * 0.33, h / 99)
        const p = pos.length / 3
        pos.push(u * d, h, v * d)
        col
          .copy(shadow)
          .lerp(
            lit,
            clamp(
              0.51 + 0.32 * folds + 0.24 * wash + 0.21 * sin(t * 19 + y * 4) + 0.16 * band(78),
              0.07,
              0.93,
            ),
          )
        col.lerp(haze, 0.53 - 0.168 * layer + 0.2 * (1 - y) + 0.16 * (1 - west))
        color.push(col.r, col.g, col.b)
        if (i && j) idx.push(p - 1, p, p - L - 1, p - 1, p - L - 1, p - L - 2)
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(color, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setIndex(idx)
    const mat = new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      fog: false,
      map: layer === 2 ? rockMap() : null,
    })
    root.add(new T.Mesh(g, mat))
  }
  return root
}
