import { seguirMuro } from './seguirMuro'

// Primeras parcelas de las dos calles que se ven detrás de la ochava.
const lots = [
  [-1036.29, 1117.15, 'locales', 6.73, 0xe0b57a],
  [-1033, 1105.54, 'cantera', 12.39, 0xa17c62],
  [-1025.96, 1123.27, 'tiendas', 5.276, 0xecce98],
  [-1022.55, 1111.25, 'aleros', 7.03, 0xe2d5b9],
  [-1061.33, 1131.85, 'casaBaja', 5.7, 0xe9d195],
  [-1072.38, 1128.49, 'taller', 8.422, 0xb87156],
].map(([x, z, ...l]) => [...seguirMuro([x, z]), ...l])
export function monteLot(x, z) {
  const [l] = lots.map((o) => [o, Math.hypot(o[0] - x, o[1] - z)]).filter(([, d]) => d < 1).sort((a, b) => a[1] - b[1])[0] || []
  if (!l) return
  const [, , kind, h, color] = l
  return { feature: 'callejon', kind, h, color, plainRoof: true, roof: 'flat', trim: 0xf3e5c7 }
}
export function streetSides({ b, wire, surface, quad, arch, w, band }) {
  const {
    h,
    width,
    front: { color, kind },
  } = w
  const oak = 0x482d23,
    pale = 0xefe4cd,
    dark = 0x3f3a38,
    metal = 0x535a60
  const base = 0x847663
  function door(x, r, height, col, roller) {
    b(x, height * 0.5, 0.009, r, height, 0.05, 0x231e1b)
    b(x, height * 0.507, 0.044, r - 0.141, height - 0.179, 0.047, col)
    if (roller) {
      for (let i = 0.123; i < height - 0.15; i += 0.089)
        b(x, i, 0.069, r - 0.107, 0.021, 0.035, metal)
    } else {
      for (let k = -1; k <= 1; k++) {
        const a = x + k * r * 0.269
        b(a, 1.074, 0.063, r * 0.23, 1.57, 0.046, oak)
        b(a, 1.074, 0.088, r * 0.181, 1.323, 0.036, 0x633c2b)
        b(a, height - 0.397, 0.071, r * 0.231, 0.497, 0.031, 0x26303a)
      }
    }
    for (const j of [-1, 1]) b(x + j * r * 0.5, height / 2, 0.093, 0.123, height, 0.237, pale)
    b(x, height + 0.047, 0.091, r + 0.15, 0.119, 0.224, pale)
  }
  function run(x, n, span, top, low, body, ow) {
    for (let i = 0; i < n; i++) {
      const a = x + span * i
      b(a, (top + low) / 2, 0.034, ow, top - low, 0.113, oak)
      for (const j of [-1, 1]) {
        b(a + j * ow * 0.251, (top + low) / 2, 0.079, ow * 0.422, top - low - 0.13, 0.041, 0x293340)
        b(a + j * ow * 0.5, (top + low) / 2, 0.081, 0.111, top - low, 0.195, body)
      }
      for (let j = 1; j < 4; j++) b(a, low + ((top - low) * j) / 4, 0.104, ow, 0.043, 0.047, oak)
      b(a, top + 0.08, 0.095, ow + 0.27, 0.16, 0.266, body)
      b(a, low - 0.078, 0.147, ow + 0.211, 0.145, 0.316, body)
    }
  }
  function board(x, y, depth, paint) {
    for (const i of [-1, 1]) b(x, y + i * 0.503, depth * 0.47, 0.049, 0.05, depth * 1.08, metal)
    b(x, y, depth * 0.545, 0.089, 0.932, depth * 0.875, paint)
    for (const k of [-1, 1])
      for (const j of [0, 1, 2])
        b(
          x + k * 0.054,
          y + 0.214 - 0.209 * j,
          depth * 0.554,
          0.019,
          0.082,
          depth * (j === 0 ? 0.616 : 0.482),
          j === 2 ? 0x9f3734 : 0xffe6ac,
        )
    wire([x, y + 1.165, 0.055], [x, y + 0.51, depth - 0.013], 0.026, metal)
  }
  band(0.36, 0.71, 0.003, 0.085, base)
  band(h - 0.148, 0.227, 0.125, 0.312, 0x725b4b)
  for (const y of [3.317, 3.424, 3.517])
    wire([0, y, 0.324], [width, y - 0.21, 0.274], 0.019, 0x332d24)
  if (kind === 'locales') {
    // Frente blanco de oficina y frontis amarillo con franja azul.
    b(2.733, h * 0.5, 0.012, 5.479, h, 0.037, 0xe7e7df)
    b(2.731, 0.486, 0.042, 5.448, 0.922, 0.04, 0x73705e)
    band(h - 0.254, 0.171, 0.212, 0.431, 0x405165)
    door(1.318, 1.047, 2.841, 0x334140, false)
    door(7.251, 1.987, 2.86, 0x605b52, true)
    door(10.027, 1.331, 2.89, 0x443731, false)
    b(2.86, 4.199, 0.147, 4.801, 1.506, 0.236, 0xf6f4e9)
    b(2.816, 4.619, 0.276, 0.602, 0.864, 0.161, 0x247f58)
    b(2.644, 4.382, 0.384, 0.379, 0.672, 0.084, 0x204033)
    for (let i = 0; i < 16; i++)
      b(1.219 + 0.217 * i, 3.824, 0.283, 0.137, 0.217 + (i % 2) * 0.112, 0.053, 0x294531)
    b(8.764, 3.546, 0.142, 6.444, 1.057, 0.301, 0x21375b)
    for (const x of [6.32, 10.92]) {
      for (let i = 0; i < 5; i++)
        b(x + i * 0.127, 3.347 + i * 0.05, 0.306, 0.131, 0.206 + i * 0.103, 0.042, 0xe0702e)
    }
    for (let i = 0; i < 10; i++) b(7.59 + i * 0.262, 3.516, 0.301, 0.143, 0.374, 0.051, pale)
  } else if (kind === 'cantera') {
    for (let i = 0; i < 5; i++) {
      const x = 1.22 + 2.418 * i
      door(x, 1.44, 3.215, 0x583e31, i === 1)
      for (const k of [-1, 1]) {
        b(x + k * 1.048, 5.977, 0.079, 0.241, 11.88, 0.318, 0xbd9a76)
        for (let j = 0; j < 21; j++)
          b(x + k * 1.048, 0.273 + j * 0.555, 0.216, 0.298, 0.466, 0.131, 0xd6be9a)
      }
      arch(x, 9.91, 0.163, 0.659, 0.114, pale)
      b(x, 9.951, 0.069, 1.204, 0.616, 0.086, oak)
      b(x, 6.12, 0.441, 1.901, 0.075, 0.079, dark)
      for (let j = -6; j <= 6; j++) b(x + j * 0.139, 5.596, 0.441, 0.036, 1.059, 0.042, dark)
      b(x, 5.048, 0.215, 1.969, 0.174, 0.591, 0xb59979)
    }
    for (const y of [4.47, 7.722, 11.12, 11.43, 12.06]) band(y, 0.147, 0.174, 0.39, pale)
    run(1.22, 5, 2.418, 9.91, 8.153, pale, 1.218)
    run(1.22, 5, 2.418, 7.181, 5.08, pale, 1.309)
    for (let i = 0; i < 48; i++)
      b(width - 0.023, 0.175 + i * 0.255, -3.62, 0.032, 0.238, 7.193, i % 2 ? 0xb27054 : 0xba795a)
    board(0.774, 4.062, 1.807, 0x434f72)
  } else if (kind === 'tiendas' || kind === 'aleros') {
    const low = kind === 'tiendas'
    for (let i = 0; i < 5; i++) {
      const x = 1.26 + i * 2.49
      door(
        x,
        i === 2 ? 2.204 : 1.66,
        2.794,
        [0x404047, 0x616e6f, 0x8a755c, 0x76746b, 0x47766b][i],
        i % 2 === 0,
      )
      b(x, 3.027, 0.169, 2.144, 0.299, 0.411, [0x63754e, pale, 0xc89c54, 0x387184, 0xb03a2a][i])
      if (low && i === 4)
        for (let k = 0; k < 9; k++)
          b(x + 0.81, 1.584 + 0.103 * k, 0.203, 0.26, 0.05, 0.021, 0xead46c)
    }
    band(3.49, 0.124, 0.155, 0.401, pale)
    band(h - 0.443, 0.197, 0.202, 0.544, 0xeee1ba)
    if (!low) run(1.256, 5, 2.49, 5.99, 4.235, pale, 1.292)
    board(low ? 2.681 : 9.865, 3.629, low ? 1.524 : 1.026, low ? 0xab762d : 0x41695a)
  } else {
    const low = kind === 'casaBaja'
    for (let i = 0; i < 4; i++) {
      const x = 1.394 + 2.884 * i
      door(x, 1.724, 2.811, 0x51453b, i === 1 || i === 3)
      b(x, 3.151, 0.133, 2.452, 0.619, 0.221, low ? 0xe6c39a : 0xad6747)
    }
    band(3.606, 0.169, 0.127, 0.39, pale)
    if (low) {
      board(2.639, 3.929, 1.65, 0x9b4330)
      run(1.394, 4, 2.884, 4.88, 4.059, pale, 1.131)
    } else run(1.394, 4, 2.884, 7.147, 4.622, pale, 1.336)
    b(0.315, 4.059, 0.567, 0.119, 8.085, 0.116, 0x473529)
    for (const y of [7.06, 7.86]) {
      b(0.313, y, 0.658, 0.083, 0.117, 2.208, dark)
      for (let i = 0; i < 5; i++) {
        const d = i * 0.301 + 0.268
        b(0.313, y + 0.138, d, 0.076, 0.182, 0.085, 0x878982)
        wire([0.315, y + 0.162, d], [width + 1.1, y + 0.417, d - 0.22], 0.016, dark)
        wire([0.315, y + 0.162, d], [-12, y + 0.418, d - 0.145], 0.016, dark)
      }
    }
  }
}
