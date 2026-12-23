// Details of the last blocks of Bolívar, grouped by adjoining elevations.
import { stencil } from './bolivar'
import { HIERRO, MADERA } from './materia'
import { tigo } from './oeste'
import { vasquezProfile, vasquezDetail } from './vasquez'

const lots = [
  [2600, 1, 'court', 5.37, 0xe3e3d8],
  [2615, 1, 'brick', 18.78, 0xbc755a],
  [2628, 1, 'adobe', 4.66, 0xbab19f],
  [2637, 1, 'peach', 6.77, 0xe7b5a4],
  [2646, 1, 'paired', 6.92, 0xe9e8e3],
  [2655, 1, 'white', 3.74, 0xf5f1e8],
  [2662, 1, 'gate', 3.62, 0xb3aca0],
  [2670, 1, 'tower', 15.985, 0xce8a83],
  [2594, -1, 'sunroom', 7.17, 0xf0d1b3],
  [2604, -1, 'blueWall', 4.41, 0x30468a],
  [2617, -1, 'blueGate', 4.41, 0x30468a],
  [2629, -1, 'showroom', 7.52, 0xe9e6e3],
  [2639, -1, 'showroom', 7.52, 0xe9e6e3],
  [2649, -1, 'school', 12.49, 0xe7dcbe],
  [2660, -1, 'white', 3.65, 0xe7e5d8],
  [2670, -1, 'orange', 13.2, 0xe3b77a],
]
export function camachoProfile(w) {
  const study = vasquezProfile(w)
  if (study) return study
  if (Math.abs(w.m - 2675.96) < 0.4 && w.v < -0.9 && w.dist < 13)
    return {
      centerStudy: 4,
      facade: 'towerReturn',
      h: 15.985,
      color: 0xce8a83,
      roof: 'flat',
      plainRoof: true,
    }
  if (w.dist > 7 || w.m < 2423 || w.m > 2677) return
  const lot = lots.find(([m, s]) => w.side === s && Math.abs(w.m - m) < 1.71)
  if (!lot) return
  const [, , facade, h, color] = lot
  return { centerStudy: 4, facade, h, color, roof: 'flat', plainRoof: true }
}
export function camachoDetail({ w, profile, box, quad }) {
  if (profile.vasquez) return vasquezDetail({ w, profile, box, quad })
  const { facade: f, h: H, color } = profile,
    L = w.width
  const X = (u) => L * (0.5 - u)
  const band = (u, v, y, h, c, d = 0.121, z = 0.139) =>
    box(X((u + v) / 2), y + h * 0.5, d, L * (v - u), h, z, c)
  const slab = (u, v, y, h, c, d = 0.201) =>
    quad([X(u), y, d], [X(v), y, d], [X(v), y + h, d], [X(u), y + h, d], c)
  const bar = (u, y, h, c, d = 0.25, b = 0.04) => box(X(u), y + h / 2, d, b, h, 0.052, c)
  const pale = 0xeee9de,
    iron = HIERRO | 0x403a36,
    wood = MADERA | 0x783e2f
  function window(u, v, y, h, n = 3, c = wood, d = 0.231, grill = false) {
    band(u - 0.006, v + 0.006, y - 0.062, h + 0.129, c, d - 0.049, 0.093)
    const t = (v - u) / n
    for (let i = 0; i < n; i++) {
      const x = u + i * t,
        shade = (i + Math.round(y * 7 + u * 39)) % 4
      slab(x, x + t, y, h, [0x484b50, 0x54565b, 0x6e6b69, 0x676264][shade], d)
      for (let k = 0; k < 4; k++)
        slab(
          x + t * (0.08 + 0.119 * k),
          x + t * (0.151 + 0.119 * k),
          y,
          h * 0.961,
          shade === 2 ? 0xa99e91 : 0x737478,
          d + 0.008,
        )
      bar(x, y, h, c, d + 0.016)
    }
    band(u, v, y + h * 0.746, 0.042, c, d + 0.026, 0.04)
    band(u - 0.014, v + 0.014, y - 0.117, 0.102, c, d, 0.219)
    if (grill) {
      for (let a = u; a < v; a += 0.127 / L) bar(a, y, h, iron, d + 0.065, 0.025)
      for (let k = 0; k < 3; k++)
        band(u, v, y + h * (0.12 + 0.378 * k), 0.025, iron, d + 0.07, 0.035)
    }
  }
  function door(u, v, h, c = wood, shutter = false) {
    band(u - 0.008, v + 0.008, 0.107, h + 0.057, iron, 0.167, 0.149)
    slab(u, v, 0.133, h - 0.036, c, 0.248)
    const n = shutter ? 31 : Math.round(((v - u) * L) / 0.388)
    for (let i = 0; i < n; i++) {
      if (shutter) slab(u, v, 0.155 + (i * h) / n, 0.016, iron, 0.259)
      else {
        const a = u + (i * (v - u)) / n,
          t = (v - u) / n
        for (let j = 0; j < 4; j++) {
          const y = 0.237 + (j * (h - 0.19)) / 4
          slab(a + 0.003, a + t - 0.003, y, (h - 0.419) / 4, iron, 0.259)
          slab(a + 0.007, a + t - 0.007, y + 0.036, (h - 0.731) / 4, c, 0.265)
        }
      }
    }
  }
  band(0, 1, 0, H, color, 0.024, 0.111)
  band(0, 1, H - 0.148, 0.153, pale, 0.131, 0.357)
  band(0, 1, 0.114, 0.351, 0x726559)
  function lead(a, b, t = 0.021, c = 0x343333) {
    const dx = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 0 : t
    const dy = dx ? 0 : t
    quad(a, b, [b[0] + dx, b[1] + dy, b[2]], [a[0] + dx, a[1] + dy, a[2]], c)
  }
  // Telephone cables follow the property lines below the projecting cornices.
  if (Math.abs(w.u) > 0.9) {
    const bundle = w.side > 0 && w.m < 2634
    const y0 = bundle ? 3.876 : w.side > 0 ? 5.892 : 4.16
    const start = (a, b, d = 0.498) => [a, b, d]
    if (f !== 'showroom') {
      for (let j = 0; j < (bundle ? 8 : 3); j++) {
        const end = (t) => [
          L * (t - 0.5),
          y0 + j * 0.056 - (0.113 + 0.028 * j) * Math.sin(Math.PI * t),
          0.483 + 0.065 * Math.sin(j * 9),
        ]
        for (let i = 0; i < 13; i++) lead(end(i / 13), end((i + 1) / 13), j % 3 ? 0.014 : 0.026)
      }
      if (H > y0 + 0.32) {
        box(X(0.057), y0, 0.297, 0.057, 0.908, 0.632, 0x4c443f)
        for (let j = 0; j < 4; j++)
          box(X(0.057), y0 + 0.284 - 0.099 * j, 0.482, 0.053, 0.042, 0.426, 0x3b3732)
      }
      if (bundle || f === 'tower') {
        for (let i = 0; i < 21; i++) {
          const t = (i) => [
            X(0.057) + 0.183 * Math.cos(i * 0.61),
            y0 - 0.193 + 0.273 * Math.sin(i * 0.61),
            0.527 + 0.002 * i,
          ]
          lead(t(i), t(i + 1))
        }
        for (let j = 0; j < 3; j++) {
          const t = X(0.218 + j * 0.277)
          lead(start(X(0.057), y0), start(t, y0 - 0.475 - j * 0.124, 0.09), 0.013)
        }
      }
    }
  }
  switch (f) {
    case 'sunroom':
      door(0.122, 0.831, 2.92, 0x733f33)
      band(0, 1, 2.98, 3.78, 0x92624b, 0.329, 0.709)
      band(0, 1, 3.054, 1.111, 0xc09d82, 0.394, 0.701)
      window(0.051, 0.952, 4.207, 2.32, 10, wood, 0.759)
      band(0, 1, 6.62, 0.352, 0x945536, 0.398, 0.832)
      break
    case 'blueWall':
    case 'blueGate': {
      const gate = f === 'blueGate'
      band(0, 1, 0.11, 4.27, color, 0.053, 0.14)
      band(0, 1, 0.125, 0.412, 0x293568, 0.097, 0.11)
      for (const a of gate ? [0.169, 0.846] : [0.195, 0.541, 0.818])
        tigo(quad, X(a), 2.051, 0.144, 0.994, true)
      const count = gate ? 47 : 97
      for (let i = 0; i < count; i++) {
        box(
          X(1 - (i + 0.5) * 0.0103),
          4.824,
          -1.331,
          L * 0.01043,
          0.069 + (i % 2) * 0.041,
          3.442,
          i % 2 ? 0xc7c6bf : 0xebece7,
          0.271,
        )
      }
      if (gate) {
        band(0.316, 0.683, 0.136, 3.29, 0xded5b9, 0.104, 0.142)
        door(0.359, 0.643, 2.952, 0x324684)
        door(0.692, 0.794, 2.724, 0x243a78)
        band(0.299, 0.704, 3.391, 0.104, 0xe2d2b5, 0.258, 0.541)
        band(0.47, 0.53, 3.658, 0.269, 0x614533, 0.15, 0.052)
        stencil(quad, '1042', 0.646, 0.162, (x, y) => [-x, 3.791 + y, 0.19], pale)
        for (let i = 0; i < 59; i++)
          box(
            X((i + 0.5) / 59),
            4.59,
            -0.764,
            L / 59,
            0.11,
            2.14,
            i % 2 ? 0xb0a89e : 0xbcb4aa,
            0.249,
          )
      }
      for (let i = 0; i < 130; i++) {
        const u = Math.sin(i * 75.96) ** 2 * 0.98
        const y = 3.903 + 0.373 * Math.sin(i * 95.4)
        slab(u, u + 0.008, y, 0.021 + (i % 9) * 0.019, i % 4 ? 0x58618b : 0xa79268, 0.149)
      }
      break
    }
    case 'tower':
    case 'towerReturn': {
      // Petot: curved cantilever above a two-storey pink plinth. Model the
      // bend once, on the Bolívar frontage, then resume its level in Petot.
      const front = f === 'tower',
        rose = 0xc48782,
        gray = 0x564b47,
        ivory = 0xeeeae3
      band(0, 1, 0.031, H - 0.038, front ? rose : ivory, 0.046, 0.111)
      band(0, 1, 0.087, 6.171, rose, 0.077, 0.153)
      const seam = front ? 1 - 2.84 / L : 2.84 / L
      const lower = front ? 1 - 2.02 / L : 2.02 / L
      if (front) {
        band(0, 0.092, 0.124, 0.639, 0xcec5b7, 0.171, 0.317)
        band(0.292, lower, 0.124, 0.639, 0xcec5b7, 0.171, 0.317)
        band(0.439, lower, 0.125, 6.133, rose, 0.479, 1.046)
        band(0.439, lower, 0.125, 0.649, ivory, 0.526, 1.016)
        door(0.104, 0.277, 2.407, 0x483936)
        for (let k = 0; k < 2; k++) {
          band(0.084 + k * 0.098, 0.19 + k * 0.098, 0.221, 1.963, 0x312f2f, 0.332, 0.084)
          for (let j = 0; j < 4; j++)
            band(
              0.093 + k * 0.098,
              0.18 + k * 0.098,
              0.258 + j * 0.469,
              0.403,
              0x514e4a,
              0.381,
              0.045,
            )
        }
        band(0.173, 0.205, 0.936, 0.231, 0x857554, 0.429, 0.053)
        band(0.084, 0.289, 0.141, 0.091, 0xbeb4a5, 0.361, 0.618)
        window(0.114, 0.266, 2.147, 0.277, 4, iron, 0.284)
        window(0.314, 0.409, 1.214, 1.207, 3, wood, 0.255, true)
        window(0.556, 0.711, 0.995, 1.594, 3, gray, 1.112, true)
        window(0.585, 0.739, 4.176, 1.396, 3, gray, 1.112)
        window(0.171, 0.376, 4.035, 1.539, 4, iron, 0.246)
        band(0, 0.479, 3.131, 0.974, ivory, 0.694, 1.471)
        band(0, 0.479, 3.065, 0.084, 0xc6b1a1, 0.722, 1.477)
        band(0.459, seam, 6.236, H - 6.236, ivory, 0.656, 1.465)
        bar(0.012, 0.19, H - 0.188, ivory, 0.192, 0.22)
        for (let j = 0; j < 3; j++) {
          const y = 7.017 + j * 3.178
          for (let a of [0.049, 0.269]) window(a, a + 0.178, y, 1.446, 2, gray, 0.234)
          window(0.592, 0.741, y, 1.42, 3, 0x9c866b, 1.462)
        }
        for (let j = 0; j < 5; j++) bar(0.466 + j * 0.005, 6.287, H - 6.332, 0xf1ede8, 1.386, 0.079)
        const corner = (a, y, r, k) => [
          -L * 0.5 + k - r * Math.sin((a * Math.PI) / 2),
          y,
          r * Math.cos((a * Math.PI) / 2) - k,
        ]
        for (const top of [false, true]) {
          const r = top ? 4.236 : 3.028,
            k = top ? 2.84 : 2.02,
            base = top ? 6.229 : 0.126,
            cap = top ? H : 6.231
          const arc = (t, y, offset = 0) => corner(t, y, r + offset, k)
          function tile(a, b, y, h, z, c) {
            quad(arc(a, y, z), arc(b, y, z), arc(b, y + h, z), arc(a, y + h, z), c)
          }
          for (let i = 0; i < 32; i++) {
            const a = i / 32,
              b = (i + 1) / 32
            tile(a, b, base, cap - base, 0, top ? ivory : rose)
            if (!top) tile(a, b, base, 0.671, 0.011, ivory)
            for (let y of [base, cap])
              quad(arc(a, y), arc(b, y), arc(b, y, -1.45), arc(a, y, -1.45), top ? ivory : rose)
          }
          for (let j = 0; j < (top ? 3 : 2); j++) {
            const y = base + 0.918 + j * 3.147,
              h = 1.425
            for (let u of [0.074, 0.574]) {
              for (let i = 0; i < 12; i++) {
                const a = u + i * 0.029,
                  b = a + 0.029
                tile(a, b, y, h, 0.025, 0x403e3b)
                tile(
                  a + 0.001,
                  b - 0.001,
                  y + 0.056,
                  h - 0.11,
                  0.039,
                  [0x938570, 0x9a8d7e, 0x847969, 0x968a73][i % 4],
                )
                if (i === 6 || !top) tile(a, a + 0.005, y, h, 0.052, 0x3d3634)
                tile(a, b, y - 0.103, 0.117, 0.112, top ? 0xc9ba9e : 0xad7066)
                if (!top && j === 0)
                  for (let z of [0.21, 0.91]) tile(a, b, y + z, 0.033, 0.063, 0x514536)
              }
            }
          }
          if (top) {
            for (let a of [0.052, 0.439, 0.557, 0.948])
              tile(a, a + 0.007, base, H - base, 0.07, 0xc5b388)
            for (let i = 0; i < 7; i++)
              tile(0.412, 0.588, H - 0.196 - i * 0.157, 0.037, 0.141, 0xb59e75)
          }
        }
      } else {
        band(lower, 0.451, 0.122, 6.12, rose, 0.429, 1.069)
        band(lower, 0.451, 0.127, 0.661, ivory, 0.517, 1.023)
        band(seam, 1, 6.218, H - 6.218, ivory, 0.671, 1.443)
        for (let j = 0; j < 2; j++) {
          const y = 1.031 + j * 3.119
          window(0.221, 0.364, y, 1.441, 3, iron, 1.095, j === 0)
          window(0.531, 0.673, y, 1.441, 3, iron, 0.271, j === 0)
          window(0.746, 0.903, y, 1.441, 3, iron, 0.271, j === 0)
        }
        for (let j = 0; j < 3; j++)
          for (let t of [0.281, 0.545, 0.771])
            window(t, t + 0.176, 7.094 + j * 3.126, 1.518, 3, gray, 1.463)
        bar(0.489, 6.247, H - 6.235, rose, 1.47, 0.882)
      }
      break
    }
    case 'orange':
      band(0, 0.705, 0.114, H - 0.12, 0xe2c599, 0.088, 0.174)
      band(0.709, 1, 0.114, H - 0.12, 0xc87c41, 0.094, 0.153)
      door(0.799, 0.92, 2.624, 0x63372b)
      band(0.716, 0.985, 2.778, 0.106, 0xe3c9a6, 0.317, 0.662)
      window(0.652, 0.741, 1.027, 1.536, 2, 0x7b4630, 0.279, true)
      window(0.937, 0.995, 1.043, 1.491, 2, 0x7b4630, 0.279, true)
      for (let j = 0; j < 14; j++) bar(0.029 + j * 0.047, 0.364, 5.895, 0xc9ad85, 0.183, 0.013)
      for (let j = 0; j < 4; j++)
        band(0.035, 0.623, 0.914 + 3.061 * j, 0.109, 0xc18b51, j > 1 ? 0.832 : 0.263, 0.179)
      for (let j = 0; j < 15; j++) bar(0.082 + j * 0.037, 0.996, 1.676, 0x783631, 0.392, 0.056)

      for (let j = 0; j < 4; j++) {
        const y = 1.07 + 3.06 * j
        if (j > 1) band(0, 0.706, y - 0.94, 3.076, 0xe4c48d, 0.342, 0.72)
        window(0.074, 0.588, y, 1.627, 7, 0x8a745f, j > 1 ? 0.786 : 0.231, !j)
        if (j) {
          window(0.781, 0.941, y - 0.72, 2.656, 2, 0xb9a78e, 0.336)
          band(0.781, 0.941, y + 0.507, 0.04, 0xd6c5a7, 0.39, 0.048)
        }
      }
      break
    case 'showroom': {
      const west = w.m > 2634
      const edge = west ? 0 : 1
      band(0, 1, 0.122, 7.36, 0xcccac7, 0.129, 0.208)
      band(0, 1, 5.064, 0.294, 0xb62032, 0.297, 0.418)
      band(0, 1, 3.413, 0.042, 0xb4b8b9, 0.308, 0.097)
      band(0, 1, 0.121, 0.123, 0xadaba3, 0.311, 0.126)
      bar(edge, 0.122, 5.174, 0xb52d3c, 0.323, 0.199)
      for (let i = 0; i < 10; i++) bar(i / 10, 5.392, 2.06, 0xa39f95, 0.285, 0.012)
      const frames = west ? [0, 0.153, 0.297, 0.607, 0.81, 1] : [0.071, 0.534, 0.792, 1]
      for (const a of frames) bar(a, 0.165, 4.914, 0xb6b6ac, 0.318, 0.041)
      for (let j = 0; j < 3; j++) {
        const a = 0.094 + 0.377 * j
        box(X(a), 5.284, 0.483, 0.067, 0.063, 0.452, iron)
        box(X(a), 5.38, 0.712, 0.412, 0.27, 0.06, iron, -0.621)
        box(X(a), 5.391, 0.751, 0.344, 0.221, 0.023, 0xc2c2bc, -0.621)
      }
      if (west) {
        band(0, 0.298, 3.813, 0.061, 0xb6b6ac, 0.318, 0.051)
        for (const a of [0.143, 0.162]) bar(a, 1.11, 0.658, 0xb6b6ac, 0.412, 0.052)
        for (const a of [0.074, 0.195]) box(X(a), 0.142, 0.681, 1.826, 0.074, 0.68, 0x8e8981)
      } else {
        // The unpainted return above the blue adobe wall.
        for (let i = 0; i < 7; i++) {
          box(-L * 0.5 - 0.029, 5.863, -0.851 - i * 1.746, 0.067, 3.258, 1.679, 0xb6a28c)
          box(-L * 0.5 - 0.084, 5.863, -1.69 - i * 1.746, 0.071, 3.258, 0.081, 0xe1d9bb)
          for (let j = 0; j < 6; j++)
            box(
              -L * 0.5 - 0.079,
              4.468 + j * 0.523,
              -0.801 - i * 1.746,
              0.047,
              0.116,
              0.159,
              0xcfc3ac,
            )
        }
      }
      break
    }
    case 'brick': {
      const steel = 0x8e8778,
        rose = 0xb03f4d
      band(0, 1, 0.122, 6.39, 0xf4eee4, 0.061, 0.144)
      for (const y of [1.674, 3.488, 5.548]) band(0, 1, y, 0.486, 0xe899a6, 0.136, 0.037)
      for (const y of [3.434, 4.072, 6.288]) band(0, 1, y, 0.052, 0x7d2130, 0.178, 0.098)
      band(0.419, 0.581, 3.479, 0.637, rose, 0.163, 0.069)
      for (const x of [0.174, 0.826]) {
        band(x - 0.126, x + 0.126, 2.835, 0.22, 0x333943)
        band(x - 0.111, x + 0.111, 5.613, 0.586, rose)
        window(x - 0.073, x + 0.073, 0.237, 2.193, 3, 0x442c2b, 0.249)
        window(x - 0.086, x + 0.086, 4.342, 1.694, 3, 0x473d33, 0.246)
      }
      door(0.363, 0.491, 2.878, 0x382b24)
      window(0.51, 0.611, 0.563, 1.748, 3, 0x585347)
      const jade = 0x26695c
      for (let i = 0; i < 7; i++) {
        const a = 0.026 + i * 0.158
        bar(a, 0.118, 2.443, jade, 0.839, 0.073)
        bar(a - 0.021, 0.118, 2.443, jade, 0.839, 0.052)
        for (let j = 0; j < 6; j++) band(a - 0.021, a, 0.136 + j * 0.47, 0.035, jade, 0.84, 0.038)
        if (i === 6) break
        for (let j = 1; j < 12; j++) bar(a + j * 0.01163, 0.171, 2.074, jade, 0.835, 0.029)
        for (let y of [0.229, 1.62, 1.734, 2.236]) band(a, a + 0.135, y, 0.041, jade, 0.836, 0.063)
      }
      // Slender glazed stair bay between the two cantilevered brick wings.
      band(0.418, 0.582, 5.238, H - 5.324, 0xa87d65, 0.472, 0.977)
      band(0.419, 0.581, 4.811, 0.634, 0xece4da, 0.493, 1.036)
      band(0.448, 0.552, H - 0.121, 1.433, 0xd6c4ae, 0.447, 1.029)
      band(0.435, 0.565, H + 1.161, 0.219, pale, 0.469, 1.332)
      window(0.457, 0.543, H + 0.128, 0.898, 3, steel, 1.074)
      for (let j = 0; j < 4; j++) {
        const y = 6.51 + j * 3.067
        window(0.421, 0.579, y - 0.701, 2.149, 3, steel, 1.023)
        for (let x of [0.369, 0.631])
          window(x - 0.019, x + 0.019, y + 0.807, 1.445, 1, steel, 0.214)
        for (let s of [-1, 1]) {
          const x = s < 0 ? 0.171 : 0.829
          band(x - 0.17, x + 0.17, y, 3.061, color, 0.333, 0.723)
          band(x - 0.171, x + 0.171, y, 0.249, 0xb5aca0, 0.401, 0.746)
          window(x - 0.119, x + 0.119, y + 0.953, 1.467, 4, steel, 0.796)
          const edge = s * L * 0.5
          box(edge, y + 0.106, -5.869, 0.16, 0.247, 12.973, 0x968779)
          for (let k = 0; k < 4; k++) box(edge, y + 1.497, -k * 4.233, 0.18, 3.063, 0.187, 0xa39480)
          for (let k = 0; k < 2; k++) {
            const z = -5.839 - k * 4.182
            box(edge + s * 0.114, y + 1.994, z, 0.079, 0.391, 1.725, 0x393936)
            for (let l = -1; l <= 1; l++)
              box(edge + s * 0.159, y + 1.989, z + l * 0.474, 0.038, 0.381, 0.027, 0x938883)
          }
        }
      }
      for (let a of [0.342, 0.659]) bar(a, 6.344, 12.566, 0x9c927d, 0.794, 0.084)
      for (let y of [4.972, 8.425, 11.454, 14.564, 17.888])
        band(0.334, 0.363, y, 0.084, 0x85765c, 0.417, 0.849)
      break
    }
    case 'school': {
      band(0, 1, 0, 3.342, 0xc6beb0)
      for (let j = 0; j < 13; j++) {
        slab(0, 1, 0.08 + 0.248 * j, 0.012, 0xa19d93)
        for (let i = 0; i < 20; i++)
          slab(
            (i + (j % 2) * 0.5) / 20,
            (i + (j % 2) * 0.5) / 20 + 0.001,
            0.08 + 0.248 * j,
            0.248,
            0xaea195,
          )
      }
      const trim = 0xb86d38
      door(0.048, 0.251, 2.671, wood)
      window(0.053, 0.246, 2.354, 0.238, 6, wood, 0.286)
      for (const a of [0.473, 0.817]) {
        const bottom = a < 0.6 ? 0.974 : 0.116
        band(a - 0.103, a + 0.103, bottom, 2.581 - bottom, 0x6e3429, 0.254, 0.13)
        for (let y = bottom + 0.09; y < 2.593; y += 0.097)
          slab(a - 0.101, a + 0.101, y, 0.017, 0x3f221d, 0.331)
        for (let i = -9; i <= 9; i++)
          slab(a + i * 0.011, a + i * 0.011 + 0.003, 2.432, 0.151, 0x975445, 0.338)
        band(a - 0.109, a + 0.109, bottom - 0.052, 0.077, 0x8d756c, 0.211, 0.368)
      }
      band(0, 1, 3.242, H - 3.416, color, 0.276, 0.587)
      for (let a of [0.169, 0.493, 0.82]) {
        band(a - 0.031, a + 0.031, 3.253, H - 3.561, 0xdf995b, 0.547, 0.083)
        for (let j = 0; j < 3; j++) {
          const y = 4.283 + j * 3.067
          window(a - 0.106, a + 0.106, y, 1.728, 3, 0x773e2a, 0.681)
          band(a - 0.112, a + 0.112, y - 0.119, 0.106, trim, 0.699, 0.178)
          for (let k = 0; k < 19; k++)
            slab(
              a - 0.101 + k * 0.011,
              a - 0.099 + k * 0.011,
              y + 0.157,
              1.081,
              k % 3 === 0 ? 0xacaeaa : 0x797e7a,
              0.698,
            )
        }
      }
      bar(0.977, 2.9, 9.622, 0x8d4131, 0.735, 0.096)
      for (let j = 0; j < 201; j++) {
        const x = 0.024 + 0.942 * ((j * 0.6385) % 1),
          y = 3.771 + 7.341 * Math.sin(j * 14.2529 + j * j * 0.093) ** 2
        slab(x, x + 0.005, y, 0.039, 0xb4a78f, 0.574)
      }
      break
    }
    case 'adobe': {
      band(0, 1, 0.127, 3.848, 0xb1a394)
      for (let y of [3.91, 4.047, 4.536]) band(0, 1, y, 0.122, 0xebe0ce, 0.213, 0.42)
      for (let a of [0.159, 0.734]) {
        window(a - 0.09, a + 0.09, 1.172, 1.405, 2, pale, 0.278)
        for (let k = 0; k < 3; k++)
          band(a - 0.087, a + 0.087, 1.259 + k * 0.411, 0.313, 0xd1c3ad, 0.322, 0.042)
      }
      door(0.294, 0.39, 2.579, 0xe6dfd2)
      band(0.291, 0.393, 2.584, 0.279, 0x323238, 0.221, 0.183)
      bar(0.032, 0.665, 3.234, 0x777c7d, 0.276, 0.088)
      band(0.423, 0.594, 2.146, 1.088, 0xeae6d7, 0.298, 0.184)
      for (let i = 0; i < 347; i++) {
        const a = 0.829 + 0.15 * Math.cos(i * 2.66)
        slab(
          a,
          a + 0.015,
          0.147 + Math.sin(i * 7.78) ** 2 * 1.501,
          0.062,
          i % 2 ? 0x978779 : 0xa27e6d,
          0.208,
        )
      }
      for (let j = 0; j < 16; j++) {
        let x = 0.829 + 0.011 * Math.sin(13 * j)
        lead(
          [X(x), 1.035 + 0.132 * j, 0.224],
          [X(0.829 + 0.011 * Math.sin(13 * (j + 1))), 1.167 + 0.132 * j, 0.224],
          0.012,
          0x695f54,
        )
      }
      break
    }
    case 'peach':
    case 'paired': {
      const peach = f === 'peach'
      const end = peach ? 1 : 0.6
      band(0, end, 3.149, H - 3.241, color, 0.334, 0.73)
      band(0, end, H - 0.276, 0.166, 0xeee4d0, 0.498, 0.71)
      for (let j = 0; j < 2; j++) {
        const a = end * (0.085 + j * 0.476)
        window(a, a + end * 0.328, 4.318, 1.494, 4, peach ? wood : 0xc3935a, 0.835)
        if (peach) {
          for (let i = 0; i < 14; i++)
            slab(
              a + end * 0.023 * i,
              a + end * 0.023 * i + 0.016,
              4.341,
              1.38,
              j ? (i % 2 ? 0xb48388 : 0xd19ba1) : i % 2 ? 0x708aa0 : 0x9cb3c6,
              0.846,
            )
          for (let k = 1; k < 4; k++) bar(a + end * 0.082 * k, 4.324, 1.468, wood, 0.863)
        }
      }
      if (peach) {
        door(0.098, 0.363, 2.57, 0x63382e)
        door(0.759, 0.931, 2.461, 0x833933)
        window(0.392, 0.674, 1.196, 1.196, 4, wood, 0.232, true)
        for (let i = 0; i < 13; i++)
          slab(
            0.417 + i * 0.018,
            0.435 + i * 0.018,
            1.224,
            0.226,
            i % 3 === 0 ? 0x316999 : 0xcd6b4e,
            0.313,
          )
        for (let j = 0; j < 3; j++)
          band(0.708, 0.974, 0.105 + j * 0.077, 0.091, 0xbba290, 0.35 - j * 0.05, 0.534 - j * 0.05)
        for (let i = 0; i < 35; i++) bar(0.239 + i * 0.021, 0.134, 1.947, 0x8c4038, 0.759, 0.029)
        for (let y of [0.327, 1.712, 2.013]) band(0.239, 0.971, y, 0.043, 0x8c4038, 0.759, 0.057)
        // A stack of beverage crates and the small striped sunshade.
        for (let i = 0; i < 5; i++) {
          box(
            X(0.045),
            0.258 + i * 0.301,
            0.657,
            0.575,
            0.283,
            0.452,
            i === 3 ? 0x6c973e : 0xd05130,
          )
          for (let j = -2; j <= 2; j++)
            box(
              X(0.045) + j * 0.101,
              0.255 + i * 0.301,
              0.889,
              0.079,
              0.166,
              0.019,
              i === 3 ? 0x547a34 : 0x983927,
            )
        }
        const hub = X(0.165)
        box(hub, 1.258, 0.685, 0.023, 2.25, 0.025, iron)
        const edge = (i, r, y) => [
          hub + r * Math.cos((i * Math.PI) / 9),
          y,
          0.694 + r * Math.sin((i * Math.PI) / 9),
        ]
        for (let i = 0; i < 18; i++)
          for (let j = 0; j < 3; j++) {
            const a = (t) => 0.218 * t,
              h = (t) => 2.5 - 0.061 * t * t * 0.56
            quad(
              edge(i, a(j), h(j)),
              edge(i + 1, a(j), h(j)),
              edge(i + 1, a(j + 1), h(j + 1)),
              edge(i, a(j + 1), h(j + 1)),
              [0xaeccb3, 0x44719b, pale][(i + j) % 3],
            )
          }
      } else {
        door(0.066, 0.266, 2.63, 0xc6c1b7)
        door(0.31, 0.567, 2.674, 0xae7743)
        for (let i = 0; i < 58; i++) bar(0.012 + i * 0.01, 0.147, 2.126, 0xa69e91, 0.877, 0.026)
        for (let y of [0.271, 1.833, 2.024]) band(0.011, 0.588, y, 0.052, 0xb0aa9e, 0.874, 0.041)
        for (let a of [0.017, 0.266, 0.579]) {
          bar(a, 0.103, 2.319, 0xa39c8e, 0.857, 0.279)
          for (let i = 0; i < 19; i++)
            band(a - 0.012, a + 0.012, i * 0.122 + 0.142, 0.016, 0xc8bcb0, 0.891, 0.022)
          band(a - 0.014, a + 0.014, 2.332, 0.124, 0xd3cabf, 0.862, 0.381)
        }
        band(end, 1, 0.133, H - 0.292, 0xf8f6ec, 0.054, 0.112)
        band(end, 1, 4.001, H - 4.139, 0xbe2129, 0.174, 0.312)
        for (let a of [0.622, 0.811]) {
          window(a, a + 0.158, 4.575, 1.398, 4, pale, 0.384)
          for (let i = 0; i < 15; i++)
            slab(
              a + 0.01 * i,
              a + 0.01 * i + 0.008,
              4.59,
              1.376,
              i % 2 ? 0x9d9a92 : 0xc7c2b6,
              0.395,
            )
        }
        for (let a of [0.625, 0.764]) door(a, a + 0.093, 2.529, 0xb38758)
        window(0.902, 0.977, 0.941, 1.55, 2, 0x938678, 0.233, true)
        bar(0.988, 0.16, 6.307, 0x958776, 0.306, 0.067)
      }
      break
    }
    case 'gate': {
      band(0, 1, 0.114, 3.36, 0x968e7e)
      band(0, 0.614, 0.141, 3.252, 0x625446, 0.177, 0.092)
      for (let i = 0; i < 27; i++) {
        const a = 0.042 + 0.019 * i
        bar(a, 0.151, 3.093, i % 3 ? 0xb68b53 : 0xceb17a, 0.288, 0.058)
        if (i < 14 || i > 21) slab(a, a + 0.018, 0.442, 2.133, 0x7e523f, 0.247)
      }
      for (let a of [0.021, 0.592]) bar(a, 0.133, 3.363, 0xbab4a8, 0.317, 0.228)
      for (let y of [0.818, 2.52]) band(0.037, 0.569, y, 0.058, 0xd0b688, 0.268, 0.055)
      for (let j = 0; j < 23; j++)
        for (let i = 0; i < 9; i++) {
          const a = 0.607 + (i + (j % 2) * 0.5) * 0.041
          slab(
            a,
            a + 0.039,
            0.318 + j * 0.136,
            0.125,
            [0x77736c, 0x786456, 0x806957, 0x776a5e][(j + i * 7) % 4],
            0.231,
          )
        }
      break
    }
    case 'white': {
      const south = w.side > 0
      window(0.104, 0.505, 1.188, 1.335, 5, 0x582f28, 0.231, true)
      door(0.757, 0.926, 2.582, 0x603624)
      band(0, 1, 0.125, 0.521, south ? 0x816d64 : 0x9c988c, 0.102, 0.135)
      if (south) {
        band(0.542, 0.639, 0.725, 0.357, 0x745c4d)
        for (let i = 0; i < 4; i++) bar(0.55 + i * 0.027, 0.726, 0.337, 0xcfc6ac, 0.219, 0.025)
      } else {
        for (let i = 0; i < 45; i++)
          box(
            X((i + 0.5) / 45),
            3.851,
            -0.522,
            L / 45,
            0.08,
            1.968,
            i % 2 ? 0xa79c9a : 0xc7babc,
            0.191,
          )
        band(0, 1, 3.569, 0.115, 0x66443e, 0.403, 0.131)
        for (let j = 0; j < 5; j++) {
          const a = 0.133 + 0.081 * j
          for (let i = 0; i < 4; i++)
            slab(
              a,
              a + 0.05,
              1.398 + 0.221 * i,
              0.192,
              [0x915b58, 0x9c9063, 0x918387, 0x63906c][(i + j) % 4],
              0.255,
            )
        }
      }
      break
    }
  }
}
